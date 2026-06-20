// Centralized error handler middleware
function errorHandler(err, req, res, next) {
  // Don't send response if headers already sent
  if (res.headersSent) {
    return next(err);
  }
  
  // Default error values
  let statusCode = 500;
  let message = 'Internal Server Error';
  let details = {};
  
  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error';
    details = err.details || {};
  } else if (err.name === 'NotFoundError') {
    statusCode = 404;
    message = err.message || 'Resource not found';
  } else if (err.name === 'BadRequestError') {
    statusCode = 400;
    message = err.message || 'Bad request';
  } else if (err.code === 'ENOENT') {
    statusCode = 500;
    message = 'File system error';
    details = { file: 'Data file not accessible' };
  }
  
  // Log error for debugging (in production, use proper logging)
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    statusCode
  });
  
  // Send error response in consistent format
  res.status(statusCode).json({
    data: null,
    error: {
      message,
      details
    }
  });
}

module.exports = errorHandler;

