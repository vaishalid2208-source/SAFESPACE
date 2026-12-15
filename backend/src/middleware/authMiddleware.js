import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from './errorHandler.js';

export function getAuthCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProduction,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  };
}

/**
 * Verifies the HTTP-only JWT session cookie and attaches req.userId.
 * Never trusts a userId supplied in req.body or req.query.
 */
export function requireAuth(req, _res, next) {
  const token = req.cookies?.[env.authCookieName];
  if (!token) {
    return next(new AppError('Authentication required.', 401));
  }

  if (!env.jwtSecret) {
    return next(new AppError('Server session configuration is incomplete.', 503));
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret);
    if (!payload?.sub) {
      return next(new AppError('Invalid session token.', 401));
    }
    req.userId = String(payload.sub);
    return next();
  } catch {
    return next(new AppError('Session expired or invalid. Please sign in again.', 401));
  }
}
