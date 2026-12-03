import React, { useState, useEffect, useRef, useMemo, Suspense, lazy } from 'react';
import { Story, StorySentence, VocabularyWord } from '../types/story';
import { CATEGORIES } from '../data/categories';
import { STORIES } from '../data/stories';
import {
  LEVEL_META,
  extractStorySentences,
  getStoryVocabWords,
} from '../utils/storyHelpers';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ChevronRight,
  Volume2,
  Gauge,
  ArrowLeft,
  BookMarked,
  Award,
  CheckCircle2,
  X,
  Share2,
  Check,
  Star,
  Mic,
  Sun,
  Moon,
  BookText,
  Lightbulb,
  Heart,
  Clock,
  FolderOpen,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import { speechNarrator, soundEffects } from '../utils/audio';
import { useUserProgress, ReaderTheme } from '../context/UserProgressContext';

const VocabularyModal = lazy(() =>
  import('./VocabularyModal').then((m) => ({ default: m.VocabularyModal }))
);
const QuizModal = lazy(() =>
  import('./QuizModal').then((m) => ({ default: m.QuizModal }))
);
const SpeakingPracticeModal = lazy(() =>
  import('./SpeakingPracticeModal').then((m) => ({ default: m.SpeakingPracticeModal }))
);

interface BookContainerProps {
  story?: Story;
  onBackToStories: () => void;
}

