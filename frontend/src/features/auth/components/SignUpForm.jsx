import React, { useState } from 'react';
import { Mail, Lock, Shield, Eye, EyeOff, Sparkles, Check, ArrowRight, RefreshCw } from 'lucide-react';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import { Avatar } from '../../../components/common/Avatar';
import { Badge } from '../../../components/common/Badge';

export const SignUpForm = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    collegeEmail: '',
    collegeId: '',
    password: '',
    confirmPassword: '',
    agreedToSanctuaryCode: false,
  });

  const [avatarSeed, setAvatarSeed] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleShuffleAvatar = () => {
    setAvatarSeed(prev => (prev + 1) % 5);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.collegeEmail.trim()) {
      newErrors.collegeEmail = 'College email is required for university membership.';
    } else if (!formData.collegeEmail.includes('@')) {
      newErrors.collegeEmail = 'Please provide a valid institutional email.';
    }

    if (!formData.collegeId.trim()) {
      newErrors.collegeId = 'College Roll No or Student ID is required for verification.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.agreedToSanctuaryCode) {
      newErrors.agreedToSanctuaryCode = 'Please accept the community kindness & privacy code.';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setErrors({});

    // Simulate account creation
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      {isSuccess && (
        <div className="p-4 rounded-calm bg-teal-50 border border-teal-200 text-teal-900 text-xs space-y-2.5">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Shield className="w-4 h-4 text-teal-600 shrink-0" />
            <span>Anonymous account created!</span>
          </div>
          <p className="text-ink-secondary leading-relaxed">
            Your student sanctuary profile is ready. Sign in to start your daily check-in.
          </p>
          <Button
            type="button"
            variant="primary"
            size="sm"
            rounded="pill"
            onClick={onSwitchToLogin}
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          >
            Continue to Sign In
          </Button>
        </div>
      )}
      
      {/* Live Anonymous Persona Preview */}
      <div className="p-3.5 rounded-calm bg-teal-50/70 border border-teal-200/80 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-900 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            Your Anonymous Community Persona
          </span>
          <button
            type="button"
            onClick={handleShuffleAvatar}
            className="text-[11px] text-teal-700 hover:text-teal-900 font-semibold flex items-center gap-1 hover:underline"
            title="Generate a new calm avatar token"
          >
            <RefreshCw className="w-3 h-3" /> Change Symbol
          </button>
        </div>

        <div className="flex items-center gap-3 p-2.5 bg-white rounded-calm border border-teal-100 shadow-calm-xs">
          <Avatar size="md" seed={avatarSeed} />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-ink-primary">Anonymous Student</span>
              <Badge variant="teal" size="sm">Shielded</Badge>
            </div>
            <p className="text-[11px] text-ink-muted">
              Peers will only see this symbol & title. Your real name & roll no are never disclosed.
            </p>
          </div>
        </div>
      </div>

      {/* College Institutional Email */}
      <Input
        label="College / University Email"
        name="collegeEmail"
        type="email"
        placeholder="student@university.edu"
        value={formData.collegeEmail}
        onChange={handleChange}
        error={errors.collegeEmail}
        leftIcon={<Mail className="w-4 h-4" />}
        helperText="Enforces closed-campus trust. Never visible to other students."
        required
      />

      {/* College Roll Number / Student ID */}
      <Input
        label="College Roll No. / Student ID"
        name="collegeId"
        type="text"
        placeholder="e.g. 2024CS042"
        value={formData.collegeId}
        onChange={handleChange}
        error={errors.collegeId}
        leftIcon={<Shield className="w-4 h-4" />}
        helperText="Strictly encrypted. Used solely to confirm unique student enrollment."
        required
      />

      {/* Passwords */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="Password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Min. 6 chars"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          leftIcon={<Lock className="w-4 h-4" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="focus:outline-none hover:text-ink-primary transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="w-4 h-4 text-ink-muted" /> : <Eye className="w-4 h-4 text-ink-muted" />}
            </button>
          }
          required
        />

        <Input
          label="Confirm Password"
          name="confirmPassword"
          type={showPassword ? 'text' : 'password'}
          placeholder="Re-type password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          leftIcon={<Lock className="w-4 h-4" />}
          required
        />
      </div>

      {/* Agreement Checkbox */}
      <div className="space-y-1">
        <label className="flex items-start gap-2.5 text-xs text-ink-secondary cursor-pointer select-none pt-1">
          <input
            type="checkbox"
            name="agreedToSanctuaryCode"
            checked={formData.agreedToSanctuaryCode}
            onChange={handleChange}
            className="w-4 h-4 mt-0.5 rounded text-teal-600 border-canvas-border focus:ring-teal-500 focus:ring-offset-0 cursor-pointer"
          />
          <span className="leading-relaxed">
            I pledge to uphold the <strong>SafeSpace Kindness Code</strong>: maintaining empathy, supporting peers, and respecting community anonymity.
          </span>
        </label>
        {errors.agreedToSanctuaryCode && (
          <p className="text-xs text-rose-600 font-medium pl-6">
            {errors.agreedToSanctuaryCode}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          rounded="pill"
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="w-full text-sm font-semibold tracking-wide"
        >
          Create Anonymous Account
        </Button>
      </div>

      {/* Switch to Login */}
      <div className="text-center pt-2">
        <p className="text-xs text-ink-muted">
          Already registered your student credentials?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-teal-700 hover:text-teal-900 font-bold hover:underline focus:outline-none"
          >
            Sign In Here
          </button>
        </p>
      </div>

    </form>
  );
};
