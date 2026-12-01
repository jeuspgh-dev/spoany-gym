import React, { useState, useRef } from 'react';
import {
  ArrowRight,
  Trophy,
  TrendingDown,
  TrendingUp,
  Sparkles,
  SlidersHorizontal,
  Flame,
  Zap,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface TransformationGalleryProps {
  onOpenSubscribe: () => void;
}

export const TransformationGallery: React.FC<TransformationGalleryProps> = ({
  onOpenSubscribe,
}) => {
  // Slider position (0: full before, 100: full after)
  const [slider1Pos, setSlider1Pos] = useState(65);
  const [slider2Pos, setSlider2Pos] = useState(65);
  const [isDragging1, setIsDragging1] = useState(false);
  const [isDragging2, setIsDragging2] = useState(false);

  // Dynamic real-time interpolated values with count-up effect
  // Story 1: Weight 84kg -> 72kg, Fat 26% -> 12%
  const currentWeight1 = (84.0 - (84.0 - 72.0) * (slider1Pos / 100)).toFixed(1);
  const currentFat1 = (26.0 - (26.0 - 12.0) * (slider1Pos / 100)).toFixed(1);

  // Story 2: Fat 29.5% -> 19.8%, Muscle 29.2kg -> 33.0kg
  const currentFat2 = (29.5 - (29.5 - 19.8) * (slider2Pos / 100)).toFixed(1);
  const currentMuscle2 = (29.2 + (33.0 - 29.2) * (slider2Pos / 100)).toFixed(1);

  const containerRef1 = useRef<HTMLDivElement>(null);
  const containerRef2 = useRef<HTMLDivElement>(null);

  const updateSlider1 = (clientX: number) => {
    if (!containerRef1.current) return;
    const rect = containerRef1.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSlider1Pos(Math.round((x / rect.width) * 100));
  };

  const updateSlider2 = (clientX: number) => {
    if (!containerRef2.current) return;
    const rect = containerRef2.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSlider2Pos(Math.round((x / rect.width) * 100));
  };

  return (
    <section
      id="transformations"
      className="py-28 sm:py-36 bg-zinc-950/90 relative border-t border-white/5 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#E50914]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title with High Contrast Typography Anchor */}
        <ScrollReveal>
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E50914]/15 border border-[#E50914]/40 text-[#E50914] text-xs font-black uppercase tracking-[0.2em] shadow-sm">
              <Trophy className="w-3.5 h-3.5" />
              <span>REAL TRANSFORMATION STORIES</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white leading-[1.15] tracking-tight">
              스포애니와 함께한<br />
              <span className="text-gradient-red">확실하게 체감되는 비포 & 애프터</span>
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              실제 스포애니 직영 지점 회원님들의 놀라운 체형 변화 결과를 직접 슬라이더로 확인해보세요.
              터치 드래그 시 실시간 인바디 수치가 카운트업 됩니다.
            </p>
          </div>
        </ScrollReveal>

        {/* Transformation Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          
          {/* Story 1: 직장인 김민준 님 (16주 감량 & 벌크업) */}
          <ScrollReveal delay={0.1}>
            <div className="glass-card rounded-3xl p-6 sm:p-7 border-[#E50914]/40 hover:border-[#E50914]/70 transition-all flex flex-col justify-between space-y-6 relative brand-glow">
              {/* Highlight Tag */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#E50914] text-white text-[11px] font-black px-4 py-1 rounded-full uppercase tracking-wider z-20 shadow-md flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-300" />
                <span>16주 체지방 감량 & 벌크업</span>
              </div>

              {/* Interactive Before & After Comparison Slider */}
              <div className="space-y-3 pt-2">
                <div
                  ref={containerRef1}
                  className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden select-none shadow-2xl border border-white/10 group cursor-ew-resize touch-none"
                  onPointerDown={(e) => {
                    setIsDragging1(true);
                    e.currentTarget.setPointerCapture(e.pointerId);
                    updateSlider1(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (isDragging1) updateSlider1(e.clientX);
                  }}
                  onPointerUp={(e) => {
                    setIsDragging1(false);
                    try {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    } catch {}
                  }}
                >
                  {/* AFTER image (Full underneath, WebP format) */}
                  <img
                    src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&fm=webp&w=800&q=80"
                    alt="김민준 님 16주 차 애프터 탄탄한 상체 근육"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* AFTER sleek transparent capsule pill badge */}
                  <span className="absolute top-4 right-4 bg-black/45 backdrop-blur-md border border-white/25 text-white text-xs font-bold px-3.5 py-1.5 rounded-full z-10 shadow-lg flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914]" />
                    <span>AFTER 16주 차</span>
                  </span>

                  {/* BEFORE image (Clipped on top with slider width, WebP format) */}
                  <div
                    className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white shadow-2xl transition-[width] duration-75"
                    style={{ width: `${slider1Pos}%` }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&fm=webp&w=800&q=80"
                      alt="김민준 님 1주 차 비포 복부 지방"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-y-0 left-0 h-full max-w-none object-cover grayscale brightness-90"
                      style={{ width: '100%', minWidth: '420px' }}
                    />
                    {/* BEFORE sleek transparent capsule pill badge */}
                    <span className="absolute top-4 left-4 bg-black/45 backdrop-blur-md border border-white/25 text-zinc-200 text-xs font-medium px-3.5 py-1.5 rounded-full z-10 shadow-lg flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-zinc-400" />
                      <span>BEFORE 1주 차</span>
                    </span>
                  </div>

                  {/* Draggable Handle with SpoAny Red point accent & Active Ripple Wave */}
                  <div
                    className="absolute inset-y-0 w-12 -ml-6 flex items-center justify-center pointer-events-none transition-all z-20"
                    style={{ left: `${slider1Pos}%` }}
                  >
                    {/* Ripple Wave Feedback (Active wave when dragging or resting pulse) */}
                    <div
                      className={`absolute w-12 h-12 rounded-full border-2 border-[#E50914] ${
                        isDragging1 ? 'animate-ripple' : 'animate-ping opacity-40'
                      } pointer-events-none`}
                    />
                    {isDragging1 && (
                      <div className="absolute w-16 h-16 rounded-full bg-[#E50914]/25 animate-pulse pointer-events-none" />
                    )}

                    <div
                      className={`relative w-10 h-10 rounded-full bg-white text-zinc-950 flex items-center justify-center text-xs font-bold border-2 border-[#E50914] shadow-2xl transition-all transform ${
                        isDragging1
                          ? 'scale-115 shadow-[0_0_30px_rgba(229,9,20,0.85)] bg-rose-50'
                          : 'shadow-lg hover:scale-105'
                      }`}
                    >
                      {/* SpoAny Red Accent Point Badge */}
                      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#E50914] border-2 border-white shadow-sm" />
                      <SlidersHorizontal className="w-4 h-4 text-[#E50914]" />
                    </div>
                  </div>
                </div>

                {/* Real-time Count-up Meter Bar */}
                <div className="bg-black/60 p-3.5 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-xs font-bold text-zinc-300">실시간 체성분 추적:</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="text-zinc-300">
                      체중 <strong className="text-white text-sm font-poppins">{currentWeight1}kg</strong>
                    </span>
                    <span className="text-zinc-600">|</span>
                    <span className="text-zinc-300">
                      체지방률 <strong className="text-emerald-400 text-sm font-poppins">{currentFat1}%</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-zinc-400 px-1">
                  <span>◀ 터치 & 드래그하여 전/후 비교</span>
                  <span className="font-mono text-zinc-300">{slider1Pos}% 변화 진행</span>
                </div>
              </div>

              {/* Story Info & Stats */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#E50914] font-bold uppercase tracking-wider">
                      직장인 맞춤 1:1 PT 프로그램
                    </span>
                    <h3 className="text-lg font-black text-white">직장인 김민준 님 (32세)</h3>
                  </div>
                  <span className="bg-[#E50914]/20 text-[#E50914] border border-[#E50914]/40 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <TrendingDown className="w-3.5 h-3.5" />
                    <span>체지방률 26% → 12%</span>
                  </span>
                </div>

                {/* Before & After Numerical Data */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-black/50 p-3.5 rounded-xl border border-white/5">
                  <div className="space-y-1">
                    <span className="text-zinc-500 text-[10px] font-bold">BEFORE (1주 차)</span>
                    <div className="text-zinc-300 font-medium">체중: <strong className="text-white">84.0kg</strong></div>
                    <div className="text-zinc-300 font-medium">체지방률: <strong className="text-white">26.0%</strong></div>
                  </div>
                  <div className="space-y-1 border-l border-white/10 pl-3">
                    <span className="text-[#E50914] font-bold text-[10px]">AFTER (16주 차)</span>
                    <div className="text-white font-medium">
                      체중: <strong className="text-[#E50914]">72.0kg (-12kg)</strong>
                    </div>
                    <div className="text-white font-medium">
                      체지방률: <strong className="text-emerald-400">12.0% (-14%)</strong>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 italic leading-relaxed">
                  "잦은 야근과 회식으로 불었던 복부 지방이 스포애니 강남점 트레이너님의 밀착 식단 코칭과 프리웨이트 루틴 덕분에 단 4개월 만에 선명한 복근으로 바뀌었습니다."
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Story 2: 프리랜서 이수진 님 (12주 체형 교정 & 힙업) */}
          <ScrollReveal delay={0.2}>
            <div className="glass-card rounded-3xl p-6 sm:p-7 border-white/10 hover:border-amber-500/50 transition-all flex flex-col justify-between space-y-6 relative shadow-lg">
              {/* Highlight Tag */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-[11px] font-black px-4 py-1 rounded-full uppercase tracking-wider z-20 shadow-md flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-zinc-950" />
                <span>12주 체형 교정 & 힙업</span>
              </div>

              {/* Interactive Before & After Comparison Slider */}
              <div className="space-y-3 pt-2">
                <div
                  ref={containerRef2}
                  className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden select-none shadow-2xl border border-white/10 group cursor-ew-resize touch-none"
                  onPointerDown={(e) => {
                    setIsDragging2(true);
                    e.currentTarget.setPointerCapture(e.pointerId);
                    updateSlider2(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (isDragging2) updateSlider2(e.clientX);
                  }}
                  onPointerUp={(e) => {
                    setIsDragging2(false);
                    try {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    } catch {}
                  }}
                >
                  {/* AFTER image (WebP format) */}
                  <img
                    src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&fm=webp&w=800&q=80"
                    alt="이수진 님 12주 차 애프터 바른 자세와 탄탄한 라인"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* AFTER sleek transparent capsule pill badge */}
                  <span className="absolute top-4 right-4 bg-black/45 backdrop-blur-md border border-white/25 text-white text-xs font-bold px-3.5 py-1.5 rounded-full z-10 shadow-lg flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B]" />
                    <span>AFTER 12주 차</span>
                  </span>

                  {/* BEFORE image (WebP format) */}
                  <div
                    className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white shadow-2xl transition-[width] duration-75"
                    style={{ width: `${slider2Pos}%` }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&fm=webp&w=800&q=80"
                      alt="이수진 님 1주 차 비포 거북목 자세"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-y-0 left-0 h-full max-w-none object-cover grayscale brightness-90"
                      style={{ width: '100%', minWidth: '420px' }}
                    />
                    {/* BEFORE sleek transparent capsule pill badge */}
                    <span className="absolute top-4 left-4 bg-black/45 backdrop-blur-md border border-white/25 text-zinc-200 text-xs font-medium px-3.5 py-1.5 rounded-full z-10 shadow-lg flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-zinc-400" />
                      <span>BEFORE 1주 차</span>
                    </span>
                  </div>

                  {/* Draggable Handle with Gold/Amber point accent & Active Ripple Wave */}
                  <div
                    className="absolute inset-y-0 w-12 -ml-6 flex items-center justify-center pointer-events-none transition-all z-20"
                    style={{ left: `${slider2Pos}%` }}
                  >
                    <div
                      className={`absolute w-12 h-12 rounded-full border-2 border-amber-500 ${
                        isDragging2 ? 'animate-ripple' : 'animate-ping opacity-40'
                      } pointer-events-none`}
                    />
                    {isDragging2 && (
                      <div className="absolute w-16 h-16 rounded-full bg-amber-500/25 animate-pulse pointer-events-none" />
                    )}

                    <div
                      className={`relative w-10 h-10 rounded-full bg-white text-zinc-950 flex items-center justify-center text-xs font-bold border-2 border-amber-500 shadow-2xl transition-all transform ${
                        isDragging2
                          ? 'scale-115 shadow-[0_0_30px_rgba(254,240,138,0.9)] bg-amber-50'
                          : 'shadow-lg hover:scale-105'
                      }`}
                    >
                      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-500 border-2 border-white shadow-sm" />
                      <SlidersHorizontal className="w-4 h-4 text-amber-500" />
                    </div>
                  </div>
                </div>

                {/* Real-time Count-up Meter Bar */}
                <div className="bg-black/60 p-3.5 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs font-bold text-zinc-300">실시간 체성분 추적:</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="text-zinc-300">
                      골격근 <strong className="text-amber-400 text-sm font-poppins">{currentMuscle2}kg</strong>
                    </span>
                    <span className="text-zinc-600">|</span>
                    <span className="text-zinc-300">
                      체지방률 <strong className="text-emerald-400 text-sm font-poppins">{currentFat2}%</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-zinc-400 px-1">
                  <span>◀ 터치 & 드래그하여 전/후 비교</span>
                  <span className="font-mono text-zinc-300">{slider2Pos}% 변화 진행</span>
                </div>
              </div>

              {/* Story Info & Stats */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                      자세 교정 & 필라테스 병행
                    </span>
                    <h3 className="text-lg font-black text-white">프리랜서 이수진 님 (28세)</h3>
                  </div>
                  <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>골격근량 +3.8kg</span>
                  </span>
                </div>

                {/* Before & After Numerical Data */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-black/50 p-3.5 rounded-xl border border-white/5">
                  <div className="space-y-1">
                    <span className="text-zinc-500 text-[10px] font-bold">BEFORE (1주 차)</span>
                    <div className="text-zinc-300 font-medium">체지방률: <strong className="text-white">29.5%</strong></div>
                    <div className="text-zinc-300 font-medium">체형: <strong className="text-white">말린 어깨, 요통</strong></div>
                  </div>
                  <div className="space-y-1 border-l border-white/10 pl-3">
                    <span className="text-amber-400 font-bold text-[10px]">AFTER (12주 차)</span>
                    <div className="text-white font-medium">
                      체지방률: <strong className="text-emerald-400">19.8% (-9.7%)</strong>
                    </div>
                    <div className="text-white font-medium">
                      체형: <strong className="text-amber-400">직각 어깨 & 탄탄라인</strong>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 italic leading-relaxed">
                  "장시간 노트북 작업으로 굽었던 등과 목 통증이 스포애니 기구 필라테스와 웨이트를 함께 하면서 깨끗이 사라지고 11자 복근까지 생겨 삶의 활력을 찾았습니다!"
                </p>
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* Bottom Transformation CTA Callout */}
        <ScrollReveal delay={0.25}>
          <div className="mt-20 glass-card-premium p-8 sm:p-10 rounded-3xl border-[#E50914]/40 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left bg-gradient-to-r from-[#1E1E22] via-zinc-900 to-[#1E1E22] brand-glow">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-amber-400 font-black tracking-wide uppercase">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>당신도 다음 비포&애프터의 주인공이 될 수 있습니다</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                시즌 프로모션 할인 쿠폰과 무료 1:1 PT 체성분 분석으로 시작하세요.
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                전국 100여 개 지점 전문 마스터 트레이너가 당신의 체형에 맞춘 최적의 프로그램을 제안합니다.
              </p>
            </div>
            <button
              onClick={onOpenSubscribe}
              className="shimmer-btn brand-glow bg-[#E50914] hover:bg-[#C10711] text-white font-black px-9 py-4 rounded-2xl text-sm sm:text-base flex items-center gap-2.5 whitespace-nowrap transform hover:-translate-y-1 active:translate-y-0 transition-all duration-200 cursor-pointer shadow-xl shrink-0"
            >
              <span>나의 변화 지금 시작하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
