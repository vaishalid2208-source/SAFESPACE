import React, { useState } from 'react';
import { Leaf, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../../components/common/Button';
import {
  CHECKIN_MOODS,
  saveDailyMood,
  skipDailyCheckIn,
} from './services/dailyCheckInService';

/**
 * SafeSpace Daily Mood Check-In Screen (Feature 02 - Part A)
 *
 * - No top navigation bars (pure sanctuary check-in view).
 * - Full-screen golden tree scenic background with partial blur on background layer ONLY.
 * - Translucent white/mint overlay + gentle floating leaf decorations.
 * - Sharp centered frosted-glass card with 5 agreed moods (Great, Good, Okay, Low, Difficult),
 *   optional note, "Save My Mood", and "Skip for now".
 */
export const DailyMoodCheckInScreen = ({
  userId,
  onComplete = () => {},
}) => {
  const [selectedMoodId, setSelectedMoodId] = useState(null);
  const [note, setNote] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmationMessage, setConfirmationMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelectMood = (moodId) => {
    if (isSubmitting || confirmationMessage) return;
    setSelectedMoodId(moodId);
    if (errorMessage) setErrorMessage('');
  };

  const handleSaveMood = async (e) => {
    e.preventDefault();
    if (isSubmitting || confirmationMessage) return;

    if (!selectedMoodId) {
      setErrorMessage('Please select how you are feeling today before saving.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      await saveDailyMood({
        userId,
        moodId: selectedMoodId,
        note,
      });

      const chosen = CHECKIN_MOODS.find((m) => m.id === selectedMoodId);
      setConfirmationMessage(
        `Saved "${chosen?.label || 'your mood'}" for today. Welcome to your sanctuary.`
      );

      setTimeout(() => {
        onComplete({ status: 'completed', moodId: selectedMoodId });
      }, 850);
    } catch (err) {
      setErrorMessage(err?.message || 'Unable to save your check-in right now.');
      setIsSubmitting(false);
    }
  };

  const handleSkip = async () => {
    if (isSubmitting || confirmationMessage) return;
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      await skipDailyCheckIn({ userId });
      onComplete({ status: 'skipped' });
    } catch (err) {
      setErrorMessage(err?.message || 'Unable to skip right now. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-4 sm:p-6 selection:bg-teal-100 selection:text-teal-900">
      {/* =========================================================
          BACKGROUND LAYER ONLY (Partial blur + golden tree + mint/white overlay)
         ========================================================= */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      >
        {/* Full-screen golden tree image with gentle drift & partial blur */}
        <div
          className="absolute -inset-6 bg-cover bg-center animate-calm-bg blur-[5px]"
          style={{
            backgroundImage: `url('/images/golden-tree-bg.svg'), linear-gradient(135deg, #E7E0F6 0%, #E3F7EC 50%, #FBF3DE 100%)`,
          }}
        />

        {/* Translucent white/mint glass overlay retaining visible scenery */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-teal-50/45 to-sage-50/60" />

        {/* Subtle golden-sage-lavender light accents */}
        <div className="absolute top-16 left-[10%] w-48 h-48 rounded-full bg-peach-200/35 blur-3xl animate-calm-float-slow" />
        <div className="absolute bottom-16 right-[12%] w-60 h-60 rounded-full bg-lavender-200/30 blur-3xl animate-calm-float" />

        {/* Gentle floating leaf decorations */}
        <div className="absolute top-[14%] left-[14%] text-amber-500/60 animate-leaf-a">
          <Leaf className="w-6 h-6 rotate-12" />
        </div>
        <div className="absolute top-[22%] right-[16%] text-sage-600/55 animate-leaf-b">
          <Leaf className="w-5 h-5 -rotate-45" />
        </div>
        <div className="hidden sm:block absolute bottom-[24%] left-[18%] text-amber-600/50 animate-leaf-b">
          <Leaf className="w-5 h-5 rotate-45" />
        </div>
        <div className="hidden sm:block absolute bottom-[18%] right-[20%] text-teal-600/50 animate-leaf-a">
          <Leaf className="w-6 h-6 -rotate-12" />
        </div>
      </div>

      {/* =========================================================
          FOREGROUND LAYER (Sharp, unblurred frosted-glass card)
         ========================================================= */}
      <main className="relative z-10 w-full max-w-xl mx-auto animate-card-enter">
        <form
          onSubmit={handleSaveMood}
          className="w-full rounded-calm-xl bg-white/85 backdrop-blur-md border border-white/90 shadow-calm-float p-6 sm:p-9 space-y-6 text-center"
          noValidate
        >
          {/* Gentle Header */}
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-calm-pill bg-teal-50/90 border border-teal-200/80 text-[11px] font-bold uppercase tracking-wider text-teal-800">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Daily Check-in</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight font-sans">
              How are you feeling today?
            </h1>

            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-md mx-auto">
              Take a moment for yourself. There's no right or wrong answer.
            </p>
          </div>

          {/* 5 Selectable Animated Mood Options: Great, Good, Okay, Low, Difficult */}
          <div
            role="radiogroup"
            aria-label="Select your mood today"
            className="grid grid-cols-5 gap-2 sm:gap-3 pt-1"
          >
            {CHECKIN_MOODS.map((mood) => {
              const isSelected = selectedMoodId === mood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectMood(mood.id)}
                  className={`group flex flex-col items-center justify-center py-3.5 sm:py-4 px-1.5 rounded-calm-lg border transition-all duration-200 ease-calm cursor-pointer select-none safe-focus-ring ${
                    isSelected
                      ? `${mood.cardTone} shadow-calm scale-[1.05] -translate-y-0.5 font-bold`
                      : 'bg-white/85 hover:bg-teal-50/70 border-canvas-border hover:border-teal-300 text-ink-secondary hover:text-ink-primary hover:-translate-y-0.5 shadow-calm-xs'
                  }`}
                >
                  <span
                    className={`text-2xl sm:text-3xl mb-1.5 transition-transform duration-200 ${
                      isSelected ? 'scale-110' : 'group-hover:scale-110'
                    }`}
                    aria-hidden="true"
                  >
                    {mood.emoji}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold tracking-tight leading-tight">
                    {mood.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Validation Error Banner */}
          {errorMessage && (
            <p
              role="alert"
              className="text-xs font-semibold text-rose-700 bg-rose-50/95 border border-rose-200 rounded-calm px-3.5 py-2.5"
            >
              {errorMessage}
            </p>
          )}

          {/* Save Confirmation Banner */}
          {confirmationMessage && (
            <div
              role="status"
              className="p-3.5 rounded-calm bg-teal-50 border border-teal-200 text-teal-900 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
              <span>{confirmationMessage}</span>
            </div>
          )}

          {/* Optional Note Field */}
          <div className="space-y-1.5 text-left pt-1">
            <label
              htmlFor="daily-mood-note"
              className="block text-xs sm:text-sm font-semibold text-ink-secondary"
            >
              Want to add a little note?
            </label>
            <textarea
              id="daily-mood-note"
              rows={3}
              maxLength={400}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              disabled={isSubmitting || Boolean(confirmationMessage)}
              placeholder="Anything you'd like to remember about today..."
              className="w-full rounded-calm-md border border-canvas-border bg-white/95 px-4 py-3 text-sm text-ink-primary placeholder-ink-light transition-all duration-150 safe-focus-ring hover:border-teal-300 resize-none shadow-calm-xs"
            />
          </div>

          {/* Actions: Primary Save + Secondary Skip */}
          <div className="flex flex-col items-center gap-3 pt-1">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              rounded="pill"
              isLoading={isSubmitting && !confirmationMessage}
              disabled={Boolean(confirmationMessage)}
              rightIcon={<ArrowRight className="w-4 h-4" />}
              className="w-full sm:w-auto sm:min-w-[240px] font-bold shadow-calm hover:shadow-calm-hover hover:-translate-y-0.5 transition-all duration-200"
            >
              Save My Mood
            </Button>

            <button
              type="button"
              onClick={handleSkip}
              disabled={isSubmitting || Boolean(confirmationMessage)}
              className="text-xs sm:text-sm font-medium text-ink-muted hover:text-teal-800 px-3 py-1.5 rounded-calm-pill hover:bg-teal-50/70 transition-colors cursor-pointer disabled:opacity-50 safe-focus-ring"
            >
              Skip for now
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};
