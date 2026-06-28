import express from 'express';
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
} from '../controllers/taskController.js';

const router = express.Router();

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks with filtering, searching, and sorting
 * @access  Public
 * @query   search, priority, status, sort
 */
router.get('/', getAllTasks);

/**
 * @route   GET /api/tasks/stats
 * @desc    Get task statistics
 * @access  Public
 */
router.get('/stats', getTaskStats);

/**
 * @route   GET /api/tasks/:id
 * @desc    Get a single task by ID
 * @access  Public
 * @param   id - Task ID
 */
router.get('/:id', getTaskById);

/**
 * @route   POST /api/tasks
 * @desc    Create a new task
 * @access  Public
 * @body    title, description, priority, status, dueDate
 */
router.post('/', createTask);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update a task by ID
 * @access  Public
 * @param   id - Task ID
 * @body    title, description, priority, status, dueDate
 */
router.put('/:id', updateTask);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete a task by ID
 * @access  Public
 * @param   id - Task ID
 */
router.delete('/:id', deleteTask);

export default router;
