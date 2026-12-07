const express = require('express');
const router = express.Router();
const listingService = require('../services/listingService');

// GET /api/v1/search - Search listings
router.get('/', async (req, res) => {
  try {
    const {
      q = '',
      query = '',
      city,
      category,
      subcategory,
      minPrice,
      maxPrice,
      condition,
      negotiable,
      featured,
      verified,
      sortBy = 'newest',
      page = 1,
      limit = 20
    } = req.query;

    const result = await listingService.searchListings({
      query: q || query,
      city,
      category,
      subcategory,
      minPrice,
      maxPrice,
      condition,
      negotiable,
      featured,
      verified,
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy
    });

    res.json({
      success: true,
      data: {
        results: result.listings,
        listings: result.listings,
        pagination: result.pagination
      }
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      success: false,
      message: 'Search failed',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// GET /api/v1/search/trending
router.get('/trending', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const listings = await listingService.getTrendingListings(parseInt(limit));
    res.json({ success: true, data: listings });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get trending listings' });
  }
});

// GET /api/v1/search/nearby
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, radius = 10, limit = 10 } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ success: false, message: 'lat and lng required' });
    }
    const listings = await listingService.getNearbyListings(
      parseFloat(lat), parseFloat(lng), parseFloat(radius), parseInt(limit)
    );
    res.json({ success: true, data: listings });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get nearby listings' });
  }
});

// GET /api/v1/search/suggestions
router.get('/suggestions', async (req, res) => {
  try {
    const { q = '' } = req.query;
    if (!q || q.length < 2) {
      return res.json({ success: true, data: [] });
    }
    const { Listing } = require('../models/Listing');
    const listings = await Listing.find({
      status: { $in: ['active', 'featured', 'premium'] },
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { tags: { $in: [new RegExp(q, 'i')] } }
      ]
    })
      .select('title category subcategory')
      .limit(8)
      .lean();

    const suggestions = listings.map((l) => ({
      type: 'listing',
      title: l.title,
      category: l.category,
      subcategory: l.subcategory
    }));

    res.json({ success: true, data: suggestions });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get suggestions' });
  }
});

module.exports = router;
