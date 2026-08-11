// Handle 404 - Not Found
const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    error: 'Resource Not Found',
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
};

// Global Centralized Error Handler
const errorHandler = (err, req, res, next) => {
  console.error('API Error:', err);

  // JSON Body Parser Error
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: 'Bad Request',
      message: 'Invalid JSON payload format in request body'
    });
  }

  // Default Internal Server Error
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    error: err.name || 'Internal Server Error',
    message: err.message || 'An unexpected error occurred on the server'
  });
};

module.exports = {
  notFoundHandler,
  errorHandler
};
