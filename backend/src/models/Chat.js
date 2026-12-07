const mongoose = require('mongoose');

// Chat schema optimized for real-time messaging and high concurrency
const chatSchema = new mongoose.Schema({
  // Basic chat information
  type: {
    type: String,
    enum: ['direct', 'group', 'support'],
    default: 'direct'
  },
  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }],
  
  // Chat metadata
  status: {
    type: String,
    enum: ['active', 'archived', 'deleted'],
    default: 'active'
  },
  
  // Last message tracking
  lastMessage: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message',
    default: null
  },
  lastActivity: {
    type: Date,
    default: Date.now
  },
  
  // Chat settings and preferences
  settings: {
    muted: {
      type: Boolean,
      default: false
    },
    notifications: {
      type: Boolean,
      default: true
    },
    autoDelete: {
      type: Boolean,
      default: false
    },
    autoDeleteDays: {
      type: Number,
      default: 30,
      min: 1,
      max: 365
    }
  },
  
  // Metadata for analytics
  metadata: {
    messageCount: {
      type: Number,
      default: 0
    },
    totalCharacters: {
      type: Number,
      default: 0
    },
    mediaCount: {
      type: Number,
      default: 0
    },
    participantCount: {
      type: Number,
      default: 2
    }
  },
  
  // Moderation and reporting
  reports: [{
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    reason: {
      type: String,
      enum: ['spam', 'inappropriate', 'harassment', 'offensive', 'other'],
      required: true
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved', 'dismissed'],
      default: 'pending'
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    resolvedAt: {
      type: Date,
      default: null
    }
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for optimal performance at scale
chatSchema.index({ participants: 1 }); // For finding user chats
chatSchema.index({ status: 1 });
chatSchema.index({ lastActivity: -1 }); // For sorting by recent activity
chatSchema.index({ 'settings.muted': 1 }); // For muted chats
chatSchema.index({ 'reports.reporter': 1, 'reports.status': 1 }); // For moderation queries
chatSchema.index({ createdAt: -1 }); // For chronological sorting

// Virtual fields
chatSchema.virtual('participantCount').get(function() {
  return this.participants ? this.participants.length : 0;
});

chatSchema.virtual('isActive').get(function() {
  return this.status === 'active';
});

chatSchema.virtual('isMuted').get(function() {
  return this.settings.muted;
});

chatSchema.virtual('unreadMessageCount').get(function() {
  // This would be populated by aggregation in the service
  return this.metadata.messageCount;
});

// Static methods
chatSchema.statics.findDirectChats = function(userId, options = {}) {
  const {
    page = 1,
    limit = 20
  } = options;

  const query = {
    participants: userId,
    type: 'direct',
    status: 'active'
  };

  const skip = (page - 1) * limit;
  
  return this.find(query)
    .populate('participants', 'username firstName lastName avatar')
    .populate('lastMessage')
    .sort({ lastActivity: -1 })
    .skip(skip)
    .limit(limit)
    .lean();
};

chatSchema.statics.findGroupChats = function(userId, options = {}) {
  const {
    page = 1,
    limit = 20
  } = options;

  const query = {
    participants: userId,
    type: 'group',
    status: 'active'
  };

  const skip = (page - 1) * limit;
  
  return this.find(query)
    .populate('participants', 'username firstName lastName avatar')
    .populate('lastMessage')
    .sort({ lastActivity: -1 })
    .skip(skip)
    .limit(limit)
    .lean();
};

chatSchema.statics.findChatsByStatus = function(userId, status = 'active') {
  return this.find({
    participants: userId,
    status
  })
    .populate('participants', 'username firstName lastName avatar')
    .sort({ lastActivity: -1 })
    .lean();
};

// Pre-save middleware
chatSchema.pre('save', function(next) {
  if (this.isModified('participants')) {
    this.metadata.participantCount = this.participants.length;
  }
  next();
});

module.exports = mongoose.model('Chat', chatSchema);
module.exports.Chat = module.exports;
