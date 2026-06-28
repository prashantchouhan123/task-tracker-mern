import React, { useState } from 'react';
import { FaSearch, FaSliders, FaTimes } from 'react-icons/fa';
import Button from './Button';
import Input from './Input';

/**
 * Search and Filter Component
 */
const SearchFilter = ({
  onSearch,
  onFilterChange,
  onSortChange,
  filters = {},
  isLoading = false,
}) => {
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handlePriorityFilter = (e) => {
    onFilterChange('priority', e.target.value);
  };

  const handleStatusFilter = (e) => {
    onFilterChange('status', e.target.value);
  };

  const handleSort = (e) => {
    onSortChange(e.target.value);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    onSearch('');
    onFilterChange('priority', '');
    onFilterChange('status', '');
    onSortChange('newest');
  };

  const activeFilters =
    searchTerm.trim() !== '' ||
    (filters.priority && filters.priority !== '') ||
    (filters.status && filters.status !== '');

  return (
    <div className="glass rounded-xl p-6 shadow-soft space-y-4">
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <div className="relative">
            <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="🔍 Search tasks by title or description..."
              value={searchTerm}
              onChange={handleSearch}
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>
        </div>
        <Button
          variant={showFilters ? 'primary' : 'secondary'}
          onClick={() => setShowFilters(!showFilters)}
          disabled={isLoading}
          className="flex items-center justify-center gap-2"
        >
          <FaSliders />
          Filters
        </Button>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <div className="space-y-4 p-4 bg-gray-50 rounded-lg border-2 border-gray-200 animate-slide-in">
          <div className="grid gap-4 md:grid-cols-3">
            {/* Priority Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <select
                value={filters.priority || ''}
                onChange={handlePriorityFilter}
                disabled={isLoading}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={filters.status || ''}
                onChange={handleStatusFilter}
                disabled={isLoading}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                onChange={handleSort}
                disabled={isLoading}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="dueDate">Due Date</option>
              </select>
            </div>
          </div>

          {/* Clear Filters Button */}
          {activeFilters && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleClearFilters}
              disabled={isLoading}
              className="flex items-center justify-center gap-2"
            >
              <FaTimes />
              Clear Filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
