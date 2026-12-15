import React from 'react';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Input Component
 * Calming input field with accessible focus ring and icon adornments.
 */
export const Input = React.forwardRef(({
  label,
  helperText,
  error,
  leftIcon,
  rightIcon,
  className,
  id,
  type = 'text',
  disabled = false,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3.5 pointer-events-none text-ink-light flex items-center justify-center">
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          disabled={disabled}
          className={cn(
            'w-full bg-white rounded-calm border text-sm text-ink-primary placeholder-ink-light transition-all duration-150',
            'py-2.5 px-3.5 safe-focus-ring',
            leftIcon ? 'pl-10' : 'pl-3.5',
            rightIcon ? 'pr-10' : 'pr-3.5',
            error
              ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
              : 'border-canvas-border hover:border-teal-300 focus:border-teal-600',
            disabled && 'bg-canvas-muted text-ink-light cursor-not-allowed border-transparent',
            className
          )}
          {...props}
        />

        {rightIcon && (
          <div className="absolute right-3.5 text-ink-light flex items-center justify-center">
            {rightIcon}
          </div>
        )}
      </div>

      {error ? (
        <p className="text-xs text-rose-600 flex items-center gap-1 font-medium">
          <svg className="w-3.5 h-3.5 inline shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-ink-muted leading-relaxed">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

Input.displayName = 'Input';
