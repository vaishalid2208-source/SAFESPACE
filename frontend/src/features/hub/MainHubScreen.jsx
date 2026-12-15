import React, { useState, useRef, useEffect } from 'react';
import {
  Flower2,
  CalendarHeart,
  Users,
  BookHeart,
  Shield,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { EnchantedWillowBackdrop } from './components/EnchantedWillowBackdrop';

/**
 * SafeSpace Main Navigation Hub
 *
 * - Enchanted twilight willow tree scenic background with partial blur on background layer ONLY
 *   and continuous falling golden lights animation.
 * - Four uniform, richly contrasting circular destinations in a balanced 2x2 layout that emit
 *   warm golden light when selected, hovered, or focused.
 */
export const MainHubScreen = ({
  onNavigateCalmRoom = () => {},
  onNavigateMoodTrack = () => {},
  onNavigateCommunity = () => {},
  onNavigateJournal = () => {},
  onLogout = () => {},
}) => {
  const [selectedId, setSelectedId] = useState(null);
  const navTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) {
        clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  const destinations = [
    {
      id: 'calm-room',
      title: 'Calm Room',
      description: 'Relax and recharge',
      icon: Flower2,
      onClick: onNavigateCalmRoom,
      floatClass: 'animate-calm-float',
    },
    {
      id: 'mood',
      title: 'Mood Track',
      description: 'Explore your mood journey',
      icon: CalendarHeart,
      onClick: onNavigateMoodTrack,
      floatClass: 'animate-calm-float-slow',
    },
    {
      id: 'community',
      title: 'Community',
      description: 'Connect and share experiences',
      icon: Users,
      onClick: onNavigateCommunity,
      floatClass: 'animate-calm-float-slow',
    },
    {
      id: 'journal',
      title: 'Journal',
      description: 'Write your thoughts privately',
      icon: BookHeart,
      onClick: onNavigateJournal,
      floatClass: 'animate-calm-float',
    },
  ];

  const handleSelectDestination = (item) => {
    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
    }
    setSelectedId(item.id);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    if (prefersReducedMotion) {
      item.onClick();
      return;
    }

    // Brief pause so the emitted golden light glow is clearly visible on click/tap
    navTimerRef.current = setTimeout(() => {
      item.onClick();
    }, 320);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip flex flex-col justify-between text-ink-primary selection:bg-teal-100 selection:text-teal-900">
      {/* Enchanted Willow Backdrop + Falling Golden Lights (background layer only) */}
      <EnchantedWillowBackdrop />

      {/* Minimal top-right Sign Out control (no navbar, no Dashboard link) */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-2.5 sm:pt-3 flex justify-end">
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-calm-pill bg-white/90 hover:bg-white text-xs font-semibold text-ink-primary hover:text-rose-700 border border-white/80 shadow-calm-sm transition-all cursor-pointer safe-focus-ring"
          title="Sign Out"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Foreground Layer (sharp, readable, centered 2x2 circular destinations) */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-3 sm:px-6 py-1 sm:py-2">
        <div className="max-w-3xl w-full mx-auto text-center space-y-3 sm:space-y-4">
          {/* Heading */}
          <div className="space-y-1 sm:space-y-1.5 animate-calm-fade-up">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-calm-pill bg-teal-950/55 backdrop-blur-md border border-teal-200/35 shadow-calm-xs text-[11px] sm:text-xs font-semibold text-teal-50">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              <span>Your Daily Sanctuary</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(6,24,26,0.65)] leading-tight">
              Welcome to SafeSpace
            </h1>
            <p className="text-sm sm:text-base text-teal-50/95 font-medium drop-shadow-[0_1px_8px_rgba(6,24,26,0.65)]">
              Where would you like to go today?
            </p>
          </div>

          {/* Balanced, Symmetrical 2x2 Circular Layout (Unified color + Golden emission on select) */}
          <div className="relative max-w-md sm:max-w-lg mx-auto">
            {/* Subtle luminous orbital ring */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 lg:w-60 lg:h-60 rounded-full border border-teal-100/40 bg-teal-950/20 backdrop-blur-[2px] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-teal-200 shadow-calm items-center justify-center pointer-events-none"
            >
              <Shield className="w-4 h-4 text-teal-700" />
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-3.5 sm:gap-4 lg:gap-5 items-center justify-items-center">
              {destinations.map((item) => {
                const IconComponent = item.icon;
                const isSelected = selectedId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectDestination(item)}
                    style={
                      isSelected
                        ? {
                            boxShadow:
                              '0 0 42px 12px rgba(253, 230, 138, 0.85), 0 0 85px 26px rgba(245, 158, 11, 0.45), inset 0 0 24px rgba(254, 243, 199, 0.65)',
                            borderColor: '#FDE68A',
                          }
                        : undefined
                    }
                    className={`group relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border-2 transition-all duration-200 ease-calm flex flex-col items-center justify-center p-3 sm:p-5 text-center cursor-pointer focus:outline-none ${item.floatClass} ${
                      isSelected
                        ? 'bg-gradient-to-br from-amber-100 via-teal-200 to-amber-200 border-amber-200 scale-[1.07] ring-4 ring-amber-200/80'
                        : 'bg-gradient-to-br from-teal-300/95 via-teal-200/95 to-sage-300/95 border-teal-200/90 shadow-[0_14px_36px_-6px_rgba(6,24,26,0.48),0_0_20px_rgba(255,255,255,0.16)] hover:border-amber-200 hover:scale-[1.06] hover:ring-4 hover:ring-amber-200/55 hover:shadow-[0_0_36px_8px_rgba(253,230,138,0.55),0_0_72px_18px_rgba(245,158,11,0.28)] focus-visible:border-amber-200 focus-visible:ring-4 focus-visible:ring-amber-200/75 focus-visible:shadow-[0_0_38px_10px_rgba(253,230,138,0.6),0_0_75px_20px_rgba(245,158,11,0.3)] active:scale-[0.99]'
                    }`}
                  >
                    {/* Soft golden light aura inside circle on hover / focus / selection */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300 bg-[radial-gradient(circle_at_center,rgba(254,243,199,0.55)_0%,rgba(251,191,36,0.18)_55%,transparent_75%)] ${
                        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-90 group-focus-visible:opacity-95'
                      }`}
                    />

                    <div
                      className={`relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mb-2 sm:mb-2.5 shadow-calm-sm transition-all duration-300 ${
                        isSelected
                          ? 'bg-amber-100 text-amber-800 scale-110 shadow-[0_0_18px_rgba(251,191,36,0.75)]'
                          : 'bg-white/95 text-teal-800 group-hover:scale-110 group-hover:bg-amber-50 group-hover:text-amber-800 group-hover:shadow-[0_0_16px_rgba(253,230,138,0.7)]'
                      }`}
                    >
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.9]" />
                    </div>
                    <h2 className="relative z-10 text-sm sm:text-base lg:text-lg font-extrabold text-ink-primary tracking-tight leading-tight">
                      {item.title}
                    </h2>
                    <p className="relative z-10 text-[10px] sm:text-xs text-ink-primary/90 font-semibold mt-1 leading-snug max-w-[7.5rem] sm:max-w-[9.5rem]">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Reassuring Footer */}
      <footer className="relative z-10 pb-2.5 sm:pb-3 px-4 text-center text-[11px] sm:text-xs text-teal-50/90 font-medium drop-shadow-[0_1px_6px_rgba(6,24,26,0.7)]">
        <p>Take your time. Everything here stays private and supportive.</p>
      </footer>
    </div>
  );
};
