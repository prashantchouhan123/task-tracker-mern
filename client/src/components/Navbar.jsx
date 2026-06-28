import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

/**
 * Navbar Component
 */
const Navbar = () => {
  return (
    <nav className="glass shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo and Title */}
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <FaCheckCircle className="text-3xl text-blue-500" />
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Task Tracker</h1>
            <p className="text-xs text-gray-500">Manage your tasks efficiently</p>
          </div>
        </Link>

        {/* Right section */}
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600 hidden sm:inline">
            📝 Stay Organized, Stay Productive
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
