import React from 'react';
import { MessageSquare, HeartHandshake, Bookmark, Clock, Check, Sparkles } from 'lucide-react';
import { Card } from '../../../components/common/Card';
import { Badge } from '../../../components/common/Badge';
import { Avatar } from '../../../components/common/Avatar';
import { Button } from '../../../components/common/Button';

/**
 * ExperienceCard Component
 * Displays a recommended peer experience based on shared student concerns.
 * 
 * STRICT PRIVACY:
 * - Author is NEVER a real name, username, roll number, or email.
 * - Displays strictly "Anonymous Student" or "Anonymous User".
 * - Uses abstract nature / geometric SVG avatar only.
 * 
 * Layout:
 * Anonymous Student
 * Topics: Academics • Placement • Stress
 * "People discussing similar experiences"
 * [View Discussion] [Connect]
 */
export const ExperienceCard = ({
  experience,
  onViewDiscussion = () => {},
  onToggleConnect = () => {},
}) => {
  // Enforce privacy rule
  const safeAuthor = experience.author === 'Anonymous User' ? 'Anonymous User' : 'Anonymous Student';

  return (
    <Card
      variant="default"
      hoverable
      padding="none"
      className="p-5 sm:p-6 text-left border border-canvas-border hover:border-teal-200 transition-all bg-white shadow-calm rounded-calm"
    >
      {/* 1. Header: Avatar + Anonymous Label + Topic String */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-canvas-border/70">
        
        <div className="flex items-start gap-3">
          {/* Generic Abstract Anonymous Avatar */}
          <Avatar
            size="md"
            seed={experience.avatarSeed || 1}
            aria-label="Generic anonymous avatar"
          />

          <div className="space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm sm:text-base font-bold text-ink-primary tracking-tight">
                {safeAuthor}
              </span>
              <span className="text-[10px] font-semibold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                Peer Match
              </span>
            </div>

            {/* Topics: Academics • Placement • Stress */}
            <p className="text-xs text-ink-muted">
              <span className="font-semibold text-teal-900">Topics:</span>{' '}
              <span className="font-medium text-ink-secondary">
                {experience.topics.join(' • ')}
              </span>
            </p>
          </div>
        </div>

        {/* Relative Timestamp & Active Peers */}
        <div className="flex items-center gap-2 text-xs text-ink-muted self-start sm:self-auto">
          <Clock className="w-3.5 h-3.5 text-ink-light" />
          <span>{experience.timeAgo || 'Recently'}</span>
        </div>

      </div>

      {/* 2. Experience Content & Headline */}
      <div className="py-3.5 space-y-2">
        <h4 className="text-sm sm:text-base font-semibold text-ink-primary leading-snug">
          "{experience.headline}"
        </h4>
        
        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
          {experience.experienceSnippet}
        </p>

        {/* Suggestion Context (Empathetic resonance without fake ML percentages) */}
        {experience.resonanceReason && (
          <div className="pt-1 flex items-center gap-1.5 text-[11px] text-teal-800 font-medium">
            <Sparkles className="w-3 h-3 text-teal-600 shrink-0" />
            <span>{experience.resonanceReason}</span>
          </div>
        )}
      </div>

      {/* 3. Action Buttons: [View Discussion] & [Connect] */}
      <div className="pt-3 border-t border-canvas-border/70 flex flex-wrap items-center justify-between gap-3">
        
        {/* Discussion Peer Stats */}
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <span className="flex items-center gap-1 font-medium">
            <MessageSquare className="w-3.5 h-3.5 text-teal-700" />
            {experience.repliesCount} peer replies
          </span>
          <span>•</span>
          <span>{experience.activePeersCount} students relate</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Connect Anonymously Button */}
          <Button
            variant={experience.hasConnected ? 'secondary' : 'outline'}
            size="sm"
            rounded="pill"
            onClick={() => onToggleConnect(experience.id)}
            leftIcon={experience.hasConnected ? <Check className="w-3.5 h-3.5 text-teal-700" /> : <Bookmark className="w-3.5 h-3.5 text-ink-muted" />}
            className="flex-1 sm:flex-initial text-xs font-semibold cursor-pointer"
          >
            {experience.hasConnected ? 'Connected' : 'Connect'}
          </Button>

          {/* View Discussion Button */}
          <Button
            variant="primary"
            size="sm"
            rounded="pill"
            onClick={() => onViewDiscussion(experience)}
            leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
            className="flex-1 sm:flex-initial text-xs font-bold cursor-pointer shadow-calm-xs"
          >
            View Discussion
          </Button>
        </div>

      </div>

    </Card>
  );
};
