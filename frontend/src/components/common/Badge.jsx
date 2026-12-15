import React from 'react';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Badge Component
 * Soft, pill-shaped markers for categories, moods, and anonymous status indicators.
 */
export const Badge = ({
  children,
  variant = 'teal',
  size = 'md',
  icon,
  className,
  ...props
}) => {
  const variants = {
    teal: 'bg-teal-50 text-teal-800 border-teal-200/80',
    sage: 'bg-sage-50 text-sage-800 border-sage-200/80',
    lavender: 'bg-lavender-50 text-lavender-800 border-lavender-200/80',
    peach: 'bg-peach-50 text-peach-700 border-peach-200/80',
    neutral: 'bg-canvas-muted text-ink-secondary border-canvas-border',
    // Strictly formatted for Community Anonymity
    anonymous: 'bg-teal-100/60 text-teal-900 border-teal-300 font-semibold tracking-wide',
  };

  const sizes = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1',
    md: 'text-xs px-3 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-calm-pill border transition-colors select-none',
        variants[variant] || variants.teal,
        sizes[size] || sizes.md,
        className
      )}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
