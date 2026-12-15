import React from 'react';
import { Home, Users, Plus, Wind, User } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * SafeSpace Mobile Bottom Navigation
 * Fixed calm bottom bar with accessible tap targets and prominent (+) Post Concern button.
 */
export const BottomNav = ({
  activeTab = 'home',
  onTabChange = () => {},
  onOpenPostModal = () => {},
  className,
}) => {
  return (
    <div className={cn('md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-canvas-border px-3 py-2 shadow-calm-float', className)}>
      <div className="flex items-center justify-around max-w-md mx-auto relative">
        
        {/* 1. Home */}
        <button
          type="button"
          onClick={() => onTabChange('home')}
          className={cn(
            'flex flex-col items-center justify-center py-1 px-2 rounded-calm transition-all',
            activeTab === 'home' ? 'text-teal-700 font-semibold' : 'text-ink-muted hover:text-ink-secondary'
          )}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Home</span>
        </button>

        {/* 2. Community */}
        <button
          type="button"
          onClick={() => onTabChange('community')}
          className={cn(
            'flex flex-col items-center justify-center py-1 px-2 rounded-calm transition-all',
            activeTab === 'community' ? 'text-teal-700 font-semibold' : 'text-ink-muted hover:text-ink-secondary'
          )}
        >
          <Users className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Community</span>
        </button>

        {/* 3. Center Highlight: Post Concern (+) */}
        <div className="relative -top-4">
          <button
            type="button"
            onClick={onOpenPostModal}
            className="w-13 h-13 w-12 h-12 rounded-full bg-teal-600 hover:bg-teal-700 text-white flex items-center justify-center shadow-calm-hover hover:scale-105 active:scale-95 transition-all border-4 border-canvas safe-focus-ring"
            title="Post an Anonymous Concern"
            aria-label="Post Anonymous Concern"
          >
            <Plus className="w-6 h-6 stroke-[2.5]" />
          </button>
        </div>

        {/* 4. Calm Room */}
        <button
          type="button"
          onClick={() => onTabChange('calm-room')}
          className={cn(
            'flex flex-col items-center justify-center py-1 px-2 rounded-calm transition-all',
            activeTab === 'calm-room' ? 'text-teal-700 font-semibold' : 'text-ink-muted hover:text-ink-secondary'
          )}
        >
          <Wind className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Calm Room</span>
        </button>

        {/* 5. Privacy & Settings */}
        <button
          type="button"
          onClick={() => onTabChange('privacy-settings')}
          className={cn(
            'flex flex-col items-center justify-center py-1 px-2 rounded-calm transition-all',
            (activeTab === 'profile' || activeTab === 'privacy-settings') ? 'text-teal-700 font-semibold' : 'text-ink-muted hover:text-ink-secondary'
          )}
        >
          <User className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Settings</span>
        </button>

      </div>
    </div>
  );
};
