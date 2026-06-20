# Blog App Demo Script

## 🎯 Demo Overview (6-8 minutes + 2-4 min Q&A)

### 1. Quick Context (30 seconds)
- **Team Name**: [Your Team Name]
- **Chosen Bonus(es)**: [List your chosen bonus features]
- **Project**: Clean, dependable Blog API with JSON persistence

### 2. Run the App (1 minute)
```bash
npm start
```
**Show logs**: Demonstrate the startup sequence
- File store initialization
- Server running on port 3000
- Health check endpoint available

### 3. Happy Path End-to-End (3 minutes)

#### Step 1: Health Check
```bash
curl http://localhost:3000/health
```
**Show**: Server status, uptime, timestamp

#### Step 2: List Posts
```bash
curl "http://localhost:3000/api/posts?page=1&limit=5"
```
**Show**: 
- Sample posts with pagination
- Response structure with metadata
- Logs showing request timing

#### Step 3: Create Post
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Demo Blog Post",
    "content": "This is a demonstration post created during our demo presentation.",
    "author": "Demo User",
    "tags": ["demo", "presentation"]
  }'
```
**Show**:
- 201 status code
- Created post with generated UUID
- Updated post list

#### Step 4: Update Post
```bash
curl -X PUT http://localhost:3000/api/posts/[POST_ID] \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Demo Post",
    "content": "This post has been updated during our demo."
  }'
```
**Show**:
- 200 status with updated post
- Updated timestamp
- Partial update capability

#### Step 5: Delete Post
```bash
curl -X DELETE http://localhost:3000/api/posts/[POST_ID]
```
**Show**:
- 204 status (no content)
- Post removed from list
- Logs showing successful deletion

### 4. Error Path Demo (1 minute)

#### Validation Error
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "AB",
    "content": "Short",
    "author": "A"
  }'
```
**Show**:
- 400 status code
- Consistent error format
- Field-specific validation messages

#### Not Found Error
```bash
curl http://localhost:3000/api/posts/non-existent-id
```
**Show**:
- 404 status code
- Error message and details
- Proper error handling

### 5. Bonus Demo (1-2 minutes)

**If you implemented a bonus feature, demonstrate it here:**

#### Frontend UI
- Show responsive design
- CRUD operations through UI
- Modern interface

#### MongoDB Integration
- Show database connection
- Same API contract
- Data persistence

#### Authentication
- Login/logout flow
- Protected endpoints
- JWT tokens

### 6. Code Tour (1 minute)

**Quick walkthrough of key files:**

#### MVC Structure
```
src/
├── models/post-model.js      # Data layer, JSON I/O
├── controllers/post-controller.js  # Thin orchestration
├── routes/post-routes.js     # Endpoint definitions
└── middleware/               # Logging, error handling
```

#### Key Implementation Points
- **File Store**: Atomic writes with temp files
- **Validation**: Centralized rules in config
- **Error Handling**: Consistent JSON format
- **Logging**: Request timing and status

### 7. What Went Well / Next Steps (30 seconds)

#### Successes
- Clean architecture implementation
- Comprehensive error handling
- Consistent API responses
- Good separation of concerns

#### Next Steps
- [List any planned improvements]
- [Additional bonus features]
- [Production considerations]

## 🎬 Demo Tips

1. **Prepare your terminal** with multiple tabs/windows
2. **Have the README open** for quick reference
3. **Practice the sequence** to ensure smooth flow
4. **Keep responses visible** to show data structure
5. **Highlight logs** to demonstrate monitoring
6. **Be ready for questions** about implementation details

## 🔧 Demo Commands Summary

```bash
# Start server
npm start

# Health check
curl http://localhost:3000/health

# List posts
curl "http://localhost:3000/api/posts?page=1&limit=5"

# Create post
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Demo","content":"Content","author":"User"}'

# Update post
curl -X PUT http://localhost:3000/api/posts/[ID] \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated"}'

# Delete post
curl -X DELETE http://localhost:3000/api/posts/[ID]

# Error examples
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"AB","content":"Short","author":"A"}'
```

## 📊 Success Metrics

- ✅ Server starts successfully
- ✅ All CRUD operations work
- ✅ Error handling demonstrates proper responses
- ✅ Logs show request timing
- ✅ Bonus features (if implemented) work correctly
- ✅ Code structure is clean and well-organized

