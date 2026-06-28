import React from 'react';

/**
 * Reusable Card Component
 */
const Card = ({ children, className = '', onClick, ...props }) => {
  return (
    <div
      className={`glass rounded-xl p-6 shadow-soft hover-lift transition-all duration-300 cursor-pointer ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
