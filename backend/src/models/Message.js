const mongoose = require('mongoose');

// Message schema optimized for real-time messaging and high-volume storage
const messageSchema = new mongoose.Schema({
  // Basic message information
  chatId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chat',
    required: true,
    index: true // For fast chat lookups
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true // For sender lookups
  },
  type: {
    type: String,
    enum: ['text', 'image', 'video', 'audio', 'file', 'system', 'location', 'offer'],
    default: 'text'
  },
  content: {
    type: mongoose.Schema.Types.Mixed,
    required: function() {
      return this.type === 'text' || this.type === 'system';
    }
  },
  
  // Message status and delivery tracking
  status: {
    type: String,
    enum: ['sent', 'delivered', 'read', 'failed', 'deleted'],
    default: 'sent'
  },
  deliveryStatus: {
    type: String,
    enum: ['pending', 'sending', 'sent', 'delivered', 'failed'],
    default: 'pending'
  },
  
  // Read receipts and engagement
  readBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  
  // Message metadata for rich features
  metadata: {
    replyTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Message'
    },
    forwardedFrom: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Message'
    },
    editedAt: {
      type: Date,
      default: null
    },
    deletedAt: {
      type: Date,
      default: null
    },
    reactions: [{
      type: {
        type: String,
        enum: ['👍', '👎', '❤️', '😂', '😮', '😡', '👏']
      },
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    }],
    mentions: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }],
    hashtags: [String],
    links: [{
      type: String,
      url: String,
      title: String,
      description: String
    }],
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: [Number],
      address: String,
      venue: String
    },
    offer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Listing'
    },
    file: {
      filename: String,
      originalName: String,
      mimeType: String,
      size: Number,
      url: String,
      thumbnailUrl: String
    }
  },
  
  // Content validation based on message type
  validation: {
    textLength: {
      type: Number,
      min: 1,
      max: 4000 // 4000 characters for text messages
    },
    fileSize: {
      type: Number,
      max: 100 * 1024 * 1024 // 100MB for file uploads
    },
    allowedMimeTypes: [String],
    imageDimensions: {
      maxWidth: { type: Number, default: 4096 },
      maxHeight: { type: Number, default: 4096 }
    },
    videoDuration: {
      max: { type: Number, default: 300 }
    }
  },
  
  // Moderation and safety
  isReported: {
    type: Boolean,
    default: false
  },
  isModerated: {
    type: Boolean,
    default: false
  },
  moderationFlags: [{
    type: {
      type: String,
      enum: ['spam', 'inappropriate', 'harassment', 'violence', 'hate_speech', 'misinformation']
    },
    detectedAt: {
      type: Date,
      default: Date.now
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    action: {
      type: String,
      enum: ['no_action', 'warning', 'deleted', 'banned']
    },
    notes: String
  }],
  
  // Analytics and performance tracking
  analytics: {
    deliveryAttempts: {
      type: Number,
      default: 0
    },
    firstDeliveryAt: {
      type: Date,
      default: null
    },
    lastDeliveryAt: {
      type: Date,
      default: null
    },
    readTime: {
      type: Date,
      default: null
    },
    responseTime: {
      type: Number,
      default: 0 // in milliseconds
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for optimal performance at scale
messageSchema.index({ chatId: 1, createdAt: -1 }); // For getting chat messages chronologically
messageSchema.index({ sender: 1, status: 1 }); // For sender's message history
messageSchema.index({ 'readBy': 1, status: 1 }); // For unread message counts
messageSchema.index({ status: 1, createdAt: -1 }); // For message status tracking
messageSchema.index({ 'metadata.replyTo': 1 }); // For message threading
messageSchema.index({ 'mentions': 1 }); // For @mention lookups
messageSchema.index({ 'metadata.hashtags': 1 }); // For hashtag search
messageSchema.index({ 'analytics.responseTime': 1 }); // For performance monitoring
messageSchema.index({ 'isReported': 1, 'isModerated': 1 }); // For moderation queue

// Compound indexes for complex queries
messageSchema.index({ 
  chatId: 1, 
  status: 'sent', 
  createdAt: -1 
}); // For sent messages in chat

messageSchema.index({ 
  chatId: 1, 
  type: 'text', 
  createdAt: -1 
}); // For text messages only

// Virtual fields
messageSchema.virtual('isDelivered').get(function() {
  return ['delivered', 'read'].includes(this.status);
});

messageSchema.virtual('isRead').get(function() {
  return this.status === 'read';
});

messageSchema.virtual('isFailed').get(function() {
  return this.status === 'failed';
});

messageSchema.virtual('isMediaMessage').get(function() {
  return ['image', 'video', 'audio', 'file'].includes(this.type);
});

messageSchema.virtual('textContent').get(function() {
  return this.type === 'text' ? this.content : null;
});

messageSchema.virtual('hasReactions').get(function() {
  return this.reactions && this.reactions.length > 0;
});

messageSchema.virtual('isEdited').get(function() {
  return this.metadata.editedAt && this.metadata.editedAt < this.updatedAt;
});

// Pre-save middleware for content validation
messageSchema.pre('save', function(next) {
  // Validate content based on message type
  if (this.type === 'text') {
    if (this.content && this.content.length > this.validation.textLength) {
      const error = new Error(`Text message exceeds maximum length of ${this.validation.textLength} characters`);
      return next(error);
    }
  }
  
  if (this.type === 'file') {
    if (this.metadata.file && this.metadata.file.size > this.validation.fileSize) {
      const error = new Error(`File size exceeds maximum of ${this.validation.fileSize} bytes`);
      return next(error);
    }
    
    if (this.metadata.file && !this.validation.allowedMimeTypes.includes(this.metadata.file.mimeType)) {
      const error = new Error(`File type ${this.metadata.file.mimeType} is not allowed`);
      return next(error);
    }
  }
  
  next();
});

// Static methods
messageSchema.statics.getUnreadCount = function(chatId, userId) {
  return this.countDocuments({
    chatId,
    sender: { $ne: userId },
    status: { $ne: 'deleted' },
    'readBy': { $ne: userId }
  });
};

messageSchema.statics.getMessageStats = function(chatId) {
  return this.aggregate([
    { $match: { chatId } },
    {
      $group: {
        _id: null,
        totalMessages: { $sum: 1 },
        sentMessages: { $sum: { $cond: [{ $eq: ['$status', 'sent'] }, 1, 0] } },
        deliveredMessages: { $sum: { $cond: [{ $eq: ['$status', 'delivered'] }, 1, 0] } },
        readMessages: { $sum: { $cond: [{ $eq: ['$status', 'read'] }, 1, 0] } },
        failedMessages: { $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] } },
        avgResponseTime: { $avg: '$analytics.responseTime' }
      }
    }
  ]);
};

messageSchema.statics.searchMessages = function(chatId, query) {
  const searchQuery = {
    chatId,
    status: { $ne: 'deleted' }
  };

  if (query.text) {
    searchQuery.content = { $regex: query.text, $options: 'i' };
  }

  if (query.sender) {
    searchQuery.sender = query.sender;
  }

  if (query.type) {
    searchQuery.type = query.type;
  }

  if (query.dateFrom || query.dateTo) {
    searchQuery.createdAt = {};
    if (query.dateFrom) {
      searchQuery.createdAt.$gte = new Date(query.dateFrom);
    }
    if (query.dateTo) {
      searchQuery.createdAt.$lte = new Date(query.dateTo);
    }
  }

  return this.find(searchQuery)
    .populate('sender', 'username firstName lastName avatar')
    .sort({ createdAt: -1 })
    .limit(query.limit || 50);
};

module.exports = mongoose.model('Message', messageSchema);
module.exports.Message = module.exports;
