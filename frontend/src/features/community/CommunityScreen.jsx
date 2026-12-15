import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  PlusCircle, 
  Flame, 
  Clock, 
  User, 
  ShieldCheck, 
  HeartHandshake, 
  Sparkles, 
  Filter,
  EyeOff,
  Send,
  Coffee,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  PhoneCall,
  Compass
} from 'lucide-react';
import { BottomNav } from '../../components/layout/BottomNav';
import { BackButton } from '../../components/common/BackButton';
import { CommunityPostCard } from './components/CommunityPostCard';
import { ReportModal } from './components/ReportModal';
import { CommentsDrawer } from './components/CommentsDrawer';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Avatar } from '../../components/common/Avatar';

/**
 * SafeSpace Community Discussion Forum
 * 
 * CORE PRIVACY RULES (CRITICAL):
 * - Every post is strictly anonymous.
 * - NEVER displays real name, username, college name, roll number, email, or personal photos.
 * - Always uses "Anonymous Student" or "Anonymous User".
 * - Uses generic abstract/nature anonymous icons only.
 * 
 * DESIGN PRINCIPLES:
 * - A supportive discussion forum, NOT Instagram or Facebook.
 * - Calm, respectful, non-addictive, and judgment-free.
 * - No vanity follower counts, algorithmic feeds, or social comparison.
 */
