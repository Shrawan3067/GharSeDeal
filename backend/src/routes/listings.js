const express = require('express');
const router = express.Router();
const listingService = require('../services/listingService');
const { authenticateToken } = require('../middleware/auth');
const { cacheUtils } = require('../config/redis');

// Get all listings with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      category,
      subcategory,
      city,
      minPrice,
      maxPrice,
      condition,
      negotiable,
      featured,
      verified,
      sortBy = 'newest',
      sortOrder = -1,
      search,
      status,
      mine,
      seller
    } = req.query;

    // Seller's own listings (authenticated)
    if (mine === 'true' || mine === '1') {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required'
        });
      }
      const result = await listingService.getUserListings(req.user._id || req.user.id, {
        page: parseInt(page),
        limit: parseInt(limit),
        status: status || 'all',
        category,
        sortBy: 'createdAt',
        sortOrder: -1
      });
      return res.json({
        success: true,
        data: {
          listings: result.listings,
          pagination: result.pagination
        }
      });
    }

    const result = await listingService.searchListings({
      query: search || '',
      city,
      category,
      subcategory,
      minPrice,
      maxPrice,
      condition,
      negotiable,
      featured,
      verified,
      seller: seller === 'me' && req.user ? (req.user._id || req.user.id) : seller,
      status: status || 'active',
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder: parseInt(sortOrder)
    });

    res.json({
      success: true,
      data: {
        listings: result.listings,
        pagination: result.pagination
      }
    });
  } catch (error) {
    console.error('Get listings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get listings'
    });
  }
});

// Get featured listings
router.get('/featured', async (req, res) => {
  try {
    const { city, limit = 20 } = req.query;
    const listings = await listingService.getFeaturedListings(parseInt(limit), city);
    res.json({ success: true, data: listings });
  } catch (error) {
    console.error('Get featured listings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get featured listings'
    });
  }
});

// Get user's own listings (authenticated)
router.get('/mine', authenticateToken, async (req, res) => {
  try {
    const { status = 'all', page = 1, limit = 20 } = req.query;
    const result = await listingService.getUserListings(req.user._id || req.user.id, {
      page: parseInt(page),
      limit: parseInt(limit),
      status,
      sortBy: 'createdAt',
      sortOrder: -1
    });
    res.json({
      success: true,
      data: {
        listings: result.listings,
        pagination: result.pagination
      }
    });
  } catch (error) {
    console.error('Get my listings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get listings'
    });
  }
});

// Get trending listings
router.get('/trending', async (req, res) => {
  try {
    const { limit = 20, days = 7 } = req.query;
    const listings = await listingService.getTrendingListings(parseInt(limit), parseInt(days));
    res.json({ success: true, data: listings });
  } catch (error) {
    console.error('Get trending listings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get trending listings'
    });
  }
});

// Get nearby listings
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, radius = 10, limit = 10 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required'
      });
    }

    const listings = await listingService.getNearbyListings(
      parseFloat(lat),
      parseFloat(lng),
      parseFloat(radius),
      parseInt(limit)
    );

    res.json({ success: true, data: listings });
  } catch (error) {
    console.error('Get nearby listings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get nearby listings'
    });
  }
});

// Get listing by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?._id || req.user?.id || null;

    const listing = await listingService.getListingById(id, userId);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    res.json({ success: true, data: listing });
  } catch (error) {
    console.error('Get listing error:', error);
    res.status(404).json({
      success: false,
      message: error.message || 'Listing not found'
    });
  }
});

// Create new listing (requires authentication)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const listingData = {
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      currency: req.body.currency || 'INR',
      negotiable: req.body.negotiable,
      category: req.body.category,
      subcategory: req.body.subcategory,
      condition: req.body.condition,
      brand: req.body.brand,
      model: req.body.model,
      year: req.body.year,
      location: req.body.location,
      images: req.body.images,
      videos: req.body.videos,
      tags: req.body.tags,
      attributes: req.body.attributes
    };

    const result = await listingService.createListing(listingData, req.user._id || req.user.id);

    res.status(201).json(result);
  } catch (error) {
    console.error('Create listing error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create listing'
    });
  }
});

// Update listing (requires authentication)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await listingService.updateListing(id, req.user._id || req.user.id, req.body);

    res.json(result);
  } catch (error) {
    console.error('Update listing error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update listing'
    });
  }
});

// Delete listing (requires authentication)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await listingService.deleteListing(id, req.user._id || req.user.id);

    res.json(result);
  } catch (error) {
    console.error('Delete listing error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to delete listing'
    });
  }
});

module.exports = router;
