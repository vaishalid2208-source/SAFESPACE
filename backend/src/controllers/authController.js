import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { getDatabaseStatus } from '../config/db.js';
import { User } from '../models/User.js';
import { getAuthCookieOptions } from '../middleware/authMiddleware.js';
import { AppError } from '../middleware/errorHandler.js';

function isGoogleOAuthConfigured() {
  return Boolean(
    env.googleClientId &&
      env.googleClientSecret &&
      env.googleCallbackUrl &&
      env.jwtSecret
  );
}

function redirectLoginError(res, code) {
  return res.redirect(`${env.clientOrigin}/login?oauth_error=${encodeURIComponent(code)}`);
}

export function getGoogleOAuthStatus(_req, res) {
  res.status(200).json({
    ok: true,
    configured: isGoogleOAuthConfigured(),
    callbackUrl: env.googleCallbackUrl,
  });
}

/**
 * Initiates real Google OAuth 2.0 Authorization Code flow with account chooser.
 */
export function startGoogleOAuth(_req, res) {
  if (!isGoogleOAuthConfigured()) {
    return redirectLoginError(res, 'google_not_configured');
  }

  const state = crypto.randomBytes(24).toString('hex');
  res.cookie(env.oauthStateCookieName, state, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProduction,
    maxAge: 10 * 60 * 1000,
    path: '/',
  });

  const params = new URLSearchParams({
    client_id: env.googleClientId,
    redirect_uri: env.googleCallbackUrl,
    response_type: 'code',
    scope: 'openid email profile',
    prompt: 'select_account',
    state,
  });

  return res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
}

/**
 * Handles Google OAuth callback, exchanges code for tokens server-side,
 * verifies Google profile, persists/loads MongoDB user, and sets HTTP-only JWT cookie.
 */
export async function handleGoogleOAuthCallback(req, res) {
  const { code, state, error } = req.query;
  const savedState = req.cookies?.[env.oauthStateCookieName];

  res.clearCookie(env.oauthStateCookieName, { path: '/' });

  if (error) {
    return redirectLoginError(res, 'google_cancelled');
  }

  if (!isGoogleOAuthConfigured()) {
    return redirectLoginError(res, 'google_not_configured');
  }

  if (!code || !state || !savedState || state !== savedState) {
    return redirectLoginError(res, 'invalid_state');
  }

  if (!getDatabaseStatus().connected) {
    return redirectLoginError(res, 'database_unavailable');
  }

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: String(code),
        client_id: env.googleClientId,
        client_secret: env.googleClientSecret,
        redirect_uri: env.googleCallbackUrl,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenRes.ok) {
      return redirectLoginError(res, 'token_exchange_failed');
    }

    const tokenData = await tokenRes.json();
    if (!tokenData?.access_token) {
      return redirectLoginError(res, 'token_exchange_failed');
    }

    const userInfoRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    if (!userInfoRes.ok) {
      return redirectLoginError(res, 'userinfo_failed');
    }

    const profile = await userInfoRes.json();
    if (!profile?.sub || !profile?.email || !profile?.email_verified) {
      return redirectLoginError(res, 'email_not_verified');
    }

    const normalizedEmail = String(profile.email).trim().toLowerCase();
    let user = await User.findOne({
      $or: [{ googleId: String(profile.sub) }, { collegeEmail: normalizedEmail }],
    });

    if (!user) {
      user = await User.create({
        collegeEmail: normalizedEmail,
        authProvider: 'google',
        googleId: String(profile.sub),
        avatarSeed: Math.floor(Math.random() * 5),
      });
    } else if (!user.googleId) {
      user.googleId = String(profile.sub);
      await user.save();
    }

    const sessionToken = jwt.sign(
      {
        sub: String(user._id),
        email: user.collegeEmail,
        provider: 'google',
      },
      env.jwtSecret,
      { expiresIn: env.jwtExpiresIn }
    );

    res.cookie(env.authCookieName, sessionToken, getAuthCookieOptions());
    return res.redirect(`${env.clientOrigin}/login?oauth=google_success`);
  } catch (err) {
    console.error('[SafeSpace OAuth Error]', err.message);
    return redirectLoginError(res, 'oauth_unexpected_error');
  }
}

export async function getCurrentSessionUser(req, res, next) {
  try {
    if (!getDatabaseStatus().connected) {
      return next(new AppError('Database is not connected.', 503));
    }
    const user = await User.findById(req.userId);
    if (!user) {
      return next(new AppError('Authenticated user not found.', 401));
    }
    return res.status(200).json({
      ok: true,
      user: {
        id: String(user._id),
        email: user.collegeEmail,
        authProvider: user.authProvider,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export function logoutSession(_req, res) {
  res.clearCookie(env.authCookieName, { path: '/' });
  res.status(200).json({ ok: true });
}
