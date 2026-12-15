export const PUBLIC_SCREENS = new Set(['landing', 'auth', 'design-system']);

export const VALID_SCREENS = new Set([
  'landing',
  'auth',
  'daily-checkin',
  'hub',
  'mood',
  'calm-room',
  'find-community',
  'anonymous-students',
  'community',
  'journal',
  'privacy-settings',
  'profile',
  'dashboard',
  'post-concern',
  'design-system',
]);

export const SCREEN_PATHS = {
  landing: '/',
  login: '/login',
  signup: '/signup',
  'daily-checkin': '/daily-checkin',
  hub: '/hub',
  mood: '/mood-tracking',
  'calm-room': '/calm-room',
  'find-community': '/find-community',
  'anonymous-students': '/anonymous-students',
  community: '/community',
  journal: '/journal',
  'privacy-settings': '/privacy-settings',
  dashboard: '/dashboard',
  'post-concern': '/post-concern',
  'design-system': '/design-system',
};

export const PARENT_FALLBACK_SCREEN = {
  'post-concern': 'dashboard',
  'find-community': 'community',
  mood: 'hub',
  'calm-room': 'hub',
  community: 'hub',
  journal: 'hub',
  dashboard: 'hub',
  'privacy-settings': 'hub',
  'anonymous-students': 'hub',
};

export function getPathForScreen(screenId, authMode = 'login') {
  if (screenId === 'auth') {
    return authMode === 'signup' ? SCREEN_PATHS.signup : SCREEN_PATHS.login;
  }
  return SCREEN_PATHS[screenId] || '/';
}

export function normalizeScreenTarget(screenId) {
  if (screenId === 'home') return { screen: 'dashboard' };
  if (screenId === 'login') return { screen: 'auth', authMode: 'login' };
  if (screenId === 'signup') return { screen: 'auth', authMode: 'signup' };
  if (screenId === 'profile' || screenId === 'privacy-settings' || screenId === 'settings') {
    return { screen: 'privacy-settings' };
  }
  if (screenId === 'anonymous-students' || screenId === 'students') {
    return { screen: 'anonymous-students' };
  }
  if (screenId === 'post') return { screen: 'post-concern' };
  if (screenId === 'mood-tracking') return { screen: 'mood' };
  return { screen: screenId };
}

export function resolveScreenFromPathname(pathname = '/') {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/':
      return { screen: 'landing', authMode: 'login', isUnknown: false };
    case '/login':
      return { screen: 'auth', authMode: 'login', isUnknown: false };
    case '/signup':
      return { screen: 'auth', authMode: 'signup', isUnknown: false };
    case '/daily-checkin':
      return { screen: 'daily-checkin', authMode: 'login', isUnknown: false };
    case '/hub':
      return { screen: 'hub', authMode: 'login', isUnknown: false };
    case '/mood-tracking':
    case '/mood':
      return { screen: 'mood', authMode: 'login', isUnknown: false };
    case '/calm-room':
      return { screen: 'calm-room', authMode: 'login', isUnknown: false };
    case '/find-community':
      return { screen: 'find-community', authMode: 'login', isUnknown: false };
    case '/anonymous-students':
    case '/students':
      return { screen: 'anonymous-students', authMode: 'login', isUnknown: false };
    case '/community':
      return { screen: 'community', authMode: 'login', isUnknown: false };
    case '/journal':
      return { screen: 'journal', authMode: 'login', isUnknown: false };
    case '/privacy-settings':
    case '/settings':
    case '/profile':
      return { screen: 'privacy-settings', authMode: 'login', isUnknown: false };
    case '/dashboard':
    case '/home':
      return { screen: 'dashboard', authMode: 'login', isUnknown: false };
    case '/post-concern':
    case '/post':
      return { screen: 'post-concern', authMode: 'login', isUnknown: false };
    case '/design-system':
      return { screen: 'design-system', authMode: 'login', isUnknown: false };
    default:
      return { screen: 'not-found', authMode: 'login', isUnknown: true };
  }
}

export function isValidInternalBackTarget(screenId) {
  return Boolean(screenId) && !PUBLIC_SCREENS.has(screenId) && screenId !== 'daily-checkin';
}

/**
 * Determines how the in-app Back button should navigate:
 * - Uses browser history when a valid previous internal application screen exists.
 * - Falls back to the appropriate parent screen or Main Navigation Hub ('hub') on direct access / refresh.
 * - Never routes an authenticated user back to login/landing unnecessarily.
 */
export function resolveBackTarget({ historyStack = [], currentScreen, isAuthenticated }) {
  if (!isAuthenticated) {
    return { mode: 'fallback', targetScreen: 'landing', nextStack: [] };
  }

  for (let i = historyStack.length - 2; i >= 0; i -= 1) {
    const candidate = historyStack[i];
    if (isValidInternalBackTarget(candidate) && candidate !== currentScreen) {
      return {
        mode: 'browser-back',
        targetScreen: candidate,
        nextStack: historyStack.slice(0, i + 1),
      };
    }
  }

  const fallback = PARENT_FALLBACK_SCREEN[currentScreen] || 'hub';
  return {
    mode: 'fallback',
    targetScreen: fallback,
    nextStack: [fallback],
  };
}
