// ============================================
// Error Handler
//
// Responsible for turning thrown errors (validation, Multer, Gmail
// API, SQLite) into a consistent JSON shape so the frontend can
// always read `error.message`.
//
// Future improvements:
// - Structured error codes instead of free-text messages
// - Request-id correlation for log tracing
// ============================================

// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  console.error('[error]', err.message);

  const status = err.status || 500;
  res.status(status).json({
    error: {
      message: err.message || 'Unexpected server error',
    },
  });
}

module.exports = errorHandler;
