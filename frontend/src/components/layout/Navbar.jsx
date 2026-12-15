import React from 'react';
import { Shield, Sparkles, HeartHandshake, PhoneCall } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../common/Button';
import { Avatar } from '../common/Avatar';
import { BackButton } from '../common/BackButton';

/**
 * SafeSpace Desktop Top Navbar
 * Calm, sticky frosted-glass header with quick helpline access.
 */
export const Navbar = ({
  activeTab = 'home',
  onTabChange = () => {},
  onOpenSOS = () => {},
  onBack,
  className,
}) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'community', label: 'Community' },
    { id: 'find-community', label: 'Find Community' },
    { id: 'anonymous-students', label: 'Anonymous Students' },
    { id: 'calm-room', label: 'Calm Room' },
    { id: 'mood', label: 'Mood Track' },
    { id: 'privacy-settings', label: 'Privacy & Settings' },
  ];

  return (
    <header className={cn('sticky top-0 z-40 safe-glass border-b border-canvas-border transition-all duration-200', className)}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        
        {/* Top-left Back Arrow + SafeSpace Brand Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {onBack && <BackButton onClick={onBack} />}
          <div
            onClick={() => onTabChange('home')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
          <div className="w-10 h-10 rounded-calm bg-teal-600 flex items-center justify-center text-white shadow-calm-sm group-hover:bg-teal-700 transition-colors">
            <Shield className="w-5 h-5 text-teal-50" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight text-ink-primary font-sans">
                SafeSpace
              </span>
              <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded-full bg-teal-100 text-teal-800">
                Private
              </span>
            </div>
            <p className="text-[11px] text-ink-muted -mt-0.5">Student Wellbeing Community</p>
          </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-canvas-muted/80 p-1.5 rounded-calm-pill border border-canvas-border">
          {navItems.map((item) => {
            const isActive = activeTab === item.id || 
              (item.id === 'privacy-settings' && activeTab === 'profile') ||
              (item.id === 'profile' && activeTab === 'privacy-settings');

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={cn(
                  'px-3.5 py-1.5 text-xs font-semibold rounded-calm-pill transition-all duration-150 cursor-pointer',
                  isActive
                    ? 'bg-white text-teal-800 shadow-calm-xs'
                    : 'text-ink-secondary hover:text-ink-primary hover:bg-white/50'
                )}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2.5">
          {/* Quick Confidential Campus Support Button */}
          <Button
            variant="danger"
            size="sm"
            rounded="pill"
            leftIcon={<PhoneCall className="w-3.5 h-3.5 text-rose-600" />}
            onClick={onOpenSOS}
            title="Confidential 24/7 Helpline"
          >
            <span className="hidden sm:inline">SOS Help</span>
          </Button>

          {/* Anonymous User Profile Pill */}
          <button
            type="button"
            onClick={() => onTabChange('anonymous-students')}
            className={cn(
              "flex items-center gap-2 pl-2 pr-3 py-1 rounded-calm-pill bg-white border border-canvas-border hover:border-teal-300 shadow-calm-xs cursor-pointer transition-all safe-focus-ring",
              activeTab === 'anonymous-students' && "border-teal-400 ring-2 ring-teal-100 font-bold"
            )}
            title="Browse Anonymous Students"
            aria-label="View Anonymous Students"
          >
            <Avatar size="sm" seed={2} />
            <span className="text-xs font-semibold text-ink-secondary hidden sm:inline">
              Anonymous Students
            </span>
          </button>
        </div>

      </div>
    </header>
  );
};
