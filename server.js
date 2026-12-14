// server.js - entry point of the application
require('dotenv').config();           // load variables from the .env file
const express = require('express');
const mongoose = require('mongoose');

const taskRoutes = require('./routes/tasks');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Middleware ----------
app.use(express.json()); // parses incoming JSON request bodies

// ---------- Routes ----------
app.get('/', (req, res) => {
  res.status(200).json({ message: 'To-Do API is running. Use /api/tasks' });
});

app.use('/api/tasks', taskRoutes);

// Route used ONLY to demonstrate the global 500 error handler in the video
app.get('/api/error-test', (req, res, next) => {
  next(new Error('Simulated crash for testing'));
});

// Unknown route -> 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ---------- Global error handler (must be LAST) ----------
app.use(errorHandler);

// ---------- Connect to database, then start server ----------
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  });
