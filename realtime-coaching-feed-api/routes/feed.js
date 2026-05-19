const express = require("express");
const router = express.Router();
const feedController = require("../controllers/feedController");

// Feed routes
router.post("/feed", feedController.createFeed);
router.get("/feeds", feedController.getFeeds);

module.exports = router;
