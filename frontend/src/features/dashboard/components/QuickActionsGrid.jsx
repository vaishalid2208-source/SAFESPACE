import React from 'react';
import { 
  PlusCircle, 
  Users, 
  Wind, 
  LineChart, 
  ArrowUpRight, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import { cn } from '../../../utils/cn';

/**
 * SafeSpace Quick Actions Grid
 * Highlights "Share a Concern" as the prominent primary CTA while providing
 * quick navigation to Community, Calm Room, and Mood Tracking.
 */
export const QuickActionsGrid = ({
  onOpenPostConcern = () => {},
  onNavigateToCommunity = () => {},
  onNavigateToFindCommunity = () => {},
  onNavigateToCalmRoom = () => {},
  onNavigateToMood = () => {},
}) => {
  return (
    <section className="space-y-3 text-left">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-ink-primary tracking-tight">
          Quick Actions
        </h2>
        <span className="text-xs text-ink-muted">Private & Confidential</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        
        {/* PRIMARY CTA: Share a Concern (Highlighted Calm Teal Card) */}
        <div
          onClick={onOpenPostConcern}
          className="md:col-span-12 lg:col-span-6 bg-gradient-to-br from-teal-800 to-teal-700 hover:from-teal-900 hover:to-teal-800 text-white rounded-calm-lg p-6 sm:p-7 shadow-calm hover:shadow-calm-hover transition-all duration-200 cursor-pointer group relative overflow-hidden flex flex-col justify-between"
        >
          {/* Subtle ambient circle decoration */}
          <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-teal-500/20 blur-xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-sage-400/10 blur-xl pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-calm-pill bg-white/15 backdrop-blur-md text-white text-xs font-semibold border border-white/20">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-300" />
                Primary Action • 100% Anonymous
              </span>
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-teal-800 transition-colors shadow-xs">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                <PlusCircle className="w-6 h-6 text-teal-200 stroke-[2.2]" />
                Share a Concern
              </h3>
              <p className="text-xs sm:text-sm text-teal-100/90 leading-relaxed max-w-md">
                Express worries about exams, hostel adjustment, or personal struggles. Your real name and roll number are permanently shielded.
              </p>
            </div>
          </div>

          <div className="pt-4 mt-2 border-t border-white/15 flex items-center justify-between text-xs text-teal-200 relative z-10">
            <span className="font-medium">Encouraging peer support await</span>
            <span className="font-bold underline text-white group-hover:text-teal-200">
              Open Anonymous Composer →
            </span>
          </div>
        </div>

        {/* 2. Find Your Community */}
        <div
          onClick={onNavigateToFindCommunity || onNavigateToCommunity}
          className="md:col-span-4 lg:col-span-2 bg-white hover:bg-canvas-subtle border border-canvas-border hover:border-teal-200 rounded-calm-lg p-5 shadow-calm hover:shadow-calm-hover transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-calm bg-teal-50 text-teal-700 flex items-center justify-center group-hover:bg-teal-100 transition-colors">
              <Users className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-ink-primary group-hover:text-teal-800 transition-colors">
                Find Your Community
              </h4>
              <p className="text-xs text-ink-muted leading-relaxed">
                Connect with peers experiencing similar campus challenges.
              </p>
            </div>
          </div>
          <div className="pt-3 flex items-center text-xs font-semibold text-teal-700">
            <span>Explore Feed →</span>
          </div>
        </div>

        {/* 3. Calm Room */}
        <div
          onClick={onNavigateToCalmRoom}
          className="md:col-span-4 lg:col-span-2 bg-white hover:bg-canvas-subtle border border-canvas-border hover:border-lavender-200 rounded-calm-lg p-5 shadow-calm hover:shadow-calm-hover transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-calm bg-lavender-50 text-lavender-700 flex items-center justify-center group-hover:bg-lavender-100 transition-colors">
              <Wind className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-ink-primary group-hover:text-lavender-800 transition-colors">
                Calm Room
              </h4>
              <p className="text-xs text-ink-muted leading-relaxed">
                Guided 4-7-8 breathing pacer & calming ambient soundscapes.
              </p>
            </div>
          </div>
          <div className="pt-3 flex items-center text-xs font-semibold text-lavender-700">
            <span>Breathe Now →</span>
          </div>
        </div>

        {/* 4. Track Your Mood */}
        <div
          onClick={onNavigateToMood}
          className="md:col-span-4 lg:col-span-2 bg-white hover:bg-canvas-subtle border border-canvas-border hover:border-sage-200 rounded-calm-lg p-5 shadow-calm hover:shadow-calm-hover transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-calm bg-sage-50 text-sage-700 flex items-center justify-center group-hover:bg-sage-100 transition-colors">
              <LineChart className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-ink-primary group-hover:text-sage-800 transition-colors">
                Track Your Mood
              </h4>
              <p className="text-xs text-ink-muted leading-relaxed">
                Observe your weekly emotional balance and habits.
              </p>
            </div>
          </div>
          <div className="pt-3 flex items-center text-xs font-semibold text-sage-700">
            <span>View Trends →</span>
          </div>
        </div>

      </div>
    </section>
  );
};
