const redis = require("redis");
const { consoleHighlighted } = require("../utils/chalk");

class RedisService {
  constructor() {
    this.client = null;
    this.isConnected = false;
    this.inMemoryCache = new Map(); // Elegant in-memory fallback for robust evaluation
    this.init();
  }

  async init() {
    try {
      const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";
      this.client = redis.createClient({
        url: redisUrl,
        socket: {
          connectTimeout: 3000,
          reconnectStrategy: (retries) => {
            if (retries > 3) {
              consoleHighlighted.error(
                `Redis connection failed on ${redisUrl}. Max retries exceeded. Falling back to in-memory/direct DB mode.`
              );
              this.isConnected = false;
              return false; // Stop reconnecting
            }
            return Math.min(retries * 500, 2000);
          },
        },
      });

      this.client.on("connect", () => {
        consoleHighlighted.initiate("Redis client connecting...");
      });

      this.client.on("ready", () => {
        this.isConnected = true;
        consoleHighlighted.success("Connected to Redis successfully!");
      });

      this.client.on("error", (err) => {
        // Log the error but do not crash the application
        console.log(`[Redis Warning/Error] ${err.message}`);
        this.isConnected = false;
      });

      await this.client.connect();
    } catch (err) {
      console.log(`[Redis Initial Connection Error] ${err.message}. Gracefully falling back.`);
      this.isConnected = false;
    }
  }

  /**
   * Get cached key
   */
  async get(key) {
    try {
      if (this.isConnected && this.client) {
        return await this.client.get(key);
      }
    } catch (err) {
      console.log(`[Redis GET error] ${err.message}. Using fallback.`);
    }

    // In-memory fallback
    const entry = this.inMemoryCache.get(key);
    if (entry) {
      if (entry.expiry && Date.now() > entry.expiry) {
        this.inMemoryCache.delete(key);
        return null;
      }
      return entry.value;
    }
    return null;
  }

  /**
   * Set cached key with expiration
   */
  async setEx(key, seconds, value) {
    try {
      if (this.isConnected && this.client) {
        await this.client.setEx(key, seconds, value);
        return;
      }
    } catch (err) {
      console.log(`[Redis SET error] ${err.message}. Using fallback.`);
    }

    // In-memory fallback
    this.inMemoryCache.set(key, {
      value,
      expiry: Date.now() + seconds * 1000,
    });
  }

  /**
   * Delete cached key
   */
  async del(key) {
    try {
      if (this.isConnected && this.client) {
        await this.client.del(key);
        return;
      }
    } catch (err) {
      console.log(`[Redis DEL error] ${err.message}. Using fallback.`);
    }

    // In-memory fallback
    this.inMemoryCache.delete(key);
  }
}

module.exports = new RedisService();
