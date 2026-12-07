const express = require('express');
const router = express.Router();
const { User } = require('../models/User');
const { Listing } = require('../models/Listing');
const { authenticateToken } = require('../middleware/auth');

// Simple admin guard: authenticated user with admin role
function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Authentication required' });
  }
  const role = req.user.role || 'user';
  if (role !== 'admin' && role !== 'superadmin') {
    return res.status(403).json({ success: false, message: 'Admin access required' });
  }
  next();
}

// GET /api/v1/admin/stats
router.get('/stats', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [totalUsers, totalListings, activeListings, pendingListings, flaggedListings, totalRevenue] =
      await Promise.all([
        User.countDocuments(),
        Listing.countDocuments(),
        Listing.countDocuments({ status: { $in: ['active', 'featured', 'premium'] } }),
        Listing.countDocuments({ status: 'pending' }),
        Listing.countDocuments({ status: 'flagged' }),
        Listing.aggregate([
          { $match: { status: { $in: ['active', 'sold'] } } },
          { $group: { _id: null, total: { $sum: '$price' } } }
        ]).then((r) => r[0]?.total || 0)
      ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        totalListings,
        activeListings,
        pendingListings,
        flaggedListings,
        totalRevenue
      }
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ success: false, message: 'Failed to get stats' });
  }
});

// GET /api/v1/admin/users
router.get('/users', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const query = {};
    if (search) {
      query.$or = [
        { email: { $regex: search, $options: 'i' } },
        { username: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [users, total] = await Promise.all([
      User.find(query)
        .select('username firstName lastName email phone avatar role status createdAt stats')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      User.countDocuments(query)
    ]);
    res.json({
      success: true,
      data: { users, pagination: { current: parseInt(page), limit: parseInt(limit), total } }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get users' });
  }
});

// GET /api/v1/admin/listings
router.get('/listings', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const query = status ? { status } : {};
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [listings, total] = await Promise.all([
      Listing.find(query)
        .populate('seller', 'username firstName lastName email')
        .populate('category', 'name slug')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Listing.countDocuments(query)
    ]);
    res.json({
      success: true,
      data: { listings, pagination: { current: parseInt(page), limit: parseInt(limit), total } }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get listings' });
  }
});

// GET /api/v1/admin/analytics
router.get('/analytics', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const since = new Date(Date.now() - parseInt(days) * 24 * 60 * 60 * 1000);

    const [listingsByDay, usersByDay, categoryStats] = await Promise.all([
      Listing.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ]),
      User.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ]),
      Listing.aggregate([
        { $match: { status: { $in: ['active', 'featured', 'premium', 'sold'] } } },
        { $group: { _id: '$category', count: { $sum: 1 }, revenue: { $sum: '$price' } } },
        { $sort: { count: -1 } },
        { $limit: 10 }
      ])
    ]);

    res.json({
      success: true,
      data: { listingsByDay, usersByDay, categoryStats }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get analytics' });
  }
});

module.exports = router;
