import React, { useState } from 'react';
import { Eye, Hand, Volume2, Flower2, Heart, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Modal } from '../../../components/common/Modal';
import { Button } from '../../../components/common/Button';

/**
 * MindfulnessModal Component
 * 5-4-3-2-1 Sensory Grounding Technique to calm racing exam or placement thoughts.
 */
export const MindfulnessModal = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      count: 5,
      sense: 'SEE',
      icon: <Eye className="w-6 h-6 text-teal-700" />,
      title: '5 Things You Can See',
      description: 'Look around your current space. Notice five small visual details you would normally overlook: a shadow, a specific color, a pen on your desk, or dust motes in sunlight.',
      prompt: 'Notice shapes, textures, and colors calmly.',
    },
    {
      count: 4,
      sense: 'TOUCH',
      icon: <Hand className="w-6 h-6 text-sage-700" />,
      title: '4 Things You Can Physically Feel',
      description: 'Notice four physical sensations right now: the soles of your feet on the floor, the fabric of your sleeve, the surface of your desk, or the cool air against your palms.',
      prompt: 'Feel the grounded firmness beneath you.',
    },
    {
      count: 3,
      sense: 'HEAR',
      icon: <Volume2 className="w-6 h-6 text-sky-700" />,
      title: '3 Things You Can Hear',
      description: 'Listen closely to the ambient soundscape around you: distant traffic, the gentle hum of a laptop fan, birds outside, or your own slow breathing.',
      prompt: 'Allow sounds to wash over you without labeling them good or bad.',
    },
    {
      count: 2,
      sense: 'SMELL',
      icon: <Flower2 className="w-6 h-6 text-lavender-700" />,
      title: '2 Things You Can Smell',
      description: 'Notice two scents in your room: paper from your notebooks, soap on your hands, fresh evening air, or the aroma of a warm beverage.',
      prompt: 'Take a soft, unhurried breath through your nose.',
    },
    {
      count: 1,
      sense: 'APPRECIATE',
      icon: <Heart className="w-6 h-6 text-rose-700" />,
      title: '1 Good Thing About Yourself Right Now',
      description: 'Acknowledge one kind, true thought about yourself: you showed up today, you are trying your best, and you gave yourself permission to pause.',
      prompt: 'You are safe in this present moment.',
    },
  ];

  if (!isOpen) return null;

  const current = steps[currentStep];
  const isComplete = currentStep === steps.length - 1;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="5-4-3-2-1 Sensory Grounding"
      subtitle="A gentle mindfulness method to reconnect with the present moment."
      maxWidth="max-w-md"
    >
      <div className="space-y-6 text-left py-2">
        
        {/* Progress Dots */}
        <div className="flex items-center justify-between border-b border-canvas-border pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
            Step {currentStep + 1} of 5 • {current.sense}
          </span>
          <div className="flex items-center gap-1.5">
            {steps.map((_, idx) => (
              <span
                key={idx}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentStep
                    ? 'w-6 bg-teal-600'
                    : idx < currentStep
                    ? 'bg-teal-300'
                    : 'bg-canvas-border'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Card */}
        <div className="p-6 rounded-calm-xl bg-canvas-subtle border border-canvas-border space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white shadow-calm-sm flex items-center justify-center border border-canvas-border/80">
            {current.icon}
          </div>

          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-ink-primary">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="p-3 rounded-calm bg-white/80 border border-teal-100 text-xs text-teal-900 font-medium italic">
            "{current.prompt}"
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <Button
            variant="ghost"
            size="sm"
            rounded="pill"
            disabled={currentStep === 0}
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            Previous
          </Button>

          {isComplete ? (
            <Button
              variant="primary"
              size="sm"
              rounded="pill"
              onClick={onClose}
              leftIcon={<CheckCircle2 className="w-4 h-4" />}
              className="font-bold shadow-calm-xs"
            >
              Finish Exercise
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              rounded="pill"
              onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))}
              rightIcon={<ArrowRight className="w-4 h-4" />}
              className="font-bold shadow-calm-xs"
            >
              Next Step
            </Button>
          )}
        </div>

        {/* Disclaimer */}
        <p className="text-[11px] text-ink-muted leading-relaxed text-center">
          Grounding is a mindfulness relaxation exercise. It is not psychiatric or clinical therapy.
        </p>

      </div>
    </Modal>
  );
};
