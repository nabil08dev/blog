const postModel = require('../models/post-model');
const { validatePostCreate, validatePostUpdate } = require('../utils/validate');
const config = require('../config');

// Get all posts with pagination, sorting, and search
async function getPosts(req, res, next) {
  try {
    const { page, limit, sort, order, q } = req.query;
    
    // Validate query parameters
    const pageNum = parseInt(page) || config.api.defaultPage;
    const limitNum = Math.min(parseInt(limit) || config.api.defaultLimit, config.api.maxLimit);
    const sortField = config.api.sortFields.includes(sort) ? sort : 'createdAt';
    const orderDir = config.api.orderOptions.includes(order) ? order : 'desc';
    
    const result = await postModel.findAll(pageNum, limitNum, sortField, orderDir, q || '');
    
    res.json({
      data: result,
      error: null
    });
  } catch (err) {
    next(err);
  }
}

// Get post by ID
async function getPostById(req, res, next) {
  try {
    const post = await postModel.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({
        data: null,
        error: {
          message: 'Post not found',
          details: { id: 'Post with this ID does not exist' }
        }
      });
    }
    
    res.json({
      data: post,
      error: null
    });
  } catch (err) {
    next(err);
  }
}

// Create new post
async function createPost(req, res, next) {
  try {
    const validation = validatePostCreate(req.body);
    
    if (validation.error) {
      return res.status(400).json({
        data: null,
        error: {
          message: 'Validation failed',
          details: validation.error
        }
      });
    }
    
    const post = await postModel.create(validation.value);
    
    res.status(201).json({
      data: post,
      error: null
    });
  } catch (err) {
    next(err);
  }
}

// Update existing post
async function updatePost(req, res, next) {
  try {
    const validation = validatePostUpdate(req.body);
    
    if (validation.error) {
      return res.status(400).json({
        data: null,
        error: {
          message: 'Validation failed',
          details: validation.error
        }
      });
    }
    
    const post = await postModel.update(req.params.id, validation.value);
    
    if (!post) {
      return res.status(404).json({
        data: null,
        error: {
          message: 'Post not found',
          details: { id: 'Post with this ID does not exist' }
        }
      });
    }
    
    res.json({
      data: post,
      error: null
    });
  } catch (err) {
    next(err);
  }
}

// Delete post
async function deletePost(req, res, next) {
  try {
    const deleted = await postModel.remove(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({
        data: null,
        error: {
          message: 'Post not found',
          details: { id: 'Post with this ID does not exist' }
        }
      });
    }
    
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

// Search posts with advanced filters
async function searchPosts(req, res, next) {
  try {
    const { author, tags, dateFrom, dateTo } = req.query;
    
    const filters = {};
    if (author) filters.author = author;
    if (tags) filters.tags = tags.split(',').map(tag => tag.trim());
    if (dateFrom) filters.dateFrom = dateFrom;
    if (dateTo) filters.dateTo = dateTo;
    
    const posts = await postModel.query(filters);
    
    res.json({
      data: posts,
      error: null
    });
  } catch (err) {
    next(err);
  }
}

// Get blog statistics
async function getStats(req, res, next) {
  try {
    const stats = await postModel.getStats();
    
    res.json({
      data: stats,
      error: null
    });
  } catch (err) {
    next(err);
  }
}

// Get recent posts
async function getRecentPosts(req, res, next) {
  try {
    const { limit = 5 } = req.query;
    const posts = await postModel.getRecentPosts(parseInt(limit));
    
    res.json({
      data: posts,
      error: null
    });
  } catch (err) {
    next(err);
  }
}

// Get posts by tag
async function getPostsByTag(req, res, next) {
  try {
    const { tag } = req.params;
    const { limit = 10 } = req.query;
    const posts = await postModel.getPostsByTag(tag, parseInt(limit));
    
    res.json({
      data: posts,
      error: null
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  searchPosts,
  getStats,
  getRecentPosts,
  getPostsByTag
};