export const BookContainer: React.FC<BookContainerProps> = ({
  story,
  onBackToStories,
}) => {
  const [activeSentenceIndex, setActiveSentenceIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(0.85);
  const [isVoiceActive, setIsVoiceActive] = useState<boolean>(false);
  const [inspectingWord, setInspectingWord] = useState<VocabularyWord | null>(null);
  const [hoveredWord, setHoveredWord] = useState<{
    vocab: VocabularyWord;
    top: number;
    left: number;
    placeBelow: boolean;
  } | null>(null);
  const [isVocabModalOpen, setIsVocabModalOpen] = useState<boolean>(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState<boolean>(false);
  const [speakingSentence, setSpeakingSentence] = useState<StorySentence | null>(null);
  const [linkCopied, setLinkCopied] = useState<boolean>(false);
  const [inlineQuizAnswers, setInlineQuizAnswers] = useState<Record<number, number>>({});

  const {
    readerTheme,
    readerFontSize,
    setReaderTheme,
    setReaderFontSize,
    toggleSaveWord,
    isWordSaved,
    markStoryComplete,
    recordQuizScore,
    completedStoryIds,
    toggleFavoriteStory,
    isStoryFavorited,
    recordStoryView,
  } = useUserProgress();

  const isPlayingRef = useRef<boolean>(false);
  const advanceTimerRef = useRef<number | null>(null);

  const sentences = useMemo(
    () => (story ? extractStorySentences(story) : []),
    [story]
  );

  const groupedParagraphs = useMemo(() => {
    const map = new Map<number, Array<{ sentence: StorySentence; globalIndex: number }>>();
    sentences.forEach((sentence, globalIndex) => {
      const existing = map.get(sentence.paragraphIndex) || [];
      existing.push({ sentence, globalIndex });
      map.set(sentence.paragraphIndex, existing);
    });
    return Array.from(map.values());
  }, [sentences]);

  const visibleVocabulary = useMemo(
    () => (story ? getStoryVocabWords(story) : []),
    [story]
  );

  const categoryInfo = useMemo(
    () => (story ? CATEGORIES.find((c) => c.id === story.categoryId) : undefined),
    [story]
  );

  const clearPendingTimer = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    speechNarrator.rate = speechRate;
  }, [speechRate]);

  useEffect(() => {
    clearPendingTimer();
    isPlayingRef.current = false;
    setIsPlaying(false);
    setActiveSentenceIndex(0);
    setIsVoiceActive(false);
    setInspectingWord(null);
    setHoveredWord(null);
    setInlineQuizAnswers({});
    speechNarrator.stop();
  }, [story?.id]);

  useEffect(() => {
    if (story?.id) {
      recordStoryView(story.id);
    }
  }, [story?.id, recordStoryView]);

  useEffect(() => {
    return () => {
      clearPendingTimer();
      isPlayingRef.current = false;
      speechNarrator.stop();
    };
  }, []);

  useEffect(() => {
    if (!hoveredWord) return;
    const hideHover = () => setHoveredWord(null);
    window.addEventListener('scroll', hideHover, { passive: true });
    return () => window.removeEventListener('scroll', hideHover);
  }, [hoveredWord]);

  if (!story) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-[rgba(15,23,46,0.92)] rounded-3xl border border-[rgba(165,180,252,0.18)] p-8 text-center shadow-[0_18px_48px_rgba(0,0,0,0.5)]">
          <div className="w-12 h-12 mx-auto rounded-xl bg-[#162140] text-[#8CA8FF] border border-[rgba(165,180,252,0.22)] flex items-center justify-center mb-4">
            <FolderOpen className="w-6 h-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#FFFFFF]">
            Stories coming soon
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#94A3B8] max-w-md mx-auto">
            This story could not be found in the library. Return home to browse available categories.
          </p>
          <button
            type="button"
            onClick={onBackToStories}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-cta text-[#FFFFFF] text-xs font-semibold cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </button>
        </div>
      </div>
    );
  }

  const isStoryCompleted = completedStoryIds.includes(story.id);
  const isFavorited = isStoryFavorited(story.id);
  const levelInfo = LEVEL_META[story.level] || LEVEL_META.Beginner;

  const playSentence = (index: number, autoContinue: boolean) => {
    clearPendingTimer();

    if (sentences.length === 0) return;

    if (index >= sentences.length) {
      setIsVoiceActive(false);
      isPlayingRef.current = false;
      setIsPlaying(false);
      markStoryComplete(story.id);
      soundEffects.playCompletionChime();
      return;
    }

    setActiveSentenceIndex(index);
    setIsVoiceActive(true);
    const target = sentences[index];

    speechNarrator.speakText(target.englishText, {
      onEnd: () => {
        setIsVoiceActive(false);
        if (autoContinue && isPlayingRef.current) {
          advanceTimerRef.current = window.setTimeout(() => {
            if (isPlayingRef.current) {
              playSentence(index + 1, true);
            }
          }, 600);
        }
      },
    });
  };

  const handleTogglePlay = () => {
    soundEffects.playClick();
    if (isPlaying) {
      clearPendingTimer();
      isPlayingRef.current = false;
      setIsPlaying(false);
      setIsVoiceActive(false);
      speechNarrator.stop();
    } else {
      isPlayingRef.current = true;
      setIsPlaying(true);
      playSentence(activeSentenceIndex, true);
    }
  };

  const handlePrevSentence = () => {
    soundEffects.playClick();
    const prevIdx = Math.max(0, activeSentenceIndex - 1);
    playSentence(prevIdx, isPlayingRef.current);
  };

  const handleNextSentence = () => {
    soundEffects.playClick();
    const nextIdx = Math.min(sentences.length - 1, activeSentenceIndex + 1);
    playSentence(nextIdx, isPlayingRef.current);
  };

  const handleWordClick = (vocab?: VocabularyWord) => {
    if (vocab) {
      soundEffects.playWordTap();
      setHoveredWord(null);
      setInspectingWord(vocab);
      speechNarrator.speakWord(vocab.word);
    }
  };

  const handleWordHover = (vocab: VocabularyWord, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const halfWidth = 115;
    const clampedLeft = Math.min(
      Math.max(rect.left + rect.width / 2, halfWidth + 12),
      window.innerWidth - halfWidth - 12
    );
    const placeBelow = rect.top < 96;
    setHoveredWord({
      vocab,
      top: placeBelow ? rect.bottom + 8 : rect.top - 8,
      left: clampedLeft,
      placeBelow,
    });
  };

  const toggleSpeed = () => {
    soundEffects.playClick();
    setSpeechRate((prev) => (prev <= 0.85 ? 1.0 : 0.8));
  };

  const handleInlineQuizSelect = (qIdx: number, optIdx: number) => {
    if (inlineQuizAnswers[qIdx] !== undefined || !story.quiz[qIdx]) return;
    const isCorrect = optIdx === story.quiz[qIdx].correctIndex;
    if (isCorrect) {
      soundEffects.playCompletionChime();
    } else {
      soundEffects.playClick();
    }
    const nextAnswers = { ...inlineQuizAnswers, [qIdx]: optIdx };
    setInlineQuizAnswers(nextAnswers);

    if (Object.keys(nextAnswers).length === story.quiz.length) {
      const correctTotal = story.quiz.reduce(
        (sum, q, idx) => sum + (nextAnswers[idx] === q.correctIndex ? 1 : 0),
        0
      );
      recordQuizScore(story.id, correctTotal, story.quiz.length);
      markStoryComplete(story.id);
    }
  };

  const handleSpeakMoral = () => {
    if (!story.moral) return;
    soundEffects.playClick();
    clearPendingTimer();
    isPlayingRef.current = false;
    setIsPlaying(false);
    setIsVoiceActive(true);
    speechNarrator.speakText(story.moral.messageEn, {
      onEnd: () => setIsVoiceActive(false),
    });
  };

  const handleShareStory = async () => {
    soundEffects.playClick();
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${story.title} – StoryGlow`,
          text: `${story.title} (${story.titleSi}) - Read in English with Sinhala meanings on StoryGlow`,
          url: shareUrl,
        });
        return;
      }
    } catch {
      // Cancelled native share or blocked in iframe; fall back to clipboard
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const enFontClasses = [
    'text-[17px] sm:text-[18px]',
    'text-[18.5px] sm:text-[20px]',
    'text-[20.5px] sm:text-[23px]',
    'text-[23px] sm:text-[26px]',
  ];
  const activeEnFont = enFontClasses[readerFontSize] || enFontClasses[1];

  const themePalette: Record<
    ReaderTheme,
    {
      sheet: string;
      borderSubtle: string;
      title: string;
      subtitle: string;
      meta: string;
      accent: string;
      sentenceIdle: string;
      sentenceActive: string;
      enText: string;
      siText: string;
      vocabWord: string;
      vocabBox: string;
      vocabTitle: string;
      vocabSi: string;
      comfortBar: string;
      comfortBtnIdle: string;
      speakBtn: string;
      moralCard: string;
      moralBadge: string;
      moralAdviceBox: string;
      moralAdviceText: string;
    }
  > = {
    night: {
      sheet: 'bg-[rgba(15,23,46,0.94)] border-[rgba(165,180,252,0.18)]',
      borderSubtle: 'border-[rgba(165,180,252,0.14)]',
      title: 'text-[#F3F6FC]',
      subtitle: 'text-[#CBD5E5]',
      meta: 'text-[#9FB0CA]',
      accent: 'text-[#93AEFF]',
      sentenceIdle: 'hover:bg-[rgba(99,102,241,0.09)]',
      sentenceActive: 'bg-[rgba(99,102,241,0.22)] text-[#F8FAFC] px-1.5 py-0.5',
      enText: 'text-[#E7EDF7]',
      siText: 'text-[#CBD5E5]',
      vocabWord: 'text-[#A9C2FF] decoration-[rgba(140,168,255,0.52)] hover:text-[#F8FAFC] hover:decoration-[#93AEFF]',
      vocabBox:
        'bg-[#121B36] border-[rgba(165,180,252,0.14)] hover:border-[rgba(108,123,255,0.55)]',
      vocabTitle: 'text-[#F1F5FB]',
      vocabSi: 'text-[#A3BDFF]',
      comfortBar: 'bg-[#0B1124] border-[rgba(165,180,252,0.15)]',
      comfortBtnIdle: 'text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-[#182345]',
      speakBtn:
        'bg-[#1A264B] hover:bg-[#243566] text-[#A9C2FF] border border-[rgba(129,140,248,0.24)]',
      moralCard:
        'bg-[rgba(24,35,70,0.92)] border-[rgba(251,191,36,0.3)] shadow-[0_12px_32px_-12px_rgba(251,191,36,0.14)]',
      moralBadge:
        'bg-[rgba(251,191,36,0.14)] text-[#FCD34D] border border-[rgba(251,191,36,0.28)]',
      moralAdviceBox: 'bg-[rgba(15,23,46,0.75)] border-[rgba(165,180,252,0.15)]',
      moralAdviceText: 'text-[#E4EBF5]',
    },
    light: {
      sheet: 'bg-[#FAF8F3] border-[#D8D3C8]',
      borderSubtle: 'border-[#E2DDD2]',
      title: 'text-[#1B2432]',
      subtitle: 'text-[#3E4C5E]',
      meta: 'text-[#5A687A]',
      accent: 'text-[#4338CA]',
      sentenceIdle: 'hover:bg-[#E7ECFA]',
      sentenceActive: 'bg-[#E3E9FA] text-[#181D38] px-1.5 py-0.5',
      enText: 'text-[#232D3F]',
      siText: 'text-[#3E4C5E]',
      vocabWord: 'text-[#3730A3] decoration-[rgba(79,70,229,0.45)] hover:text-[#1E1B4B] hover:decoration-[#4338CA]',
      vocabBox: 'bg-[#FFFFFF] border-[#DDD8CD] hover:border-[#4F46E5]',
      vocabTitle: 'text-[#1B2432]',
      vocabSi: 'text-[#4338CA]',
      comfortBar: 'bg-[#ECE8DF] border-[#D8D3C8]',
      comfortBtnIdle: 'text-[#3E4C5E] hover:text-[#1B2432] hover:bg-[#DED8CC]',
      speakBtn: 'bg-[#E5E9FA] hover:bg-[#D4DCFA] text-[#3730A3] border border-[#B4C0F5]',
      moralCard:
        'bg-[#FEF9E7] border-[#E9D18B] shadow-[0_10px_28px_-10px_rgba(217,119,6,0.12)]',
      moralBadge: 'bg-[#FDEFC7] text-[#8A3E0F] border border-[#EED38A]',
      moralAdviceBox: 'bg-[#FFFFFF] border-[#F0DC9B]',
      moralAdviceText: 'text-[#273244]',
    },
    sepia: {
      sheet: 'bg-[#F6EEDC] border-[#D8C7A8]',
      borderSubtle: 'border-[#DCCBB0]',
      title: 'text-[#2F2115]',
      subtitle: 'text-[#523D2B]',
      meta: 'text-[#735943]',
      accent: 'text-[#8B4513]',
      sentenceIdle: 'hover:bg-[#EDE0C6]',
      sentenceActive: 'bg-[#E6D4B2] text-[#281B10] px-1.5 py-0.5',
      enText: 'text-[#312216]',
      siText: 'text-[#523D2B]',
      vocabWord: 'text-[#7C2D12] decoration-[rgba(180,83,9,0.45)] hover:text-[#451A03] hover:decoration-[#9A3412]',
      vocabBox: 'bg-[#FBF5E8] border-[#D8C7A8] hover:border-[#9A5B25]',
      vocabTitle: 'text-[#2F2115]',
      vocabSi: 'text-[#8B4513]',
      comfortBar: 'bg-[#EADDC4] border-[#D8C7A8]',
      comfortBtnIdle: 'text-[#523D2B] hover:text-[#2F2115] hover:bg-[#DFCFAF]',
      speakBtn: 'bg-[#EEDFC2] hover:bg-[#E4CFA8] text-[#7C2D12] border border-[#C8AD82]',
      moralCard:
        'bg-[#EFE1C6] border-[#C49A6C] shadow-[0_10px_28px_-10px_rgba(139,69,19,0.14)]',
      moralBadge: 'bg-[#E5CFA3] text-[#78350F] border border-[#C8AD82]',
      moralAdviceBox: 'bg-[#FBF5E8] border-[#D8C7A8]',
      moralAdviceText: 'text-[#312216]',
    },
  };

  const t = themePalette[readerTheme];

  return (
    <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-8 flex flex-col items-center">
      {/* Top Reader Controls Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-2.5 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              clearPendingTimer();
              isPlayingRef.current = false;
              speechNarrator.stop();
              onBackToStories();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[rgba(17,25,51,0.92)] hover:bg-[#172245] text-[#E2E8F0] border border-[rgba(165,180,252,0.22)] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#8CA8FF]" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEffects.playClick();
              toggleFavoriteStory(story.id);
            }}
            aria-label={isFavorited ? 'Remove story from favorites' : 'Favorite this story'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
              isFavorited
                ? 'bg-[rgba(159,18,57,0.75)] border-[rgba(251,113,133,0.65)] text-[#FFE4E6]'
                : 'bg-[rgba(17,25,51,0.92)] hover:bg-[#172245] text-[#CBD5E1] hover:text-[#FFFFFF] border-[rgba(165,180,252,0.22)]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-[#FB7185] text-[#FB7185]' : 'text-[#FB7185]'}`} />
            <span>{isFavorited ? 'Favorited' : 'Favorite'}</span>
          </button>

          <button
            type="button"
            onClick={handleShareStory}
            aria-label="Share story link"
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
              linkCopied
                ? 'bg-[rgba(16,185,129,0.16)] border-[rgba(52,211,153,0.45)] text-[#6EE7B7]'
                : 'bg-[rgba(17,25,51,0.92)] hover:bg-[#172245] text-[#CBD5E1] hover:text-[#FFFFFF] border-[rgba(165,180,252,0.22)]'
            }`}
          >
            {linkCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#6EE7B7]" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#8CA8FF]" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {sentences.length > 0 && (
            <button
              type="button"
              onClick={() => {
                soundEffects.playClick();
                setSpeakingSentence(sentences[activeSentenceIndex] || sentences[0]);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[rgba(17,25,51,0.92)] hover:bg-[#172245] text-[#E2E8F0] border border-[rgba(165,180,252,0.22)] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              title="Practice speaking the highlighted sentence"
            >
              <Mic className="w-3.5 h-3.5 text-[#8CA8FF]" />
              <span>Speak Practice</span>
            </button>
          )}

          {visibleVocabulary.length > 0 && (
            <button
              type="button"
              onClick={() => {
                soundEffects.playClick();
                setIsVocabModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[rgba(17,25,51,0.92)] hover:bg-[#172245] text-[#E2E8F0] border border-[rgba(165,180,252,0.22)] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
            >
              <BookMarked className="w-3.5 h-3.5 text-[#8CA8FF]" />
              <span>Words ({visibleVocabulary.length})</span>
            </button>
          )}

          {story.quiz.length > 0 && (
            <button
              type="button"
              onClick={() => {
                soundEffects.playClick();
                setIsQuizModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-cta text-[#FFFFFF] text-xs font-bold transition-all cursor-pointer whitespace-nowrap min-h-[40px]"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Quiz</span>
            </button>
          )}
        </div>
      </div>

      {/* Reading Comfort & Theme Strip */}
      <div
        className={`w-full mb-4 px-3.5 sm:px-4 py-2.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${t.comfortBar}`}
      >
        <div className="flex items-center gap-2 text-xs">
          <span className={`font-semibold ${t.meta}`}>Text Size:</span>
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              disabled={readerFontSize <= 0}
              onClick={() => {
                soundEffects.playClick();
                setReaderFontSize(readerFontSize - 1);
              }}
              className={`px-3 py-1.5 rounded-lg font-bold border border-transparent disabled:opacity-40 cursor-pointer min-h-[36px] ${t.comfortBtnIdle}`}
              title="Smaller text"
            >
              A-
            </button>
            <button
              type="button"
              disabled={readerFontSize >= 3}
              onClick={() => {
                soundEffects.playClick();
                setReaderFontSize(readerFontSize + 1);
              }}
              className={`px-3 py-1.5 rounded-lg font-bold border border-transparent disabled:opacity-40 cursor-pointer min-h-[36px] ${t.comfortBtnIdle}`}
              title="Larger text"
            >
              A+
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 text-xs">
          <span className={`font-semibold mr-1 ${t.meta}`}>Theme:</span>
          <button
            type="button"
            onClick={() => {
              soundEffects.playClick();
              setReaderTheme('night');
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors min-h-[36px] ${
              readerTheme === 'night' ? 'bg-indigo-tab text-[#FFFFFF]' : t.comfortBtnIdle
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Night</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEffects.playClick();
              setReaderTheme('light');
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors min-h-[36px] ${
              readerTheme === 'light' ? 'bg-indigo-tab text-[#FFFFFF]' : t.comfortBtnIdle
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Light</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEffects.playClick();
              setReaderTheme('sepia');
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors min-h-[36px] ${
              readerTheme === 'sepia' ? 'bg-indigo-tab text-[#FFFFFF]' : t.comfortBtnIdle
            }`}
          >
            <BookText className="w-3.5 h-3.5" />
            <span>Sepia</span>
          </button>
        </div>
      </div>

      {/* 2-Column Wide Desktop Reader Studio */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Main Reader Storybook Sheet */}
        <article
          className={`lg:col-span-8 min-w-0 w-full backdrop-blur-md rounded-3xl p-4 sm:p-8 lg:p-10 border shadow-[0_24px_70px_-12px_rgba(0,0,0,0.45)] flex flex-col justify-between transition-colors ${t.sheet}`}
        >
        {/* Story Title & Metadata Banner */}
        <header
          className={`pb-5 mb-6 border-b flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 ${t.borderSubtle}`}
        >
          {story.coverImage && (
            <div className="w-full sm:w-36 aspect-[16/9] sm:aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-[rgba(165,180,252,0.22)] bg-[#090F22] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)]">
              <img
                src={story.coverImage}
                alt={`${story.title} - ${story.titleSi}`}
                width={288}
                height={216}
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className={`flex flex-wrap items-center gap-2 text-xs font-medium mb-2.5 ${t.meta}`}>
              {categoryInfo && (
                <>
                  <span className={`font-semibold ${t.accent}`}>{categoryInfo.titleEn}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}

              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg font-semibold ${levelInfo.badgeClass}`}>
                <span>{levelInfo.labelEn}</span>
              </span>

              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                <span>{story.readingMinutes} min read</span>
              </span>

              {story.hasAudio && (
                <span className="inline-flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Audio</span>
                </span>
              )}

              {isStoryCompleted && (
                <span className="inline-flex items-center gap-1 font-bold text-[#10B981]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Finished ✔</span>
                </span>
              )}
            </div>

            <h1 className={`text-xl sm:text-3xl font-serif font-semibold leading-[1.28] tracking-[-0.01em] ${t.title}`}>
              {story.title}
            </h1>
            <p
              lang="si"
              className={`text-[14.5px] sm:text-base font-sinhala font-medium mt-1.5 leading-[1.7] ${t.subtitle}`}
            >
              {story.titleSi}
            </p>
            <p lang="si" className={`text-[13px] sm:text-[13.5px] font-sinhala font-normal mt-2 leading-[1.75] ${t.meta}`}>
              {story.summarySi}
            </p>
          </div>
        </header>

        {/* Continuous Flowing English Story Paragraphs (Hover/Tap underlined words for Sinhala meanings) */}
        <div className="space-y-6 max-w-[68ch]">
          {groupedParagraphs.map((paraSentences, pIdx) => (
            <p
              key={pIdx}
              className={`story-prose ${activeEnFont} ${t.enText}`}
            >
              {paraSentences.map(({ sentence, globalIndex }, sLocalIdx) => {
                const isActive = (isPlaying || isVoiceActive) && activeSentenceIndex === globalIndex;

                return (
                  <React.Fragment key={sentence.id}>
                    <span
                      onClick={() => {
                        soundEffects.playClick();
                        playSentence(globalIndex, isPlayingRef.current);
                      }}
                      className={`rounded transition-colors cursor-pointer ${
                        isActive ? t.sentenceActive : t.sentenceIdle
                      }`}
                    >
                      {sentence.words.map((w, wIdx) => {
                        const hasVocab = !!w.vocab;
                        const spacer = wIdx < sentence.words.length - 1 ? ' ' : '';

                        if (!hasVocab) {
                          return (
                            <React.Fragment key={wIdx}>
                              {w.displayWord}
                              {spacer}
                            </React.Fragment>
                          );
                        }

                        return (
                          <React.Fragment key={wIdx}>
                            <span
                              onMouseEnter={(e) => handleWordHover(w.vocab!, e.currentTarget)}
                              onMouseLeave={() => setHoveredWord(null)}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleWordClick(w.vocab);
                              }}
                              className={`font-normal underline decoration-[1.5px] underline-offset-[5px] cursor-pointer transition-colors ${t.vocabWord}`}
                            >
                              {w.displayWord}
                            </span>
                            {spacer}
                          </React.Fragment>
                        );
                      })}
                    </span>
                    {sLocalIdx < paraSentences.length - 1 ? ' ' : ''}
                  </React.Fragment>
                );
              })}
            </p>
          ))}
        </div>

        {/* Optional Story Ending Moral Card */}
        {story.moral && (
          <section
            aria-label="Story moral"
            className={`mt-8 p-5 sm:p-6 rounded-2xl border transition-colors ${t.moralCard}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${t.moralBadge}`}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Story Moral</span>
              </div>

              <button
                type="button"
                onClick={handleSpeakMoral}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${t.speakBtn}`}
                title="Listen to the story moral in English"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen</span>
              </button>
            </div>

            <p className={`story-prose font-medium ${activeEnFont} ${t.enText}`}>
              &ldquo;{story.moral.messageEn}&rdquo;
            </p>
          </section>
        )}



        {/* Inline Story Comprehension Quiz Section (ප්‍රශ්නාවලිය) */}
        {story.quiz.length > 0 && (() => {
          const answeredCount = Object.keys(inlineQuizAnswers).length;
          const correctCount = story.quiz.reduce(
            (sum, q, idx) => sum + (inlineQuizAnswers[idx] === q.correctIndex ? 1 : 0),
            0
          );
          const allAnswered = answeredCount === story.quiz.length;
          const optionBtnIdle =
            readerTheme === 'night'
              ? 'bg-[#0F172E] hover:bg-[#19264D] border-[rgba(165,180,252,0.18)] text-[#E2E8F0]'
              : readerTheme === 'light'
              ? 'bg-[#F8FAFC] hover:bg-[#EEF2FF] border-[#CBD5E1] text-[#0F172A]'
              : 'bg-[#FAF3E3] hover:bg-[#EFE1C6] border-[#D6C3A0] text-[#2C1E12]';

          return (
            <section
              aria-label="Story Comprehension Questions"
              className={`mt-8 pt-6 border-t ${t.borderSubtle}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className={`text-base sm:text-lg font-serif font-semibold flex items-center gap-2 ${t.title}`}>
                    <Award className={`w-4 h-4 ${t.accent}`} />
                    <span>Comprehension Quiz ({story.quiz.length})</span>
                  </h2>
                  <p className={`text-xs mt-0.5 ${t.meta}`}>
                    Choose the best answer for each question
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold tabular-nums px-3 py-1 rounded-full ${t.speakBtn}`}>
                    {correctCount} / {story.quiz.length} Correct
                  </span>
                  {answeredCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEffects.playClick();
                        setInlineQuizAnswers({});
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${t.speakBtn}`}
                      title="Reset quiz answers"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {story.quiz.map((q, qIdx) => {
                  const chosenIdx = inlineQuizAnswers[qIdx];
                  const isAnswered = chosenIdx !== undefined;
                  const isCorrect = isAnswered && chosenIdx === q.correctIndex;

                  return (
                    <div
                      key={qIdx}
                      className={`p-4 sm:p-5 rounded-2xl border transition-colors ${t.vocabBox}`}
                    >
                      <p className={`font-serif font-medium text-[15px] sm:text-[17px] leading-relaxed mb-3 ${t.title}`}>
                        <span className={`font-mono text-xs mr-2 ${t.accent}`}>
                          0{qIdx + 1}.
                        </span>
                        {q.question}
                      </p>

                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosenIdx === optIdx;
                          const isRightOpt = optIdx === q.correctIndex;

                          let optStyle = optionBtnIdle;
                          if (isAnswered) {
                            if (isRightOpt) {
                              optStyle =
                                readerTheme === 'night'
                                  ? 'bg-[rgba(2,44,34,0.85)] border-[#34D399] text-[#D1FAE5] font-semibold'
                                  : 'bg-[#ECFDF5] border-[#10B981] text-[#065F46] font-semibold';
                            } else if (isSelected && !isRightOpt) {
                              optStyle =
                                readerTheme === 'night'
                                  ? 'bg-[rgba(76,5,25,0.85)] border-[#FB7185] text-[#FFE4E6]'
                                  : 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]';
                            } else {
                              optStyle = `${optionBtnIdle} opacity-60`;
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={isAnswered}
                              onClick={() => handleInlineQuizSelect(qIdx, optIdx)}
                              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default min-h-[42px] ${optStyle}`}
                            >
                              <span>
                                <strong className="font-mono mr-2">
                                  {String.fromCharCode(65 + optIdx)}.
                                </strong>
                                {opt}
                              </span>
                              {isAnswered && isRightOpt && (
                                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                              )}
                              {isAnswered && isSelected && !isRightOpt && (
                                <AlertCircle className="w-4 h-4 text-[#FB7185] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div
                          className={`mt-3 p-3 rounded-xl border text-xs leading-relaxed ${
                            isCorrect
                              ? readerTheme === 'night'
                                ? 'bg-[rgba(2,44,34,0.65)] border-[rgba(52,211,153,0.4)] text-[#D1FAE5]'
                                : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                              : readerTheme === 'night'
                              ? 'bg-[rgba(76,5,25,0.65)] border-[rgba(251,113,133,0.4)] text-[#FFE4E6]'
                              : 'bg-[#FFF1F2] border-[#FECDD3] text-[#9F1239]'
                          }`}
                        >
                          <p className="font-bold mb-0.5">
                            {isCorrect ? '✔ Correct!' : '✖ Incorrect'}
                          </p>
                          <p lang="si" className="font-sinhala">
                            {q.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {allAnswered && (
                <div
                  className={`mt-4 p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                    readerTheme === 'night'
                      ? 'bg-[rgba(2,44,34,0.65)] border-[rgba(52,211,153,0.45)] text-[#D1FAE5]'
                      : 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
                  }`}
                >
                  <p className="text-xs sm:text-sm font-bold">
                    Great job! You answered {correctCount} of {story.quiz.length} correctly (
                    {Math.round((correctCount / story.quiz.length) * 100)}%).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.playClick();
                      setInlineQuizAnswers({});
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-indigo-cta text-[#FFFFFF] text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Try Again</span>
                  </button>
                </div>
              )}
            </section>
          );
        })()}

        {/* Bottom Completion & Navigation Row */}
        <div
          className={`mt-8 pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${t.borderSubtle}`}
        >
          <button
            type="button"
            onClick={() => {
              soundEffects.playCompletionChime();
              markStoryComplete(story.id);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer min-h-[42px] ${
              isStoryCompleted
                ? 'bg-[rgba(16,185,129,0.2)] border border-[rgba(52,211,153,0.45)] text-[#10B981]'
                : 'bg-[#182242] hover:bg-[#1F2D57] border border-[rgba(165,180,252,0.22)] text-[#E2E8F0]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isStoryCompleted ? 'Finished ✔' : 'Mark as Finished ✔'}
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {story.quiz.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick();
                  setIsQuizModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-indigo-cta text-[#FFFFFF] font-bold text-xs transition-all cursor-pointer whitespace-nowrap min-h-[42px]"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Take Quiz</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToStories}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#182242] hover:bg-[#1E2B52] text-[#E2E8F0] border border-[rgba(165,180,252,0.22)] font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
            >
              <span>Home</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        </article>

        {/* Right Companion Sidebar: Reading Progress, Quick Tools & Key Vocabulary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5 min-w-0">
          {/* Quick Reading Session Summary */}
          <div
            className={`rounded-3xl p-5 border shadow-[0_18px_45px_-14px_rgba(0,0,0,0.45)] transition-colors ${t.sheet}`}
          >
            <div className={`flex items-center justify-between gap-2 pb-3.5 border-b mb-4 ${t.borderSubtle}`}>
              <div>
                <p className={`text-xs font-semibold ${t.accent}`}>Reader Companion</p>
                <p className={`text-sm font-serif font-semibold mt-0.5 ${t.title}`}>
                  Audio &amp; Study Tools
                </p>
              </div>
              {sentences.length > 0 && (
                <span className={`text-xs font-mono font-semibold tabular-nums ${t.meta}`}>
                  Sentence {activeSentenceIndex + 1}/{sentences.length}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {story.hasAudio && sentences.length > 0 && (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-cta text-[#FFFFFF] text-xs font-bold cursor-pointer min-h-[40px]"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-[#FFFFFF]" />}
                  <span>{isPlaying ? 'Pause Story Audio' : 'Listen to Full Story'}</span>
                </button>
              )}

              {sentences.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    soundEffects.playClick();
                    setSpeakingSentence(sentences[activeSentenceIndex] || sentences[0]);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer min-h-[40px] ${t.speakBtn}`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>Speak Practice</span>
                </button>
              )}

              {story.quiz.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    soundEffects.playClick();
                    setIsQuizModalOpen(true);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer min-h-[40px] ${t.speakBtn}`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Quiz Mode</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive Story Key Vocabulary Panel */}
          {visibleVocabulary.length > 0 && (
            <div
              className={`rounded-3xl p-5 border shadow-[0_18px_45px_-14px_rgba(0,0,0,0.45)] transition-colors ${t.sheet}`}
            >
              <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b ${t.borderSubtle}`}>
                <h2 className={`text-sm font-serif font-semibold ${t.title}`}>
                  Key Vocabulary ({visibleVocabulary.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    soundEffects.playClick();
                    setIsVocabModalOpen(true);
                  }}
                  className={`text-xs font-semibold cursor-pointer hover:underline ${t.accent}`}
                >
                  View All
                </button>
              </div>

              <div className="space-y-2.5 lg:max-h-[calc(100vh-22rem)] lg:overflow-y-auto pr-1">
                {visibleVocabulary.map((vocab) => {
                  const saved = isWordSaved(vocab.word);
                  return (
                    <div
                      key={vocab.word}
                      onClick={() => handleWordClick(vocab)}
                      className={`p-3 rounded-xl border text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${t.vocabBox}`}
                    >
                      <div className="min-w-0">
                        <p className={`text-sm font-semibold truncate ${t.vocabTitle}`}>{vocab.word}</p>
                        <p lang="si" className={`text-[13px] font-sinhala font-medium truncate mt-0.5 ${t.vocabSi}`}>
                          {vocab.sinhalaMeaning}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            soundEffects.playClick();
                            toggleSaveWord(vocab, story.id);
                          }}
                          className="p-2 rounded-lg hover:bg-[rgba(251,191,36,0.18)] transition-colors cursor-pointer"
                          title={saved ? 'Remove from My Words' : 'Save to My Words'}
                        >
                          <Star
                            className={`w-4 h-4 ${
                              saved ? 'fill-[#FBBF24] text-[#FBBF24]' : t.meta
                            }`}
                          />
                        </button>
                        <Volume2 className={`w-4 h-4 ${t.accent}`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Bottom Audio Narration Bar */}
      {story.hasAudio && sentences.length > 0 && (
        <div className="sticky bottom-3 w-full max-w-xl mt-5 px-3.5 sm:px-4 py-2.5 rounded-2xl bg-[rgba(15,23,46,0.96)] backdrop-blur-md border border-[rgba(165,180,252,0.22)] shadow-[0_16px_45px_rgba(0,0,0,0.7)] text-[#F1F5F9] flex items-center justify-between gap-2 sm:gap-3">
          <div className="text-xs tabular-nums">
            <span className="font-bold text-[#9CB8FF]">{activeSentenceIndex + 1}</span>
            <span className="text-[#94A3B8]"> / {sentences.length}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handlePrevSentence}
              disabled={activeSentenceIndex === 0}
              className="p-2.5 rounded-lg bg-[#182242] hover:bg-[#1F2C54] disabled:opacity-30 text-[#E2E8F0] transition-colors cursor-pointer"
              title="Previous Sentence"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-indigo-cta text-[#FFFFFF] font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap min-h-[40px]"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-[#FFFFFF]" />}
              <span>{isPlaying ? 'Pause' : 'Listen'}</span>

              {isVoiceActive && (
                <span className="flex items-end gap-0.5 h-3 ml-1">
                  <span className="w-0.5 bg-[#FFFFFF] rounded-full animate-wave-1" />
                  <span className="w-0.5 bg-[#FFFFFF] rounded-full animate-wave-2" />
                  <span className="w-0.5 bg-[#FFFFFF] rounded-full animate-wave-3" />
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleNextSentence}
              disabled={activeSentenceIndex === sentences.length - 1}
              className="p-2.5 rounded-lg bg-[#182242] hover:bg-[#1F2C54] disabled:opacity-30 text-[#E2E8F0] transition-colors cursor-pointer"
              title="Next Sentence"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleSpeed}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-lg bg-[#182242] hover:bg-[#1F2C54] text-[#E2E8F0] border border-[rgba(165,180,252,0.16)] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[38px]"
            title="Speech speed"
          >
            <Gauge className="w-3.5 h-3.5 text-[#8CA8FF]" />
            <span>{speechRate <= 0.85 ? 'Slow' : 'Normal'}</span>
          </button>
        </div>
      )}

      {/* Hover Tooltip Showing Sinhala Meaning When Mouse Moves Over Underlined Words */}
      {hoveredWord && (
        <div
          role="tooltip"
          style={{
            top: `${hoveredWord.top}px`,
            left: `${hoveredWord.left}px`,
            transform: hoveredWord.placeBelow ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
          }}
          className="fixed z-50 pointer-events-none max-w-[250px] px-3.5 py-2 rounded-xl bg-[#0F172E] border border-[rgba(129,140,248,0.65)] shadow-[0_12px_30px_rgba(0,0,0,0.68)] text-center"
        >
          <p className="text-xs font-medium text-[#A9C2FF] leading-tight">
            {hoveredWord.vocab.word}
          </p>
          <p lang="si" className="text-[14.5px] font-semibold font-sinhala text-[#F3F6FC] mt-1 leading-[1.65]">
            {hoveredWord.vocab.sinhalaMeaning}
          </p>
        </div>
      )}

      {/* Floating Word Meaning Popup with "Save to My Words" Button */}
      {inspectingWord && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md p-4 rounded-2xl bg-[#101830] text-[#E7EDF7] shadow-2xl border border-[rgba(129,140,248,0.38)] flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-serif font-semibold text-[#A9C2FF]">
                {inspectingWord.word}
              </h3>
              {inspectingWord.phonetic && (
                <span className="text-xs text-[#9FB0CA] font-mono">
                  {inspectingWord.phonetic}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => speechNarrator.speakWord(inspectingWord.word)}
                className="p-2 rounded-lg bg-[#1A264B] text-[#A9C2FF] hover:bg-[#233366] transition-colors cursor-pointer"
                title="Listen pronunciation"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setInspectingWord(null)}
                className="p-2 rounded-lg text-[#9FB0CA] hover:text-[#F8FAFC] hover:bg-[rgba(255,255,255,0.1)] transition-colors cursor-pointer"
                aria-label="Close word definition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#172347] border border-[rgba(129,140,248,0.26)]">
            <p lang="si" className="text-[15px] font-semibold text-[#F3F6FC] font-sinhala leading-[1.7]">
              {inspectingWord.sinhalaMeaning}
            </p>
          </div>

          {inspectingWord.example && (
            <p className="text-[13px] font-serif text-[#CBD5E5] leading-relaxed italic">
              &ldquo;{inspectingWord.example}&rdquo;
            </p>
          )}

          <button
            type="button"
            onClick={() => {
              soundEffects.playClick();
              toggleSaveWord(inspectingWord, story.id);
            }}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer min-h-[42px] ${
              isWordSaved(inspectingWord.word)
                ? 'bg-[rgba(251,191,36,0.18)] text-[#FCD34D] border border-[rgba(251,191,36,0.45)]'
                : 'bg-indigo-cta text-[#FFFFFF]'
            }`}
          >
            <Star
              className={`w-4 h-4 ${
                isWordSaved(inspectingWord.word) ? 'fill-[#FBBF24] text-[#FBBF24]' : ''
              }`}
            />
            <span>
              {isWordSaved(inspectingWord.word)
                ? 'Saved to My Words ✔'
                : 'Save to My Words'}
            </span>
          </button>
        </div>
      )}

      {/* Vocabulary, Quiz & Speaking Practice Modals (Lazy-loaded on demand) */}
      {isVocabModalOpen && (
        <Suspense fallback={null}>
          <VocabularyModal
            isOpen={isVocabModalOpen}
            onClose={() => setIsVocabModalOpen(false)}
            stories={STORIES}
            currentStoryId={story.id}
          />
        </Suspense>
      )}

      {isQuizModalOpen && (
        <Suspense fallback={null}>
          <QuizModal
            isOpen={isQuizModalOpen}
            onClose={() => setIsQuizModalOpen(false)}
            story={story}
          />
        </Suspense>
      )}

      {speakingSentence && (
        <Suspense fallback={null}>
          <SpeakingPracticeModal
            isOpen={!!speakingSentence}
            onClose={() => setSpeakingSentence(null)}
            sentenceText={speakingSentence.englishText}
            sinhalaTranslation={speakingSentence.sinhalaTranslation}
          />
        </Suspense>
      )}
    </div>
  );
};
