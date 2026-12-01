import React, { useState } from 'react';
import { PLANS } from '../data/plans';
import { Plan, Promotion, EasyAuthMethod } from '../types';
import { Check, X, CheckCircle, ArrowRight, Sparkles, Tag } from 'lucide-react';
import { EasyAuthBadges } from './EasyAuthBadges';
import { ScrollReveal } from './ScrollReveal';

interface PricingSectionProps {
  onSelectPlan: (plan: Plan, isAnnual: boolean) => void;
  activePromo: Promotion;
  onQuickStartWithAuth: (method: EasyAuthMethod) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPlan,
  activePromo,
  onQuickStartWithAuth,
}) => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-28 sm:py-36 bg-zinc-950/60 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title with High Contrast Typography */}
        <ScrollReveal>
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.2em] text-[#E50914]">
              <Tag className="w-3.5 h-3.5" />
              <span>MEMBERSHIP PLANS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              나에게 딱 맞는<br />
              <span className="text-gradient-red">맞춤 구독 요금제</span>
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              부담 없는 1개 지점 베이직부터 전국 100여 개 지점 무제한 스마트 멤버십까지
            </p>

            {/* Pricing Billing Toggle */}
            <div className="pt-6 flex items-center justify-center gap-4">
              <span
                className={`text-sm transition-colors ${
                  !isAnnual ? 'font-bold text-white' : 'font-medium text-zinc-400'
                }`}
              >
                월 정기 구독
              </span>

              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className="w-14 h-8 bg-[#E50914]/30 border border-[#E50914]/50 rounded-full p-1 relative transition-colors focus:outline-none cursor-pointer"
                aria-label="Toggle Pricing Period"
              >
                <div
                  className={`w-6 h-6 bg-[#E50914] rounded-full shadow-md transform transition-transform duration-300 ${
                    isAnnual ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>

              <span
                className={`text-sm flex items-center gap-1.5 transition-colors ${
                  isAnnual ? 'font-bold text-white' : 'font-medium text-zinc-400'
                }`}
              >
                <span>12개월 연간권</span>
                <span className="bg-[#E50914]/20 text-[#E50914] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#E50914]/40">
                  최대 20% 추가 할인
                </span>
              </span>
            </div>

            {/* Active Promo Notice */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs mt-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>
                현재 <strong>{activePromo.badge}</strong> 쿠폰({activePromo.couponCode}) 적용 가능!
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Pricing Cards Grid with Micro-depth and Brand Glow */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch pt-4">
          {PLANS.map((plan, idx) => {
            const displayPrice = isAnnual ? plan.annualMonthlyPrice : plan.monthlyPrice;
            const isBest = plan.isBest;

            return (
              <ScrollReveal key={plan.id} delay={idx * 0.1} className="flex">
                <div
                  className={`w-full rounded-3xl p-8 flex flex-col justify-between space-y-8 transition-all relative ${
                    isBest
                      ? 'glass-card-premium border-2 border-[#E50914] brand-glow-lg transform lg:-translate-y-4 bg-gradient-to-b from-[#1E1E22] via-zinc-900 to-zinc-950 z-10'
                      : 'glass-card border-white/10 hover:border-white/30 hover:-translate-y-2 duration-300'
                  }`}
                >
                  {/* Recommended Badge with SpoAny Red Glow */}
                  {isBest && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#E50914] text-white text-xs font-black px-4.5 py-1.5 rounded-full uppercase tracking-wider brand-glow shadow-xl flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>BEST RECOMMENDED</span>
                    </div>
                  )}

                  <div className="space-y-6">
                    <div className="flex justify-between items-start pt-1">
                      <div>
                        <h3 className={`font-black text-white ${isBest ? 'text-2xl' : 'text-xl'}`}>
                          {plan.name}
                        </h3>
                        <p
                          className={`text-xs mt-1 ${
                            isBest ? 'text-[#E50914] font-bold' : 'text-zinc-400'
                          }`}
                        >
                          {plan.subtitle}
                        </p>
                      </div>
                      {plan.badge && (
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-bold border ${
                            isBest
                              ? 'bg-[#E50914]/25 text-[#E50914] border-[#E50914]/50'
                              : 'bg-white/5 text-zinc-300 border-white/10'
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl sm:text-4xl font-black text-white font-poppins">
                          {displayPrice.toLocaleString()}
                        </span>
                        <span className="text-sm text-zinc-400">원 / 월</span>
                      </div>
                      <p className="text-[11px] text-zinc-400">
                        {isBest
                          ? '* 첫 달 50% 할인 쿠폰 또는 시즌 3+1 프로모션 대상'
                          : plan.initialFee > 0
                          ? `* 가입비 최초 1회 ${plan.initialFee.toLocaleString()}원 (프로모션 시 면제)`
                          : '* 신규 가입비 0원 전액 면제'}
                      </p>
                    </div>

                    {/* Feature List */}
                    <ul className="space-y-3 pt-4 border-t border-white/10 text-sm">
                      {plan.features.map((f, i) => (
                        <li
                          key={i}
                          className={`flex items-center gap-3 ${
                            isBest ? 'text-zinc-200' : 'text-zinc-300'
                          }`}
                        >
                          {isBest && i === 0 ? (
                            <CheckCircle className="w-4 h-4 text-[#E50914] shrink-0" />
                          ) : (
                            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          <span className={isBest && i === 0 ? 'font-bold text-white' : ''}>
                            {f}
                          </span>
                        </li>
                      ))}

                      {plan.excludedFeatures?.map((ef, i) => (
                        <li key={`ex-${i}`} className="flex items-center gap-3 text-zinc-500 line-through">
                          <X className="w-4 h-4 text-zinc-600 shrink-0" />
                          <span>{ef}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Button with Shimmer & Hover Lift */}
                  <button
                    onClick={() => onSelectPlan(plan, isAnnual)}
                    className={`w-full py-4 rounded-xl font-black transition-all text-sm flex items-center justify-center gap-2 cursor-pointer duration-200 transform hover:-translate-y-1 active:translate-y-0 ${
                      isBest
                        ? 'shimmer-btn brand-glow bg-[#E50914] hover:bg-[#C10711] text-white shadow-xl'
                        : 'glass-card hover:bg-white/15 text-white border border-white/15 shadow-md'
                    }`}
                  >
                    <span>{plan.name} 구독 신청</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* 1-Second Easy Sign-In & Easy Payment Badges */}
        <ScrollReveal delay={0.3}>
          <EasyAuthBadges onQuickStartWithAuth={onQuickStartWithAuth} />
        </ScrollReveal>

      </div>
    </section>
  );
};
