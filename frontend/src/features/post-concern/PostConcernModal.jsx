import React, { useState } from 'react';
import { Send, EyeOff, Sparkles, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Modal } from '../../components/common/Modal';
import { Textarea } from '../../components/common/Textarea';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Avatar } from '../../components/common/Avatar';
import { AnonymousBadge } from '../../components/privacy/AnonymousBadge';

export const PostConcernModal = ({ isOpen, onClose, onPostSubmitted = () => {} }) => {
  const [content, setContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('#AcademicStress');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [piiWarning, setPiiWarning] = useState('');

  const categories = [
    '#AcademicStress',
    '#HostelLife',
    '#CareerAnxiety',
    '#Overthinking',
    '#SeekingAdvice',
    '#Loneliness',
  ];

  // Client-side PII detector for student psychological safety
  const checkPII = (text) => {
    // Phone numbers (e.g. 10 digits)
    const phonePattern = /\b\d{10}\b/;
    // Email pattern
    const emailPattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b/;
    
    if (phonePattern.test(text)) {
      setPiiWarning('Gentle reminder: It looks like you entered a phone number. Please remove it to protect your privacy.');
    } else if (emailPattern.test(text)) {
      setPiiWarning('Gentle reminder: It looks like you typed an email address. Please keep all communication anonymous.');
    } else {
      setPiiWarning('');
    }
  };

  const handleContentChange = (e) => {
    const text = e.target.value;
    setContent(text);
    checkPII(text);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      onPostSubmitted({
        content,
        category: selectedCategory,
      });
    }, 800);
  };

  const handleClose = () => {
    setContent('');
    setIsSuccess(false);
    setPiiWarning('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Share an Anonymous Concern"
      subtitle="Speak freely about what's weighing on you. Your identity is 100% protected."
      maxWidth="max-w-lg"
    >
      {isSuccess ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-ink-primary">Your Concern Has Been Shared</h4>
            <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
              It is now posted anonymously in your campus community feed. Peers who relate will be able to send supportive reactions.
            </p>
          </div>
          <div className="pt-2">
            <Button variant="primary" size="sm" rounded="pill" onClick={handleClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          
          {/* Identity Shielding Indicator */}
          <div className="flex items-center justify-between p-3 rounded-calm bg-teal-50/80 border border-teal-200/70">
            <div className="flex items-center gap-2.5">
              <Avatar size="sm" seed={1} />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-ink-primary">Anonymous Student</span>
                  <AnonymousBadge />
                </div>
                <p className="text-[10px] text-teal-800">Classmates will never see your name or roll number</p>
              </div>
            </div>
            <ShieldCheck className="w-5 h-5 text-teal-600" />
          </div>

          {/* Category Selection */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Select Topic
            </label>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs px-3 py-1 rounded-calm-pill font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-teal-700 text-white font-bold shadow-xs'
                      : 'bg-canvas-muted text-ink-secondary hover:bg-canvas-border hover:text-ink-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Concern Content Textarea */}
          <Textarea
            label="What is on your mind?"
            placeholder="Describe what you are experiencing. E.g., 'Feeling overwhelmed with viva exams and not sure who to talk to...'"
            rows={5}
            maxLength={500}
            showCharCount
            value={content}
            onChange={handleContentChange}
            helperText="Write at your own pace. There are no right or wrong feelings here."
            required
            autoFocus
          />

          {/* PII Guard Warning if personal data is typed */}
          {piiWarning && (
            <div className="p-3 rounded-calm bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{piiWarning}</span>
            </div>
          )}

          {/* Modal Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-canvas-border/80">
            <span className="text-[11px] text-ink-muted flex items-center gap-1">
              <EyeOff className="w-3 h-3 text-teal-600" />
              Zero-Trace Sanctuary
            </span>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                rounded="pill"
                isLoading={isLoading}
                rightIcon={<Send className="w-3.5 h-3.5" />}
                disabled={!content.trim()}
              >
                Post Anonymously
              </Button>
            </div>
          </div>

        </form>
      )}
    </Modal>
  );
};
