import React, { useState, useEffect } from 'react';
import { 
  Wind, 
  CloudRain, 
  Trees, 
  Radio, 
  Volume2, 
  HeartHandshake, 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  Compass, 
  Smile, 
  BookOpen, 
  Feather,
  Info
} from 'lucide-react';
import { BottomNav } from '../../components/layout/BottomNav';
import { BackButton } from '../../components/common/BackButton';
import { SoundCard } from './components/SoundCard';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { BreathingExerciseModal } from './components/BreathingExerciseModal';
import { MindfulnessModal } from './components/MindfulnessModal';
import { GratitudeModal } from './components/GratitudeModal';
import { AffirmationsModal } from './components/AffirmationsModal';
import { soundEngine } from './services/soundEngine';

/**
 * SafeSpace Calm Room Screen
 * 
 * VISUAL DESIGN:
 * Visually distinct from the Community feed: spacious, uncluttered, serene.
 * Uses soft lavender, mint-cream, and calming teal accents.
 * 
 * SECTIONS:
 * 1. Sounds (Rain, Forest, White Noise, Brown Noise)
 * 2. Activities (Breathing Exercise, Mindfulness, Gratitude, Positive Affirmations)
 * 
 * NON-MEDICAL GUARANTEE:
 * Avoids medical or therapeutic claims. Positioned strictly as a wellbeing & relaxation aid.
 */
