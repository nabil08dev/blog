require('dotenv').config();
const app = require('./app');
const config = require('./config');
const database = require('./utils/database');

// Initialize database and start server
async function startServer() {
  try {
    // Try to connect to MongoDB
    console.log('🔌 Attempting to connect to MongoDB...');
    await database.connect();
    console.log('✅ MongoDB connected successfully');
    
    // Start the server
    const server = app.listen(config.port, () => {
      console.log(`🚀 Server running on port ${config.port}`);
      console.log(`📝 Environment: ${config.nodeEnv}`);
      console.log(`🔗 Health check: http://localhost:${config.port}/health`);
      console.log(`📚 API base: http://localhost:${config.port}${config.api.basePath}`);
      console.log(`🗄️ Database: MongoDB`);
      console.log(`⏰ Started at: ${new Date().toISOString()}`);
    });
    
    // Graceful shutdown
    process.on('SIGTERM', async () => {
      console.log('SIGTERM received, shutting down gracefully');
      server.close(async () => {
        await database.disconnect();
        console.log('Process terminated');
        process.exit(0);
      });
    });
    
    process.on('SIGINT', async () => {
      console.log('SIGINT received, shutting down gracefully');
      server.close(async () => {
        await database.disconnect();
        console.log('Process terminated');
        process.exit(0);
      });
    });
    
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:', error.message);
    console.log('\n💡 To fix MongoDB connection:');
    console.log('   1. Install and start MongoDB');
    console.log('   2. Or use MongoDB Atlas (cloud)');
    console.log('   3. Or check your .env file for MONGODB_URI');
    process.exit(1);
  }
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Start the server
startServer();
