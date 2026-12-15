import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Sparkles, 
  ArrowLeft, 
  ShieldCheck, 
  EyeOff, 
  HeartHandshake, 
  MessageSquare, 
  Filter, 
  Compass, 
  CheckCircle2,
  BookmarkCheck,
  RefreshCw
} from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { BottomNav } from '../../components/layout/BottomNav';
import { ExperienceCard } from './components/ExperienceCard';
import { DiscussionModal } from './components/DiscussionModal';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { 
  COMMON_TOPIC_CLUSTERS, 
  fetchRecommendedExperiences,
  INITIAL_EXPERIENCES 
} from './services/recommendationService';

/**
 * FindYourCommunityScreen Component
 * 
 * PURPOSE:
 * Help users discover relevant peer experiences based on similar concerns.
 * 
 * STRICT PRIVACY GUARANTEE:
 * - Do NOT reveal real identities.
 * - Always uses "Anonymous Student" or "Anonymous User".
 * - Never displays profile photos; only generic abstract SVG tokens.
 * - Zero roll numbers, emails, college names, or usernames.
 * 
 * API READINESS:
 * Connected via recommendationService, ready to accept recommendations from a
 * Python / Flask similarity backend (e.g. TF-IDF, sentence embeddings).
 * Does not hardcode fake ML similarity percentages.
 */
