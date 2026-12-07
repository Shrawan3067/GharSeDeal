const { Chat } = require('../models/Chat');
const { Message } = require('../models/Message');
const { User } = require('../models/User');
const { cacheUtils, pubSubUtils } = require('../config/redis');

class ChatService {
  constructor() {
    this.MESSAGE_LIMIT = 100;
    this.MESSAGE_HISTORY_LIMIT = 50;
    this.TYPING_TIMEOUT = 5000; // 5 seconds
    this.OFFLINE_TIMEOUT = 60000; // 1 minute
  }

  // Initialize chat room
  async initializeChat(participantIds) {
    try {
      // Create or get existing chat
      let chat = await this.getChatByParticipants(participantIds);
      
      if (!chat) {
        chat = new Chat({
          participants: participantIds,
          type: 'direct',
          status: 'active'
        });
        await chat.save();
      }

      // Add participants to online status
      await this.updateParticipantsOnlineStatus(participantIds, true);

      return chat;
    } catch (error) {
      console.error('Initialize Chat Error:', error);
      throw error;
    }
  }

  // Get chat by participants
  async getChatByParticipants(participantIds) {
    try {
      const chat = await Chat.findOne({
        participants: { $all: participantIds },
        type: 'direct'
      })
        .populate('participants', 'username firstName lastName avatar')
        .lean();

      return chat;
    } catch (error) {
      console.error('Get Chat Error:', error);
      return null;
    }
  }

  // Send message with real-time delivery
  async sendMessage(chatId, senderId, messageData) {
    try {
      const chat = await Chat.findById(chatId);
      if (!chat) {
        throw new Error('Chat not found');
      }

      // Validate sender is participant
      if (!chat.participants.some(p => p.toString() === String(senderId))) {
        throw new Error('Not authorized to send message in this chat');
      }

      // Create message
      const message = new Message({
        chatId,
        sender: senderId,
        type: messageData.type || 'text',
        content: messageData.content,
        metadata: messageData.metadata || {},
        status: 'sent',
        readBy: [senderId] // Sender has read their own message
      });

      await message.save();

      // Update chat's last message
      chat.lastMessage = message._id;
      chat.lastActivity = new Date();
      await chat.save();

      // Get populated message for socket emission
      const populatedMessage = await Message.findById(message._id)
        .populate('sender', 'username firstName lastName avatar')
        .lean();

      // Emit to all participants in real-time
      const socketData = {
        type: 'new_message',
        chatId,
        message: populatedMessage,
        sender: senderId
      };

      await pubSubUtils.publish(`chat:${chatId}`, socketData);

      // Update unread counts for other participants
      await this.updateUnreadCounts(chatId, senderId, 1);

      // Update user stats
      await this.updateUserMessageStats(senderId);

      return populatedMessage;
    } catch (error) {
      console.error('Send Message Error:', error);
      throw error;
    }
  }

  // Mark messages as read
  async markMessagesAsRead(chatId, userId, messageIds = null) {
    try {
      const chat = await Chat.findById(chatId);
      if (!chat) {
        throw new Error('Chat not found');
      }

      // Validate user is participant
      if (!chat.participants.some(p => p.toString() === String(userId))) {
        throw new Error('Not authorized to read messages in this chat');
      }

      let updateQuery = {
        chatId,
        readBy: { $addToSet: userId }
      };

      // If specific message IDs provided, only mark those
      if (messageIds) {
        updateQuery._id = { $in: messageIds };
      }

      await Message.updateMany(
        { chatId, 'readBy': { $ne: userId } },
        updateQuery
      );

      // Update user's unread count
      const unreadCount = await Message.countDocuments({
        chatId,
        sender: { $ne: userId },
        'readBy': { $ne: userId }
      });

      // Emit read status in real-time
      const socketData = {
        type: 'messages_read',
        chatId,
        userId,
        messageIds,
        unreadCount: 0
      };

      await pubSubUtils.publish(`chat:${chatId}`, socketData);

      return { success: true, unreadCount };
    } catch (error) {
      console.error('Mark Messages Read Error:', error);
      throw error;
    }
  }

