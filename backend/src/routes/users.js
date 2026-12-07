const express = require('express');
const router = express.Router();
const { User } = require('../models/User');
const { Listing } = require('../models/Listing');
const { authenticateToken, optionalAuth } = require('../middleware/auth');
const { cacheUtils } = require('../config/redis');
const mongoose = require('mongoose');

const ACTIVE_STATUSES = ['active', 'featured', 'premium'];
const PUBLIC_FIELDS = 'username firstName lastName avatar phone stats badges createdAt';

// Public seller profile shape used by the frontend
function toPublicUser(user, listingCount = 0) {
  return {
    id: user._id,
    name: user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username,
    username: user.username,
    avatar: user.avatar || null,
    phone: user.phone || '',
    verified: (user.badges || []).some((b) => b.type === 'verified'),
    rating: user.stats?.rating || 0,
    reviews: user.stats?.reviewCount || 0,
    memberSince: user.createdAt ? new Date(user.createdAt).getFullYear().toString() : '',
    location: user.location?.city || user.preferences?.city || '',
    stats: {
      totalListings: listingCount || user.stats?.totalListings || 0,
      activeListings: listingCount || user.stats?.activeListings || 0,
      responseRate: user.stats?.responseRate || 0,
      responseTime: user.stats?.responseTime || ''
    }
  };
}

// GET /api/v1/users/profile - Get current user profile (authenticated)
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user._id || req.user.id)
      .select('-password -refreshToken -passwordResetToken -emailVerificationToken');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ success: false, message: 'Failed to get profile' });
  }
});

// PUT /api/v1/users/profile - Update current user profile (authenticated)
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const allowed = ['firstName', 'lastName', 'phone', 'avatar', 'bio', 'location', 'preferences'];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const user = await User.findByIdAndUpdate(
      req.user._id || req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password -refreshToken -passwordResetToken -emailVerificationToken');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    await cacheUtils.del(`user:${user._id}`);
    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(400).json({ success: false, message: error.message || 'Failed to update profile' });
  }
});

// PUT /api/v1/users/profile/password
router.put('/profile/password', authenticateToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: 'currentPassword and newPassword required' });
    }
    const user = await User.findById(req.user._id || req.user.id);
    const bcrypt = require('bcryptjs');
    const match = await bcrypt.compare(currentPassword, user.password);
    if (!match) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: 'Password updated' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message || 'Failed to update password' });
  }
});

// GET /api/v1/users/:id - Public user profile
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid user id' });
    }

    const cacheKey = `public_user:${id}`;
    let user = await cacheUtils.get(cacheKey);
    if (!user) {
      user = await User.findById(id).select(PUBLIC_FIELDS).lean();
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      await cacheUtils.set(cacheKey, user, 600);
    }

    const listingCount = await Listing.countDocuments({
      seller: id,
      status: { $in: ACTIVE_STATUSES }
    });

    res.json({ success: true, data: toPublicUser(user, listingCount) });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ success: false, message: 'Failed to get user' });
  }
});

// GET /api/v1/users/:id/listings - Public user's active listings
router.get('/:id/listings', async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 20 } = req.query;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid user id' });
    }

    const user = await User.findById(id).select('_id').lean();
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const safeLimit = Math.min(parseInt(limit) || 20, 100);
    const skip = ((parseInt(page) || 1) - 1) * safeLimit;

    const [listings, total] = await Promise.all([
      Listing.find({ seller: id, status: { $in: ACTIVE_STATUSES } })
        .populate('category', 'name slug')
        .populate('subcategory', 'name slug')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(safeLimit)
        .lean(),
      Listing.countDocuments({ seller: id, status: { $in: ACTIVE_STATUSES } })
    ]);

    res.json({
      success: true,
      data: {
        listings,
        pagination: {
          current: parseInt(page) || 1,
          limit: safeLimit,
          total,
          pages: Math.ceil(total / safeLimit)
        }
      }
    });
  } catch (error) {
    console.error('Get user listings error:', error);
    res.status(500).json({ success: false, message: 'Failed to get user listings' });
  }
});

module.exports = router;
