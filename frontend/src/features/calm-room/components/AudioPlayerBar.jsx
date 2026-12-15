import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, X, Clock, Sparkles } from 'lucide-react';

/**
 * AudioPlayerBar Component
 * Minimal, peaceful audio bar fixed at the bottom when an ambient sound is playing or selected.
 */
export const AudioPlayerBar = ({
  currentSound,
  isPlaying,
  volume = 0.7,
  onTogglePlay = () => {},
  onVolumeChange = () => {},
  onClose = () => {},
}) => {
  const [timerMinutes, setTimerMinutes] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(volume);

  // Sleep timer countdown effect
  useEffect(() => {
    if (!timerMinutes) {
      setRemainingSeconds(null);
      return;
    }

    setRemainingSeconds(timerMinutes * 60);
    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimerMinutes(null);
          onClose(); // Automatically stop sound when timer elapses
          return null;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerMinutes]);

  if (!currentSound) return null;

  const handleMuteToggle = () => {
    if (isMuted) {
      setIsMuted(false);
      onVolumeChange(prevVolume || 0.7);
    } else {
      setPrevVolume(volume);
      setIsMuted(true);
      onVolumeChange(0);
    }
  };

  const formatRemainingTime = (totalSec) => {
    if (!totalSec) return '';
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed bottom-16 md:bottom-6 left-4 right-4 max-w-3xl mx-auto z-40 animate-in fade-in slide-in-from-bottom-3 duration-300">
      <div className="bg-white/95 backdrop-blur-md rounded-calm-xl border border-teal-200/90 shadow-calm-float p-3 sm:p-4 flex items-center justify-between gap-3 text-left">
        
        {/* Left: Sound details & mini animated wave */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-calm bg-teal-100/90 text-teal-800 flex items-center justify-center shrink-0">
            {isPlaying ? (
              <div className="flex items-center gap-0.5 px-1">
                <span className="w-1 h-3 bg-teal-700 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-1 h-4 bg-teal-600 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-1 h-2 bg-teal-500 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            ) : (
              <Play className="w-4 h-4 fill-current translate-x-0.5 text-teal-700" />
            )}
          </div>

          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-ink-primary truncate">
              {currentSound.title}
            </h4>
            <p className="text-[11px] text-teal-800 truncate flex items-center gap-1.5">
              <span>{currentSound.tag}</span>
              {remainingSeconds && (
                <span className="text-amber-700 font-semibold flex items-center gap-1">
                  • <Clock className="w-3 h-3" /> {formatRemainingTime(remainingSeconds)}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Center: Play/Pause button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onTogglePlay}
            className="w-10 h-10 rounded-full bg-teal-700 hover:bg-teal-800 text-white flex items-center justify-center shadow-calm-sm transition-transform active:scale-95 cursor-pointer"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current translate-x-0.5" />
            )}
          </button>
        </div>

        {/* Right: Volume & Sleep Timer & Close */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Volume Control (Desktop / Tablet) */}
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleMuteToggle}
              className="text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-rose-500" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setIsMuted(false);
                onVolumeChange(parseFloat(e.target.value));
              }}
              className="w-16 h-1.5 bg-canvas-border rounded-lg appearance-none cursor-pointer accent-teal-600"
              title={`Volume: ${Math.round(volume * 100)}%`}
            />
          </div>

          {/* Sleep Timer Selector */}
          <div className="relative">
            <select
              value={timerMinutes || ''}
              onChange={(e) => setTimerMinutes(e.target.value ? parseInt(e.target.value) : null)}
              className="bg-canvas-muted text-ink-secondary text-[11px] font-semibold px-2 py-1 rounded-calm-pill border border-canvas-border outline-none cursor-pointer hover:bg-canvas-border"
              title="Set a sleep/pause timer"
            >
              <option value="">Timer: Off</option>
              <option value="5">5 mins</option>
              <option value="15">15 mins</option>
              <option value="30">30 mins</option>
              <option value="45">45 mins</option>
            </select>
          </div>

          {/* Close / Stop Button */}
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full text-ink-muted hover:text-ink-primary hover:bg-canvas-muted flex items-center justify-center transition-colors cursor-pointer"
            title="Close sound player"
          >
            <X className="w-4 h-4" />
          </button>

        </div>

      </div>
    </div>
  );
};
