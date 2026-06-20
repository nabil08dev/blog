#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('🚀 Starting BlogApp - Full Stack Application\n');

// Check if MongoDB is running (basic check)
const checkMongoDB = () => {
  return new Promise((resolve) => {
    const net = require('net');
    const client = new net.Socket();
    
    client.connect(27017, 'localhost', () => {
      client.destroy();
      resolve(true);
    });
    
    client.on('error', () => {
      resolve(false);
    });
    
    setTimeout(() => {
      client.destroy();
      resolve(false);
    }, 1000);
  });
};

// Start backend server
const startBackend = () => {
  console.log('🖥️  Starting Backend Server...');
  
  const backend = spawn('npm', ['start'], {
    stdio: 'inherit',
    shell: true,
    cwd: process.cwd()
  });
  
  backend.on('error', (error) => {
    console.error('❌ Backend failed to start:', error.message);
  });
  
  return backend;
};

// Start frontend server
const startFrontend = () => {
  console.log('🎨 Starting React Frontend...');
  
  const frontend = spawn('npm', ['start'], {
    stdio: 'inherit',
    shell: true,
    cwd: path.join(process.cwd(), 'client')
  });
  
  frontend.on('error', (error) => {
    console.error('❌ Frontend failed to start:', error.message);
  });
  
  return frontend;
};

// Main startup function
const startApp = async () => {
  try {
    // Check MongoDB
    console.log('🔍 Checking MongoDB connection...');
    const mongoRunning = await checkMongoDB();
    
    if (!mongoRunning) {
      console.log('⚠️  MongoDB is not running on localhost:27017');
      console.log('   Please start MongoDB or update MONGODB_URI in .env file');
      console.log('   You can install MongoDB locally or use MongoDB Atlas\n');
    } else {
      console.log('✅ MongoDB is running\n');
    }
    
    // Check if .env exists
    if (!fs.existsSync('.env')) {
      console.log('📝 Creating .env file from template...');
      if (fs.existsSync('env.example')) {
        fs.copyFileSync('env.example', '.env');
        console.log('✅ .env file created. Please update MONGODB_URI if needed.\n');
      } else {
        console.log('⚠️  No .env.example found. Please create .env file manually.\n');
      }
    }
    
    // Start backend
    const backend = startBackend();
    
    // Wait a bit for backend to start
    setTimeout(() => {
      // Start frontend
      const frontend = startFrontend();
      
      // Handle process termination
      const cleanup = () => {
        console.log('\n🛑 Shutting down servers...');
        backend.kill();
        frontend.kill();
        process.exit(0);
      };
      
      process.on('SIGINT', cleanup);
      process.on('SIGTERM', cleanup);
      
    }, 3000);
    
  } catch (error) {
    console.error('❌ Failed to start application:', error.message);
    process.exit(1);
  }
};

// Run the startup
startApp();

