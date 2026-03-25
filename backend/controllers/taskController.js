const Task = require('../models/Task');
const { validationResult } = require('express-validator');

// @desc    Get tasks
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, sort } = req.query;
    
    // Build query
    const query = { user: req.user.id };
    if (status) query.status = status;
    
    // Build sort
    let sortObj = { createdAt: -1 }; // Default sort
    if (sort === 'createdAt') sortObj = { createdAt: 1 };
    else if (sort === '-createdAt') sortObj = { createdAt: -1 };
    else if (sort === 'dueDate') sortObj = { dueDate: 1 };
    else if (sort === '-dueDate') sortObj = { dueDate: -1 };

    // Execute query with pagination
    const total = await Task.countDocuments(query);
    const tasks = await Task.find(query)
      .sort(sortObj)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
      
    res.status(200).json({
      tasks,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
      totalTasks: total
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    return next(new Error(errors.array()[0].msg));
  }

  try {
    const { title, description, status, dueDate } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      dueDate,
      user: req.user.id,
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      return next(new Error('Task not found'));
    }

    // Check for user
    if (!req.user) {
      res.status(401);
      return next(new Error('User not found'));
    }

    // Make sure the logged in user matches the task user
    if (task.user.toString() !== req.user.id) {
      res.status(401);
      return next(new Error('User not authorized'));
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      return next(new Error('Task not found'));
    }

    // Check for user
    if (!req.user) {
      res.status(401);
      return next(new Error('User not found'));
    }

    // Make sure the logged in user matches the task user
    if (task.user.toString() !== req.user.id) {
      res.status(401);
      return next(new Error('User not authorized'));
    }

    await task.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
