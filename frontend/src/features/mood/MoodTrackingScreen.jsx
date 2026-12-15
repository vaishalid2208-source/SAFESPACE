import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Sparkles, 
  Calendar, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  Check, 
  ShieldCheck, 
  Wind, 
  RefreshCw,
  Plus,
  Tag
} from 'lucide-react';
import { BottomNav } from '../../components/layout/BottomNav';
import { BackButton } from '../../components/common/BackButton';
import { MoodChart } from './components/MoodChart';
import { MonthlyMoodCalendar } from './components/MonthlyMoodCalendar';
import { MoodInsights } from './components/MoodInsights';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { 
  MOOD_DEFINITIONS, 
  INITIAL_WEEKLY_DATA, 
  INITIAL_MONTHLY_DATA, 
  INITIAL_DAILY_DATA,
  fetchMoodHistory 
} from './services/moodService';

/**
 * MoodTrackingScreen Component
 * 
 * CORE REQUIREMENTS:
 * - "How are you feeling today?" (Very Low, Low, Okay, Good, Great)
 * - Today's mood display
 * - Weekly mood history (with line/bar chart ready for API data)
 * - Monthly view (calendar rhythm matrix)
 * - Basic insights (non-clinical, supportive wellbeing)
 * - Strict non-diagnostic framing avoiding medical claims
 */
