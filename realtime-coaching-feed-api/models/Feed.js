const mongoose = require("mongoose");

const feedSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Feed title is required."],
      trim: true,
      maxlength: [100, "Feed title cannot exceed 100 characters."],
    },
    content: {
      type: String,
      required: [true, "Feed content is required."],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Feed category is required."],
      trim: true,
    },
    coachName: {
      type: String,
      required: [true, "Coach name is required."],
      trim: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true, // For fast sorting when querying feed
    },
  },
  {
    timestamps: false, // We use our own createdAt for feed sorting simplicity
  }
);

module.exports = mongoose.model("Feed", feedSchema);
