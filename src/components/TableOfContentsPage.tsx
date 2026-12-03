import React, { useState, useMemo, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { Story, StoryCategoryId, StoryLevel } from '../types/story';
import { CATEGORIES } from '../data/categories';
import { LEVEL_META } from '../utils/storyHelpers';
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Volume2,
  Lightbulb,
  Trees,
  Home,
  ScrollText,
  Clock,
  Layers,
  FolderOpen,
  Search,
  CheckCircle2,
  Flame,
  Star,
  Award,
  Heart,
  X,
  TrendingUp,
  Eye,
} from 'lucide-react';
import { soundEffects } from '../utils/audio';
import { useUserProgress } from '../context/UserProgressContext';
import { db, handleFirestoreError, isOfflineFirestoreError, OperationType } from '../firebase';

interface TableOfContentsPageProps {
  stories: Story[];
  selectedCategoryId: StoryCategoryId | null;
  onSelectCategory: (id: StoryCategoryId | null) => void;
  onSelectStory: (storyId: string) => void;
  onOpenWordbook?: () => void;
}

type LevelFilter = 'all' | StoryLevel;

const LEVEL_OPTIONS: Array<{ id: LevelFilter; labelEn: string }> = [
  { id: 'all', labelEn: 'All Levels' },
  { id: 'Beginner', labelEn: 'Beginner' },
  { id: 'Intermediate', labelEn: 'Intermediate' },
  { id: 'Advanced', labelEn: 'Advanced' },
];

