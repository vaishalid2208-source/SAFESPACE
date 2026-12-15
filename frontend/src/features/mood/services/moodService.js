/**
 * SafeSpace Mood Tracking Service
 * 
 * BACKEND INTEGRATION READY:
 * Structured to connect to a Flask REST API (e.g. GET/POST /api/mood/entries).
 * Strictly focused on student wellbeing and emotional awareness without clinical diagnoses.
 */

export const MOOD_DEFINITIONS = [
  {
    level: 1,
    id: 'difficult',
    legacyIds: ['very-low'],
    label: 'Difficult',
    emoji: '😣',
    color: 'text-rose-600',
    bg: 'bg-rose-50 border-rose-200',
    dotBg: 'bg-rose-500',
    affirmation: 'Today feels heavy, and that is completely okay. You do not have to force productivity today. Take quiet pauses and rest.',
  },
  {
    level: 2,
    id: 'low',
    label: 'Low',
    emoji: '😔',
    color: 'text-amber-600',
    bg: 'bg-amber-50 border-amber-200',
    dotBg: 'bg-amber-500',
    affirmation: 'A slower day is not a failed day. Drink a glass of water, step away from screens, and treat yourself with gentleness.',
  },
  {
    level: 3,
    id: 'okay',
    label: 'Okay',
    emoji: '😐',
    color: 'text-teal-700',
    bg: 'bg-teal-50 border-teal-200',
    dotBg: 'bg-teal-500',
    affirmation: 'Steady and balanced. Savor this neutral space and move through your study hours one manageable step at a time.',
  },
  {
    level: 4,
    id: 'good',
    label: 'Good',
    emoji: '🙂',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50 border-emerald-200',
    dotBg: 'bg-emerald-500',
    affirmation: 'Lightness in your stride! Enjoy this positive momentum, and remember what brought you peace today.',
  },
  {
    level: 5,
    id: 'great',
    label: 'Great',
    emoji: '😊',
    color: 'text-teal-800',
    bg: 'bg-teal-100 border-teal-300',
    dotBg: 'bg-teal-600',
    affirmation: 'Wonderful to see you flourishing! Share a kind word with a peer or take a mental note of your habits today.',
  },
];

// Sample weekly timeline data (matches screen 8 in design board)
export const INITIAL_WEEKLY_DATA = [
  { day: 'Mon', value: 2, mood: 'Low', date: 'Oct 01', note: 'Exams announcement anxiety' },
  { day: 'Tue', value: 3, mood: 'Okay', date: 'Oct 02', note: 'Study group helped pace things' },
  { day: 'Wed', value: 3, mood: 'Okay', date: 'Oct 03', note: 'Calm library session' },
  { day: 'Thu', value: 4, mood: 'Good', date: 'Oct 04', note: 'Walked in the evening with friends' },
  { day: 'Fri', value: 3, mood: 'Okay', date: 'Oct 05', note: 'Finished weekly lab assignment' },
  { day: 'Sat', value: 5, mood: 'Great', date: 'Oct 06', note: 'Slept 8 hours, felt deeply rested' },
  { day: 'Sun', value: 4, mood: 'Good', date: 'Oct 07', note: 'Feeling prepared for the upcoming week' },
];

// Sample monthly breakdown (30 days of entries)
export const INITIAL_MONTHLY_DATA = Array.from({ length: 30 }, (_, i) => {
  const dayNum = i + 1;
  // Natural variation in student mood across a month
  const values = [3, 2, 3, 4, 3, 5, 4, 3, 2, 2, 3, 4, 4, 5, 3, 3, 2, 3, 4, 4, 5, 4, 3, 3, 4, 4, 5, 4, 3, 4];
  const val = values[i] || 3;
  const moodObj = MOOD_DEFINITIONS.find(m => m.level === val) || MOOD_DEFINITIONS[2];

  return {
    dayNumber: dayNum,
    date: `Oct ${dayNum < 10 ? '0' : ''}${dayNum}`,
    value: val,
    mood: moodObj.label,
    dotBg: moodObj.dotBg,
  };
});

// Sample daily checkpoints
export const INITIAL_DAILY_DATA = [
  { time: 'Morning (8:00 AM)', value: 3, mood: 'Okay', note: 'Woke up on time, slight fatigue' },
  { time: 'Afternoon (1:30 PM)', value: 4, mood: 'Good', note: 'Had lunch with hostel friends' },
  { time: 'Evening (7:00 PM)', value: 4, mood: 'Good', note: 'Listened to Rain Sounds in Calm Room' },
];

/**
 * Fetch Mood History
 * Ready to connect with a Python / Flask API endpoint: GET /api/mood/history?range={range}
 */
export async function fetchMoodHistory(timeRange = 'weekly') {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (timeRange === 'daily') {
        resolve(INITIAL_DAILY_DATA);
      } else if (timeRange === 'monthly') {
        resolve(INITIAL_MONTHLY_DATA);
      } else {
        resolve(INITIAL_WEEKLY_DATA);
      }
    }, 150);
  });
}
