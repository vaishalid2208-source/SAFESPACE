import React from 'react';
import { Sparkles, Calendar } from 'lucide-react';
import { Badge } from '../../../components/common/Badge';

/**
 * Welcoming greeting section for SafeSpace Home Dashboard
 * Features the required greeting: "Hello 👋" and "It's okay to take things one step at a time."
 */
export const GreetingSection = () => {
  // Gentle time-aware context
  const getGreetingTime = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Morning';
    if (hour < 17) return 'Afternoon';
    return 'Evening';
  };

  return (
    <section className="space-y-3 text-left">
      
      {/* Subtle reassurance pill */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="teal" size="sm" icon={<Sparkles className="w-3 h-3 text-teal-600" />}>
          Campus Wellbeing Sanctuary
        </Badge>
        <span className="text-xs text-ink-muted flex items-center gap-1.5 font-medium">
          <Calendar className="w-3.5 h-3.5 text-teal-600" />
          {getGreetingTime()} Check-in
        </span>
      </div>

      {/* Main Required Greeting */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-ink-primary">
          Hello 👋
        </h1>
        <p className="text-base sm:text-lg font-medium text-teal-800/90 leading-relaxed">
          It's okay to take things one step at a time.
        </p>
      </div>

      {/* Subtle calm thought */}
      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed max-w-2xl">
        This is your quiet corner on campus. Take a slow breath, check in with yourself, and share whatever is on your mind in complete privacy.
      </p>

    </section>
  );
};
