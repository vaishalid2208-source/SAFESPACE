import React from 'react';
import { Heart, MessageSquare, Flag, Clock, ShieldCheck } from 'lucide-react';
import { Card } from '../../../components/common/Card';
import { Badge } from '../../../components/common/Badge';
import { Avatar } from '../../../components/common/Avatar';

/**
 * CommunityPostCard Component
 * Displays a single discussion post with strict anonymity.
 * 
 * STRICT PRIVACY GUARANTEE:
 * - Author is NEVER a real name, username, roll number, or email.
 * - Always displays strictly "Anonymous Student" or "Anonymous User".
 * - Never renders personal profile pictures; uses abstract nature/geometric tokens.
 * 
 * Structure:
 * - Anonymous label ("Anonymous Student" or "Anonymous User")
 * - Category ("Academics", "Career", etc.)
 * - Post title/content
 * - Relative time ("2 hours ago")
 * - Support/like count ("♡ 24")
 * - Comment count ("💬 12")
 * - Report option ("🚩 Report")
 */
export const CommunityPostCard = ({
  post,
  onToggleSupport = () => {},
  onOpenComments = () => {},
  onOpenReport = () => {},
}) => {
  // Enforce privacy rule: Author must strictly be 'Anonymous User' or 'Anonymous Student'
  const safeAuthor = post.author === 'Anonymous User' ? 'Anonymous User' : 'Anonymous Student';

  // Category badge color mapping using calm pastel tones
  const getCategoryVariant = (cat) => {
    switch (cat) {
      case 'Academics':
        return 'teal';
      case 'Career':
        return 'sage';
      case 'Mental Health':
      case 'Stress':
        return 'lavender';
      case 'Campus Life':
      case 'Hostel':
        return 'peach';
      case 'Relationships':
        return 'rose';
      case 'Family':
        return 'neutral';
      default:
        return 'teal';
    }
  };

  return (
    <Card
      variant="default"
      hoverable
      padding="none"
      className="p-5 sm:p-6 text-left border border-canvas-border hover:border-teal-200/90 transition-all bg-white shadow-calm rounded-calm"
    >
      {/* 1. Header: Generic Avatar, Anonymous Label, Category, Time */}
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-canvas-border/60">
        <div className="flex items-center gap-3">
          {/* Generic Abstract Anonymous Avatar */}
          <Avatar
            size="md"
            seed={post.avatarSeed || 1}
            aria-label="Generic anonymous avatar"
          />

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm sm:text-base font-bold text-ink-primary tracking-tight">
                {safeAuthor}
              </span>

              {post.isMyPost && (
                <span className="text-[10px] font-semibold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                  Your post
                </span>
              )}
            </div>

            {/* Category and Relative Timestamp */}
            <div className="flex items-center gap-2 mt-0.5 text-xs text-ink-muted">
              <span className="font-medium text-teal-800">
                {post.category}
              </span>
              <span className="text-canvas-border font-bold">•</span>
              <span className="flex items-center gap-1 text-ink-muted">
                <Clock className="w-3 h-3 text-ink-light" />
                {post.timeAgo || 'Recently'}
              </span>
            </div>
          </div>
        </div>

        {/* Category Pill Badge */}
        <Badge variant={getCategoryVariant(post.category)} size="sm">
          {post.category}
        </Badge>
      </div>

      {/* 2. Post Content */}
      <div className="py-4">
        <p className="text-sm sm:text-[15px] text-ink-primary leading-relaxed whitespace-pre-line font-normal">
          "{post.content}"
        </p>
      </div>

      {/* 3. Footer Actions: Support (♡), Comment (💬), Report (🚩) */}
      <div className="pt-3 border-t border-canvas-border/60 flex items-center justify-between text-xs sm:text-sm">
        
        {/* Support & Comment Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Support / Like Button: ♡ count */}
          <button
            type="button"
            onClick={() => onToggleSupport(post.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-calm-pill font-semibold transition-all duration-150 cursor-pointer select-none ${
              post.hasSupported
                ? 'bg-rose-50 text-rose-700 border border-rose-200 shadow-calm-xs'
                : 'bg-canvas-muted text-ink-secondary hover:bg-canvas-border hover:text-ink-primary border border-transparent'
            }`}
            title={post.hasSupported ? 'Supported' : 'Express support'}
            aria-label={`Support post: currently ${post.supportCount} supports`}
          >
            <Heart
              className={`w-4 h-4 transition-transform active:scale-125 ${
                post.hasSupported ? 'fill-rose-500 text-rose-500' : 'text-ink-muted stroke-[2]'
              }`}
            />
            <span className="font-medium">{post.supportCount}</span>
          </button>

          {/* Comment Count Button: 💬 count */}
          <button
            type="button"
            onClick={() => onOpenComments(post)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-calm-pill bg-canvas-muted text-ink-secondary hover:bg-canvas-border hover:text-ink-primary font-medium transition-colors cursor-pointer border border-transparent select-none"
            title="Read supportive replies"
            aria-label={`View discussion: currently ${post.commentCount} comments`}
          >
            <MessageSquare className="w-4 h-4 text-ink-muted stroke-[2]" />
            <span>{post.commentCount}</span>
          </button>

        </div>

        {/* Report Option: 🚩 Report */}
        <button
          type="button"
          onClick={() => onOpenReport(post)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-calm-pill text-ink-muted hover:text-rose-700 hover:bg-rose-50 text-xs font-medium transition-colors cursor-pointer select-none"
          title="Report inappropriate content or identity leak"
          aria-label="Report this post"
        >
          <Flag className="w-3.5 h-3.5 stroke-[2]" />
          <span>Report</span>
        </button>

      </div>
    </Card>
  );
};
