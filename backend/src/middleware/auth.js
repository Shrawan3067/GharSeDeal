const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { cacheUtils, sessionUtils } = require('../config/redis');

// JWT authentication middleware
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        error: 'Access token required',
        code: 'TOKEN_REQUIRED'
      });
    }

    const token = authHeader.startsWith('Bearer ') 
      ? authHeader.substring(7) 
      : authHeader;

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Access token required',
        code: 'TOKEN_REQUIRED'
      });
    }

    // Verify token
    const authService = require('../services/authService');
    const decoded = await authService.verifyToken(token, 'access');
    
    if (!decoded) {
      return res.status(401).json({
        success: false,
        error: 'Invalid or expired token',
        code: 'INVALID_TOKEN'
      });
    }

    // Check if token is blacklisted
    const isBlacklisted = await cacheUtils.get(`blacklist:${token}`);
    if (isBlacklisted) {
      return res.status(401).json({
        success: false,
        error: 'Token has been revoked',
        code: 'TOKEN_REVOKED'
      });
    }

    // Get user and attach to request
    const user = await User.findById(decoded.id);
    if (!user || user.status !== 'active') {
      return res.status(401).json({
        success: false,
        error: 'User not found or inactive',
        code: 'USER_INACTIVE'
      });
    }

    // Attach user to request
    req.user = user;
    req.token = decoded;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({
      success: false,
      error: 'Authentication failed',
      code: 'AUTH_ERROR'
    });
  }
};

// Session validation middleware
const validateSession = async (req, res, next) => {
  try {
    const sessionId = req.cookies?.sessionId;
    if (!sessionId) {
      return res.status(401).json({
        success: false,
        error: 'Session required',
        code: 'SESSION_REQUIRED'
      });
    }

    // Validate session from Redis
    const session = await sessionUtils.getSession(sessionId);
    if (!session || !session.isActive) {
      return res.status(401).json({
        success: false,
        error: 'Invalid or expired session',
        code: 'INVALID_SESSION'
      });
    }

    // Get user and attach to request
    const user = await User.findById(session.userId);
    if (!user || user.status !== 'active') {
      return res.status(401).json({
        success: false,
        error: 'User not found or inactive',
        code: 'USER_INACTIVE'
      });
    }

    // Refresh session TTL
    await sessionUtils.refreshSession(sessionId);

    // Attach user and session to request
    req.user = user;
    req.session = session;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Session validation failed',
      code: 'SESSION_ERROR'
    });
  }
};

// Optional authentication middleware (doesn't throw error)
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return next();
    }

    const token = authHeader.startsWith('Bearer ') 
      ? authHeader.substring(7) 
      : authHeader;

    if (!token) {
      return next();
    }

    // Verify token
    const authService = require('../services/authService');
    const decoded = await authService.verifyToken(token, 'access');
    
    if (!decoded) {
      return next();
    }

    // Check if token is blacklisted
    const isBlacklisted = await cacheUtils.get(`blacklist:${token}`);
    if (isBlacklisted) {
      return next();
    }

    // Get user and attach to request
    const user = await User.findById(decoded.id);
    if (!user || user.status !== 'active') {
      return next();
    }

    // Attach user to request
    req.user = user;
    req.token = decoded;
    next();
  } catch (error) {
    return next();
  }
};

// Role-based access control middleware
const requireRole = (roles) => {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
        code: 'AUTH_REQUIRED'
      });
    }

    const userRole = req.user.subscription?.type || 'free';
    const hasRequiredRole = Array.isArray(roles) 
      ? roles.includes(userRole)
      : roles === userRole;

    if (!hasRequiredRole) {
      return res.status(403).json({
        success: false,
        error: 'Insufficient permissions',
        code: 'INSUFFICIENT_PERMISSIONS',
        required: Array.isArray(roles) ? roles : [roles]
      });
    }

    next();
  };
};

// Email verification middleware
const requireEmailVerification = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required',
      code: 'AUTH_REQUIRED'
    });
  }

  if (!req.user.isEmailVerified) {
    return res.status(403).json({
      success: false,
      error: 'Email verification required',
      code: 'EMAIL_VERIFICATION_REQUIRED'
    });
  }

  next();
};

// Phone verification middleware
const requirePhoneVerification = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required',
      code: 'AUTH_REQUIRED'
    });
  }

  if (!req.user.isPhoneVerified) {
    return res.status(403).json({
      success: false,
      error: 'Phone verification required',
      code: 'PHONE_VERIFICATION_REQUIRED'
    });
  }

  next();
};

// Profile completion middleware
const requireCompleteProfile = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required',
      code: 'AUTH_REQUIRED'
    });
  }

  if (!req.user.isProfileComplete) {
    return res.status(403).json({
      success: false,
      error: 'Complete profile required',
      code: 'PROFILE_INCOMPLETE'
    });
  }

  next();
};

module.exports = {
  authenticateToken,
  validateSession,
  optionalAuth,
  requireRole,
  requireEmailVerification,
  requirePhoneVerification,
  requireCompleteProfile
};
