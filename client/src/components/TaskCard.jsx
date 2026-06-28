import React from 'react';
import { FaTrash, FaEdit, FaCheckCircle, FaRegCircle } from 'react-icons/fa';
import Button from './Button';
import Card from './Card';

/**
 * Task Card Component
 */
const TaskCard = ({
  task,
  onEdit,
  onDelete,
  onMarkComplete,
  isLoading = false,
}) => {
  const isCompleted = task.status === 'Completed';

  const priorityColors = {
    Low: 'bg-blue-100 text-blue-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    High: 'bg-red-100 text-red-800',
  };

  const statusColors = {
    Pending: 'bg-orange-100 text-orange-800',
    Completed: 'bg-green-100 text-green-800',
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Card className="overflow-hidden group">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3
              className={`text-lg font-bold transition-all duration-300 ${
                isCompleted
                  ? 'line-through text-gray-400'
                  : 'text-gray-800 group-hover:text-blue-600'
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {task.description}
              </p>
            )}
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${priorityColors[task.priority]}`}>
            {task.priority} Priority
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[task.status]}`}>
            {task.status}
          </span>
        </div>

        {/* Dates */}
        <div className="text-xs text-gray-500 space-y-1">
          {task.dueDate && (
            <p>📅 Due: {formatDate(task.dueDate)}</p>
          )}
          <p>📝 Created: {formatDate(task.createdAt)}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200">
          <Button
            size="sm"
            variant="success"
            onClick={() => onMarkComplete(task._id)}
            disabled={isLoading || isCompleted}
            className="flex-1 min-w-max"
          >
            {isCompleted ? (
              <>
                <FaCheckCircle className="inline mr-2" />
                Completed
              </>
            ) : (
              <>
                <FaRegCircle className="inline mr-2" />
                Mark Complete
              </>
            )}
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => onEdit(task)}
            disabled={isLoading}
            className="min-w-max"
          >
            <FaEdit className="inline mr-2" />
            Edit
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => onDelete(task._id)}
            disabled={isLoading}
            className="min-w-max"
          >
            <FaTrash className="inline mr-2" />
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
