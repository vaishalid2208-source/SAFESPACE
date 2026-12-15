import React from 'react';
import { Sparkles, Heart, Sun, ShieldCheck, TrendingUp, Info } from 'lucide-react';

/**
 * MoodInsights Component
 * Non-clinical, supportive wellbeing reflections.
 * Strictly avoids diagnosing the user or making therapeutic claims.
 */
export const MoodInsights = () => {
  return (
    <div className="space-y-4 text-left">
      <div>
        <h3 className="text-base font-bold text-ink-primary tracking-tight flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-teal-700" />
          Gentle Wellbeing Insights
        </h3>
        <p className="text-xs text-ink-muted mt-0.5">
          Mindful patterns observed from your personal check-ins
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Primary Insight Highlight (Directly matching design mockup) */}
        <div className="p-5 rounded-calm-xl bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-200 shadow-calm space-y-2.5">
          <div className="flex items-center gap-2 text-teal-900 font-bold text-xs uppercase tracking-wider">
            <TrendingUp className="w-4 h-4 text-teal-700" />
            <span>Weekly Reflection</span>
          </div>

          <p className="text-sm font-bold text-teal-950 leading-relaxed">
            You seem to be feeling better this week! Keep going, you're doing great! 💚
          </p>

          <p className="text-xs text-teal-800/90 leading-relaxed">
            Your entries show steadier energy toward the weekend. Acknowledging small moments of relief helps anchor peaceful routines.
          </p>
        </div>

        {/* Secondary Insight: Rest & Sleep Connection */}
        <div className="p-5 rounded-calm-xl bg-white border border-canvas-border shadow-calm space-y-2.5">
          <div className="flex items-center gap-2 text-ink-secondary font-bold text-xs uppercase tracking-wider">
            <Sun className="w-4 h-4 text-amber-600" />
            <span>Noticed Rhythm</span>
          </div>

          <p className="text-sm font-bold text-ink-primary leading-relaxed">
            Restful sleep was associated with your "Good" and "Great" days.
          </p>

          <p className="text-xs text-ink-muted leading-relaxed">
            Prioritizing screen-free breaks before bed and consistent sleep hours often coincides with calmer mornings during exam weeks.
          </p>
        </div>

      </div>

      {/* Non-Diagnostic Disclaimer */}
      <div className="p-4 rounded-calm bg-canvas-muted text-ink-muted text-xs leading-relaxed space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-ink-secondary">
          <Info className="w-3.5 h-3.5 text-teal-700" />
          <span>Non-Medical Reflection Notice</span>
        </div>
        <p>
          Mood tracking insights are gentle self-reflection reflections, not psychiatric diagnoses or clinical treatment. Emotional fluctuations are normal parts of university life.
        </p>
      </div>

    </div>
  );
};
