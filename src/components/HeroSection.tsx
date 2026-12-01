import React, { useState } from 'react';
import { ArrowRight, MapPin, CheckCircle, QrCode, Sparkles, User, Dumbbell, Zap } from 'lucide-react';
import { playGateBeep } from '../utils/sound';
import { ScrollReveal } from './ScrollReveal';

interface HeroSectionProps {
  onOpenSubscribe: () => void;
  onOpenPass: () => void;
  onScrollToPromotions: () => void;
  onOpenTrainers: () => void;
  onOpenBranchFinder: () => void;
  onOpenAppShowcase: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenSubscribe,
  onOpenPass,
  onScrollToPromotions,
  onOpenTrainers,
  onOpenBranchFinder,
  onOpenAppShowcase,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanCount, setScanCount] = useState(14);
  const [scanFeedback, setScanFeedback] = useState<string | null>(null);

  const handleSimulateScan = () => {
    setIsScanning(true);
    playGateBeep();
    setScanFeedback('스피드 게이트가 열렸습니다! (삐-빅)');
    setScanCount((prev) => prev + 1);

    setTimeout(() => {
      setIsScanning(false);
      setTimeout(() => setScanFeedback(null), 3000);
    }, 1200);
  };

  return (
    <section className="relative min-h-[92vh] pt-40 sm:pt-48 pb-28 sm:pb-36 flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/60 via-[#121214] to-[#121214]">
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-[#E50914]/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero background image with overlay (WebP optimized) */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none bg-cover bg-center mix-blend-luminosity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&fm=webp&w=1920&q=75')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#121214]/60 via-[#121214]/90 to-[#121214] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-[#E50914]/40 text-[#E50914] text-xs sm:text-sm font-semibold tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
                  <span>스포애니 2.0 스마트 구독 멤버십</span>
                </div>

                <button
                  onClick={onScrollToPromotions}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-400 text-xs font-bold hover:bg-amber-500/20 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>추석·새해·시즌 특별 프로모션 진행 중</span>
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white break-keep text-balance">
                언제, 어디서나.<br />
                <span className="text-gradient-red">내 일상 속에 스포애니.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.3}>
              <p className="text-base sm:text-lg lg:text-xl text-zinc-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                전국 100여 개 직영 지점 무제한 교차 이용 | 약정 부담 없는 월 정기 구독<br className="hidden sm:inline" />
                스마트폰 모바일 출입증 하나로 운동을 내 삶의 가장 자유로운 루틴으로 만드세요.
              </p>
            </ScrollReveal>

            {/* Main CTAs with Shimmer feedback */}
            <ScrollReveal direction="up" delay={0.4}>
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  onClick={onOpenSubscribe}
                  className="w-full sm:w-auto shimmer-btn brand-glow bg-[#E50914] hover:bg-[#C10711] text-white font-black px-8 py-4.5 rounded-2xl shadow-xl transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 text-base flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>지금 1초 만에 시작하기</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenTrainers}
                  className="w-full sm:w-auto glass-card hover:bg-white/10 text-white font-bold px-6 py-4.5 rounded-2xl border border-white/15 transition-all duration-300 text-sm sm:text-base flex items-center justify-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Dumbbell className="w-4 h-4 text-[#E50914]" />
                  <span>트레이너 스타일 매칭·익명 리뷰</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenBranchFinder}
                  className="w-full sm:w-auto glass-card hover:bg-white/10 text-zinc-200 font-semibold px-6 py-4.5 rounded-2xl border border-white/15 transition-all duration-300 text-sm sm:text-base flex items-center justify-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-[#E50914]" />
                  <span>내 주변 지점 찾기</span>
                </button>
              </div>
            </ScrollReveal>

            {/* Trust indicators */}
            <ScrollReveal direction="up" delay={0.5}>
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-zinc-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#E50914]" />
                  <span>위약금 ZERO 해지 자유</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#E50914]" />
                  <span>전 지점 타월/샤워실 무료</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#E50914]" />
                  <span>시즌 프로모션 첫 달 반값 / 3+1</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Interactive Phone Screen Mockup */}
          <div className="lg:col-span-5 relative flex justify-center">
            <ScrollReveal direction="left" delay={0.3}>
              <div className="relative w-full max-w-[340px] sm:max-w-[370px] aspect-[9/18.5] glass-card-premium rounded-[44px] p-4.5 shadow-2xl border-white/20 overflow-hidden transform lg:rotate-1 hover:rotate-0 transition-all duration-500 brand-glow">
              {/* Dynamic Phone Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-5 bg-black/90 rounded-full z-20 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-zinc-800 mr-4" />
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Phone Content Screen */}
              <div className="w-full h-full bg-[#18181C] rounded-[34px] pt-11 px-5 pb-5 flex flex-col justify-between relative overflow-hidden text-left border border-white/5">
                
                {/* App Header */}
                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <div>
                    <div className="text-[10px] text-zinc-400 tracking-wider">SPOANY SMART APP</div>
                    <div className="text-sm font-bold text-white flex items-center gap-1.5">
                      <span>김스포 님</span>
                      <span className="bg-[#E50914]/25 text-[#E50914] text-[9px] px-1.5 py-0.2 rounded font-bold border border-[#E50914]/40">
                        SMART VIP
                      </span>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#E50914]/20 flex items-center justify-center text-[#E50914] text-xs border border-[#E50914]/30">
                    <User className="w-4 h-4" />
                  </div>
                </div>

                {/* Barcode Access Section with live scan simulator */}
                <div className="my-auto bg-gradient-to-br from-[#1E1E22] to-zinc-900 p-4 rounded-2xl border border-white/10 text-center space-y-3 relative overflow-hidden group">
                  {/* Laser scan line effect during scan */}
                  {isScanning && (
                    <div className="absolute inset-x-0 h-1 bg-[#E50914] shadow-[0_0_15px_#E50914] animate-scan z-10" />
                  )}

                  <div className="text-xs text-zinc-300 font-medium flex items-center justify-center gap-1.5">
                    <QrCode className="w-3.5 h-3.5 text-[#E50914]" />
                    <span className="font-semibold">전국 직영 지점 모바일 스마트 출입증</span>
                  </div>

                  {/* Barcode Visual */}
                  <div className="bg-white p-3 rounded-xl flex flex-col items-center justify-center space-y-1.5 shadow-inner">
                    <div className="flex space-x-1 h-11 items-center">
                      <div className="w-1 h-full bg-black" />
                      <div className="w-2.5 h-full bg-black" />
                      <div className="w-0.5 h-full bg-black" />
                      <div className="w-3 h-full bg-black" />
                      <div className="w-1.5 h-full bg-black" />
                      <div className="w-1 h-full bg-black" />
                      <div className="w-2.5 h-full bg-black" />
                      <div className="w-0.5 h-full bg-black" />
                      <div className="w-2 h-full bg-black" />
                      <div className="w-1 h-full bg-black" />
                      <div className="w-3 h-full bg-black" />
                      <div className="w-1.5 h-full bg-black" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-zinc-800 font-bold">
                      SPO-2026-9901
                    </span>
                  </div>

                  {/* Scan Status & Trigger Button */}
                  <div className="space-y-2">
                    <div className="text-[11px] text-emerald-400 font-medium flex items-center justify-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{isScanning ? '출입 승인 중...' : '실시간 스피드 게이트 태깅 대기'}</span>
                    </div>

                    <button
                      onClick={handleSimulateScan}
                      disabled={isScanning}
                      className="w-full bg-[#E50914]/20 hover:bg-[#E50914]/30 border border-[#E50914]/50 text-white text-xs font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-[#E50914]" />
                      <span>출입 게이트 태깅 시뮬레이션</span>
                    </button>

                    {scanFeedback && (
                      <div className="text-[10px] text-emerald-400 font-bold bg-emerald-950/40 py-1 rounded border border-emerald-500/30 text-center animate-fade-in">
                        {scanFeedback}
                      </div>
                    )}
                  </div>
                </div>

                {/* Workout Status Widget */}
                <div className="grid grid-cols-2 gap-2 text-left mb-2">
                  <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                    <div className="text-[10px] text-zinc-400">이번 달 출석 일수</div>
                    <div className="text-base font-black text-white flex items-baseline gap-1">
                      <span>{scanCount}회</span>
                      <span className="text-[10px] text-emerald-400 font-bold">▲ 3회</span>
                    </div>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                    <div className="text-[10px] text-zinc-400">최근 이용 지점</div>
                    <div className="text-xs font-bold text-white truncate">강남역점 24H</div>
                    <div className="text-[9px] text-zinc-500 truncate">사우나/GX 포함</div>
                  </div>
                </div>

                {/* App Bottom Mini Bar */}
                <div className="flex justify-around pt-2 text-zinc-500 text-[10px] border-t border-white/10">
                  <div className="text-[#E50914] font-bold flex flex-col items-center">
                    <Dumbbell className="w-3.5 h-3.5 mb-0.5" />
                    <span>홈</span>
                  </div>
                  <div
                    onClick={onOpenPass}
                    className="hover:text-white cursor-pointer flex flex-col items-center"
                  >
                    <QrCode className="w-3.5 h-3.5 mb-0.5" />
                    <span>출입증</span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenBranchFinder}
                    className="hover:text-white flex flex-col items-center cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 mb-0.5" />
                    <span>지점</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAppShowcase}
                    className="hover:text-white flex flex-col items-center cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5 mb-0.5" />
                    <span>MY</span>
                  </button>
                </div>

              </div>
            </div>
          </ScrollReveal>
        </div>

        </div>
      </div>
    </section>
  );
};
