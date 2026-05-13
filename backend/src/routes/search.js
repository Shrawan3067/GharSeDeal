const express = require('express');
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

// Search listings
router.get('/', asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: []
  });
}));

// Get trending listings
router.get('/trending', asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: []
  });
}));

// Get nearby listings
router.get('/nearby', asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: []
  });
}));

module.exports = router;
