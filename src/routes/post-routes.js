const express = require('express');
const router = express.Router();
const {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  searchPosts,
  getStats,
  getRecentPosts,
  getPostsByTag
} = require('../controllers/post-controller');

// GET /api/posts - Get all posts with pagination, sorting, and search
router.get('/', getPosts);

// GET /api/posts/stats - Get blog statistics
router.get('/stats', getStats);

// GET /api/posts/recent - Get recent posts
router.get('/recent', getRecentPosts);

// GET /api/posts/search - Advanced search with filters
router.get('/search', searchPosts);

// GET /api/posts/tag/:tag - Get posts by specific tag
router.get('/tag/:tag', getPostsByTag);

// GET /api/posts/:id - Get post by ID
router.get('/:id', getPostById);

// POST /api/posts - Create new post
router.post('/', createPost);

// PUT /api/posts/:id - Update existing post
router.put('/:id', updatePost);

// DELETE /api/posts/:id - Delete post
router.delete('/:id', deletePost);

module.exports = router;
