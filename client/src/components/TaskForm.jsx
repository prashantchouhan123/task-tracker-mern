import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FaPlus, FaTimes } from 'react-icons/fa';
import Button from './Button';
import Input from './Input';
import Modal from './Modal';

/**
 * Task Form Component
 */
const TaskForm = ({ isOpen, onClose, onSubmit, initialData = null, isLoading = false }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm({
    defaultValues: initialData || {
      title: '',
      description: '',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '',
    },
  });

  const description = watch('description');
  const dueDate = watch('dueDate');

  useEffect(() => {
    if (initialData) {
      Object.keys(initialData).forEach((key) => {
        if (key === 'dueDate' && initialData[key]) {
          const dateString = new Date(initialData[key]).toISOString().split('T')[0];
          setValue(key, dateString);
        } else {
          setValue(key, initialData[key]);
        }
      });
    }
  }, [initialData, setValue]);

  const handleFormSubmit = (data) => {
    onSubmit(data);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  // Validation
  const validateTitle = (value) => {
    if (!value || value.trim().length === 0) {
      return 'Title is required';
    }
    if (value.trim().length < 3) {
      return 'Title must be at least 3 characters';
    }
    return true;
  };

  const validateDescription = (value) => {
    if (value && value.trim().length > 0 && value.trim().length < 10) {
      return 'Description must be at least 10 characters';
    }
    return true;
  };

  const validateDueDate = (value) => {
    if (value) {
      const selectedDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        return 'Due date cannot be in the past';
      }
    }
    return true;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={initialData ? 'Edit Task' : 'Create New Task'}
      size="lg"
      footer={
        <>
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit(handleFormSubmit)}
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save Task'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
        {/* Title Field */}
        <Input
          label="Task Title *"
          placeholder="Enter task title"
          {...register('title', { validate: validateTitle })}
          error={errors.title?.message}
          disabled={isLoading}
        />

        {/* Description Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            placeholder="Enter task description (minimum 10 characters)"
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed resize-none h-24"
            {...register('description', { validate: validateDescription })}
            disabled={isLoading}
          />
          <div className="flex items-center justify-between mt-2">
            {errors.description && (
              <p className="text-sm text-red-500">{errors.description.message}</p>
            )}
            <p className={`text-xs ${description?.length < 10 ? 'text-gray-500' : 'text-green-500'}`}>
              {description?.length || 0}/10 characters
            </p>
          </div>
        </div>

        {/* Priority Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Priority *
          </label>
          <select
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed"
            {...register('priority')}
            disabled={isLoading}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {/* Status Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status *
          </label>
          <select
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed"
            {...register('status')}
            disabled={isLoading}
          >
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Due Date Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Due Date
          </label>
          <input
            type="date"
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed"
            {...register('dueDate', { validate: validateDueDate })}
            disabled={isLoading}
          />
          {errors.dueDate && (
            <p className="text-sm text-red-500 mt-1">{errors.dueDate.message}</p>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default TaskForm;
