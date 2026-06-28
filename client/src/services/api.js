import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Task API endpoints
export const taskAPI = {
  // Get all tasks with optional filters
  getAllTasks: (params = {}) => api.get('/tasks', { params }),

  // Get a single task by ID
  getTaskById: (id) => api.get(`/tasks/${id}`),

  // Create a new task
  createTask: (taskData) => api.post('/tasks', taskData),

  // Update a task
  updateTask: (id, taskData) => api.put(`/tasks/${id}`, taskData),

  // Delete a task
  deleteTask: (id) => api.delete(`/tasks/${id}`),

  // Get task statistics
  getTaskStats: () => api.get('/tasks/stats'),
};

export default api;
