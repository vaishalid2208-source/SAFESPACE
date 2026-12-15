import React, { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';
import { LoginForm } from './components/LoginForm';
import { SignUpForm } from './components/SignUpForm';
import { ForgotPasswordModal } from './components/ForgotPasswordModal';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Authentication Screen
 * Clean, centered card matching the mobile/desktop design system.
 * The heavy side green block is removed to keep the interface minimalist, calm, and distraction-free.
 */
export const AuthScreen = ({
  initialMode = 'login',
  onLoginSuccess = () => {},
}) => {
  const [authMode, setAuthMode] = useState(initialMode); // 'login' | 'signup'
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  useEffect(() => {
    setAuthMode(initialMode);
  }, [initialMode]);

  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900">
      
      {/* Main Centered Content Container (No top-left branding or top-right sanctuary header) */}
      <main className="flex-1 w-full max-w-md mx-auto px-4 sm:px-6 py-8 sm:py-12 flex items-center justify-center">
        <div className="w-full bg-canvas-surface rounded-calm-xl border border-canvas-border shadow-calm-float p-6 sm:p-8 text-center space-y-6">
          
          {/* Header: Centered Logo + SafeSpace Title + Tagline */}
          <div className="space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-teal-600 flex items-center justify-center text-white mx-auto shadow-calm-sm">
              <Shield className="w-6 h-6 text-teal-50" />
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight font-sans">
              SafeSpace
            </h1>
            
            <p className="text-xs sm:text-sm font-medium text-teal-800">
              A safe place for your thoughts
            </p>
          </div>

          {/* Segmented Sign In / Create Account Toggle */}
          <div className="p-1 rounded-calm-pill bg-canvas-muted border border-canvas-border/80 flex items-center max-w-xs mx-auto">
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={cn(
                'flex-1 py-1.5 text-xs font-bold rounded-calm-pill transition-all duration-150 cursor-pointer',
                authMode === 'login'
                  ? 'bg-white text-teal-800 shadow-calm-xs'
                  : 'text-ink-muted hover:text-ink-primary'
              )}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className={cn(
                'flex-1 py-1.5 text-xs font-bold rounded-calm-pill transition-all duration-150 cursor-pointer',
                authMode === 'signup'
                  ? 'bg-white text-teal-800 shadow-calm-xs'
                  : 'text-ink-muted hover:text-ink-primary'
              )}
            >
              Create Account
            </button>
          </div>

          {/* Active Form (Centered, Clean, No green block) */}
          <div className="pt-1">
            {authMode === 'login' ? (
              <LoginForm
                onForgotPassword={() => setIsForgotOpen(true)}
                onSwitchToSignUp={() => setAuthMode('signup')}
                onLoginSuccess={onLoginSuccess}
              />
            ) : (
              <SignUpForm
                onSwitchToLogin={() => setAuthMode('login')}
              />
            )}
          </div>

        </div>
      </main>

      {/* Footer Notice */}
      <footer className="w-full max-w-5xl mx-auto px-4 py-4 text-center text-[11px] text-ink-muted">
        <p>
          SafeSpace Student Sanctuary • End-to-end anonymity protected • No data shared with faculty or administration
        </p>
      </footer>

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
      />

    </div>
  );
};
