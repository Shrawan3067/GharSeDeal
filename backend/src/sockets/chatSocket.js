const { chatService } = require('../services/chatService');
const { sessionUtils } = require('../config/redis');

module.exports = (io) => {
  // Socket authentication middleware already handled in app.js
  
  // Handle new socket connections
  io.on('connection', (socket) => {
    console.log(`🔗 User connected: ${socket.userId}`);
    
    // Join user to their personal room for notifications
    socket.join(`user:${socket.userId}`);
    
    // Handle initial online status
    chatService.updateOnlineStatus(socket.userId, true);
    
    // Handle disconnection
    socket.on('disconnect', async (reason) => {
      console.log(`🔌 User disconnected: ${socket.userId} - ${reason}`);
      
      try {
        await chatService.updateOnlineStatus(socket.userId, false);
        
        // Notify other users in chats about offline status
        const userChats = await chatService.getUserChats(socket.userId);
        for (const chat of userChats.chats) {
          socket.to(`chat:${chat._id}`).emit('user_status', {
            type: 'user_offline',
            userId: socket.userId,
            isOnline: false,
            timestamp: new Date()
          });
        }
      } catch (error) {
        console.error('Error handling disconnect:', error);
      }
    });

    // Handle joining a chat room
    socket.on('join_chat', async (data) => {
      try {
        const { chatId } = data;
        
        if (!chatId) {
          socket.emit('error', { message: 'Chat ID is required' });
          return;
        }

        // Initialize chat and add user to online status
        const chat = await chatService.initializeChat([socket.userId, data.otherUserId]);
        
        // Join socket room for this chat
        socket.join(`chat:${chatId}`);
        
        // Notify other participants that user is online
        socket.to(`chat:${chatId}`).emit('user_status', {
          type: 'user_online',
          userId: socket.userId,
          isOnline: true,
          timestamp: new Date()
        });

        // Send recent messages to the user who joined
        const messages = await chatService.getChatMessages(chatId, socket.userId, {
          limit: 50 // Last 50 messages
        });
        
        socket.emit('chat_history', {
          chatId,
          messages
        });
        
        console.log(`📱 User ${socket.userId} joined chat ${chatId}`);
      } catch (error) {
        console.error('Error joining chat:', error);
        socket.emit('error', { message: 'Failed to join chat' });
      }
    });

    // Handle leaving a chat room
    socket.on('leave_chat', async (data) => {
      try {
        const { chatId } = data;
        
        if (!chatId) {
          socket.emit('error', { message: 'Chat ID is required' });
          return;
        }

        // Leave socket room
        socket.leave(`chat:${chatId}`);
        
        // Notify other participants that user is offline
        socket.to(`chat:${chatId}`).emit('user_status', {
          type: 'user_offline',
          userId: socket.userId,
          isOnline: false,
          timestamp: new Date()
        });

        console.log(`📱 User ${socket.userId} left chat ${chatId}`);
      } catch (error) {
        console.error('Error leaving chat:', error);
        socket.emit('error', { message: 'Failed to leave chat' });
      }
    });

    // Handle sending messages
    socket.on('send_message', async (data) => {
      try {
        const { chatId, messageData } = data;
        
        if (!chatId || !messageData) {
          socket.emit('error', { message: 'Chat ID and message data are required' });
          return;
        }

        // Validate message data
        const { content, type = 'text', metadata = {} } = messageData;
        
        if (!content || content.trim().length === 0) {
          socket.emit('error', { message: 'Message content cannot be empty' });
          return;
        }

        // Send message through service
        const message = await chatService.sendMessage(chatId, socket.userId, {
          content: content.trim(),
          type,
          metadata
        });

        // Broadcast message to all participants in the chat room
        io.to(`chat:${chatId}`).emit('new_message', {
          chatId,
          message
        });

        console.log(`📤 User ${socket.userId} sent message in chat ${chatId}`);
      } catch (error) {
        console.error('Error sending message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Handle typing indicators
    socket.on('typing_start', async (data) => {
      try {
        const { chatId } = data;
        
        if (!chatId) {
          socket.emit('error', { message: 'Chat ID is required' });
          return;
        }

        // Set typing status
        await chatService.setTyping(chatId, socket.userId, true);
        
        // Notify other participants that user is typing
        socket.to(`chat:${chatId}`).emit('typing_status', {
          chatId,
          userId: socket.userId,
          isTyping: true,
          timestamp: new Date()
        });

        console.log(`⌨️ User ${socket.userId} started typing in chat ${chatId}`);
      } catch (error) {
        console.error('Error setting typing status:', error);
        socket.emit('error', { message: 'Failed to set typing status' });
      }
    });

    socket.on('typing_stop', async (data) => {
      try {
        const { chatId } = data;
        
        if (!chatId) {
          socket.emit('error', { message: 'Chat ID is required' });
          return;
        }

        // Clear typing status
        await chatService.setTyping(chatId, socket.userId, false);
        
        // Notify other participants that user stopped typing
        socket.to(`chat:${chatId}`).emit('typing_status', {
          chatId,
          userId: socket.userId,
          isTyping: false,
          timestamp: new Date()
        });

        console.log(`🛑 User ${socket.userId} stopped typing in chat ${chatId}`);
      } catch (error) {
        console.error('Error clearing typing status:', error);
        socket.emit('error', { message: 'Failed to clear typing status' });
      }
    });

    // Handle marking messages as read
    socket.on('mark_messages_read', async (data) => {
      try {
        const { chatId, messageIds } = data;
        
        if (!chatId || !messageIds || !Array.isArray(messageIds)) {
          socket.emit('error', { message: 'Chat ID and message IDs array are required' });
          return;
        }

        // Mark messages as read
        const result = await chatService.markMessagesAsRead(chatId, socket.userId, messageIds);
        
        // Notify about read status
        io.to(`chat:${chatId}`).emit('messages_read', {
          chatId,
          userId: socket.userId,
          messageIds,
          unreadCount: result.unreadCount
        });

        console.log(`📖 User ${socket.userId} marked ${messageIds.length} messages as read in chat ${chatId}`);
      } catch (error) {
        console.error('Error marking messages read:', error);
        socket.emit('error', { message: 'Failed to mark messages as read' });
      }
    });

    // Handle getting typing users in chat
    socket.on('get_typing_users', async (data) => {
      try {
        const { chatId } = data;
        
        if (!chatId) {
          socket.emit('error', { message: 'Chat ID is required' });
          return;
        }

        // Get typing users
        const typingUsers = await chatService.getTypingUsers(chatId);
        
        socket.emit('typing_users', {
          chatId,
          typingUsers
        });

        console.log(`🔍 User ${socket.userId} requested typing users for chat ${chatId}`);
      } catch (error) {
        console.error('Error getting typing users:', error);
        socket.emit('error', { message: 'Failed to get typing users' });
      }
    });

    // Handle getting online users
    socket.on('get_online_users', async (data) => {
      try {
        const { userIds } = data;
        
        if (!userIds || !Array.isArray(userIds)) {
          socket.emit('error', { message: 'User IDs array is required' });
          return;
        }

        // Get online users
        const onlineUsers = await chatService.getOnlineUsers(userIds);
        
        socket.emit('online_users', {
          userIds: onlineUsers
        });

        console.log(`👥 User ${socket.userId} requested online users for ${userIds.length} users`);
      } catch (error) {
        console.error('Error getting online users:', error);
        socket.emit('error', { message: 'Failed to get online users' });
      }
    });

    // Handle chat deletion
    socket.on('delete_chat', async (data) => {
      try {
        const { chatId } = data;
        
        if (!chatId) {
          socket.emit('error', { message: 'Chat ID is required' });
          return;
        }

        // Delete chat
        const result = await chatService.deleteChat(chatId, socket.userId);
        
        if (result.success) {
          // Notify all participants that chat is deleted
          io.to(`chat:${chatId}`).emit('chat_deleted', {
            chatId,
            deletedBy: socket.userId,
            timestamp: new Date()
          });
          
          // Make all participants leave the room
          io.in(`chat:${chatId}`).socketsLeave(`chat:${chatId}`);
        }

        socket.emit('chat_deleted_result', result);
        
        console.log(`🗑️ User ${socket.userId} deleted chat ${chatId}`);
      } catch (error) {
        console.error('Error deleting chat:', error);
        socket.emit('error', { message: 'Failed to delete chat' });
      }
    });

    // Handle getting user chats
    socket.on('get_user_chats', async () => {
      try {
        const chats = await chatService.getUserChats(socket.userId, {
          limit: 20
        });
        
        socket.emit('user_chats', chats);
        
        console.log(`📋 User ${socket.userId} requested their chats (${chats.chats.length} total)`);
      } catch (error) {
        console.error('Error getting user chats:', error);
        socket.emit('error', { message: 'Failed to get user chats' });
      }
    });

    // Handle getting chat messages
    socket.on('get_chat_messages', async (data) => {
      try {
        const { chatId, options = {} } = data;
        
        if (!chatId) {
          socket.emit('error', { message: 'Chat ID is required' });
          return;
        }

        const messages = await chatService.getChatMessages(chatId, socket.userId, options);
        
        socket.emit('chat_messages', {
          chatId,
          messages
        });
        
        console.log(`📨 User ${socket.userId} requested messages for chat ${chatId}`);
      } catch (error) {
        console.error('Error getting chat messages:', error);
        socket.emit('error', { message: 'Failed to get chat messages' });
      }
    });

    // Handle connection errors
    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    // Handle ping for connection health
    socket.on('ping', () => {
      socket.emit('pong');
    });

    // Handle session validation
    socket.on('validate_session', async (data) => {
      try {
        const { sessionId } = data;
        
        if (!sessionId) {
          socket.emit('error', { message: 'Session ID is required' });
          return;
        }

        // Validate session from Redis
        const session = await sessionUtils.getSession(sessionId);
        
        if (!session) {
          socket.emit('session_invalid', { sessionId });
          socket.disconnect();
        } else {
          socket.emit('session_valid', { 
            sessionId, 
            userId: session.userId 
          });
        }
      } catch (error) {
        console.error('Error validating session:', error);
        socket.emit('error', { message: 'Failed to validate session' });
      }
    });

    console.log(`🔌 Chat socket handlers initialized for user: ${socket.userId}`);
  });
};
