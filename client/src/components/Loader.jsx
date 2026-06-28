import React from 'react';

/**
 * Loading Spinner Component
 */
const Loader = ({ size = 'md', message = 'Loading...' }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <div
        className={`${sizes[size]} border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin-slow`}
      />
      <p className="text-gray-600 font-medium text-lg">{message}</p>
    </div>
  );
};

export default Loader;