export const CalmRoomScreen = ({
  onBack,
  onBackToHome = () => {},
  onNavigateToCommunity = () => {},
  onNavigateToFindCommunity = () => {},
  onNavigateToMood = () => {},
  onNavigate = () => {},
}) => {
  // Sound player state
  const [activeSoundId, setActiveSoundId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);

  // Active section filter tab: 'all' | 'sounds' | 'activities'
  const [activeFilter, setActiveFilter] = useState('all');

  // Activity modal states
  const [isBreathingOpen, setIsBreathingOpen] = useState(false);
  const [isMindfulnessOpen, setIsMindfulnessOpen] = useState(false);
  const [isGratitudeOpen, setIsGratitudeOpen] = useState(false);
  const [isAffirmationsOpen, setIsAffirmationsOpen] = useState(false);

  // 1. Ambient Sounds List
  const soundscapes = [
    {
      id: 'rain',
      title: 'Rain Sounds',
      description: 'Steady, rhythmic rainfall to gently soothe racing exam thoughts and encourage restful pause.',
      tag: 'Soft Rain • Focus & Sleep',
      gradient: 'bg-gradient-to-br from-sky-400 to-teal-500',
      iconBg: 'bg-sky-100 text-sky-800',
    },
    {
      id: 'forest',
      title: 'Forest Sounds',
      description: 'Gentle canopy wind and quiet woodland resonance for grounded studying and deep calm.',
      tag: 'Canopy Breeze • Nature Pause',
      gradient: 'bg-gradient-to-br from-emerald-400 to-teal-600',
      iconBg: 'bg-emerald-100 text-emerald-800',
    },
    {
      id: 'white-noise',
      title: 'White Noise',
      description: 'Balanced, even audio spectrum designed to gently mask disruptive hostel or library noises.',
      tag: 'Full Spectrum • Ambient Masking',
      gradient: 'bg-gradient-to-br from-slate-400 to-teal-600',
      iconBg: 'bg-slate-100 text-slate-800',
    },
    {
      id: 'brown-noise',
      title: 'Brown Noise',
      description: 'Deep, warm low-frequency roar resembling a quiet waterfall, ideal for focus and unwinding.',
      tag: 'Warm Low-End • Deep Relaxation',
      gradient: 'bg-gradient-to-br from-amber-500 to-teal-700',
      iconBg: 'bg-amber-100 text-amber-800',
    },
  ];

  // 2. Activities List
  const activities = [
    {
      id: 'breathing',
      title: 'Breathing Exercise',
      subtitle: '4-7-8 & Box Breathing Pacer',
      description: 'A visual breathing circle to help you slow your breath and take an intentional pause.',
      icon: <Wind className="w-6 h-6 text-teal-700" />,
      color: 'bg-teal-50 border-teal-200 text-teal-900',
      actionLabel: 'Start Breathing',
      onClick: () => setIsBreathingOpen(true),
    },
    {
      id: 'mindfulness',
      title: 'Mindfulness',
      subtitle: '5-4-3-2-1 Sensory Grounding',
      description: 'Reconnect with your physical surroundings to help quiet overthinking before tests.',
      icon: <Sparkles className="w-6 h-6 text-lavender-700" />,
      color: 'bg-lavender-50 border-lavender-200 text-lavender-900',
      actionLabel: 'Begin Grounding',
      onClick: () => setIsMindfulnessOpen(true),
    },
    {
      id: 'gratitude',
      title: 'Gratitude',
      subtitle: '3 Gentle Daily Reflections',
      description: 'Acknowledge 3 small comforts from your day to restore perspective during heavy weeks.',
      icon: <Heart className="w-6 h-6 text-rose-700" />,
      color: 'bg-rose-50 border-rose-200 text-rose-900',
      actionLabel: 'Write 3 Things',
      onClick: () => setIsGratitudeOpen(true),
    },
    {
      id: 'affirmations',
      title: 'Positive Affirmations',
      subtitle: 'Comforting Student Thoughts',
      description: 'Grounded, non-toxic reminders about self-worth, paced progress, and permission to rest.',
      icon: <Feather className="w-6 h-6 text-amber-700" />,
      color: 'bg-amber-50 border-amber-200 text-amber-900',
      actionLabel: 'Read Thoughts',
      onClick: () => setIsAffirmationsOpen(true),
    },
  ];

  // Sound Engine Controls
  const handlePlaySound = (soundId) => {
    setActiveSoundId(soundId);
    setIsPlaying(true);
    soundEngine.play(soundId);
  };

  const handlePauseSound = () => {
    setIsPlaying(false);
    soundEngine.stop();
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      handlePauseSound();
    } else if (activeSoundId) {
      handlePlaySound(activeSoundId);
    } else {
      handlePlaySound('rain');
    }
  };

  const handleVolumeChange = (newVol) => {
    setVolume(newVol);
    soundEngine.setVolume(newVol);
  };

  const handleClosePlayer = () => {
    handlePauseSound();
    setActiveSoundId(null);
  };

  // Stop sound on unmount
  useEffect(() => {
    return () => {
      soundEngine.stop();
    };
  }, []);

  const currentSoundObj = soundscapes.find((s) => s.id === activeSoundId) || soundscapes[0];

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900 pb-32 md:pb-24">
      
      {/* Standalone Top-Left Back Arrow (No top navigation headers on Calm Room) */}
      <BackButton
        onClick={onBack || onBackToHome}
        className="fixed top-4 left-4 z-40"
      />

      {/* 2. Spacious Calm Room Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-16 xl:pt-10 space-y-8 sm:space-y-12 text-left">
        
        {/* Serene Ambient Header */}
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-calm-pill bg-lavender-100/80 text-lavender-900 text-xs font-semibold border border-lavender-200/80">
            <Wind className="w-3.5 h-3.5 text-lavender-700" />
            <span>Wellbeing & Relaxation Sanctuary</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink-primary font-sans">
            Calm Room
          </h1>

          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Take a gentle breath. Step away from study deadlines, placement anxiety, and screen fatigue. This space is here for quiet pauses and sensory rest.
          </p>
        </div>

        {/* Section Filter Pills */}
        <div className="flex items-center gap-2 border-b border-canvas-border pb-3">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-teal-700 text-white shadow-calm-xs'
                : 'bg-white hover:bg-canvas-subtle text-ink-secondary border border-canvas-border'
            }`}
          >
            All Spaces
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('sounds')}
            className={`px-4 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
              activeFilter === 'sounds'
                ? 'bg-teal-700 text-white shadow-calm-xs'
                : 'bg-white hover:bg-canvas-subtle text-ink-secondary border border-canvas-border'
            }`}
          >
            Ambient Sounds
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('activities')}
            className={`px-4 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
              activeFilter === 'activities'
                ? 'bg-teal-700 text-white shadow-calm-xs'
                : 'bg-white hover:bg-canvas-subtle text-ink-secondary border border-canvas-border'
            }`}
          >
            Mindful Activities
          </button>
        </div>

        {/* SECTION 1: AMBIENT SOUNDS */}
        {(activeFilter === 'all' || activeFilter === 'sounds') && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink-primary flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-teal-700" />
                  Ambient Soundscapes
                </h2>
                <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                  Synthesized in real-time in your browser for calm focus, white noise masking, or resting.
                </p>
              </div>

              {isPlaying && (
                <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200 hidden sm:inline-block">
                  Playing: {currentSoundObj.title}
                </span>
              )}
            </div>

            {/* 4 Sound Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {soundscapes.map((sound) => (
                <SoundCard
                  key={sound.id}
                  sound={sound}
                  isPlaying={isPlaying && activeSoundId === sound.id}
                  onPlay={() => handlePlaySound(sound.id)}
                  onPause={handlePauseSound}
                />
              ))}
            </div>
          </section>
        )}

        {/* SECTION 2: MINDFUL ACTIVITIES */}
        {(activeFilter === 'all' || activeFilter === 'activities') && (
          <section className="space-y-4 pt-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink-primary flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-700" />
                Mindful Activities
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                Simple, self-guided relaxation exercises to ground your thoughts between study sessions.
              </p>
            </div>

            {/* 4 Activity Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {activities.map((act) => (
                <div
                  key={act.id}
                  onClick={act.onClick}
                  className="p-5 sm:p-6 rounded-calm-xl bg-white hover:bg-canvas-subtle border border-canvas-border hover:border-teal-300 shadow-calm hover:shadow-calm-hover transition-all duration-200 cursor-pointer text-left flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-canvas-muted flex items-center justify-center group-hover:scale-105 transition-transform">
                      {act.icon}
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-ink-primary group-hover:text-teal-800 transition-colors">
                        {act.title}
                      </h3>
                      <p className="text-xs font-semibold text-teal-700">
                        {act.subtitle}
                      </p>
                      <p className="text-xs text-ink-muted leading-relaxed pt-1">
                        {act.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-canvas-border/70 flex items-center justify-between text-xs font-bold text-teal-700 group-hover:text-teal-900">
                    <span>{act.actionLabel}</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* NON-MEDICAL DISCLAIMER CARD */}
        <div className="p-4 sm:p-5 rounded-calm-xl bg-white/80 border border-canvas-border text-ink-muted text-xs leading-relaxed space-y-1.5 shadow-calm-xs">
          <div className="flex items-center gap-2 font-bold text-ink-secondary text-xs">
            <Info className="w-4 h-4 text-teal-700 shrink-0" />
            <span>Wellbeing & Relaxation Guidance</span>
          </div>
          <p>
            The SafeSpace Calm Room is intended as a comforting relaxation aid and mindfulness resource for everyday student stress relief. It does not provide medical, psychiatric, diagnostic, or therapeutic treatment.
          </p>
          <p className="text-[11px] text-ink-muted pt-0.5">
            If you or a peer are experiencing an acute mental health crisis, free and confidential 24/7 help is available through the national <strong>KIRAN Student Mental Health Helpline: 1800-599-0019</strong>.
          </p>
        </div>

      </main>

      {/* 3. Mobile Bottom Navigation */}
      <BottomNav
        activeTab="calm-room"
        onTabChange={(tab) => {
          if (tab === 'home') onBackToHome();
          if (tab === 'community') onNavigateToCommunity();
        }}
        onOpenPostModal={() => {}}
      />

      {/* 4. Docked Audio Player Bar */}
      {activeSoundId && (
        <AudioPlayerBar
          currentSound={currentSoundObj}
          isPlaying={isPlaying}
          volume={volume}
          onTogglePlay={handleTogglePlay}
          onVolumeChange={handleVolumeChange}
          onClose={handleClosePlayer}
        />
      )}

      {/* 5. Modals for Activities */}
      <BreathingExerciseModal
        isOpen={isBreathingOpen}
        onClose={() => setIsBreathingOpen(false)}
      />

      <MindfulnessModal
        isOpen={isMindfulnessOpen}
        onClose={() => setIsMindfulnessOpen(false)}
      />

      <GratitudeModal
        isOpen={isGratitudeOpen}
        onClose={() => setIsGratitudeOpen(false)}
      />

      <AffirmationsModal
        isOpen={isAffirmationsOpen}
        onClose={() => setIsAffirmationsOpen(false)}
      />

    </div>
  );
};
