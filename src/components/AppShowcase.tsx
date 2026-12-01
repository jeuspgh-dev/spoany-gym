import React, { useState } from 'react';
import { FITNESS_CLASSES } from '../data/classes';
import { FitnessClass } from '../types';
import {
  QrCode,
  Activity,
  CalendarCheck2,
  Wifi,
  ChevronRight,
  Sparkles,
  Zap,
  CheckCircle,
  Clock,
  User,
} from 'lucide-react';
import { playGateBeep, playSuccessChime } from '../utils/sound';

interface AppShowcaseProps {
  onShowToast: (title: string, msg: string) => void;
}

export const AppShowcase: React.FC<AppShowcaseProps> = ({ onShowToast }) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [classes, setClasses] = useState<FitnessClass[]>(FITNESS_CLASSES);
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);

  const handleGateScan = () => {
    setIsScanning(true);
    playGateBeep();
    setScanMessage('강남역점 스피드게이트 통과 승인되었습니다 (1초 출입)');

    setTimeout(() => {
      setIsScanning(false);
      setTimeout(() => setScanMessage(null), 3000);
    }, 1200);
  };

  const toggleBookClass = (classItem: FitnessClass) => {
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id === classItem.id) {
          const newStatus = !cls.isBooked;
          if (newStatus) {
            playSuccessChime();
            onShowToast(
              'GX 수업 예약이 완료되었습니다!',
              `[${cls.name}] ${cls.time} (${cls.branchName})`
            );
          } else {
            onShowToast('예약이 취소되었습니다.', `[${cls.name}] 예약이 정상 취소되었습니다.`);
          }
          return {
            ...cls,
            isBooked: newStatus,
            enrolled: newStatus ? cls.enrolled + 1 : Math.max(0, cls.enrolled - 1),
          };
        }
        return cls;
      })
    );
  };

  return (
    <section
      id="app-experience"
      className="py-28 sm:py-36 bg-zinc-950/80 border-t border-white/5 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: App Features Accordion / Tabs */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.2em] text-[#E50914]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SPOANY SMART APP 2.0</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                운동 시작의 모든 순간,<br />
                <span className="text-gradient-red">스마트한 모바일 앱 하나로</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base">
                카드 소지 없이 스마트폰 바코드 출입부터 인바디 정밀 분석, GX/PT 실시간 예약까지 한곳에서 관리하세요.
              </p>
            </div>

            {/* Interactive Feature Tabs */}
            <div className="space-y-3.5">
              {[
                {
                  id: 0,
                  num: '01',
                  icon: QrCode,
                  title: '스마트 바코드 1초 비대면 출입',
                  desc: '지갑 없이도 스마트폰만 가져다 대면 전국 100여 개 지점 스피드게이트 즉시 통과',
                },
                {
                  id: 1,
                  num: '02',
                  icon: Activity,
                  title: 'InBody 측정 데이터 자동 리포트',
                  desc: '체성분 검사 즉시 앱으로 전송되어 골격근량과 체지방률 변화를 그래프로 자동 추적',
                },
                {
                  id: 2,
                  num: '03',
                  icon: CalendarCheck2,
                  title: 'GX 수업 & 1:1 PT 모바일 원터치 예약',
                  desc: '요가, 줌바, 필라테스 타임테이블 확인 및 터치 한 번으로 잔여석 실시간 예약/취소',
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <div
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      isActive
                        ? 'glass-card border-[#E50914]/50 shadow-glow bg-[#E50914]/10'
                        : 'glass-card border-white/5 opacity-70 hover:opacity-100 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${
                          isActive
                            ? 'bg-[#E50914] text-white shadow-md'
                            : 'bg-white/5 text-zinc-400'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-base">{tab.title}</h4>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{tab.desc}</p>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isActive ? 'text-[#E50914] translate-x-1' : 'text-zinc-600'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Dynamic Screen Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="glass-card p-6 sm:p-7 rounded-[36px] border border-white/15 w-full max-w-md shadow-2xl relative">
              <div className="flex items-center justify-between text-xs text-zinc-400 pb-4 border-b border-white/10 mb-5">
                <span className="font-bold text-white">SPOANY APP SIMULATOR</span>
                <span className="text-emerald-400 flex items-center gap-1.5 font-medium">
                  <Wifi className="w-3.5 h-3.5" />
                  <span>실시간 연동 상태</span>
                </span>
              </div>

              {/* Tab 0: Smart Barcode Access */}
              {activeTab === 0 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="bg-black/80 p-6 rounded-2xl text-center border border-white/10 space-y-4">
                    <div className="relative inline-block">
                      <QrCode className="w-20 h-20 text-[#E50914] mx-auto animate-pulse" />
                      {isScanning && (
                        <div className="absolute inset-0 bg-[#E50914]/20 rounded-lg border border-[#E50914] animate-ping" />
                      )}
                    </div>
                    <div>
                      <div className="text-base font-bold text-white">
                        스피드게이트 바코드 스캔
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">
                        전국 100개 직영 지점 입구 리더기에 화면을 태그하세요
                      </p>
                    </div>

                    <div className="bg-white p-3 rounded-xl inline-flex flex-col items-center">
                      <div className="flex space-x-1 h-9 items-center">
                        <div className="w-1 h-full bg-black" />
                        <div className="w-2 h-full bg-black" />
                        <div className="w-0.5 h-full bg-black" />
                        <div className="w-2.5 h-full bg-black" />
                        <div className="w-1.5 h-full bg-black" />
                        <div className="w-1 h-full bg-black" />
                        <div className="w-2.5 h-full bg-black" />
                        <div className="w-0.5 h-full bg-black" />
                        <div className="w-2 h-full bg-black" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-zinc-800 tracking-wider">
                        SPO-2026-LIVE
                      </span>
                    </div>

                    <button
                      onClick={handleGateScan}
                      disabled={isScanning}
                      className="w-full bg-[#E50914] hover:bg-[#C10711] text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-glow transition-all cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>{isScanning ? '인식 중...' : '바코드 스캔 테스트 (사운드 지원)'}</span>
                    </button>

                    {scanMessage && (
                      <div className="text-xs text-emerald-400 bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-500/40 text-center font-bold">
                        {scanMessage}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 1: InBody Health Report */}
              {activeTab === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between text-xs pb-1">
                    <span className="text-zinc-400">최근 측정: 2026.11.01 (강남역점)</span>
                    <span className="text-emerald-400 font-bold">골격근량 표준 이상</span>
                  </div>

                  <div className="bg-black/80 p-5 rounded-2xl border border-white/10 space-y-4">
                    {/* Muscle */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-400">골격근량 (Skeletal Muscle)</span>
                        <span className="text-white font-bold">
                          34.2kg <span className="text-emerald-400 text-[10px]">▲ 0.8kg</span>
                        </span>
                      </div>
                      <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-[#E50914] h-full w-[74%]" />
                      </div>
                    </div>

                    {/* Body Fat */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-400">체지방률 (Body Fat)</span>
                        <span className="text-white font-bold">
                          15.4% <span className="text-emerald-400 text-[10px]">▼ 1.2%</span>
                        </span>
                      </div>
                      <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-400 h-full w-[46%]" />
                      </div>
                    </div>

                    {/* Weight & BMI */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                      <div className="bg-white/5 p-2.5 rounded-xl">
                        <span className="text-zinc-500 text-[10px] block">현재 체중</span>
                        <span className="text-sm font-bold text-white">72.4kg</span>
                      </div>
                      <div className="bg-white/5 p-2.5 rounded-xl">
                        <span className="text-zinc-500 text-[10px] block">신체 점수</span>
                        <span className="text-sm font-bold text-amber-400">84점 (매우 우수)</span>
                      </div>
                    </div>

                    <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl text-[11px] text-amber-300 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        AI 코칭: 상체 골격근량이 2주 연속 상승 중입니다. 하체 루틴 빈도를 주 2회로 늘리면 더욱 균형 잡힌 바디라인이 완성됩니다.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Live Class Booking */}
              {activeTab === 2 && (
                <div className="space-y-3 animate-fade-in">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>실시간 스케줄 (원터치 즉시 예약)</span>
                    <span className="text-[#E50914] font-bold">스마트 멤버십 전원 무료</span>
                  </div>

                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                    {classes.map((cls) => {
                      const isFull = cls.enrolled >= cls.capacity && !cls.isBooked;
                      return (
                        <div
                          key={cls.id}
                          className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                            cls.isBooked
                              ? 'bg-emerald-950/40 border-emerald-500/50'
                              : 'bg-black/60 border-white/5 hover:border-white/20'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] bg-white/10 text-zinc-300 px-2 py-0.5 rounded font-medium">
                                {cls.category}
                              </span>
                              <span className="text-xs font-bold text-white">{cls.name}</span>
                            </div>
                            <div className="text-[11px] text-zinc-400 flex items-center gap-2">
                              <span>{cls.time}</span>
                              <span>·</span>
                              <span>{cls.instructor}</span>
                            </div>
                            <div className="text-[10px] text-zinc-500">{cls.branchName}</div>
                          </div>

                          <div className="text-right shrink-0">
                            <div className="text-[10px] text-zinc-400 mb-1">
                              잔여 {cls.capacity - cls.enrolled}석 / 총 {cls.capacity}석
                            </div>
                            <button
                              onClick={() => toggleBookClass(cls)}
                              disabled={isFull}
                              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                                cls.isBooked
                                  ? 'bg-emerald-500 text-black hover:bg-emerald-400'
                                  : isFull
                                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                                  : 'bg-[#E50914] hover:bg-[#C10711] text-white shadow-sm'
                              }`}
                            >
                              {cls.isBooked ? '예약 완료 (취소)' : isFull ? '마감' : '예약하기'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
