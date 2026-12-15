import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DashboardScreen } from './features/dashboard/DashboardScreen';
import { PostConcernScreen } from './features/post-concern/PostConcernScreen';
import { CommunityScreen } from './features/community/CommunityScreen';
import { FindCommunityScreen } from './features/find-community/FindCommunityScreen';
import { CalmRoomScreen } from './features/calm-room/CalmRoomScreen';
import { MoodTrackingScreen } from './features/mood/MoodTrackingScreen';
import { AuthScreen } from './features/auth/AuthScreen';
import { LandingScreen } from './features/landing/LandingScreen';
import { DailyMoodCheckInScreen } from './features/daily-checkin/DailyMoodCheckInScreen';
import { MainHubScreen } from './features/hub/MainHubScreen';
import { JournalScreen } from './features/journal/JournalScreen';
import {
  getStoredSession,
  setStoredSession,
  getTodayCheckInStatus,
} from './features/daily-checkin/services/dailyCheckInService';
import { apiRequest } from './services/apiClient';
import {
  PUBLIC_SCREENS,
  VALID_SCREENS,
  getPathForScreen,
  normalizeScreenTarget,
  resolveScreenFromPathname,
  isValidInternalBackTarget,
  resolveBackTarget,
} from './utils/navigationHistory';
import { PrivacySettingsScreen } from './features/privacy-settings/PrivacySettingsScreen';
import { AnonymousStudentsScreen } from './features/anonymous-students/AnonymousStudentsScreen';
import { DesignSystemShowcase } from './components/design-system/DesignSystemShowcase';
import {
  Home,
  Users,
  PlusCircle,
  KeyRound,
  Sparkles,
  Compass,
  Wind,
  LineChart,
  Shield,
  UserCheck,
  LayoutGrid,
  Sun,
  BookHeart
} from 'lucide-react';

