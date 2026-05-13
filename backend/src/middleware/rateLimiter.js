const rateLimit = require('express-rate-limit');
const { rateLimitUtils } = require('../config/redis');

// Production-grade rate limiting configurations
const rateLimitConfigs = {
  // General API rate limiting
  general: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000, // 1000 requests per window
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    keyGenerator: (req) => req.ip
  },

  // Authentication rate limiting (stricter)
  auth: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // 10 attempts per window
    message: 'Too many authentication attempts, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    keyGenerator: (req) => `auth:${req.ip}`
  },

  // Registration rate limiting
  register: {
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 3, // 3 registrations per hour
    message: 'Too many registration attempts, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    keyGenerator: (req) => `register:${req.ip}`
  },

  // OTP rate limiting
  otp: {
    windowMs: 5 * 60 * 1000, // 5 minutes
    max: 3, // 3 OTP requests per window
    message: 'Too many OTP requests, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    keyGenerator: (req) => `otp:${req.ip}`
  },

  // Password reset rate limiting
  passwordReset: {
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 3, // 3 password reset requests per hour
    message: 'Too many password reset attempts, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    keyGenerator: (req) => `reset:${req.ip}`
  },

  // Upload rate limiting
  upload: {
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 50, // 50 uploads per hour
    message: 'Too many upload requests, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    keyGenerator: (req) => `upload:${req.ip}`
  },

  // Message rate limiting
  message: {
    windowMs: 60 * 1000, // 1 minute
    max: 30, // 30 messages per minute
    message: 'Too many messages, please slow down.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    keyGenerator: (req) => `message:${req.ip}`
  },

  // Search rate limiting
  search: {
    windowMs: 60 * 1000, // 1 minute
    max: 100, // 100 searches per minute
    message: 'Too many search requests, please slow down.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    keyGenerator: (req) => `search:${req.ip}`
  },

  // Listing creation rate limiting
  createListing: {
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // 5 listings per hour
    message: 'Too many listing creations, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
    keyGenerator: (req) => `create_listing:${req.ip}`
  }
};

// Create rate limiters
const createRateLimiter = (config) => {
  const limiter = rateLimit({
    windowMs: config.windowMs,
    max: config.max,
    message: config.message,
    standardHeaders: config.standardHeaders,
    legacyHeaders: config.legacyHeaders,
    skipSuccessfulRequests: config.skipSuccessfulRequests,
    skipFailedRequests: config.skipFailedRequests,
    keyGenerator: config.keyGenerator,
    // Redis store for distributed rate limiting
    store: {
      type: 'redis',
      // Redis configuration
      host: process.env.REDIS_HOST || 'localhost',
      port: process.env.REDIS_PORT || 6379,
      password: process.env.REDIS_PASSWORD || undefined,
      db: process.env.REDIS_DB || 0,
      // Key prefix for Redis
      prefix: 'rl:',
      // Expiration time in seconds
      expiry: config.windowMs / 1000
    },
    // Custom skip function for authenticated users
    skip: async (req) => {
      // Skip rate limiting for authenticated users on certain endpoints
      const skipPaths = ['/api/v1/user/profile', '/api/v1/listings/user'];
      return skipPaths.some(path => req.path.startsWith(path));
    }
  });

  return limiter;
};

// Middleware factory functions
const createRateLimitMiddleware = (configName) => {
  const config = rateLimitConfigs[configName];
  if (!config) {
    throw new Error(`Rate limit configuration '${configName}' not found`);
  }

  const limiter = createRateLimiter(config);

  return async (req, res, next) => {
    try {
      // Check if request should be rate limited
      if (config.skip && await config.skip(req)) {
        return next();
      }

      // Apply rate limiting
      await limiter(req, res);

      // Add rate limit headers
      res.set({
        'X-RateLimit-Limit': config.max.toString(),
        'X-RateLimit-Remaining': Math.max(0, config.max - (req.rateLimit?.remaining || 0)),
        'X-RateLimit-Reset': new Date(Date.now() + (req.rateLimit?.resetTime || 0)).toISOString()
      });

      next();
    } catch (error) {
      console.error('Rate limiting error:', error);
      res.status(500).json({
        success: false,
        error: 'Rate limiting service error',
        message: 'Internal server error'
      });
    }
  };
};

// Export middleware functions
module.exports = {
  general: createRateLimitMiddleware('general'),
  register: createRateLimitMiddleware('register'),
  auth: createRateLimitMiddleware('auth'),
  otp: createRateLimitMiddleware('otp'),
  passwordReset: createRateLimitMiddleware('passwordReset'),
  upload: createRateLimitMiddleware('upload'),
  message: createRateLimitMiddleware('message'),
  search: createRateLimitMiddleware('search'),
  createListing: createRateLimitMiddleware('createListing')
};
