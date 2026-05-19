const Feed = require("../models/Feed");
const redisService = require("./redisService");
const ErrorHandler = require("../utils/errorHandler");
const HTTP_STATUS_CODES = require("../utils/httpStatusCodes");
const { SUCCESS_MESSAGES } = require("../utils/clientResponseConstants");

class FeedService {
  /**
   * Create a new feed
   */
  async createFeed(feedData) {
    const { title, content, category, coachName } = feedData;

    // Save to Database
    const feed = await Feed.create({
      title,
      content,
      category,
      coachName,
    });

    // Evict Redis cache to keep feeds Wall updated
    await redisService.del("coaching_feeds");

    return {
      message: SUCCESS_MESSAGES.FEED_CREATED,
      data: feed,
    };
  }

  /**
   * Get all feeds (cached)
   */
  async getFeeds() {
    const cacheKey = "coaching_feeds";

    // 1. Try to read from Redis Cache
    const cachedData = await redisService.get(cacheKey);
    if (cachedData) {
      try {
        const parsedFeeds = JSON.parse(cachedData);
        return {
          message: SUCCESS_MESSAGES.FEED_FETCHED + " (Cached)",
          data: parsedFeeds,
        };
      } catch (err) {
        console.log(`[Feed Cache Parse Error] ${err.message}. Fetching from DB.`);
      }
    }

    // 2. Fetch from Database if cache miss
    const feeds = await Feed.find({}).sort({ createdAt: -1 });

    // 3. Save to Redis Cache (TTL = 60 seconds)
    await redisService.setEx(cacheKey, 60, JSON.stringify(feeds));

    return {
      message: SUCCESS_MESSAGES.FEED_FETCHED,
      data: feeds,
    };
  }
}

module.exports = new FeedService();
