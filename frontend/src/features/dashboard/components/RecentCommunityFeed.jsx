import React, { useState } from 'react';
import { 
  Users, 
  Heart, 
  MessageSquare, 
  Sparkles, 
  Clock, 
  ArrowRight,
  ShieldAlert,
  Share2
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../../components/common/Card';
import { Avatar } from '../../../components/common/Avatar';
import { Badge } from '../../../components/common/Badge';
import { Button } from '../../../components/common/Button';
import { AnonymousBadge } from '../../../components/privacy/AnonymousBadge';

export const RecentCommunityFeed = ({
  onNavigateToCommunity = () => {},
  onOpenPostConcern = () => {},
}) => {
  // Curated, 100% anonymous sample student posts
  const [posts, setPosts] = useState([
    {
      id: 'post-1',
      authorLabel: 'Anonymous Student',
      authorSub: 'Engineering • 2nd Year',
      avatarSeed: 1,
      timeAgo: '24m ago',
      tags: ['#ExamAnxiety', '#SeekingAdvice'],
      tagVariant: 'teal',
      content: "Midterm exam season is starting next Monday and I'm feeling paralyzed by overthinking. Does anyone have techniques for calming down when notes just blur together?",
      supportCount: 19,
      hasSupported: false,
      replyCount: 7,
    },
    {
      id: 'post-2',
      authorLabel: 'Anonymous Student',
      authorSub: 'Hostel Resident',
      avatarSeed: 2,
      timeAgo: '2h ago',
      tags: ['#HostelLife', '#Homesick'],
      tagVariant: 'lavender',
      content: "First semester living away from family. Some evenings the room gets too quiet and thoughts wander. Reminding myself that it takes time to build a routine in a new campus.",
      supportCount: 34,
      hasSupported: true,
      replyCount: 12,
    },
    {
      id: 'post-3',
      authorLabel: 'Anonymous User',
      authorSub: 'Final Year Student',
      avatarSeed: 4,
      timeAgo: '4h ago',
      tags: ['#SmallWin', '#SelfCare'],
      tagVariant: 'sage',
      content: "Instead of staying glued to interview preparation all weekend, I took a 30-minute quiet walk around the university grounds without checking my notifications once. Head feels so much lighter.",
      supportCount: 42,
      hasSupported: false,
      replyCount: 5,
    },
  ]);

  const handleSupportToggle = (postId) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          hasSupported: !post.hasSupported,
          supportCount: post.hasSupported ? post.supportCount - 1 : post.supportCount + 1,
        };
      }
      return post;
    }));
  };

  return (
    <section className="space-y-4 text-left">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-ink-primary tracking-tight">
              Community Reflections
            </h2>
            <Badge variant="teal" size="sm">Anonymous Feed</Badge>
          </div>
          <p className="text-xs text-ink-muted mt-0.5">
            Real peer experiences from students in your university community.
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateToCommunity}
          className="text-xs font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1 hover:underline"
        >
          <span>View All Discussions</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Feed Cards List */}
      <div className="space-y-3.5">
        {posts.map((post) => (
          <Card
            key={post.id}
            variant="default"
            hoverable
            padding="sm"
            className="sm:p-5"
          >
            {/* Post Header: Anonymized identity only */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-canvas-border/60">
              <div className="flex items-center gap-3">
                <Avatar size="md" seed={post.avatarSeed} />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-ink-primary">
                      {post.authorLabel}
                    </span>
                    <AnonymousBadge label="Identity Protected" />
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-ink-muted mt-0.5">
                    <span>{post.authorSub}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-ink-light" />
                      {post.timeAgo}
                    </span>
                  </div>
                </div>
              </div>

              {/* Category Tag */}
              <div className="hidden sm:flex items-center gap-1.5">
                {post.tags.map((t, idx) => (
                  <Badge key={idx} variant={post.tagVariant} size="sm">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Post Content */}
            <div className="py-3">
              <p className="text-sm text-ink-secondary leading-relaxed">
                "{post.content}"
              </p>
              {/* Mobile Tags */}
              <div className="flex sm:hidden flex-wrap gap-1.5 mt-2">
                {post.tags.map((t, idx) => (
                  <Badge key={idx} variant={post.tagVariant} size="sm">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Post Actions: Empathetic Support Reactions */}
            <div className="pt-2 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSupportToggle(post.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-calm-pill font-medium transition-all ${
                    post.hasSupported
                      ? 'bg-rose-50 text-rose-700 border border-rose-200 shadow-xs'
                      : 'bg-canvas-muted text-ink-secondary hover:bg-canvas-border hover:text-ink-primary'
                  }`}
                  title="Send peer empathy"
                >
                  <Heart className={`w-3.5 h-3.5 ${post.hasSupported ? 'fill-rose-500 text-rose-500' : 'text-ink-muted'}`} />
                  <span>{post.hasSupported ? 'Supported' : 'Send Care'} ({post.supportCount})</span>
                </button>

                <button
                  type="button"
                  onClick={onNavigateToCommunity}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-calm-pill bg-canvas-muted text-ink-secondary hover:bg-canvas-border hover:text-ink-primary font-medium transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-ink-muted" />
                  <span>Comments ({post.replyCount})</span>
                </button>
              </div>

              <span className="text-[11px] text-ink-muted hidden sm:inline">
                Judgment-free peer support
              </span>
            </div>

          </Card>
        ))}
      </div>

      {/* Community Invite Card */}
      <div className="p-4 rounded-calm bg-teal-50/70 border border-teal-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-start gap-2.5">
          <div className="p-1.5 rounded-full bg-teal-100 text-teal-700 shrink-0">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <p className="font-bold text-teal-950">Have something on your mind today?</p>
            <p className="text-teal-800 leading-relaxed">
              Share what you are going through. Your thoughts remain anonymous, and fellow students are here to listen.
            </p>
          </div>
        </div>
        <Button
          variant="primary"
          size="sm"
          rounded="pill"
          onClick={onOpenPostConcern}
          className="shrink-0 self-start sm:self-auto"
        >
          Share a Concern
        </Button>
      </div>

    </section>
  );
};
