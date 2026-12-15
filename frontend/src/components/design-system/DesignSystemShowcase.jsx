import React, { useState } from 'react';
import { 
  Shield, 
  Sparkles, 
  Heart, 
  HeartHandshake, 
  Wind, 
  Smile, 
  Send, 
  Search, 
  Lock, 
  CheckCircle2, 
  HelpCircle,
  EyeOff,
  BellRing,
  Coffee,
  Sun,
  Moon,
  MessageCircle,
  PhoneCall
} from 'lucide-react';
import { Button } from '../common/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../common/Card';
import { Input } from '../common/Input';
import { Textarea } from '../common/Textarea';
import { Badge } from '../common/Badge';
import { Avatar } from '../common/Avatar';
import { AnonymousBadge, PIIGuardNotice } from '../privacy/AnonymousBadge';
import { Navbar } from '../layout/Navbar';
import { BottomNav } from '../layout/BottomNav';
import { Modal } from '../common/Modal';

export const DesignSystemShowcase = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [sampleText, setSampleText] = useState('');
  const [sampleNote, setSampleNote] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas text-ink-primary pb-28 md:pb-16">
      
      {/* 1. Real Desktop Navbar preview */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenSOS={() => setIsModalOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-12">
        
        {/* Hero Banner / Introduction */}
        <section className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="teal" icon={<Sparkles className="w-3.5 h-3.5" />}>
            SafeSpace Design System v1.0
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink-primary">
            Calm, Modern & Privacy-First Design System
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Engineered specifically for student wellbeing, psychological safety, and complete community anonymity. 
            All future SafeSpace screens will strictly adhere to these components and design tokens.
          </p>
        </section>

        {/* SECTION 1: Core Privacy Guarantee */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-teal-700" />
            <h2 className="text-xl font-bold text-ink-primary">1. Core Privacy & Anonymity Architecture</h2>
          </div>
          <PIIGuardNotice />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card variant="pastelTeal">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-teal-700" /> Community Display Rule
                </CardTitle>
                <CardDescription>
                  In public feeds, student identities are replaced with non-identifiable tokens.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white rounded-calm border border-teal-100">
                  <Avatar size="md" seed={1} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-ink-primary">Anonymous Student</span>
                      <AnonymousBadge />
                    </div>
                    <p className="text-xs text-ink-muted">Computer Science • Posted 10m ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white rounded-calm border border-teal-100">
                  <Avatar size="md" seed={3} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-ink-primary">Anonymous User</span>
                      <Badge variant="sage" size="sm">Peer Supporter</Badge>
                    </div>
                    <p className="text-xs text-ink-muted">Hostel Resident • Active now</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="subtle">
              <CardHeader>
                <CardTitle className="text-base">Strictly Prohibited Community PII</CardTitle>
                <CardDescription>
                  Elements filtered by design system guardrails before rendering.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-ink-secondary">
                  <li className="flex items-center gap-2 text-rose-700 font-medium">
                    <span className="w-2 h-2 rounded-full bg-rose-500" /> NO Real student name
                  </li>
                  <li className="flex items-center gap-2 text-rose-700 font-medium">
                    <span className="w-2 h-2 rounded-full bg-rose-500" /> NO College roll number / student ID
                  </li>
                  <li className="flex items-center gap-2 text-rose-700 font-medium">
                    <span className="w-2 h-2 rounded-full bg-rose-500" /> NO Email address or phone number
                  </li>
                  <li className="flex items-center gap-2 text-rose-700 font-medium">
                    <span className="w-2 h-2 rounded-full bg-rose-500" /> NO Real profile photos (Generic SVG only)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* SECTION 2: Color Palette */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-teal-600" />
            <h2 className="text-xl font-bold text-ink-primary">2. Color System & Contrast Hierarchy</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Primary Calm Teal */}
            <div className="safe-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800">Primary Teal</span>
                <span className="text-[10px] text-ink-muted">60% of brand</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-10 rounded-calm-sm bg-teal-700 flex items-center justify-between px-3 text-white text-xs font-semibold">
                  <span>teal-700 (High Contrast)</span>
                  <span>#0F766E</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-teal-600 flex items-center justify-between px-3 text-white text-xs font-medium">
                  <span>teal-600 (Interactive)</span>
                  <span>#0D9488</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-teal-100 flex items-center justify-between px-3 text-teal-900 text-xs font-medium">
                  <span>teal-100 (Soft Badges)</span>
                  <span>#CCFBF1</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-teal-50 flex items-center justify-between px-3 text-teal-800 text-xs font-medium border border-teal-100">
                  <span>teal-50 (Tint Wash)</span>
                  <span>#F0FDFA</span>
                </div>
              </div>
            </div>

            {/* Secondary Soothing Sage */}
            <div className="safe-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-sage-800">Secondary Sage</span>
                <span className="text-[10px] text-ink-muted">Wellness & Streaks</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-10 rounded-calm-sm bg-sage-600 flex items-center justify-between px-3 text-white text-xs font-semibold">
                  <span>sage-600</span>
                  <span>#2B9664</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-sage-500 flex items-center justify-between px-3 text-white text-xs font-medium">
                  <span>sage-500</span>
                  <span>#3BB77E</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-sage-100 flex items-center justify-between px-3 text-sage-900 text-xs font-medium">
                  <span>sage-100</span>
                  <span>#E3F7EC</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-sage-50 flex items-center justify-between px-3 text-sage-800 text-xs font-medium border border-sage-100">
                  <span>sage-50</span>
                  <span>#F2FBF6</span>
                </div>
              </div>
            </div>

            {/* Secondary Calm Lavender */}
            <div className="safe-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-lavender-700">Calm Lavender</span>
                <span className="text-[10px] text-ink-muted">Calm Room & Sleep</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-10 rounded-calm-sm bg-lavender-600 flex items-center justify-between px-3 text-white text-xs font-semibold">
                  <span>lavender-600</span>
                  <span>#8253E5</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-lavender-400 flex items-center justify-between px-3 text-white text-xs font-medium">
                  <span>lavender-400</span>
                  <span>#B89EF8</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-lavender-100 flex items-center justify-between px-3 text-lavender-800 text-xs font-medium">
                  <span>lavender-100</span>
                  <span>#F3EFFF</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-lavender-50 flex items-center justify-between px-3 text-lavender-700 text-xs font-medium border border-lavender-100">
                  <span>lavender-50</span>
                  <span>#FAF8FF</span>
                </div>
              </div>
            </div>

            {/* Canvas & Text Tokens */}
            <div className="safe-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-primary">Canvas & Ink</span>
                <span className="text-[10px] text-ink-muted">Base Layers</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-10 rounded-calm-sm bg-canvas border border-canvas-border flex items-center justify-between px-3 text-ink-primary text-xs font-semibold">
                  <span>canvas (Canvas BG)</span>
                  <span>#F5F8F7</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-white border border-canvas-border flex items-center justify-between px-3 text-ink-primary text-xs font-medium">
                  <span>surface (White Card)</span>
                  <span>#FFFFFF</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-canvas-muted flex items-center justify-between px-3 text-ink-secondary text-xs font-medium">
                  <span>canvas-muted (Pill/Tag)</span>
                  <span>#EEF4F2</span>
                </div>
                <div className="h-8 rounded-calm-sm bg-ink-primary flex items-center justify-between px-3 text-white text-xs font-medium">
                  <span>ink-primary (Deep Forest)</span>
                  <span>#132E2B</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Typography Hierarchy */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-ink-primary">3. Typography Hierarchy</h2>
          <Card>
            <CardContent className="space-y-6 pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-baseline border-b border-canvas-border/80 pb-4">
                <span className="text-xs font-bold text-ink-muted uppercase">Heading 1 (H1)</span>
                <span className="text-xs font-mono text-ink-light">32px / 2rem • SemiBold</span>
                <h1 className="sm:col-span-2 text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight">
                  How are you feeling today?
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-baseline border-b border-canvas-border/80 pb-4">
                <span className="text-xs font-bold text-ink-muted uppercase">Heading 2 (H2)</span>
                <span className="text-xs font-mono text-ink-light">24px / 1.5rem • Bold</span>
                <h2 className="sm:col-span-2 text-xl sm:text-2xl font-bold text-ink-primary tracking-tight">
                  Anonymous Community Reflections
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-baseline border-b border-canvas-border/80 pb-4">
                <span className="text-xs font-bold text-ink-muted uppercase">Heading 3 (H3)</span>
                <span className="text-xs font-mono text-ink-light">18px / 1.125rem • SemiBold</span>
                <h3 className="sm:col-span-2 text-lg font-semibold text-ink-primary">
                  4-7-8 Guided Breathing Circle
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-baseline border-b border-canvas-border/80 pb-4">
                <span className="text-xs font-bold text-ink-muted uppercase">Body Text</span>
                <span className="text-xs font-mono text-ink-light">14px / 0.875rem • Regular</span>
                <p className="sm:col-span-2 text-sm text-ink-secondary leading-relaxed">
                  SafeSpace allows university students to express concerns about exams, peer pressure, and loneliness in an entirely judgment-free, anonymous environment.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-baseline">
                <span className="text-xs font-bold text-ink-muted uppercase">Caption / Helper</span>
                <span className="text-xs font-mono text-ink-light">12px / 0.75rem • Medium</span>
                <p className="sm:col-span-2 text-xs text-ink-muted leading-relaxed">
                  Confidential session • Never shared with faculty or university administration
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* SECTION 4: Buttons & Interactive Elements */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-ink-primary">4. Button Variants & States</h2>
          <Card>
            <CardContent className="pt-6 space-y-6">
              
              {/* Primary, Secondary, Outline, Ghost */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">Action Variants</span>
                <div className="flex flex-wrap gap-3 items-center">
                  <Button variant="primary" leftIcon={<HeartHandshake className="w-4 h-4" />}>
                    Primary Teal
                  </Button>
                  <Button variant="secondary" leftIcon={<Sparkles className="w-4 h-4" />}>
                    Secondary Tint
                  </Button>
                  <Button variant="outline">
                    Outline Clean
                  </Button>
                  <Button variant="ghost">
                    Ghost Subtle
                  </Button>
                  <Button variant="sage" leftIcon={<Smile className="w-4 h-4" />}>
                    Sage Wellness
                  </Button>
                  <Button variant="lavender" leftIcon={<Wind className="w-4 h-4" />}>
                    Calm Lavender
                  </Button>
                  <Button variant="danger" leftIcon={<PhoneCall className="w-4 h-4" />}>
                    Confidential SOS
                  </Button>
                </div>
              </div>

              {/* Sizes and Roundness */}
              <div className="space-y-2 border-t border-canvas-border/80 pt-4">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">Sizes & Geometry</span>
                <div className="flex flex-wrap gap-3 items-center">
                  <Button size="sm" rounded="pill">Pill Small</Button>
                  <Button size="md" rounded="pill">Pill Medium (Standard)</Button>
                  <Button size="lg" rounded="pill">Pill Large</Button>
                  <Button size="md" rounded="default">Standard Rounded</Button>
                  <Button size="md" isLoading>Loading State</Button>
                  <Button size="md" disabled>Disabled State</Button>
                </div>
              </div>

            </CardContent>
          </Card>
        </section>

        {/* SECTION 5: Card Styles & Shadows */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-ink-primary">5. Card Styles & Subtle Elevations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Standard White Card */}
            <Card hoverable>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="teal" size="sm">Standard Card</Badge>
                  <span className="text-xs text-ink-muted">shadow-calm</span>
                </div>
                <CardTitle className="mt-2 text-base">White Surface Card</CardTitle>
                <CardDescription>
                  Clean, bright card with soft teal-tinted shadow and delicate border line.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Hover over this card to observe the gentle deceleration and elevation without aggressive bounce.
                </p>
              </CardContent>
              <CardFooter className="justify-between text-xs text-ink-muted">
                <span>Radius: 14px</span>
                <span className="text-teal-700 font-semibold">Hoverable →</span>
              </CardFooter>
            </Card>

            {/* Pastel Teal Feature Card */}
            <Card variant="pastelTeal">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="anonymous" size="sm">Feature Card</Badge>
                  <span className="text-xs text-teal-700 font-mono">bg-teal-50</span>
                </div>
                <CardTitle className="mt-2 text-base text-teal-950">Daily Affirmation Card</CardTitle>
                <CardDescription className="text-teal-800">
                  Used for highlight quotes, calm room tips, and wellbeing reminders.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-teal-900 italic font-medium">
                  "It is okay to pause and breathe. You do not have to have everything figured out right now."
                </p>
              </CardContent>
              <CardFooter className="text-xs text-teal-700">
                <span>SafeSpace Campus Companion</span>
              </CardFooter>
            </Card>

            {/* Subtle Flat Inset Card */}
            <Card variant="flat">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="neutral" size="sm">Flat Inset</Badge>
                  <span className="text-xs text-ink-muted font-mono">bg-canvas-muted</span>
                </div>
                <CardTitle className="mt-2 text-base">Muted Container</CardTitle>
                <CardDescription>
                  For nested content blocks, filter bars, and secondary grouped widgets.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-xs text-ink-secondary">
                  <div className="flex items-center justify-between bg-white p-2 rounded-calm-sm border border-canvas-border">
                    <span>Breathing Exercise</span>
                    <span className="font-semibold text-teal-700">3 mins</span>
                  </div>
                  <div className="flex items-center justify-between bg-white p-2 rounded-calm-sm border border-canvas-border">
                    <span>Sleep Soundscape</span>
                    <span className="font-semibold text-teal-700">Active</span>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </section>

        {/* SECTION 6: Form Input Styles */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-ink-primary">6. Form Input & Textarea Styles</h2>
          <Card>
            <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-4">
                <Input
                  label="Search Community Concerns"
                  placeholder="e.g. Exam stress, Hostel adjustment..."
                  leftIcon={<Search className="w-4 h-4" />}
                  value={sampleText}
                  onChange={(e) => setSampleText(e.target.value)}
                  helperText="Search topics anonymously. Your search is never tracked."
                />

                <Input
                  label="Sample Error State"
                  placeholder="Enter text..."
                  defaultValue="Invalid input example"
                  error="Please do not include personal contact details or roll numbers."
                />

                <Input
                  label="Disabled State"
                  placeholder="Immutable field"
                  disabled
                  defaultValue="Role: Anonymous Student"
                />
              </div>

              <div className="space-y-4">
                <Textarea
                  label="Express a Concern (Anonymous)"
                  placeholder="How are you feeling? What's on your mind today? Speak freely in this safe sanctuary..."
                  rows={5}
                  maxLength={300}
                  showCharCount
                  value={sampleNote}
                  onChange={(e) => setSampleNote(e.target.value)}
                  helperText="Posts are screened by PII filters before publishing."
                />
                
                <div className="flex justify-end">
                  <Button variant="primary" size="sm" rounded="pill" leftIcon={<Send className="w-3.5 h-3.5" />}>
                    Share Anonymously
                  </Button>
                </div>
              </div>

            </CardContent>
          </Card>
        </section>

        {/* SECTION 7: Badges & Tags */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-ink-primary">7. Badges, Category Chips & Status Markers</h2>
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex flex-wrap gap-2.5 items-center">
                <Badge variant="teal">#AcademicStress</Badge>
                <Badge variant="sage">#MentalWellness</Badge>
                <Badge variant="lavender">#Overthinking</Badge>
                <Badge variant="peach">#SeekingSupport</Badge>
                <Badge variant="neutral">#CampusLife</Badge>
                <Badge variant="anonymous">Anonymous Student</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* SECTION 8: Iconography Guidelines */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-ink-primary">8. Icon Style System (Lucide React)</h2>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Stroke-Based Calm Iconography</CardTitle>
              <CardDescription>
                Uniform stroke width (1.75px to 2px), round line caps, friendly round corners.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4 text-center">
                {[
                  { icon: Shield, label: 'Safety' },
                  { icon: HeartHandshake, label: 'Support' },
                  { icon: Wind, label: 'Breath' },
                  { icon: Smile, label: 'Mood' },
                  { icon: Sun, label: 'Hope' },
                  { icon: Moon, label: 'Rest' },
                  { icon: Coffee, label: 'Pause' },
                  { icon: Lock, label: 'Privacy' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-canvas-subtle rounded-calm border border-canvas-border flex flex-col items-center gap-1.5 hover:border-teal-300 transition-colors">
                    <item.icon className="w-5 h-5 text-teal-700" strokeWidth={1.8} />
                    <span className="text-[11px] font-medium text-ink-secondary">{item.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

      </main>

      {/* 9. Real Mobile Bottom Navigation preview */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenPostModal={() => setIsModalOpen(true)}
      />

      {/* Interactive Modal demonstration */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Campus Crisis & SOS Helpline"
        subtitle="Free, confidential 24/7 counseling support for students."
      >
        <div className="space-y-4 text-sm text-ink-secondary">
          <div className="p-3 rounded-calm bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            <strong>Emergency Assistance:</strong> If you or someone you know is in immediate danger, please reach out right away.
          </div>
          <div className="space-y-2">
            <div className="p-3 rounded-calm border border-canvas-border bg-white flex justify-between items-center">
              <div>
                <p className="font-bold text-ink-primary">KIRAN Mental Health Helpline</p>
                <p className="text-xs text-ink-muted">Toll-free 24/7 National Support</p>
              </div>
              <a href="tel:18005990019" className="px-3 py-1.5 rounded-calm-pill bg-teal-50 text-teal-800 font-bold text-xs border border-teal-200">
                1800-599-0019
              </a>
            </div>
            <div className="p-3 rounded-calm border border-canvas-border bg-white flex justify-between items-center">
              <div>
                <p className="font-bold text-ink-primary">Tele-MANAS</p>
                <p className="text-xs text-ink-muted">Government of India Mental Health Initiative</p>
              </div>
              <a href="tel:14416" className="px-3 py-1.5 rounded-calm-pill bg-teal-50 text-teal-800 font-bold text-xs border border-teal-200">
                14416
              </a>
            </div>
          </div>
          <div className="pt-2 flex justify-end">
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
};
