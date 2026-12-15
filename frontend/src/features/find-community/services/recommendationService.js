/**
 * SafeSpace Recommendation & Similarity Service
 * 
 * BACKEND INTEGRATION READY:
 * Designed to connect to a Python / Flask NLP recommendation backend
 * (e.g. TF-IDF, sentence-transformers, or cosine similarity on concern embeddings).
 * 
 * Flask endpoint contract:
 * POST /api/recommendations/similar-experiences
 * Body: { query: string, selectedTopics: string[] }
 * Returns: { recommendations: ExperienceItem[] }
 * 
 * STRICT PRIVACY:
 * Every item strictly enforces anonymous authors ("Anonymous Student" or "Anonymous User").
 * Never returns real names, usernames, emails, roll numbers, or personal profile photos.
 */

export const COMMON_TOPIC_CLUSTERS = [
  {
    id: 't-1',
    label: 'Academics • Placement • Stress',
    category: 'Academics',
    activeCount: 48,
    tags: ['Academics', 'Placement', 'Stress'],
    description: 'Balancing semester exams with coding interviews and aptitude rounds.',
  },
  {
    id: 't-2',
    label: 'Hostel Life • Homesickness • New City',
    category: 'Campus Life',
    activeCount: 32,
    tags: ['Hostel', 'Homesick', 'Campus Life'],
    description: 'Adjusting to hostel routines, roommate dynamics, and missing family.',
  },
  {
    id: 't-3',
    label: 'Career Clarity • Skill Focus • Anxiety',
    category: 'Career',
    activeCount: 56,
    tags: ['Career', 'Skills', 'Anxiety'],
    description: 'Deciding whether to pursue software dev, higher studies, or analytics.',
  },
  {
    id: 't-4',
    label: 'Exam Anxiety • Sleep Deprivation • Burnout',
    category: 'Mental Health',
    activeCount: 41,
    tags: ['Exam Anxiety', 'Burnout', 'Mental Health'],
    description: 'Managing test panic, brain fog, and irregular sleeping patterns.',
  },
  {
    id: 't-5',
    label: 'Project Teamwork • Gentle Communication',
    category: 'Relationships',
    activeCount: 22,
    tags: ['Teamwork', 'Communication', 'Relationships'],
    description: 'Navigating unequal project contributions without harming friendships.',
  },
  {
    id: 't-6',
    label: 'Family Expectations • Competitive Exams',
    category: 'Family',
    activeCount: 29,
    tags: ['Family', 'Competitive Exams', 'Pressure'],
    description: 'Handling parental hopes while coping with fluctuating mock scores.',
  },
];

