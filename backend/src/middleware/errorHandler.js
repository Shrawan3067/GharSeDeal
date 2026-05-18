// Production-grade error handling middleware
const { logger } = require('../utils/logger');

// Error response format
const createErrorResponse = (req, res, statusCode, message, error = null, details = null) => {
  const errorResponse = {
    success: false,
    error: message,
    code: statusCode,
    timestamp: new Date().toISOString(),
    path: req?.path,
    method: req?.method,
    ...(error && { stack: error.stack }),
    ...(details && { details })
  };

  // Log error for monitoring
  logger.error('API Error:', {
    statusCode,
    message,
    error: error?.message,
    stack: error?.stack,
    path: req?.path,
    method: req?.method,
    userAgent: req?.get('User-Agent'),
    ip: req?.ip,
    userId: req?.user?.id
  });

  return res.status(statusCode).json(errorResponse);
};

// Error types for better categorization
const ErrorTypes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  RATE_LIMIT: 'RATE_LIMIT',
  DATABASE_ERROR: 'DATABASE_ERROR',
  EXTERNAL_SERVICE_ERROR: 'EXTERNAL_SERVICE_ERROR',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR'
};

// Production-grade error handler
const errorHandler = (err, req, res, next) => {
  // Don't send error if headers already sent
  if (res.headersSent) {
    return next(err);
  }

  // Default error for unhandled errors
  let statusCode = 500;
  let message = 'Internal server error';
  let errorCode = ErrorTypes.INTERNAL_SERVER_ERROR;

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    errorCode = ErrorTypes.VALIDATION_ERROR;
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid data format';
    errorCode = ErrorTypes.VALIDATION_ERROR;
  } else if (err.name === 'MongoServerError' || err.name === 'MongoError') {
    statusCode = 500;
    message = 'Database operation failed';
    errorCode = ErrorTypes.DATABASE_ERROR;
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid or expired token';
    errorCode = ErrorTypes.AUTHENTICATION_ERROR;
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token has expired';
    errorCode = ErrorTypes.AUTHENTICATION_ERROR;
  } else if (err.code === 11000) {
    // MongoDB duplicate key error
    statusCode = 409;
    message = 'Resource already exists';
    errorCode = ErrorTypes.CONFLICT;
  } else if (err.message && err.message.includes('ECONNREFUSED')) {
    statusCode = 503;
    message = 'External service unavailable';
    errorCode = ErrorTypes.EXTERNAL_SERVICE_ERROR;
  } else if (err.message && err.message.includes('ETIMEDOUT')) {
    statusCode = 504;
    message = 'Request timeout';
    errorCode = ErrorTypes.EXTERNAL_SERVICE_ERROR;
  }

  // Handle rate limiting errors
  if (err.status && err.status === 429) {
    statusCode = 429;
    message = 'Too many requests. Please try again later.';
    errorCode = ErrorTypes.RATE_LIMIT;
  }

  // Handle file upload errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = 413;
    message = 'File too large';
    errorCode = ErrorTypes.VALIDATION_ERROR;
  }

  // Handle Joi validation errors
  if (err.isJoi) {
    statusCode = 400;
    message = 'Validation failed';
    errorCode = ErrorTypes.VALIDATION_ERROR;
    const details = err.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }));
    return createErrorResponse(req, res, statusCode, message, err, details);
  }

  // Handle Mongoose validation errors
  if (err.errors) {
    const details = Object.keys(err.errors).map(key => ({
      field: key,
      message: err.errors[key].message
    }));
    return createErrorResponse(req, res, statusCode, message, err, details);
  }

  // Log error details for debugging
  console.error('Error Details:', {
    name: err.name,
    message: err.message,
    stack: err.stack,
    statusCode,
    errorCode,
    path: req?.path,
    method: req?.method,
    ip: req?.ip,
    userAgent: req?.get('User-Agent'),
    userId: req?.user?.id
  });

  return createErrorResponse(req, res, statusCode, message, err);
};

// Async error handler wrapper
const asyncHandler = (fn) => {
  return async (req, res, next) => {
    try {
      return await fn(req, res, next);
    } catch (error) {
      return errorHandler(error, req, res, next);
    }
  };
};

// 404 handler
const notFoundHandler = (req, res) => {
  return createErrorResponse(req, res, 404, 'Route not found', null, {
    route: req.originalUrl,
    method: req.method
  });
};

// Development error handler (with stack traces)
const developmentErrorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  // Log full error in development
  console.error('Development Error:', {
    name: err.name,
    message: err.message,
    stack: err.stack,
    statusCode,
    path: req?.path,
    method: req?.method,
    ip: req?.ip,
    userAgent: req?.get('User-Agent'),
    userId: req?.user?.id,
    body: req.body
  });

  res.status(statusCode).json({
    success: false,
    error: message,
    stack: err.stack,
    timestamp: new Date().toISOString(),
    path: req?.path,
    method: req?.method
  });
};

module.exports = {
  errorHandler,
  asyncHandler,
  notFoundHandler,
  developmentErrorHandler,
  ErrorTypes
};
