const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const authMiddleware = authenticateToken;
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

// Get all notifications
router.get('/', authMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: []
  });
}));

// Mark notification as read
router.put('/:id/read', authMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    message: 'Notification marked as read'
  });
}));

module.exports = router;
