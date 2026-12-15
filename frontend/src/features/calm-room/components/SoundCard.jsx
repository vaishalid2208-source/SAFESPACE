import React from 'react';
import { Play, Pause, Volume2, CloudRain, Trees, Wind, Radio } from 'lucide-react';
import { Card } from '../../../components/common/Card';
import { Button } from '../../../components/common/Button';

/**
 * SoundCard Component
 * Displays an ambient sound card with play/pause button, ambient art, and active visualizer.
 */
export const SoundCard = ({
  sound,
  isPlaying = false,
  onPlay = () => {},
  onPause = () => {},
}) => {
  const getIcon = () => {
    switch (sound.id) {
      case 'rain':
        return <CloudRain className="w-6 h-6 text-sky-700" />;
      case 'forest':
        return <Trees className="w-6 h-6 text-emerald-700" />;
      case 'white-noise':
        return <Radio className="w-6 h-6 text-slate-700" />;
      case 'brown-noise':
        return <Wind className="w-6 h-6 text-amber-800" />;
      default:
        return <Volume2 className="w-6 h-6 text-teal-700" />;
    }
  };

  return (
    <div
      onClick={isPlaying ? onPause : onPlay}
      className={`group relative overflow-hidden rounded-calm-lg sm:rounded-calm-xl border transition-all duration-300 cursor-pointer text-left select-none p-5 sm:p-6 ${
        isPlaying
          ? 'bg-white border-teal-400 shadow-calm-hover ring-2 ring-teal-500/20'
          : 'bg-white hover:bg-canvas-subtle border-canvas-border hover:border-teal-200 shadow-calm'
      }`}
    >
      {/* Ambient gradient wash */}
      <div
        className={`absolute inset-0 opacity-15 transition-opacity duration-300 pointer-events-none ${sound.gradient}`}
      />

      <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
        
        {/* Header row: Icon & Play/Pause Button */}
        <div className="flex items-center justify-between">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${sound.iconBg}`}>
            {getIcon()}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              isPlaying ? onPause() : onPlay();
            }}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-calm-sm ${
              isPlaying
                ? 'bg-teal-700 text-white scale-105'
                : 'bg-canvas-muted text-ink-primary hover:bg-teal-600 hover:text-white group-hover:scale-105'
            }`}
            title={isPlaying ? 'Pause sound' : 'Play sound'}
            aria-label={isPlaying ? `Pause ${sound.title}` : `Play ${sound.title}`}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current translate-x-0.5" />
            )}
          </button>
        </div>

        {/* Title & Description */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-ink-primary tracking-tight">
              {sound.title}
            </h3>
            {isPlaying && (
              <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-pulse" />
                Playing
              </span>
            )}
          </div>
          <p className="text-xs text-ink-muted leading-relaxed">
            {sound.description}
          </p>
        </div>

        {/* Footer: Ambient Frequency Tag & Sound Wave indicator */}
        <div className="pt-2 flex items-center justify-between text-[11px] text-ink-muted border-t border-canvas-border/60">
          <span className="font-medium text-teal-800">{sound.tag}</span>

          {isPlaying ? (
            <div className="flex items-center gap-1">
              <span className="w-1 h-3.5 bg-teal-600 rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-1 h-5 bg-teal-500 rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-1 h-2.5 bg-teal-400 rounded-full animate-bounce [animation-delay:300ms]" />
              <span className="w-1 h-4 bg-teal-600 rounded-full animate-bounce [animation-delay:200ms]" />
            </div>
          ) : (
            <span className="text-ink-light">Tap to play</span>
          )}
        </div>

      </div>
    </div>
  );
};
