import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  ShieldCheck, 
  Lock, 
  EyeOff, 
  Bell, 
  ArrowLeft, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  Info,
  RotateCcw
} from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { BottomNav } from '../../components/layout/BottomNav';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';

// Storage key constant
const STORAGE_KEY = 'safespace_privacy_settings';

// Default privacy configurations
// Note: Anonymous Mode is strictly TRUE (ON) by default as per SafeSpace safety standards
const DEFAULT_SETTINGS = {
  anonymousMode: true,          // Anonymous Mode: ON by default
  hidePersonalInfo: true,       // Hide Personal Information: ON by default
  notificationPreferences: false, // Notification Preferences: OFF by default
};

/**
 * PrivacySettingsScreen Component
 * 
 * Provides interactive privacy controls and localStorage persistence.
 * Guarantees zero-exposure of student identities and preserves settings on page refresh.
 */
export const PrivacySettingsScreen = ({
  onBack = () => {},
  onNavigate = () => {},
}) => {
  // 1. Settings state initialized from localStorage
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          anonymousMode: parsed.anonymousMode !== undefined ? parsed.anonymousMode : DEFAULT_SETTINGS.anonymousMode,
          hidePersonalInfo: parsed.hidePersonalInfo !== undefined ? parsed.hidePersonalInfo : DEFAULT_SETTINGS.hidePersonalInfo,
          notificationPreferences: parsed.notificationPreferences !== undefined ? parsed.notificationPreferences : DEFAULT_SETTINGS.notificationPreferences,
        };
      }
    } catch (error) {
      console.warn('Unable to load settings from localStorage:', error);
    }
    return DEFAULT_SETTINGS;
  });

  // 2. Feedback notification state
  const [saveStatus, setSaveStatus] = useState({ show: false, message: '', type: 'success' });
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Toggle handlers
  const handleToggle = (key) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      setHasUnsavedChanges(true);
      return updated;
    });
  };

  // Save to localStorage
  const handleSaveSettings = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setHasUnsavedChanges(false);
      setSaveStatus({
        show: true,
        message: 'Your privacy preferences have been saved securely to local storage.',
        type: 'success',
      });
      setTimeout(() => {
        setSaveStatus({ show: false, message: '', type: 'success' });
      }, 4000);
    } catch (error) {
      console.error('Failed to save settings:', error);
      setSaveStatus({
        show: true,
        message: 'Could not save settings. Please check your browser storage permissions.',
        type: 'error',
      });
    }
  };

  // Reset to default settings
  const handleResetDefaults = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SETTINGS));
      setHasUnsavedChanges(false);
      setSaveStatus({
        show: true,
        message: 'Reset to recommended SafeSpace defaults (Anonymous Mode ON).',
        type: 'success',
      });
      setTimeout(() => {
        setSaveStatus({ show: false, message: '', type: 'success' });
      }, 4000);
    } catch (error) {
      console.error('Failed to reset settings:', error);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900 pb-28 md:pb-16">
      
      {/* 1. Desktop Top Navbar */}
      <Navbar
        activeTab="privacy-settings"
        onBack={onBack}
        onTabChange={(tab) => {
          if (tab === 'home') onNavigate('home');
          else if (tab === 'privacy-settings' || tab === 'profile') {
            // Already here
          } else {
            onNavigate(tab);
          }
        }}
      />

      {/* 2. Main Settings Container */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6 text-left">
        
        {/* Top Navigation Row: Back Button */}
        <div className="flex items-center justify-between gap-4">
          <Button
            variant="outline"
            size="sm"
            rounded="pill"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            onClick={onBack}
            className="text-ink-secondary hover:text-ink-primary"
          >
            Back
          </Button>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
              Identity Protected
            </span>
          </div>
        </div>

        {/* Page Header */}
        <div className="space-y-1.5 pb-4 border-b border-canvas-border/80">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary font-sans">
              Privacy & Settings
            </h1>
            <Badge variant="teal" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
              100% Student Sanctuary
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
            Manage your personal data visibility, peer interaction privacy, and notifications. Changes persist across browser sessions.
          </p>
        </div>

        {/* Status Toast / Alert Banner */}
        {saveStatus.show && (
          <div
            className={`p-4 rounded-calm border flex items-center justify-between gap-3 text-sm transition-all duration-300 animate-in fade-in slide-in-from-top-2 ${
              saveStatus.type === 'success'
                ? 'bg-teal-50 border-teal-200 text-teal-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {saveStatus.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
              )}
              <span className="font-medium text-xs sm:text-sm">{saveStatus.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setSaveStatus({ show: false, message: '', type: 'success' })}
              className="text-xs font-bold underline hover:opacity-80 ml-2"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Section 1: Privacy Controls Card */}
        <Card className="space-y-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                  <Lock className="w-4 h-4 text-teal-700" />
                  Your Anonymity & Data Controls
                </CardTitle>
                <CardDescription className="text-xs mt-1">
                  Adjust how you participate in discussion feeds and peer support.
                </CardDescription>
              </div>
              {hasUnsavedChanges && (
                <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  Unsaved Changes
                </span>
              )}
            </div>
          </CardHeader>

          <CardContent className="space-y-6 divide-y divide-canvas-border/80">
            
            {/* 1. Anonymous Mode Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="space-y-1 max-w-md">
                <div className="flex items-center gap-2">
                  <label htmlFor="toggle-anonymous-mode" className="text-sm font-bold text-ink-primary cursor-pointer">
                    Anonymous Mode
                  </label>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      settings.anonymousMode
                        ? 'bg-teal-100 text-teal-900 border-teal-300'
                        : 'bg-canvas-muted text-ink-muted border-canvas-border'
                    }`}
                  >
                    {settings.anonymousMode ? 'ON (Default)' : 'OFF'}
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Permanently conceals your college identity. When active, you are displayed exclusively as an abstract <strong>Anonymous Student</strong> token across all community posts and comments.
                </p>
              </div>

              {/* Accessible Switch Toggle */}
              <button
                id="toggle-anonymous-mode"
                type="button"
                role="switch"
                aria-checked={settings.anonymousMode}
                onClick={() => handleToggle('anonymousMode')}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out safe-focus-ring ${
                  settings.anonymousMode ? 'bg-teal-700' : 'bg-slate-300'
                }`}
              >
                <span className="sr-only">Toggle Anonymous Mode</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    settings.anonymousMode ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* 2. Hide Personal Information Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6">
              <div className="space-y-1 max-w-md">
                <div className="flex items-center gap-2">
                  <label htmlFor="toggle-hide-personal" className="text-sm font-bold text-ink-primary cursor-pointer">
                    Hide Personal Information
                  </label>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      settings.hidePersonalInfo
                        ? 'bg-teal-100 text-teal-900 border-teal-300'
                        : 'bg-canvas-muted text-ink-muted border-canvas-border'
                    }`}
                  >
                    {settings.hidePersonalInfo ? 'ON' : 'OFF'}
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Automatic PII guard. When active, SafeSpace scans your concern text and automatically prevents phone numbers, college roll numbers, and personal emails from being posted.
                </p>
              </div>

              {/* Accessible Switch Toggle */}
              <button
                id="toggle-hide-personal"
                type="button"
                role="switch"
                aria-checked={settings.hidePersonalInfo}
                onClick={() => handleToggle('hidePersonalInfo')}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out safe-focus-ring ${
                  settings.hidePersonalInfo ? 'bg-teal-700' : 'bg-slate-300'
                }`}
              >
                <span className="sr-only">Toggle Hide Personal Information</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    settings.hidePersonalInfo ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* 3. Notification Preferences Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6">
              <div className="space-y-1 max-w-md">
                <div className="flex items-center gap-2">
                  <label htmlFor="toggle-notifications" className="text-sm font-bold text-ink-primary cursor-pointer">
                    Notification Preferences
                  </label>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      settings.notificationPreferences
                        ? 'bg-teal-100 text-teal-900 border-teal-300'
                        : 'bg-canvas-muted text-ink-muted border-canvas-border'
                    }`}
                  >
                    {settings.notificationPreferences ? 'ON' : 'OFF'}
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Receive friendly alerts when peers send supportive reactions or constructive advice to your concerns and community topics.
                </p>
              </div>

              {/* Accessible Switch Toggle */}
              <button
                id="toggle-notifications"
                type="button"
                role="switch"
                aria-checked={settings.notificationPreferences}
                onClick={() => handleToggle('notificationPreferences')}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out safe-focus-ring ${
                  settings.notificationPreferences ? 'bg-teal-700' : 'bg-slate-300'
                }`}
              >
                <span className="sr-only">Toggle Notification Preferences</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    settings.notificationPreferences ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

          </CardContent>

          {/* Action Row */}
          <CardFooter className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-canvas-border/80">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="text-xs text-ink-muted hover:text-ink-primary flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to Defaults
            </button>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={onBack}
                className="flex-1 sm:flex-none"
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Save className="w-4 h-4" />}
                onClick={handleSaveSettings}
                className="flex-1 sm:flex-none shadow-calm-sm"
              >
                Save Settings
              </Button>
            </div>
          </CardFooter>
        </Card>

        {/* Section 2: Community Privacy Guarantee */}
        <Card variant="pastelTeal" className="p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-calm bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-calm-xs">
              <Shield className="w-5 h-5 text-teal-100" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-teal-950 flex items-center gap-2">
                Community Privacy Architecture
              </h3>
              <p className="text-xs text-teal-900/80 leading-relaxed">
                SafeSpace is designed from the ground up for strict psychological safety. Here is how your privacy is protected at every touchpoint:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
            
            <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-calm border border-teal-200/60 space-y-1">
              <div className="flex items-center gap-1.5 text-teal-900 font-bold text-xs">
                <EyeOff className="w-3.5 h-3.5 text-teal-700" />
                Zero-Identity Logs
              </div>
              <p className="text-[11px] text-ink-muted leading-relaxed">
                Roll numbers, institutional emails, and student records are never stored with or linked to your posts.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-calm border border-teal-200/60 space-y-1">
              <div className="flex items-center gap-1.5 text-teal-900 font-bold text-xs">
                <Sparkles className="w-3.5 h-3.5 text-teal-700" />
                Abstract Avatars
              </div>
              <p className="text-[11px] text-ink-muted leading-relaxed">
                Only abstract geometric and nature tokens are displayed. Real user photos are forbidden across the sanctuary.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-calm border border-teal-200/60 space-y-1">
              <div className="flex items-center gap-1.5 text-teal-900 font-bold text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
                Safe Peer Harbor
              </div>
              <p className="text-[11px] text-ink-muted leading-relaxed">
                Share academic hurdles or stress freely without social anxiety, judgment, or grading penalties.
              </p>
            </div>

          </div>
        </Card>

      </main>

      {/* 3. Mobile Bottom Navigation */}
      <BottomNav
        activeTab="profile"
        onTabChange={(tab) => {
          if (tab === 'home') onNavigate('home');
          else onNavigate(tab);
        }}
      />

    </div>
  );
};
