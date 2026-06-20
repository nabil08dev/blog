const config = require('../config');

// Validate post creation data
function validatePostCreate(body) {
  const errors = {};
  
  // Title validation
  if (!body.title || typeof body.title !== 'string') {
    errors.title = 'Title is required and must be a string';
  } else if (body.title.length < config.validation.title.minLength) {
    errors.title = `Title must be at least ${config.validation.title.minLength} characters`;
  } else if (body.title.length > config.validation.title.maxLength) {
    errors.title = `Title must be at most ${config.validation.title.maxLength} characters`;
  }
  
  // Content validation
  if (!body.content || typeof body.content !== 'string') {
    errors.content = 'Content is required and must be a string';
  } else if (body.content.length < config.validation.content.minLength) {
    errors.content = `Content must be at least ${config.validation.content.minLength} characters`;
  } else if (body.content.length > config.validation.content.maxLength) {
    errors.content = `Content must be at most ${config.validation.content.maxLength} characters`;
  }
  
  // Author validation
  if (!body.author || typeof body.author !== 'string') {
    errors.author = 'Author is required and must be a string';
  } else if (body.author.length < config.validation.author.minLength) {
    errors.author = `Author must be at least ${config.validation.author.minLength} characters`;
  } else if (body.author.length > config.validation.author.maxLength) {
    errors.author = `Author must be at most ${config.validation.author.maxLength} characters`;
  }
  
  // Tags validation (optional)
  if (body.tags !== undefined) {
    if (!Array.isArray(body.tags)) {
      errors.tags = 'Tags must be an array';
    } else if (body.tags.length > config.validation.tags.maxItems) {
      errors.tags = `Tags cannot exceed ${config.validation.tags.maxItems} items`;
    } else {
      for (let i = 0; i < body.tags.length; i++) {
        if (typeof body.tags[i] !== 'string' || body.tags[i].trim().length === 0) {
          errors.tags = 'All tags must be non-empty strings';
          break;
        }
      }
    }
  }
  
  if (Object.keys(errors).length > 0) {
    return { value: null, error: errors };
  }
  
  return { value: body, error: null };
}

// Validate post update data
function validatePostUpdate(body) {
  const errors = {};
  
  // Title validation (optional in updates)
  if (body.title !== undefined) {
    if (typeof body.title !== 'string') {
      errors.title = 'Title must be a string';
    } else if (body.title.length < config.validation.title.minLength) {
      errors.title = `Title must be at least ${config.validation.title.minLength} characters`;
    } else if (body.title.length > config.validation.title.maxLength) {
      errors.title = `Title must be at most ${config.validation.title.maxLength} characters`;
    }
  }
  
  // Content validation (optional in updates)
  if (body.content !== undefined) {
    if (typeof body.content !== 'string') {
      errors.content = 'Content must be a string';
    } else if (body.content.length < config.validation.content.minLength) {
      errors.content = `Content must be at least ${config.validation.content.minLength} characters`;
    } else if (body.content.length > config.validation.content.maxLength) {
      errors.content = `Content must be at most ${config.validation.content.maxLength} characters`;
    }
  }
  
  // Author validation (optional in updates)
  if (body.author !== undefined) {
    if (typeof body.author !== 'string') {
      errors.author = 'Author must be a string';
    } else if (body.author.length < config.validation.author.minLength) {
      errors.author = `Author must be at least ${config.validation.author.minLength} characters`;
    } else if (body.author.length > config.validation.author.maxLength) {
      errors.author = `Author must be at most ${config.validation.author.maxLength} characters`;
    }
  }
  
  // Tags validation (optional in updates)
  if (body.tags !== undefined) {
    if (!Array.isArray(body.tags)) {
      errors.tags = 'Tags must be an array';
    } else if (body.tags.length > config.validation.tags.maxItems) {
      errors.tags = `Tags cannot exceed ${config.validation.tags.maxItems} items`;
    } else {
      for (let i = 0; i < body.tags.length; i++) {
        if (typeof body.tags[i] !== 'string' || body.tags[i].trim().length === 0) {
          errors.tags = 'All tags must be non-empty strings';
          break;
        }
      }
    }
  }
  
  if (Object.keys(errors).length > 0) {
    return { value: null, error: errors };
  }
  
  return { value: body, error: null };
}

module.exports = {
  validatePostCreate,
  validatePostUpdate
};

