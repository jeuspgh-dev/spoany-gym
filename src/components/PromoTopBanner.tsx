import React, { useState, useEffect } from 'react';
import { PROMOTIONS } from '../data/promotions';
import { Promotion } from '../types';
import { Sparkles, ArrowRight, Clock, X, Gift } from 'lucide-react';

interface PromoTopBannerProps {
  onSelectPromo: (promo: Promotion) => void;
  onOpenSubscribe: (promo?: Promotion) => void;
}

export const PromoTopBanner: React.FC<PromoTopBannerProps> = ({
  onSelectPromo,
  onOpenSubscribe,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 32,
    seconds: 45,
  });

  const activePromo = PROMOTIONS[currentIdx];

  // Rotate promo every 8 seconds if not interacted
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % PROMOTIONS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  // Countdown timer simulation
  useEffect(() => {
    const countdown = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  if (isDismissed) return null;

  return (
    <div className="w-full bg-gradient-to-r from-zinc-950 via-[#18181D] to-zinc-950 border-t border-b border-white/10 text-xs py-2 px-3 sm:px-6 transition-all shadow-inner">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Seasonal Badge & Promo Title */}
        <div className="flex items-center gap-2.5 overflow-hidden">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E50914]/20 text-[#E50914] font-bold text-[11px] border border-[#E50914]/40 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-ping" />
            {activePromo.badge}
          </span>

          <button
            type="button"
            onClick={() => onSelectPromo(activePromo)}
            className="text-left font-medium text-zinc-200 hover:text-white truncate transition-colors flex items-center gap-1.5 group cursor-pointer"
          >
            <span className="font-bold text-white hidden sm:inline">[{activePromo.title}]</span>
            <span className="text-zinc-300 text-[11px] sm:text-xs truncate">{activePromo.tagline}</span>
            <span className="text-[#E50914] group-hover:translate-x-0.5 transition-transform hidden md:inline font-bold">
              혜택보기 &rarr;
            </span>
          </button>
        </div>

        {/* Right: Countdown & Quick Action */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Live Countdown */}
          <div className="hidden lg:flex items-center gap-1.5 text-zinc-400 bg-black/40 px-2.5 py-1 rounded-md border border-white/5 text-[11px] font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>선착순 마감까지</span>
            <span className="font-bold text-white">
              {String(timeLeft.hours).padStart(2, '0')}:
              {String(timeLeft.minutes).padStart(2, '0')}:
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>

          {/* Quick Apply Button */}
          <button
            onClick={() => onOpenSubscribe(activePromo)}
            className="bg-[#E50914] hover:bg-[#C10711] text-white font-bold px-3 py-1 rounded-full text-[11px] transition-all flex items-center gap-1 shadow-sm whitespace-nowrap cursor-pointer"
          >
            <Gift className="w-3 h-3 text-amber-300" />
            <span className="hidden xs:inline">쿠폰적용</span> 가입
          </button>

          {/* Season Switcher Dots */}
          <div className="hidden sm:flex items-center gap-1">
            {PROMOTIONS.map((promo, idx) => (
              <button
                key={promo.id}
                onClick={() => setCurrentIdx(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIdx ? 'w-4 bg-[#E50914]' : 'w-1.5 bg-zinc-600 hover:bg-zinc-400'
                }`}
                title={promo.title}
              />
            ))}
          </div>

          <button
            onClick={() => setIsDismissed(true)}
            className="text-zinc-500 hover:text-zinc-300 p-1 cursor-pointer transition-colors"
            title="닫기"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
