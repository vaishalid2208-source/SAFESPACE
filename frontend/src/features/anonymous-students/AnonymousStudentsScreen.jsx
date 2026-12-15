import React, { useState } from 'react';
import { 
  Users, 
  ArrowLeft, 
  Heart, 
  Search, 
  CheckCircle2, 
  Filter, 
  ShieldCheck, 
  Sparkles,
  BookOpen,
  Briefcase,
  Brain,
  Sprout,
  HeartHandshake,
  MessageSquare
} from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { BottomNav } from '../../components/layout/BottomNav';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Avatar } from '../../components/common/Avatar';

/**
 * Sample Anonymous Student Peers Data
 * 
 * STRICT PRIVACY RULES:
 * - NO real names, roll numbers, emails, phone numbers, or uploaded photos.
 * - Always displayed as "Anonymous Student" or "Anonymous Peer".
 * - Uses abstract geometric/nature avatar tokens.
 * - Categorized by campus wellbeing domains: Academics, Career, Stress, Personal Growth.
 */
const SAMPLE_STUDENTS = [
  {
    id: 'anon-1',
    displayName: 'Anonymous Student',
    descriptor: 'Computer Science • 2nd Year',
    seed: 1, // Lotus
    category: 'Academics',
    categoryIcon: BookOpen,
    headline: 'Looking for evening study accountability for calculus & algorithms.',
    description: 'Midterms are coming up and I tend to procrastinate when studying alone in the library. Looking for quiet, supportive focus peers.',
    interests: ['Calculus', 'Algorithms', 'Study Sessions', 'Time Management'],
    supportCount: 24,
    status: 'Seeking study buddy',
  },
  {
    id: 'anon-2',
    displayName: 'Anonymous Student',
    descriptor: 'Hostel Resident • 1st Year',
    seed: 2, // Leaf
    category: 'Stress',
    categoryIcon: Brain,
    headline: 'Navigating homesickness and finding my footing in campus life.',
    description: 'First time staying away from family. Some days feel overwhelming, but reading discussions here reminds me I am not alone.',
    interests: ['Hostel Life', 'Homesickness', 'Mindfulness', 'Peer Support'],
    supportCount: 42,
    status: 'Open for peer support',
  },
  {
    id: 'anon-3',
    displayName: 'Anonymous Peer',
    descriptor: 'Final Year Student',
    seed: 3, // Moon
    category: 'Career',
    categoryIcon: Briefcase,
    headline: 'Placement interview anxiety and resume review discussions.',
    description: 'Preparing for technical job interviews while juggling final-year project deadlines. Hoping to share interview encouragement with others.',
    interests: ['Placements', 'Mock Interviews', 'Resume Tips', 'Overthinking'],
    supportCount: 38,
    status: 'Sharing encouragement',
  },
  {
    id: 'anon-4',
    displayName: 'Anonymous Student',
    descriptor: 'Life Sciences • 3rd Year',
    seed: 4, // Sun
    category: 'Personal Growth',
    categoryIcon: Sprout,
    headline: 'Building healthier morning routines and digital boundaries.',
    description: 'Trying to stop late-night doom-scrolling before lectures. Starting a daily 15-minute mindfulness walk on campus.',
    interests: ['Habit Building', 'Digital Detox', 'Sleep Health', 'Self Care'],
    supportCount: 19,
    status: 'Focusing on wellbeing',
  },
  {
    id: 'anon-5',
    displayName: 'Anonymous Peer',
    descriptor: 'Pre-Med Student',
    seed: 5, // Cloud
    category: 'Academics',
    categoryIcon: BookOpen,
    headline: 'Managing high academic expectations and perfectionism.',
    description: 'Constantly feeling like anything below perfection is failure. Seeking peers who are learning to balance hard work with self-kindness.',
    interests: ['Perfectionism', 'Anatomy Prep', 'Academic Stress', 'Balance'],
    supportCount: 31,
    status: 'Seeking balance',
  },
  {
    id: 'anon-6',
    displayName: 'Anonymous Student',
    descriptor: 'Design & Architecture',
    seed: 1, // Lotus
    category: 'Stress',
    categoryIcon: Brain,
    headline: 'Dealing with creative burnout during studio jury weeks.',
    description: 'Studio submissions demand late nights. Would love to connect with students practicing 5-minute breathing resets during breaks.',
    interests: ['Burnout', 'Creative Block', 'Breathing Exercises', 'Mental Rest'],
    supportCount: 29,
    status: 'Recovering from burnout',
  },
  {
    id: 'anon-7',
    displayName: 'Anonymous Peer',
    descriptor: 'Commerce & Economics • 2nd Year',
    seed: 2, // Leaf
    category: 'Career',
    categoryIcon: Briefcase,
    headline: 'Figuring out internship paths without feeling left behind.',
    description: 'Everyone on social platforms seems to have internships lined up. Learning to focus on my own timeline and skill development.',
    interests: ['Internships', 'Career Confidence', 'Comparison Traps', 'Growth'],
    supportCount: 27,
    status: 'Open to chat',
  },
  {
    id: 'anon-8',
    displayName: 'Anonymous Student',
    descriptor: 'Graduate Research Scholar',
    seed: 3, // Moon
    category: 'Personal Growth',
    categoryIcon: Sprout,
    headline: 'Overcoming impostor syndrome in seminar presentations.',
    description: 'Often feeling like I do not belong in academic discussions. Practicing gentle self-affirmations before speaking up.',
    interests: ['Impostor Syndrome', 'Public Speaking', 'Confidence', 'Self Compassion'],
    supportCount: 35,
    status: 'Offering encouragement',
  },
];

