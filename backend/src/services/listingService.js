const { Listing } = require('../models/Listing');
const { User } = require('../models/User');
const { cacheUtils } = require('../config/redis');
const mongoose = require('mongoose');

class ListingService {
  constructor() {
    this.CACHE_TTL = 1800; // 30 minutes
    this.DEFAULT_LIMIT = 20;
    this.MAX_LIMIT = 100;
  }

  // Create new listing with comprehensive validation
  async createListing(listingData, userId) {
    try {
      // Validate user
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      if (user.status !== 'active') {
        throw new Error('Account not active');
      }

      // Create listing object
      const listing = new Listing({
        ...listingData,
        seller: userId,
        status: 'draft'
      });

      await listing.save();

      // Update user stats
      user.stats.totalListings += 1;
      await user.save();

      // Clear user's listings cache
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

  // Get listing by ID with caching
  async getListingById(listingId, userId = null) {
    try {
      const cacheKey = `listing:${listingId}`;
      
      // Try cache first
      let listing = await cacheUtils.get(cacheKey);
      if (listing) {
        return listing;
      }

      // Fetch from database
      listing = await Listing.findById(listingId)
        .populate('seller', 'username firstName lastName avatar')
        .populate('category', 'name slug')
        .populate('subcategory', 'name slug');

      if (!listing) {
        throw new Error('Listing not found');
      }

      // Cache the result
      await cacheUtils.set(cacheKey, listing, this.CACHE_TTL);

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

      // Check ownership
      if (listing.seller.toString() !== userId) {
        throw new Error('Not authorized to update this listing');
      }

      // Update fields
      Object.assign(listing, updateData);
      await listing.save();

      // Clear cache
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

  // Delete listing with cleanup
  async deleteListing(listingId, userId) {
    try {
      const listing = await Listing.findById(listingId);
      if (!listing) {
        throw new Error('Listing not found');
      }

      // Check ownership
      if (listing.seller.toString() !== userId) {
        throw new Error('Not authorized to delete this listing');
      }

      // Soft delete (mark as deleted)
      listing.status = 'deleted';
      await listing.save();

      // Clear caches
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
      
      // Try cache first
      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      // Build query
      const query = {
        seller: userId,
        status: status
      };

      if (category) {
        query.category = category;
      }

      // Calculate skip for pagination
      const skip = (page - 1) * limit;

      // Execute query
      const listings = await Listing.find(query)
        .populate('category', 'name slug')
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean();

      // Get total count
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

      // Cache the result
      await cacheUtils.set(cacheKey, result, this.CACHE_TTL);

      return result;
    } catch (error) {
      console.error('Get User Listings Error:', error);
      throw error;
    }
  }

  // Search listings with advanced filtering
  async searchListings(searchOptions) {
    try {
      const {
        query = '',
        location = null,
        radius = 50,
        category = null,
        subcategory = null,
        minPrice = null,
        maxPrice = null,
        condition = null,
        page = 1,
        limit = this.DEFAULT_LIMIT,
        sortBy = 'relevance',
        sortOrder = -1
      } = searchOptions;

      const cacheKey = `search:${JSON.stringify(searchOptions)}:${page}:${limit}`;
      
      // Try cache first
      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      // Build search query
      const searchQuery = {
        $and: [
          { status: { $in: ['active', 'featured', 'premium'] } }
        ]
      };

      // Text search
      if (query) {
        searchQuery.$and.push({
          $or: [
            { title: { $regex: query, $options: 'i' } },
            { description: { $regex: query, $options: 'i' } },
            { tags: { $in: [new RegExp(query, 'i')] } },
            { 'attributes.name': { $regex: query, $options: 'i' } },
            { 'attributes.value': { $regex: query, $options: 'i' } }
          ]
        });
      }

      // Location-based search
      if (location && location.coordinates) {
        searchQuery.$and.push({
          'location.coordinates': {
            $near: {
              $geometry: {
                type: 'Point',
                coordinates: location.coordinates
              },
              $maxDistance: radius * 1000 // Convert km to meters
            }
          }
        });
      }

      // Category filters
      if (category) {
        searchQuery.$and.push({ category });
      }
      if (subcategory) {
        searchQuery.$and.push({ subcategory });
      }

      // Price filters
      if (minPrice !== null) {
        searchQuery.$and.push({ price: { $gte: minPrice } });
      }
      if (maxPrice !== null) {
        searchQuery.$and.push({ price: { $lte: maxPrice } });
      }

      // Condition filter
      if (condition) {
        searchQuery.$and.push({ condition });
      }

      // Sorting logic
      let sort = {};
      if (sortBy === 'relevance' && query) {
        // Use MongoDB text search score for relevance
        sort = { score: { $meta: 'textScore' } };
      } else if (sortBy === 'price') {
        sort = { price: sortOrder };
      } else if (sortBy === 'date') {
        sort = { createdAt: sortOrder };
      } else if (sortBy === 'popularity') {
        sort = { 'stats.views': sortOrder };
      } else if (sortBy === 'trending') {
        sort = { 'stats.favorites': sortOrder };
      }

      // Execute search
      const skip = (page - 1) * limit;
      
      const listings = await Listing.find(searchQuery)
        .populate('seller', 'username firstName lastName avatar')
        .populate('category', 'name slug')
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean();

      const total = await Listing.countDocuments(searchQuery);

      const result = {
        listings,
        pagination: {
          current: page,
          limit,
          total,
          pages: Math.ceil(total / limit),
          hasNext: page * limit < total,
          hasPrev: page > 1
        },
        searchMeta: {
          query,
          filters: {
            location,
            radius,
            category,
            subcategory,
            minPrice,
            maxPrice,
            condition
          },
          sortBy,
          executionTime: Date.now()
        }
      };

      // Cache the result
      await cacheUtils.set(cacheKey, result, this.CACHE_TTL / 2); // Shorter cache for searches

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
      
      // Try cache first
      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const listings = await Listing.find({
        status: { $in: ['active', 'featured', 'premium'] },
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

      // Cache the result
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
      
      // Try cache first
      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const timeAgo = new Date(Date.now() - timeRange * 24 * 60 * 60 * 1000);

      const listings = await Listing.find({
        status: { $in: ['active', 'featured', 'premium'] },
        'stats.favorites': { $gte: 1 },
        createdAt: { $gte: timeAgo }
      })
        .populate('seller', 'username firstName lastName avatar')
        .populate('category', 'name slug')
        .sort({ 'stats.favorites': -1, 'stats.views': -1 })
        .limit(limit)
        .lean();

      // Cache the result
      await cacheUtils.set(cacheKey, listings, this.CACHE_TTL);

      return listings;
    } catch (error) {
      console.error('Get Trending Listings Error:', error);
      throw error;
    }
  }

  // Get featured listings
  async getFeaturedListings(limit = 20) {
    try {
      const cacheKey = `featured:${limit}`;
      
      // Try cache first
      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const listings = await Listing.find({
        status: { $in: ['featured', 'premium'] },
        featured: true,
        $or: [
          { featuredUntil: { $gte: new Date() } },
          { featuredUntil: null }
        ]
      })
        .populate('seller', 'username firstName lastName avatar')
        .populate('category', 'name slug')
        .sort({ featured: -1, premium: -1, createdAt: -1 })
        .limit(limit)
        .lean();

      // Cache the result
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

      // Increment total views
      listing.stats.views += 1;

      // Increment unique views if user is not the seller
      if (userId && listing.seller.toString() !== userId) {
        listing.stats.uniqueViews += 1;
      }

      listing.stats.lastViewed = new Date();
      await listing.save();

      // Clear cache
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

      // Increment favorites count
      listing.stats.favorites += 1;
      await listing.save();

      // Clear cache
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

      // Decrement favorites count
      if (listing.stats.favorites > 0) {
        listing.stats.favorites -= 1;
        await listing.save();
      }

      // Clear cache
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
      
      // Try cache first
      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      const listings = await Listing.find({
        status: { $in: ['active', 'featured', 'premium'] },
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

      // Cache the result
      await cacheUtils.set(cacheKey, listings, this.CACHE_TTL / 4); // Shorter cache for location-based data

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
      
      // Try cache first
      let cachedResult = await cacheUtils.get(cacheKey);
      if (cachedResult) {
        return cachedResult;
      }

      // Get user's viewed categories and preferences
      const userCategories = await Listing.distinct('category', {
        seller: userId,
        status: 'active'
      });

      // Find similar listings based on user's activity
      const listings = await Listing.find({
        _id: { $ne: userId },
        status: { $in: ['active', 'featured', 'premium'] },
        category: { $in: userCategories },
        seller: { $ne: userId }
      })
        .populate('seller', 'username firstName lastName avatar')
        .populate('category', 'name slug')
        .sort({ 'stats.views': -1, 'stats.favorites': -1 })
        .limit(limit)
        .lean();

      // Cache the result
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
        // Clear all listing-related caches (for admin use)
        const pattern = 'listing:*';
        // Note: In production, use Redis SCAN with MATCH pattern
        console.log('Clearing listing cache pattern:', pattern);
      }
    } catch (error) {
      console.error('Clear Listing Cache Error:', error);
      throw error;
    }
  }
}

module.exports = new ListingService();