  // Get chat messages with pagination
  async getChatMessages(chatId, userId, options = {}) {
    try {
      const {
        page = 1,
        limit = this.MESSAGE_LIMIT,
        before = null
      } = options;

      const chat = await Chat.findById(chatId);
      if (!chat) {
        throw new Error('Chat not found');
      }

      // Validate user is participant
      if (!chat.participants.some(p => p.toString() === String(userId))) {
        throw new Error('Not authorized to view this chat');
      }

      // Build query
      const query = { chatId };
      
      // If 'before' parameter provided, get messages before that message
      if (before) {
        query.createdAt = { $lt: new Date(before) };
      }

      // Get messages with pagination
      const skip = (page - 1) * limit;
      const messages = await Message.find(query)
        .populate('sender', 'username firstName lastName avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

      // Get total count
      const total = await Message.countDocuments(query);

      // Mark messages as read by this user
      await Message.updateMany(
        { chatId, 'readBy': { $ne: userId } },
        { $addToSet: { readBy: userId } }
      );

      const result = {
        messages,
        pagination: {
          current: page,
          limit,
          total,
          pages: Math.ceil(total / limit),
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      };

      return result;
    } catch (error) {
      console.error('Get Chat Messages Error:', error);
      throw error;
    }
  }

  // Handle typing indicators
  async setTyping(chatId, userId, isTyping = true) {
    try {
      const chat = await Chat.findById(chatId);
      if (!chat) {
        throw new Error('Chat not found');
      }

      // Validate user is participant
      if (!chat.participants.some(p => p.toString() === String(userId))) {
        throw new Error('Not authorized in this chat');
      }

      // Set typing status in cache with TTL
      const typingKey = `typing:${chatId}:${userId}`;
      
      if (isTyping) {
        await cacheUtils.set(typingKey, true, this.TYPING_TIMEOUT / 1000);
      } else {
        await cacheUtils.del(typingKey);
      }

      // Emit typing status
      const socketData = {
        type: 'typing_status',
        chatId,
        userId,
        isTyping
      };

      await pubSubUtils.publish(`chat:${chatId}`, socketData);

      return { success: true };
    } catch (error) {
      console.error('Set Typing Error:', error);
      throw error;
    }
  }

  // Get typing users in chat
  async getTypingUsers(chatId) {
    try {
      const pattern = `typing:${chatId}:*`;
      const typingKeys = await cacheUtils.mget(pattern);
      
      const typingUsers = [];
      for (const key of typingKeys) {
        const isTyping = await cacheUtils.get(key);
        if (isTyping) {
          const userId = key.split(':')[2];
          typingUsers.push(userId);
        }
      }

      return typingUsers;
    } catch (error) {
      console.error('Get Typing Users Error:', error);
      return [];
    }
  }

  // Update user online status
  async updateOnlineStatus(userId, isOnline = true) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const onlineKey = `online:${userId}`;
      
      if (isOnline) {
        await cacheUtils.set(onlineKey, true, this.OFFLINE_TIMEOUT / 1000);
        user.lastSeen = new Date();
      } else {
        await cacheUtils.del(onlineKey);
        user.lastSeen = new Date();
      }

      await user.save();

      // Emit status change
      const socketData = {
        type: 'user_status',
        userId,
        isOnline,
        lastSeen: user.lastSeen
      };

      await pubSubUtils.publish(`user:${userId}`, socketData);

      return { success: true };
    } catch (error) {
      console.error('Update Online Status Error:', error);
      throw error;
    }
  }

  // Update participants online status
  async updateParticipantsOnlineStatus(participantIds, isOnline = true) {
    try {
      for (const userId of participantIds) {
        await this.updateOnlineStatus(userId, isOnline);
      }
    } catch (error) {
      console.error('Update Participants Online Status Error:', error);
      throw error;
    }
  }

