import React, { useState, useEffect } from 'react';
import { FaPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Button from '../components/Button';
import Statistics from '../components/Statistics';
import SearchFilter from '../components/SearchFilter';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import Modal from '../components/Modal';
import { taskAPI } from '../services/api';

/**
 * Home Page Component
 */
const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Fetch tasks on mount and when filters change
  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [filters, searchTerm, sortBy]);

  /**
   * Fetch all tasks with current filters
   */
  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const params = {
        search: searchTerm,
        ...filters,
        sort: sortBy,
      };

      const response = await taskAPI.getAllTasks(params);
      setTasks(response.data.data || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      toast.error(error.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Fetch task statistics
   */
  const fetchStats = async () => {
    try {
      const response = await taskAPI.getTaskStats();
      setStats(response.data.data || {});
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  /**
   * Handle task form submission
   */
  const handleFormSubmit = async (formData) => {
    try {
      setIsLoading(true);

      if (editingTask) {
        // Update existing task
        await taskAPI.updateTask(editingTask._id, formData);
        toast.success('✅ Task updated successfully!');
      } else {
        // Create new task
        await taskAPI.createTask(formData);
        toast.success('✨ Task created successfully!');
      }

      setIsFormOpen(false);
      setEditingTask(null);
      await fetchTasks();
      await fetchStats();
    } catch (error) {
      console.error('Error submitting form:', error);
      const errorMessage =
        error.response?.data?.message || 'Failed to save task';
      toast.error(`❌ ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle edit task
   */
  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  /**
   * Handle delete task with confirmation
   */
  const handleDeleteConfirm = (taskId) => {
    setDeleteConfirm(taskId);
  };

  const confirmDelete = async () => {
    try {
      setIsLoading(true);
      await taskAPI.deleteTask(deleteConfirm);
      toast.success('🗑️ Task deleted successfully!');
      await fetchTasks();
      await fetchStats();
      setDeleteConfirm(null);
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error(error.response?.data?.message || 'Failed to delete task');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle mark task as complete
   */
  const handleMarkComplete = async (taskId) => {
    try {
      setIsLoading(true);
      await taskAPI.updateTask(taskId, { status: 'Completed' });
      toast.success('🎉 Task completed!');
      await fetchTasks();
      await fetchStats();
    } catch (error) {
      console.error('Error marking task complete:', error);
      toast.error(error.response?.data?.message || 'Failed to update task');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle search
   */
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  /**
   * Handle filter change
   */
  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  /**
   * Handle sort change
   */
  const handleSortChange = (value) => {
    setSortBy(value);
  };

  /**
   * Handle close form
   */
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-4xl font-bold text-gray-800">Dashboard</h2>
            <p className="text-gray-600 mt-1">Manage and track all your tasks</p>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setIsFormOpen(true)}
            disabled={isLoading}
            className="flex items-center gap-2"
          >
            <FaPlus />
            Add New Task
          </Button>
        </div>

        {/* Statistics Section */}
        <Statistics stats={stats} />

        {/* Search and Filter Section */}
        <SearchFilter
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
          filters={filters}
          isLoading={isLoading}
        />

        {/* Tasks List Section */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Your Tasks</h3>
          <TaskList
            tasks={tasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteConfirm}
            onMarkComplete={handleMarkComplete}
            isLoading={isLoading}
            isEmpty={tasks.length === 0 && !isLoading}
          />
        </div>
      </div>

      {/* Task Form Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        initialData={editingTask}
        isLoading={isLoading}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Confirm Delete"
        size="sm"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setDeleteConfirm(null)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={confirmDelete}
              disabled={isLoading}
            >
              {isLoading ? 'Deleting...' : 'Delete'}
            </Button>
          </>
        }
      >
        <p className="text-gray-700">
          Are you sure you want to delete this task? This action cannot be
          undone.
        </p>
      </Modal>
    </main>
  );
};

export default Home;