function getInitialRouteState() {
  const session = getStoredSession();
  const parsed = resolveScreenFromPathname(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  if (parsed.isUnknown || !VALID_SCREENS.has(parsed.screen)) {
    return {
      session: session?.userId ? session : null,
      screen: 'not-found',
      authMode: 'login',
      pendingProtectedScreen: null,
      initialStack: [],
    };
  }

  if (!session?.userId) {
    if (!PUBLIC_SCREENS.has(parsed.screen)) {
      return {
        session: null,
        screen: 'auth',
        authMode: 'login',
        pendingProtectedScreen: parsed.screen,
        initialStack: [],
      };
    }
    return {
      session: null,
      screen: parsed.screen,
      authMode: parsed.authMode,
      pendingProtectedScreen: null,
      initialStack: [],
    };
  }

  // Authenticated load/refresh: never leave user on landing/auth on refresh
  const targetScreen =
    parsed.screen === 'landing' || parsed.screen === 'auth' ? 'hub' : parsed.screen;

  return {
    session,
    screen: targetScreen,
    authMode: 'login',
    pendingProtectedScreen: null,
    initialStack: isValidInternalBackTarget(targetScreen) ? [targetScreen] : [],
  };
}

export function App() {
  const initialStateRef = useRef(null);
  if (!initialStateRef.current) {
    initialStateRef.current = getInitialRouteState();
  }

  const [authSession, setAuthSession] = useState(initialStateRef.current.session);
  const [currentScreen, setCurrentScreen] = useState(initialStateRef.current.screen);
  const [authInitialMode, setAuthInitialMode] = useState(initialStateRef.current.authMode);
  const [historyStack, setHistoryStack] = useState(initialStateRef.current.initialStack);
  const [todayCheckInDone, setTodayCheckInDone] = useState(false);

  const pendingProtectedScreenRef = useRef(initialStateRef.current.pendingProtectedScreen);
  const currentScreenRef = useRef(currentScreen);
  currentScreenRef.current = currentScreen;
  const authSessionRef = useRef(authSession);
  authSessionRef.current = authSession;
  const historyStackRef = useRef(historyStack);
  historyStackRef.current = historyStack;
  const todayCheckInDoneRef = useRef(todayCheckInDone);
  todayCheckInDoneRef.current = todayCheckInDone;

  // Sync initial URL state cleanly on mount (handles protected route redirect without breaking refresh)
  useEffect(() => {
    if (initialStateRef.current.screen === 'not-found') return;
    const params = new URLSearchParams(window.location.search);
    if (params.has('oauth_error')) return;
    const initialPath = getPathForScreen(
      initialStateRef.current.screen,
      initialStateRef.current.authMode
    );
    window.history.replaceState(
      { screen: initialStateRef.current.screen, authMode: initialStateRef.current.authMode },
      '',
      initialPath
    );
  }, []);

  // Verify backend HTTP-only session after Google OAuth callback (?oauth=google_success)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('oauth') !== 'google_success') return;

    let active = true;
    (async () => {
      try {
        const res = await apiRequest('/auth/me', { method: 'GET' });
        if (!active || !res?.user?.email) return;
        const userId = String(res.user.email).trim().toLowerCase();
        const session = { userId, authProvider: 'google', loggedInAt: new Date().toISOString() };
        setStoredSession(session);
        setAuthSession(session);

        const status = await getTodayCheckInStatus(userId);
        if (!active) return;
        setTodayCheckInDone(status.completedOrSkipped);
        const dest = status.completedOrSkipped ? 'hub' : 'daily-checkin';
        setCurrentScreen(dest);
        setHistoryStack(dest === 'hub' ? ['hub'] : []);
        window.history.replaceState({ screen: dest }, '', getPathForScreen(dest));
      } catch {
        // Leave user on login if backend session verification failed
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // Verify daily check-in status on load/refresh when authenticated
  useEffect(() => {
    let active = true;
    const syncDailyCheckInGate = async () => {
      if (!authSession?.userId) {
        setTodayCheckInDone(false);
        return;
      }
      const status = await getTodayCheckInStatus(authSession.userId);
      if (!active) return;

      setTodayCheckInDone(status.completedOrSkipped);
      if (currentScreenRef.current === 'not-found') return;
      if (!status.completedOrSkipped) {
        setCurrentScreen('daily-checkin');
        window.history.replaceState({ screen: 'daily-checkin' }, '', getPathForScreen('daily-checkin'));
      } else if (currentScreenRef.current === 'daily-checkin') {
        setCurrentScreen('hub');
        setHistoryStack(['hub']);
        window.history.replaceState({ screen: 'hub' }, '', getPathForScreen('hub'));
      }
    };
    syncDailyCheckInGate();
    return () => {
      active = false;
    };
  }, [authSession?.userId]);

  // Listen to browser Back / Forward (popstate) and protect authenticated/public boundaries
  useEffect(() => {
    const handlePopState = (event) => {
      const session = authSessionRef.current;
      const fromState = event.state?.screen;
      const parsed = resolveScreenFromPathname(window.location.pathname);
      let nextScreen = fromState || parsed.screen;
      const nextAuthMode = event.state?.authMode || parsed.authMode || 'login';

      if (!session?.userId) {
        if (nextScreen !== 'not-found' && !PUBLIC_SCREENS.has(nextScreen)) {
          nextScreen = 'auth';
          window.history.replaceState({ screen: 'auth', authMode: 'login' }, '', getPathForScreen('auth', 'login'));
        }
        setAuthInitialMode(nextAuthMode);
        setCurrentScreen(nextScreen);
        return;
      }

      // Authenticated users must never be sent back to login/landing via browser history
      if (nextScreen === 'landing' || nextScreen === 'auth' || (nextScreen === 'daily-checkin' && todayCheckInDoneRef.current)) {
        nextScreen = 'hub';
        window.history.replaceState({ screen: 'hub' }, '', getPathForScreen('hub'));
      }

      setCurrentScreen(nextScreen);
      setHistoryStack((prev) => {
        if (!isValidInternalBackTarget(nextScreen)) return prev;
        const idx = prev.lastIndexOf(nextScreen);
        if (idx !== -1) return prev.slice(0, idx + 1);
        return [...prev, nextScreen];
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const commitScreenTransition = useCallback((targetScreen, { authMode = 'login', replace = false } = {}) => {
    setCurrentScreen(targetScreen);
    if (targetScreen === 'auth') {
      setAuthInitialMode(authMode);
    }

    setHistoryStack((prev) => {
      if (!isValidInternalBackTarget(targetScreen)) {
        return targetScreen === 'landing' || targetScreen === 'auth' ? [] : prev;
      }
      if (replace) return [targetScreen];
      if (prev[prev.length - 1] === targetScreen) return prev;
      return [...prev, targetScreen];
    });

    const nextPath =
      targetScreen === 'not-found'
        ? window.location.pathname
        : getPathForScreen(targetScreen, authMode);
    const stateObj = { screen: targetScreen, authMode };
    if (replace) {
      window.history.replaceState(stateObj, '', nextPath);
    } else {
      window.history.pushState(stateObj, '', nextPath);
    }
  }, []);

  const handleLoginSuccess = async (identifier) => {
    const userId = (identifier || 'student@university.edu').trim().toLowerCase();
    const session = { userId, loggedInAt: new Date().toISOString() };
    setStoredSession(session);
    setAuthSession(session);

    const status = await getTodayCheckInStatus(userId);
    setTodayCheckInDone(status.completedOrSkipped);

    if (!status.completedOrSkipped) {
      commitScreenTransition('daily-checkin', { replace: true });
      return;
    }

    const pending = pendingProtectedScreenRef.current;
    pendingProtectedScreenRef.current = null;
    const destination =
      pending && isValidInternalBackTarget(pending) ? pending : 'hub';
    commitScreenTransition(destination, { replace: true });
  };

  const handleDailyCheckInComplete = () => {
    setTodayCheckInDone(true);
    pendingProtectedScreenRef.current = null;
    commitScreenTransition('hub', { replace: true });
  };

  const handleLogout = () => {
    pendingProtectedScreenRef.current = null;
    apiRequest('/auth/logout', { method: 'POST' }).catch(() => {});
    setStoredSession(null);
    setAuthSession(null);
    setTodayCheckInDone(false);
    commitScreenTransition('landing', { replace: true });
  };

  // Centralized navigation handler with authenticated route protection
  const navigateTo = useCallback((screenId) => {
    const normalized = normalizeScreenTarget(screenId);
    const targetScreen = normalized.screen;
    const nextAuthMode = normalized.authMode || 'login';

    if (normalized.screen !== 'not-found' && !VALID_SCREENS.has(targetScreen)) {
      commitScreenTransition('not-found');
      return;
    }

    if (!PUBLIC_SCREENS.has(targetScreen) && targetScreen !== 'not-found' && !authSessionRef.current?.userId) {
      pendingProtectedScreenRef.current = targetScreen;
      commitScreenTransition('auth', { authMode: 'login' });
      return;
    }

    if (authSessionRef.current?.userId && targetScreen === 'auth') {
      commitScreenTransition('hub');
      return;
    }

    commitScreenTransition(targetScreen, { authMode: nextAuthMode });
  }, [commitScreenTransition]);

  // Global Back button handler for every internal page
  const handleBack = useCallback(() => {
    const decision = resolveBackTarget({
      historyStack: historyStackRef.current,
      currentScreen: currentScreenRef.current,
      isAuthenticated: Boolean(authSessionRef.current?.userId),
    });

    if (decision.mode === 'browser-back') {
      setHistoryStack(decision.nextStack);
      window.history.back();
      return;
    }

    commitScreenTransition(decision.targetScreen);
  }, [commitScreenTransition]);

  // Keep the SafeSpace Preview dev toolbar hidden on all user-facing pages
  // (only visible when explicitly inspecting the Design System showcase)
  const showPreviewToolbar = currentScreen === 'design-system';

  return (
    <div className="min-h-screen bg-canvas">
      {showPreviewToolbar && (
        <aside className="bg-teal-950 text-teal-100 text-xs px-3 sm:px-4 py-2 flex items-center justify-between border-b border-teal-800/80 sticky top-0 z-50">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-bold text-white tracking-wide">SafeSpace Preview</span>
          </div>

          <nav className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto" aria-label="Screen Switcher">
            <button
              type="button"
              onClick={() => navigateTo('hub')}
              className="px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer text-teal-200 hover:text-white hover:bg-teal-900"
            >
              <span className="flex items-center gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5" />
                Hub
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('daily-checkin')}
              className="px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer text-teal-200 hover:text-white hover:bg-teal-900"
            >
              <span className="flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5" />
                Check-in
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('mood')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'mood'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <LineChart className="w-3.5 h-3.5" />
                Mood Tracking
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('calm-room')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'calm-room'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5" />
                Calm Room
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('find-community')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'find-community'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                Find Community
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('anonymous-students')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'anonymous-students'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5" />
                Anonymous Students
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('community')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'community'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Community Forum
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('journal')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'journal'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <BookHeart className="w-3.5 h-3.5" />
                Journal
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('privacy-settings')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'privacy-settings' || currentScreen === 'profile'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                Privacy & Settings
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'dashboard'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5" />
                Home
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('post-concern')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'post-concern'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <PlusCircle className="w-3.5 h-3.5" />
                Post Concern
              </span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer text-teal-200 hover:text-white hover:bg-teal-900"
            >
              <span className="flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5" />
                Sign Out
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('design-system')}
              className={`px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all text-[11px] sm:text-xs shrink-0 cursor-pointer ${
                currentScreen === 'design-system'
                  ? 'bg-teal-700 text-white font-bold shadow-sm'
                  : 'text-teal-200 hover:text-white hover:bg-teal-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Design System
              </span>
            </button>
          </nav>
        </aside>
      )}

      {/* Screen Presentation */}
      <div key={currentScreen} className="animate-calm-page">
        {currentScreen === 'landing' && (
          <LandingScreen
            onStartJourney={() => navigateTo('login')}
            onSignUp={() => navigateTo('signup')}
          />
        )}

        {currentScreen === 'auth' && (
          <AuthScreen
            initialMode={authInitialMode}
            onBackToLanding={() => navigateTo('landing')}
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {currentScreen === 'daily-checkin' && authSession?.userId && (
          <DailyMoodCheckInScreen
            userId={authSession.userId}
            onComplete={handleDailyCheckInComplete}
          />
        )}

        {currentScreen === 'hub' && authSession?.userId && (
          <MainHubScreen
            onNavigateCalmRoom={() => navigateTo('calm-room')}
            onNavigateMoodTrack={() => navigateTo('mood')}
            onNavigateCommunity={() => navigateTo('community')}
            onNavigateJournal={() => navigateTo('journal')}
            onLogout={handleLogout}
          />
        )}

        {currentScreen === 'journal' && authSession?.userId && (
          <JournalScreen
            userId={authSession.userId}
            onBack={handleBack}
          />
        )}

        {currentScreen === 'mood' && authSession?.userId && (
          <MoodTrackingScreen
            onBack={handleBack}
            onBackToHome={() => navigateTo('dashboard')}
            onNavigateToCommunity={() => navigateTo('community')}
            onNavigateToCalmRoom={() => navigateTo('calm-room')}
            onOpenPostConcern={() => navigateTo('post-concern')}
            onNavigate={navigateTo}
          />
        )}

        {currentScreen === 'calm-room' && authSession?.userId && (
          <CalmRoomScreen
            onBack={handleBack}
            onBackToHome={() => navigateTo('dashboard')}
            onNavigateToCommunity={() => navigateTo('community')}
            onNavigateToFindCommunity={() => navigateTo('find-community')}
            onNavigateToMood={() => navigateTo('mood')}
            onNavigate={navigateTo}
          />
        )}

        {currentScreen === 'find-community' && authSession?.userId && (
          <FindCommunityScreen
            onBack={handleBack}
            onBackToHome={() => navigateTo('dashboard')}
            onNavigateToCommunity={() => navigateTo('community')}
            onOpenPostConcern={() => navigateTo('post-concern')}
            onNavigateToCalmRoom={() => navigateTo('calm-room')}
            onNavigate={navigateTo}
          />
        )}

        {currentScreen === 'community' && authSession?.userId && (
          <CommunityScreen
            onBack={handleBack}
            onBackToHome={() => navigateTo('dashboard')}
            onOpenPostConcern={() => navigateTo('post-concern')}
            onNavigateToFindCommunity={() => navigateTo('find-community')}
            onNavigateToCalmRoom={() => navigateTo('calm-room')}
            onNavigate={navigateTo}
          />
        )}

        {currentScreen === 'dashboard' && authSession?.userId && (
          <DashboardScreen
            onBack={handleBack}
            onNavigate={navigateTo}
            onOpenPostPage={() => navigateTo('post-concern')}
          />
        )}

        {currentScreen === 'post-concern' && authSession?.userId && (
          <PostConcernScreen
            onBack={handleBack}
            onBackToHome={() => navigateTo('dashboard')}
            onNavigateToCommunity={() => navigateTo('community')}
            onNavigate={navigateTo}
          />
        )}

        {(currentScreen === 'privacy-settings' || currentScreen === 'profile') && authSession?.userId && (
          <PrivacySettingsScreen
            onBack={handleBack}
            onNavigate={navigateTo}
          />
        )}

        {currentScreen === 'anonymous-students' && authSession?.userId && (
          <AnonymousStudentsScreen
            onBack={handleBack}
            onNavigate={navigateTo}
          />
        )}

        {currentScreen === 'design-system' && <DesignSystemShowcase />}

        {(!VALID_SCREENS.has(currentScreen) || currentScreen === 'not-found') && (
          <div className="min-h-screen flex items-center justify-center p-6 bg-canvas text-center">
            <div className="max-w-md w-full bg-white rounded-calm-xl border border-canvas-border shadow-calm p-8 space-y-4">
              <h1 className="text-2xl font-extrabold text-ink-primary">Page Not Found</h1>
              <p className="text-sm text-ink-secondary">
                This SafeSpace route does not exist. Let's return you to a calm, familiar place.
              </p>
              <button
                type="button"
                onClick={() =>
                  commitScreenTransition(authSession?.userId ? 'hub' : 'landing', { replace: true })
                }
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-calm-pill bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold shadow-calm-sm transition-all cursor-pointer"
              >
                {authSession?.userId ? 'Return to Main Hub' : 'Return to Home'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
