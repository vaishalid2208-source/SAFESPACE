import React from 'react';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Textarea Component
 * Calming multiline text input for reflections, journal notes, and anonymous concerns.
 */
export const Textarea = React.forwardRef(({
  label,
  helperText,
  error,
  className,
  id,
  rows = 4,
  disabled = false,
  maxLength,
  showCharCount = false,
  value,
  ...props
}, ref) => {
  const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <div className="w-full space-y-1.5 text-left">
      <div className="flex justify-between items-center">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
          >
            {label}
          </label>
        )}
        {showCharCount && maxLength && (
          <span className="text-xs text-ink-muted">
            {currentLength} / {maxLength}
          </span>
        )}
      </div>

      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        maxLength={maxLength}
        disabled={disabled}
        value={value}
        className={cn(
          'w-full bg-white rounded-calm border text-sm text-ink-primary placeholder-ink-light transition-all duration-150',
          'p-3.5 safe-focus-ring resize-y leading-relaxed',
          error
            ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
            : 'border-canvas-border hover:border-teal-300 focus:border-teal-600',
          disabled && 'bg-canvas-muted text-ink-light cursor-not-allowed border-transparent',
          className
        )}
        {...props}
      />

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

Textarea.displayName = 'Textarea';
