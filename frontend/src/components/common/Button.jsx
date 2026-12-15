import React from 'react';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Button Component
 * Calm, accessible, rounded interactive button with multiple semantic variants.
 */
export const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  rounded = 'default',
  leftIcon,
  rightIcon,
  isLoading = false,
  disabled = false,
  className,
  type = 'button',
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 safe-focus-ring disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

  const variants = {
    // Primary: Deep Calm Teal - high contrast & trusted
    primary: 'bg-teal-700 hover:bg-teal-800 text-white shadow-calm-sm hover:shadow-calm border border-teal-700/80',
    // Secondary: Soft Mint Tint - friendly, non-threatening
    secondary: 'bg-teal-50 hover:bg-teal-100/80 text-teal-800 border border-teal-200/80 shadow-calm-xs',
    // Outline: Clean crisp white with subtle border
    outline: 'bg-white hover:bg-canvas-muted text-ink-primary border border-canvas-border shadow-calm-xs',
    // Ghost: Subtle hover state for low-priority actions
    ghost: 'bg-transparent hover:bg-canvas-muted text-ink-secondary hover:text-ink-primary',
    // Sage: Gentle green for wellness/streaks
    sage: 'bg-sage-50 hover:bg-sage-100 text-sage-800 border border-sage-200 shadow-calm-xs',
    // Lavender: Mindful purple for Calm Room & meditation
    lavender: 'bg-lavender-50 hover:bg-lavender-100 text-lavender-700 border border-lavender-200 shadow-calm-xs',
    // Gentle Danger / Alert (for reporting concerns without aggression)
    danger: 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 shadow-calm-xs',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5',
    icon: 'p-2 text-ink-secondary',
  };

  const roundness = {
    default: 'rounded-calm',
    pill: 'rounded-calm-pill',
    square: 'rounded-calm-sm',
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      className={cn(
        baseStyles,
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        roundness[rounded] || roundness.default,
        className
      )}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : leftIcon ? (
        <span className="inline-flex shrink-0">{leftIcon}</span>
      ) : null}

      <span>{children}</span>

      {!isLoading && rightIcon && (
        <span className="inline-flex shrink-0">{rightIcon}</span>
      )}
    </button>
  );
});

Button.displayName = 'Button';
