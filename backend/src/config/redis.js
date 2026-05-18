const redis = require('redis');

// Redis configuration for production-grade caching and session management
const redisConfig = {
  url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || 6379}`,
  password: process.env.REDIS_PASSWORD || undefined,
  database: process.env.REDIS_DB || 0,
  socket: {
    connectTimeout: 2000,
    reconnectStrategy: (retries) => {
      // Do not auto-reconnect if it fails to avoid infinite ECONNREFUSED print loops
      return false;
    }
  }
};

let redisClient;
let pubClient;
let subClient;

const mockStorage = new Map();

const mockRedisClient = {
  get: async (key) => mockStorage.get(key) || null,
  setEx: async (key, ttl, value) => {
    mockStorage.set(key, value);
    setTimeout(() => mockStorage.delete(key), ttl * 1000);
    return 'OK';
  },
  del: async (key) => {
    mockStorage.delete(key);
    return 1;
  },
  mGet: async (keys) => keys.map(k => mockStorage.get(k) || null),
  incr: async (key) => {
    const val = (parseInt(mockStorage.get(key)) || 0) + 1;
    mockStorage.set(key, val.toString());
    return val;
  },
  incrBy: async (key, amount) => {
    const val = (parseInt(mockStorage.get(key)) || 0) + amount;
    mockStorage.set(key, val.toString());
    return val;
  },
  expire: async (key, ttl) => true,
  ttl: async (key) => 3600,
  setNX: async (key, value, options) => {
    if (mockStorage.has(key)) return false;
    mockStorage.set(key, value);
    if (options?.EX) {
      setTimeout(() => mockStorage.delete(key), options.EX * 1000);
    }
    return 'OK';
  },
  multi: () => {
    const commands = [];
    return {
      set: (key, val) => {
        commands.push(() => mockStorage.set(key, val));
        return this;
      },
      exec: async () => {
        commands.forEach(cmd => cmd());
        return [];
      }
    };
  },
  zRemRangeByScore: async () => 1,
  zAdd: async () => 1,
  zCard: async () => 1,
  publish: async () => 1,
  subscribe: async () => 1,
  quit: async () => {}
};

const connectRedis = async () => {
  try {
    // Create separate clients for different use cases
    redisClient = redis.createClient(redisConfig);
    pubClient = redis.createClient(redisConfig);
    subClient = redis.createClient(redisConfig);

    // Error handling
    redisClient.on('error', (err) => {
      console.error('❌ Redis Client Error:', err);
    });
    
    pubClient.on('error', (err) => {
      console.error('❌ Redis Pub Client Error:', err);
    });
    
    subClient.on('error', (err) => {
      console.error('❌ Redis Sub Client Error:', err);
    });

    // Connect clients
    await redisClient.connect();
    await pubClient.connect();
    await subClient.connect();
    
    console.log('✅ Redis Connected Successfully');
    console.log(`📡 Host: ${redisConfig.host}:${redisConfig.port}`);
    console.log(`💾 Database: ${redisConfig.db}`);
    
    return { redisClient, pubClient, subClient };
  } catch (error) {
    console.warn('⚠️ Redis Connection Failed:', error.message);
    console.warn('🔄 Falling back to In-Memory Mock Store for development...');
    
    redisClient = mockRedisClient;
    pubClient = mockRedisClient;
    subClient = mockRedisClient;
    
    return { redisClient, pubClient, subClient };
  }
};

// Cache utilities for production-grade performance
const cacheUtils = {
  // Set cache with TTL
  set: async (key, value, ttl = 3600) => {
    try {
      await redisClient.setEx(key, ttl, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Cache SET Error:', error);
      return false;
    }
  },

  // Get cache value
  get: async (key) => {
    try {
      const value = await redisClient.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Cache GET Error:', error);
      return null;
    }
  },

  // Delete cache
  del: async (key) => {
    try {
      await redisClient.del(key);
      return true;
    } catch (error) {
      console.error('Cache DEL Error:', error);
      return false;
    }
  },

  // Set multiple values (batch operations)
  mset: async (keyValuePairs) => {
    try {
      const pipeline = redisClient.multi();
      Object.entries(keyValuePairs).forEach(([key, value]) => {
        pipeline.set(key, JSON.stringify(value));
      });
      await pipeline.exec();
      return true;
    } catch (error) {
      console.error('Cache MSET Error:', error);
      return false;
    }
  },

  // Get multiple values
  mget: async (keys) => {
    try {
      const values = await redisClient.mGet(keys);
      return values.map(val => val ? JSON.parse(val) : null);
    } catch (error) {
      console.error('Cache MGET Error:', error);
      return [];
    }
  },

  // Increment counter
  incr: async (key, amount = 1) => {
    try {
      return await redisClient.incrBy(key, amount);
    } catch (error) {
      console.error('Cache INCR Error:', error);
      return 0;
    }
  },

  // Set with expiration only if key doesn't exist
  setnx: async (key, value, ttl = 3600) => {
    try {
      const result = await redisClient.setNX(key, JSON.stringify(value), { EX: ttl });
      return result === 'OK';
    } catch (error) {
      console.error('Cache SETNX Error:', error);
      return false;
    }
  }
};

// Pub/Sub utilities for real-time features
const pubSubUtils = {
  // Publish message to channel
  publish: async (channel, message) => {
    try {
      await pubClient.publish(channel, JSON.stringify(message));
      return true;
    } catch (error) {
      console.error('Redis PUBLISH Error:', error);
      return false;
    }
  },

  // Subscribe to channel
  subscribe: async (channel, callback) => {
    try {
      await subClient.subscribe(channel, (message) => {
        try {
          const parsedMessage = JSON.parse(message);
          callback(parsedMessage);
        } catch (parseError) {
          console.error('Message Parse Error:', parseError);
          callback(message);
        }
      });
      return true;
    } catch (error) {
      console.error('Redis SUBSCRIBE Error:', error);
      return false;
    }
  }
};

// Session management utilities
const sessionUtils = {
  // Store session
  setSession: async (sessionId, sessionData, ttl = 86400) => {
    const key = `session:${sessionId}`;
    return await cacheUtils.set(key, sessionData, ttl);
  },

  // Get session
  getSession: async (sessionId) => {
    const key = `session:${sessionId}`;
    return await cacheUtils.get(key);
  },

  // Delete session
  deleteSession: async (sessionId) => {
    const key = `session:${sessionId}`;
    return await cacheUtils.del(key);
  },

  // Refresh session TTL
  refreshSession: async (sessionId, ttl = 86400) => {
    const key = `session:${sessionId}`;
    try {
      await redisClient.expire(key, ttl);
      return true;
    } catch (error) {
      console.error('Session Refresh Error:', error);
      return false;
    }
  }
};

// Rate limiting utilities
const rateLimitUtils = {
  // Check and increment rate limit
  checkRateLimit: async (identifier, limit, window) => {
    const key = `rate_limit:${identifier}`;
    const current = await redisClient.incr(key);
    
    if (current === 1) {
      await redisClient.expire(key, window);
    }
    
    return {
      current,
      remaining: Math.max(0, limit - current),
      resetTime: await redisClient.ttl(key),
      limited: current > limit
    };
  },

  // Sliding window rate limiting
  slidingWindowRateLimit: async (identifier, limit, window) => {
    const now = Date.now();
    const key = `sliding_limit:${identifier}`;
    
    // Remove old entries
    await redisClient.zRemRangeByScore(key, 0, now - window * 1000);
    
    // Add current request
    await redisClient.zAdd(key, [{ score: now, value: `${now}-${Math.random()}` }]);
    
    // Set expiration
    await redisClient.expire(key, Math.ceil(window));
    
    // Count current requests
    const count = await redisClient.zCard(key);
    
    return {
      current: count,
      remaining: Math.max(0, limit - count),
      limited: count > limit
    };
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  if (redisClient) await redisClient.quit();
  if (pubClient) await pubClient.quit();
  if (subClient) await subClient.quit();
  console.log('🔒 Redis connections closed');
  process.exit(0);
});

module.exports = {
  connectRedis,
  redisClient,
  pubClient,
  subClient,
  cacheUtils,
  pubSubUtils,
  sessionUtils,
  rateLimitUtils
};
