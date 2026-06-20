const Post = require('./post-mongo');
const config = require('../config');
const database = require('../utils/database');

class PostModel {
  constructor() {
    this.Post = Post;
  }

  async findAll(page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc', searchTerm = '') {
    try {
      const query = {};
      
      if (searchTerm) {
        query.$or = [
          { title: { $regex: searchTerm, $options: 'i' } },
          { content: { $regex: searchTerm, $options: 'i' } },
          { author: { $regex: searchTerm, $options: 'i' } },
          { tags: { $in: [new RegExp(searchTerm, 'i')] } }
        ];
      }

      const sortOptions = {};
      sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

      const total = await this.Post.countDocuments(query);
      const items = await this.Post.find(query)
        .sort(sortOptions)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean();

      return {
        items,
        page: parseInt(page),
        limit: parseInt(limit),
        total
      };
    } catch (error) {
      console.error('Error in findAll:', error);
      throw error;
    }
  }

  async findById(id) {
    try {
      return await this.Post.findById(id).lean();
    } catch (error) {
      console.error('Error in findById:', error);
      throw error;
    }
  }

  async create(postData) {
    try {
      const post = new this.Post(postData);
      return await post.save();
    } catch (error) {
      console.error('Error in create:', error);
      throw error;
    }
  }

  async update(id, updateData) {
    try {
      return await this.Post.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      );
    } catch (error) {
      console.error('Error in update:', error);
      throw error;
    }
  }

  async remove(id) {
    try {
      return await this.Post.findByIdAndDelete(id);
    } catch (error) {
      console.error('Error in remove:', error);
      throw error;
    }
  }

  async query(query = {}, limit = 10) {
    try {
      return await this.Post.find(query)
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();
    } catch (error) {
      console.error('Error in query:', error);
      throw error;
    }
  }

  async getRecentPosts(limit = 5) {
    try {
      const posts = await this.Post.find()
        .sort({ createdAt: -1 })
        .limit(limit)
        .select('title excerpt author tags createdAt readingTime')
        .lean();

      return posts.map(post => ({
        _id: post._id,
        title: post.title,
        excerpt: post.excerpt || (post.content && post.content.length > 150 ? post.content.substring(0, 150) + '...' : post.content),
        author: post.author,
        tags: post.tags || [],
        createdAt: post.createdAt,
        readingTime: post.readingTime || Math.ceil((post.content || '').split(/\s+/).length / 200)
      }));
    } catch (error) {
      console.error('Error in getRecentPosts:', error);
      throw error;
    }
  }

  async getPostsByTag(tag, limit = 10) {
    try {
      const tagRegex = new RegExp(tag, 'i');
      const posts = await this.Post.find({ tags: { $regex: tagRegex } })
        .sort({ createdAt: -1 })
        .limit(limit)
        .select('title excerpt author tags createdAt readingTime')
        .lean();

      return posts.map(post => ({
        _id: post._id,
        title: post.title,
        excerpt: post.excerpt || (post.content && post.content.length > 150 ? post.content.substring(0, 150) + '...' : post.content),
        author: post.author,
        tags: post.tags || [],
        createdAt: post.createdAt,
        readingTime: post.readingTime || Math.ceil((post.content || '').split(/\s+/).length / 200)
      }));
    } catch (error) {
      console.error('Error in getPostsByTag:', error);
      throw error;
    }
  }

  async getStats() {
    try {
      const totalPosts = await this.Post.countDocuments();
      const totalAuthors = await this.Post.distinct('author').count();
      const totalTags = await this.Post.aggregate([
        { $unwind: '$tags' },
        { $group: { _id: '$tags' } },
        { $count: 'total' }
      ]);

      const recentPosts = await this.Post.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title createdAt')
        .lean();

      const popularTags = await this.Post.aggregate([
        { $unwind: '$tags' },
        { $group: { _id: '$tags', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 }
      ]);

      return {
        totalPosts,
        totalAuthors,
        totalTags: totalTags[0]?.total || 0,
        recentPosts,
        popularTags
      };
    } catch (error) {
      console.error('Error in getStats:', error);
      throw error;
    }
  }
}

module.exports = new PostModel();
