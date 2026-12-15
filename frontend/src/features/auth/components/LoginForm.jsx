import React, { useState, useEffect } from 'react';
import { Shield, Sparkles, Lock, Mail, Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import { cn } from '../../../utils/cn';

export const LoginForm = ({ onForgotPassword, onSwitchToSignUp, onLoginSuccess = () => {} }) => {
  const [credentials, setCredentials] = useState({
    identifier: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [oauthMessage, setOauthMessage] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const oauthError = params.get('oauth_error');
    if (!oauthError) return;

    const messages = {
      google_not_configured:
        'Google Sign-In is not configured yet. Add GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and JWT_SECRET in backend/.env to enable real Google OAuth.',
      google_cancelled: 'Google Sign-In was cancelled before selecting an account.',
      invalid_state: 'Google Sign-In verification failed (invalid OAuth state). Please try again.',
      database_unavailable:
        'Google account verified, but MongoDB is not connected yet. Configure MONGODB_URI in backend/.env.',
      token_exchange_failed: 'Could not complete Google token verification. Check your Google OAuth credentials.',
      userinfo_failed: 'Could not retrieve your verified Google account profile.',
      email_not_verified: 'Your Google account email must be verified to sign in.',
      oauth_unexpected_error: 'An unexpected error occurred during Google Sign-In.',
    };

    setOauthMessage(messages[oauthError] || 'Unable to complete Google Sign-In.');
    params.delete('oauth_error');
    const cleanQuery = params.toString();
    const cleanUrl = `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ''}`;
    window.history.replaceState(window.history.state, '', cleanUrl);
  }, []);

  const handleGoogleSignIn = () => {
    setOauthMessage('');
    window.location.assign('/api/auth/google');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!credentials.identifier.trim()) {
      newErrors.identifier = 'Please enter your email or college/work ID.';
    }
    if (!credentials.password) {
      newErrors.password = 'Please enter your password.';
    } else if (credentials.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setErrors({});
    
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage('Welcome to SafeSpace. Connecting to your sanctuary...');
      setTimeout(() => {
        onLoginSuccess(credentials.identifier.trim());
      }, 600);
    }, 700);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      
      {/* Success notification banner */}
      {successMessage && (
        <div className="p-3.5 rounded-calm bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* OAuth / Google Sign-In feedback banner */}
      {oauthMessage && (
        <div
          role="alert"
          className="p-3.5 rounded-calm bg-amber-50 border border-amber-200 text-amber-950 text-xs font-medium leading-relaxed text-left"
        >
          {oauthMessage}
        </div>
      )}

      {/* Email or College/Work ID */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-ink-secondary">
          Email or College/Work ID
        </label>
        <div className="relative">
          <Mail className="w-4 h-4 text-ink-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            name="identifier"
            value={credentials.identifier}
            onChange={handleChange}
            placeholder="Email or College/Work ID"
            className="w-full bg-canvas-subtle hover:bg-white rounded-calm-pill border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-ink-primary placeholder-ink-light outline-none transition-all shadow-calm-xs"
          />
        </div>
        {errors.identifier && (
          <p className="text-[11px] text-rose-600 font-medium">{errors.identifier}</p>
        )}
      </div>

      {/* Password with Eye Toggle */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-ink-secondary">
          Password
        </label>
        <div className="relative">
          <Lock className="w-4 h-4 text-ink-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={credentials.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full bg-canvas-subtle hover:bg-white rounded-calm-pill border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 pl-10 pr-10 py-2.5 text-xs sm:text-sm text-ink-primary placeholder-ink-light outline-none transition-all shadow-calm-xs"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-primary cursor-pointer transition-colors"
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-[11px] text-rose-600 font-medium">{errors.password}</p>
        )}
      </div>

      {/* Forgot Password link */}
      <div className="flex justify-end pt-0.5">
        <button
          type="button"
          onClick={onForgotPassword}
          className="text-xs font-medium text-teal-700 hover:text-teal-900 transition-colors"
        >
          Forgot password?
        </button>
      </div>

      {/* Primary Login Button */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          rounded="pill"
          isLoading={isLoading}
          className="w-full text-sm font-bold tracking-wide shadow-calm-sm"
        >
          Login
        </Button>
      </div>

      {/* 'or' Divider */}
      <div className="relative my-4 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-canvas-border" />
        </div>
        <span className="relative bg-white px-3 text-xs text-ink-muted font-medium">
          or
        </span>
      </div>

      {/* Social Logins matching design */}
      <div className="space-y-2.5">
        {/* Continue with Google */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-calm-pill bg-white hover:bg-canvas-subtle border border-canvas-border hover:border-teal-300 text-xs sm:text-sm font-semibold text-ink-primary transition-all cursor-pointer shadow-calm-xs"
        >
          {/* Google G SVG */}
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Continue with Apple */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-calm-pill bg-white hover:bg-canvas-subtle border border-canvas-border hover:border-teal-300 text-xs sm:text-sm font-semibold text-ink-primary transition-all cursor-pointer shadow-calm-xs"
        >
          {/* Apple Logo SVG */}
          <svg className="w-4 h-4 fill-current text-ink-primary" viewBox="0 0 170 170">
            <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.74 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.66-7.85-11.88-14.42-6.53-10.12-11.88-21.78-16.03-34.98-4.15-13.2-6.23-25.29-6.23-36.27 0-14.43 3.8-26.15 11.41-35.16 7.6-9.01 17.1-13.57 28.5-13.69 4.8 0 10.42 1.34 16.85 4.02 6.43 2.68 10.36 4.08 11.78 4.2 1.83-.24 5.99-1.68 12.48-4.33 6.48-2.65 11.96-3.87 16.44-3.66 12.7.75 22.84 5.48 30.43 14.19-11.09 6.74-16.52 16.07-16.31 27.98.22 9.68 3.96 17.84 11.22 24.49 7.25 6.64 15.82 10.33 25.7 11.07-2.17 6.42-4.78 12.61-7.84 18.57zm-27.79-112.5c0 7.3-2.67 14.28-8.01 20.93-6.52 7.74-14.54 12.33-24.06 13.78-.32-1.37-.48-2.81-.48-4.33 0-7.3 2.87-14.55 8.6-21.75 2.87-3.6 6.43-6.59 10.68-8.98 4.25-2.39 8.24-3.76 11.98-4.11.86 1.48 1.29 2.97 1.29 4.46z" />
          </svg>
          <span>Continue with Apple</span>
        </button>
      </div>

      {/* Switch to Sign Up */}
      <div className="text-center pt-3">
        <p className="text-xs text-ink-muted">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToSignUp}
            className="text-teal-700 hover:text-teal-900 font-bold hover:underline cursor-pointer"
          >
            Sign Up
          </button>
        </p>
      </div>

    </form>
  );
};
