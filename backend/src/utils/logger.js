const winston = require('winston');
const path = require('path');

// Production-grade logging configuration
const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

// Create logger with different levels
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: logFormat,
  defaultMeta: {
    service: 'suwidha-backend',
    version: process.env.npm_package_version || '1.0.0'
  },
  transports: [
    // Console transport for development
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    
    // File transport for production
    new winston.transports.File({
      filename: path.join(process.cwd(), 'logs', 'error.log'),
      level: 'error',
      format: winston.format.json(),
      maxsize: 5242880, // 5MB
      maxFiles: 5,
      tailable: true
    }),
    
    new winston.transports.File({
      filename: path.join(process.cwd(), 'logs', 'combined.log'),
      format: logFormat,
      maxsize: 5242880, // 5MB
      maxFiles: 5,
      tailable: true
    }),
    
    // Separate file for API requests
    new winston.transports.File({
      filename: path.join(process.cwd(), 'logs', 'api.log'),
      level: 'info',
      format: winston.format.json(),
      maxsize: 5242880, // 5MB
      maxFiles: 10,
      tailable: true
    })
  ],
  
  // Exception handling for production
  exceptionHandlers: [
    new winston.transports.File({
      filename: path.join(process.cwd(), 'logs', 'exceptions.log'),
      format: winston.format.json(),
      maxsize: 5242880,
      maxFiles: 3,
      tailable: true
    })
  ],
  
  // Rejection handling for unhandled promise rejections
  rejectionHandlers: [
    new winston.transports.File({
      filename: path.join(process.cwd(), 'logs', 'rejections.log'),
      format: winston.format.json(),
      maxsize: 5242880,
      maxFiles: 3,
      tailable: true
    })
  ],
  
  // Exit on error for production stability
  exitOnError: false
});

// Production-grade request logging middleware
const requestLogger = (req, res, next) => {
  const startTime = Date.now();
  
  // Log request details
  logger.info('API Request', {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    userId: req.user?.id,
    sessionId: req.session?.id,
    requestId: req.id || generateRequestId(),
    timestamp: new Date().toISOString()
  });

  // Log response details
  const originalSend = res.send;
  res.send = function(data) {
    const duration = Date.now() - startTime;
    const responseSize = JSON.stringify(data).length;
    
    // Log response
    logger.info('API Response', {
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      responseSize: `${responseSize} bytes`,
      ip: req.ip,
      userId: req.user?.id,
      sessionId: req.session?.id,
      requestId: req.id || generateRequestId(),
      timestamp: new Date().toISOString()
    });
    
    originalSend.call(this, data);
  };

  next();
};

// Error logging utility
const logError = (error, context = {}) => {
  logger.error('Application Error', {
    message: error.message,
    stack: error.stack,
    ...context,
    timestamp: new Date().toISOString()
  });
};

// Performance monitoring utility
const logPerformance = (operation, duration, metadata = {}) => {
  logger.info('Performance Metric', {
    operation,
    duration: `${duration}ms`,
    ...metadata,
    timestamp: new Date().toISOString()
  });
};

// Security event logging
const logSecurityEvent = (event, details = {}) => {
  logger.warn('Security Event', {
    event,
    ...details,
    timestamp: new Date().toISOString()
  });
};

// Database operation logging
const logDatabaseOperation = (operation, collection, duration, metadata = {}) => {
  logger.info('Database Operation', {
    operation,
    collection,
    duration: `${duration}ms`,
    ...metadata,
    timestamp: new Date().toISOString()
  });
};

// Generate unique request ID
const generateRequestId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Log user activity
const logUserActivity = (userId, activity, details = {}) => {
  logger.info('User Activity', {
    userId,
    activity,
    ...details,
    timestamp: new Date().toISOString()
  });
};

// Log system events
const logSystemEvent = (event, details = {}) => {
  logger.info('System Event', {
    event,
    ...details,
    timestamp: new Date().toISOString()
  });
};

// Stream logging for real-time monitoring
const createStreamLogger = (streamName) => {
  return {
    info: (message, meta = {}) => {
      logger.info(`[${streamName}] ${message}`, {
        streamName,
        ...meta,
        timestamp: new Date().toISOString()
      });
    },
    error: (message, error = null, meta = {}) => {
      logger.error(`[${streamName}] ${message}`, {
        streamName,
        error: error?.stack || error,
        ...meta,
        timestamp: new Date().toISOString()
      });
    },
    warn: (message, meta = {}) => {
      logger.warn(`[${streamName}] ${message}`, {
        streamName,
        ...meta,
        timestamp: new Date().toISOString()
      });
    }
  };
};

// Health check logging
const logHealthCheck = (status, details = {}) => {
  logger.info('Health Check', {
    status,
    ...details,
    timestamp: new Date().toISOString()
  });
};

// Cleanup old logs
const cleanupOldLogs = () => {
  // This would be called by a cron job in production
  logger.info('Log cleanup initiated');
};

// Express error handler integration
const expressErrorHandler = (err, req, res, next) => {
  logError(err, {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    userId: req.user?.id
  });
  
  next(err);
};

module.exports = {
  logger,
  requestLogger,
  logError,
  logPerformance,
  logSecurityEvent,
  logDatabaseOperation,
  createStreamLogger,
  logUserActivity,
  logSystemEvent,
  logHealthCheck,
  cleanupOldLogs,
  expressErrorHandler,
  generateRequestId
};
