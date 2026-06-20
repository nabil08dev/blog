// Not found middleware for unknown routes
function notFound(req, res) {
  res.status(404).json({
    data: null,
    error: {
      message: 'Route not found',
      details: {
        path: req.path,
        method: req.method
      }
    }
  });
}

module.exports = notFound;

