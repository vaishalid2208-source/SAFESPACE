import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw, Heart } from 'lucide-react';
import { Modal } from '../../../components/common/Modal';
import { Button } from '../../../components/common/Button';

/**
 * AffirmationsModal Component
 * Gentle, grounded student affirmations for times of academic overwhelm.
 */
export const AffirmationsModal = ({ isOpen, onClose }) => {
  const [index, setIndex] = useState(0);

  const affirmations = [
    {
      id: 1,
      quote: "I do not have to have my entire career figured out today. Taking things one honest step at a time is enough.",
      category: "Career & Future",
      authorNote: "Breathe. You have time to learn.",
      bg: "from-teal-50 to-emerald-50 border-teal-200",
    },
    {
      id: 2,
      quote: "Rest is a biological necessity, not a luxury prize I must earn through exhaustion.",
      category: "Self-Compassion",
      authorNote: "Resting is part of studying.",
      bg: "from-lavender-50 to-indigo-50 border-indigo-200",
    },
    {
      id: 3,
      quote: "My worth as a person is not measured by one mock exam score or an interview result.",
      category: "Perspective",
      authorNote: "Grades measure current preparation, not your destiny.",
      bg: "from-sage-50 to-teal-50 border-sage-200",
    },
    {
      id: 4,
      quote: "It is normal to feel uncertain in college. Everyone around me is figuring things out as they go.",
      category: "Imposter Syndrome",
      authorNote: "You are not behind.",
      bg: "from-peach-50 to-amber-50 border-amber-200",
    },
    {
      id: 5,
      quote: "I give myself permission to step away from screens, take a long exhale, and simply be.",
      category: "Mindful Pause",
      authorNote: "Your mind deserves quiet moments.",
      bg: "from-sky-50 to-teal-50 border-sky-200",
    },
  ];

  if (!isOpen) return null;

  const current = affirmations[index];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % affirmations.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + affirmations.length) % affirmations.length);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Gentle Daily Affirmations"
      subtitle="Grounding thoughts to quiet the inner critic during stressful study weeks."
      maxWidth="max-w-md"
    >
      <div className="space-y-6 text-center py-2">
        
        {/* Affirmation Card */}
        <div className={`p-8 rounded-calm-xl bg-gradient-to-br border ${current.bg} shadow-calm space-y-4 transition-all duration-300 min-h-[220px] flex flex-col justify-between`}>
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span className="font-bold uppercase tracking-wider text-teal-800 text-[10px]">
              {current.category}
            </span>
            <span className="text-[11px] font-medium">
              {index + 1} of {affirmations.length}
            </span>
          </div>

          <p className="text-base sm:text-lg font-bold text-ink-primary leading-relaxed">
            "{current.quote}"
          </p>

          <p className="text-xs text-ink-muted italic">
            {current.authorNote}
          </p>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-between gap-3">
          <Button
            variant="outline"
            size="sm"
            rounded="pill"
            onClick={handlePrev}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            Previous
          </Button>

          <div className="flex items-center gap-1.5">
            {affirmations.map((_, idx) => (
              <span
                key={idx}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                  idx === index ? 'w-5 bg-teal-600' : 'bg-canvas-border'
                }`}
                onClick={() => setIndex(idx)}
              />
            ))}
          </div>

          <Button
            variant="primary"
            size="sm"
            rounded="pill"
            onClick={handleNext}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="font-bold shadow-calm-xs"
          >
            Next Thought
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="text-[11px] text-ink-muted leading-relaxed">
          Affirmations are positive cognitive reminders for wellbeing. They are not psychological or clinical interventions.
        </p>

      </div>
    </Modal>
  );
};
