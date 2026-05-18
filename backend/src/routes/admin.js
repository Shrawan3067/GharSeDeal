const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const authMiddleware = authenticateToken;
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

// Admin middleware to check if user is admin
const adminMiddleware = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Access denied. Admin only.'
    });
  }
  next();
};

// Get all users (admin only)
router.get('/users', authMiddleware, adminMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: []
  });
}));

// Get all listings (admin only)
router.get('/listings', authMiddleware, adminMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: []
  });
}));

// Get system stats (admin only)
router.get('/stats', authMiddleware, adminMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      users: 0,
      listings: 0,
      chats: 0
    }
  });
}));

module.exports = router;
