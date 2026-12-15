import React, { useState } from 'react';
import { Send, EyeOff, ShieldCheck, HeartHandshake, CheckCircle2, MessageSquare } from 'lucide-react';
import { Modal } from '../../../components/common/Modal';
import { Button } from '../../../components/common/Button';
import { Avatar } from '../../../components/common/Avatar';
import { Badge } from '../../../components/common/Badge';

/**
 * DiscussionModal Component
 * Shows full peer discussion thread with strict anonymity and allows adding anonymous replies.
 */
export const DiscussionModal = ({
  isOpen,
  onClose,
  experience,
  onAddReply = () => {},
}) => {
  const [replyText, setReplyText] = useState('');

  const quickPrompts = [
    "I'm going through the exact same thing 🤝",
    "Take it one day at a time, you're not alone 🌱",
    "Sending strength & positive thoughts ✨",
  ];

  if (!experience) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    onAddReply(experience.id, replyText.trim());
    setReplyText('');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Peer Experience Discussion"
      subtitle="Connect with students sharing similar challenges. 100% anonymous."
      maxWidth="max-w-lg"
    >
      <div className="space-y-4 text-left">
        
        {/* Experience Overview Banner */}
        <div className="p-4 rounded-calm bg-teal-50/70 border border-teal-100 space-y-2">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span className="font-bold text-teal-950 flex items-center gap-1.5">
              <EyeOff className="w-3.5 h-3.5 text-teal-700" />
              {experience.author}
            </span>
            <span className="text-[11px] text-teal-800 font-medium">
              {experience.timeAgo}
            </span>
          </div>

          <h4 className="text-sm font-bold text-ink-primary">
            "{experience.headline}"
          </h4>

          <p className="text-xs text-ink-secondary leading-relaxed">
            {experience.experienceSnippet}
          </p>

          <div className="pt-1 flex flex-wrap gap-1">
            {experience.topics.map((t) => (
              <span
                key={t}
                className="text-[10px] font-semibold bg-white text-teal-900 px-2 py-0.5 rounded-full border border-teal-200"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Discussion Replies List */}
        <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
          <div className="flex items-center justify-between text-xs text-ink-muted pb-1 border-b border-canvas-border">
            <span className="font-bold uppercase tracking-wider text-ink-secondary text-[11px]">
              {experience.discussion?.length || 0} Supportive Peer Replies
            </span>
            <span className="text-[10px] text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full font-medium">
              Safe Discussion
            </span>
          </div>

          {!experience.discussion || experience.discussion.length === 0 ? (
            <div className="py-6 text-center text-xs text-ink-muted space-y-1">
              <MessageSquare className="w-6 h-6 text-teal-600 mx-auto mb-1.5" />
              <p className="font-medium text-ink-secondary">No replies yet.</p>
              <p>Be the first peer to leave an encouraging word.</p>
            </div>
          ) : (
            experience.discussion.map((reply) => (
              <div
                key={reply.id}
                className="p-3 rounded-calm bg-canvas-subtle border border-canvas-border space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar size="sm" seed={reply.avatarSeed || 2} />
                    <span className="text-xs font-bold text-ink-primary">
                      {reply.author === 'Anonymous User' ? 'Anonymous User' : 'Anonymous Student'}
                    </span>
                  </div>
                  <span className="text-[10px] text-ink-muted">{reply.timeAgo}</span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed pl-8">
                  {reply.text}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Quick words of comfort */}
        <div className="space-y-1 pt-1">
          <p className="text-[11px] font-semibold text-ink-muted">Quick encouraging words:</p>
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setReplyText(p)}
                className="text-[11px] px-2.5 py-1 rounded-calm-pill bg-canvas-muted hover:bg-teal-50 hover:text-teal-900 border border-canvas-border text-ink-secondary transition-all cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Add Anonymous Reply Form */}
        <form onSubmit={handleSubmit} className="pt-2 border-t border-canvas-border space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Leave an encouraging peer response..."
              className="flex-1 bg-white rounded-calm-pill border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 px-4 py-2 text-xs text-ink-primary placeholder-ink-light outline-none transition-all shadow-calm-xs"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              rounded="pill"
              disabled={!replyText.trim()}
              rightIcon={<Send className="w-3 h-3" />}
            >
              Reply
            </Button>
          </div>

          <div className="flex items-center justify-between text-[11px] text-ink-muted px-1">
            <span className="flex items-center gap-1 text-teal-800 font-medium">
              <EyeOff className="w-3 h-3 text-teal-600" />
              Replying as Anonymous Student
            </span>
            <span>No personal identity revealed</span>
          </div>
        </form>

      </div>
    </Modal>
  );
};
