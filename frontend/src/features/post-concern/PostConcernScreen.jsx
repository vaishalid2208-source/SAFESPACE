import React, { useState } from 'react';
import { 
  ShieldCheck, 
  EyeOff, 
  Send, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Lock,
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { BottomNav } from '../../components/layout/BottomNav';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Avatar } from '../../components/common/Avatar';

/**
 * SafeSpace - Post a Concern Page
 * 
 * CORE PRIVACY:
 * Every post is strictly anonymous. No real name, username, roll number,
 * or email is ever collected or displayed.
 * 
 * FLASK BACKEND READINESS:
 * The form gathers a clean JSON payload ready for Python Flask API endpoints
 * (e.g. for NLP sentiment analysis, distress level detection, or topic modeling).
 */
export const PostConcernScreen = ({ 
  onBack,
  onBackToHome = () => {},
  onNavigateToCommunity = () => {},
  onNavigate = () => {},
}) => {
  // 1. STATE VARIABLES (Simple React useState hooks)
  const [selectedCategory, setSelectedCategory] = useState('Academics');
  const [concernText, setConcernText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Character limit for the text area
  const MAX_CHARACTERS = 600;

  // Available categories requested
  const categories = [
    'Academics',
    'Career',
    'Family',
    'Relationships',
    'Stress',
    'Other',
  ];

  // 2. TEXT CHANGE HANDLER with Character Counter
  const handleTextChange = (e) => {
    const input = e.target.value;
    if (input.length <= MAX_CHARACTERS) {
      setConcernText(input);
      if (errorMessage) setErrorMessage('');
    }
  };

  // 3. FORM SUBMISSION (Ready to connect with a Python / Flask NLP API)
  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic Validation: Ensure the user typed something
    if (!concernText.trim()) {
      setErrorMessage('Please write a few words about what is on your mind.');
      return;
    }

    if (concernText.trim().length < 10) {
      setErrorMessage('Please write at least 10 characters so peers can understand your thoughts.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    /**
     * FLASK API PAYLOAD
     * In the future, you will send this exact object to your Flask backend:
     * 
     * fetch('http://127.0.0.1:5000/api/analyze-concern', {
     *   method: 'POST',
     *   headers: { 'Content-Type': 'application/json' },
     *   body: JSON.stringify(flaskPayload)
     * })
     */
    const flaskPayload = {
      category: selectedCategory,
      text: concernText.trim(),
      author: 'Anonymous Student', // Never real name
      timestamp: new Date().toISOString(),
      // Ready for your Data Science NLP pipeline:
      // sentiment: null, (to be calculated by Python model)
      // toxicity_score: null, (to be calculated by Python model)
    };

    console.log('Sending payload to Flask API (simulation):', flaskPayload);

    // Simulate network delay for realistic feel
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  // Reset form to write another concern
  const handleReset = () => {
    setConcernText('');
    setSelectedCategory('Academics');
    setIsSubmitted(false);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900 pb-28 md:pb-16">
      
      {/* Top Navbar */}
      <Navbar
        activeTab="post"
        onBack={onBack || onBackToHome}
        onTabChange={(tab) => {
          if (tab === 'home') onBackToHome();
          else if (tab === 'community') onNavigateToCommunity();
          else onNavigate(tab);
        }}
      />

      {/* Main Form Container */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6">
        
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack || onBackToHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-950 transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back</span>
        </button>

        {/* SUCCESS STATE CARD (Shown after submission) */}
        {isSubmitted ? (
          <Card className="border border-teal-200/80 bg-white p-6 sm:p-10 text-center shadow-calm animate-in fade-in duration-200">
            <div className="w-14 h-14 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-ink-primary">
              Your concern has been shared
            </h2>
            
            <p className="text-sm text-ink-muted max-w-md mx-auto mt-2 leading-relaxed">
              Your post has been published to the student sanctuary as <span className="font-semibold text-teal-900 underline">Anonymous Student</span>. Your real identity, email, and roll number were never recorded.
            </p>

            {/* Quick Actions Post-Submit */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                variant="primary"
                size="md"
                rounded="pill"
                onClick={onNavigateToCommunity}
              >
                View in Community Feed
              </Button>

              <Button
                variant="outline"
                size="md"
                rounded="pill"
                onClick={handleReset}
              >
                Share Another Concern
              </Button>
            </div>
          </Card>
        ) : (
          /* MAIN FORM CARD */
          <Card className="border border-canvas-border bg-white shadow-calm p-6 sm:p-8 space-y-6 text-left">
            
            {/* Header: Exact Requested Heading & Subtitle */}
            <div className="space-y-1 pb-4 border-b border-canvas-border/70">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary">
                What would you like to share?
              </h1>
              <p className="text-sm font-medium text-teal-700 flex items-center gap-1.5">
                <EyeOff className="w-4 h-4 text-teal-600" />
                Your identity will remain anonymous.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* 1. Category Selection */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-secondary">
                  Choose a Category
                </label>
                
                {/* Clean, readable buttons for each category */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => {
                    const isSelected = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`text-xs sm:text-sm px-4 py-2 rounded-calm-pill font-semibold transition-all duration-150 cursor-pointer select-none ${
                          isSelected
                            ? 'bg-teal-700 text-white shadow-calm-xs scale-[1.02]'
                            : 'bg-canvas-muted text-ink-secondary hover:bg-canvas-border hover:text-ink-primary border border-canvas-border/60'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Large Text Area with Placeholder */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-secondary">
                  Your Thoughts
                </label>

                <div className="relative">
                  <textarea
                    rows={6}
                    value={concernText}
                    onChange={handleTextChange}
                    placeholder="Share your thoughts..."
                    className="w-full bg-white rounded-calm border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 p-4 text-sm text-ink-primary placeholder-ink-light transition-all outline-none resize-y leading-relaxed"
                  />
                </div>

                {/* Character Counter & Helper Row */}
                <div className="flex items-center justify-between text-xs text-ink-muted pt-1">
                  <span>Take your time. Speak without judgment.</span>
                  <span className={`font-mono font-medium ${
                    concernText.length > MAX_CHARACTERS - 50 ? 'text-amber-600 font-bold' : ''
                  }`}>
                    {concernText.length} / {MAX_CHARACTERS}
                  </span>
                </div>

                {/* Error message display if empty */}
                {errorMessage && (
                  <p className="text-xs text-rose-600 font-semibold flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>{errorMessage}</span>
                  </p>
                )}
              </div>

              {/* 3. Anonymous Posting Indicator */}
              <div className="flex items-center justify-between p-3.5 rounded-calm bg-teal-50/70 border border-teal-200/80">
                <div className="flex items-center gap-3">
                  <Avatar size="sm" seed={2} />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-ink-primary">
                        Posted anonymously
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-100 text-teal-900 text-[10px] font-bold">
                        <ShieldCheck className="w-3 h-3 text-teal-700" />
                        Safe
                      </span>
                    </div>
                    <p className="text-[11px] text-teal-800">
                      Author displayed as "Anonymous Student"
                    </p>
                  </div>
                </div>

                <Lock className="w-4 h-4 text-teal-700" />
              </div>

              {/* 4. Small Privacy Note */}
              <div className="p-3 rounded-calm bg-canvas-muted text-xs text-ink-muted leading-relaxed flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <p>
                  <strong>Privacy Note:</strong> Your name, college roll number, and email are never attached to this concern. Your post is completely disconnected from your identity.
                </p>
              </div>

              {/* 5. Primary Button: Share Concern */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  rounded="pill"
                  isLoading={isSubmitting}
                  rightIcon={<Send className="w-4 h-4" />}
                  className="w-full text-sm font-bold tracking-wide"
                >
                  Share Concern
                </Button>
              </div>

            </form>
          </Card>
        )}

      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeTab="post"
        onTabChange={(tab) => {
          if (tab === 'home') onBackToHome();
          if (tab === 'community') onNavigateToCommunity();
        }}
        onOpenPostModal={() => {
          // Already on post page
        }}
      />

    </div>
  );
};
