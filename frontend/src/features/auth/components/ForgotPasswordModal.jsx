import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { Modal } from '../../../components/common/Modal';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';

export const ForgotPasswordModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please provide your university student email or student ID.');
      return;
    }
    setError('');
    setIsLoading(true);

    // Simulate safe API trigger
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title="Reset SafeSpace Password"
      subtitle="Enter your verified university email to receive confidential recovery instructions."
    >
      {isSubmitted ? (
        <div className="py-4 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-ink-primary">Recovery Link Dispatched</h4>
            <p className="text-xs text-ink-muted leading-relaxed max-w-sm mx-auto">
              If an active SafeSpace student account exists for <span className="font-semibold text-ink-primary">{email}</span>, a private reset link has been sent.
            </p>
          </div>
          <div className="pt-2">
            <Button variant="primary" size="sm" rounded="pill" onClick={handleReset}>
              Return to Login
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <Input
            label="College Email or Student ID"
            type="text"
            placeholder="e.g. s.verma@college.edu or 21BCS042"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            error={error}
            leftIcon={<Mail className="w-4 h-4" />}
            helperText="We will never send public notices or mention your community activity."
            autoFocus
          />

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button variant="ghost" size="sm" onClick={handleReset}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              rounded="pill"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Send Reset Link
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
