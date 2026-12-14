# To-Do List REST API

Express.js + MongoDB (Mongoose) REST API for managing tasks.

## Project Structure
```
todo-api/
├── server.js               # entry point
├── models/Task.js          # Task schema
├── routes/tasks.js         # CRUD endpoints
├── middleware/errorHandler.js  # global error handler
├── api.http                # sample requests
├── .env.example            # environment variable template
└── package.json
```

## Database Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Create the environment file
Copy `.env.example` to `.env`:
```bash
cp .env.example .env      # Windows: copy .env.example .env
```

### 3. Choose a database

**Option A - Local MongoDB**
1. Install MongoDB Community Server and make sure it is running.
2. Use this in `.env`:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/todo_db
   ```

**Option B - MongoDB Atlas (cloud, free tier)**
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Database Access -> add a database user (username + password).
3. Network Access -> add your IP address (or 0.0.0.0/0 for testing).
4. Connect -> Drivers -> copy the connection string and put it in `.env`:
   ```
   MONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/todo_db?retryWrites=true&w=majority
   ```

### 4. Start the server
```bash
npm start
```
Expected output:
```
Connected to MongoDB
Server running on http://localhost:3000
```

## Endpoints
| Method | URL | Description | Success |
|---|---|---|---|
| POST | /api/tasks | Create task | 201 |
| GET | /api/tasks | List tasks (`?completed=true`) | 200 |
| GET | /api/tasks/:id | Get one task | 200 |
| PUT/PATCH | /api/tasks/:id | Update task | 200 |
| DELETE | /api/tasks/:id | Delete task | 200 |

Errors: 400 (validation), 404 (not found), 500 (server error).