  // Update unread counts
  async updateUnreadCounts(chatId, senderId, increment = 1) {
    try {
      const chat = await Chat.findById(chatId);
      if (!chat) {
        return;
      }

      // Update unread count for all participants except sender
      const otherParticipants = chat.participants.filter(id => id.toString() !== senderId);
      
      for (const participantId of otherParticipants) {
        await User.findByIdAndUpdate(participantId, {
          $inc: { 'stats.totalMessages': increment }
        });
      }

      // Get updated unread counts
      const unreadCounts = await Message.aggregate([
        {
          $match: {
            chatId,
            sender: { $ne: { $in: otherParticipants } },
            'readBy': { $ne: { $in: otherParticipants } }
          }
        },
        {
          $group: {
            _id: '$sender',
            count: { $sum: 1 }
          }
        }
      ]);

      // Emit unread count updates
      const socketData = {
        type: 'unread_count_update',
        chatId,
        unreadCounts
      };

      await pubSubUtils.publish(`chat:${chatId}`, socketData);
    } catch (error) {
      console.error('Update Unread Counts Error:', error);
    }
  }

  // Update user message statistics
  async updateUserMessageStats(userId) {
    try {
      await User.findByIdAndUpdate(userId, {
        $inc: { 'stats.totalMessages': 1 }
      });
    } catch (error) {
      console.error('Update User Message Stats Error:', error);
    }
  }

  // Get user chats
  async getUserChats(userId, options = {}) {
    try {
      const {
        page = 1,
        limit = 20
      } = options;

      const skip = (page - 1) * limit;

      const chats = await Chat.find({
        participants: userId,
        status: 'active'
      })
        .populate('participants', 'username firstName lastName avatar phone')
        .populate('lastMessage')
        .sort({ lastActivity: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

      // Get unread counts for each chat
      const chatIds = chats.map(chat => chat._id);
      const unreadCounts = await Message.aggregate([
        {
          $match: {
            chatId: { $in: chatIds },
            sender: { $ne: userId },
            'readBy': { $ne: userId }
          }
        },
        {
          $group: {
            _id: '$chatId',
            count: { $sum: 1 }
          }
        }
      ]);

      // Create a map of chatId to unread count
      const unreadMap = {};
      unreadCounts.forEach(item => {
        unreadMap[item._id] = item.count;
      });

      // Attach unread counts to chats
      const chatsWithUnread = chats.map(chat => ({
        ...chat,
        unreadCount: unreadMap[chat._id] || 0
      }));

      const total = await Chat.countDocuments({
        participants: userId,
        status: 'active'
      });

      return {
        chats: chatsWithUnread,
        pagination: {
          current: page,
          limit,
          total,
          pages: Math.ceil(total / limit),
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      };
    } catch (error) {
      console.error('Get User Chats Error:', error);
      throw error;
    }
  }

  // Delete chat
  async deleteChat(chatId, userId) {
    try {
      const chat = await Chat.findById(chatId);
      if (!chat) {
        throw new Error('Chat not found');
      }

      // Validate user is participant
      if (!chat.participants.some(p => p.toString() === String(userId))) {
        throw new Error('Not authorized to delete this chat');
      }

      // Soft delete chat
      chat.status = 'deleted';
      await chat.save();

      // Clear chat-related caches
      await cacheUtils.del(`typing:${chatId}:*`);

      // Emit chat deletion
      const socketData = {
        type: 'chat_deleted',
        chatId,
        deletedBy: userId
      };

      await pubSubUtils.publish(`chat:${chatId}`, socketData);

      return { success: true };
    } catch (error) {
      console.error('Delete Chat Error:', error);
      throw error;
    }
  }

  // Get online users
  async getOnlineUsers(userIds) {
    try {
      const onlineUsers = [];
      
      for (const userId of userIds) {
        const onlineKey = `online:${userId}`;
        const isOnline = await cacheUtils.get(onlineKey);
        if (isOnline) {
          const user = await User.findById(userId).select('username firstName lastName avatar').lean();
          if (user) {
            onlineUsers.push({
              ...user,
              isOnline: true
            });
          }
        }
      }

      return onlineUsers;
    } catch (error) {
      console.error('Get Online Users Error:', error);
      return [];
    }
  }
}

module.exports = new ChatService();
