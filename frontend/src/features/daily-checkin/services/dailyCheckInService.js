/**
 * SafeSpace Daily Mood Check-In Service
 *
 * Manages once-per-local-calendar-day check-in tracking separately from mood entries.
 * - A skipped check-in marks today's status as 'skipped' without creating a mood entry.
 * - Backward-compatible normalization handles legacy 'Very Low' / 'very-low' values alongside 'Difficult'.
 * - Never logs private mood notes to console.
 */

const CHECKIN_STORAGE_KEY = 'safespace_daily_checkins_v1';
const MOOD_ENTRIES_STORAGE_KEY = 'safespace_mood_entries_v1';
const AUTH_SESSION_STORAGE_KEY = 'safespace_auth_session_v1';

export const CHECKIN_MOODS = [
  {
    id: 'great',
    label: 'Great',
    emoji: '😊',
    level: 5,
    cardTone: 'bg-teal-50/90 border-teal-400 text-teal-900 ring-2 ring-teal-500/35',
    badgeTone: 'bg-teal-100 text-teal-800',
  },
  {
    id: 'good',
    label: 'Good',
    emoji: '🙂',
    level: 4,
    cardTone: 'bg-sage-50/95 border-sage-400 text-sage-900 ring-2 ring-sage-500/35',
    badgeTone: 'bg-sage-100 text-sage-800',
  },
  {
    id: 'okay',
    label: 'Okay',
    emoji: '😐',
    level: 3,
    cardTone: 'bg-teal-50/80 border-teal-300 text-ink-primary ring-2 ring-teal-400/30',
    badgeTone: 'bg-teal-50 text-teal-800',
  },
  {
    id: 'low',
    label: 'Low',
    emoji: '😔',
    level: 2,
    cardTone: 'bg-lavender-50/95 border-lavender-400 text-lavender-900 ring-2 ring-lavender-400/35',
    badgeTone: 'bg-lavender-100 text-lavender-800',
  },
  {
    id: 'difficult',
    label: 'Difficult',
    emoji: '😣',
    level: 1,
    cardTone: 'bg-peach-50/95 border-peach-400 text-ink-primary ring-2 ring-peach-400/35',
    badgeTone: 'bg-peach-100 text-ink-primary',
  },
];

/**
 * Returns local calendar date string in YYYY-MM-DD format.
 */
export function getLocalCalendarDate(dateObj = new Date()) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Normalizes mood IDs/labels safely, preserving compatibility with legacy 'Very Low' records.
 */
export function normalizeMood(moodInput) {
  if (!moodInput) return null;
  const raw = String(moodInput).trim().toLowerCase();
  if (raw === 'very-low' || raw === 'very low' || raw === 'difficult') {
    return CHECKIN_MOODS.find((m) => m.id === 'difficult');
  }
  return (
    CHECKIN_MOODS.find(
      (m) => m.id === raw || m.label.toLowerCase() === raw
    ) || null
  );
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getStoredSession() {
  return readJsonStorage(AUTH_SESSION_STORAGE_KEY, null);
}

export function setStoredSession(session) {
  if (!session) {
    try {
      localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    return;
  }
  writeJsonStorage(AUTH_SESSION_STORAGE_KEY, session);
}

function getScopedUserId(userId) {
  if (userId) return String(userId).trim().toLowerCase();
  const session = getStoredSession();
  return session?.userId ? String(session.userId).trim().toLowerCase() : 'guest-student';
}

/**
 * Checks whether the authenticated user has already completed or skipped today's check-in.
 */
export async function getTodayCheckInStatus(userId, localDate = getLocalCalendarDate()) {
  const scopedUser = getScopedUserId(userId);
  const checkIns = readJsonStorage(CHECKIN_STORAGE_KEY, []);
  const existing = checkIns.find(
    (item) => item.userId === scopedUser && item.date === localDate
  );

  return {
    date: localDate,
    completedOrSkipped: Boolean(existing),
    status: existing?.status || null,
  };
}

/**
 * Saves a daily mood entry and marks today's check-in as 'completed'.
 * Prevents duplicate submissions on the same local calendar date.
 */
export async function saveDailyMood({
  userId,
  moodId,
  note = '',
  date = getLocalCalendarDate(),
}) {
  const normalized = normalizeMood(moodId);
  if (!normalized) {
    throw new Error('Please select a mood before saving.');
  }

  const scopedUser = getScopedUserId(userId);
  const checkIns = readJsonStorage(CHECKIN_STORAGE_KEY, []);
  const alreadyCheckedIn = checkIns.find(
    (item) => item.userId === scopedUser && item.date === date
  );

  if (alreadyCheckedIn) {
    return {
      alreadyHandled: true,
      status: alreadyCheckedIn.status,
      date,
    };
  }

  const nowIso = new Date().toISOString();
  const entry = {
    _id: `mood_${Date.now()}`,
    userId: scopedUser,
    mood: normalized.label,
    moodId: normalized.id,
    level: normalized.level,
    note: typeof note === 'string' ? note.trim() : '',
    date,
    createdAt: nowIso,
  };

  const entries = readJsonStorage(MOOD_ENTRIES_STORAGE_KEY, []);
  writeJsonStorage(MOOD_ENTRIES_STORAGE_KEY, [entry, ...entries]);

  const checkInRecord = {
    _id: `checkin_${Date.now()}`,
    userId: scopedUser,
    date,
    status: 'completed',
    createdAt: nowIso,
  };
  writeJsonStorage(CHECKIN_STORAGE_KEY, [checkInRecord, ...checkIns]);

  return {
    alreadyHandled: false,
    status: 'completed',
    entry,
  };
}

/**
 * Records a skipped check-in for today WITHOUT creating any mood entry.
 */
export async function skipDailyCheckIn({
  userId,
  date = getLocalCalendarDate(),
}) {
  const scopedUser = getScopedUserId(userId);
  const checkIns = readJsonStorage(CHECKIN_STORAGE_KEY, []);
  const alreadyCheckedIn = checkIns.find(
    (item) => item.userId === scopedUser && item.date === date
  );

  if (alreadyCheckedIn) {
    return {
      alreadyHandled: true,
      status: alreadyCheckedIn.status,
      date,
    };
  }

  const checkInRecord = {
    _id: `checkin_${Date.now()}`,
    userId: scopedUser,
    date,
    status: 'skipped',
    createdAt: new Date().toISOString(),
  };
  writeJsonStorage(CHECKIN_STORAGE_KEY, [checkInRecord, ...checkIns]);

  return {
    alreadyHandled: false,
    status: 'skipped',
    date,
  };
}

/**
 * Retrieves mood entries scoped strictly to the authenticated user.
 */
export async function getUserMoodHistory(userId) {
  const scopedUser = getScopedUserId(userId);
  const entries = readJsonStorage(MOOD_ENTRIES_STORAGE_KEY, []);
  return entries
    .filter((entry) => entry.userId === scopedUser)
    .map((entry) => {
      const normalized = normalizeMood(entry.moodId || entry.mood);
      return {
        ...entry,
        mood: normalized ? normalized.label : entry.mood,
        moodId: normalized ? normalized.id : entry.moodId,
        level: normalized ? normalized.level : entry.level,
      };
    });
}
