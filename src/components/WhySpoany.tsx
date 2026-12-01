import React from 'react';
import { Route, ShieldAlert, Smartphone, ChevronRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { AppPage } from '../types';

interface WhySpoanyProps {
  onNavigate?: (page: AppPage) => void;
}

export const WhySpoany: React.FC<WhySpoanyProps> = ({ onNavigate }) => {
  const cards: {
    icon: typeof Route;
    title: string;
    desc: string;
    actionText: string;
    targetPage: AppPage;
    isHighlight: boolean;
  }[] = [
    {
      icon: Route,
      title: '어디서나 자유롭게 (Free Mobility)',
      desc: '평일엔 회사 근처 지점에서, 주말엔 집 앞 지점에서! 스마트 멤버십 하나로 전국 100여 개 직영점을 제약 없이 자유롭게 교차 이용할 수 있습니다.',
      actionText: '전국 지점 안내 보기',
      targetPage: 'branch-finder',
      isHighlight: false,
    },
    {
      icon: ShieldAlert,
      title: '약정·위약금 ZERO (Zero Risk)',
      desc: '1년/2년 단위에 묶이는 비합리적인 계약은 그만. 원하는 기간만큼 1달 단위 정기 결제로 위약금 걱정 없이 언제든 앱에서 일시정지 및 해지하세요.',
      actionText: '구독 정책 자세히 보기',
      targetPage: 'pricing',
      isHighlight: true,
    },
    {
      icon: Smartphone,
      title: '스마트 앱 케어 (Smart Tech)',
      desc: '실물 카드 없는 모바일 바코드 1초 출입은 기본. InBody 체성분 데이터 자동 연동 및 실시간 GX/PT 원터치 예약까지 지능형 라이프를 제공합니다.',
      actionText: '스포애니 앱 기능 탐색',
      targetPage: 'app-experience',
      isHighlight: false,
    },
  ];

  return (
    <section id="why-spoany" className="py-28 sm:py-36 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title with High Contrast Typography Anchor */}
        <ScrollReveal>
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-20">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#E50914]">
              WHY SPOANY
            </h2>
            <p className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              기존 헬스장의 불편함,<br />
              <span className="text-gradient-red">스포애니가 바꿨습니다.</span>
            </p>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              어디에도 없던 스마트하고 자유로운 피트니스 라이프 스타일을 경험하세요.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Glassmorphism Cards with Micro-depth */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <ScrollReveal key={idx} delay={idx * 0.12} className="flex">
                <div
                  className={`w-full glass-card glass-card-hover p-8 sm:p-9 rounded-3xl space-y-6 relative group overflow-hidden flex flex-col justify-between ${
                    card.isHighlight
                      ? 'border-[#E50914]/50 brand-glow bg-gradient-to-b from-[#1E1E22] to-zinc-950'
                      : 'border-white/10'
                  }`}
                >
                  <div className="space-y-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center text-[#E50914] text-2xl group-hover:scale-110 transition-transform shadow-md">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl font-black text-white">{card.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{card.desc}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate(card.targetPage)}
                    className="pt-4 text-xs font-black text-[#E50914] flex items-center gap-1 group-hover:translate-x-1.5 transition-transform cursor-pointer self-start"
                  >
                    <span>{card.actionText}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
