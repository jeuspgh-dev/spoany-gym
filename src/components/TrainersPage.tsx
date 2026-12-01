import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  Star,
  Search,
  SlidersHorizontal,
  Sparkles,
  MessageSquarePlus,
  Heart,
  MapPin,
  Clock,
  CheckCircle2,
  ThumbsUp,
  Trash2,
  Lock,
  Dumbbell,
  CalendarCheck,
  RotateCcw,
  Users,
  Award,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { CoachingStyle, Trainer, TrainerReview, TrainerSpecialty } from '../types';
import {
  TRAINERS,
  COACHING_STYLES,
  SPECIALTY_CATEGORIES,
  REVIEW_PRO_TAGS,
  INITIAL_TRAINER_REVIEWS,
} from '../data/trainers';
import { TrainerDetailModal } from './TrainerDetailModal';
import { AnonymousReviewModal } from './AnonymousReviewModal';

interface TrainersPageProps {
  onBackToHome: () => void;
  onBookTrainer: (trainer: Trainer) => void;
  onShowToast: (title: string, msg: string) => void;
}

type PageTab = 'matching' | 'reviews';
type TrainerSort = 'recommended' | 'rating' | 'reviews' | 'experience';
type ReviewSort = 'latest' | 'highest' | 'lowest' | 'helpful';

const STORAGE_REVIEWS_KEY = 'spoany_trainer_reviews';
const STORAGE_LIKED_REVIEWS_KEY = 'spoany_liked_review_ids';
const STORAGE_FAVORITE_TRAINERS_KEY = 'spoany_favorite_trainers';

