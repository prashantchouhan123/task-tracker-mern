import React from 'react';

/**
 * Reusable Button Component
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) => {
  const baseStyles =
    'font-semibold rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg',
    secondary:
      'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-sm hover:shadow-md',
    success:
      'bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg',
    warning:
      'bg-yellow-500 hover:bg-yellow-600 text-white shadow-md hover:shadow-lg',
    outline:
      'border-2 border-blue-500 text-blue-500 hover:bg-blue-50 bg-transparent',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
