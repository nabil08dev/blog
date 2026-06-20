const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // MongoDB Configuration
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/blog-app',
    options: {}
  },
  
  // API defaults
  api: {
    basePath: '/api',
    defaultPage: 1,
    defaultLimit: 10,
    maxLimit: 100,
    sortFields: ['createdAt', 'title'],
    orderOptions: ['asc', 'desc']
  },
  
  // Validation rules
  validation: {
    title: {
      minLength: 3,
      maxLength: 120
    },
    content: {
      minLength: 10,
      maxLength: 10000
    },
    author: {
      minLength: 2,
      maxLength: 60
    },
    tags: {
      maxItems: 20
    }
  },
  
  // File storage (keeping for fallback)
  storage: {
    dataDir: 'data',
    postsFile: 'posts.json',
    tempSuffix: '.tmp'
  }
};

module.exports = config;
