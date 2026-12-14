// middleware/errorHandler.js - global error-handling middleware
// Express recognises an error handler because it has FOUR parameters.
module.exports = (err, req, res, next) => {
  // Log the real error on the server only (never send the stack to the client)
  console.error('Error:', err.message);

  // Mongoose validation errors (e.g. missing title) -> 400
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Validation failed', details: messages });
  }

  // Bad value type (e.g. dueDate = "banana") -> 400
  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid value for field "${err.path}"` });
  }

  // Malformed JSON in the request body -> 400
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON in request body' });
  }

  // Everything else -> clean 500 message
  res.status(500).json({ error: 'Internal Server Error' });
};
