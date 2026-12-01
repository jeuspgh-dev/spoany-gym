import React from 'react';
import { Building2, Users2, Clock, ShieldCheck } from 'lucide-react';

export const LiveStats: React.FC = () => {
  const stats = [
    {
      icon: Building2,
      number: '100+',
      label: '전국 직영 지점 무제한 교차 이용',
      sub: '서울/경기 주요 역세권 어디서나 1초 출입',
    },
    {
      icon: Users2,
      number: '1,200,000+',
      label: '누적 회원수 및 신뢰의 피트니스',
      sub: '대한민국 최다 회원이 선택한 국민 헬스장',
    },
    {
      icon: Clock,
      number: '95%',
      label: '24시간 연중무휴 자유운영 지점 비율',
      sub: '야근 후, 이른 새벽 언제든 운동 루틴 유지',
    },
    {
      icon: ShieldCheck,
      number: 'ZERO',
      label: '약정 및 해지 위약금 제로',
      sub: '원하는 기간만큼 1달 단위 자유 구독',
    },
  ];

  return (
    <section className="border-y border-white/10 bg-[#16161A]/80 backdrop-blur-xl py-16 sm:py-20 relative shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10 text-center">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center space-y-2 ${
                  idx > 0 ? 'pt-4 sm:pt-0 sm:pl-4 lg:pl-6' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center text-[#E50914] mb-1">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-white font-poppins tracking-tight">
                  <span className="text-gradient">{stat.number}</span>
                </div>
                <div className="text-xs sm:text-sm text-zinc-300 font-bold leading-snug">
                  {stat.label}
                </div>
                <div className="text-[11px] text-zinc-500 leading-normal max-w-[200px]">
                  {stat.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
