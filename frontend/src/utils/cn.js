import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges Tailwind classes cleanly without conflicts
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
