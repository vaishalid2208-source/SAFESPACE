import React, { useState, useEffect } from 'react';
import { Wind, Play, Pause, RotateCcw, X, ShieldCheck } from 'lucide-react';
import { Modal } from '../../../components/common/Modal';
import { Button } from '../../../components/common/Button';

/**
 * BreathingExerciseModal Component
 * Interactive visual breathing pacer (4-7-8 and Box breathing) for relaxation and pause.
 * Strictly framed as a wellbeing/relaxation aid, not a clinical treatment.
 */
export const BreathingExerciseModal = ({ isOpen, onClose }) => {
  const [pattern, setPattern] = useState('4-7-8'); // '4-7-8' | 'box'
  const [phase, setPhase] = useState('Inhale'); // 'Inhale' | 'Hold' | 'Exhale' | 'Rest'
  const [countdown, setCountdown] = useState(4);
  const [isRunning, setIsRunning] = useState(false);
  const [cycleCount, setCycleCount] = useState(0);

  // Pattern configuration
  const patterns = {
    '4-7-8': [
      { name: 'Inhale', duration: 4, instruction: 'Breathe in quietly through your nose' },
      { name: 'Hold', duration: 7, instruction: 'Hold your breath gently' },
      { name: 'Exhale', duration: 8, instruction: 'Exhale completely through your mouth' },
    ],
    'box': [
      { name: 'Inhale', duration: 4, instruction: 'Inhale slowly' },
      { name: 'Hold', duration: 4, instruction: 'Hold breath steadily' },
      { name: 'Exhale', duration: 4, instruction: 'Exhale gently' },
      { name: 'Rest', duration: 4, instruction: 'Wait before next breath' },
    ],
  };

  const currentPatternPhases = patterns[pattern];

  useEffect(() => {
    if (!isOpen) {
      setIsRunning(false);
      setPhase('Inhale');
      setCountdown(4);
      setCycleCount(0);
      return;
    }
  }, [isOpen, pattern]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Switch to next phase
          const currentIndex = currentPatternPhases.findIndex((p) => p.name === phase);
          const nextIndex = (currentIndex + 1) % currentPatternPhases.length;
          const nextPhase = currentPatternPhases[nextIndex];

          if (nextIndex === 0) {
            setCycleCount((c) => c + 1);
          }

          setPhase(nextPhase.name);
          return nextPhase.duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, phase, currentPatternPhases]);

  if (!isOpen) return null;

  const currentPhaseConfig = currentPatternPhases.find((p) => p.name === phase) || currentPatternPhases[0];

  // Circle scaling calculation for visual breath pacing
  const getCircleScale = () => {
    if (phase === 'Inhale') return 'scale-125';
    if (phase === 'Hold') return 'scale-125';
    if (phase === 'Exhale') return 'scale-75';
    return 'scale-90';
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Mindful Breathing Pacer"
      subtitle="A quiet pause to restore your rhythm. Take your time without rushing."
      maxWidth="max-w-md"
    >
      <div className="space-y-6 text-center py-2">
        
        {/* Pattern Selector */}
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPattern('4-7-8');
              setPhase('Inhale');
              setCountdown(4);
            }}
            className={`px-3 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
              pattern === '4-7-8'
                ? 'bg-teal-700 text-white shadow-calm-xs'
                : 'bg-canvas-muted text-ink-secondary hover:text-ink-primary'
            }`}
          >
            4-7-8 Relaxing Breath
          </button>
          <button
            type="button"
            onClick={() => {
              setPattern('box');
              setPhase('Inhale');
              setCountdown(4);
            }}
            className={`px-3 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
              pattern === 'box'
                ? 'bg-teal-700 text-white shadow-calm-xs'
                : 'bg-canvas-muted text-ink-secondary hover:text-ink-primary'
            }`}
          >
            Box Breathing (4-4-4-4)
          </button>
        </div>

        {/* Breathing Animation Circle */}
        <div className="relative py-8 flex items-center justify-center">
          {/* Ambient outer halo */}
          <div
            className={`w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-gradient-to-tr from-teal-100/60 via-lavender-100/50 to-sage-100/60 transition-transform duration-1000 ease-in-out flex items-center justify-center ${getCircleScale()}`}
          >
            {/* Inner Core Circle */}
            <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-white shadow-calm-hover border border-teal-200/80 flex flex-col items-center justify-center space-y-1">
              <span className="text-xl sm:text-2xl font-black text-teal-900 tracking-tight font-sans">
                {phase}
              </span>
              <span className="text-3xl sm:text-4xl font-extrabold text-teal-700 font-mono">
                {countdown}
              </span>
              <span className="text-[10px] text-ink-muted">seconds</span>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <p className="text-xs sm:text-sm text-ink-secondary font-medium">
          {currentPhaseConfig.instruction}
        </p>

        {/* Control Buttons */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <Button
            variant={isRunning ? 'secondary' : 'primary'}
            size="md"
            rounded="pill"
            onClick={() => setIsRunning(!isRunning)}
            leftIcon={isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            className="font-bold min-w-[120px]"
          >
            {isRunning ? 'Pause' : 'Start Breath'}
          </Button>

          <Button
            variant="ghost"
            size="md"
            rounded="pill"
            onClick={() => {
              setIsRunning(false);
              setPhase('Inhale');
              setCountdown(currentPatternPhases[0].duration);
              setCycleCount(0);
            }}
            leftIcon={<RotateCcw className="w-4 h-4" />}
          >
            Reset
          </Button>
        </div>

        {/* Completed Cycles Badge */}
        {cycleCount > 0 && (
          <p className="text-xs text-teal-800 font-semibold">
            ✨ {cycleCount} mindful {cycleCount === 1 ? 'cycle' : 'cycles'} completed
          </p>
        )}

        {/* Non-medical Disclaimer */}
        <div className="p-3 rounded-calm bg-canvas-muted text-[11px] text-ink-muted leading-relaxed text-left">
          <strong>Notice:</strong> This breathing tool is designed for everyday relaxation and focus breaks. It is a wellbeing exercise, not a clinical treatment for panic or respiratory conditions.
        </div>

      </div>
    </Modal>
  );
};
