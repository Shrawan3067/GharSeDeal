const express = require('express');
const router = express.Router();
const { Notification } = require('../models/Notification');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);

const uid = (req) => req.user._id || req.user.id;

// GET /api/v1/notifications - list current user's notifications
router.get('/', async (req, res) => {
  try {
    const { unread, limit = 50 } = req.query;
    const query = { user: uid(req) };
    if (unread === 'true' || unread === '1') query.read = false;

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(Math.min(parseInt(limit) || 50, 100))
      .lean();

    const unreadCount = await Notification.countDocuments({ user: uid(req), read: false });

    res.json({
      success: true,
      data: { notifications, unreadCount }
    });
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ success: false, message: 'Failed to get notifications' });
  }
});

// PUT /api/v1/notifications/:id/read
router.put('/:id/read', async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: uid(req) },
      { read: true },
      { new: true }
    );
    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }
    res.json({ success: true, data: notification });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to update notification' });
  }
});

// DELETE /api/v1/notifications/:id
router.delete('/:id', async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      user: uid(req)
    });
    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to delete notification' });
  }
});

// POST /api/v1/notifications - create a notification (for internal/system use)
router.post('/', async (req, res) => {
  try {
    const { userId, type = 'system', title, body, link } = req.body;
    if (!userId || !title) {
      return res.status(400).json({ success: false, message: 'userId and title required' });
    }
    const notification = await Notification.create({
      user: userId,
      type,
      title,
      body,
      link
    });
    res.status(201).json({ success: true, data: notification });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message || 'Failed to create notification' });
  }
});

module.exports = router;
