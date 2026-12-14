// routes/tasks.js - all five task endpoints
const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');

const router = express.Router();

// Only these fields may be set by the client
const pickAllowedFields = (body) => {
  const allowed = ['title', 'description', 'isCompleted', 'dueDate'];
  const data = {};
  allowed.forEach((field) => {
    if (body[field] !== undefined) data[field] = body[field];
  });
  return data;
};

// Checks that the :id in the URL looks like a real MongoDB ObjectId
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// ---------- CREATE: POST /api/tasks ----------
router.post('/', async (req, res, next) => {
  try {
    const task = await Task.create(pickAllowedFields(req.body)); // validation runs here
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

// ---------- READ ALL: GET /api/tasks (optional ?completed=true|false) ----------
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed === 'true') filter.isCompleted = true;
    if (req.query.completed === 'false') filter.isCompleted = false;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// ---------- READ ONE: GET /api/tasks/:id ----------
router.get('/:id', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// ---------- UPDATE: PUT or PATCH /api/tasks/:id ----------
const updateTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      pickAllowedFields(req.body),
      { new: true, runValidators: true } // return updated doc + validate changes
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};
router.put('/:id', updateTask);
router.patch('/:id', updateTask);

// ---------- DELETE: DELETE /api/tasks/:id ----------
router.delete('/:id', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
