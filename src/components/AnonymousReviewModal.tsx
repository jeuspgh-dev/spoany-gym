import React, { useState, useEffect } from 'react';
import { Trainer, TrainerReview } from '../types';
import { REVIEW_PRO_TAGS, generateAnonymousAlias } from '../data/trainers';
import {
  X,
  Star,
  ShieldCheck,
  RefreshCw,
  ThumbsUp,
  ThumbsDown,
  Send,
  Lock,
  Check,
} from 'lucide-react';

interface AnonymousReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  trainers: Trainer[];
  initialTrainerId?: string;
  onSubmitReview: (review: Omit<TrainerReview, 'id' | 'helpfulCount' | 'createdAt' | 'timestamp'>) => void;
}

const RATING_LABELS: Record<number, string> = {
  1: '많이 아쉬웠어요',
  2: '조금 부족했어요',
  3: '보통이에요',
  4: '만족스러웠어요',
  5: '최고의 트레이너!',
};

export const AnonymousReviewModal: React.FC<AnonymousReviewModalProps> = ({
  isOpen,
  onClose,
  trainers,
  initialTrainerId,
  onSubmitReview,
}) => {
  const [trainerId, setTrainerId] = useState<string>(initialTrainerId || trainers[0]?.id || '');
  const [alias, setAlias] = useState<string>(() => generateAnonymousAlias());
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [purpose, setPurpose] = useState<TrainerReview['purpose']>('다이어트');
  const [duration, setDuration] = useState<TrainerReview['duration']>('1개월 이용');
  const [selectedTags, setSelectedTags] = useState<string[]>(['#자세교정확실']);
  const [wouldRecommend, setWouldRecommend] = useState<boolean>(true);
  const [comment, setComment] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      if (initialTrainerId) {
        setTrainerId(initialTrainerId);
      } else if (trainers[0]) {
        setTrainerId(trainers[0].id);
      }
      setAlias(generateAnonymousAlias());
      setRating(5);
      setHoverRating(0);
      setPurpose('다이어트');
      setDuration('1개월 이용');
      setSelectedTags(['#자세교정확실']);
      setWouldRecommend(true);
      setComment('');
      setErrorMsg('');
    }
  }, [isOpen, initialTrainerId, trainers]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeRating = hoverRating || rating;

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => {
      if (prev.includes(tag)) {
        return prev.filter((t) => t !== tag);
      }
      if (prev.length >= 4) {
        return prev;
      }
      return [...prev, tag];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = comment.trim();
    if (trimmed.length < 10) {
      setErrorMsg('솔직한 후기를 최소 10자 이상 작성해주세요.');
      return;
    }

    onSubmitReview({
      trainerId,
      anonymousAlias: alias.trim() || generateAnonymousAlias(),
      rating,
      purpose,
      duration,
      tags: selectedTags,
      comment: trimmed,
      wouldRecommend,
      isUserSubmitted: true,
    });

    onClose();
  };

  const selectedTrainer = trainers.find((t) => t.id === trainerId);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-card-premium rounded-3xl max-w-xl w-full border border-white/15 relative shadow-2xl bg-[#16161A] max-h-[90vh] flex flex-col overflow-hidden"
      >
        {/* Sticky Modal Header with Always-Visible Close Button */}
        <div className="shrink-0 flex items-start justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5 border-b border-white/10 bg-[#1B1B22]">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>100% 익명 보장 · 실명/계정 비공개</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-black text-white leading-tight">
              트레이너 익명 리뷰 &amp; 평점 남기기
            </h3>
            <p className="text-[11px] sm:text-xs text-zinc-400 leading-snug">
              작성자의 개인정보는 저장되지 않으며, 솔직한 평가가 다른 회원들의 선택에 큰 도움이 됩니다.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 text-zinc-200 hover:text-white p-2 rounded-xl bg-white/10 hover:bg-[#E50914] border border-white/15 transition-colors cursor-pointer"
            aria-label="닫기"
            title="창 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-5">
          {/* 1. Target Trainer Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 block">
              1. 리뷰를 남길 트레이너 선택
            </label>
            <select
              value={trainerId}
              onChange={(e) => setTrainerId(e.target.value)}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E50914]"
            >
              {trainers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} 코치 ({t.branchName}) - {t.coachingStyles[0]}
                </option>
              ))}
            </select>
            {selectedTrainer && (
              <div className="text-[11px] text-zinc-400 flex items-center gap-2 pt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
                <span>
                  {selectedTrainer.branchName} · {selectedTrainer.specialties.join(' / ')}
                </span>
              </div>
            )}
          </div>

          {/* 2. Anonymous Alias */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 block">
              2. 익명 닉네임 (자유 수정 가능)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={alias}
                onChange={(e) => setAlias(e.target.value)}
                maxLength={20}
                className="flex-1 bg-zinc-900 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                placeholder="익명의 득근러 #123"
              />
              <button
                type="button"
                onClick={() => setAlias(generateAnonymousAlias())}
                className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-zinc-200 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>랜덤 변경</span>
              </button>
            </div>
          </div>

          {/* 3. Interactive Star Rating */}
          <div className="bg-black/50 p-4 rounded-2xl border border-white/10 space-y-2.5 text-center">
            <div className="text-xs font-bold text-zinc-300">
              3. 전반적인 트레이닝 만족도 평점
            </div>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-115 active:scale-95 cursor-pointer"
                  aria-label={`${star}점`}
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= activeRating
                        ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                        : 'text-zinc-700'
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="text-sm font-black text-amber-400 tabular-nums">
              {activeRating}.0 / 5.0 · {RATING_LABELS[activeRating]}
            </div>
          </div>

          {/* 4. Purpose, Duration & Recommendation */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-300 block">수강 목적</label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value as TrainerReview['purpose'])}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#E50914]"
              >
                <option value="다이어트">다이어트</option>
                <option value="근비대">근비대 / 스트렝스</option>
                <option value="체형교정">체형교정 / 재활</option>
                <option value="바디프로필">바디프로필</option>
                <option value="기초체력">기초체력 / 루틴</option>
                <option value="1회 체험/OT">1회 체험 / OT</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-300 block">실제 수강 기간</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value as TrainerReview['duration'])}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#E50914]"
              >
                <option value="1회 체험/OT">1회 체험/OT</option>
                <option value="1개월 이용">1개월 이용</option>
                <option value="3개월 이상">3개월 이상</option>
                <option value="6개월 이상">6개월 이상</option>
              </select>
            </div>
          </div>

          {/* 5. Coaching Impression Tags */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-zinc-300">좋았던 포인트 (최대 4개 선택)</span>
              <span className="text-zinc-500">{selectedTags.length} / 4</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {REVIEW_PRO_TAGS.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-[#E50914]/20 border-[#E50914] text-white'
                        : 'bg-white/5 border-white/10 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-[#E50914]" />}
                    <span>{tag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. Recommend Toggle */}
          <div className="flex items-center justify-between bg-black/40 p-3 rounded-xl border border-white/10">
            <span className="text-xs font-bold text-zinc-300">
              이 트레이너를 지인에게 추천하시겠나요?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWouldRecommend(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  wouldRecommend
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                    : 'bg-white/5 border-white/10 text-zinc-400'
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>추천해요</span>
              </button>
              <button
                type="button"
                onClick={() => setWouldRecommend(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  !wouldRecommend
                    ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                    : 'bg-white/5 border-white/10 text-zinc-400'
                }`}
              >
                <ThumbsDown className="w-3.5 h-3.5" />
                <span>아쉬워요</span>
              </button>
            </div>
          </div>

          {/* 7. Detailed Anonymous Review Text */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-zinc-300">솔직한 익명 후기</label>
              <span className="text-zinc-500 tabular-nums">{comment.length} / 400자</span>
            </div>
            <textarea
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              maxLength={400}
              rows={4}
              placeholder="코칭 스타일, 수업 분위기, 자세 교정 디테일, 식단 관리, 영업 압박 여부 등 예비 회원들에게 도움이 될 솔직한 후기를 익명으로 남겨주세요."
              className="w-full bg-zinc-900 border border-white/15 rounded-xl p-3.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] resize-none leading-relaxed"
            />
            {errorMsg && <p className="text-xs text-[#E50914] font-semibold">{errorMsg}</p>}
          </div>

          {/* Submit & Cancel Actions */}
          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-300 hover:text-white font-bold text-sm cursor-pointer transition-colors shrink-0"
            >
              닫기
            </button>
            <button
              type="submit"
              className="flex-1 shimmer-btn brand-glow bg-[#E50914] hover:bg-[#C10711] text-white font-black py-4 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Send className="w-4 h-4" />
              <span>익명으로 리뷰 및 {rating}점 평점 등록하기</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