export const TableOfContentsPage: React.FC<TableOfContentsPageProps> = ({
  stories,
  selectedCategoryId,
  onSelectCategory,
  onSelectStory,
  onOpenWordbook,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [showcaseTab, setShowcaseTab] = useState<'popular' | 'latest'>('popular');
  const [showAllShowcase, setShowAllShowcase] = useState(false);
  const [storyViews, setStoryViews] = useState<Record<string, number>>({});

  const {
    completedStoryIds,
    favoriteStoryIds,
    toggleFavoriteStory,
    isStoryFavorited,
    quizScores,
    streakCount,
    savedWords,
  } = useUserProgress();

  useEffect(() => {
    if (selectedCategoryId !== null) return;
    let active = true;

    async function fetchStoryViews() {
      try {
        const storiesQ = query(
          collection(db, 'analytics_stories'),
          orderBy('views', 'desc'),
          limit(25)
        );
        const snap = await getDocs(storiesQ).catch((err) => {
          if (isOfflineFirestoreError(err)) throw err;
          return handleFirestoreError(err, OperationType.LIST, 'analytics_stories');
        });
        if (!active) return;
        const map: Record<string, number> = {};
        snap.docs.forEach((d) => {
          const data = d.data();
          const id = String(data.storyId || d.id);
          map[id] = Number(data.views) || 0;
        });
        setStoryViews(map);
      } catch {
        // Offline or unreachable Firestore falls back silently to default story order
      }
    }

    void fetchStoryViews();
    return () => {
      active = false;
    };
  }, [selectedCategoryId]);

  const getCategoryIcon = (categoryId: StoryCategoryId, isSelected = false) => {
    switch (categoryId) {
      case 'folktales':
        return (
          <ScrollText
            className={`w-4 h-4 ${isSelected ? 'text-[#C7D2FE]' : 'text-[#93B4FF]'}`}
          />
        );
      case 'village':
        return (
          <Home
            className={`w-4 h-4 ${isSelected ? 'text-[#A7F3D0]' : 'text-[#6EE7B7]'}`}
          />
        );
      case 'nature':
        return (
          <Trees
            className={`w-4 h-4 ${isSelected ? 'text-[#99F6E4]' : 'text-[#5EEAD4]'}`}
          />
        );
      case 'inspiring-lives':
        return (
          <Lightbulb
            className={`w-4 h-4 ${isSelected ? 'text-[#FDE68A]' : 'text-[#F5C96B]'}`}
          />
        );
    }
  };

  const getCategoryBadgeTone = (categoryId: StoryCategoryId, isSelected: boolean) => {
    if (isSelected) {
      return 'bg-[rgba(255,255,255,0.12)] border-[rgba(255,255,255,0.22)]';
    }
    switch (categoryId) {
      case 'folktales':
        return 'bg-[rgba(66,99,235,0.16)] border-[rgba(147,180,255,0.24)]';
      case 'village':
        return 'bg-[rgba(16,185,129,0.13)] border-[rgba(52,211,153,0.22)]';
      case 'nature':
        return 'bg-[rgba(20,184,166,0.13)] border-[rgba(45,212,191,0.22)]';
      case 'inspiring-lives':
        return 'bg-[rgba(245,158,11,0.14)] border-[rgba(245,201,107,0.24)]';
    }
  };

  const getCategoryFallbackClass = (categoryId: StoryCategoryId) => {
    switch (categoryId) {
      case 'folktales':
        return 'cat-fallback-folktales';
      case 'village':
        return 'cat-fallback-village';
      case 'nature':
        return 'cat-fallback-nature';
      case 'inspiring-lives':
        return 'cat-fallback-inspiring-lives';
    }
  };

  const currentCategory = CATEGORIES.find((c) => c.id === selectedCategoryId) || null;
  const isFiltering =
    searchQuery.trim().length > 0 || selectedLevel !== 'all' || favoritesOnly;

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return stories.filter((story) => {
      if (selectedCategoryId && story.categoryId !== selectedCategoryId) return false;
      if (selectedLevel !== 'all' && story.level !== selectedLevel) return false;
      if (favoritesOnly && !favoriteStoryIds.includes(story.id)) return false;
      if (!q) return true;

      const vocabMatches = (story.vocabulary || []).some(
        (v) =>
          v.word.toLowerCase().includes(q) ||
          v.sinhalaMeaning.toLowerCase().includes(q)
      );

      return (
        story.title.toLowerCase().includes(q) ||
        story.titleSi.toLowerCase().includes(q) ||
        story.summarySi.toLowerCase().includes(q) ||
        vocabMatches
      );
    });
  }, [stories, selectedCategoryId, selectedLevel, favoritesOnly, favoriteStoryIds, searchQuery]);

  const readCountInLibrary = useMemo(() => {
    const existingIds = new Set(stories.map((s) => s.id));
    return completedStoryIds.filter((id) => existingIds.has(id)).length;
  }, [stories, completedStoryIds]);

  const featuredStory = useMemo(() => {
    if (stories.length === 0) return null;
    return stories.find((s) => !completedStoryIds.includes(s.id)) || stories[0];
  }, [stories, completedStoryIds]);

  const featuredCategory = featuredStory
    ? CATEGORIES.find((c) => c.id === featuredStory.categoryId)
    : null;

  const popularStories = useMemo(() => {
    const categoryPriority: Record<StoryCategoryId, number> = {
      folktales: 0,
      village: 1,
      nature: 2,
      'inspiring-lives': 3,
    };
    return [...stories].sort((a, b) => {
      const viewDiff = (storyViews[b.id] || 0) - (storyViews[a.id] || 0);
      if (viewDiff !== 0) return viewDiff;
      return categoryPriority[a.categoryId] - categoryPriority[b.categoryId];
    });
  }, [stories, storyViews]);

  const latestStories = useMemo(() => {
    return [...stories].reverse();
  }, [stories]);

  const showcaseStories = showcaseTab === 'popular' ? popularStories : latestStories;
  const visibleShowcaseStories = showAllShowcase
    ? showcaseStories
    : showcaseStories.slice(0, 3);

  const clearAllFilters = () => {
    soundEffects.playClick();
    setSearchQuery('');
    setSelectedLevel('all');
    setFavoritesOnly(false);
  };

  const renderStoryCard = (story: Story, sIndex: number, showViewCount = false) => {
    const viewCount = storyViews[story.id] || 0;
    const isCompleted = completedStoryIds.includes(story.id);
    const isFavorited = isStoryFavorited(story.id);
    const quizScore = quizScores[story.id];
    const levelInfo = LEVEL_META[story.level] || LEVEL_META.Beginner;
    const catInfo = CATEGORIES.find((c) => c.id === story.categoryId);
    const coverImgFailed = failedImages[`story-${story.id}`];

    return (
      <article
        key={story.id}
        onClick={() => {
          soundEffects.playPageFlip();
          onSelectStory(story.id);
        }}
        className="group relative rounded-2xl overflow-hidden bg-[rgba(15,23,46,0.9)] hover:bg-[#141F3D] border border-[rgba(148,163,184,0.16)] hover:border-[rgba(147,180,255,0.52)] shadow-[0_14px_34px_rgba(0,0,0,0.42)] hover:shadow-[0_18px_40px_-8px_rgba(59,91,219,0.28)] transition-all duration-200 cursor-pointer flex flex-col justify-between"
      >
        {/* Top Cover Preview + Favorite Button */}
        <div>
          <div className="relative w-full aspect-[16/9] overflow-hidden border-b border-[rgba(148,163,184,0.12)] bg-[#090F22]">
            {story.coverImage && !coverImgFailed ? (
              <img
                src={story.coverImage}
                alt={story.title}
                width={480}
                height={270}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [`story-${story.id}`]: true }))
                }
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div
                className={`w-full h-full flex items-center justify-center font-serif font-bold text-2xl ${getCategoryFallbackClass(
                  story.categoryId
                )}`}
              >
                0{sIndex + 1}
              </div>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEffects.playClick();
                toggleFavoriteStory(story.id);
              }}
              aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
              title={isFavorited ? 'Remove from My Favorites' : 'Save to My Favorites'}
              className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer ${
                isFavorited
                  ? 'bg-[rgba(159,18,57,0.88)] border-[rgba(251,113,133,0.75)] text-[#FFE4E6]'
                  : 'bg-[rgba(8,13,28,0.78)] hover:bg-[rgba(15,23,46,0.95)] border-[rgba(255,255,255,0.22)] text-[#E2E8F0]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-[#FB7185] text-[#FB7185]' : ''}`} />
            </button>
          </div>

          {/* Card Text & Unboxed Metadata */}
          <div className="p-4 sm:p-5 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-2.5">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg font-semibold ${levelInfo.badgeClass}`}>
                {levelInfo.labelEn}
              </span>

              <span className="inline-flex items-center gap-1 text-[#9FB0CA] tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#93B4FF]" />
                <span>{story.readingMinutes} min</span>
              </span>

              {story.hasAudio && (
                <span
                  className="inline-flex items-center gap-1 text-[#93B4FF]"
                  title="Audio narration included"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Audio</span>
                </span>
              )}

              {showViewCount && viewCount > 0 && (
                <span className="inline-flex items-center gap-1 text-[#9FB0CA] tabular-nums">
                  <Eye className="w-3.5 h-3.5 text-[#93B4FF]" />
                  <span>{viewCount} {viewCount === 1 ? 'read' : 'reads'}</span>
                </span>
              )}

              {isCompleted && (
                <span className="inline-flex items-center gap-1 text-[#6EE7B7] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" />
                  <span>Finished</span>
                </span>
              )}

              {typeof quizScore === 'number' && (
                <span className="inline-flex items-center gap-1 text-[#F5C96B] font-semibold tabular-nums">
                  <Award className="w-3.5 h-3.5" />
                  <span>{quizScore}%</span>
                </span>
              )}
            </div>

            <h3 className="text-[18px] sm:text-[19px] font-serif font-semibold text-[#F3F6FC] group-hover:text-[#A9C2FF] transition-colors leading-[1.35]">
              {story.title}
            </h3>
            <p lang="si" className="text-[13.5px] font-sinhala text-[#CBD5E5] font-normal mt-1 leading-[1.68]">
              {story.titleSi}
            </p>
            <p lang="si" className="text-[13px] text-[#9FB0CA] font-sinhala font-normal mt-2 leading-[1.72] line-clamp-2">
              {story.summarySi}
            </p>
          </div>
        </div>

        {/* Bottom Card Bar */}
        <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-[rgba(148,163,184,0.12)] flex items-center justify-between gap-3">
          <span className="text-xs text-[#94A3B8] truncate">
            {catInfo ? catInfo.titleEn : null}
          </span>

          <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-indigo-cta text-[#FFFFFF] font-semibold text-xs transition-all whitespace-nowrap min-h-[38px] shrink-0">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Read</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </article>
    );
  };

  const renderFriendlyEmptyState = (isFilteredEmpty: boolean) => (
    <div className="bg-[rgba(15,23,46,0.9)] rounded-2xl border border-[rgba(148,163,184,0.16)] py-12 px-5 sm:px-8 text-center shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
      <div className="w-12 h-12 mx-auto rounded-xl bg-[#162140] text-[#93B4FF] border border-[rgba(147,180,255,0.24)] flex items-center justify-center mb-4">
        <FolderOpen className="w-6 h-6" />
      </div>
      <h3 className="text-base sm:text-lg font-bold text-[#F3F6FC]">
        Stories coming soon{' '}
        <span className="text-[#93B4FF]">·</span>{' '}
        <span lang="si" className="font-sinhala font-normal text-sm text-[#CBD5E1]">
          කතා ඉක්මනින් එනවා
        </span>
      </h3>
      <p className="mt-2 text-xs sm:text-sm text-[#94A3B8] max-w-md mx-auto leading-relaxed">
        {isFilteredEmpty
          ? 'No stories match your current search or filter. Try clearing the filters.'
          : 'New English stories for this category will be added soon.'}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        {isFilteredEmpty && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-indigo-cta text-[#FFFFFF] text-xs font-semibold cursor-pointer min-h-[44px]"
          >
            <span>Clear Filters</span>
          </button>
        )}
        {selectedCategoryId !== null && (
          <button
            type="button"
            onClick={() => {
              soundEffects.playClick();
              onSelectCategory(null);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#182242] hover:bg-[#1E2B52] text-[#E2E8F0] border border-[rgba(148,163,184,0.22)] text-xs font-semibold transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Categories</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-9 overflow-x-hidden">
      {/* Asymmetric Editorial Hero (Full-Width Desktop Split) */}
      <section aria-label="Story Library Overview" className="mb-7">
        {selectedCategoryId === null && !isFiltering && featuredStory ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
            {/* Left Editorial Intro & Unboxed Stats */}
            <div className="lg:col-span-7 rounded-3xl bg-[rgba(13,20,40,0.82)] border border-[rgba(148,163,184,0.16)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.42)]">
              <div>
                <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#93B4FF] mb-2.5">
                  Sri Lankan English Story Library
                </p>

                <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-serif font-semibold leading-[1.15] tracking-[-0.02em] [text-wrap:balance]">
                  <span className="text-[#F3F6FC]">StoryGlow · </span>
                  <span className="text-indigo-gradient">Story Library</span>
                </h1>

                <p className="mt-4 text-[#CBD5E5] text-sm sm:text-base leading-[1.72] max-w-2xl">
                  Read English stories, hover underlined words for instant Sinhala meanings, listen to calm sentence-by-sentence narration, and test understanding with quizzes.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[rgba(148,163,184,0.14)] space-y-5">
                {/* Inline Unboxed Library Stats */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-[13px] text-[#CBD5E5] tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#34D399]" />
                    <span>
                      <strong className="text-[#F3F6FC] font-semibold">{readCountInLibrary}</strong> of{' '}
                      <strong className="text-[#F3F6FC] font-semibold">{stories.length}</strong> stories read
                    </span>
                  </span>

                  <span className="text-[#64748B]" aria-hidden="true">·</span>

                  <span className="inline-flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-[#F5C96B]" />
                    <span>
                      Streak: <strong className="text-[#F5C96B] font-semibold">{streakCount}</strong>{' '}
                      {streakCount === 1 ? 'day' : 'days'}
                    </span>
                  </span>

                  {onOpenWordbook && (
                    <>
                      <span className="text-[#64748B]" aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => {
                          soundEffects.playClick();
                          onOpenWordbook();
                        }}
                        className="inline-flex items-center gap-1.5 text-[#93B4FF] hover:text-[#F5C96B] font-semibold transition-colors cursor-pointer"
                      >
                        <Star className="w-3.5 h-3.5 fill-[#F5C96B] text-[#F5C96B]" />
                        <span>My Words ({savedWords.length})</span>
                      </button>
                    </>
                  )}
                </div>

                {/* Primary Hero Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.playPageFlip();
                      onSelectStory(featuredStory.id);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-cta text-[#FFFFFF] text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap min-h-[42px]"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>
                      {readCountInLibrary > 0 ? 'Continue Reading' : 'Start Featured Story'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#library-stories"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#152042] hover:bg-[#1C2B57] text-[#E2E8F0] border border-[rgba(148,163,184,0.22)] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap min-h-[42px]"
                  >
                    <span>Popular &amp; Latest</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Featured Story Spotlight Card */}
            <article
              onClick={() => {
                soundEffects.playPageFlip();
                onSelectStory(featuredStory.id);
              }}
              className="lg:col-span-5 group rounded-3xl overflow-hidden bg-[rgba(15,23,46,0.92)] hover:bg-[#141F3D] border border-[rgba(148,163,184,0.18)] hover:border-[rgba(245,201,107,0.48)] transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            >
              <div>
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#090F22] border-b border-[rgba(148,163,184,0.14)]">
                  {featuredStory.coverImage && !failedImages[`feat-${featuredStory.id}`] ? (
                    <img
                      src={featuredStory.coverImage}
                      alt={featuredStory.title}
                      width={640}
                      height={360}
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [`feat-${featuredStory.id}`]: true,
                        }))
                      }
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div
                      className={`w-full h-full flex items-center justify-center ${getCategoryFallbackClass(
                        featuredStory.categoryId
                      )}`}
                    >
                      {getCategoryIcon(featuredStory.categoryId)}
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                    style={{
                      backgroundImage:
                        'linear-gradient(to top, rgba(15,23,46,0.92) 0%, rgba(15,23,46,0) 100%)',
                    }}
                  />
                  <span className="absolute top-3 left-3.5 px-2.5 py-1 rounded-lg bg-[rgba(9,14,28,0.82)] border border-[rgba(245,201,107,0.35)] text-[11px] font-semibold tracking-wide text-[#F5C96B]">
                    Featured Story
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9FB0CA] tabular-nums mb-2">
                    {featuredCategory && (
                      <>
                        <span className="text-[#93B4FF] font-semibold">
                          {featuredCategory.titleEn}
                        </span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span>{featuredStory.readingMinutes} min read</span>
                    {featuredStory.hasAudio && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Audio</span>
                      </>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-[22px] font-serif font-semibold text-[#F3F6FC] group-hover:text-[#F5C96B] transition-colors leading-[1.3]">
                    {featuredStory.title}
                  </h2>
                  <p lang="si" className="text-[13.5px] font-sinhala text-[#CBD5E5] mt-1 leading-[1.68]">
                    {featuredStory.titleSi}
                  </p>
                  <p lang="si" className="text-[13px] font-sinhala text-[#9FB0CA] mt-2 leading-[1.72] line-clamp-2">
                    {featuredStory.summarySi}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[rgba(148,163,184,0.12)] flex items-center justify-between">
                <span className="text-xs font-medium text-[#9FB0CA]">
                  {featuredStory.level} · {featuredStory.quiz.length} Quiz Questions
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93B4FF] group-hover:text-[#F5C96B] transition-colors">
                  <span>Read Now</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </article>
          </div>
        ) : (
          /* Compact Header when inside a Category or actively filtering */
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[rgba(148,163,184,0.14)]">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#93B4FF] mb-1.5">
                Sri Lankan English Story Library
              </p>
              <h1 className="text-2xl sm:text-4xl font-serif font-semibold leading-[1.2] tracking-[-0.015em]">
                <span className="text-[#F3F6FC]">StoryGlow · </span>
                <span className="text-indigo-gradient">
                  {currentCategory ? currentCategory.titleEn : 'Story Library'}
                </span>
              </h1>
              <p className="mt-2 text-[#CBD5E5] text-sm leading-[1.68] max-w-2xl">
                {currentCategory
                  ? `Read stories in ${currentCategory.titleEn}. Hover underlined words for Sinhala meanings.`
                  : 'Read English stories, hover underlined words for Sinhala meanings, and practice with quizzes.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#CBD5E5] tabular-nums shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" />
                <span>
                  <strong className="text-[#F3F6FC]">{readCountInLibrary}</strong> / {stories.length} read
                </span>
              </span>
              <span className="text-[#64748B]" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#F5C96B]" />
                <span>{streakCount} {streakCount === 1 ? 'day' : 'days'}</span>
              </span>
              {onOpenWordbook && (
                <>
                  <span className="text-[#64748B]" aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.playClick();
                      onOpenWordbook();
                    }}
                    className="inline-flex items-center gap-1.5 text-[#93B4FF] hover:text-[#F5C96B] font-semibold cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 fill-[#F5C96B] text-[#F5C96B]" />
                    <span>My Words ({savedWords.length})</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Full-Width Single-Line Category Strip + Search & Level Controls */}
      <section aria-label="Library Filters" className="mb-8 space-y-3">
        <div className="w-full overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-between gap-1.5 p-1.5 bg-[rgba(13,20,40,0.86)] rounded-2xl border border-[rgba(148,163,184,0.16)] shadow-[0_10px_28px_rgba(0,0,0,0.3)] min-w-max lg:min-w-0">
            <button
              type="button"
              onClick={() => {
                soundEffects.playClick();
                onSelectCategory(null);
              }}
              className={`px-3.5 py-2 rounded-xl text-[13px] sm:text-sm font-medium transition-all cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[42px] border ${
                selectedCategoryId === null
                  ? 'bg-[#223266] text-[#F3F6FC] border-[rgba(147,180,255,0.45)] shadow-[0_4px_14px_rgba(12,18,38,0.45)] font-semibold'
                  : 'bg-transparent border-transparent text-[#C7D3E6] hover:text-[#F3F6FC] hover:bg-[rgba(255,255,255,0.05)]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${
                  selectedCategoryId === null
                    ? 'bg-[rgba(147,180,255,0.2)] border-[rgba(165,180,252,0.3)] text-[#C7D2FE]'
                    : 'bg-[rgba(66,99,235,0.16)] border-[rgba(147,180,255,0.22)] text-[#93B4FF]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
              </span>
              <span>
                All Categories{' '}
                <span className="text-[#9FB0CA] font-normal tabular-nums">
                  ({CATEGORIES.length})
                </span>
              </span>
            </button>

            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    soundEffects.playClick();
                    onSelectCategory(cat.id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-[13px] sm:text-sm font-medium transition-all cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[42px] border ${
                    isSelected
                      ? 'bg-[#223266] text-[#F3F6FC] border-[rgba(147,180,255,0.45)] shadow-[0_4px_14px_rgba(12,18,38,0.45)] font-semibold'
                      : 'bg-transparent border-transparent text-[#C7D3E6] hover:text-[#F3F6FC] hover:bg-[rgba(255,255,255,0.05)]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${getCategoryBadgeTone(
                      cat.id,
                      isSelected
                    )}`}
                  >
                    {getCategoryIcon(cat.id, isSelected)}
                  </span>
                  <span>{cat.titleEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Search + Level & Favorites Toolbar */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-3 items-center">
          <div className="xl:col-span-5 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9FB0CA]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stories by title or vocabulary word..."
              aria-label="Search stories by title or vocabulary"
              className="w-full pl-10 pr-10 py-2.5 text-[13.5px] sm:text-sm rounded-xl bg-[rgba(13,20,40,0.9)] border border-[rgba(148,163,184,0.18)] text-[#F3F6FC] placeholder:text-[#9FB0CA] focus:outline-none focus:ring-2 focus:ring-[rgba(92,124,250,0.45)] min-h-[44px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 text-[#9FB0CA] hover:text-[#F3F6FC] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="xl:col-span-7 w-full overflow-x-auto no-scrollbar">
            <div className="flex xl:justify-end items-center gap-1.5 p-1 rounded-xl bg-[rgba(13,20,40,0.8)] border border-[rgba(148,163,184,0.15)] min-w-max sm:min-w-0">
              {LEVEL_OPTIONS.map((lvl) => {
                const count =
                  lvl.id === 'all'
                    ? stories.filter((s) => !selectedCategoryId || s.categoryId === selectedCategoryId).length
                    : stories.filter(
                        (s) =>
                          s.level === lvl.id &&
                          (!selectedCategoryId || s.categoryId === selectedCategoryId)
                      ).length;

                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => {
                      soundEffects.playClick();
                      setSelectedLevel(lvl.id);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums min-h-[36px] border ${
                      selectedLevel === lvl.id
                        ? 'bg-[rgba(66,99,235,0.24)] text-[#E0E7FF] border-[rgba(147,180,255,0.42)] font-semibold'
                        : 'border-transparent text-[#C7D3E6] hover:text-[#F3F6FC] hover:bg-[rgba(255,255,255,0.05)]'
                    }`}
                  >
                    <span>{lvl.labelEn}</span>{' '}
                    <span className="text-[#9FB0CA] font-normal">({count})</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick();
                  setFavoritesOnly((prev) => !prev);
                }}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 min-h-[36px] border ${
                  favoritesOnly
                    ? 'bg-[rgba(190,18,60,0.75)] text-[#FFE4E6] border-[rgba(251,113,133,0.55)] font-semibold'
                    : 'border-transparent text-[#C7D3E6] hover:text-[#F3F6FC] hover:bg-[rgba(255,255,255,0.05)]'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    favoritesOnly ? 'fill-[#FFE4E6] text-[#FFE4E6]' : 'text-[#FB7185]'
                  }`}
                />
                <span>My Favorites</span>
                <span className="tabular-nums text-[#9FB0CA] font-normal">
                  ({favoriteStoryIds.length})
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VIEW 1: Active Search / Level / Favorites Filtered Results */}
      {isFiltering ? (
        <section className="space-y-4" aria-label="Filtered Stories">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(148,163,184,0.14)] pb-3">
            <h2 className="text-sm font-semibold text-[#E2E8F0]">
              Results ({filteredStories.length})
            </h2>
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-semibold text-[#93B4FF] hover:text-[#FFFFFF] cursor-pointer py-1"
            >
              Clear Filters
            </button>
          </div>

          {filteredStories.length === 0 ? (
            renderFriendlyEmptyState(true)
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredStories.map((story, idx) => renderStoryCard(story, idx))}
            </div>
          )}
        </section>
      ) : selectedCategoryId === null ? (
        /* VIEW 2: 4-Column Desktop Categories + All Stories Library Grid */
        <div className="space-y-10">
          <section aria-label="Story Categories">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(148,163,184,0.14)] pb-3 mb-5">
              <h2 className="text-sm sm:text-base font-semibold text-[#E2E8F0]">
                01 – 04 · Story Categories
              </h2>
              <span className="text-xs text-[#94A3B8]">
                Choose a collection
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
              {CATEGORIES.map((cat, idx) => {
                const catStories = stories.filter((s) => s.categoryId === cat.id);
                const count = catStories.length;
                const completedInCat = catStories.filter((s) =>
                  completedStoryIds.includes(s.id)
                ).length;
                const imgFailed = failedImages[`card-${cat.id}`];

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      soundEffects.playPageFlip();
                      onSelectCategory(cat.id);
                    }}
                    className="group text-left bg-[rgba(15,23,46,0.9)] hover:bg-[#141F3D] rounded-2xl overflow-hidden border border-[rgba(148,163,184,0.16)] hover:border-[rgba(147,180,255,0.52)] shadow-[0_14px_34px_rgba(0,0,0,0.45)] hover:shadow-[0_16px_38px_-8px_rgba(59,91,219,0.28)] transition-all duration-200 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-[rgba(148,163,184,0.12)] bg-[#090F22]">
                        {!imgFailed ? (
                          <img
                            src={cat.image}
                            alt={`${cat.titleEn} - ${cat.titleSi}`}
                            width={384}
                            height={240}
                            decoding="async"
                            fetchPriority="high"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [`card-${cat.id}`]: true }))
                            }
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div
                            className={`w-full h-full ${getCategoryFallbackClass(
                              cat.id
                            )} flex items-center justify-center p-2`}
                          >
                            {getCategoryIcon(cat.id)}
                          </div>
                        )}
                      </div>

                      <div className="p-4 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#94A3B8] tabular-nums mb-1.5">
                          <span className="font-mono font-semibold text-[#93B4FF]">0{idx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {count} {count === 1 ? 'Story' : 'Stories'}
                          </span>
                          {completedInCat > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#6EE7B7] font-semibold">
                                ✔ {completedInCat}/{count}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="text-[17px] font-serif font-semibold text-[#F3F6FC] group-hover:text-[#A9C2FF] transition-colors truncate leading-[1.35]">
                          {cat.titleEn}
                        </h3>

                        <p
                          lang="si"
                          className="text-[13px] font-sinhala text-[#CBD5E5] font-normal truncate mt-1 leading-[1.68]"
                        >
                          {cat.titleSi}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-2.5 border-t border-[rgba(148,163,184,0.1)] flex items-center justify-between text-xs font-semibold text-[#93B4FF] group-hover:text-[#F5C96B] transition-colors">
                      <span>Open Category</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Curated Popular / Latest Story Shelf on Home */}
          <section id="library-stories" aria-label="Popular and Latest Stories">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(148,163,184,0.14)] pb-3.5 mb-5">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <div
                  role="tablist"
                  aria-label="Sort home stories"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-[rgba(13,20,40,0.9)] border border-[rgba(148,163,184,0.18)]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={showcaseTab === 'popular'}
                    onClick={() => {
                      soundEffects.playClick();
                      setShowcaseTab('popular');
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[36px] ${
                      showcaseTab === 'popular'
                        ? 'bg-[#223266] text-[#F3F6FC] border border-[rgba(147,180,255,0.42)]'
                        : 'text-[#CBD5E5] hover:text-[#F3F6FC] border border-transparent'
                    }`}
                  >
                    <TrendingUp className="w-3.5 h-3.5 text-[#F5C96B]" />
                    <span>Popular</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={showcaseTab === 'latest'}
                    onClick={() => {
                      soundEffects.playClick();
                      setShowcaseTab('latest');
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[36px] ${
                      showcaseTab === 'latest'
                        ? 'bg-[#223266] text-[#F3F6FC] border border-[rgba(147,180,255,0.42)]'
                        : 'text-[#CBD5E5] hover:text-[#F3F6FC] border border-transparent'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 text-[#93B4FF]" />
                    <span>Latest</span>
                  </button>
                </div>

                <span className="text-xs text-[#9FB0CA] hidden sm:inline">
                  {showcaseTab === 'popular'
                    ? 'Most read stories by learners'
                    : 'Newest stories added to the library'}
                </span>
              </div>

              {showcaseStories.length > 3 && (
                <button
                  type="button"
                  onClick={() => {
                    soundEffects.playClick();
                    setShowAllShowcase((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93B4FF] hover:text-[#F5C96B] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1.5"
                >
                  <span>
                    {showAllShowcase
                      ? 'Show top 3'
                      : `View all (${showcaseStories.length})`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {visibleShowcaseStories.map((story, sIndex) =>
                renderStoryCard(story, sIndex, showcaseTab === 'popular')
              )}
            </div>
          </section>
        </div>
      ) : (
        /* VIEW 3: Inside a Selected Category */
        <section className="space-y-6" aria-label={currentCategory?.titleEn}>
          <div className="bg-[rgba(15,23,46,0.92)] rounded-2xl border border-[rgba(148,163,184,0.18)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              {currentCategory && (
                <div className="w-16 sm:w-20 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-[rgba(148,163,184,0.2)] bg-[#090F22]">
                  {!failedImages[`banner-${currentCategory.id}`] ? (
                    <img
                      src={currentCategory.image}
                      alt={currentCategory.titleEn}
                      width={160}
                      height={120}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [`banner-${currentCategory.id}`]: true,
                        }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full ${getCategoryFallbackClass(
                        currentCategory.id
                      )} flex items-center justify-center`}
                    >
                      {getCategoryIcon(currentCategory.id)}
                    </div>
                  )}
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] mb-0.5">
                  <span className="font-semibold text-[#93B4FF]">{currentCategory?.titleEn}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {filteredStories.length} {filteredStories.length === 1 ? 'Story' : 'Stories'}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-serif font-semibold text-[#F3F6FC] leading-[1.3]">
                  {currentCategory?.titleEn}
                </h2>
                <p lang="si" className="text-[13px] text-[#CBD5E5] font-sinhala font-normal mt-1 leading-[1.68]">
                  {currentCategory?.titleSi}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEffects.playClick();
                onSelectCategory(null);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#182242] hover:bg-[#1E2B52] text-[#E2E8F0] border border-[rgba(148,163,184,0.22)] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center min-h-[40px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Categories</span>
            </button>
          </div>

          {filteredStories.length === 0 ? (
            renderFriendlyEmptyState(false)
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[rgba(148,163,184,0.14)] pb-2">
                <h3 className="text-xs font-semibold text-[#94A3B8]">
                  Stories in Category ({filteredStories.length})
                </h3>
                <span className="text-xs text-[#94A3B8]">
                  Select a story to read
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredStories.map((story, sIndex) => renderStoryCard(story, sIndex))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
