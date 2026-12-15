import React, { useState } from 'react';
import { Flag, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { Modal } from '../../../components/common/Modal';
import { Button } from '../../../components/common/Button';

/**
 * ReportModal Component
 * Allows students to report a post that violates community guidelines,
 * contains personal identifying information (PII), or expresses crisis.
 */
export const ReportModal = ({ isOpen, onClose, post }) => {
  const [selectedReason, setSelectedReason] = useState('Contains personal info, real name, or roll number');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const reportReasons = [
    'Contains personal info, real name, or roll number (PII violation)',
    'Harassment, bullying, or unkind language',
    'Student in urgent distress or self-harm risk',
    'Spam, advertising, or inappropriate content',
    'Other concern',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  if (!post) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Report a Concern"
      subtitle="Help protect the community sanctuary and maintain 100% student privacy."
      maxWidth="max-w-md"
    >
      {isSubmitted ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-ink-primary">Report Submitted</h4>
            <p className="text-xs text-ink-muted leading-relaxed max-w-sm mx-auto">
              Thank you for keeping our community safe. Our student support & moderation team will review this post promptly.
            </p>
          </div>
          <div className="pt-2">
            <Button variant="primary" size="sm" rounded="pill" onClick={handleClose}>
              Return to Community
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          
          <div className="p-3 rounded-calm bg-canvas-muted text-xs text-ink-secondary">
            <p className="font-semibold text-ink-primary mb-1">Reporting anonymous post ({post.category}):</p>
            <p className="italic text-ink-muted line-clamp-2">"{post.content}"</p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-ink-secondary">
              Reason for reporting
            </label>
            <div className="space-y-1.5">
              {reportReasons.map((reason) => (
                <label
                  key={reason}
                  className={`flex items-center gap-2.5 p-2.5 rounded-calm border text-xs cursor-pointer transition-colors ${
                    selectedReason === reason
                      ? 'bg-teal-50 border-teal-300 text-teal-900 font-semibold'
                      : 'bg-white border-canvas-border text-ink-secondary hover:bg-canvas-subtle'
                  }`}
                >
                  <input
                    type="radio"
                    name="reportReason"
                    value={reason}
                    checked={selectedReason === reason}
                    onChange={() => setSelectedReason(reason)}
                    className="text-teal-600 focus:ring-teal-500 cursor-pointer"
                  />
                  <span>{reason}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-calm bg-teal-50/60 border border-teal-100 text-[11px] text-teal-900 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <p>
              Reports are 100% confidential. The author of the post will not know who reported it.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-canvas-border">
            <Button variant="ghost" size="sm" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="danger"
              size="sm"
              rounded="pill"
              leftIcon={<Flag className="w-3.5 h-3.5" />}
            >
              Submit Report
            </Button>
          </div>

        </form>
      )}
    </Modal>
  );
};
