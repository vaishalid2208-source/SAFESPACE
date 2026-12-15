import React from 'react';
import { Lock, EyeOff, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '../../../components/common/Card';

/**
 * Dashboard Privacy Reminder
 * Clean, gentle notice reminding students that their identity is completely disconnected from their posts.
 */
export const DashboardPrivacyNotice = () => {
  return (
    <Card variant="subtle" className="border border-canvas-border bg-white text-left">
      <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-calm bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
            <Lock className="w-4 h-4 text-teal-700" />
          </div>
          <div className="space-y-0.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-ink-primary">SafeSpace Sanctuary Guarantee</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                <EyeOff className="w-2.5 h-2.5" /> 100% Peer Anonymous
              </span>
            </div>
            <p className="text-ink-muted leading-relaxed">
              Your name, student roll number, and personal records are permanently isolated from your community posts and interactions. You appear only as <strong>Anonymous Student</strong>.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-ink-muted self-end sm:self-auto shrink-0 font-medium">
          <ShieldCheck className="w-4 h-4 text-sage-600" />
          <span>Zero-Trace Protected</span>
        </div>

      </CardContent>
    </Card>
  );
};
