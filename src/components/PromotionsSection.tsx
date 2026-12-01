import React, { useState, useRef } from 'react';
import { PROMOTIONS } from '../data/promotions';
import { Promotion } from '../types';
import { PLANS } from '../data/plans';
import {
  Sparkles,
  Gift,
  Clock,
  Copy,
  Check,
  ArrowRight,
  ShieldCheck,
  Users,
  Dumbbell,
  Calculator,
  Flame,
  CalendarPlus,
  Percent,
  CheckCircle2,
  Tag,
} from 'lucide-react';

import { ScrollReveal } from './ScrollReveal';

interface PromotionsSectionProps {
  onApplyPromo: (promo: Promotion) => void;
  selectedPromo: Promotion;
  onSelectPromo: (promo: Promotion) => void;
  onShowToast: (title: string, msg: string) => void;
}

export const PromotionsSection: React.FC<PromotionsSectionProps> = ({
  onApplyPromo,
  selectedPromo,
  onSelectPromo,
  onShowToast,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Find active promo index
  const currentIndex = Math.max(
    0,
    PROMOTIONS.findIndex((p) => p.id === selectedPromo.id)
  );

  // Touch swipe support
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const goToIndex = (index: number) => {
    const safeIdx = (index + PROMOTIONS.length) % PROMOTIONS.length;
    onSelectPromo(PROMOTIONS[safeIdx]);
  };

  const goToNext = () => {
    goToIndex(currentIndex + 1);
  };

  const goToPrev = () => {
    goToIndex(currentIndex - 1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchEndXRef.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null) return;
    const diff = touchStartXRef.current - touchEndXRef.current;
    const threshold = 40; // minimum drag distance in px
    if (diff > threshold) {
      // Swiped left -> Next
      goToNext();
    } else if (diff < -threshold) {
      // Swiped right -> Prev
      goToPrev();
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  // Calculator state
  const [calcPlanId, setCalcPlanId] = useState<string>('plan-smart');
  const [calcMonths, setCalcMonths] = useState<number>(12);

  const activePlan = PLANS.find((p) => p.id === calcPlanId) || PLANS[1];

  // Calculate pricing simulation based on active promo & selected options
  const baseMonthly = calcMonths >= 12 ? activePlan.annualMonthlyPrice : activePlan.monthlyPrice;
  const regularTotal = baseMonthly * calcMonths + (activePlan.initialFee || 0);

  // Discount from promo
  const promoDiscountAmount = Math.round(regularTotal * selectedPromo.discountRate);
  const discountedTotal = Math.max(0, regularTotal - promoDiscountAmount);
  const effectiveTotalMonths = calcMonths + selectedPromo.extraMonths;
  const effectiveMonthlyPrice = Math.round(discountedTotal / effectiveTotalMonths);
  const totalSavings = promoDiscountAmount + selectedPromo.bonusValueKrw + (activePlan.initialFee || 0);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    onShowToast('쿠폰 코드가 복사되었습니다!', `결제창에서 '${code}' 코드가 자동 적용됩니다.`);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'users':
        return <Users className="w-5 h-5 text-amber-400" />;
      case 'dumbbell':
        return <Dumbbell className="w-5 h-5 text-[#E50914]" />;
      case 'calendar-plus':
        return <CalendarPlus className="w-5 h-5 text-emerald-400" />;
      case 'flame':
        return <Flame className="w-5 h-5 text-cyan-400" />;
      case 'percent':
        return <Percent className="w-5 h-5 text-pink-400" />;
      default:
        return <Gift className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section
      id="promotions-hub"
      className="py-28 sm:py-36 relative overflow-hidden bg-gradient-to-b from-[#121214] via-[#16161A] to-[#121214]"
    >
      {/* Decorative ambient blurred balls */}
      <div className="absolute top-1/3 -left-20 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-[500px] h-[500px] bg-[#E50914]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with High Contrast Typography Anchor */}
        <ScrollReveal>
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-black uppercase tracking-[0.2em] shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>SEASONAL SPECIAL PROMOTIONS</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight">
              놓치면 후회하는<br />
              <span className="text-gradient-red">시즌별 특전 프로모션 허브</span>
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              추석 한가위, 새해 결심, 여름 썸머 버닝, 봄맞이 리프레시, 블랙프라이데이까지!<br className="hidden sm:inline" />
              상단 시즌 탭을 클릭하여 원하시는 시즌별 특전 혜택을 바로 확인해보세요.
            </p>
          </div>
        </ScrollReveal>

        {/* Season Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 w-full mb-8">
          {PROMOTIONS.map((promo, idx) => {
            const isSelected = idx === currentIndex;
            return (
              <button
                key={promo.id}
                onClick={() => goToIndex(idx)}
                className={`relative flex flex-col items-center justify-center p-3 sm:py-3.5 sm:px-3 rounded-2xl font-bold transition-all duration-300 border text-center cursor-pointer group ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isSelected
                    ? 'bg-white/15 text-white shadow-xl ring-2'
                    : 'bg-[#1E1E22]/90 text-zinc-400 border-white/5 hover:border-white/20 hover:text-zinc-200 hover:bg-white/5'
                }`}
                style={{
                  borderColor: isSelected ? promo.themeColor.accent : undefined,
                  boxShadow: isSelected ? `0 0 20px ${promo.themeColor.border}` : undefined,
                  // @ts-expect-error Tailwind ring color helper
                  '--tw-ring-color': isSelected ? promo.themeColor.accent : 'transparent',
                }}
              >
                {/* Active Indicator Top Pill */}
                {isSelected && (
                  <span
                    className="absolute -top-2 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider text-black shadow-md flex items-center gap-1"
                    style={{ backgroundColor: promo.themeColor.accent }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                    선택됨
                  </span>
                )}

                {/* Season Name & HOT Badge */}
                <div className="flex items-center justify-center gap-1.5 w-full">
                  <span className="text-xs sm:text-sm font-black whitespace-nowrap text-white">
                    {promo.badge}
                  </span>
                  {promo.isPopular && (
                    <span className="text-[9px] bg-[#E50914] text-white px-1.5 py-0.2 rounded-full font-black shrink-0">
                      HOT
                    </span>
                  )}
                </div>

                {/* Compact Benefit Subtitle */}
                <span
                  className={`text-[10px] sm:text-[11px] mt-1 font-medium leading-tight truncate max-w-full ${
                    isSelected ? 'text-zinc-200 font-semibold' : 'text-zinc-500 group-hover:text-zinc-400'
                  }`}
                >
                  {promo.discountHighlight}
                </span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Sliding Carousel Container */}
        <div
          className="relative overflow-hidden rounded-3xl mb-16 shadow-2xl"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Inner Horizontal Sliding Track */}
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {PROMOTIONS.map((promo) => (
              <div key={promo.id} className="w-full flex-shrink-0">
                <div
                  className="glass-card rounded-3xl p-6 sm:p-10 border transition-all duration-500 shadow-2xl relative overflow-hidden"
                  style={{
                    borderColor: promo.themeColor.border,
                    backgroundImage: `radial-gradient(circle at top right, ${promo.themeColor.accent}20, transparent 65%)`,
                  }}
                >
                  {/* Top Banner inside card */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider border ${promo.themeColor.badgeBg} ${promo.themeColor.badgeText}`}
                          style={{ borderColor: promo.themeColor.border }}
                        >
                          {promo.badge}
                        </span>

                        <div className="flex items-center gap-1.5 text-xs text-zinc-400 bg-black/40 px-3 py-1 rounded-full border border-white/5">
                          <Clock className="w-3.5 h-3.5 text-amber-400" />
                          <span className="text-zinc-300 font-medium">마감 예정일:</span>
                          <span className="text-white font-bold">{promo.endDateStr}</span>
                        </div>
                      </div>

                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                        {promo.title}
                      </h3>

                      <p className="text-sm sm:text-base text-zinc-300 font-medium">
                        {promo.subtitle}
                      </p>
                    </div>

                    {/* Quick Action Button & Coupon Box */}
                    <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-3 shrink-0">
                      <div className="bg-black/60 p-3 rounded-2xl border border-white/10 flex items-center justify-between gap-3">
                        <div className="text-left pl-1">
                          <div className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">
                            전용 프로모션 코드
                          </div>
                          <div className="font-mono text-base font-black text-white tracking-wider">
                            {promo.couponCode}
                          </div>
                        </div>

                        <button
                          onClick={() => handleCopyCode(promo.couponCode)}
                          className="bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          {copiedCode === promo.couponCode ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">복사됨</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-zinc-400" />
                              <span>코드 복사</span>
                            </>
                          )}
                        </button>
                      </div>

                      <button
                        onClick={() => onApplyPromo(promo)}
                        className="shimmer-btn brand-glow bg-[#E50914] hover:bg-[#C10711] text-white font-black py-4 px-8 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 transform hover:-translate-y-1 active:translate-y-0 transition-all duration-200 cursor-pointer shadow-xl"
                      >
                        <Gift className="w-4 h-4" />
                        <span>이 혜택으로 바로 구독 신청</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Benefits Grid */}
                  <div className="grid md:grid-cols-2 gap-4 sm:gap-6 pt-8 pb-6">
                    {promo.benefits.map((b, i) => (
                      <div
                        key={i}
                        className="bg-[#18181C]/90 p-5 rounded-2xl border border-white/5 hover:border-white/15 transition-all flex items-start gap-4"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                          {getBenefitIcon(b.icon)}
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-base font-bold text-white flex items-center gap-1.5">
                            {b.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                            {b.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Gifts & Free Accessories Banner */}
                  <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-300">
                      <Gift className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>가입 회원 전원 100% 무료 패키지 증정:</span>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs">
                      {promo.gifts.map((gift, gIdx) => (
                        <span
                          key={gIdx}
                          className="bg-white/5 border border-white/10 text-zinc-300 px-3 py-1 rounded-full flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{gift}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Promotion Benefits Calculator */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-white/10 bg-gradient-to-br from-[#1E1E22] via-zinc-950 to-[#18181C] space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs text-[#E50914] font-bold uppercase tracking-wider mb-1">
                <Calculator className="w-4 h-4" />
                <span>REAL-TIME SAVINGS CALCULATOR</span>
              </div>
              <h3 className="text-2xl font-black text-white">
                프로모션 적용 실시간 혜택 계산기
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                슬라이더에서 선택하신 프로모션과 기간에 따른 실제 할인율 및 총 절약 금액을 투명하게 확인해보세요.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-black/40 px-4 py-2 rounded-xl border border-white/10 text-xs">
              <span className="text-zinc-400">선택된 프로모션:</span>
              <span className="text-amber-400 font-bold">{selectedPromo.badge}</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Options Selection */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Select Plan */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-zinc-300 block">
                  1. 이용하실 멤버십 요금제 선택
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {PLANS.map((plan) => (
                    <button
                      key={plan.id}
                      onClick={() => setCalcPlanId(plan.id)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        calcPlanId === plan.id
                          ? 'bg-[#E50914]/15 border-[#E50914] shadow-glow'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="text-xs font-bold text-white">{plan.name}</div>
                      <div className="text-[11px] text-zinc-400 mt-1">{plan.subtitle}</div>
                      <div className="text-sm font-black text-white mt-2 font-poppins">
                        월 {plan.monthlyPrice.toLocaleString()}원
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Select Duration */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-zinc-300 block">
                  2. 구독 희망 기간 선택
                </label>
                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { m: 1, label: '1개월' },
                    { m: 3, label: '3개월' },
                    { m: 6, label: '6개월' },
                    { m: 12, label: '12개월 (연간권)' },
                  ].map((dur) => (
                    <button
                      key={dur.m}
                      onClick={() => setCalcMonths(dur.m)}
                      className={`py-3 px-2 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer ${
                        calcMonths === dur.m
                          ? 'bg-white text-zinc-950 border-white shadow-md'
                          : 'bg-white/5 text-zinc-300 border-white/10 hover:border-white/20'
                      }`}
                    >
                      {dur.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Calculation Output Card */}
            <div className="lg:col-span-5 bg-black/60 rounded-2xl p-6 border border-white/10 space-y-4">
              <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider pb-2 border-b border-white/10 flex items-center justify-between">
                <span>예상 정산 내역</span>
                <span className="text-emerald-400 font-bold">쿠폰 {selectedPromo.couponCode}</span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>정규 구독료 ({calcMonths}개월)</span>
                  <span className="text-zinc-200 line-through">
                    {(baseMonthly * calcMonths).toLocaleString()}원
                  </span>
                </div>

                <div className="flex justify-between text-zinc-400">
                  <span>가입비 면제 혜택</span>
                  <span className="text-emerald-400 font-bold">-30,000원</span>
                </div>

                <div className="flex justify-between text-zinc-400">
                  <span>프로모션 할인 ({Math.round(selectedPromo.discountRate * 100)}%)</span>
                  <span className="text-[#E50914] font-bold">
                    -{promoDiscountAmount.toLocaleString()}원
                  </span>
                </div>

                {selectedPromo.extraMonths > 0 && (
                  <div className="flex justify-between text-zinc-400">
                    <span>보너스 무료 이용 기간</span>
                    <span className="text-amber-400 font-bold">
                      +{selectedPromo.extraMonths}개월 무료 추가!
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-zinc-400">
                  <span>사은품 및 굿즈 환산 가치</span>
                  <span className="text-zinc-300 font-medium">
                    +{selectedPromo.bonusValueKrw.toLocaleString()}원 상당
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-zinc-400">실 결제 금액</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-white font-poppins">
                      {discountedTotal.toLocaleString()}
                    </span>
                    <span className="text-xs text-zinc-400 ml-1">원</span>
                  </div>
                </div>

                <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-center">
                  <div className="text-[11px] text-zinc-300">
                    실제 체감 월 이용료 (보너스 {effectiveTotalMonths}개월 환산)
                  </div>
                  <div className="text-lg font-black text-emerald-400 font-poppins mt-0.5">
                    월 {effectiveMonthlyPrice.toLocaleString()}원
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-1">
                    총 혜택 절약 가치: 약 <strong className="text-white">{totalSavings.toLocaleString()}원</strong> 절감!
                  </div>
                </div>

                <button
                  onClick={() => onApplyPromo(selectedPromo)}
                  className="w-full shimmer-btn brand-glow bg-[#E50914] hover:bg-[#C10711] text-white font-black py-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 mt-2 cursor-pointer shadow-xl"
                >
                  <Tag className="w-4 h-4" />
                  <span>이 계산서로 즉시 구독 진행</span>
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
