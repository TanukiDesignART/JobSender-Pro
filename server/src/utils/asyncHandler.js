// ============================================
// Async Handler
//
// Responsible for forwarding rejected promises from async route
// handlers into Express's error-handling middleware, so every route
// can `throw` instead of manually calling `next(err)`.
// ============================================

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;
