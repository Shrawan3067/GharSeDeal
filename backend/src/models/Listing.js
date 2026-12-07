const mongoose = require('mongoose');
require('./Category');

// Listing schema optimized for millions of listings and high-performance search
const listingSchema = new mongoose.Schema({
  // Basic listing information
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [20, 'Description must be at least 20 characters'],
    maxlength: [5000, 'Description cannot exceed 5000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative'],
    max: [10000000, 'Price cannot exceed 10,000,000']
  },
  currency: {
    type: String,
    enum: ['USD', 'EUR', 'GBP', 'INR', 'NPR'],
    default: 'USD'
  },
  negotiable: {
    type: Boolean,
    default: false
  },
  
  // Category and type
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required']
  },
  subcategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  condition: {
    type: String,
    enum: ['new', 'like_new', 'excellent', 'good', 'fair', 'poor'],
    default: 'good'
  },
  brand: {
    type: String,
    trim: true,
    maxlength: [50, 'Brand cannot exceed 50 characters']
  },
  model: {
    type: String,
    trim: true,
    maxlength: [50, 'Model cannot exceed 50 characters']
  },
  year: {
    type: Number,
    min: [1900, 'Year must be 1900 or later'],
    max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
  },
  
  // Location information
  location: {
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
      maxlength: [200, 'Address cannot exceed 200 characters']
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      maxlength: [50, 'City cannot exceed 50 characters']
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
      maxlength: [50, 'State cannot exceed 50 characters']
    },
    zipCode: {
      type: String,
      trim: true,
      maxlength: [20, 'Zip code cannot exceed 20 characters']
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
      maxlength: [50, 'Country cannot exceed 50 characters']
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      index: '2dsphere', // Geospatial index for location-based search
      sparse: true,
      required: true
    }
  },
  
  // Media files
  images: [{
    url: {
      type: String,
      required: true
    },
    publicId: {
      type: String,
      required: true
    },
    originalName: String,
    mimeType: String,
    size: Number,
    width: Number,
    height: Number,
    isPrimary: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  videos: [{
    url: {
      type: String,
      required: true
    },
    publicId: {
      type: String,
      required: true
    },
    originalName: String,
    mimeType: String,
    size: Number,
    duration: Number, // in seconds
    thumbnail: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Listing status and workflow
  status: {
    type: String,
    enum: ['draft', 'pending', 'active', 'sold', 'expired', 'rejected', 'flagged', 'deleted'],
    default: 'draft'
  },
  featured: {
    type: Boolean,
    default: false
  },
  featuredUntil: {
    type: Date,
    default: null
  },
  premium: {
    type: Boolean,
    default: false
  },
  premiumUntil: {
    type: Date,
    default: null
  },
  
  // User information
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Analytics and engagement
  stats: {
    views: {
      type: Number,
      default: 0
    },
    uniqueViews: {
      type: Number,
      default: 0
    },
    favorites: {
      type: Number,
      default: 0
    },
    shares: {
      type: Number,
      default: 0
    },
    messages: {
      type: Number,
      default: 0
    },
    offers: {
      type: Number,
      default: 0
    },
    lastViewed: {
      type: Date,
      default: null
    },
    conversionRate: {
      type: Number,
      default: 0
    }
  },
  
  // Listing metadata
  tags: [{
    type: String,
    trim: true,
    maxlength: [30, 'Tag cannot exceed 30 characters']
  }],
  attributes: [{
    name: {
      type: String,
      required: true
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    }
  }],
  
  // Offers and negotiations
  offers: [{
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: [0, 'Offer amount cannot be negative']
    },
    message: {
      type: String,
      trim: true,
      maxlength: [500, 'Offer message cannot exceed 500 characters']
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'expired'],
      default: 'pending'
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    respondedAt: {
      type: Date,
      default: null
    },
    response: {
      type: String,
      trim: true,
      maxlength: [500, 'Response cannot exceed 500 characters']
    }
  }],
  
  // Moderation and reports
  reports: [{
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    reason: {
      type: String,
      enum: ['spam', 'inappropriate', 'fraud', 'duplicate', 'misleading', 'other'],
      required: true
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Report description cannot exceed 1000 characters']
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
  }],
  
  // SEO and discovery
  seo: {
    slug: {
      type: String,
      unique: true,
      sparse: true,
      trim: true
    },
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  
  // Transaction information
  transaction: {
    status: {
      type: String,
      enum: ['pending', 'completed', 'cancelled', 'refunded'],
      default: null
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    price: Number,
    completedAt: Date,
    paymentMethod: String,
    transactionId: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for optimal performance at scale
listingSchema.index({ title: 'text', description: 'text' }); // Full-text search
listingSchema.index({ 'location.coordinates': '2dsphere' }); // Geo-based search
listingSchema.index({ category: 1, subcategory: 1 });
listingSchema.index({ seller: 1 });
listingSchema.index({ status: 1 });
listingSchema.index({ featured: 1, featuredUntil: 1 });
listingSchema.index({ premium: 1, premiumUntil: 1 });
listingSchema.index({ price: 1 });
listingSchema.index({ createdAt: -1 }); // For sorting by date
listingSchema.index({ 'stats.views': -1 }); // For popular listings
listingSchema.index({ 'stats.favorites': -1 }); // For trending listings
listingSchema.index({ 'seo.slug': 1 }, { unique: true, sparse: true }); // For SEO-friendly URLs
listingSchema.index({ tags: 1 }); // For tag-based search
listingSchema.index({ 'attributes.name': 1, 'attributes.value': 1 }); // For attribute-based filtering

// Compound indexes for complex queries
listingSchema.index({ 
  category: 1, 
  status: 1, 
  'location.coordinates': '2dsphere' 
}); // For category-based geo search
listingSchema.index({ 
  seller: 1, 
  status: 1, 
  createdAt: -1 
}); // For user's active listings

// Virtual fields
listingSchema.virtual('isAvailable').get(function() {
  return ['active', 'featured', 'premium'].includes(this.status);
});

listingSchema.virtual('isExpired').get(function() {
  return this.status === 'expired' || (this.featuredUntil && this.featuredUntil < Date.now());
});

listingSchema.virtual('primaryImage').get(function() {
  return this.images.find(img => img.isPrimary) || this.images[0];
});

listingSchema.virtual('totalOfferCount').get(function() {
  return this.offers ? this.offers.length : 0;
});

listingSchema.virtual('pendingOfferCount').get(function() {
  return this.offers ? this.offers.filter(offer => offer.status === 'pending').length : 0;
});

listingSchema.virtual('averageOffer').get(function() {
  if (!this.offers || this.offers.length === 0) return 0;
  const total = this.offers.reduce((sum, offer) => sum + offer.amount, 0);
  return total / this.offers.length;
});

// Pre-save middleware for slug generation
listingSchema.pre('save', async function(next) {
  if (this.isModified('title') && !this.seo.slug) {
    const slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .substring(0, 50);
    
    // Ensure unique slug
    let uniqueSlug = slug;
    let counter = 1;
    
    while (await this.constructor.findOne({ 'seo.slug': uniqueSlug, _id: { $ne: this._id } })) {
      uniqueSlug = `${slug}-${counter}`;
      counter++;
    }
    
    this.seo.slug = uniqueSlug;
  }
  next();
});

// Static methods
listingSchema.statics.findByLocation = function(longitude, latitude, radius = 50) {
  return this.find({
    'location.coordinates': {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [longitude, latitude]
        },
        $maxDistance: radius * 1000 // Convert km to meters
      }
    }
  });
};

listingSchema.statics.findActiveBySeller = function(sellerId, limit = 20) {
  return this.find({
    seller: sellerId,
    status: { $in: ['active', 'featured', 'premium'] }
  })
  .sort({ createdAt: -1 })
  .limit(limit);
};

listingSchema.statics.searchListings = function(query, filters = {}) {
  const searchQuery = {
    $and: [
      { status: { $in: ['active', 'featured', 'premium'] } },
      {
        $or: [
          { title: { $regex: query, $options: 'i' } },
          { description: { $regex: query, $options: 'i' } },
          { tags: { $in: [new RegExp(query, 'i')] } }
        ]
      }
    ]
  };

  // Add filters
  if (filters.category) {
    searchQuery.$and.push({ category: filters.category });
  }
  if (filters.minPrice) {
    searchQuery.$and.push({ price: { $gte: filters.minPrice } });
  }
  if (filters.maxPrice) {
    searchQuery.$and.push({ price: { $lte: filters.maxPrice } });
  }
  if (filters.condition) {
    searchQuery.$and.push({ condition: filters.condition });
  }

  return this.find(searchQuery)
    .sort({ featured: -1, premium: -1, createdAt: -1 })
    .limit(filters.limit || 20);
};

module.exports = mongoose.model('Listing', listingSchema);
module.exports.Listing = module.exports;
