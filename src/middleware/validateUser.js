const { body, param, validationResult } = require('express-validator');
const userStore = require('../models/userStore');

// Middleware to handle validation results
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(err => ({
      field: err.path || err.param,
      message: err.msg,
      value: err.value
    }));
    return res.status(400).json({
      success: false,
      error: "Validation Error",
      details: formattedErrors
    });
  }
  next();
};

// Validation rules for Create User (POST)
const validateCreateUser = [
  body('name')
    .exists({ checkNull: true, checkFalsy: true }).withMessage('Name is required')
    .isString().withMessage('Name must be a string')
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  
  body('email')
    .exists({ checkNull: true, checkFalsy: true }).withMessage('Email is required')
    .isString().withMessage('Email must be a string')
    .trim()
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail()
    .custom((value) => {
      const existingUser = userStore.getByEmail(value);
      if (existingUser) {
        throw new Error('A user with this email address already exists');
      }
      return true;
    }),

  body('age')
    .exists({ checkNull: true }).withMessage('Age is required')
    .isInt({ min: 0, max: 120 }).withMessage('Age must be an integer between 0 and 120'),

  handleValidationErrors
];

// Validation rules for Full Update User (PUT)
const validateUpdateUser = [
  param('id')
    .notEmpty().withMessage('User ID parameter is required'),

  body('name')
    .exists({ checkNull: true, checkFalsy: true }).withMessage('Name is required')
    .isString().withMessage('Name must be a string')
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  
  body('email')
    .exists({ checkNull: true, checkFalsy: true }).withMessage('Email is required')
    .isString().withMessage('Email must be a string')
    .trim()
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail()
    .custom((value, { req }) => {
      const existingUser = userStore.getByEmail(value);
      if (existingUser && existingUser.id !== req.params.id) {
        throw new Error('A user with this email address already exists');
      }
      return true;
    }),

  body('age')
    .exists({ checkNull: true }).withMessage('Age is required')
    .isInt({ min: 0, max: 120 }).withMessage('Age must be an integer between 0 and 120'),

  handleValidationErrors
];

// Validation rules for Partial Update User (PATCH)
const validatePatchUser = [
  param('id')
    .notEmpty().withMessage('User ID parameter is required'),

  body('name')
    .optional()
    .isString().withMessage('Name must be a string')
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  
  body('email')
    .optional()
    .isString().withMessage('Email must be a string')
    .trim()
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail()
    .custom((value, { req }) => {
      const existingUser = userStore.getByEmail(value);
      if (existingUser && existingUser.id !== req.params.id) {
        throw new Error('A user with this email address already exists');
      }
      return true;
    }),

  body('age')
    .optional()
    .isInt({ min: 0, max: 120 }).withMessage('Age must be an integer between 0 and 120'),

  handleValidationErrors
];

module.exports = {
  validateCreateUser,
  validateUpdateUser,
  validatePatchUser
};
