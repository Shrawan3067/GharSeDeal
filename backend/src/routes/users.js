const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const authMiddleware = authenticateToken;
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

// Get user profile
router.get('/profile', authMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: req.user
  });
}));

// Update user profile
router.put('/profile', authMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    message: 'Profile updated successfully'
  });
}));

module.exports = router;
