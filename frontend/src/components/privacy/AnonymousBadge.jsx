import React from 'react';
import { ShieldCheck, EyeOff } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Anonymous Indicator & PII Guard Notice
 * Reinforces psychological safety, assuring students their real identities are never visible.
 */
export const AnonymousBadge = ({ className, label = 'Anonymous Student' }) => {
  return (
    <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-calm-pill bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-semibold select-none', className)}>
      <EyeOff className="w-3.5 h-3.5 text-teal-600" />
      <span>{label}</span>
    </div>
  );
};

export const PIIGuardNotice = ({ className }) => {
  return (
    <div className={cn('p-3.5 rounded-calm bg-teal-50/70 border border-teal-100 flex items-start gap-3 text-left', className)}>
      <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
      <div className="text-xs space-y-0.5">
        <p className="font-bold text-teal-900">Your Privacy is 100% Protected</p>
        <p className="text-teal-800/90 leading-relaxed">
          Your real name, college roll number, email, and profile details are strictly shielded. In the community feed, you appear only as <span className="font-semibold underline">Anonymous Student</span>.
        </p>
      </div>
    </div>
  );
};
