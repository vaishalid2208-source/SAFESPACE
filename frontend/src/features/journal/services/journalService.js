/**
 * SafeSpace Private Journal Service
 *
 * Manages personal journal entries strictly scoped to the authenticated userId.
 * - Automatic creation and update timestamps.
 * - Owner-only read, edit, and delete isolation.
 * - Never exposes journal entries to community feeds or logs private content.
 */

const JOURNAL_STORAGE_KEY = 'safespace_journal_entries_v1';

export const JOURNAL_PROMPTS = [
  'What would you like to remember about today?',
  'What felt heavy or peaceful on your mind today?',
  'One small moment of kindness or calm you noticed today...',
  'What do you want to let go of before resting tonight?',
];

function readEntries() {
  try {
    const raw = localStorage.getItem(JOURNAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeEntries(entries) {
  try {
    localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function normalizeUserId(userId) {
  if (!userId || typeof userId !== 'string' || !userId.trim()) {
    throw new Error('Authentication required to access private journal entries.');
  }
  return userId.trim().toLowerCase();
}

export async function getUserJournalEntries(userId) {
  const ownerId = normalizeUserId(userId);
  const all = readEntries();
  return all
    .filter((entry) => entry.userId === ownerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function createJournalEntry({ userId, title, content, promptUsed = '' }) {
  const ownerId = normalizeUserId(userId);
  const cleanTitle = typeof title === 'string' ? title.trim() : '';
  const cleanContent = typeof content === 'string' ? content.trim() : '';

  if (!cleanTitle) {
    throw new Error('Please add a title for your journal entry.');
  }
  if (!cleanContent) {
    throw new Error('Please write something in your journal entry.');
  }

  const nowIso = new Date().toISOString();
  const entry = {
    _id: `journal_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    userId: ownerId,
    title: cleanTitle,
    content: cleanContent,
    promptUsed: typeof promptUsed === 'string' ? promptUsed : '',
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const all = readEntries();
  writeEntries([entry, ...all]);
  return entry;
}

export async function updateJournalEntry({ userId, entryId, title, content }) {
  const ownerId = normalizeUserId(userId);
  const cleanTitle = typeof title === 'string' ? title.trim() : '';
  const cleanContent = typeof content === 'string' ? content.trim() : '';

  if (!cleanTitle) {
    throw new Error('Journal title cannot be empty.');
  }
  if (!cleanContent) {
    throw new Error('Journal content cannot be empty.');
  }

  const all = readEntries();
  const index = all.findIndex((item) => item._id === entryId);
  if (index === -1) {
    throw new Error('Journal entry not found.');
  }
  if (all[index].userId !== ownerId) {
    throw new Error('You do not have permission to edit this journal entry.');
  }

  const updated = {
    ...all[index],
    title: cleanTitle,
    content: cleanContent,
    updatedAt: new Date().toISOString(),
  };

  const next = [...all];
  next[index] = updated;
  writeEntries(next);
  return updated;
}

export async function deleteJournalEntry({ userId, entryId }) {
  const ownerId = normalizeUserId(userId);
  const all = readEntries();
  const target = all.find((item) => item._id === entryId);

  if (!target) {
    throw new Error('Journal entry not found.');
  }
  if (target.userId !== ownerId) {
    throw new Error('You do not have permission to delete this journal entry.');
  }

  const next = all.filter((item) => item._id !== entryId);
  writeEntries(next);
  return { deletedId: entryId };
}
