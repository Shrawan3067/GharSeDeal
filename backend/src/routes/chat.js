const express = require('express');
const router = express.Router();
const chatService = require('../services/chatService');
const { authenticateToken } = require('../middleware/auth');

// All chat routes require authentication
router.use(authenticateToken);

const uid = (req) => req.user._id || req.user.id;

// GET /api/v1/chat - list current user's chats
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const result = await chatService.getUserChats(uid(req), {
      page: parseInt(page),
      limit: parseInt(limit)
    });
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('Get chats error:', error);
    res.status(500).json({ success: false, message: 'Failed to get chats' });
  }
});

// POST /api/v1/chat - start/find a chat with another user
// body: { userId } or { participantIds: [...] }
router.post('/', async (req, res) => {
  try {
    let participants = req.body.participantIds || [];
    if (req.body.userId) participants.push(req.body.userId);
    participants = [...new Set([uid(req), ...participants])];

    if (participants.length < 2) {
      return res.status(400).json({ success: false, message: 'At least one other participant required' });
    }

    const chat = await chatService.initializeChat(participants);
    const populated = await chat.populate([
      { path: 'participants', select: 'username firstName lastName avatar phone' },
      { path: 'lastMessage' }
    ]);
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    console.error('Create chat error:', error);
    res.status(400).json({ success: false, message: error.message || 'Failed to create chat' });
  }
});

// GET /api/v1/chat/:chatId/messages
router.get('/:chatId/messages', async (req, res) => {
  try {
    const { page = 1, limit = 50, before } = req.query;
    const result = await chatService.getChatMessages(req.params.chatId, uid(req), {
      page: parseInt(page),
      limit: parseInt(limit),
      before
    });
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(error.message === 'Chat not found' ? 404 : 403).json({
      success: false,
      message: error.message || 'Failed to get messages'
    });
  }
});

// POST /api/v1/chat/:chatId/message
router.post('/:chatId/message', async (req, res) => {
  try {
    const { content, type = 'text', replyTo } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: 'Message content required' });
    }
    const message = await chatService.sendMessage(req.params.chatId, uid(req), {
      content,
      type,
      replyTo
    });
    res.status(201).json({ success: true, data: message });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(error.message === 'Chat not found' ? 404 : 403).json({
      success: false,
      message: error.message || 'Failed to send message'
    });
  }
});

// PUT /api/v1/chat/:chatId/read - mark messages as read
router.put('/:chatId/read', async (req, res) => {
  try {
    const result = await chatService.markMessagesAsRead(req.params.chatId, uid(req));
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message || 'Failed to mark as read' });
  }
});

// GET /api/v1/chat/:chatId/typing-users
router.get('/:chatId/typing-users', async (req, res) => {
  try {
    const typingUsers = await chatService.getTypingUsers(req.params.chatId);
    res.json({ success: true, data: typingUsers });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message || 'Failed to get typing users' });
  }
});

// PUT /api/v1/chat/:chatId/typing
router.put('/:chatId/typing', async (req, res) => {
  try {
    const { isTyping } = req.body;
    await chatService.setTyping(req.params.chatId, uid(req), !!isTyping);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message || 'Failed to set typing' });
  }
});

// DELETE /api/v1/chat/:chatId
router.delete('/:chatId', async (req, res) => {
  try {
    const result = await chatService.deleteChat(req.params.chatId, uid(req));
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message || 'Failed to delete chat' });
  }
});

module.exports = router;
