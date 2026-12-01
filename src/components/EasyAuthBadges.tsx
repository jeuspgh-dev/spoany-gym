import React from 'react';
import { Zap, ShieldCheck, CreditCard, Lock, Sparkles, CheckCircle2 } from 'lucide-react';
import { EasyAuthMethod } from '../types';

interface EasyAuthBadgesProps {
  onQuickStartWithAuth: (method: EasyAuthMethod) => void;
}

export const EasyAuthBadges: React.FC<EasyAuthBadgesProps> = ({
  onQuickStartWithAuth,
}) => {
  return (
    <div className="mt-8 glass-card rounded-2xl p-6 border border-white/10 bg-gradient-to-r from-zinc-900/90 via-[#1E1E22] to-zinc-900/90 shadow-xl space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Title & Trust Message */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[11px] font-bold border border-amber-500/30">
              <Zap className="w-3 h-3 text-amber-400" />
              <span>1초 간편 시작 & 결제 허들 ZERO</span>
            </span>
            <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>위약금 0원 · 무약정 해지 자유</span>
            </span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white">
            복잡한 서류 작성 없이, <span className="text-[#E50914]">카카오·네이버 1초 간편 가입</span>으로 즉시 시작하세요
          </h4>
          <p className="text-xs text-zinc-400">
            실물 카드 발급 없이 가입 즉시 스마트폰으로 모바일 출입 바코드가 자동 발급됩니다.
          </p>
        </div>

        {/* 1-Click Social Auth Buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Kakao 1-Click */}
          <button
            onClick={() => onQuickStartWithAuth('kakao')}
            className="flex items-center gap-2 bg-[#FEE500] hover:bg-[#FADA0A] text-[#191919] font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all transform hover:scale-[1.02] cursor-pointer"
          >
            {/* Kakao Speech Bubble SVG */}
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 3C6.477 3 2 6.477 2 10.768c0 2.704 1.785 5.08 4.492 6.438l-1.144 4.195c-.104.381.332.68.651.465l5.011-3.321c.325.032.656.049.99.049 5.523 0 10-3.477 10-7.768C22 6.477 17.523 3 12 3z" />
            </svg>
            <span>카카오 1초 가입</span>
          </button>

          {/* Naver 1-Click */}
          <button
            onClick={() => onQuickStartWithAuth('naver')}
            className="flex items-center gap-2 bg-[#03C75A] hover:bg-[#02b350] text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all transform hover:scale-[1.02] cursor-pointer"
          >
            {/* Naver 'N' SVG */}
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M16.273 12.845L7.37 0H0v24h7.727V11.155L16.63 24H24V0h-7.727v12.845z" />
            </svg>
            <span>네이버 1초 가입</span>
          </button>
        </div>
      </div>

      {/* Payment Methods Badges Row */}
      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-zinc-400">
          <CreditCard className="w-3.5 h-3.5 text-zinc-300" />
          <span className="font-medium text-zinc-300">간편 결제 지원:</span>
        </div>

        {/* Payment Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {/* KakaoPay */}
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-zinc-200 font-semibold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#FEE500]" />
            <span>카카오페이</span>
          </span>

          {/* TossPay */}
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-zinc-200 font-semibold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#0064FF]" />
            <span>토스페이</span>
          </span>

          {/* NaverPay */}
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-zinc-200 font-semibold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#03C75A]" />
            <span>네이버페이</span>
          </span>

          {/* Card / SamsungPay */}
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-zinc-300 text-[11px]">
            <span>국내 모든 카드사 무이자 할부</span>
          </span>

          <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px] font-medium ml-1">
            <Lock className="w-3 h-3" />
            <span>256bit 금융 보안 암호화</span>
          </span>
        </div>
      </div>
    </div>
  );
};
