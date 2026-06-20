// Request logger middleware
function requestLogger(req, res, next) {
  const start = Date.now();
  
  // Log when response finishes
  res.on('finish', () => {
    const duration = Date.now() - start;
    const logMessage = `${req.method} ${req.path} → ${res.statusCode} (${duration}ms)`;
    
    // Use console.log for simplicity, but in production you might want to use a proper logger
    console.log(logMessage);
  });
  
  next();
}

module.exports = requestLogger;