export const MoodTrackingScreen = ({
  onBack,
  onBackToHome = () => {},
  onNavigateToCommunity = () => {},
  onNavigateToCalmRoom = () => {},
  onOpenPostConcern = () => {},
  onNavigate = () => {},
}) => {
  // Time range tab: 'daily' | 'weekly' | 'monthly'
  const [timeRange, setTimeRange] = useState('weekly');
  const [chartType, setChartType] = useState('line'); // 'line' | 'bar'

  // Selected mood state
  const [selectedMoodId, setSelectedMoodId] = useState('okay');
  const [selectedTags, setSelectedTags] = useState(['Sleep', 'Studies']);
  const [moodNote, setMoodNote] = useState('');
  const [isLoggedToday, setIsLoggedToday] = useState(true);
  const [feedbackBanner, setFeedbackBanner] = useState('');

  // Historical data state (ready for API integration)
  const [weeklyData, setWeeklyData] = useState(INITIAL_WEEKLY_DATA);
  const [monthlyData, setMonthlyData] = useState(INITIAL_MONTHLY_DATA);
  const [dailyData, setDailyData] = useState(INITIAL_DAILY_DATA);
  const [isLoading, setIsLoading] = useState(false);

  // Available tags for context
  const availableTags = ['Sleep', 'Studies', 'Placements', 'Exercise', 'Hostel', 'Friends', 'Family'];

  // Current mood object
  const currentMoodObj = MOOD_DEFINITIONS.find((m) => m.id === selectedMoodId) || MOOD_DEFINITIONS[2];

  // Handle logging a new mood
  const handleLogMood = (moodId) => {
    setSelectedMoodId(moodId);
    setIsLoggedToday(true);

    const targetMood = MOOD_DEFINITIONS.find((m) => m.id === moodId) || MOOD_DEFINITIONS[2];

    // Update Sunday (today's) data point in weekly data
    setWeeklyData((prev) =>
      prev.map((item, idx) =>
        idx === prev.length - 1
          ? { ...item, value: targetMood.level, mood: targetMood.label, note: moodNote || item.note }
          : item
      )
    );

    setFeedbackBanner(`Logged "${targetMood.label}" for today. Saved privately to your log.`);
    setTimeout(() => setFeedbackBanner(''), 4000);
  };

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900 pb-28 md:pb-16">
      
      {/* Standalone Top-Left Back Arrow (No top navigation headers on Mood Tracking) */}
      <BackButton
        onClick={onBack || onBackToHome}
        className="fixed top-4 left-4 z-40"
      />

      {/* 2. Main Page Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-16 xl:pt-8 space-y-6 sm:space-y-8 text-left">
        
        {/* Header: Title & Time Range Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-canvas-border/80">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary font-sans">
                Mood Tracking
              </h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                Private Journal
              </span>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted">
              Observe your emotional rhythm and personal balance with gentle, non-judgmental awareness.
            </p>
          </div>

          {/* Time Range Selector Tabs (Daily, Weekly, Monthly) */}
          <div className="p-1 rounded-calm-pill bg-canvas-muted border border-canvas-border flex items-center self-start sm:self-auto shadow-calm-xs">
            <button
              type="button"
              onClick={() => setTimeRange('daily')}
              className={`px-3.5 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
                timeRange === 'daily'
                  ? 'bg-white text-teal-900 shadow-calm-xs'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Daily
            </button>
            <button
              type="button"
              onClick={() => setTimeRange('weekly')}
              className={`px-3.5 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
                timeRange === 'weekly'
                  ? 'bg-white text-teal-900 shadow-calm-xs'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Weekly
            </button>
            <button
              type="button"
              onClick={() => setTimeRange('monthly')}
              className={`px-3.5 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
                timeRange === 'monthly'
                  ? 'bg-white text-teal-900 shadow-calm-xs'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Temporary Feedback Notification */}
        {feedbackBanner && (
          <div className="p-3.5 rounded-calm bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="font-semibold">{feedbackBanner}</span>
          </div>
        )}

        {/* 3. SECTION: "HOW ARE YOU FEELING TODAY?" */}
        <section className="bg-white rounded-calm-xl border border-canvas-border shadow-calm p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-ink-primary">
                How are you feeling today?
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                Select the option that best reflects your current state right now.
              </p>
            </div>

            {isLoggedToday && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200/80 self-start sm:self-auto">
                <Check className="w-3.5 h-3.5 text-teal-600" />
                Logged for Today
              </span>
            )}
          </div>

          {/* 5 Mood Selector Buttons (Difficult, Low, Okay, Good, Great) */}
          <div className="grid grid-cols-5 gap-2 sm:gap-3.5">
            {MOOD_DEFINITIONS.map((m) => {
              const isSelected = selectedMoodId === m.id;

              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleLogMood(m.id)}
                  className={`flex flex-col items-center justify-center py-3.5 sm:py-5 px-1 rounded-calm-lg transition-all duration-200 border cursor-pointer select-none ${
                    isSelected
                      ? `${m.bg} shadow-calm scale-[1.03] font-bold ring-2 ring-teal-500/30`
                      : 'bg-canvas-subtle hover:bg-canvas-muted border-canvas-border text-ink-secondary hover:text-ink-primary'
                  }`}
                  aria-pressed={isSelected}
                >
                  <span className="text-2xl sm:text-3xl mb-1.5 transition-transform hover:scale-110">
                    {m.emoji}
                  </span>
                  <span className={`text-[11px] sm:text-xs text-center tracking-tight leading-tight ${isSelected ? 'font-bold' : 'font-medium'}`}>
                    {m.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Context Factors / Tags */}
          <div className="pt-2 space-y-2 border-t border-canvas-border/70">
            <span className="text-xs font-semibold text-ink-secondary flex items-center gap-1">
              <Tag className="w-3 h-3 text-teal-700" /> What influenced your day? (Optional)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {availableTags.map((tag) => {
                const isTagSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`text-[11px] px-3 py-1 rounded-calm-pill font-medium transition-all cursor-pointer ${
                      isTagSelected
                        ? 'bg-teal-700 text-white font-bold shadow-calm-xs'
                        : 'bg-canvas-muted hover:bg-canvas-border text-ink-secondary'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Empathetic Affirmation Response */}
          <div className="p-4 rounded-calm bg-teal-50/60 border border-teal-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-start gap-2.5">
              <Heart className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
              <p className="text-teal-950 leading-relaxed font-normal">
                {currentMoodObj.affirmation}
              </p>
            </div>

            {selectedMoodId === 'difficult' || selectedMoodId === 'very-low' || selectedMoodId === 'low' ? (
              <Button
                variant="primary"
                size="sm"
                rounded="pill"
                onClick={onNavigateToCalmRoom}
                leftIcon={<Wind className="w-3.5 h-3.5" />}
                className="shrink-0 self-end sm:self-auto text-xs font-bold"
              >
                Visit Calm Room
              </Button>
            ) : null}
          </div>
        </section>

        {/* 4. SECTION: MOOD HISTORY (DYNAMIC VIEW BASED ON TIME RANGE) */}
        {timeRange === 'weekly' && (
          <section className="space-y-4">
            <MoodChart
              data={weeklyData}
              chartType={chartType}
              onToggleChartType={(type) => setChartType(type)}
            />
          </section>
        )}

        {timeRange === 'monthly' && (
          <section className="space-y-4">
            <MonthlyMoodCalendar data={monthlyData} />
          </section>
        )}

        {timeRange === 'daily' && (
          <section className="bg-white rounded-calm-xl border border-canvas-border shadow-calm p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-ink-primary tracking-tight">
                Today's Checkpoints
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Intraday rhythm across morning, afternoon, and evening
              </p>
            </div>

            <div className="space-y-3">
              {dailyData.map((d, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-calm bg-canvas-subtle border border-canvas-border flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                      {d.value}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-ink-primary">{d.time}</p>
                      <p className="text-[11px] text-ink-muted italic">"{d.note}"</p>
                    </div>
                  </div>

                  <span className="text-xs font-semibold text-teal-800 bg-white px-2.5 py-1 rounded-full border border-teal-200">
                    {d.mood}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. SECTION: BASIC INSIGHTS */}
        <section className="pt-2">
          <MoodInsights />
        </section>

      </main>

      {/* 6. Mobile Bottom Navigation */}
      <BottomNav
        activeTab="mood"
        onTabChange={(tab) => {
          if (tab === 'home') onBackToHome();
          else if (tab === 'community') onNavigateToCommunity();
          else if (tab === 'calm-room') onNavigateToCalmRoom();
          else onNavigate(tab);
        }}
        onOpenPostModal={onOpenPostConcern}
      />

    </div>
  );
};
