import React from 'react';
import TaskCard from './TaskCard';
import Loader from './Loader';

/**
 * Task List Component
 */
const TaskList = ({
  tasks,
  onEdit,
  onDelete,
  onMarkComplete,
  isLoading = false,
  isEmpty = false,
}) => {
  if (isLoading) {
    return <Loader message="Loading tasks..." />;
  }

  if (isEmpty || tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <div className="text-6xl">📋</div>
        <h3 className="text-2xl font-bold text-gray-700">No Tasks Yet</h3>
        <p className="text-gray-500 text-center max-w-sm">
          Create your first task to get started. Stay organized and boost your
          productivity!
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onMarkComplete={onMarkComplete}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
};

export default TaskList;
