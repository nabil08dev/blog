const mongoose = require('mongoose');

// Post Schema
const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    minlength: [3, 'Title must be at least 3 characters'],
    maxlength: [120, 'Title cannot exceed 120 characters'],
    trim: true
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    minlength: [10, 'Content must be at least 10 characters'],
    maxlength: [10000, 'Content cannot exceed 10000 characters']
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    minlength: [2, 'Author must be at least 2 characters'],
    maxlength: [60, 'Author cannot exceed 60 characters'],
    trim: true
  },
  tags: {
    type: [String],
    validate: {
      validator: function(tags) {
        return !tags || tags.length <= 20;
      },
      message: 'Tags cannot exceed 20 items'
    },
    default: []
  }
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
postSchema.index({ title: 'text', content: 'text' }); // Text search
postSchema.index({ author: 1 }); // Author filtering
postSchema.index({ tags: 1 }); // Tags filtering
postSchema.index({ createdAt: -1 }); // Date sorting
postSchema.index({ title: 1 }); // Title sorting

// Virtual for excerpt (first 150 characters of content)
postSchema.virtual('excerpt').get(function() {
  return this.content.length > 150 
    ? this.content.substring(0, 150) + '...' 
    : this.content;
});

// Virtual for reading time (rough estimate: 200 words per minute)
postSchema.virtual('readingTime').get(function() {
  const wordCount = this.content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);
  return readingTime;
});

// Static method for search
postSchema.statics.search = function(query, options = {}) {
  const { page = 1, limit = 10, sort = 'createdAt', order = 'desc' } = options;
  
  const sortObj = {};
  sortObj[sort] = order === 'asc' ? 1 : -1;
  
  return this.find(query)
    .sort(sortObj)
    .skip((page - 1) * limit)
    .limit(limit)
    .exec();
};

// Static method for search with text
postSchema.statics.searchText = function(searchTerm, options = {}) {
  const { page = 1, limit = 10, sort = 'createdAt', order = 'desc' } = options;
  
  const sortObj = {};
  sortObj[sort] = order === 'asc' ? 1 : -1;
  
  const query = {
    $or: [
      { title: { $regex: searchTerm, $options: 'i' } },
      { content: { $regex: searchTerm, $options: 'i' } },
      { author: { $regex: searchTerm, $options: 'i' } },
      { tags: { $in: [new RegExp(searchTerm, 'i')] } }
    ]
  };
  
  return this.find(query)
    .sort(sortObj)
    .skip((page - 1) * limit)
    .limit(limit)
    .exec();
};

// Instance method for update
postSchema.methods.updatePost = function(updateData) {
  Object.assign(this, updateData);
  this.updatedAt = new Date();
  return this.save();
};

// Pre-save middleware to clean tags
postSchema.pre('save', function(next) {
  if (this.tags) {
    this.tags = this.tags
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0)
      .slice(0, 20); // Ensure max 20 tags
  }
  next();
});

const Post = mongoose.model('Post', postSchema);

module.exports = Post;

