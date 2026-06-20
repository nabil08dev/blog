const express = require('express');
const cors = require('cors');
const config = require('./config');
const requestLogger = require('./middleware/request-logger');
const errorHandler = require('./middleware/error-handler');
const notFound = require('./middleware/not-found');
const postRoutes = require('./routes/post-routes');

const app = express();

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json({ limit: '10mb' })); // Parse JSON bodies
app.use(requestLogger); // Log all requests

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    data: {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    },
    error: null
  });
});

// API routes
app.get(config.api.basePath, (req, res) => {
  res.json({
    data: {
      message: 'Blog App API',
      version: '1.0.0',
      endpoints: {
        posts: `${config.api.basePath}/posts`,
        health: '/health'
      },
      database: 'File Storage (MongoDB unavailable)'
    },
    error: null
  });
});

app.use(config.api.basePath + '/posts', postRoutes);

// 404 handler for unknown routes
app.use(notFound);

// Global error handler (must be last)
app.use(errorHandler);

module.exports = app;
