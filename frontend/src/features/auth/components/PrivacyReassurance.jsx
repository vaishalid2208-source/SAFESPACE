import React from 'react';
import { ShieldCheck, EyeOff } from 'lucide-react';
import { cn } from '../../../utils/cn';

/**
 * Reassures students that logging in with their college credentials
 * will never expose their identity to peers in the community.
 */
export const PrivacyReassurance = ({ className }) => {
  return (
    <div className={cn('p-3.5 rounded-calm bg-teal-50/60 border border-teal-100 text-left transition-all', className)}>
      <div className="flex items-start gap-3">
        <div className="p-1 rounded-full bg-teal-100 text-teal-700 shrink-0 mt-0.5">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div className="space-y-1 text-xs">
          <p className="font-bold text-teal-950 flex items-center gap-1.5">
            Privacy Guarantee
            <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded-full bg-teal-200/70 text-teal-900 text-[10px] font-semibold">
              <EyeOff className="w-2.5 h-2.5" /> 100% Anonymous
            </span>
          </p>
          <p className="text-teal-900/80 leading-relaxed">
            Your College ID / Email is strictly used to verify active student enrollment. 
            It is <strong>never</strong> displayed to classmates, peers, or public feeds.
          </p>
        </div>
      </div>
    </div>
  );
};
