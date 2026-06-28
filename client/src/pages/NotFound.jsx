import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

/**
 * Not Found Page Component
 */
const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center space-y-6 px-4">
        <div className="text-9xl">404</div>
        <h1 className="text-4xl font-bold text-gray-800">Page Not Found</h1>
        <p className="text-gray-600 text-lg max-w-sm mx-auto">
          Sorry, the page you're looking for doesn't exist. Let's get you back
          on track!
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
