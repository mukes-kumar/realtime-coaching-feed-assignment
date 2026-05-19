const { consoleHighlighted } = require("../utils/chalk");
const LOGGER_MESSAGES = require("../utils/logConstants");
const { feedValidationSchema } = require("../validations/feedValidation");
const HTTP_STATUS_CODES = require("../utils/httpStatusCodes");
const FeedService = require("../services/FeedService");
const RESPONSE = require("../utils/RESPONSE");
const ErrorHandler = require("../utils/errorHandler");

/**
 * Create Feed
 */
exports.createFeed = async (req, res, next) => {
  try {
    consoleHighlighted.initiate(LOGGER_MESSAGES.FEED_CREATE);

    // Validate body using Joi validation schema
    const { error, value } = feedValidationSchema.validate(req.body, {
      abortEarly: false,
    });

    if (error) {
      throw new ErrorHandler(
        `Validation failed: ${error.details.map((err) => err.message).join(", ")}`,
        HTTP_STATUS_CODES.BAD_REQUEST
      );
    }

    // Call service to persist and invalidate cache
    const responseData = await FeedService.createFeed(value);

    // Broadcast new feed via Socket.IO
    const io = req.app.get("io");
    if (io) {
      io.emit("new_feed", responseData.data);
    }

    consoleHighlighted.success(LOGGER_MESSAGES.FEED_CREATE_COMPLETED);

    RESPONSE.handleSuccessResponse(
      HTTP_STATUS_CODES.CREATED,
      responseData.message,
      responseData.data,
      res
    );
  } catch (error) {
    consoleHighlighted.error(LOGGER_MESSAGES.FEED_CREATE_FAILED);
    next(error);
  }
};

/**
 * Get Feeds
 */
exports.getFeeds = async (req, res, next) => {
  try {
    consoleHighlighted.initiate(LOGGER_MESSAGES.FEED_GET);

    const responseData = await FeedService.getFeeds();

    consoleHighlighted.success(LOGGER_MESSAGES.FEED_GET_COMPLETED);

    RESPONSE.handleSuccessResponse(
      HTTP_STATUS_CODES.OK,
      responseData.message,
      responseData.data,
      res
    );
  } catch (error) {
    consoleHighlighted.error(LOGGER_MESSAGES.FEED_GET_FAILED);
    next(error);
  }
};