const TrainerPortrait: React.FC<{
  trainer: Trainer;
  matchPercent: number | null;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent, id: string) => void;
}> = ({ trainer, matchPercent, isFavorite, onToggleFavorite }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative aspect-[4/5] bg-zinc-900 overflow-hidden">
      {!imgError ? (
        <img
          src={trainer.imageUrl}
          alt={`${trainer.name} 트레이너`}
          onError={() => setImgError(true)}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950 p-6 text-center">
          <Dumbbell className="w-12 h-12 text-[#E50914] mb-3" />
          <span className="text-base font-black text-white">{trainer.name}</span>
          <span className="text-xs text-zinc-400 mt-1">{trainer.roleTitle}</span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#16161A] via-[#16161A]/20 to-black/30 pointer-events-none" />

      {/* Top Left Badge */}
      <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
        {matchPercent !== null ? (
          <span className="px-2.5 py-1 rounded-lg bg-[#E50914] text-white text-xs font-black shadow-lg tabular-nums flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>매칭률 {matchPercent}%</span>
          </span>
        ) : trainer.isTopRated ? (
          <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-black text-[11px] font-black shadow-lg flex items-center gap-1">
            <Award className="w-3 h-3" />
            <span>BEST 코치</span>
          </span>
        ) : null}
      </div>

      {/* Top Right Favorite Toggle */}
      <button
        type="button"
        onClick={(e) => onToggleFavorite(e, trainer.id)}
        className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-all cursor-pointer ${
          isFavorite
            ? 'bg-[#E50914] border-[#E50914] text-white shadow-glow'
            : 'bg-black/50 border-white/15 text-zinc-200 hover:bg-black/75'
        }`}
        aria-label={isFavorite ? '찜 해제' : '관심 트레이너 찜하기'}
      >
        <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
      </button>

      {/* Bottom Metadata Overlay */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1 text-white font-bold drop-shadow">
          <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
          {trainer.branchName}
        </span>
        <span className="text-zinc-200 font-semibold tabular-nums bg-black/55 px-2 py-0.5 rounded-md border border-white/10">
          경력 {trainer.experienceYears}년
        </span>
      </div>
    </div>
  );
};

export const TrainersPage: React.FC<TrainersPageProps> = ({
  onBackToHome,
  onBookTrainer,
  onShowToast,
}) => {
  // Persistent reviews, helpful likes, favorite trainers
  const [reviews, setReviews] = useState<TrainerReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REVIEWS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.debug('Error reading trainer reviews from localStorage', e);
    }
    return INITIAL_TRAINER_REVIEWS;
  });

  const [likedReviewIds, setLikedReviewIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LIKED_REVIEWS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.debug('Error reading liked review ids', e);
    }
    return [];
  });

  const [favoriteTrainerIds, setFavoriteTrainerIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FAVORITE_TRAINERS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.debug('Error reading favorite trainers', e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(reviews));
    } catch (e) {
      console.debug('Error saving trainer reviews', e);
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LIKED_REVIEWS_KEY, JSON.stringify(likedReviewIds));
    } catch (e) {
      console.debug('Error saving liked review ids', e);
    }
  }, [likedReviewIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVORITE_TRAINERS_KEY, JSON.stringify(favoriteTrainerIds));
    } catch (e) {
      console.debug('Error saving favorite trainers', e);
    }
  }, [favoriteTrainerIds]);

  // Page & Modal State
  const [activeTab, setActiveTab] = useState<PageTab>('matching');
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewTargetTrainerId, setReviewTargetTrainerId] = useState<string | undefined>(undefined);

  // 3-Step Style Matching Wizard State
  const [showWizard, setShowWizard] = useState<boolean>(true);
  const [highlightWizard, setHighlightWizard] = useState<boolean>(false);
  const wizardSectionRef = useRef<HTMLDivElement>(null);
  const [wizardGoal, setWizardGoal] = useState<TrainerSpecialty | null>(null);
  const [wizardStyle, setWizardStyle] = useState<CoachingStyle | null>(null);
  const [wizardTime, setWizardTime] = useState<'새벽/오전' | '점심/오후' | '저녁/야간' | null>(null);

  // Trainer Filters & Sort
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStyle, setFilterStyle] = useState<CoachingStyle | 'all'>('all');
  const [filterSpecialty, setFilterSpecialty] = useState<TrainerSpecialty | 'all'>('all');
  const [filterBranch, setFilterBranch] = useState<string>('all');
  const [filterGender, setFilterGender] = useState<'all' | 'male' | 'female'>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [trainerSort, setTrainerSort] = useState<TrainerSort>('recommended');

  // Review Board Filters & Sort
  const [reviewFilterTrainerId, setReviewFilterTrainerId] = useState<string>('all');
  const [reviewFilterRating, setReviewFilterRating] = useState<'all' | '5' | '4' | '3below'>('all');
  const [reviewFilterTag, setReviewFilterTag] = useState<string>('all');
  const [reviewSort, setReviewSort] = useState<ReviewSort>('latest');

  // Scroll to top when page mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Derived per-trainer live ratings
  const trainerStatsMap = useMemo(() => {
    const map: Record<string, { avg: number; count: number; recommendRate: number }> = {};
    TRAINERS.forEach((trainer) => {
      const list = reviews.filter((r) => r.trainerId === trainer.id);
      const count = list.length;
      const avg =
        count > 0
          ? Number((list.reduce((sum, r) => sum + r.rating, 0) / count).toFixed(1))
          : 5.0;
      const recommendRate =
        count > 0
          ? Math.round((list.filter((r) => r.wouldRecommend).length / count) * 100)
          : 100;
      map[trainer.id] = { avg, count, recommendRate };
    });
    return map;
  }, [reviews]);

  // Overall stats
  const overallStats = useMemo(() => {
    const totalReviews = reviews.length;
    const avg =
      totalReviews > 0
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
        : '5.0';
    const recommendRate =
      totalReviews > 0
        ? Math.round((reviews.filter((r) => r.wouldRecommend).length / totalReviews) * 100)
        : 100;
    return { totalReviews, avg, recommendRate };
  }, [reviews]);

  const hasWizardSelection = !!(wizardGoal || wizardStyle || wizardTime);

  const computeMatchScore = (trainer: Trainer): number | null => {
    if (!hasWizardSelection) return null;
    let totalWeight = 0;
    let earnedWeight = 0;

    if (wizardGoal) {
      totalWeight += 40;
      if (trainer.specialties.includes(wizardGoal)) {
        earnedWeight += 40;
      } else {
        earnedWeight += 12;
      }
    }
    if (wizardStyle) {
      totalWeight += 40;
      if (trainer.coachingStyles.includes(wizardStyle)) {
        earnedWeight += 40;
      } else {
        earnedWeight += 10;
      }
    }
    if (wizardTime) {
      totalWeight += 20;
      if (trainer.availableTimes.includes(wizardTime)) {
        earnedWeight += 20;
      } else {
        earnedWeight += 5;
      }
    }

    const stats = trainerStatsMap[trainer.id];
    const ratingBonus = stats && stats.avg >= 4.8 ? 4 : 0;
    return Math.min(99, Math.round((earnedWeight / Math.max(1, totalWeight)) * 96) + ratingBonus);
  };

  // Filtered & Sorted Trainers
  const filteredTrainers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = TRAINERS.filter((t) => {
      if (onlyFavorites && !favoriteTrainerIds.includes(t.id)) return false;
      if (filterGender !== 'all' && t.gender !== filterGender) return false;
      if (filterBranch !== 'all' && t.branchName !== filterBranch) return false;
      if (filterStyle !== 'all' && !t.coachingStyles.includes(filterStyle)) return false;
      if (filterSpecialty !== 'all' && !t.specialties.includes(filterSpecialty)) return false;

      if (q) {
        const haystack = [
          t.name,
          t.roleTitle,
          t.branchName,
          t.motto,
          t.bio,
          ...t.coachingStyles,
          ...t.specialties,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      const statsA = trainerStatsMap[a.id] || { avg: 5, count: 0 };
      const statsB = trainerStatsMap[b.id] || { avg: 5, count: 0 };

      if (trainerSort === 'recommended') {
        if (hasWizardSelection) {
          const scoreA = computeMatchScore(a) || 0;
          const scoreB = computeMatchScore(b) || 0;
          if (scoreB !== scoreA) return scoreB - scoreA;
        }
        return statsB.avg - statsA.avg || statsB.count - statsA.count;
      }
      if (trainerSort === 'rating') {
        return statsB.avg - statsA.avg || statsB.count - statsA.count;
      }
      if (trainerSort === 'reviews') {
        return statsB.count - statsA.count || statsB.avg - statsA.avg;
      }
      return b.experienceYears - a.experienceYears;
    });
  }, [
    searchQuery,
    onlyFavorites,
    favoriteTrainerIds,
    filterGender,
    filterBranch,
    filterStyle,
    filterSpecialty,
    trainerSort,
    trainerStatsMap,
    hasWizardSelection,
    wizardGoal,
    wizardStyle,
    wizardTime,
  ]);

  // Filtered & Sorted Reviews for Board Tab
  const filteredReviews = useMemo(() => {
    const list = reviews.filter((r) => {
      if (reviewFilterTrainerId !== 'all' && r.trainerId !== reviewFilterTrainerId) return false;
      if (reviewFilterRating === '5' && r.rating !== 5) return false;
      if (reviewFilterRating === '4' && r.rating !== 4) return false;
      if (reviewFilterRating === '3below' && r.rating > 3) return false;
      if (reviewFilterTag !== 'all' && !r.tags.includes(reviewFilterTag)) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (reviewSort === 'highest') return b.rating - a.rating || b.timestamp - a.timestamp;
      if (reviewSort === 'lowest') return a.rating - b.rating || b.timestamp - a.timestamp;
      if (reviewSort === 'helpful') return b.helpfulCount - a.helpfulCount || b.timestamp - a.timestamp;
      return b.timestamp - a.timestamp;
    });
  }, [reviews, reviewFilterTrainerId, reviewFilterRating, reviewFilterTag, reviewSort]);

  // Handlers
  const handleToggleFavorite = (trainerId: string) => {
    setFavoriteTrainerIds((prev) => {
      const exists = prev.includes(trainerId);
      const next = exists ? prev.filter((id) => id !== trainerId) : [...prev, trainerId];
      const trainer = TRAINERS.find((t) => t.id === trainerId);
      if (trainer) {
        onShowToast(
          exists ? '관심 트레이너에서 해제했습니다' : '관심 트레이너로 찜했습니다',
          `${trainer.name} 코치 (${trainer.branchName})`
        );
      }
      return next;
    });
  };

  const handleOpenReviewComposer = (trainerId?: string) => {
    setReviewTargetTrainerId(trainerId || selectedTrainer?.id || TRAINERS[0]?.id);
    setIsReviewModalOpen(true);
  };

  const handleSubmitReview = (
    draft: Omit<TrainerReview, 'id' | 'helpfulCount' | 'createdAt' | 'timestamp'>
  ) => {
    const newReview: TrainerReview = {
      ...draft,
      id: `rev-${Date.now()}`,
      helpfulCount: 0,
      createdAt: '방금 전',
      timestamp: Date.now(),
    };
    setReviews((prev) => [newReview, ...prev]);
    const trainer = TRAINERS.find((t) => t.id === draft.trainerId);
    onShowToast(
      '익명 리뷰 및 평점이 등록되었습니다!',
      `${trainer?.name || '선택한'} 코치님에게 ${draft.rating}.0점 익명 후기가 즉시 반영되었습니다.`
    );
  };

  const handleToggleHelpful = (reviewId: string) => {
    const alreadyLiked = likedReviewIds.includes(reviewId);
    setLikedReviewIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== reviewId) : [...prev, reviewId]
    );
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId
          ? { ...r, helpfulCount: Math.max(0, r.helpfulCount + (alreadyLiked ? -1 : 1)) }
          : r
      )
    );
  };

  const handleDeleteReview = (reviewId: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    setLikedReviewIds((prev) => prev.filter((id) => id !== reviewId));
    onShowToast('작성한 익명 리뷰가 삭제되었습니다.', '평점과 통계가 즉시 재계산되었습니다.');
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setFilterStyle('all');
    setFilterSpecialty('all');
    setFilterBranch('all');
    setFilterGender('all');
    setOnlyFavorites(false);
    setWizardGoal(null);
    setWizardStyle(null);
    setWizardTime(null);
    setTrainerSort('recommended');
  };

  const uniqueBranches = useMemo(
    () => Array.from(new Set(TRAINERS.map((t) => t.branchName))),
    []
  );

  return (
    <section className="min-h-screen pt-36 sm:pt-44 pb-28 bg-[#121214] relative overflow-hidden">
      {/* Subtle Ambient Background */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-[#E50914]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-60 right-10 w-80 h-80 bg-amber-500/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-bold text-zinc-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#E50914]" />
            <span>메인 랜딩페이지로 돌아가기</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full">
            <Lock className="w-3.5 h-3.5" />
            <span>실명 비공개 · 100% 익명 리뷰 시스템 가동 중</span>
          </div>
        </div>

        {/* Page Hero Header */}
        <div className="glass-card-premium rounded-3xl p-6 sm:p-10 border border-white/15 relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914]/15 border border-[#E50914]/40 text-[#E50914] text-xs font-black tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SPOANY TRAINER MATCHING & ANONYMOUS REVIEWS</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight break-keep">
                원하는 스타일의 트레이너 선택 &<br />
                <span className="text-gradient-red">솔직한 100% 익명 리뷰</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                스파르타 집중케어부터 다정한 멘토형, 데이터·해부학 분석형까지 내 운동 성향에 꼭 맞는 전담 코치를 찾고,
                실제 회원들이 실명 노출 없이 남긴 솔직한 평점과 후기를 확인해보세요.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleOpenReviewComposer()}
                  className="shimmer-btn brand-glow bg-[#E50914] hover:bg-[#C10711] text-white font-black px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer transition-all"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>지금 익명 리뷰 & 평점 작성하기</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('matching');
                    setShowWizard(true);
                    setHighlightWizard(true);
                    setTimeout(() => {
                      wizardSectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }, 80);
                    setTimeout(() => setHighlightWizard(false), 1800);
                  }}
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-amber-500/40 text-white font-bold text-sm flex items-center gap-2 cursor-pointer transition-all"
                >
                  <SlidersHorizontal className="w-4 h-4 text-amber-400" />
                  <span>내 성향 맞춤 코치 찾기</span>
                </button>
              </div>
            </div>

            {/* Live Metrics Summary */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="bg-black/50 p-4 rounded-2xl border border-white/10 space-y-1">
                <div className="text-xs text-zinc-400 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#E50914]" />
                  <span>검증 마스터 트레이너</span>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white font-poppins tabular-nums">
                  {TRAINERS.length}명
                </div>
                <div className="text-[11px] text-zinc-500">수도권 주요 24H 직영 지점</div>
              </div>

              <div className="bg-black/50 p-4 rounded-2xl border border-white/10 space-y-1">
                <div className="text-xs text-zinc-400 flex items-center gap-1.5">
                  <MessageSquarePlus className="w-3.5 h-3.5 text-amber-400" />
                  <span>실시간 익명 리뷰</span>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white font-poppins tabular-nums">
                  {overallStats.totalReviews}건
                </div>
                <div className="text-[11px] text-emerald-400 font-medium">작성 즉시 실시간 반영</div>
              </div>

              <div className="bg-black/50 p-4 rounded-2xl border border-white/10 space-y-1">
                <div className="text-xs text-zinc-400 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>전체 평균 만족도</span>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-amber-400 font-poppins tabular-nums">
                  {overallStats.avg} <span className="text-sm text-zinc-400 font-bold">/ 5.0</span>
                </div>
                <div className="text-[11px] text-zinc-500">무작위 익명 별점 집계</div>
              </div>

              <div className="bg-black/50 p-4 rounded-2xl border border-white/10 space-y-1">
                <div className="text-xs text-zinc-400 flex items-center gap-1.5">
                  <ThumbsUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>지인 추천 의향률</span>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-poppins tabular-nums">
                  {overallStats.recommendRate}%
                </div>
                <div className="text-[11px] text-zinc-500">무리한 영업 ZERO 기준</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main 2-Tab Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2 bg-[#18181D] p-1.5 rounded-2xl border border-white/10 self-start">
            <button
              type="button"
              onClick={() => setActiveTab('matching')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'matching'
                  ? 'bg-[#E50914] text-white shadow-glow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>원하는 스타일 트레이너 매칭 ({filteredTrainers.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'reviews'
                  ? 'bg-[#E50914] text-white shadow-glow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>실시간 익명 리뷰 & 평점 게시판 ({reviews.length})</span>
            </button>
          </div>

          <div className="text-xs text-zinc-400 flex items-center gap-2">
            <span>찜한 트레이너:</span>
            <button
              type="button"
              onClick={() => {
                setActiveTab('matching');
                setOnlyFavorites((prev) => !prev);
              }}
              className={`px-3 py-1 rounded-full border font-bold transition-colors cursor-pointer flex items-center gap-1 tabular-nums ${
                onlyFavorites
                  ? 'bg-[#E50914]/20 border-[#E50914] text-[#E50914]'
                  : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-[#E50914]' : ''}`} />
              <span>{favoriteTrainerIds.length}명</span>
            </button>
          </div>
        </div>

        {/* ============================================================
            TAB 1: STYLE MATCHING & TRAINER DIRECTORY
           ============================================================ */}
        {activeTab === 'matching' && (
          <div className="space-y-8">
            {/* 3-Step Ideal Trainer Style Matcher Wizard */}
            <div
              ref={wizardSectionRef}
              className={`scroll-mt-36 glass-card rounded-3xl border overflow-hidden transition-all duration-300 ${
                highlightWizard
                  ? 'border-amber-400 ring-2 ring-amber-400/50 shadow-[0_0_30px_rgba(245,158,11,0.35)]'
                  : 'border-white/10'
              }`}
            >
              <button
                type="button"
                onClick={() => setShowWizard((prev) => !prev)}
                className="w-full px-6 py-4 flex items-center justify-between bg-white/[0.02] hover:bg-white/[0.04] transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                      <span>3초 성향 맞춤 트레이너 매칭</span>
                      {hasWizardSelection && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold">
                          실시간 매칭률 계산 중
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400">
                      원하는 목표·코칭 스타일·운동 시간대를 고르면 내 성향과 가장 일치하는 코치 순으로 자동 정렬됩니다.
                    </p>
                  </div>
                </div>
                {showWizard ? (
                  <ChevronUp className="w-5 h-5 text-zinc-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-zinc-400 shrink-0" />
                )}
              </button>

              {showWizard && (
                <div className="p-6 border-t border-white/10 space-y-5 bg-black/30">
                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* Step 1: Goal */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-black text-amber-400 uppercase tracking-wider">
                        STEP 1. 주요 운동 목표
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {SPECIALTY_CATEGORIES.map((spec) => {
                          const active = wizardGoal === spec;
                          return (
                            <button
                              key={spec}
                              type="button"
                              onClick={() => setWizardGoal(active ? null : spec)}
                              className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                                active
                                  ? 'bg-[#E50914]/20 border-[#E50914] text-white'
                                  : 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/25'
                              }`}
                            >
                              <span>{spec}</span>
                              {active && <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Desired Coaching Style */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-black text-amber-400 uppercase tracking-wider">
                        STEP 2. 선호 코칭 스타일
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {COACHING_STYLES.map((style) => {
                          const active = wizardStyle === style.id;
                          return (
                            <button
                              key={style.id}
                              type="button"
                              onClick={() => setWizardStyle(active ? null : style.id)}
                              className={`px-3.5 py-2 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                active
                                  ? 'bg-amber-500/20 border-amber-500 text-white'
                                  : 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/25'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold">{style.id}</div>
                                <div className="text-[11px] text-zinc-400 truncate">{style.shortDesc}</div>
                              </div>
                              {active && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 3: Preferred Workout Time */}
                    <div className="space-y-2.5 flex flex-col justify-between">
                      <div className="space-y-2.5">
                        <div className="text-xs font-black text-amber-400 uppercase tracking-wider">
                          STEP 3. 희망 수업 시간대
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {(['새벽/오전', '점심/오후', '저녁/야간'] as const).map((slot) => {
                            const active = wizardTime === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setWizardTime(active ? null : slot)}
                                className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                                  active
                                    ? 'bg-emerald-500/20 border-emerald-500 text-white'
                                    : 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/25'
                                }`}
                              >
                                <span className="flex items-center gap-2">
                                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                                  {slot}
                                </span>
                                {active && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {hasWizardSelection && (
                        <div className="pt-3 flex items-center justify-between gap-2 border-t border-white/10">
                          <span className="text-xs text-zinc-400">
                            카드의 <strong className="text-[#E50914]">매칭률%</strong> 순으로 정렬 중
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setWizardGoal(null);
                              setWizardStyle(null);
                              setWizardTime(null);
                            }}
                            className="text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>성향 초기화</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Detailed Filter & Search Bar */}
            <div className="bg-[#18181D] p-5 rounded-2xl border border-white/10 space-y-4">
              <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-3">
                {/* Search */}
                <div className="lg:col-span-5 relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="트레이너 이름, 지점(강남/판교/역삼), 스타일 검색..."
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
                  />
                </div>

                {/* Branch Filter */}
                <div className="lg:col-span-3">
                  <select
                    value={filterBranch}
                    onChange={(e) => setFilterBranch(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option value="all">전체 스포애니 지점</option>
                    {uniqueBranches.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Gender Filter */}
                <div className="lg:col-span-2">
                  <select
                    value={filterGender}
                    onChange={(e) => setFilterGender(e.target.value as 'all' | 'male' | 'female')}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option value="all">성별: 전체</option>
                    <option value="male">남성 코치</option>
                    <option value="female">여성 코치</option>
                  </select>
                </div>

                {/* Sort Select */}
                <div className="lg:col-span-2">
                  <select
                    value={trainerSort}
                    onChange={(e) => setTrainerSort(e.target.value as TrainerSort)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option value="recommended">정렬: {hasWizardSelection ? '매칭률순' : '추천순'}</option>
                    <option value="rating">평점 높은순</option>
                    <option value="reviews">익명 리뷰 많은순</option>
                    <option value="experience">경력 높은순</option>
                  </select>
                </div>
              </div>

              {/* Style Tag Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-bold text-zinc-400 mr-1">스타일 필터:</span>
                <button
                  type="button"
                  onClick={() => setFilterStyle('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    filterStyle === 'all'
                      ? 'bg-white text-black border-white'
                      : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  전체 스타일
                </button>
                {COACHING_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setFilterStyle(filterStyle === style.id ? 'all' : style.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      filterStyle === style.id
                        ? 'bg-[#E50914] text-white border-[#E50914]'
                        : 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/25'
                    }`}
                  >
                    {style.id}
                  </button>
                ))}
              </div>

              {/* Specialty Tag Chips */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-zinc-400 mr-1">전문 분야:</span>
                <button
                  type="button"
                  onClick={() => setFilterSpecialty('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    filterSpecialty === 'all'
                      ? 'bg-amber-500 text-black border-amber-500 font-bold'
                      : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  전체 분야
                </button>
                {SPECIALTY_CATEGORIES.map((spec) => (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => setFilterSpecialty(filterSpecialty === spec ? 'all' : spec)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      filterSpecialty === spec
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500 font-bold'
                        : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </div>

            {/* Trainer Grid */}
            {filteredTrainers.length === 0 ? (
              <div className="glass-card rounded-3xl p-12 text-center space-y-4">
                <p className="text-base font-bold text-white">
                  선택한 조건에 맞는 트레이너가 없습니다.
                </p>
                <p className="text-xs text-zinc-400">
                  필터 조건을 조금 넓히거나 초기화해 다른 스타일의 트레이너를 살펴보세요.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#E50914] text-white text-xs font-bold cursor-pointer"
                >
                  전체 필터 초기화
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTrainers.map((trainer) => {
                  const stats = trainerStatsMap[trainer.id] || { avg: 5.0, count: 0, recommendRate: 100 };
                  const matchPercent = computeMatchScore(trainer);
                  const isFav = favoriteTrainerIds.includes(trainer.id);
                  const latestReview = reviews.find((r) => r.trainerId === trainer.id);

                  return (
                    <article
                      key={trainer.id}
                      className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-white/10 flex flex-col group"
                    >
                      {/* Portrait & Badges */}
                      <div
                        onClick={() => setSelectedTrainer(trainer)}
                        className="cursor-pointer"
                      >
                        <TrainerPortrait
                          trainer={trainer}
                          matchPercent={matchPercent}
                          isFavorite={isFav}
                          onToggleFavorite={(e, id) => {
                            e.stopPropagation();
                            handleToggleFavorite(id);
                          }}
                        />
                      </div>

                      {/* Card Body */}
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          {/* Name + Live Rating */}
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3
                                onClick={() => setSelectedTrainer(trainer)}
                                className="text-xl font-black text-white group-hover:text-[#E50914] transition-colors cursor-pointer"
                              >
                                {trainer.name}{' '}
                                <span className="text-xs font-semibold text-zinc-400">
                                  {trainer.roleTitle}
                                </span>
                              </h3>
                              <p className="text-xs text-zinc-400 mt-0.5">
                                {trainer.specialties.join(' · ')}
                              </p>
                            </div>

                            <div className="text-right shrink-0 bg-black/50 px-2.5 py-1.5 rounded-xl border border-white/10">
                              <div className="flex items-center justify-end gap-1 text-amber-400 font-black text-sm tabular-nums">
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                <span>{stats.avg.toFixed(1)}</span>
                              </div>
                              <div className="text-[10px] text-zinc-400 tabular-nums">
                                익명 리뷰 {stats.count}건
                              </div>
                            </div>
                          </div>

                          {/* Coaching Style Tags */}
                          <div className="flex flex-wrap gap-1.5">
                            {trainer.coachingStyles.map((style) => (
                              <span
                                key={style}
                                className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-bold text-zinc-200"
                              >
                                {style}
                              </span>
                            ))}
                          </div>

                          {/* Motto */}
                          <p className="text-xs text-zinc-300 italic line-clamp-2 leading-relaxed">
                            &ldquo;{trainer.motto}&rdquo;
                          </p>

                          {/* Preview of latest anonymous review */}
                          {latestReview && (
                            <div
                              onClick={() => setSelectedTrainer(trainer)}
                              className="bg-black/40 p-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors cursor-pointer space-y-1"
                            >
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="text-emerald-400 font-bold flex items-center gap-1">
                                  <Lock className="w-3 h-3" />
                                  {latestReview.anonymousAlias}
                                </span>
                                <span className="text-amber-400 font-bold tabular-nums">
                                  ★ {latestReview.rating}.0
                                </span>
                              </div>
                              <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                                {latestReview.comment}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Actions Footer */}
                        <div className="pt-3 border-t border-white/10 space-y-2">
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedTrainer(trainer)}
                              className="px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white transition-colors cursor-pointer text-center"
                            >
                              상세 & 리뷰 ({stats.count})
                            </button>

                            <button
                              type="button"
                              onClick={() => handleOpenReviewComposer(trainer.id)}
                              className="px-3 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-xs font-bold text-amber-300 transition-colors cursor-pointer flex items-center justify-center gap-1"
                            >
                              <MessageSquarePlus className="w-3.5 h-3.5" />
                              <span>익명 리뷰 쓰기</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onBookTrainer(trainer)}
                            className="w-full py-2.5 rounded-xl bg-[#E50914] hover:bg-[#C10711] text-white text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-glow"
                          >
                            <CalendarCheck className="w-3.5 h-3.5" />
                            <span>{trainer.name} 코치 1:1 OT / 구독 상담</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ============================================================
            TAB 2: ANONYMOUS REVIEWS & RATINGS BOARD
           ============================================================ */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {/* Board Filter Controls */}
            <div className="bg-[#18181D] p-5 rounded-2xl border border-white/10 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Target Trainer */}
                  <select
                    value={reviewFilterTrainerId}
                    onChange={(e) => setReviewFilterTrainerId(e.target.value)}
                    className="bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option value="all">전체 트레이너</option>
                    {TRAINERS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} 코치 ({t.branchName})
                      </option>
                    ))}
                  </select>

                  {/* Rating Filter */}
                  <select
                    value={reviewFilterRating}
                    onChange={(e) =>
                      setReviewFilterRating(e.target.value as 'all' | '5' | '4' | '3below')
                    }
                    className="bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option value="all">전체 별점</option>
                    <option value="5">★ 5.0점 만점</option>
                    <option value="4">★ 4.0점</option>
                    <option value="3below">★ 3.0점 이하</option>
                  </select>

                  {/* Sort Filter */}
                  <select
                    value={reviewSort}
                    onChange={(e) => setReviewSort(e.target.value as ReviewSort)}
                    className="bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option value="latest">최신순</option>
                    <option value="highest">평점 높은순</option>
                    <option value="lowest">평점 낮은순</option>
                    <option value="helpful">도움돼요순</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleOpenReviewComposer(
                      reviewFilterTrainerId !== 'all' ? reviewFilterTrainerId : undefined
                    )
                  }
                  className="bg-white text-zinc-950 hover:bg-zinc-200 font-black px-5 py-2.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
                >
                  <MessageSquarePlus className="w-4 h-4 text-[#E50914]" />
                  <span>익명 리뷰 남기기</span>
                </button>
              </div>

              {/* Praise Tag Filter */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setReviewFilterTag('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    reviewFilterTag === 'all'
                      ? 'bg-[#E50914] text-white border-[#E50914]'
                      : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  전체 키워드
                </button>
                {REVIEW_PRO_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setReviewFilterTag(reviewFilterTag === tag ? 'all' : tag)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      reviewFilterTag === tag
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500 font-bold'
                        : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Review Feed List */}
            {filteredReviews.length === 0 ? (
              <div className="glass-card rounded-3xl p-12 text-center space-y-3">
                <p className="text-sm text-zinc-400">
                  해당 조건에 등록된 익명 리뷰가 없습니다. 첫 솔직 후기를 남겨보세요!
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenReviewComposer()}
                  className="px-5 py-2.5 rounded-xl bg-[#E50914] text-white text-xs font-bold cursor-pointer"
                >
                  익명 리뷰 작성하기
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-5">
                {filteredReviews.map((rev) => {
                  const trainer = TRAINERS.find((t) => t.id === rev.trainerId);
                  const isHelpful = likedReviewIds.includes(rev.id);

                  return (
                    <div
                      key={rev.id}
                      className="glass-card p-5 sm:p-6 rounded-2xl border border-white/10 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        {/* Target Trainer Link Header */}
                        {trainer && (
                          <button
                            type="button"
                            onClick={() => setSelectedTrainer(trainer)}
                            className="w-full flex items-center justify-between gap-3 pb-3 border-b border-white/10 text-left hover:opacity-90 cursor-pointer group"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={trainer.imageUrl}
                                alt={trainer.name}
                                className="w-10 h-10 rounded-full object-cover object-top border border-white/15 shrink-0"
                                referrerPolicy="no-referrer"
                              />
                              <div className="min-w-0">
                                <div className="text-sm font-black text-white group-hover:text-[#E50914] transition-colors truncate">
                                  {trainer.name} {trainer.roleTitle}
                                </div>
                                <div className="text-[11px] text-zinc-400 truncate">
                                  {trainer.branchName} · {trainer.coachingStyles[0]}
                                </div>
                              </div>
                            </div>

                            <span className="text-[11px] font-bold text-zinc-400 group-hover:text-white shrink-0">
                              프로필 보기 →
                            </span>
                          </button>
                        )}

                        {/* Anonymous Meta & Stars */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-bold text-emerald-400 flex items-center gap-1">
                              <Lock className="w-3 h-3" />
                              {rev.anonymousAlias}
                            </span>
                            <span className="text-zinc-600">·</span>
                            <span className="text-zinc-400">{rev.purpose}</span>
                            <span className="text-zinc-600">·</span>
                            <span className="text-zinc-400">{rev.duration}</span>
                            <span className="text-zinc-600">·</span>
                            <span className="text-zinc-500">{rev.createdAt}</span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3.5 h-3.5 ${
                                    s <= rev.rating
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-zinc-700'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs font-black text-amber-400 tabular-nums">
                              {rev.rating}.0
                            </span>
                          </div>
                        </div>

                        {/* Review Comment */}
                        <p className="text-sm text-zinc-200 leading-relaxed">{rev.comment}</p>
                      </div>

                      {/* Tags & Actions */}
                      <div className="pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5 text-[11px] text-zinc-400">
                          {rev.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded bg-white/5 border border-white/10"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          {rev.isUserSubmitted && (
                            <button
                              type="button"
                              onClick={() => handleDeleteReview(rev.id)}
                              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                              title="내가 작성한 익명 리뷰 삭제"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>삭제</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleToggleHelpful(rev.id)}
                            className={`px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer tabular-nums ${
                              isHelpful
                                ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                                : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>도움돼요 {rev.helpfulCount}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Trainer Detail + Full Anonymous Review Analytics Modal */}
      <TrainerDetailModal
        trainer={selectedTrainer}
        reviews={reviews}
        likedReviewIds={likedReviewIds}
        isFavorite={selectedTrainer ? favoriteTrainerIds.includes(selectedTrainer.id) : false}
        onClose={() => setSelectedTrainer(null)}
        onToggleFavorite={handleToggleFavorite}
        onOpenReviewComposer={(id) => handleOpenReviewComposer(id)}
        onToggleHelpful={handleToggleHelpful}
        onDeleteReview={handleDeleteReview}
        onBookTrainer={(trainer) => {
          setSelectedTrainer(null);
          onBookTrainer(trainer);
        }}
      />

      {/* Anonymous Review & Rating Composer Modal */}
      <AnonymousReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        trainers={TRAINERS}
        initialTrainerId={reviewTargetTrainerId}
        onSubmitReview={handleSubmitReview}
      />
    </section>
  );
};
