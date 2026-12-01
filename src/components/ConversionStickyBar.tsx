import React, { useState, useEffect } from 'react';
import { Promotion, MemberPass } from '../types';
import { Sparkles, QrCode, ArrowRight, Clock, ShieldCheck, Flame, X, ChevronUp } from 'lucide-react';

interface ConversionStickyBarProps {
  activePromo: Promotion;
  hasPass: boolean;
  activePass: MemberPass | null;
  onOpenSubscribe: () => void;
  onOpenPass: () => void;
}

export const ConversionStickyBar: React.FC<ConversionStickyBarProps> = ({
  activePromo,
  hasPass,
  activePass,
  onOpenSubscribe,
  onOpenPass,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktopMinimized, setIsDesktopMinimized] = useState(false);

  // Show sticky bars only when user scrolls down past hero
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 280) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* 1. Mobile Fixed Bottom Sticky Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#121214]/98 backdrop-blur-2xl border-t border-white/20 p-3 px-4 shadow-[0_-10px_30px_rgba(0,0,0,0.8)] animate-in slide-in-from-bottom-5 duration-300 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between gap-3">
          {/* Discount & Price Value Proposition */}
          <div className="pl-1 space-y-0.5 overflow-hidden">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.2 rounded-full bg-[#E50914]/25 text-[#E50914] text-[10px] font-black border border-[#E50914]/40">
                <Flame className="w-3 h-3 text-[#E50914] animate-pulse" />
                <span>첫 달 50% 할인</span>
              </span>
              <span className="text-[10px] text-amber-400 font-bold truncate">
                {activePromo.badge}
              </span>
            </div>
            <div className="text-xs font-black text-white flex items-baseline gap-1">
              <span>스마트 멤버십</span>
              <span className="text-[#E50914] text-sm">월 24,500원~</span>
              <span className="text-[10px] text-zinc-400 font-normal">(위약금 0원)</span>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {hasPass && (
              <button
                onClick={onOpenPass}
                className="p-2.5 rounded-xl bg-white/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center cursor-pointer"
                title="내 출입증"
              >
                <QrCode className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={onOpenSubscribe}
              className="shimmer-btn brand-glow bg-gradient-to-r from-[#E50914] to-[#C10711] hover:brightness-110 text-white font-black text-xs sm:text-sm px-4 sm:px-5 py-3 rounded-xl cursor-pointer transition-all flex items-center gap-1.5 transform active:scale-95 shadow-lg"
            >
              <span>첫 달 50% 할인받아 구독하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Desktop Floating Sticky Conversion Card (Bottom-Right) */}
      <div className="hidden lg:block fixed bottom-6 right-6 z-40 animate-in slide-in-from-bottom-8 duration-300">
        {!isDesktopMinimized ? (
          <div className="glass-card-premium rounded-2xl p-4.5 border border-[#E50914]/50 shadow-2xl bg-[#141418]/95 backdrop-blur-2xl max-w-sm space-y-3 relative group brand-glow">
            {/* Close / Minimize button */}
            <button
              onClick={() => setIsDesktopMinimized(true)}
              className="absolute top-2.5 right-2.5 text-zinc-500 hover:text-white p-1 rounded-full cursor-pointer transition-colors"
              title="축소하기"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Header with Live Ticker */}
            <div className="flex items-center gap-2 pr-6">
              <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
              <span className="text-[11px] font-black text-[#E50914] uppercase tracking-wider">
                실시간 선착순 프로모션 진행 중
              </span>
            </div>

            {/* Headline */}
            <div>
              <div className="text-sm font-black text-white flex items-center gap-1.5">
                <span>첫 달 50% 할인 받아 지금 시작하세요</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                전국 100여 개 지점 무제한 | 월 24,500원부터 위약금 제로
              </p>
            </div>

            {/* Buttons */}
            <div className="pt-1 flex items-center gap-2">
              <button
                onClick={onOpenSubscribe}
                className="flex-1 shimmer-btn brand-glow bg-[#E50914] hover:bg-[#C10711] text-white font-black py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg"
              >
                <span>50% 할인 구독 신청</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {hasPass && (
                <button
                  onClick={onOpenPass}
                  className="glass-card hover:bg-white/10 text-emerald-400 border border-emerald-500/30 p-2.5 rounded-xl cursor-pointer"
                  title="내 스마트 출입증"
                >
                  <QrCode className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Minimized pill state for desktop */
          <button
            onClick={() => setIsDesktopMinimized(false)}
            className="glass-card hover:border-[#E50914] bg-[#141418]/95 text-white p-3 px-4 rounded-full border border-white/20 shadow-2xl flex items-center gap-2 text-xs font-bold cursor-pointer transition-all transform hover:scale-105"
          >
            <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
            <Flame className="w-4 h-4 text-[#E50914]" />
            <span>첫 달 50% 할인 구독</span>
            <ChevronUp className="w-3.5 h-3.5 text-zinc-400" />
          </button>
        )}
      </div>
    </>
  );
};
