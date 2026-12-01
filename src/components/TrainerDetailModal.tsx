import React, { useState, useMemo } from 'react';
import { Trainer, TrainerReview } from '../types';
import {
  X,
  Star,
  MapPin,
  Award,
  Clock,
  CheckCircle2,
  ThumbsUp,
  Lock,
  MessageSquarePlus,
  Trash2,
  Heart,
  CalendarCheck,
  Dumbbell,
} from 'lucide-react';

interface TrainerDetailModalProps {
  trainer: Trainer | null;
  reviews: TrainerReview[];
  likedReviewIds: string[];
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (trainerId: string) => void;
  onOpenReviewComposer: (trainerId: string) => void;
  onToggleHelpful: (reviewId: string) => void;
  onDeleteReview: (reviewId: string) => void;
  onBookTrainer: (trainer: Trainer) => void;
}

type ReviewSort = 'latest' | 'highest' | 'lowest' | 'helpful';

export const TrainerDetailModal: React.FC<TrainerDetailModalProps> = ({
  trainer,
  reviews,
  likedReviewIds,
  isFavorite,
  onClose,
  onToggleFavorite,
  onOpenReviewComposer,
  onToggleHelpful,
  onDeleteReview,
  onBookTrainer,
}) => {
  const [sortBy, setSortBy] = useState<ReviewSort>('latest');
  const [imgError, setImgError] = useState(false);

  const trainerReviews = useMemo(() => {
    if (!trainer) return [];
    const list = reviews.filter((r) => r.trainerId === trainer.id);
    return [...list].sort((a, b) => {
      if (sortBy === 'highest') return b.rating - a.rating || b.timestamp - a.timestamp;
      if (sortBy === 'lowest') return a.rating - b.rating || b.timestamp - a.timestamp;
      if (sortBy === 'helpful') return b.helpfulCount - a.helpfulCount || b.timestamp - a.timestamp;
      return b.timestamp - a.timestamp;
    });
  }, [trainer, reviews, sortBy]);

  if (!trainer) return null;

  const totalCount = trainerReviews.length;
  const avgRating =
    totalCount > 0
      ? (trainerReviews.reduce((sum, r) => sum + r.rating, 0) / totalCount).toFixed(1)
      : '5.0';
  const recommendRate =
    totalCount > 0
      ? Math.round(
          (trainerReviews.filter((r) => r.wouldRecommend).length / totalCount) * 100
        )
      : 100;

  // Star breakdown 5 -> 1
  const starDistribution = [5, 4, 3, 2, 1].map((star) => {
    const count = trainerReviews.filter((r) => r.rating === star).length;
    const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
    return { star, count, pct };
  });

  // Top praise tags
  const tagCounts: Record<string, number> = {};
  trainerReviews.forEach((r) => {
    r.tags.forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="glass-card-premium rounded-3xl max-w-4xl w-full border border-white/15 relative my-6 shadow-2xl bg-[#141418] overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top Sticky Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#18181D]/95 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-black uppercase tracking-wider text-[#E50914] shrink-0">
              TRAINER PROFILE
            </span>
            <span className="text-zinc-600">/</span>
            <span className="text-sm font-bold text-white truncate">
              {trainer.name} {trainer.roleTitle} · {trainer.branchName}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onToggleFavorite(trainer.id)}
              className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#E50914]/20 border-[#E50914] text-[#E50914]'
                  : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white'
              }`}
              title="관심 트레이너 찜하기"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#E50914]' : ''}`} />
              <span className="hidden sm:inline">{isFavorite ? '찜 완료' : '찜하기'}</span>
            </button>

            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
          {/* Top Profile Grid */}
          <div className="grid md:grid-cols-12 gap-6 items-start">
            {/* Portrait */}
            <div className="md:col-span-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 shadow-xl">
                {!imgError ? (
                  <img
                    src={trainer.imageUrl}
                    alt={`${trainer.name} 트레이너 프로필`}
                    onError={() => setImgError(true)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950 p-4 text-center">
                    <Dumbbell className="w-10 h-10 text-[#E50914] mb-2" />
                    <span className="text-sm font-bold text-white">{trainer.name}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                  <span className="text-white font-bold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                    {trainer.branchName}
                  </span>
                  <span className="text-zinc-300 tabular-nums">경력 {trainer.experienceYears}년</span>
                </div>
              </div>
            </div>

            {/* Bio & Curriculum */}
            <div className="md:col-span-8 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-1.5">
                  <span>{trainer.specialties.join(' · ')}</span>
                  <span>·</span>
                  <span>누적 변화 {trainer.completedTransformations}명+</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  {trainer.name}{' '}
                  <span className="text-base font-bold text-zinc-400">{trainer.roleTitle}</span>
                </h2>
                <p className="text-sm text-amber-300 font-semibold mt-2 italic">
                  &ldquo;{trainer.motto}&rdquo;
                </p>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">{trainer.bio}</p>

              {/* Coaching Styles */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-zinc-400">트레이닝 스타일</span>
                <div className="flex flex-wrap gap-2">
                  {trainer.coachingStyles.map((style) => (
                    <span
                      key={style}
                      className="px-3 py-1 rounded-lg bg-[#E50914]/15 border border-[#E50914]/40 text-xs font-bold text-white"
                    >
                      {style}
                    </span>
                  ))}
                </div>
              </div>

              {/* Curriculum & Certs */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-black/40 p-4 rounded-2xl border border-white/10 space-y-2">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>보유 자격 및 경력</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-zinc-400">
                    {trainer.certifications.map((cert, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#E50914]">·</span>
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-black/40 p-4 rounded-2xl border border-white/10 space-y-2">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>시그니처 커리큘럼</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-zinc-400">
                    {trainer.curriculum.map((cur, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-400">·</span>
                        <span>{cur}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Time & Session Info + Primary Book CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/10">
                <div className="space-y-0.5 text-xs">
                  <div className="flex items-center gap-1.5 text-zinc-300">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>코칭 가능 시간: {trainer.availableTimes.join(', ')}</span>
                  </div>
                  <div className="text-zinc-400 tabular-nums">
                    회당 기준 PT: <strong className="text-white">{trainer.sessionPriceKrw.toLocaleString()}원~</strong> (시즌 할인 별도 적용)
                  </div>
                </div>

                <button
                  onClick={() => onBookTrainer(trainer)}
                  className="shimmer-btn brand-glow bg-[#E50914] hover:bg-[#C10711] text-white font-black px-6 py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>이 트레이너로 1:1 OT / 구독 상담</span>
                </button>
              </div>
            </div>
          </div>

          {/* Anonymous Reviews & Rating Analytics Section */}
          <div className="border-t border-white/10 pt-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold mb-1">
                  <Lock className="w-3.5 h-3.5" />
                  <span>100% ANONYMOUS MEMBER REVIEWS</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  수강 회원 익명 리뷰 & 평점 ({totalCount}건)
                </h3>
              </div>

              <button
                onClick={() => onOpenReviewComposer(trainer.id)}
                className="bg-white text-zinc-950 hover:bg-zinc-200 font-black px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shrink-0"
              >
                <MessageSquarePlus className="w-4 h-4 text-[#E50914]" />
                <span>익명 리뷰 & 평점 작성하기</span>
              </button>
            </div>

            {/* Rating Summary Box */}
            <div className="grid md:grid-cols-12 gap-6 bg-black/50 p-5 sm:p-6 rounded-2xl border border-white/10 items-center">
              {/* Average Score */}
              <div className="md:col-span-4 text-center md:border-r border-white/10 md:pr-6 space-y-1.5">
                <div className="text-4xl sm:text-5xl font-black text-white font-poppins tabular-nums">
                  {avgRating}
                </div>
                <div className="flex items-center justify-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= Math.round(Number(avgRating))
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-zinc-700'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-xs text-zinc-400 tabular-nums">
                  재수강 추천율 <strong className="text-emerald-400">{recommendRate}%</strong> ({totalCount}명 평가)
                </div>
              </div>

              {/* 5-to-1 Bar Distribution */}
              <div className="md:col-span-4 space-y-1.5">
                {starDistribution.map((row) => (
                  <div key={row.star} className="flex items-center gap-2 text-xs tabular-nums">
                    <span className="w-7 text-zinc-400 font-medium">{row.star}점</span>
                    <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full transition-all duration-300"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-zinc-400">{row.count}</span>
                  </div>
                ))}
              </div>

              {/* Top Praise Tags */}
              <div className="md:col-span-4 space-y-2 md:border-l border-white/10 md:pl-6">
                <div className="text-xs font-bold text-zinc-300">회원들이 가장 많이 꼽은 장점</div>
                {topTags.length > 0 ? (
                  <div className="space-y-1.5">
                    {topTags.map(([tag, count]) => (
                      <div key={tag} className="flex items-center justify-between text-xs">
                        <span className="text-zinc-200 font-medium">{tag}</span>
                        <span className="text-amber-400 font-bold tabular-nums">{count}회</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500">아직 등록된 키워드가 없습니다.</p>
                )}
              </div>
            </div>

            {/* Sort Controls */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <span className="text-xs text-zinc-400">
                모든 후기는 작성자 익명 처리되어 실명이 노출되지 않습니다.
              </span>
              <div className="flex items-center gap-1.5 bg-zinc-900 p-1 rounded-xl border border-white/10">
                {[
                  { id: 'latest', label: '최신순' },
                  { id: 'highest', label: '평점 높은순' },
                  { id: 'lowest', label: '평점 낮은순' },
                  { id: 'helpful', label: '도움돼요순' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSortBy(opt.id as ReviewSort)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      sortBy === opt.id
                        ? 'bg-[#E50914] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Review Cards */}
            <div className="space-y-3">
              {trainerReviews.length === 0 ? (
                <div className="text-center py-12 bg-black/30 rounded-2xl border border-white/5 space-y-3">
                  <p className="text-sm text-zinc-400">
                    아직 등록된 익명 리뷰가 없습니다. 첫 번째 리뷰를 남겨보세요!
                  </p>
                  <button
                    onClick={() => onOpenReviewComposer(trainer.id)}
                    className="px-4 py-2 rounded-xl bg-[#E50914] text-white text-xs font-bold cursor-pointer"
                  >
                    첫 익명 리뷰 작성하기
                  </button>
                </div>
              ) : (
                trainerReviews.map((rev) => {
                  const isHelpful = likedReviewIds.includes(rev.id);
                  return (
                    <div
                      key={rev.id}
                      className="bg-[#1B1B20] p-5 rounded-2xl border border-white/10 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold text-white">{rev.anonymousAlias}</span>
                          <span className="text-zinc-600">·</span>
                          <span className="text-zinc-400">{rev.purpose}</span>
                          <span className="text-zinc-600">·</span>
                          <span className="text-zinc-400">{rev.duration}</span>
                          <span className="text-zinc-600">·</span>
                          <span className="text-zinc-500">{rev.createdAt}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[11px] font-bold ${
                              rev.wouldRecommend ? 'text-emerald-400' : 'text-zinc-400'
                            }`}
                          >
                            {rev.wouldRecommend ? '추천함' : '아쉬움'}
                          </span>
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
                        </div>
                      </div>

                      <p className="text-sm text-zinc-200 leading-relaxed">{rev.comment}</p>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-1.5 text-[11px] text-zinc-400">
                          {rev.tags.map((t, idx) => (
                            <span key={idx}>
                              {t}
                              {idx < rev.tags.length - 1 && (
                                <span className="ml-1.5 text-zinc-600">·</span>
                              )}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          {rev.isUserSubmitted && (
                            <button
                              onClick={() => onDeleteReview(rev.id)}
                              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                              title="내가 작성한 익명 리뷰 삭제"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>삭제</span>
                            </button>
                          )}

                          <button
                            onClick={() => onToggleHelpful(rev.id)}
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
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
