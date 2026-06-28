import Task from '../models/Task.js';

/**
 * Get all tasks with filtering, searching, and sorting
 * Query Parameters:
 *  - search: Search by title or description
 *  - priority: Filter by priority (Low, Medium, High)
 *  - status: Filter by status (Pending, Completed)
 *  - sort: Sort order (newest, oldest, dueDate)
 */
export const getAllTasks = async (req, res, next) => {
  try {
    const { search, priority, status, sort } = req.query;

    // Build filter object
    const filter = {};

    // Search filter
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Priority filter
    if (priority && ['Low', 'Medium', 'High'].includes(priority)) {
      filter.priority = priority;
    }

    // Status filter
    if (status && ['Pending', 'Completed'].includes(status)) {
      filter.status = status;
    }

    // Build sort object
    let sortOption = { createdAt: -1 }; // Default: newest first

    if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    } else if (sort === 'dueDate') {
      sortOption = { dueDate: 1 };
    }

    // Fetch tasks from database
    const tasks = await Task.find(filter).sort(sortOption).exec();

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single task by ID
 */
export const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new task
 */
export const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, status, dueDate } = req.body;

    // Validate required fields
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Title is required',
      });
    }

    // Validate description if provided
    if (description && description.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Description must be at least 10 characters long',
      });
    }

    // Validate due date is not in the past
    if (dueDate) {
      const dueDateObj = new Date(dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (dueDateObj < today) {
        return res.status(400).json({
          success: false,
          message: 'Due date cannot be in the past',
        });
      }
    }

    // Create new task
    const task = new Task({
      title,
      description,
      priority: priority || 'Medium',
      status: status || 'Pending',
      dueDate,
    });

    // Save to database
    await task.save();

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update a task by ID
 */
export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, priority, status, dueDate } = req.body;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }

    // Check if task exists
    let task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Validate title if provided
    if (title !== undefined && title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Title cannot be empty',
      });
    }

    // Validate description if provided
    if (description !== undefined && description.trim().length > 0 && description.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Description must be at least 10 characters long',
      });
    }

    // Validate due date is not in the past
    if (dueDate !== undefined) {
      const dueDateObj = new Date(dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (dueDateObj < today) {
        return res.status(400).json({
          success: false,
          message: 'Due date cannot be in the past',
        });
      }
    }

    // Update task fields
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate;

    // Save updated task
    task = await task.save();

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a task by ID
 */
export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get task statistics
 */
export const getTaskStats = async (req, res, next) => {
  try {
    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ status: 'Completed' });
    const pendingTasks = await Task.countDocuments({ status: 'Pending' });
    const highPriorityTasks = await Task.countDocuments({ priority: 'High' });

    res.status(200).json({
      success: true,
      data: {
        totalTasks,
        completedTasks,
        pendingTasks,
        highPriorityTasks,
      },
    });
  } catch (error) {
    next(error);
  }
};
