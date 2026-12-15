import React, { useState, useEffect, useCallback } from 'react';
import {
  BookHeart,
  Lock,
  Sparkles,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import { BackButton } from '../../components/common/BackButton';
import { Button } from '../../components/common/Button';
import {
  JOURNAL_PROMPTS,
  getUserJournalEntries,
  createJournalEntry,
  updateJournalEntry,
  deleteJournalEntry,
} from './services/journalService';

function formatJournalDate(isoString) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

/**
 * SafeSpace Private Journal Screen
 *
 * Owner-only private journaling sanctuary:
 * - Create entries with title, written content, and optional prompt inspiration
 * - Automatic creation date association
 * - View, edit, and delete own entries
 */
export const JournalScreen = ({ userId, onBack = () => {} }) => {
  const [entries, setEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activePrompt, setActivePrompt] = useState(JOURNAL_PROMPTS[0]);

  // Create form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  // Edit / delete state
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editError, setEditError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const loadEntries = useCallback(async () => {
    setIsLoading(true);
    try {
      const list = await getUserJournalEntries(userId);
      setEntries(list);
    } catch (err) {
      setFormError(err?.message || 'Unable to load your journal entries.');
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const showTemporaryStatus = (message) => {
    setStatusMessage(message);
    setTimeout(() => setStatusMessage(''), 3500);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    setFormError('');
    setIsSaving(true);
    try {
      const created = await createJournalEntry({
        userId,
        title,
        content,
        promptUsed: activePrompt,
      });
      setEntries((prev) => [created, ...prev]);
      setTitle('');
      setContent('');
      showTemporaryStatus('Journal entry saved privately.');
    } catch (err) {
      setFormError(err?.message || 'Could not save your journal entry.');
    } finally {
      setIsSaving(false);
    }
  };

  const startEditing = (entry) => {
    setEditingId(entry._id);
    setEditTitle(entry.title);
    setEditContent(entry.content);
    setEditError('');
    setConfirmDeleteId(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditTitle('');
    setEditContent('');
    setEditError('');
  };

  const handleSaveEdit = async (entryId) => {
    setEditError('');
    try {
      const updated = await updateJournalEntry({
        userId,
        entryId,
        title: editTitle,
        content: editContent,
      });
      setEntries((prev) =>
        prev.map((item) => (item._id === entryId ? updated : item))
      );
      cancelEditing();
      showTemporaryStatus('Journal entry updated.');
    } catch (err) {
      setEditError(err?.message || 'Unable to update entry.');
    }
  };

  const handleDelete = async (entryId) => {
    try {
      await deleteJournalEntry({ userId, entryId });
      setEntries((prev) => prev.filter((item) => item._id !== entryId));
      setConfirmDeleteId(null);
      showTemporaryStatus('Journal entry deleted.');
    } catch (err) {
      setFormError(err?.message || 'Unable to delete entry.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-canvas via-sage-50/40 to-lavender-50/50 text-ink-primary selection:bg-teal-100 selection:text-teal-900 pb-16">
      {/* Standalone Top-Left Back Arrow */}
      <BackButton onClick={onBack} className="fixed top-4 left-4 z-40" />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 xl:pt-10 space-y-8">
        {/* Page Header */}
        <header className="space-y-2.5 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-calm-pill bg-white/85 border border-teal-200/80 shadow-calm-xs text-xs font-semibold text-teal-800">
            <Lock className="w-3.5 h-3.5 text-teal-600" />
            <span>Private Personal Journal • Visible Only to You</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-calm bg-teal-600 text-white flex items-center justify-center shadow-calm-sm shrink-0">
              <BookHeart className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary">
                Your Private Journal
              </h1>
              <p className="text-xs sm:text-sm text-ink-secondary">
                Write freely without judgment. Entries stay strictly private to your account.
              </p>
            </div>
          </div>
        </header>

        {/* Status Feedback Banner */}
        {statusMessage && (
          <div
            role="status"
            className="p-3.5 rounded-calm bg-teal-50 border border-teal-200 text-teal-900 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-calm-xs"
          >
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* New Journal Entry Composer */}
        <section className="bg-white/90 backdrop-blur-md rounded-calm-xl border border-canvas-border shadow-calm p-5 sm:p-7 space-y-5 text-left">
          {/* Optional Writing Prompt */}
          <div className="p-3.5 rounded-calm-md bg-lavender-50/75 border border-lavender-200/80 space-y-2">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-lavender-700">
                <Sparkles className="w-3.5 h-3.5" />
                Optional Prompt
              </span>
              <div className="flex flex-wrap gap-1.5">
                {JOURNAL_PROMPTS.map((prompt, idx) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setActivePrompt(prompt)}
                    className={`text-[11px] px-2.5 py-0.5 rounded-calm-pill transition-colors cursor-pointer ${
                      activePrompt === prompt
                        ? 'bg-lavender-600 text-white font-semibold'
                        : 'bg-white/80 text-ink-secondary hover:bg-lavender-100'
                    }`}
                  >
                    Prompt {idx + 1}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs sm:text-sm font-medium text-ink-primary">
              {activePrompt}
            </p>
          </div>

          <form onSubmit={handleCreate} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="journal-title" className="block text-xs sm:text-sm font-semibold text-ink-secondary">
                Entry Title
              </label>
              <input
                id="journal-title"
                type="text"
                maxLength={120}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Give today's reflection a title..."
                className="safe-input"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="journal-content" className="block text-xs sm:text-sm font-semibold text-ink-secondary">
                Your Thoughts
              </label>
              <textarea
                id="journal-content"
                rows={5}
                maxLength={4000}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder={activePrompt}
                className="safe-input resize-y min-h-[130px]"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-calm px-3.5 py-2">
                {formError}
              </p>
            )}

            <div className="flex items-center justify-between gap-3 pt-1 flex-wrap">
              <span className="text-[11px] text-ink-muted">
                Creation date is recorded automatically
              </span>
              <Button
                type="submit"
                variant="primary"
                size="md"
                rounded="pill"
                isLoading={isSaving}
                leftIcon={<Plus className="w-4 h-4" />}
                className="font-bold shadow-calm-sm hover:shadow-calm"
              >
                Save Private Entry
              </Button>
            </div>
          </form>
        </section>

        {/* Previous Journal Entries */}
        <section className="space-y-4 text-left">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-ink-primary tracking-tight">
              Previous Entries ({entries.length})
            </h2>
          </div>

          {isLoading ? (
            <div className="safe-card p-8 text-center text-sm text-ink-muted">
              Loading your private entries...
            </div>
          ) : entries.length === 0 ? (
            <div className="safe-card p-8 sm:p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-ink-primary">
                Your journal is quiet and ready whenever you are.
              </p>
              <p className="text-xs text-ink-muted max-w-md mx-auto">
                Write your first reflection above. Only you can read, edit, or delete your entries.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map((entry) => {
                const isEditing = editingId === entry._id;
                const isConfirmingDelete = confirmDeleteId === entry._id;

                return (
                  <article
                    key={entry._id}
                    className="safe-card p-5 sm:p-6 space-y-3 bg-white/95"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          maxLength={120}
                          aria-label="Edit journal title"
                          className="safe-input font-semibold"
                        />
                        <textarea
                          rows={4}
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          maxLength={4000}
                          aria-label="Edit journal content"
                          className="safe-input resize-y"
                        />
                        {editError && (
                          <p role="alert" className="text-xs font-semibold text-rose-700">
                            {editError}
                          </p>
                        )}
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            rounded="pill"
                            leftIcon={<X className="w-3.5 h-3.5" />}
                            onClick={cancelEditing}
                          >
                            Cancel
                          </Button>
                          <Button
                            variant="primary"
                            size="sm"
                            rounded="pill"
                            leftIcon={<Check className="w-3.5 h-3.5" />}
                            onClick={() => handleSaveEdit(entry._id)}
                          >
                            Save Changes
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <h3 className="text-base sm:text-lg font-bold text-ink-primary">
                              {entry.title}
                            </h3>
                            <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
                              <Calendar className="w-3.5 h-3.5 text-teal-600" />
                              <span>{formatJournalDate(entry.createdAt)}</span>
                              {entry.updatedAt && entry.updatedAt !== entry.createdAt && (
                                <span className="text-ink-light">• Edited</span>
                              )}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => startEditing(entry)}
                              className="p-2 rounded-calm text-ink-muted hover:text-teal-800 hover:bg-teal-50 transition-colors cursor-pointer safe-focus-ring"
                              title="Edit entry"
                              aria-label={`Edit ${entry.title}`}
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(entry._id)}
                              className="p-2 rounded-calm text-ink-muted hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer safe-focus-ring"
                              title="Delete entry"
                              aria-label={`Delete ${entry.title}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <p className="text-sm text-ink-secondary leading-relaxed whitespace-pre-wrap">
                          {entry.content}
                        </p>

                        {isConfirmingDelete && (
                          <div className="p-3 rounded-calm bg-rose-50 border border-rose-200 flex items-center justify-between gap-3 flex-wrap text-xs">
                            <span className="font-semibold text-rose-900">
                              Delete this private journal entry permanently?
                            </span>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                rounded="pill"
                                onClick={() => setConfirmDeleteId(null)}
                              >
                                Keep
                              </Button>
                              <Button
                                variant="danger"
                                size="sm"
                                rounded="pill"
                                onClick={() => handleDelete(entry._id)}
                              >
                                Delete
                              </Button>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
