import React from 'react';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Card Component
 * Minimalist, white, rounded surfaces with gentle elevation.
 */
export const Card = React.forwardRef(({
  children,
  variant = 'default',
  hoverable = false,
  className,
  padding = 'default',
  ...props
}, ref) => {
  const variants = {
    // Default: Pure white card with soft teal-tinted shadow & border
    default: 'bg-canvas-surface border border-canvas-border shadow-calm',
    // Subtle: Very soft border, faint shadow
    subtle: 'bg-canvas-surface border border-canvas-border/60 shadow-calm-xs',
    // Pastel Teal: For featured check-ins, guidelines, or daily quotes
    pastelTeal: 'bg-teal-50/50 border border-teal-100 shadow-calm-xs',
    // Pastel Sage: For wellness streaks & calm status
    pastelSage: 'bg-sage-50/50 border border-sage-100 shadow-calm-xs',
    // Pastel Lavender: For mindfulness & sleep
    pastelLavender: 'bg-lavender-50/50 border border-lavender-100 shadow-calm-xs',
    // Flat / Inset: Inside another card
    flat: 'bg-canvas-muted border border-transparent',
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'rounded-calm transition-all duration-200 ease-calm text-ink-primary overflow-hidden',
        variants[variant] || variants.default,
        paddings[padding],
        hoverable && 'hover:shadow-calm-hover hover:-translate-y-0.5 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export const CardHeader = ({ className, children, ...props }) => (
  <div className={cn('flex flex-col space-y-1.5 pb-4', className)} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ className, children, ...props }) => (
  <h3 className={cn('text-lg font-bold tracking-tight text-ink-primary', className)} {...props}>
    {children}
  </h3>
);

export const CardDescription = ({ className, children, ...props }) => (
  <p className={cn('text-sm text-ink-muted leading-relaxed', className)} {...props}>
    {children}
  </p>
);

export const CardContent = ({ className, children, ...props }) => (
  <div className={cn('pt-0', className)} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ className, children, ...props }) => (
  <div className={cn('flex items-center pt-4 border-t border-canvas-border/60', className)} {...props}>
    {children}
  </div>
);
