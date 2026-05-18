const express = require('express');
const multer = require('multer');
const { authenticateToken } = require('../middleware/auth');
const authMiddleware = authenticateToken;
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Upload image
router.post('/image', authMiddleware, upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      error: 'No file uploaded'
    });
  }

  res.json({
    success: true,
    message: 'Image uploaded successfully',
    data: {
      filename: req.file.originalname,
      size: req.file.size
    }
  });
}));

// Upload video
router.post('/video', authMiddleware, upload.single('video'), asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      error: 'No file uploaded'
    });
  }

  res.json({
    success: true,
    message: 'Video uploaded successfully',
    data: {
      filename: req.file.originalname,
      size: req.file.size
    }
  });
}));

module.exports = router;
