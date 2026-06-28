import React from 'react';
import Card from './Card';
import {
  FaCheckCircle,
  FaClock,
  FaListCheck,
  FaFireAlt,
} from 'react-icons/fa';

/**
 * Statistics Component
 */
const Statistics = ({ stats = {} }) => {
  const {
    totalTasks = 0,
    completedTasks = 0,
    pendingTasks = 0,
    highPriorityTasks = 0,
  } = stats;

  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const statItems = [
    {
      icon: FaListCheck,
      label: 'Total Tasks',
      value: totalTasks,
      color: 'bg-blue-100 text-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-400 to-blue-600',
    },
    {
      icon: FaCheckCircle,
      label: 'Completed',
      value: completedTasks,
      color: 'bg-green-100 text-green-600',
      bgColor: 'bg-gradient-to-br from-green-400 to-green-600',
    },
    {
      icon: FaClock,
      label: 'Pending',
      value: pendingTasks,
      color: 'bg-orange-100 text-orange-600',
      bgColor: 'bg-gradient-to-br from-orange-400 to-orange-600',
    },
    {
      icon: FaFireAlt,
      label: 'High Priority',
      value: highPriorityTasks,
      color: 'bg-red-100 text-red-600',
      bgColor: 'bg-gradient-to-br from-red-400 to-red-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statItems.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-600">
                    {stat.label}
                  </h4>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="text-xl" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              </div>
              {/* Decorative background */}
              <div
                className={`absolute top-0 right-0 w-24 h-24 ${stat.bgColor} rounded-full opacity-10 -mr-12 -mt-12`}
              />
            </Card>
          );
        })}
      </div>

      {/* Completion Rate */}
      <Card>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-gray-800">
              Completion Rate
            </h4>
            <span className="text-2xl font-bold text-green-600">
              {completionRate}%
            </span>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-400 to-green-600 h-full transition-all duration-500 rounded-full"
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <p className="text-sm text-gray-600">
            {completedTasks} of {totalTasks} tasks completed
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Statistics;
