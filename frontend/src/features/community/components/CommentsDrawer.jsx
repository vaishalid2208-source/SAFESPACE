import React, { useState } from 'react';
import { Send, EyeOff, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react';
import { Modal } from '../../../components/common/Modal';
import { Button } from '../../../components/common/Button';
import { Avatar } from '../../../components/common/Avatar';
import { Badge } from '../../../components/common/Badge';

/**
 * CommentsDrawer Component
 * Allows students to view and add anonymous supportive peer replies.
 * 
 * STRICT PRIVACY:
 * All replies are strictly displayed as "Anonymous Student" or "Anonymous User".
 * No real names, emails, roll numbers, or profile photos.
 */
export const CommentsDrawer = ({
  isOpen,
  onClose,
  post,
  comments = [],
  onAddComment = () => {},
}) => {
  const [commentText, setCommentText] = useState('');

  // Quick supportive prompts to make replying low-stress
  const supportivePrompts = [
    "You are not alone in this 🤝",
    "Take it one step at a time 🌱",
    "Sending strength & positive thoughts ✨",
    "I went through something similar, you've got this 🤍",
  ];

  const handlePromptClick = (prompt) => {
    setCommentText(prompt);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !post) return;

    onAddComment(post.id, commentText.trim());
    setCommentText('');
  };

  if (!post) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Supportive Peer Discussion"
      subtitle="Encourage your classmate. All replies are 100% anonymous."
      maxWidth="max-w-lg"
    >
      <div className="space-y-4 text-left">
        
        {/* Original Post Context Banner */}
        <div className="p-3.5 rounded-calm bg-teal-50/70 border border-teal-100 text-xs space-y-1.5">
          <div className="flex items-center justify-between text-ink-muted">
            <span className="font-bold text-teal-900 flex items-center gap-1.5">
              <EyeOff className="w-3.5 h-3.5 text-teal-700" />
              {post.author || 'Anonymous Student'}
            </span>
            <Badge variant="teal" size="sm">
              {post.category}
            </Badge>
          </div>
          <p className="text-ink-secondary italic leading-relaxed">
            "{post.content}"
          </p>
        </div>

        {/* List of Anonymous Comments */}
        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
          <div className="flex items-center justify-between text-xs text-ink-muted pb-1 border-b border-canvas-border">
            <span className="font-bold uppercase tracking-wider text-ink-secondary text-[11px]">
              {comments.length} Anonymous {comments.length === 1 ? 'Reply' : 'Replies'}
            </span>
            <span className="text-[10px] text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full font-medium">
              Calm Discussion
            </span>
          </div>

          {comments.length === 0 ? (
            <div className="py-6 text-center text-xs text-ink-muted space-y-1">
              <HeartHandshake className="w-6 h-6 text-teal-600 mx-auto mb-1.5" />
              <p className="font-medium text-ink-secondary">No replies yet.</p>
              <p>Be the first peer to leave an encouraging word.</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="p-3 rounded-calm bg-canvas-subtle border border-canvas-border space-y-1.5 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar size="sm" seed={comment.avatarSeed || 2} />
                    <span className="text-xs font-bold text-ink-primary">
                      {comment.author === 'Anonymous User' ? 'Anonymous User' : 'Anonymous Student'}
                    </span>
                  </div>
                  <span className="text-[10px] text-ink-muted">{comment.timeAgo}</span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed pl-8">
                  {comment.text}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Quick Suggestion Pills */}
        <div className="space-y-1 pt-1">
          <p className="text-[11px] font-semibold text-ink-muted">Quick words of encouragement:</p>
          <div className="flex flex-wrap gap-1.5">
            {supportivePrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handlePromptClick(prompt)}
                className="text-[11px] px-2.5 py-1 rounded-calm-pill bg-canvas-muted hover:bg-teal-50 hover:text-teal-900 border border-canvas-border text-ink-secondary transition-all cursor-pointer select-none"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Add Anonymous Comment Form */}
        <form onSubmit={handleSubmit} className="pt-2 border-t border-canvas-border space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a supportive reply..."
              className="flex-1 bg-white rounded-calm-pill border border-canvas-border hover:border-teal-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:ring-offset-1 px-4 py-2 text-xs text-ink-primary placeholder-ink-light outline-none transition-all"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              rounded="pill"
              disabled={!commentText.trim()}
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
            <span className="text-ink-muted">Judgment-free zone</span>
          </div>
        </form>

      </div>
    </Modal>
  );
};
