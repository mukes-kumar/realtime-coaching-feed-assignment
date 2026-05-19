const Joi = require("joi");

const feedValidationSchema = Joi.object({
  title: Joi.string().min(3).max(100).required().messages({
    "string.base": "Title must be a string.",
    "string.empty": "Title cannot be empty.",
    "string.min": "Title must be at least 3 characters long.",
    "string.max": "Title cannot exceed 100 characters.",
    "any.required": "Title is required.",
  }),
  content: Joi.string().min(10).required().messages({
    "string.base": "Content must be a string.",
    "string.empty": "Content cannot be empty.",
    "string.min": "Content must be at least 10 characters long.",
    "any.required": "Content is required.",
  }),
  category: Joi.string().required().messages({
    "string.base": "Category must be a string.",
    "string.empty": "Category cannot be empty.",
    "any.required": "Category is required.",
  }),
  coachName: Joi.string().required().messages({
    "string.base": "Coach name must be a string.",
    "string.empty": "Coach name cannot be empty.",
    "any.required": "Coach name is required.",
  }),
});

module.exports = {
  feedValidationSchema,
};
