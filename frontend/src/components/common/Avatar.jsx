import React from 'react';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Anonymous Avatar Component
 * 
 * CORE PRIVACY GUARANTEE:
 * Displays strictly anonymous, abstract geometric / nature tokens.
 * NEVER renders external uploaded profile photos or identity-revealing imagery.
 */
export const Avatar = ({
  variant = 'teal',
  seed = 1,
  size = 'md',
  className,
  ...props
}) => {
  // Preset calm pastel background palettes
  const colorSchemes = [
    { bg: 'bg-teal-100 text-teal-800 border-teal-200', shape: 'lotus' },
    { bg: 'bg-sage-100 text-sage-800 border-sage-200', shape: 'leaf' },
    { bg: 'bg-lavender-100 text-lavender-800 border-lavender-200', shape: 'moon' },
    { bg: 'bg-peach-100 text-peach-800 border-peach-200', shape: 'sun' },
    { bg: 'bg-sky-100 text-sky-800 border-sky-200', shape: 'cloud' },
  ];

  // Derive stable scheme based on number seed or variant
  const schemeIndex = typeof seed === 'number' ? Math.abs(seed) % colorSchemes.length : 0;
  const currentScheme = colorSchemes[schemeIndex];

  const sizes = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };

  // Safe abstract SVG icons representing peace, community, nature & anonymity
  const renderIcon = () => {
    switch (currentScheme.shape) {
      case 'leaf':
        return (
          <svg className="w-1/2 h-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9c0-4.97-4.03-9-9-9-4.97 0-9 4.03-9 9 0 4.97 4.03 9 9 9Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18" />
          </svg>
        );
      case 'moon':
        return (
          <svg className="w-1/2 h-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        );
      case 'sun':
        return (
          <svg className="w-1/2 h-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="5" strokeWidth="2" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
          </svg>
        );
      case 'cloud':
        return (
          <svg className="w-1/2 h-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
          </svg>
        );
      case 'lotus':
      default:
        return (
          <svg className="w-1/2 h-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        );
    }
  };

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center rounded-calm-pill border shadow-calm-xs select-none shrink-0',
        currentScheme.bg,
        sizes[size] || sizes.md,
        className
      )}
      title="Anonymous Student"
      aria-label="Anonymous Student Avatar"
      {...props}
    >
      {renderIcon()}
    </div>
  );
};
