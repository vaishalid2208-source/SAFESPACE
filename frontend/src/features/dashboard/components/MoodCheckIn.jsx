import React, { useState } from 'react';
import { 
  CloudRain, 
  Cloud, 
  Smile, 
  Sparkles, 
  Sun, 
  Check, 
  ArrowRight,
  Heart
} from 'lucide-react';
import { Card, CardContent } from '../../../components/common/Card';
import { cn } from '../../../utils/cn';

export const MoodCheckIn = ({ onNavigateToCalmRoom = () => {} }) => {
  const [selectedMood, setSelectedMood] = useState('Okay');
  const [hasLogged, setHasLogged] = useState(false);

  const moods = [
    {
      id: 'Very Low',
      label: 'Very Low',
      icon: CloudRain,
      activeColor: 'bg-lavender-100 text-lavender-900 border-lavender-300 ring-lavender-200',
      tagColor: 'text-lavender-700',
      affirmation: "We hear you. Today feels heavy, and that's completely valid. You don't have to carry it alone—the Calm Room is open if you need a quiet space to breathe.",
      actionLabel: "Visit Calm Room",
      actionTarget: "calm-room",
    },
    {
      id: 'Low',
      label: 'Low',
      icon: Cloud,
      activeColor: 'bg-sky-100 text-sky-900 border-sky-300 ring-sky-200',
      tagColor: 'text-sky-700',
      affirmation: "Acknowledging a low day is an act of self-care. Take small pauses between classes, drink water, and be gentle with yourself today.",
      actionLabel: "Try 2-Min Breathing",
      actionTarget: "calm-room",
    },
    {
      id: 'Okay',
      label: 'Okay',
      icon: Smile,
      activeColor: 'bg-teal-100 text-teal-900 border-teal-300 ring-teal-200',
      tagColor: 'text-teal-700',
      affirmation: "A calm, steady state. Honor this neutral space and move through your day one manageable step at a time.",
      actionLabel: "Explore Community",
      actionTarget: "community",
    },
    {
      id: 'Good',
      label: 'Good',
      icon: Sparkles,
      activeColor: 'bg-sage-100 text-sage-900 border-sage-300 ring-sage-200',
      tagColor: 'text-sage-700',
      affirmation: "Glad you're feeling good today! Hold on to this lightness, and maybe leave an encouraging reaction for a fellow student.",
      actionLabel: "Browse Reflections",
      actionTarget: "community",
    },
    {
      id: 'Great',
      label: 'Great',
      icon: Sun,
      activeColor: 'bg-peach-100 text-peach-900 border-peach-300 ring-peach-200',
      tagColor: 'text-peach-700',
      affirmation: "Wonderful! Celebrate this positive energy. Remember what brought you peace today so you can return to it whenever needed.",
      actionLabel: "Record in Journal",
      actionTarget: "mood",
    },
  ];

  const handleSelect = (moodId) => {
    setSelectedMood(moodId);
    setHasLogged(true);
  };

  const currentMoodObj = moods.find(m => m.id === selectedMood) || moods[2];

  return (
    <Card className="border border-canvas-border shadow-calm bg-white overflow-hidden text-left">
      <CardContent className="p-5 sm:p-7 space-y-5">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <div>
            <h2 className="text-lg font-bold text-ink-primary tracking-tight">
              How are you feeling today?
            </h2>
            <p className="text-xs text-ink-muted">
              Select what best reflects your state right now. Saved privately to your personal log.
            </p>
          </div>
          {hasLogged && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-calm-pill border border-teal-200/80 self-start sm:self-auto">
              <Check className="w-3 h-3 text-teal-600" /> Logged for Today
            </span>
          )}
        </div>

        {/* 5 Mood Selector Buttons */}
        <div className="grid grid-cols-5 gap-2 sm:gap-3.5">
          {moods.map((mood) => {
            const Icon = mood.icon;
            const isSelected = selectedMood === mood.id;

            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => handleSelect(mood.id)}
                className={cn(
                  'flex flex-col items-center justify-center py-3 sm:py-4 px-1 rounded-calm transition-all duration-200',
                  'border safe-focus-ring select-none group',
                  isSelected
                    ? `${mood.activeColor} shadow-calm-sm scale-[1.02] border-transparent font-bold`
                    : 'bg-canvas-subtle hover:bg-canvas-muted border-canvas-border text-ink-secondary hover:text-ink-primary'
                )}
                aria-pressed={isSelected}
              >
                <div className={cn(
                  'w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 mb-1.5',
                  isSelected ? 'bg-white/80 shadow-xs' : 'bg-white text-ink-muted'
                )}>
                  <Icon className={cn('w-5 h-5 sm:w-6 sm:h-6', isSelected ? mood.tagColor : 'text-ink-secondary')} />
                </div>
                <span className="text-[11px] sm:text-xs tracking-tight text-center leading-tight">
                  {mood.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Empathetic Feedback Response */}
        <div className="p-3.5 sm:p-4 rounded-calm bg-teal-50/50 border border-teal-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-start gap-2.5">
            <Heart className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <p className="text-teal-950 leading-relaxed">
              {currentMoodObj.affirmation}
            </p>
          </div>
          
          <button
            type="button"
            onClick={onNavigateToCalmRoom}
            className="inline-flex items-center gap-1 text-teal-800 hover:text-teal-950 font-bold shrink-0 self-end sm:self-auto hover:underline"
          >
            <span>{currentMoodObj.actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </CardContent>
    </Card>
  );
};
