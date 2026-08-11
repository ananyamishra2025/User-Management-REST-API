const express = require('express');
const router = express.Router();
const userStore = require('../models/userStore');
const { validateCreateUser, validateUpdateUser, validatePatchUser } = require('../middleware/validateUser');

/**
 * @route   GET /api/users
 * @desc    Get all users (supports optional search, sortBy, order, page, limit)
 * @access  Public
 */
router.get('/', (req, res) => {
  const { search, sortBy, order, page, limit } = req.query;
  const result = userStore.getAll({ search, sortBy, order, page, limit });
  
  res.status(200).json({
    success: true,
    data: result.users,
    total: result.total,
    ...(result.page && {
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages
    })
  });
});

/**
 * @route   GET /api/users/:id
 * @desc    Get a single user by ID
 * @access  Public
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const user = userStore.getById(id);

  if (!user) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: `User with ID '${id}' was not found`
    });
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

/**
 * @route   POST /api/users
 * @desc    Create a new user
 * @access  Public
 */
router.post('/', validateCreateUser, (req, res) => {
  const { name, email, age } = req.body;
  const newUser = userStore.create({ name, email, age });

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser
  });
});

/**
 * @route   PUT /api/users/:id
 * @desc    Update user entirely
 * @access  Public
 */
router.put('/:id', validateUpdateUser, (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;

  const existingUser = userStore.getById(id);
  if (!existingUser) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: `User with ID '${id}' was not found`
    });
  }

  const updatedUser = userStore.update(id, { name, email, age });

  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: updatedUser
  });
});

/**
 * @route   PATCH /api/users/:id
 * @desc    Update user partially
 * @access  Public
 */
router.patch('/:id', validatePatchUser, (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;

  const existingUser = userStore.getById(id);
  if (!existingUser) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: `User with ID '${id}' was not found`
    });
  }

  if (name === undefined && email === undefined && age === undefined) {
    return res.status(400).json({
      success: false,
      error: 'Bad Request',
      message: 'Please provide at least one field to update (name, email, or age)'
    });
  }

  const updatedUser = userStore.update(id, { name, email, age });

  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: updatedUser
  });
});

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user by ID
 * @access  Public
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = userStore.delete(id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: `User with ID '${id}' was not found`
    });
  }

  res.status(200).json({
    success: true,
    message: `User with ID '${id}' deleted successfully`
  });
});

/**
 * @route   POST /api/users/reset
 * @desc    Reset data to initial seed users
 * @access  Public
 */
router.post('/reset', (req, res) => {
  const users = userStore.reset();
  res.status(200).json({
    success: true,
    message: 'User data store reset to default seed records',
    data: users
  });
});

module.exports = router;
