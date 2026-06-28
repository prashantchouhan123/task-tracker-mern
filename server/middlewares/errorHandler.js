/**
 * Global error handling middleware
 * Catches and formats all errors from the application
 */
export const errorHandler = (error, req, res, next) => {
  // Default error values
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal Server Error';

  // Handle Mongoose validation errors
  if (error.name === 'ValidationError') {
    statusCode = 400;
    const messages = Object.values(error.errors).map((err) => err.message);
    message = messages.join(', ');
  }

  // Handle Mongoose cast errors (invalid ObjectId)
  if (error.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid resource ID format';
  }

  // Handle duplicate key errors
  if (error.code === 11000) {
    statusCode = 400;
    const field = Object.keys(error.keyValue)[0];
    message = `${field} already exists`;
  }

  // Log error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('\n❌ Error Details:');
    console.error(error);
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { error: error.stack }),
  });
};