const CATEGORIES = ['All', 'Academics', 'Career', 'Stress', 'Personal Growth'];

/**
 * AnonymousStudentsScreen Component
 * 
 * Displays peer cards with abstract avatars, categories, and interactive "Connect" / "Send Support" actions.
 */
export const AnonymousStudentsScreen = ({
  onBack = () => {},
  onNavigate = () => {},
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Track connected student IDs in local state
  const [connectedStudents, setConnectedStudents] = useState({});
  // Confirmation banner feedback
  const [confirmationMessage, setConfirmationMessage] = useState('');

  // Handle Connect or Send Support button click
  const handleConnectToggle = (student) => {
    const isCurrentlyConnected = Boolean(connectedStudents[student.id]);
    const nextState = !isCurrentlyConnected;

    setConnectedStudents((prev) => ({
      ...prev,
      [student.id]: nextState,
    }));

    if (nextState) {
      setConfirmationMessage(
        `Support sent to ${student.displayName}! You have privately connected in ${student.category}. Both identities remain 100% shielded.`
      );
    } else {
      setConfirmationMessage(
        `Private connection with ${student.displayName} has been gently removed.`
      );
    }

    // Auto-clear message after 4.5 seconds
    setTimeout(() => {
      setConfirmationMessage('');
    }, 4500);
  };

  // Filter students by category and search query
  const filteredStudents = SAMPLE_STUDENTS.filter((student) => {
    const matchesCategory = selectedCategory === 'All' || student.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      student.headline.toLowerCase().includes(query) ||
      student.description.toLowerCase().includes(query) ||
      student.interests.some((tag) => tag.toLowerCase().includes(query)) ||
      student.descriptor.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900 pb-28 md:pb-16">
      
      {/* 1. Desktop Top Navbar */}
      <Navbar
        activeTab="anonymous-students"
        onBack={onBack}
        onTabChange={(tab) => {
          if (tab === 'home') onNavigate('home');
          else if (tab === 'anonymous-students') {
            // Already here
          } else {
            onNavigate(tab);
          }
        }}
      />

      {/* 2. Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6 text-left">
        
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
              100% Identity Shielded
            </span>
          </div>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-canvas-border/80">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary font-sans">
                Anonymous Students
              </h1>
              <Badge variant="teal" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
                Zero-Identity Peer Network
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed max-w-2xl">
              Connect with classmates navigating similar academic and campus challenges. All profiles use abstract tokens—real names and roll numbers are never displayed.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-ink-muted bg-canvas-muted px-3 py-1.5 rounded-calm border border-canvas-border shrink-0">
            <Sparkles className="w-4 h-4 text-teal-600" />
            <span>Showing <strong>{filteredStudents.length}</strong> peers</span>
          </div>
        </div>

        {/* Interactive Confirmation Banner */}
        {confirmationMessage && (
          <div className="p-4 rounded-calm bg-teal-50 border border-teal-200 text-teal-900 flex items-center justify-between gap-3 text-sm animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
              <span className="text-xs sm:text-sm font-medium">{confirmationMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setConfirmationMessage('')}
              className="text-xs font-bold underline hover:opacity-80 ml-2"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0" aria-label="Filter by Category">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-calm-pill text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-teal-700 text-white shadow-calm-xs'
                        : 'bg-white text-ink-secondary hover:text-ink-primary hover:bg-canvas-subtle border border-canvas-border'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Keyword Search Input */}
            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="w-4 h-4 text-ink-light absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, interests..."
                className="w-full text-xs pl-9 pr-3 py-2 rounded-calm-pill bg-white border border-canvas-border text-ink-primary placeholder-ink-light safe-focus-ring"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-muted hover:text-ink-primary"
                >
                  ✕
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Student Cards Grid */}
        {filteredStudents.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-calm bg-white border border-canvas-border space-y-3">
            <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-ink-primary">No anonymous peers found</h3>
            <p className="text-xs text-ink-muted max-w-sm mx-auto">
              Try adjusting your category selection or search keywords to find peers in the sanctuary.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStudents.map((student) => {
              const isConnected = Boolean(connectedStudents[student.id]);
              const CategoryIcon = student.categoryIcon;

              // Color variant by category
              let badgeVariant = 'teal';
              if (student.category === 'Stress') badgeVariant = 'lavender';
              if (student.category === 'Personal Growth') badgeVariant = 'sage';
              if (student.category === 'Career') badgeVariant = 'peach';

              return (
                <Card
                  key={student.id}
                  hoverable
                  className="flex flex-col justify-between border-canvas-border hover:border-teal-200 transition-all bg-white"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3">
                      
                      {/* Abstract Avatar + Name info */}
                      <div className="flex items-center gap-3">
                        <Avatar
                          seed={student.seed}
                          size="lg"
                          className="shrink-0"
                          title="Anonymous Student"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-bold text-ink-primary tracking-tight">
                              {student.displayName}
                            </h3>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" title="Active on campus"></span>
                          </div>
                          <p className="text-[11px] text-ink-muted">
                            {student.descriptor}
                          </p>
                        </div>
                      </div>

                      {/* Category Badge */}
                      <Badge variant={badgeVariant} size="sm">
                        <CategoryIcon className="w-3 h-3 mr-1 inline" />
                        {student.category}
                      </Badge>

                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3.5 flex-1 pt-1">
                    {/* Headline */}
                    <p className="text-xs sm:text-sm font-semibold text-ink-primary leading-snug">
                      "{student.headline}"
                    </p>

                    {/* Bio / Description */}
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {student.description}
                    </p>

                    {/* Interests tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {student.interests.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-medium text-ink-muted bg-canvas-muted px-2 py-0.5 rounded-calm-pill border border-canvas-border/70"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>

                  {/* Card Footer: Connect / Send Support Action */}
                  <CardFooter className="pt-3 border-t border-canvas-border/70 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-ink-muted flex items-center gap-1">
                      <Heart className="w-3 h-3 text-rose-500 fill-rose-500/20" />
                      {student.supportCount + (isConnected ? 1 : 0)} supports
                    </span>

                    <Button
                      variant={isConnected ? 'sage' : 'primary'}
                      size="sm"
                      rounded="pill"
                      leftIcon={
                        isConnected ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-sage-800" />
                        ) : (
                          <HeartHandshake className="w-3.5 h-3.5 text-white" />
                        )
                      }
                      onClick={() => handleConnectToggle(student)}
                      className={isConnected ? 'font-bold' : ''}
                    >
                      {isConnected ? 'Support Sent ✓' : 'Send Support'}
                    </Button>
                  </CardFooter>

                </Card>
              );
            })}
          </div>
        )}

        {/* Bottom Safety Reminder */}
        <div className="p-4 rounded-calm bg-teal-50/60 border border-teal-100/80 text-xs text-teal-900 flex items-center justify-between gap-3 mt-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
            <span>
              <strong>SafeSpace Anonymity Promise:</strong> Peer connections are purely supportive. No contact information, social handles, or student numbers are ever traded or recorded.
            </span>
          </div>
        </div>

      </main>

      {/* 3. Mobile Bottom Navigation */}
      <BottomNav
        activeTab="community"
        onTabChange={(tab) => {
          if (tab === 'home') onNavigate('home');
          else onNavigate(tab);
        }}
      />

    </div>
  );
};