export const FindCommunityScreen = ({
  onBack,
  onBackToHome = () => {},
  onNavigateToCommunity = () => {},
  onOpenPostConcern = () => {},
  onNavigateToCalmRoom = () => {},
  onNavigate = () => {},
}) => {
  // Navigation / View state
  const [activeTab, setActiveTab] = useState('experiences'); // 'experiences' | 'connected'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState(null);

  // Recommendation items state
  const [experiences, setExperiences] = useState(INITIAL_EXPERIENCES);
  const [isLoading, setIsLoading] = useState(false);
  const [activeExperienceForModal, setActiveExperienceForModal] = useState(null);
  const [feedbackBanner, setFeedbackBanner] = useState('');

  // Fetch or filter recommendations when query or selectedTopic changes
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    const selectedCluster = COMMON_TOPIC_CLUSTERS.find(t => t.id === selectedTopicId);
    const selectedTags = selectedCluster ? selectedCluster.tags : [];

    fetchRecommendedExperiences({
      query: searchQuery,
      selectedTopics: selectedTags,
    }).then((results) => {
      if (isMounted) {
        setExperiences(results);
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [searchQuery, selectedTopicId]);

  // Handle anonymous connect toggle
  const handleToggleConnect = (experienceId) => {
    setExperiences(prev =>
      prev.map(exp => {
        if (exp.id === experienceId) {
          const nextState = !exp.hasConnected;
          setFeedbackBanner(
            nextState
              ? 'Privately connected to this peer topic. Your identity remains 100% anonymous.'
              : 'Removed from your private connections.'
          );
          setTimeout(() => setFeedbackBanner(''), 3500);
          return {
            ...exp,
            hasConnected: nextState,
          };
        }
        return exp;
      })
    );
  };

  // Handle adding anonymous reply in discussion modal
  const handleAddReply = (experienceId, text) => {
    const newReply = {
      id: 'r-' + Date.now(),
      author: 'Anonymous Student',
      avatarSeed: Math.floor(Math.random() * 5) + 1,
      timeAgo: 'Just now',
      text: text,
    };

    setExperiences(prev =>
      prev.map(exp => {
        if (exp.id === experienceId) {
          const updatedDiscussion = [...(exp.discussion || []), newReply];
          const updatedExp = {
            ...exp,
            repliesCount: exp.repliesCount + 1,
            discussion: updatedDiscussion,
          };
          if (activeExperienceForModal?.id === experienceId) {
            setActiveExperienceForModal(updatedExp);
          }
          return updatedExp;
        }
        return exp;
      })
    );
  };

  // Filter for 'Connected' tab
  const displayedExperiences = activeTab === 'connected'
    ? experiences.filter(e => e.hasConnected)
    : experiences;

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900 pb-28 md:pb-16">
      
      {/* 1. Desktop Navbar */}
      <Navbar
        activeTab="find-community"
        onBack={onBack}
        onTabChange={(tab) => {
          if (tab === 'home') onBackToHome();
          else if (tab === 'community') onNavigateToCommunity();
          else if (tab === 'calm-room') onNavigateToCalmRoom();
          else onNavigate(tab);
        }}
      />

      {/* 2. Main Page Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6 text-left">
        
        {/* Header: Title & Privacy Guarantee */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-canvas-border/80">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary font-sans">
                Find Your Community
              </h1>
              <Badge variant="teal" size="sm" icon={<EyeOff className="w-3 h-3 text-teal-700" />}>
                100% Anonymous Peer Matching
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted max-w-2xl leading-relaxed">
              Discover students navigating similar academic, placement, or campus experiences. Share comfort and practical advice without ever revealing your personal identity.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              rounded="pill"
              onClick={onNavigateToCommunity}
              leftIcon={<Users className="w-3.5 h-3.5 text-teal-700" />}
              className="text-xs font-semibold"
            >
              General Forum
            </Button>
            <Button
              variant="primary"
              size="sm"
              rounded="pill"
              onClick={onOpenPostConcern}
              className="text-xs font-bold shadow-calm-xs"
            >
              Share Concern
            </Button>
          </div>
        </div>

        {/* Temporary Feedback Notification */}
        {feedbackBanner && (
          <div className="p-3.5 rounded-calm bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="font-semibold">{feedbackBanner}</span>
          </div>
        )}

        {/* 3. Search Bar for Concern Matching */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-ink-secondary">
            Discover peers by shared concern
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-ink-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search concerns (e.g. placement preparation, LeetCode burnout, hostel homesickness)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-calm-pill border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 pl-10 pr-10 py-2.5 text-xs sm:text-sm text-ink-primary placeholder-ink-light outline-none transition-all shadow-calm-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-muted hover:text-ink-primary cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 4. Common Topics Section */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-secondary flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-teal-700" />
              Common Student Topics
            </span>
            {selectedTopicId && (
              <button
                type="button"
                onClick={() => setSelectedTopicId(null)}
                className="text-xs text-teal-700 hover:text-teal-900 font-semibold cursor-pointer"
              >
                Clear Topic Filter
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {COMMON_TOPIC_CLUSTERS.map((cluster) => {
              const isSelected = selectedTopicId === cluster.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => setSelectedTopicId(isSelected ? null : cluster.id)}
                  className={`p-3 rounded-calm border text-left transition-all cursor-pointer flex flex-col justify-between select-none ${
                    isSelected
                      ? 'bg-teal-50/90 border-teal-300 shadow-calm-xs'
                      : 'bg-white hover:bg-canvas-subtle border-canvas-border shadow-calm-xs'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-bold ${isSelected ? 'text-teal-900' : 'text-ink-primary'}`}>
                        {cluster.label}
                      </span>
                      <span className="text-[10px] font-semibold text-teal-800 bg-white/90 px-1.5 py-0.5 rounded-full border border-teal-200 shrink-0">
                        {cluster.activeCount} peers
                      </span>
                    </div>
                    <p className="text-[11px] text-ink-muted line-clamp-2">
                      {cluster.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Sub-tabs: Similar Experiences vs. Saved/Connected */}
        <div className="pt-2 flex items-center justify-between border-b border-canvas-border pb-3">
          <div className="p-1 rounded-calm-pill bg-canvas-muted border border-canvas-border flex items-center">
            <button
              type="button"
              onClick={() => setActiveTab('experiences')}
              className={`px-3.5 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'experiences'
                  ? 'bg-white text-teal-900 shadow-calm-xs'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Suggested Experiences ({experiences.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('connected')}
              className={`px-3.5 py-1.5 rounded-calm-pill text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'connected'
                  ? 'bg-white text-teal-900 shadow-calm-xs'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Connected ({experiences.filter(e => e.hasConnected).length})
            </button>
          </div>

          <div className="text-xs text-ink-muted hidden sm:flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
            <span>Zero identity revealed</span>
          </div>
        </div>

        {/* 6. List of Recommended Experiences */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="py-12 text-center text-xs text-ink-muted space-y-2">
              <RefreshCw className="w-6 h-6 text-teal-600 animate-spin mx-auto" />
              <p>Finding peers discussing similar experiences...</p>
            </div>
          ) : displayedExperiences.length === 0 ? (
            <Card className="p-10 text-center bg-white border border-canvas-border space-y-3">
              <HeartHandshake className="w-8 h-8 text-teal-600 mx-auto" />
              <h3 className="text-base font-bold text-ink-primary">
                {activeTab === 'connected'
                  ? 'No connected topics yet'
                  : 'No peer experiences matched your search'}
              </h3>
              <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
                {activeTab === 'connected'
                  ? 'Click "Connect" on any experience card to privately bookmark discussions you relate with.'
                  : 'Try exploring one of the common topics above or clear your search query.'}
              </p>
              <div className="pt-2 flex items-center justify-center gap-2">
                {(searchQuery || selectedTopicId) && (
                  <Button
                    variant="outline"
                    size="sm"
                    rounded="pill"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedTopicId(null);
                    }}
                  >
                    Reset Filters
                  </Button>
                )}
                <Button
                  variant="primary"
                  size="sm"
                  rounded="pill"
                  onClick={onOpenPostConcern}
                >
                  Share Your Experience
                </Button>
              </div>
            </Card>
          ) : (
            displayedExperiences.map((exp) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                onViewDiscussion={(e) => setActiveExperienceForModal(e)}
                onToggleConnect={handleToggleConnect}
              />
            ))
          )}
        </div>

      </main>

      {/* 7. Mobile Bottom Navigation */}
      <BottomNav
        activeTab="community"
        onTabChange={(tab) => {
          if (tab === 'home') onBackToHome();
          if (tab === 'community') onNavigateToCommunity();
        }}
        onOpenPostModal={onOpenPostConcern}
      />

      {/* 8. Discussion Modal */}
      <DiscussionModal
        isOpen={Boolean(activeExperienceForModal)}
        experience={activeExperienceForModal}
        onClose={() => setActiveExperienceForModal(null)}
        onAddReply={handleAddReply}
      />

    </div>
  );
};
