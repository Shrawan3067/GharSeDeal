const { Listing } = require('../models/Listing');
const { User } = require('../models/User');
const { Category } = require('../models/Category');
const { cacheUtils } = require('../config/redis');
const mongoose = require('mongoose');

const ACTIVE_STATUSES = ['active', 'featured', 'premium'];

class ListingService {
  constructor() {
    this.CACHE_TTL = 1800; // 30 minutes
    this.DEFAULT_LIMIT = 20;
    this.MAX_LIMIT = 100;
  }

  // Resolve a category/subcategory reference (ObjectId, slug, or frontend id)
  // to a Category document. Subcategory slugs are stored as `${catId}-${subId}`.
  async resolveCategoryRef(ref) {
    if (!ref) return null;
    if (mongoose.isValidObjectId(ref)) {
      return Category.findById(ref).lean();
    }
    const slug = String(ref).toLowerCase();
    let doc = await Category.findOne({ slug }).lean();
    if (!doc) {
      // match subcategory slugs like "services-electrician" by suffix
      doc = await Category.findOne({ slug: new RegExp(`(^|-)${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }).lean();
    }
    if (!doc) {
      doc = await Category.findOne({ name: new RegExp(`^${slug.replace(/-/g, ' ')}$`, 'i') }).lean();
    }
    return doc;
  }

  // Normalize images payload: accepts ["url", ...] or [{url, ...}]
  normalizeImages(images) {
    if (!Array.isArray(images)) return [];
    return images.slice(0, 10).map((img, i) => {
      const url = typeof img === 'string' ? img : img?.url;
      if (!url) return null;
      return {
        url,
        publicId: (typeof img === 'object' && img.publicId) || `img-${Date.now()}-${i}`,
        originalName: (typeof img === 'object' && img.originalName) || undefined,
        mimeType: (typeof img === 'object' && img.mimeType) || undefined,
        isPrimary: i === 0,
        order: i
      };
    }).filter(Boolean);
  }

  // Create new listing with comprehensive validation
  async createListing(listingData, userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      if (user.status !== 'active') {
        throw new Error('Account not active');
      }

      // Resolve category references (slugs/ids -> ObjectIds)
      const categoryDoc = await this.resolveCategoryRef(listingData.category);
      if (!categoryDoc) {
        throw new Error('Invalid category');
      }
      let subcategoryDoc = null;
      if (listingData.subcategory) {
        subcategoryDoc = await this.resolveCategoryRef(listingData.subcategory);
      }

      const listing = new Listing({
        title: listingData.title,
        description: listingData.description,
        price: listingData.price,
        currency: listingData.currency || 'INR',
        negotiable: !!listingData.negotiable,
        category: categoryDoc._id,
        subcategory: subcategoryDoc ? subcategoryDoc._id : undefined,
        condition: listingData.condition || 'good',
        brand: listingData.brand,
        model: listingData.model,
        year: listingData.year,
        location: listingData.location,
        images: this.normalizeImages(listingData.images),
        videos: listingData.videos || [],
        tags: listingData.tags || [],
        attributes: listingData.attributes || [],
        seller: userId,
        status: 'active'
      });

      await listing.save();

      // Update user stats
      user.stats.totalListings += 1;
      user.stats.activeListings += 1;
      await user.save();

      await cacheUtils.del(`user_listings:${userId}`);

      return {
        success: true,
        listing: listing.toJSON(),
        message: 'Listing created successfully'
      };
    } catch (error) {
      console.error('Create Listing Error:', error);
      throw error;
    }
  }

  // Get listing by ID (accepts ObjectId or seo slug) with caching
  async getListingById(listingId, userId = null) {
    try {
      const cacheKey = `listing:${listingId}`;

      let listing = await cacheUtils.get(cacheKey);
      if (listing) {
        return listing;
      }

      let query;
      if (mongoose.isValidObjectId(listingId)) {
        query = Listing.findById(listingId);
      } else {
        query = Listing.findOne({ 'seo.slug': listingId });
      }

      listing = await query
        .populate('seller', 'username firstName lastName avatar phone stats badges createdAt')
        .populate('category', 'name slug')
        .populate('subcategory', 'name slug');

      if (!listing) {
        throw new Error('Listing not found');
      }

      await cacheUtils.set(cacheKey, listing, this.CACHE_TTL);

      // Increment view count (fire and forget)
      this.incrementViewCount(listing._id, userId).catch(() => {});

      return listing;
    } catch (error) {
      console.error('Get Listing Error:', error);
      throw error;
    }
  }

  // Update listing with validation
  async updateListing(listingId, userId, updateData) {
    try {
      const listing = await Listing.findById(listingId);
      if (!listing) {
        throw new Error('Listing not found');
      }

      if (listing.seller.toString() !== String(userId)) {
        throw new Error('Not authorized to update this listing');
      }

      // Resolve category refs if provided
      if (updateData.category) {
        const cat = await this.resolveCategoryRef(updateData.category);
        if (cat) updateData.category = cat._id;
      }
      if (updateData.subcategory) {
        const sub = await this.resolveCategoryRef(updateData.subcategory);
        updateData.subcategory = sub ? sub._id : null;
      }
      if (updateData.images) {
        updateData.images = this.normalizeImages(updateData.images);
      }

      Object.assign(listing, updateData);
      await listing.save();

      await cacheUtils.del(`listing:${listingId}`);
      await cacheUtils.del(`user_listings:${userId}`);

      return {
        success: true,
        listing: listing.toJSON(),
        message: 'Listing updated successfully'
      };
    } catch (error) {
      console.error('Update Listing Error:', error);
      throw error;
    }
  }

  // Delete listing (soft delete)
  async deleteListing(listingId, userId) {
    try {
      const listing = await Listing.findById(listingId);
      if (!listing) {
        throw new Error('Listing not found');
      }

      if (listing.seller.toString() !== String(userId)) {
        throw new Error('Not authorized to delete this listing');
      }

      listing.status = 'deleted';
      await listing.save();

      const user = await User.findById(userId);
      if (user) {
        user.stats.activeListings = Math.max(0, user.stats.activeListings - 1);
        await user.save();
      }

      await cacheUtils.del(`listing:${listingId}`);
      await cacheUtils.del(`user_listings:${userId}`);

      return {
        success: true,
        message: 'Listing deleted successfully'
      };
    } catch (error) {
      console.error('Delete Listing Error:', error);
      throw error;
    }
  }

  // Get user's listings with pagination and filtering
  async getUserListings(userId, options = {}) {
    try {
      const {
        page = 1,
        limit = this.DEFAULT_LIMIT,
        status = 'active',
        category = null,
        sortBy = 'createdAt',
        sortOrder = -1
      } = options;

      const cacheKey = `user_listings:${userId}:${page}:${limit}:${status}:${category}:${sortBy}:${sortOrder}`;

      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const query = { seller: userId };
      if (status && status !== 'all') {
        query.status = status === 'active' ? { $in: ACTIVE_STATUSES } : status;
      }

      if (category) {
        const cat = await this.resolveCategoryRef(category);
        if (cat) query.category = cat._id;
      }

      const skip = (page - 1) * limit;

      const listings = await Listing.find(query)
        .populate('category', 'name slug')
        .populate('subcategory', 'name slug')
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(Math.min(limit, this.MAX_LIMIT))
        .lean();

      const total = await Listing.countDocuments(query);

      const result = {
        listings,
        pagination: {
          current: page,
          limit,
          total,
          pages: Math.ceil(total / limit),
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      };

      await cacheUtils.set(cacheKey, result, this.CACHE_TTL);

      return result;
    } catch (error) {
      console.error('Get User Listings Error:', error);
      throw error;
    }
  }

  // Search/browse listings with filters
  async searchListings(searchOptions) {
    try {
      const {
        query = '',
        city = null,
        category = null,
        subcategory = null,
        minPrice = null,
        maxPrice = null,
        condition = null,
        negotiable = null,
        featured = false,
        verified = false,
        lat = null,
        lng = null,
        radius = null,
        seller = null,
        status = 'active',
        page = 1,
        limit = this.DEFAULT_LIMIT,
        sortBy = 'newest',
        sortOrder = -1
      } = searchOptions;

      const cacheKey = `search:${JSON.stringify(searchOptions)}:${page}:${limit}`;

      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const searchQuery = { $and: [] };

      // Status filter
      if (status === 'active') {
        searchQuery.$and.push({ status: { $in: ACTIVE_STATUSES } });
      } else if (status && status !== 'all') {
        searchQuery.$and.push({ status });
      }

      // Text search
      if (query) {
        searchQuery.$and.push({
          $or: [
            { title: { $regex: query, $options: 'i' } },
            { description: { $regex: query, $options: 'i' } },
            { tags: { $in: [new RegExp(query, 'i')] } }
          ]
        });
      }

      // City filter (case-insensitive exact match)
      if (city) {
        searchQuery.$and.push({
          'location.city': { $regex: `^${String(city).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' }
        });
      }

      // Category filters — resolve slug/id; subcategory docs filter `subcategory`,
      // top-level docs filter `category`
      if (category) {
        const catDoc = await this.resolveCategoryRef(category);
        if (catDoc) {
          if (catDoc.parent) {
            searchQuery.$and.push({ subcategory: catDoc._id });
          } else {
            searchQuery.$and.push({ category: catDoc._id });
          }
        }
      }
      if (subcategory) {
        const subDoc = await this.resolveCategoryRef(subcategory);
        if (subDoc) {
          searchQuery.$and.push({ subcategory: subDoc._id });
        }
      }

      // Price filters
      if (minPrice !== null && minPrice !== undefined && minPrice !== '') {
        searchQuery.$and.push({ price: { $gte: Number(minPrice) } });
      }
      if (maxPrice !== null && maxPrice !== undefined && maxPrice !== '') {
        searchQuery.$and.push({ price: { $lte: Number(maxPrice) } });
      }

      // Condition filter
      if (condition) {
        const condMap = {
          'brand-new': 'new',
          'like-new': 'like_new',
          'used': 'good',
          'not-working': 'poor'
        };
        searchQuery.$and.push({ condition: condMap[condition] || condition });
      }

      // Negotiable filter
      if (negotiable === true || negotiable === 'true') {
        searchQuery.$and.push({ negotiable: true });
      } else if (negotiable === false || negotiable === 'false') {
        searchQuery.$and.push({ negotiable: false });
      }

      // Featured filter
      if (featured === true || featured === 'true') {
        searchQuery.$and.push({
          $or: [
            { featured: true, $or: [{ featuredUntil: null }, { featuredUntil: { $gte: new Date() } }] },
            { premium: true, $or: [{ premiumUntil: null }, { premiumUntil: { $gte: new Date() } }] }
          ]
        });
      }

      // Verified sellers only
      if (verified === true || verified === 'true') {
        const verifiedUsers = await User.find({
          'badges.type': 'verified',
          status: 'active'
        }).select('_id').lean();
        searchQuery.$and.push({
          seller: { $in: verifiedUsers.map((u) => u._id) }
        });
      }

      // Geo radius filter (requires lat/lng)
      if (lat !== null && lng !== null && radius) {
        searchQuery.$and.push({
          'location.coordinates': {
            $near: {
              $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
              $maxDistance: Number(radius) * 1000
            }
          }
        });
      }

      // Specific seller
      if (seller && mongoose.isValidObjectId(seller)) {
        searchQuery.$and.push({ seller });
      }

      // Sorting
      const sortMap = {
        newest: { createdAt: -1 },
        'price-low': { price: 1 },
        'price-high': { price: -1 },
        popular: { 'stats.views': -1 },
        relevance: { 'stats.views': -1, createdAt: -1 }
      };
      const sort = sortMap[sortBy] || { createdAt: sortOrder };

      const skip = (page - 1) * limit;
      const safeLimit = Math.min(Number(limit) || this.DEFAULT_LIMIT, this.MAX_LIMIT);

      const listings = await Listing.find(searchQuery)
        .populate('seller', 'username firstName lastName avatar phone stats badges createdAt')
        .populate('category', 'name slug')
        .populate('subcategory', 'name slug')
        .sort(sort)
        .skip(skip)
        .limit(safeLimit)
        .lean();

      const total = await Listing.countDocuments(searchQuery);

      const result = {
        listings,
        pagination: {
          current: page,
          limit: safeLimit,
          total,
          pages: Math.ceil(total / safeLimit),
          hasNext: page * safeLimit < total,
          hasPrev: page > 1
        }
      };

      await cacheUtils.set(cacheKey, result, this.CACHE_TTL / 2);

      return result;
    } catch (error) {
      console.error('Search Listings Error:', error);
      throw error;
    }
  }

  // Get listings by location
  async getListingsByLocation(latitude, longitude, radius = 50, limit = 20) {
    try {
      const cacheKey = `location:${latitude}:${longitude}:${radius}:${limit}`;

      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const listings = await Listing.find({
        status: { $in: ACTIVE_STATUSES },
        'location.coordinates': {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [longitude, latitude]
            },
            $maxDistance: radius * 1000
          }
        }
      })
        .populate('seller', 'username firstName lastName avatar')
        .populate('category', 'name slug')
        .sort({ featured: -1, premium: -1, createdAt: -1 })
        .limit(limit)
        .lean();

      await cacheUtils.set(cacheKey, listings, this.CACHE_TTL);

      return listings;
    } catch (error) {
      console.error('Get Listings by Location Error:', error);
      throw error;
    }
  }

  // Get trending listings
  async getTrendingListings(limit = 20, timeRange = 7) {
    try {
      const cacheKey = `trending:${limit}:${timeRange}`;

      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const timeAgo = new Date(Date.now() - timeRange * 24 * 60 * 60 * 1000);

      const listings = await Listing.find({
        status: { $in: ACTIVE_STATUSES },
        'stats.favorites': { $gte: 1 },
        createdAt: { $gte: timeAgo }
      })
        .populate('seller', 'username firstName lastName avatar')
        .populate('category', 'name slug')
        .sort({ 'stats.favorites': -1, 'stats.views': -1 })
        .limit(limit)
        .lean();

      await cacheUtils.set(cacheKey, listings, this.CACHE_TTL);

      return listings;
    } catch (error) {
      console.error('Get Trending Listings Error:', error);
      throw error;
    }
  }

  // Get featured listings
  async getFeaturedListings(limit = 20, city = null) {
    try {
      const cacheKey = `featured:${limit}:${city || 'all'}`;

      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const now = new Date();
      const query = {
        status: { $in: ACTIVE_STATUSES },
        $or: [
          { featured: true, $or: [{ featuredUntil: null }, { featuredUntil: { $gte: now } }] },
          { premium: true, $or: [{ premiumUntil: null }, { premiumUntil: { $gte: now } }] }
        ]
      };

      if (city) {
        query['location.city'] = { $regex: `^${String(city).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' };
      }

      const listings = await Listing.find(query)
        .populate('seller', 'username firstName lastName avatar phone stats badges createdAt')
        .populate('category', 'name slug')
        .sort({ featured: -1, premium: -1, createdAt: -1 })
        .limit(limit)
        .lean();

      await cacheUtils.set(cacheKey, listings, this.CACHE_TTL);

      return listings;
    } catch (error) {
      console.error('Get Featured Listings Error:', error);
      throw error;
    }
  }

  // Increment view count
  async incrementViewCount(listingId, userId = null) {
    try {
      const listing = await Listing.findById(listingId);
      if (!listing) {
        throw new Error('Listing not found');
      }

      listing.stats.views += 1;

      if (userId && listing.seller.toString() !== String(userId)) {
        listing.stats.uniqueViews += 1;
      }

      listing.stats.lastViewed = new Date();
      await listing.save();

      await cacheUtils.del(`listing:${listingId}`);

      return { success: true, views: listing.stats.views };
    } catch (error) {
      console.error('Increment View Count Error:', error);
      throw error;
    }
  }

  // Add to favorites
  async addToFavorites(listingId, userId) {
    try {
      const listing = await Listing.findById(listingId);
      if (!listing) {
        throw new Error('Listing not found');
      }

      listing.stats.favorites += 1;
      await listing.save();

      await cacheUtils.del(`listing:${listingId}`);

      return { success: true, favorites: listing.stats.favorites };
    } catch (error) {
      console.error('Add to Favorites Error:', error);
      throw error;
    }
  }

  // Remove from favorites
  async removeFromFavorites(listingId, userId) {
    try {
      const listing = await Listing.findById(listingId);
      if (!listing) {
        throw new Error('Listing not found');
      }

      if (listing.stats.favorites > 0) {
        listing.stats.favorites -= 1;
        await listing.save();
      }

      await cacheUtils.del(`listing:${listingId}`);

      return { success: true, favorites: listing.stats.favorites };
    } catch (error) {
      console.error('Remove from Favorites Error:', error);
      throw error;
    }
  }

  // Get nearby listings
  async getNearbyListings(latitude, longitude, radius = 10, limit = 10) {
    try {
      const cacheKey = `nearby:${latitude}:${longitude}:${radius}:${limit}`;

      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const listings = await Listing.find({
        status: { $in: ACTIVE_STATUSES },
        'location.coordinates': {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [longitude, latitude]
            },
            $maxDistance: radius * 1000
          }
        }
      })
        .populate('seller', 'username firstName lastName avatar')
        .populate('category', 'name slug')
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();

      await cacheUtils.set(cacheKey, listings, this.CACHE_TTL / 4);

      return listings;
    } catch (error) {
      console.error('Get Nearby Listings Error:', error);
      throw error;
    }
  }

  // Get recommended listings
  async getRecommendedListings(userId, limit = 10) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const cacheKey = `recommended:${userId}:${limit}`;

      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const userCategories = await Listing.distinct('category', {
        seller: userId,
        status: { $in: ACTIVE_STATUSES }
      });

      const listings = await Listing.find({
        _id: { $ne: userId },
        status: { $in: ACTIVE_STATUSES },
        category: { $in: userCategories },
        seller: { $ne: userId }
      })
        .populate('seller', 'username firstName lastName avatar')
        .populate('category', 'name slug')
        .sort({ 'stats.views': -1, 'stats.favorites': -1 })
        .limit(limit)
        .lean();

      await cacheUtils.set(cacheKey, listings, this.CACHE_TTL);

      return listings;
    } catch (error) {
      console.error('Get Recommended Listings Error:', error);
      throw error;
    }
  }

  // Clear listing cache
  async clearListingCache(listingId = null) {
    try {
      if (listingId) {
        await cacheUtils.del(`listing:${listingId}`);
      } else {
        console.log('Clearing listing cache');
      }
    } catch (error) {
      console.error('Clear Listing Cache Error:', error);
      throw error;
    }
  }
}

module.exports = new ListingService();
