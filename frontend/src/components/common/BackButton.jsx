import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Minimal Back Button
 * Consistent top-left left-arrow button across internal pages.
 */
export const BackButton = ({
  onClick = () => {},
  label = 'Go back',
  className,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        'group inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-teal-50 text-ink-secondary hover:text-teal-800 border border-canvas-border hover:border-teal-300 shadow-calm-xs hover:shadow-calm-sm transition-all duration-150 cursor-pointer shrink-0 safe-focus-ring active:scale-95',
        className
      )}
    >
      <ArrowLeft className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2] transition-transform duration-150 group-hover:-translate-x-0.5" />
    </button>
  );
};
