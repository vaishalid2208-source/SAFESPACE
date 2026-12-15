export class AppError extends Error {
  constructor(message, statusCode = 500, details = undefined) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
  }
}

export function notFoundHandler(req, _res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

/**
 * Centralized Express error middleware.
 * Never logs request bodies or private user content (passwords, notes, journal entries).
 */
export function errorHandler(err, req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'An unexpected server error occurred.';
  let details = err.details;

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Request data failed validation.';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid identifier format.';
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'A record with those details already exists.';
  }

  if (statusCode >= 500) {
    console.error(`[SafeSpace API Error] ${req.method} ${req.originalUrl} -> ${statusCode}: ${err.name || 'Error'}`);
  }

  const payload = {
    ok: false,
    error: statusCode >= 500 && process.env.NODE_ENV === 'production'
      ? 'Internal server error.'
      : message,
  };

  if (details && statusCode < 500) {
    payload.details = details;
  }

  res.status(statusCode).json(payload);
}
