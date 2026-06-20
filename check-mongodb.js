#!/usr/bin/env node

const mongoose = require('mongoose');

console.log('🔍 Checking MongoDB Connection Status...\n');

async function checkMongoDB() {
  try {
    console.log('📡 Attempting to connect to MongoDB...');
    console.log('📍 URI: mongodb://localhost:27017/blog-app');
    
    await mongoose.connect('mongodb://localhost:27017/blog-app');
    
    console.log('✅ MongoDB is running and accessible!');
    console.log('📊 Connection Details:');
    console.log(`   Host: ${mongoose.connection.host}`);
    console.log(`   Port: ${mongoose.connection.port}`);
    console.log(`   Database: ${mongoose.connection.name}`);
    console.log(`   Ready State: ${mongoose.connection.readyState}`);
    
    await mongoose.disconnect();
    console.log('\n✅ Test connection successful! You can now start your server.');
    
  } catch (error) {
    console.log('❌ MongoDB connection failed!');
    console.log(`   Error: ${error.message}`);
    console.log('\n🔧 To fix this, you need to:');
    console.log('   1. Install MongoDB Community Server from: https://www.mongodb.com/try/download/community');
    console.log('   2. Start MongoDB service');
    console.log('   3. Or use MongoDB Atlas (cloud) and update MONGODB_URI in .env file');
    console.log('\n💡 Quick MongoDB start commands:');
    console.log('   Windows: Start MongoDB service from Services');
    console.log('   macOS: brew services start mongodb-community');
    console.log('   Linux: sudo systemctl start mongod');
  }
}

checkMongoDB();

