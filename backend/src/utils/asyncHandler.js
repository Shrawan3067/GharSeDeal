// Production-grade async handler wrapper
const { logger } = require('./logger');

// Async handler wrapper for consistent error handling and logging
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next))
      .catch((error) => {
        logger.error('Async Handler Error:', {
          error: error.message,
          stack: error.stack,
          path: req.path,
          method: req.method,
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          userId: req.user?.id
        });
        next(error);
      });
  };
};

// Async handler with validation
const asyncHandlerWithValidation = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next))
      .catch((error) => {
        logger.error('Async Handler Error:', {
          error: error.message,
          stack: error.stack,
          path: req.path,
          method: req.method,
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          userId: req.user?.id,
          validationErrors: error.details || null
        });
        next(error);
      });
  };
};

// Async handler with timeout
const asyncHandlerWithTimeout = (fn, timeoutMs = 30000) => {
  return (req, res, next) => {
    const timeoutPromise = new Promise((_, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error(`Operation timed out after ${timeoutMs}ms`));
      }, timeoutMs);

      Promise.resolve(fn(req, res, next))
        .then((result) => {
          clearTimeout(timeoutId);
          return result;
        })
        .catch((error) => {
          clearTimeout(timeoutId);
          reject(error);
        });
    });

    timeoutPromise.catch(next);
  };
};

// Async handler with retry logic
const asyncHandlerWithRetry = (fn, maxRetries = 3, retryDelay = 1000) => {
  return async (req, res, next) => {
    let lastError;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const result = await fn(req, res, next);
        
        // If successful, return immediately
        if (result && !result.error) {
          return result;
        }
        
        // If this is not the last attempt, wait before retrying
        if (attempt < maxRetries) {
          logger.warn(`Attempt ${attempt} failed, retrying in ${retryDelay}ms...`);
          await new Promise(resolve => setTimeout(resolve, retryDelay));
        }
      } catch (error) {
        lastError = error;
        
        if (attempt === maxRetries) {
          throw error; // Re-throw after final attempt
        }
      }
    }
    
    // If all retries failed, throw the last error
    if (lastError) {
      throw lastError;
    }
  };
};

// Response helper functions
const sendSuccess = (res, data = null, message = 'Operation successful', statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString()
  });
};

const sendCreated = (res, data = null, message = 'Resource created successfully') => {
  return sendSuccess(res, data, message, 201);
};

const sendUpdated = (res, data = null, message = 'Resource updated successfully') => {
  return sendSuccess(res, data, message);
};

const sendDeleted = (res, message = 'Resource deleted successfully') => {
  return sendSuccess(res, null, message);
};

const sendPaginatedResponse = (res, data, pagination, message = 'Data retrieved successfully') => {
  res.status(200).json({
    success: true,
    message,
    data,
    pagination,
    timestamp: new Date().toISOString()
  });
};

// Request validation helper
const validateRequest = (req, schema) => {
  const { error } = schema.validate(req.body);
  if (error) {
    throw error;
  }
  return true;
};

// File upload helper
const validateFileUpload = (file, allowedMimes = [], maxSize = 10 * 1024 * 1024) => {
  if (!file) {
    throw new Error('No file provided');
  }

  if (file.size > maxSize) {
    throw new Error(`File size exceeds maximum of ${maxSize} bytes`);
  }

  if (allowedMimes.length > 0 && !allowedMimes.includes(file.mimetype)) {
    throw new Error(`File type ${file.mimetype} is not allowed`);
  }

  return true;
};

// Pagination helper
const calculatePagination = (page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  const hasNext = page * limit < total;
  const hasPrev = page > 1;
  
  return {
    current: page,
    limit,
    total,
    totalPages,
    hasNext,
    hasPrev,
    nextPage: hasNext ? page + 1 : null,
    prevPage: hasPrev ? page - 1 : null
  };
};

// Cache key generator
const generateCacheKey = (...parts) => {
  return parts.join(':');
};

// Slug generator
const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 50);
};

// Sanitize HTML content
const sanitizeHtml = (html) => {
  return html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

// Extract file info from request
const extractFileInfo = (req) => {
  const file = req.file;
  if (!file) {
    return null;
  }

  return {
    filename: file.originalname,
    mimetype: file.mimetype,
    size: file.size,
    buffer: file.buffer,
    uploadDate: new Date()
  };
};

// Generate unique ID
const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

module.exports = {
  asyncHandler,
  asyncHandlerWithValidation,
  asyncHandlerWithTimeout,
  asyncHandlerWithRetry,
  sendSuccess,
  sendCreated,
  sendUpdated,
  sendDeleted,
  sendPaginatedResponse,
  validateRequest,
  validateFileUpload,
  calculatePagination,
  generateCacheKey,
  generateSlug,
  sanitizeHtml,
  extractFileInfo,
  generateUniqueId
};