export const CommunityScreen = ({
  onBack,
  onBackToHome = () => {},
  onOpenPostConcern = () => {},
  onNavigateToFindCommunity = () => {},
  onNavigateToCalmRoom = () => {},
  onNavigate = () => {},
}) => {
  // 1. NAVIGATION & FILTER STATES
  const [activeTab, setActiveTab] = useState('recent'); // 'recent' | 'trending' | 'my-posts'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isComposerOpen, setIsComposerOpen] = useState(false);

  // New post composer form state
  const [newPostText, setNewPostText] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Academics');
  const [composerFeedback, setComposerFeedback] = useState('');

  // Modals state
  const [activePostForReport, setActivePostForReport] = useState(null);
  const [activePostForComments, setActivePostForComments] = useState(null);

  // 2. FORUM TOPIC CATEGORIES
  const categories = [
    'All',
    'Academics',
    'Career',
    'Mental Health',
    'Campus Life',
    'Relationships',
    'Family',
    'Other',
  ];

  // 3. SAMPLE ANONYMOUS FORUM DATA (Includes user requested examples)
  const [posts, setPosts] = useState([
    {
      id: 'p-1',
      author: 'Anonymous Student',
      avatarSeed: 1,
      category: 'Academics',
      timeAgo: '2 hours ago',
      timestamp: Date.now() - 2 * 60 * 60 * 1000,
      content: 'Feeling overwhelmed with studies and placement preparation. Finding it hard to maintain focus when exams are right around the corner. How do you all structure your study hours without burning out?',
      supportCount: 24,
      commentCount: 12,
      hasSupported: false,
      isMyPost: false,
    },
    {
      id: 'p-2',
      author: 'Anonymous Student',
      avatarSeed: 2,
      category: 'Career',
      timeAgo: '4 hours ago',
      timestamp: Date.now() - 4 * 60 * 60 * 1000,
      content: 'How do I decide which skills to focus on for placements? Everyone around me is doing different frameworks and languages, and it feels like I am always playing catch-up.',
      supportCount: 31,
      commentCount: 15,
      hasSupported: true,
      isMyPost: false,
    },
    {
      id: 'p-3',
      author: 'Anonymous User',
      avatarSeed: 3,
      category: 'Mental Health',
      timeAgo: '5 hours ago',
      timestamp: Date.now() - 5 * 60 * 60 * 1000,
      content: 'First semester in the college hostel. The silence in the room in the evening feels heavy sometimes. Taking it one day at a time, but missing home food and familiar routines.',
      supportCount: 18,
      commentCount: 8,
      hasSupported: false,
      isMyPost: true, // Example showing under 'My Posts'
    },
    {
      id: 'p-4',
      author: 'Anonymous Student',
      avatarSeed: 4,
      category: 'Campus Life',
      timeAgo: '7 hours ago',
      timestamp: Date.now() - 7 * 60 * 60 * 1000,
      content: 'Does anyone have recommendations for quiet, peaceful spots around campus to study or decompress between lectures? The main library gets quite crowded in the afternoons.',
      supportCount: 19,
      commentCount: 9,
      hasSupported: false,
      isMyPost: false,
    },
    {
      id: 'p-5',
      author: 'Anonymous Student',
      avatarSeed: 5,
      category: 'Relationships',
      timeAgo: '10 hours ago',
      timestamp: Date.now() - 10 * 60 * 60 * 1000,
      content: 'Had a miscommunication with my final-year project group. Finding it stressful to address the workload distribution without creating awkwardness in our friendship. Any advice on gentle communication in college groups?',
      supportCount: 14,
      commentCount: 6,
      hasSupported: false,
      isMyPost: false,
    },
    {
      id: 'p-6',
      author: 'Anonymous Student',
      avatarSeed: 6,
      category: 'Family',
      timeAgo: '1 day ago',
      timestamp: Date.now() - 24 * 60 * 60 * 1000,
      content: 'High expectations from family regarding upcoming competitive exams. It comes from love, but the pressure feels suffocating on days when mock test scores dip.',
      supportCount: 42,
      commentCount: 19,
      hasSupported: false,
      isMyPost: false,
    },
  ]);

  // Per-post comments dictionary (Ensuring strict anonymity)
  const [commentsByPost, setCommentsByPost] = useState({
    'p-1': [
      {
        id: 'c-101',
        author: 'Anonymous Student',
        avatarSeed: 4,
        timeAgo: '1 hour ago',
        text: 'The 45-minute study / 15-minute break rule saved my sanity last semester. Walk away from your desk during the break, drink water, and do not look at placement group chats.',
      },
      {
        id: 'c-102',
        author: 'Anonymous User',
        avatarSeed: 2,
        timeAgo: '45 mins ago',
        text: 'You are definitely not alone. Prioritize the high-weightage topics and past 3 years papers first. Progress is progress, even if it feels slow.',
      },
      {
        id: 'c-103',
        author: 'Anonymous Student',
        avatarSeed: 5,
        timeAgo: '20 mins ago',
        text: 'Remember to get at least 6-7 hours of sleep. Pulling all-nighters destroyed my retention. Sleep is part of preparation!',
      },
    ],
    'p-2': [
      {
        id: 'c-201',
        author: 'Anonymous Student',
        avatarSeed: 1,
        timeAgo: '3 hours ago',
        text: 'Master one core language (like Java or C++) and core Data Structures & Algorithms first. Frameworks come and go, but interviewers mostly test problem solving fundamentals.',
      },
      {
        id: 'c-202',
        author: 'Anonymous User',
        avatarSeed: 3,
        timeAgo: '2 hours ago',
        text: 'Pick one domain you genuinely enjoy (web, backend, or cloud) and build 1 solid project from scratch rather than 5 half-done tutorials.',
      },
    ],
    'p-3': [
      {
        id: 'c-301',
        author: 'Anonymous Student',
        avatarSeed: 6,
        timeAgo: '4 hours ago',
        text: 'Hostel homesickness is so real in year 1. Try taking evening walks around campus or video calling family while having dinner. It really does get easier by month two.',
      },
      {
        id: 'c-302',
        author: 'Anonymous Student',
        avatarSeed: 2,
        timeAgo: '2 hours ago',
        text: 'Sending warmth your way! Keep your room cozy with warm lighting or a familiar blanket from home. Hang in there.',
      },
    ],
  });

  // 4. TOGGLE SUPPORT / LIKE
  const handleToggleSupport = (postId) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const nextState = !post.hasSupported;
        return {
          ...post,
          hasSupported: nextState,
          supportCount: nextState ? post.supportCount + 1 : post.supportCount - 1,
        };
      }
      return post;
    }));
  };

  // 5. ADD ANONYMOUS REPLY TO A POST
  const handleAddComment = (postId, text) => {
    const newComment = {
      id: 'c-' + Date.now(),
      author: 'Anonymous Student', // Never real name
      avatarSeed: Math.floor(Math.random() * 5) + 1,
      timeAgo: 'Just now',
      text: text,
    };

    setCommentsByPost(prev => ({
      ...prev,
      [postId]: [...(prev[postId] || []), newComment],
    }));

    // Update comment count on post card
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          commentCount: post.commentCount + 1,
        };
      }
      return post;
    }));
  };

  // 6. INLINE ANONYMOUS POST CREATION
  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newPost = {
      id: 'p-' + Date.now(),
      author: 'Anonymous Student', // Strictly anonymous
      avatarSeed: Math.floor(Math.random() * 5) + 1,
      category: newPostCategory,
      timeAgo: 'Just now',
      timestamp: Date.now(),
      content: newPostText.trim(),
      supportCount: 1, // Author support
      commentCount: 0,
      hasSupported: true,
      isMyPost: true,
    };

    setPosts([newPost, ...posts]);
    setNewPostText('');
    setIsComposerOpen(false);
    setComposerFeedback('Your anonymous concern has been posted safely.');
    setActiveTab('recent');

    setTimeout(() => {
      setComposerFeedback('');
    }, 4000);
  };

  // 7. FILTERING & SORTING LOGIC
  const filteredPosts = posts
    .filter(post => {
      // Filter by Tab (Trending / Recent / My Posts)
      if (activeTab === 'my-posts' && !post.isMyPost) {
        return false;
      }
      // Filter by Category
      if (selectedCategory !== 'All' && post.category !== selectedCategory) {
        return false;
      }
      // Filter by Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          post.content.toLowerCase().includes(query) ||
          post.category.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (activeTab === 'trending') {
        // Trending score: support count + comments
        const scoreA = (a.supportCount || 0) * 1.5 + (a.commentCount || 0) * 2;
        const scoreB = (b.supportCount || 0) * 1.5 + (b.commentCount || 0) * 2;
        return scoreB - scoreA;
      }
      // Default: Chronological recent
      return (b.timestamp || 0) - (a.timestamp || 0);
    });

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900 pb-28 md:pb-16">
      
      {/* Standalone Top-Left Back Arrow (No top navigation headers on Community) */}
      <BackButton
        onClick={onBack || onBackToHome}
        className="fixed top-4 left-4 z-40"
      />

      {/* 2. Main Forum Layout */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-16 2xl:pt-8 space-y-6">
        
        {/* Forum Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-canvas-border/80 text-left">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary font-sans">
                SafeSpace Community
              </h1>
              <Badge variant="teal" size="sm" icon={<EyeOff className="w-3 h-3 text-teal-700" />}>
                100% Anonymous Peer Forum
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted max-w-2xl leading-relaxed">
              A calm, respectful sanctuary for students to discuss academic stress, career choices, hostel life, and personal challenges without fear of judgment.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="md"
              rounded="pill"
              leftIcon={<Compass className="w-4 h-4 text-teal-700" />}
              onClick={onNavigateToFindCommunity}
              className="font-semibold text-xs sm:text-sm"
            >
              Find Your Community
            </Button>
            <Button
              variant="primary"
              size="md"
              rounded="pill"
              leftIcon={<PlusCircle className="w-4 h-4" />}
              onClick={() => setIsComposerOpen(prev => !prev)}
              className="font-bold shadow-calm-sm"
            >
              {isComposerOpen ? 'Close Composer' : 'Share Anonymously'}
            </Button>
          </div>
        </div>

        {/* Temporary Feedback Notification */}
        {composerFeedback && (
          <div className="p-3.5 rounded-calm bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-center gap-2 animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="font-semibold">{composerFeedback}</span>
          </div>
        )}

        {/* 3. In-Page Anonymous Concern Composer */}
        {isComposerOpen && (
          <Card className="p-5 sm:p-6 bg-white border border-teal-200/90 shadow-calm text-left space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between border-b border-canvas-border/70 pb-3">
              <div className="flex items-center gap-2">
                <Avatar size="sm" seed={3} />
                <div>
                  <span className="text-xs font-bold text-ink-primary">
                    Anonymous Student
                  </span>
                  <p className="text-[11px] text-teal-800">
                    Posting to community forum
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-teal-800 bg-teal-50 px-2.5 py-1 rounded-full font-medium border border-teal-200">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                <span>Zero Identity Stored</span>
              </div>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              {/* Category Picker */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-secondary">
                  Select Category
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {categories.filter(c => c !== 'All').map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewPostCategory(cat)}
                      className={`text-xs px-3 py-1 rounded-calm-pill font-medium transition-all cursor-pointer ${
                        newPostCategory === cat
                          ? 'bg-teal-700 text-white font-bold shadow-calm-xs'
                          : 'bg-canvas-muted hover:bg-canvas-border text-ink-secondary'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Area */}
              <div className="space-y-1">
                <textarea
                  rows={4}
                  value={newPostText}
                  onChange={(e) => setNewPostText(e.target.value)}
                  placeholder="Share what is on your mind... Whether it is placement pressure, exam fatigue, or hostel thoughts, this space is here for you."
                  className="w-full bg-canvas-subtle rounded-calm border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 p-3.5 text-xs sm:text-sm text-ink-primary placeholder-ink-light outline-none transition-all resize-y leading-relaxed"
                />
                <div className="flex items-center justify-between text-[11px] text-ink-muted">
                  <span>Your real name, college, roll number, and email will never be displayed.</span>
                  <span>{newPostText.length} characters</span>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-canvas-border">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsComposerOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  rounded="pill"
                  disabled={!newPostText.trim()}
                  rightIcon={<Send className="w-3.5 h-3.5" />}
                  className="font-bold"
                >
                  Post Anonymously
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* 4. Controls: View Tabs (Trending, Recent, My Posts) & Search */}
        <div className="space-y-3">
          
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            
            {/* View Tabs: Trending, Recent, My Posts */}
            <div
              className="p-1 rounded-calm-pill bg-canvas-muted border border-canvas-border flex items-center self-start sm:self-auto shadow-calm-xs"
              role="tablist"
              aria-label="Discussion Views"
            >
              {/* 1. Recent */}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'recent'}
                onClick={() => setActiveTab('recent')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'recent'
                    ? 'bg-white text-teal-900 shadow-calm-xs'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                <Clock className="w-3.5 h-3.5 text-teal-700" />
                <span>Recent</span>
              </button>

              {/* 2. Trending */}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'trending'}
                onClick={() => setActiveTab('trending')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'trending'
                    ? 'bg-white text-teal-900 shadow-calm-xs'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-amber-600" />
                <span>Trending</span>
              </button>

              {/* 3. My Posts */}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'my-posts'}
                onClick={() => setActiveTab('my-posts')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'my-posts'
                    ? 'bg-white text-teal-900 shadow-calm-xs'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                <User className="w-3.5 h-3.5 text-teal-700" />
                <span>My Posts</span>
                {posts.filter(p => p.isMyPost).length > 0 && (
                  <span className="w-4 h-4 rounded-full bg-teal-100 text-teal-800 text-[10px] flex items-center justify-center font-bold">
                    {posts.filter(p => p.isMyPost).length}
                  </span>
                )}
              </button>
            </div>

            {/* Keyword Search Input */}
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-ink-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search concerns (e.g. placements, hostel)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white rounded-calm-pill border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 pl-10 pr-4 py-2 text-xs text-ink-primary placeholder-ink-light outline-none transition-all shadow-calm-xs"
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

          {/* Topic Category Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-ink-muted font-semibold mr-1 flex items-center gap-1 shrink-0">
              <Filter className="w-3 h-3" /> Category:
            </span>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-calm-pill font-medium transition-all shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-teal-700 text-white font-bold shadow-calm-xs'
                      : 'bg-white hover:bg-canvas-muted text-ink-secondary border border-canvas-border shadow-calm-xs'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

        </div>

        {/* 5. Forum Content Layout: Left Feed + Right Supportive Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Feed Column */}
          <div className="lg:col-span-8 space-y-4">
            
            {filteredPosts.length === 0 ? (
              <Card className="p-10 text-center bg-white border border-canvas-border space-y-3">
                <Coffee className="w-8 h-8 text-teal-600 mx-auto" />
                <h3 className="text-base font-bold text-ink-primary">
                  {activeTab === 'my-posts' 
                    ? "You haven't posted any concerns yet"
                    : 'No discussions match this filter'}
                </h3>
                <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
                  {activeTab === 'my-posts'
                    ? 'When you post thoughts or questions anonymously, they will appear here so you can review peer support.'
                    : 'Try selecting a different topic or resetting your search to explore other student concerns.'}
                </p>
                <div className="pt-2 flex items-center justify-center gap-2">
                  {selectedCategory !== 'All' && (
                    <Button
                      variant="outline"
                      size="sm"
                      rounded="pill"
                      onClick={() => setSelectedCategory('All')}
                    >
                      Clear Category Filter
                    </Button>
                  )}
                  <Button
                    variant="primary"
                    size="sm"
                    rounded="pill"
                    onClick={() => setIsComposerOpen(true)}
                  >
                    Share Anonymously
                  </Button>
                </div>
              </Card>
            ) : (
              filteredPosts.map((post) => (
                <CommunityPostCard
                  key={post.id}
                  post={post}
                  onToggleSupport={handleToggleSupport}
                  onOpenComments={(p) => setActivePostForComments(p)}
                  onOpenReport={(p) => setActivePostForReport(p)}
                />
              ))
            )}

            {/* Mindful Pause Widget (Non-addictive closing indicator) */}
            {filteredPosts.length > 0 && (
              <div className="p-6 rounded-calm bg-canvas-muted/70 border border-canvas-border text-center space-y-1.5 mt-8">
                <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-1">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink-primary">
                  You've caught up with recent discussions
                </h4>
                <p className="text-xs text-ink-muted max-w-md mx-auto leading-relaxed">
                  SafeSpace avoids infinite addictive scrolling. Take a mindful pause, drink some water, and remember that whatever challenge you are facing, you are capable of getting through it.
                </p>
              </div>
            )}

          </div>

          {/* Supportive Sidebar (Guidelines, Sanctuary Promise, Helpline) */}
          <div className="hidden lg:flex lg:col-span-4 flex-col space-y-4 text-left">
            
            {/* Sanctuary Promise Card */}
            <Card variant="pastelTeal" className="p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-teal-700" />
                <span>Sanctuary Promise</span>
              </div>
              <p className="text-xs text-teal-900/90 leading-relaxed">
                SafeSpace is a non-addictive, supportive discussion board. There are no follower counts, public profiles, or vanity metrics. Every student's voice is heard equally.
              </p>
            </Card>

            {/* Strict Privacy Shield Badge */}
            <div className="p-4 rounded-calm bg-white border border-canvas-border space-y-2 shadow-calm-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-ink-primary">
                <EyeOff className="w-4 h-4 text-teal-700" />
                <span>100% Privacy Enforced</span>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">
                Your posts and comments are completely decoupled from your account identity. Peers and faculty will never see your name, college roll number, or email.
              </p>
            </div>

            {/* Community Guidelines Card */}
            <Card className="p-5 space-y-3 bg-white border border-canvas-border shadow-calm-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                Forum Guidelines
              </h3>
              <ul className="text-xs text-ink-muted space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-teal-700 font-bold">•</span>
                  <span><strong>Empathy first:</strong> Offer constructive, gentle encouragement.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-700 font-bold">•</span>
                  <span><strong>Respect anonymity:</strong> Never attempt to guess or reveal someone's identity.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-700 font-bold">•</span>
                  <span><strong>No judgment:</strong> Everyone faces unique challenges in college life.</span>
                </li>
              </ul>
            </Card>

            {/* Quick 24/7 Helpline */}
            <div className="p-4 rounded-calm bg-rose-50/80 border border-rose-200 text-xs text-rose-950 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-rose-900">
                <PhoneCall className="w-4 h-4 text-rose-700" />
                <span>Need Urgent Support?</span>
              </div>
              <p className="text-rose-900/90 text-xs leading-relaxed">
                If you or a friend are feeling overwhelmed, confidential support is available 24/7:
              </p>
              <div className="pt-1 font-bold text-rose-950">
                KIRAN Helpline: <span className="underline">1800-599-0019</span> (Toll-Free)
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* 6. Mobile Bottom Navigation */}
      <BottomNav
        activeTab="community"
        onTabChange={(tab) => {
          if (tab === 'home') onBackToHome();
        }}
        onOpenPostModal={() => setIsComposerOpen(true)}
      />

      {/* 7. Report Post Modal */}
      <ReportModal
        isOpen={Boolean(activePostForReport)}
        post={activePostForReport}
        onClose={() => setActivePostForReport(null)}
      />

      {/* 8. Comments & Discussion Drawer */}
      <CommentsDrawer
        isOpen={Boolean(activePostForComments)}
        post={activePostForComments}
        comments={activePostForComments ? (commentsByPost[activePostForComments.id] || []) : []}
        onAddComment={handleAddComment}
        onClose={() => setActivePostForComments(null)}
      />

    </div>
  );
};
