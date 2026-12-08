/**
 * Wraps an async Express handler so rejected promises pass to next(err).
 */
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
