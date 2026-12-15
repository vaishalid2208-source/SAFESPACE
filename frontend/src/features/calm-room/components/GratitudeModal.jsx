import React, { useState } from 'react';
import { Heart, Sparkles, CheckCircle2, BookmarkCheck } from 'lucide-react';
import { Modal } from '../../../components/common/Modal';
import { Button } from '../../../components/common/Button';

/**
 * GratitudeModal Component
 * 3 Gentle Gratitudes prompt for everyday mindfulness and perspective.
 */
export const GratitudeModal = ({ isOpen, onClose }) => {
  const [gratitudes, setGratitudes] = useState({
    g1: '',
    g2: '',
    g3: '',
  });
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setGratitudes(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaved(true);
  };

  const handleReset = () => {
    setGratitudes({ g1: '', g2: '', g3: '' });
    setIsSaved(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="3 Gentle Gratitudes"
      subtitle="Reflect on 3 simple, quiet moments that brought you ease today."
      maxWidth="max-w-md"
    >
      {isSaved ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-ink-primary">Gratitude Noted</h4>
            <p className="text-xs text-ink-muted leading-relaxed max-w-sm mx-auto">
              Taking a moment to acknowledge small comforts helps bring perspective during demanding academic weeks.
            </p>
          </div>
          <div className="pt-2">
            <Button variant="primary" size="sm" rounded="pill" onClick={handleReset}>
              Close Reflection
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-4 text-left py-1">
          
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-ink-secondary">
              1. A small comfortable moment from today
            </label>
            <input
              type="text"
              name="g1"
              value={gratitudes.g1}
              onChange={handleChange}
              placeholder="e.g. A hot cup of tea, a quiet 10-minute walk..."
              className="w-full bg-canvas-subtle hover:bg-white rounded-calm border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 p-3 text-xs text-ink-primary outline-none transition-all shadow-calm-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-ink-secondary">
              2. A small act of kindness (received or given)
            </label>
            <input
              type="text"
              name="g2"
              value={gratitudes.g2}
              onChange={handleChange}
              placeholder="e.g. A friend sending notes, holding the door..."
              className="w-full bg-canvas-subtle hover:bg-white rounded-calm border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 p-3 text-xs text-ink-primary outline-none transition-all shadow-calm-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-ink-secondary">
              3. Something simple you appreciate right now
            </label>
            <input
              type="text"
              name="g3"
              value={gratitudes.g3}
              onChange={handleChange}
              placeholder="e.g. A cozy study chair, listening to rain sounds..."
              className="w-full bg-canvas-subtle hover:bg-white rounded-calm border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 p-3 text-xs text-ink-primary outline-none transition-all shadow-calm-xs"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-canvas-border">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              rounded="pill"
              leftIcon={<Sparkles className="w-3.5 h-3.5" />}
              className="font-bold shadow-calm-xs"
            >
              Save to Mind
            </Button>
          </div>

          <p className="text-[11px] text-ink-muted text-center pt-1">
            Gratitude reflection is a mindful wellbeing habit. It is not clinical or psychiatric therapy.
          </p>

        </form>
      )}
    </Modal>
  );
};
