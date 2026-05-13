const { sessionUtils } = require('../config/redis');

module.exports = (io) => {
  // Socket authentication middleware already handled in app.js
  
  // Handle new socket connections
  io.on('connection', (socket) => {
    console.log(`🔗 User connected for notifications: ${socket.userId}`);
    
    // Join user to their personal room for notifications
    socket.join(`user:${socket.userId}`);
    
    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`🔌 User disconnected from notifications: ${socket.userId}`);
    });

    // Handle subscribing to notification types
    socket.on('subscribe_notifications', async (data) => {
      try {
        const { types } = data;
        
        if (!types || !Array.isArray(types)) {
          socket.emit('error', { message: 'Notification types array is required' });
          return;
        }

        // Join rooms for specific notification types
        types.forEach(type => {
          socket.join(`notifications:${type}:${socket.userId}`);
        });

        socket.emit('notification_subscribed', { types });
        
        console.log(`🔔 User ${socket.userId} subscribed to notifications: ${types.join(', ')}`);
      } catch (error) {
        console.error('Error subscribing to notifications:', error);
        socket.emit('error', { message: 'Failed to subscribe to notifications' });
      }
    });

    // Handle unsubscribing from notification types
    socket.on('unsubscribe_notifications', async (data) => {
      try {
        const { types } = data;
        
        if (!types || !Array.isArray(types)) {
          socket.emit('error', { message: 'Notification types array is required' });
          return;
        }

        // Leave rooms for specific notification types
        types.forEach(type => {
          socket.leave(`notifications:${type}:${socket.userId}`);
        });

        socket.emit('notification_unsubscribed', { types });
        
        console.log(`🔕 User ${socket.userId} unsubscribed from notifications: ${types.join(', ')}`);
      } catch (error) {
        console.error('Error unsubscribing from notifications:', error);
        socket.emit('error', { message: 'Failed to unsubscribe from notifications' });
      }
    });

    // Handle marking notifications as read
    socket.on('mark_notification_read', async (data) => {
      try {
        const { notificationId } = data;
        
        if (!notificationId) {
          socket.emit('error', { message: 'Notification ID is required' });
          return;
        }

        // Mark notification as read (this would typically update in database)
        socket.emit('notification_marked_read', { notificationId });
        
        console.log(`📖 User ${socket.userId} marked notification ${notificationId} as read`);
      } catch (error) {
        console.error('Error marking notification as read:', error);
        socket.emit('error', { message: 'Failed to mark notification as read' });
      }
    });

    // Handle getting unread notification count
    socket.on('get_unread_count', async () => {
      try {
        // Get unread count (this would typically query database)
        const unreadCount = 0;
        
        socket.emit('unread_count', { count: unreadCount });
        
        console.log(`🔢 User ${socket.userId} requested unread count: ${unreadCount}`);
      } catch (error) {
        console.error('Error getting unread count:', error);
        socket.emit('error', { message: 'Failed to get unread count' });
      }
    });

    // Handle connection errors
    socket.on('connect_error', (error) => {
      console.error('Notification socket connection error:', error);
    });

    // Handle ping for connection health
    socket.on('ping', () => {
      socket.emit('pong');
    });

    console.log(`🔌 Notification socket handlers initialized for user: ${socket.userId}`);
  });
};