// Sample dataset of peer experiences & discussions (100% anonymous)
export const INITIAL_EXPERIENCES = [
  {
    id: 'exp-1',
    author: 'Anonymous Student',
    avatarSeed: 1,
    topics: ['Academics', 'Placement', 'Stress'],
    headline: 'Feeling overwhelmed with studies and placement preparation',
    experienceSnippet: 'Everyone around me is grinding LeetCode while our 6th sem internals are next week. It feels like 24 hours in a day aren\'t enough to cover both without mental exhaustion.',
    resonanceReason: 'Shared concern: Placement prep + semester workload',
    activePeersCount: 24,
    repliesCount: 12,
    timeAgo: '2 hours ago',
    hasConnected: false,
    discussion: [
      {
        id: 'r-1',
        author: 'Anonymous Student',
        avatarSeed: 4,
        timeAgo: '1 hour ago',
        text: 'I felt the exact same way last term. Dedicate 2 focused hours in the morning strictly to DSA, and the rest to semester syllabus. Do not try to multitask both.',
      },
      {
        id: 'r-2',
        author: 'Anonymous User',
        avatarSeed: 2,
        timeAgo: '45 mins ago',
        text: 'Remember companies care about your basic CGPA cutoff too. Don\'t completely sacrifice college subjects. Step by step!',
      },
    ],
  },
  {
    id: 'exp-2',
    author: 'Anonymous Student',
    avatarSeed: 2,
    topics: ['Career', 'Placement', 'Skills'],
    headline: 'How do I decide which skills to focus on for placements?',
    experienceSnippet: 'Peers are learning React, some are doing Cloud, and others are doing Machine Learning. It feels like whatever I pick, I am missing out on something else.',
    resonanceReason: 'Shared concern: Tech stack confusion & comparison anxiety',
    activePeersCount: 31,
    repliesCount: 15,
    timeAgo: '4 hours ago',
    hasConnected: true,
    discussion: [
      {
        id: 'r-3',
        author: 'Anonymous Student',
        avatarSeed: 3,
        timeAgo: '3 hours ago',
        text: 'Pick one backend language and master Data Structures first. Companies test logic over specific frameworks.',
      },
      {
        id: 'r-4',
        author: 'Anonymous User',
        avatarSeed: 5,
        timeAgo: '2 hours ago',
        text: 'Build 1 clean end-to-end project rather than shallow surface-level knowledge of 5 technologies.',
      },
    ],
  },
  {
    id: 'exp-3',
    author: 'Anonymous User',
    avatarSeed: 3,
    topics: ['Hostel', 'Homesick', 'Campus Life'],
    headline: 'Hostel silence and adapting to a completely new campus',
    experienceSnippet: 'First semester away from my hometown. Evening hours between 7 PM and 9 PM feel the hardest when routine quiets down. Trying to build a healthy rhythm.',
    resonanceReason: 'Shared concern: First-year hostel adjustment & homesickness',
    activePeersCount: 18,
    repliesCount: 8,
    timeAgo: '5 hours ago',
    hasConnected: false,
    discussion: [
      {
        id: 'r-5',
        author: 'Anonymous Student',
        avatarSeed: 1,
        timeAgo: '3 hours ago',
        text: 'Take a routine evening walk around the grounds or call home while eating dinner. Month two gets significantly lighter.',
      },
    ],
  },
  {
    id: 'exp-4',
    author: 'Anonymous Student',
    avatarSeed: 4,
    topics: ['Exam Anxiety', 'Burnout', 'Mental Health'],
    headline: 'Brain fog during long study marathons before midterms',
    experienceSnippet: 'Staring at slides for 4 hours and retaining almost nothing. Feeling guilty taking breaks because exam dates are fast approaching.',
    resonanceReason: 'Shared concern: Cognitive fatigue & study guilt',
    activePeersCount: 27,
    repliesCount: 11,
    timeAgo: '8 hours ago',
    hasConnected: false,
    discussion: [
      {
        id: 'r-6',
        author: 'Anonymous User',
        avatarSeed: 2,
        timeAgo: '6 hours ago',
        text: 'Breaks are biological necessities, not rewards you earn. If your brain is exhausted, resting 20 minutes saves 2 hours of staring blankly.',
      },
    ],
  },
  {
    id: 'exp-5',
    author: 'Anonymous User',
    avatarSeed: 5,
    topics: ['Teamwork', 'Communication', 'Relationships'],
    headline: 'Handling unbalanced workload in capstone project without friction',
    experienceSnippet: 'Two members in our 4-person group have not contributed their sections. Unsure how to address this without creating tension in our daily classes.',
    resonanceReason: 'Shared concern: College group conflict & boundary setting',
    activePeersCount: 16,
    repliesCount: 9,
    timeAgo: '1 day ago',
    hasConnected: false,
    discussion: [
      {
        id: 'r-7',
        author: 'Anonymous Student',
        avatarSeed: 6,
        timeAgo: '18 hours ago',
        text: 'Divide tasks into a shared GitHub board or checklist with specific dates. That way accountability is on the document rather than a personal argument.',
      },
    ],
  },
  {
    id: 'exp-6',
    author: 'Anonymous Student',
    avatarSeed: 6,
    topics: ['Family', 'Competitive Exams', 'Pressure'],
    headline: 'Coping with parental expectations when mock test ranks fluctuate',
    experienceSnippet: 'My parents work hard to fund my coaching and college. When my mock percentile drops, the guilt feels unbearable even though they do not scold me.',
    resonanceReason: 'Shared concern: Family expectations & inner guilt',
    activePeersCount: 42,
    repliesCount: 19,
    timeAgo: '1 day ago',
    hasConnected: false,
    discussion: [
      {
        id: 'r-8',
        author: 'Anonymous User',
        avatarSeed: 3,
        timeAgo: '20 hours ago',
        text: 'Mock tests are meant to fail in private so you succeed in public. Keep reminding yourself that mock fluctuations are diagnostic tools, not judgments of your future.',
      },
    ],
  },
];

/**
 * Fetch Recommended Experiences
 * Ready to hook into a live Flask / Python API.
 * 
 * @param {Object} params
 * @param {string} params.query - Optional keyword query (e.g. "placement LeetCode")
 * @param {string[]} params.selectedTopics - Selected topic filters
 * @returns {Promise<ExperienceItem[]>}
 */
export async function fetchRecommendedExperiences({ query = '', selectedTopics = [] } = {}) {
  // Simulate standard client-to-API network resolution
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...INITIAL_EXPERIENCES];

      if (selectedTopics && selectedTopics.length > 0) {
        filtered = filtered.filter((item) =>
          selectedTopics.some((t) => item.topics.includes(t))
        );
      }

      if (query.trim()) {
        const q = query.toLowerCase();
        filtered = filtered.filter(
          (item) =>
            item.headline.toLowerCase().includes(q) ||
            item.experienceSnippet.toLowerCase().includes(q) ||
            item.topics.some((t) => t.toLowerCase().includes(q))
        );
      }

      resolve(filtered);
    }, 250);
  });
}
