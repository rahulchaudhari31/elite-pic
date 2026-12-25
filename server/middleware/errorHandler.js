export function notFoundHandler(req, res) {
  res.status(404).json({
    message: `API route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const status = error.status || error.statusCode || 500;
  const isServerError = status >= 500;

  if (isServerError) {
    console.error('[api] Unhandled error:', error);
  }

  res.status(status).json({
    message:
      isServerError && process.env.NODE_ENV === 'production'
        ? 'Something went wrong. Please try again.'
        : error.message || 'Something went wrong. Please try again.',
    ...(process.env.NODE_ENV !== 'production' && isServerError
      ? { stack: error.stack }
      : {}),
  });
}

export default errorHandler;
