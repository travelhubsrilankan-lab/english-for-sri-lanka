import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { STORIES } from './data/stories';
import { TableOfContentsPage } from './components/TableOfContentsPage';
import { UserProgressProvider, useUserProgress } from './context/UserProgressContext';
import { soundEffects } from './utils/audio';

const BookContainer = lazy(() =>
  import('./components/BookContainer').then((m) => ({ default: m.BookContainer }))
);
const GamesPage = lazy(() =>
  import('./components/GamesPage').then((m) => ({ default: m.GamesPage }))
);
const WordbookPage = lazy(() =>
  import('./components/WordbookPage').then((m) => ({ default: m.WordbookPage }))
);
const AnalyticsPage = lazy(() =>
  import('./components/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage }))
);
const InfoPages = lazy(() =>
  import('./components/InfoPages').then((m) => ({ default: m.InfoPages }))
);

const RouteLoadingFallback = () => (
  <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-12 flex items-center justify-center min-h-[50vh]">
    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[rgba(15,23,46,0.92)] border border-[rgba(165,180,252,0.18)] text-xs font-medium text-[#CBD5E1]">
      <span>Loading...</span>
    </div>
  </div>
);
import {
  Home,
  Sparkles,
  Star,
  BarChart3,
  Flame,
  LogIn,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { StoryCategoryId } from './types/story';
import {
  AppRoute,
  ActiveGameId,
  InfoPageId,
  parseLocationToRoute,
  buildPathFromRoute,
  syncPageSeo,
} from './utils/router';

function AppShell() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseLocationToRoute(window.location.pathname)
  );
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const {
    user,
    authBusy,
    authError,
    savedWords,
    streakCount,
    signInWithGoogle,
    signOutUser,
    recordDailyVisit,
  } = useUserProgress();

  useEffect(() => {
    const schedule =
      typeof window.requestIdleCallback === 'function'
        ? (cb: () => void) => window.requestIdleCallback(cb, { timeout: 2000 })
        : (cb: () => void) => window.setTimeout(cb, 1000);
    const id = schedule(() => {
      recordDailyVisit();
    });
    return () => {
      if (typeof window.cancelIdleCallback === 'function' && typeof window.requestIdleCallback === 'function') {
        window.cancelIdleCallback(id as number);
      } else {
        window.clearTimeout(id as number);
      }
    };
  }, [recordDailyVisit]);

  const navigateTo = useCallback((nextRoute: AppRoute, replace = false) => {
    const nextPath = buildPathFromRoute(nextRoute);
    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (nextPath !== currentFull) {
      if (replace) {
        window.history.replaceState(null, '', nextPath);
      } else {
        window.history.pushState(null, '', nextPath);
      }
    }
    setRoute(nextRoute);
    setAccountMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseLocationToRoute(window.location.pathname));
      setAccountMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const currentStory =
    route.view === 'reader'
      ? STORIES.find((s) => s.id === route.storyId)
      : undefined;

  useEffect(() => {
    syncPageSeo(route, route.view === 'reader' ? currentStory : undefined);
  }, [route, currentStory]);

  const selectedCategoryId: StoryCategoryId | null =
    route.view === 'toc' ? route.categoryId : null;

  const isOnHomePage = route.view === 'toc' && route.categoryId === null;

  const handleSelectCategory = (categoryId: StoryCategoryId | null) => {
    navigateTo({ view: 'toc', categoryId });
  };

  const handleSelectStory = (storyId: string) => {
    navigateTo({ view: 'reader', storyId });
  };

  const handleGoHome = () => {
    soundEffects.playClick();
    navigateTo({ view: 'toc', categoryId: null });
  };

  const handleOpenPractice = (gameId: ActiveGameId | null = null) => {
    soundEffects.playClick();
    navigateTo({ view: 'games', gameId });
  };

  const handleOpenMyWords = () => {
    soundEffects.playClick();
    navigateTo({ view: 'wordbook' });
  };

  const handleOpenAnalytics = () => {
    soundEffects.playClick();
    navigateTo({ view: 'analytics' });
  };

  const handleSelectInfoPage = (page: InfoPageId) => {
    soundEffects.playClick();
    navigateTo({ view: 'info', page });
  };

  const userInitial = (user?.displayName || user?.email || 'U').charAt(0).toUpperCase();

  return (
    <div className="min-h-screen midnight-indigo-backdrop text-[#E6ECF5] flex flex-col font-sans antialiased">
      {/* Compact Responsive 3-Zone Top Navigation (Full Desktop Width) */}
      <header className="sticky top-0 z-40 bg-[rgba(9,14,28,0.88)] backdrop-blur-md border-b border-[rgba(148,163,184,0.14)]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={handleGoHome}
            className="text-lg sm:text-[22px] font-serif font-semibold tracking-tight text-[#F3F6FC] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#A9C2FF] transition-colors min-h-[40px] flex items-center"
          >
            StoryGlow
          </button>

          {/* Zone 2: Clean Desktop Navigation (Practice & My Words only; categories live in library) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#CBD5E1]"
          >
            <button
              type="button"
              onClick={() => handleOpenPractice(null)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#FFFFFF] min-h-[40px] ${
                route.view === 'games'
                  ? 'text-[#8CA8FF] font-semibold underline decoration-[#5B6CFF] underline-offset-4'
                  : 'text-[#CBD5E1]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#8CA8FF]" />
              <span>Practice</span>
            </button>

            <button
              type="button"
              onClick={handleOpenMyWords}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#FFFFFF] min-h-[40px] ${
                route.view === 'wordbook'
                  ? 'text-[#FCD34D] font-semibold underline decoration-[#FBBF24] underline-offset-4'
                  : 'text-[#CBD5E1]'
              }`}
            >
              <Star className="w-3.5 h-3.5 text-[#FBBF24]" />
              <span>
                My Words{savedWords.length > 0 ? ` (${savedWords.length})` : ''}
              </span>
            </button>
          </nav>

          {/* Zone 3: Mobile Shortcuts + Account + Context-Aware Home Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenPractice(null)}
              className={`md:hidden inline-flex items-center gap-1 px-2 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[40px] ${
                route.view === 'games' ? 'text-[#8CA8FF] bg-[#152042]' : 'text-[#CBD5E1]'
              }`}
              title="Practice"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8CA8FF]" />
              <span>Practice</span>
            </button>

            <button
              type="button"
              onClick={handleOpenMyWords}
              className={`md:hidden inline-flex items-center gap-1 px-2 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[40px] ${
                route.view === 'wordbook' ? 'text-[#FCD34D] bg-[#152042]' : 'text-[#CBD5E1]'
              }`}
              title="My Words"
            >
              <Star className="w-3.5 h-3.5 text-[#FBBF24]" />
              <span>Words{savedWords.length > 0 ? ` (${savedWords.length})` : ''}</span>
            </button>

            {/* Google Account / Cloud Sync Menu */}
            <div className="relative">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEffects.playClick();
                    setAccountMenuOpen((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#152042] hover:bg-[#1C2B57] border border-[rgba(165,180,252,0.25)] text-xs font-semibold text-[#FFFFFF] cursor-pointer whitespace-nowrap min-h-[38px]"
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Learner'}
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 rounded-full object-cover"
                    />
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-[#5B6CFF] text-[#FFFFFF] flex items-center justify-center text-[11px] font-bold">
                      {userInitial}
                    </span>
                  )}
                  <span className="hidden sm:inline max-w-[90px] truncate">
                    {user.displayName?.split(' ')[0] || 'Account'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8]" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => {
                    soundEffects.playClick();
                    void signInWithGoogle();
                  }}
                  className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#152042] hover:bg-[#1C2B57] border border-[rgba(165,180,252,0.25)] text-xs font-semibold text-[#E2E8F0] hover:text-[#FFFFFF] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap min-h-[38px]"
                  title="Sign in with Google to save progress across devices"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#8CA8FF]" />
                  <span className="hidden xs:inline sm:inline">
                    {authBusy ? 'Signing in...' : 'Sign In'}
                  </span>
                </button>
              )}

              {user && accountMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#0F172E] border border-[rgba(165,180,252,0.24)] shadow-2xl p-2 z-50 text-xs">
                  <div className="px-3 py-2 border-b border-[rgba(165,180,252,0.14)] mb-1">
                    <p className="font-bold text-[#FFFFFF] truncate">
                      {user.displayName || 'StoryGlow Learner'}
                    </p>
                    <p className="text-[11px] text-[#94A3B8] truncate">{user.email}</p>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[#FCD34D] font-semibold">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{streakCount} Day Streak · Cloud Synced</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleOpenMyWords}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#18244A] text-[#E2E8F0] flex items-center gap-2 cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 text-[#FBBF24]" />
                    <span>My Words ({savedWords.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenAnalytics}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#18244A] text-[#E2E8F0] flex items-center gap-2 cursor-pointer"
                  >
                    <BarChart3 className="w-3.5 h-3.5 text-[#8CA8FF]" />
                    <span>Visitor &amp; Story Stats</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.playClick();
                      setAccountMenuOpen(false);
                      void signOutUser();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[rgba(76,5,25,0.55)] text-[#FDA4AF] flex items-center gap-2 cursor-pointer mt-1 border-t border-[rgba(165,180,252,0.12)]"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>

            {/* Hide Home CTA when already on the Home Library page */}
            {!isOnHomePage && (
              <button
                type="button"
                onClick={handleGoHome}
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-indigo-cta text-[#FFFFFF] text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer min-h-[38px]"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
            )}
          </div>
        </div>

        {authError && (
          <div className="bg-[rgba(76,5,25,0.9)] border-t border-[rgba(251,113,133,0.4)] px-4 py-2 text-center text-xs text-[#FFE4E6]">
            {authError}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">
        <Suspense fallback={<RouteLoadingFallback />}>
          {route.view === 'games' ? (
            <GamesPage
              stories={STORIES}
              selectedGameId={route.gameId}
              onSelectGame={(gameId) => navigateTo({ view: 'games', gameId })}
              onBackToToc={handleGoHome}
            />
          ) : route.view === 'wordbook' ? (
            <WordbookPage
              onBackToStories={handleGoHome}
              onSelectStory={handleSelectStory}
            />
          ) : route.view === 'analytics' ? (
            <AnalyticsPage
              onBackHome={handleGoHome}
              onSelectStory={handleSelectStory}
            />
          ) : route.view === 'info' ? (
            <InfoPages
              page={route.page}
              onNavigateInfo={handleSelectInfoPage}
              onBackHome={handleGoHome}
            />
          ) : route.view === 'toc' ? (
            <TableOfContentsPage
              stories={STORIES}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={handleSelectCategory}
              onSelectStory={handleSelectStory}
              onOpenWordbook={handleOpenMyWords}
            />
          ) : (
            <BookContainer
              story={currentStory}
              onBackToStories={handleGoHome}
            />
          )}
        </Suspense>
      </main>

      {/* Editorial & Legal Footer */}
      <footer className="py-7 px-4 sm:px-6 lg:px-10 bg-[rgba(7,11,22,0.9)] border-t border-[rgba(148,163,184,0.14)] text-xs text-[#9FB0CA]">
        <div className="w-full max-w-[1380px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-[#CBD5E1] font-medium">
              StoryGlow · English Story Library for Sri Lankan Learners
            </p>
            <p className="text-[11px] text-[#64748B] mt-1">
              © {new Date().getFullYear()} StoryGlow. Free reading, quizzes &amp; vocabulary practice.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#CBD5E1]"
          >
            <button
              type="button"
              onClick={handleGoHome}
              className="hover:text-[#FFFFFF] transition-colors cursor-pointer py-1"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleOpenPractice(null)}
              className={`hover:text-[#FFFFFF] transition-colors cursor-pointer py-1 ${
                route.view === 'games' ? 'text-[#8CA8FF] font-semibold' : ''
              }`}
            >
              Practice
            </button>
            <button
              type="button"
              onClick={handleOpenMyWords}
              className={`hover:text-[#FFFFFF] transition-colors cursor-pointer py-1 ${
                route.view === 'wordbook' ? 'text-[#FCD34D] font-semibold' : ''
              }`}
            >
              My Words
            </button>
            <button
              type="button"
              onClick={handleOpenAnalytics}
              className={`hover:text-[#FFFFFF] transition-colors cursor-pointer py-1 ${
                route.view === 'analytics' ? 'text-[#8CA8FF] font-semibold' : ''
              }`}
            >
              Visitor Analytics
            </button>
            <button
              type="button"
              onClick={() => handleSelectInfoPage('about')}
              className={`hover:text-[#FFFFFF] transition-colors cursor-pointer py-1 ${
                route.view === 'info' && route.page === 'about' ? 'text-[#8CA8FF] font-semibold' : ''
              }`}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleSelectInfoPage('contact')}
              className={`hover:text-[#FFFFFF] transition-colors cursor-pointer py-1 ${
                route.view === 'info' && route.page === 'contact' ? 'text-[#8CA8FF] font-semibold' : ''
              }`}
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleSelectInfoPage('privacy-policy')}
              className={`hover:text-[#FFFFFF] transition-colors cursor-pointer py-1 ${
                route.view === 'info' && route.page === 'privacy-policy'
                  ? 'text-[#8CA8FF] font-semibold'
                  : ''
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => handleSelectInfoPage('terms')}
              className={`hover:text-[#FFFFFF] transition-colors cursor-pointer py-1 ${
                route.view === 'info' && route.page === 'terms' ? 'text-[#8CA8FF] font-semibold' : ''
              }`}
            >
              Terms of Use
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <UserProgressProvider>
      <AppShell />
    </UserProgressProvider>
  );
}
