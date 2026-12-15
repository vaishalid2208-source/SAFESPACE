import { Router } from 'express';
import {
  getGoogleOAuthStatus,
  startGoogleOAuth,
  handleGoogleOAuthCallback,
  getCurrentSessionUser,
  logoutSession,
} from '../controllers/authController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/google/status', getGoogleOAuthStatus);
router.get('/google', startGoogleOAuth);
router.get('/google/callback', handleGoogleOAuthCallback);
router.get('/me', requireAuth, getCurrentSessionUser);
router.post('/logout', logoutSession);

export default router;
