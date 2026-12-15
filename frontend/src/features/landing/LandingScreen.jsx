import React, { useState } from 'react';
import {
  Shield,
  ArrowRight,
  Sparkles,
  HeartHandshake,
  Lock,
  Wind,
  BookOpen,
  PhoneCall,
  Menu,
  X,
  Leaf,
  Cloud,
  Sun
} from 'lucide-react';
import { Button } from '../../components/common/Button';

/**
 * SafeSpace Landing Screen (Feature 01)
 *
 * Full-screen scenic mountain/nature backdrop with partial blur + translucent white/mint overlay,
 * sharp foreground typography, calm animations respecting prefers-reduced-motion,
 * and direct navigation to the existing Login and Signup flows.
 */
export const LandingScreen = ({
  onStartJourney = () => {},
  onSignUp = () => {},
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-canvas text-ink-primary selection:bg-teal-100 selection:text-teal-900 overflow-x-clip">
      {/* =========================================================
          FULL-PAGE FOREST SERENITY BACKGROUND (Partially blurred only on background)
         ========================================================= */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div
            className="absolute -inset-6 bg-cover bg-center animate-calm-bg blur-[3px]"
            style={{
              backgroundImage: `url('/images/forest-serenity-bg.svg'), linear-gradient(135deg, #DDF2E4 0%, #C6E6D2 48%, #EBF5D8 100%)`,
            }}
          />

          {/* Subtle translucent white/mint overlay keeping all foreground text & buttons crisp */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-teal-50/55 to-sage-50/70" />

          {/* Floating decorative calm orbs & nature accents */}
          <div className="absolute top-24 left-[8%] w-40 h-40 rounded-full bg-teal-200/30 blur-2xl animate-calm-float-slow" />
          <div className="absolute bottom-28 right-[10%] w-56 h-56 rounded-full bg-sage-200/35 blur-2xl animate-calm-float" />
          <div className="hidden md:flex absolute top-32 right-[14%] w-11 h-11 rounded-full bg-white/60 backdrop-blur-sm border border-teal-200/60 items-center justify-center text-teal-600/70 shadow-calm-xs animate-calm-float">
            <Leaf className="w-5 h-5" />
          </div>
          <div className="hidden md:flex absolute bottom-32 left-[12%] w-10 h-10 rounded-full bg-white/55 backdrop-blur-sm border border-sage-200/70 items-center justify-center text-sage-600/70 shadow-calm-xs animate-calm-float-slow">
            <Cloud className="w-5 h-5" />
          </div>
          <div className="hidden lg:flex absolute top-1/2 left-[6%] w-9 h-9 rounded-full bg-white/50 backdrop-blur-sm border border-peach-200/70 items-center justify-center text-peach-500/75 shadow-calm-xs animate-calm-float">
            <Sun className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* =========================================================
          HERO SECTION (Sharp foreground over full-page forest background)
         ========================================================= */}
      <section
        id="home"
        className="relative z-10 min-h-screen flex flex-col justify-between overflow-hidden"
      >

        {/* Landing Navbar (Home, About, Resources only — no top-left branding or top-right Sign Up) */}
        <header className="relative z-20 w-full">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
            <div className="flex items-center justify-center md:justify-center px-4 sm:px-6 py-2.5 rounded-calm-xl bg-white/80 backdrop-blur-md border border-white/80 shadow-calm-sm relative">
              {/* Desktop Navigation Links */}
              <nav className="hidden md:flex items-center gap-2" aria-label="Primary Navigation">
                <button
                  type="button"
                  onClick={() => scrollToSection('home')}
                  className="px-4 py-2 text-sm font-semibold text-teal-800 bg-teal-50/90 rounded-calm-pill transition-colors cursor-pointer safe-focus-ring"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="px-4 py-2 text-sm font-medium text-ink-secondary hover:text-ink-primary hover:bg-canvas-muted/80 rounded-calm-pill transition-colors cursor-pointer safe-focus-ring"
                >
                  About
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('resources')}
                  className="px-4 py-2 text-sm font-medium text-ink-secondary hover:text-ink-primary hover:bg-canvas-muted/80 rounded-calm-pill transition-colors cursor-pointer safe-focus-ring"
                >
                  Resources
                </button>
              </nav>

              {/* Mobile Menu Trigger */}
              <div className="md:hidden w-full flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className="p-2 rounded-calm bg-canvas-muted/80 text-ink-primary hover:bg-teal-50 transition-colors cursor-pointer safe-focus-ring"
                  aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileMenuOpen && (
              <nav
                className="md:hidden mt-2 p-3 rounded-calm-lg bg-white/95 backdrop-blur-md border border-canvas-border shadow-calm flex flex-col gap-1.5"
                aria-label="Mobile Navigation"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('home')}
                  className="w-full text-left px-3.5 py-2.5 rounded-calm text-sm font-semibold text-teal-800 bg-teal-50"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="w-full text-left px-3.5 py-2.5 rounded-calm text-sm font-medium text-ink-secondary hover:bg-canvas-muted"
                >
                  About
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('resources')}
                  className="w-full text-left px-3.5 py-2.5 rounded-calm text-sm font-medium text-ink-secondary hover:bg-canvas-muted"
                >
                  Resources
                </button>
              </nav>
            )}
          </div>
        </header>

        {/* Sharp Foreground Hero Content */}
        <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
            {/* Reassuring Sanctuary Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-calm-pill bg-white/85 backdrop-blur-sm border border-teal-200/80 shadow-calm-xs animate-calm-fade-up">
              <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
              <span className="text-xs font-semibold text-teal-800 tracking-wide">
                Private, Anonymous &amp; Judgment-Free
              </span>
            </div>

            {/* Hero Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink-primary tracking-tight leading-[1.12] font-sans animate-calm-fade-up-delay-1">
              Find Your Space.{' '}
              <span className="text-teal-700">Find Your Peace.</span>
            </h1>

            {/* Description */}
            <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-ink-secondary leading-relaxed font-medium animate-calm-fade-up-delay-2">
              A safe space to express yourself, connect with others, and take care of your wellbeing.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 animate-calm-fade-up-delay-3">
              <Button
                variant="primary"
                size="lg"
                rounded="pill"
                onClick={onStartJourney}
                rightIcon={<ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />}
                className="group px-8 py-4 text-base font-bold shadow-calm hover:shadow-calm-hover hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto"
              >
                Start Your Journey
              </Button>

              <Button
                variant="outline"
                size="lg"
                rounded="pill"
                onClick={onSignUp}
                className="bg-white/90 hover:bg-white px-7 py-4 text-base font-semibold text-teal-800 border-teal-200/90 hover:border-teal-300 hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto"
              >
                Create Free Account
              </Button>
            </div>

            {/* Subtle Trust Indicators */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-ink-secondary font-medium animate-calm-fade-up-delay-3">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-teal-700" />
                Zero PII in Community
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-sage-600" />
                Peer Support
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-teal-600" />
                Guided Calm Tools
              </span>
            </div>
          </div>
        </main>

        {/* Bottom Scroll Cue */}
        <div className="relative z-10 pb-6 text-center">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="text-xs font-semibold text-teal-800/80 hover:text-teal-900 px-4 py-1.5 rounded-calm-pill bg-white/60 hover:bg-white/85 border border-white/70 transition-all cursor-pointer safe-focus-ring"
          >
            Learn how SafeSpace protects your peace ↓
          </button>
        </div>
      </section>

      {/* =========================================================
          ABOUT SECTION
         ========================================================= */}
      <section
        id="about"
        className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-canvas-subtle/82 backdrop-blur-sm border-t border-canvas-border/80"
      >
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-calm-pill border border-teal-200/80">
              About SafeSpace
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight">
              Built for quiet reflection and genuine peer care
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Whether you are navigating study pressure, sleepless nights, or big life transitions, SafeSpace offers a calm, private corner away from noisy social feeds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="safe-card-hover p-6 space-y-3">
              <div className="w-11 h-11 rounded-calm bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-ink-primary">
                Anonymous by Design
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Share honestly without exposing your real name, roll number, or email. Your personal space stays completely yours.
              </p>
            </div>

            <div className="safe-card-hover p-6 space-y-3">
              <div className="w-11 h-11 rounded-calm bg-sage-50 border border-sage-200/80 flex items-center justify-center text-sage-600">
                <Wind className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-ink-primary">
                Calm Room &amp; Check-ins
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Pause with ambient soundscapes, guided breathing, gratitude prompts, and gentle daily mood check-ins at your own pace.
              </p>
            </div>

            <div className="safe-card-hover p-6 space-y-3">
              <div className="w-11 h-11 rounded-calm bg-lavender-50 border border-lavender-200/80 flex items-center justify-center text-lavender-600">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-ink-primary">
                Supportive Community
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Connect with peers who understand what you are going through—without algorithms, follower counts, or judgment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          RESOURCES SECTION
         ========================================================= */}
      <section
        id="resources"
        className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-canvas/82 backdrop-blur-sm border-t border-canvas-border/80"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-sage-700 bg-sage-50 px-3 py-1 rounded-calm-pill border border-sage-200/80">
                Wellbeing Resources
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight">
                Tools &amp; support whenever you need them
              </h2>
            </div>
            <Button
              variant="secondary"
              size="md"
              rounded="pill"
              onClick={onStartJourney}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Sign In to Explore
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="safe-card p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-calm bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-ink-primary">
                  Guided Reflections &amp; Mood Journaling
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Track emotional patterns over days and weeks in a private, non-clinical log designed to build gentle self-awareness.
                </p>
              </div>
            </div>

            <div className="safe-card p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-calm bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-700 shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-ink-primary">
                  24/7 Confidential Helpline Access
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Immediate, confidential crisis and helpline numbers (including KIRAN 1800-599-0019) are always one tap away inside SafeSpace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-canvas-surface/88 backdrop-blur-sm border-t border-canvas-border/80 py-8 px-4 sm:px-6 text-center text-xs text-ink-muted">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-medium text-ink-secondary">
            SafeSpace • Private Wellbeing Sanctuary
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onStartJourney}
              className="text-teal-700 hover:text-teal-900 font-semibold hover:underline cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              onClick={onSignUp}
              className="text-teal-700 hover:text-teal-900 font-semibold hover:underline cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
