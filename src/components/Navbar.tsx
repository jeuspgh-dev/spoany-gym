import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, QrCode, Sparkles, Users, Home } from 'lucide-react';
import { AppPage, MemberPass, Promotion } from '../types';
import { PromoTopBanner } from './PromoTopBanner';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  onOpenSubscribe: (promo?: Promotion) => void;
  onOpenPass: () => void;
  hasPass: boolean;
  activePass: MemberPass | null;
  onSelectPromo: (promo: Promotion) => void;
}

const NAV_ITEMS: { id: AppPage; label: string; mobileLabel: string; hash: string }[] = [
  { id: 'promotions', label: '시즌 프로모션', mobileLabel: '시즌 프로모션 허브 (추석·새해·여름)', hash: '#promotions-hub' },
  { id: 'why-spoany', label: '서비스 소개', mobileLabel: '서비스 소개', hash: '#why-spoany' },
  { id: 'transformations', label: '비포&애프터', mobileLabel: '비포&애프터', hash: '#transformations' },
  { id: 'pricing', label: '구독 요금제', mobileLabel: '구독 요금제', hash: '#pricing' },
  { id: 'branch-finder', label: '지점 찾기', mobileLabel: '지점 찾기', hash: '#branch-finder' },
  { id: 'trainers', label: '트레이너 매칭·리뷰', mobileLabel: '트레이너 스타일 매칭 & 익명 리뷰', hash: '#trainers' },
  { id: 'social-proof', label: '#오운완', mobileLabel: '#오운완 실시간 챌린지 피드', hash: '#social-proof' },
  { id: 'app-experience', label: '스마트 앱', mobileLabel: '스마트 앱 안내', hash: '#app-experience' },
  { id: 'faq', label: 'FAQ·공지', mobileLabel: '공지사항 & FAQ', hash: '#faq' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenSubscribe,
  onOpenPass,
  hasPass,
  activePass,
  onSelectPromo,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, page: AppPage) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#121214]/95 backdrop-blur-md shadow-lg border-b border-white/10'
          : 'bg-[#121214]/85 backdrop-blur-sm'
      }`}
    >
      {/* 1. Main Top Bar: SPOANY Brand & GNB */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          {/* Logo -> Home */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2 group shrink-0 whitespace-nowrap"
          >
            <span className="font-poppins font-black text-2xl tracking-wider text-white">
              SPO<span className="text-[#E50914]">ANY</span>
            </span>
            <span className="bg-[#E50914]/20 text-[#E50914] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#E50914]/30 tracking-widest uppercase">
              Sub
            </span>
          </a>

          {/* Desktop Nav Links (xl+): All 9 pages in exact requested sequence */}
          <nav className="hidden xl:flex items-center space-x-3 text-[12.5px] font-medium text-zinc-300">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;

              if (item.id === 'promotions') {
                return (
                  <a
                    key={item.id}
                    href={item.hash}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`transition-colors flex items-center gap-1 font-semibold whitespace-nowrap shrink-0 px-2 py-1 rounded-lg ${
                      isActive
                        ? 'text-amber-300 bg-amber-500/15 border border-amber-500/40'
                        : 'text-amber-400 hover:text-amber-300'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span>{item.label}</span>
                  </a>
                );
              }

              if (item.id === 'trainers') {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer px-2.5 py-1 rounded-full border ${
                      isActive
                        ? 'bg-[#E50914]/20 border-[#E50914]/60 text-white font-bold'
                        : 'border-white/10 bg-white/5 text-zinc-100 hover:border-[#E50914]/50 hover:text-white font-semibold'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5 text-[#E50914]" />
                    <span>{item.label}</span>
                  </button>
                );
              }

              if (item.id === 'social-proof') {
                return (
                  <a
                    key={item.id}
                    href={item.hash}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`transition-colors flex items-center gap-0.5 whitespace-nowrap shrink-0 px-2 py-1 rounded-lg ${
                      isActive
                        ? 'text-white font-bold bg-white/10 border border-white/15'
                        : 'hover:text-[#E50914]'
                    }`}
                  >
                    <span className="text-[#E50914] font-bold">#</span>오운완
                  </a>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.hash}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`transition-colors whitespace-nowrap shrink-0 px-2 py-1 rounded-lg ${
                    isActive
                      ? 'text-white font-bold bg-white/10 border border-white/15'
                      : 'hover:text-[#E50914]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Compact Scrollable Nav for lg (1024px-1279px) */}
          <nav className="hidden lg:flex xl:hidden items-center gap-2 overflow-x-auto scrollbar-none text-xs font-medium text-zinc-300 max-w-[540px]">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#E50914] text-white font-bold'
                      : item.id === 'promotions'
                      ? 'text-amber-400 font-semibold hover:bg-white/5'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenPass}
              className={`text-xs font-bold px-3.5 py-2.5 rounded-full border transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                hasPass
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/20'
                  : 'bg-white/5 text-zinc-300 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <QrCode className="w-3.5 h-3.5 text-[#E50914]" />
              <span>{hasPass ? '내 스마트 출입증' : '모바일 출입증'}</span>
              {hasPass && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />}
            </button>

            <button
              onClick={() => onOpenSubscribe()}
              className="bg-[#E50914] hover:bg-[#C10711] text-white font-bold px-4 sm:px-5 py-2.5 rounded-full shadow-glow transition-all duration-300 transform hover:scale-105 text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>구독 시작하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center gap-2">
            <button
              onClick={() => onNavigate('trainers')}
              className={`sm:hidden text-[11px] font-bold px-2.5 py-1.5 rounded-full border whitespace-nowrap cursor-pointer ${
                currentPage === 'trainers'
                  ? 'bg-[#E50914] text-white border-[#E50914]'
                  : 'bg-white/5 text-zinc-200 border-white/15'
              }`}
            >
              트레이너 리뷰
            </button>

            <button
              onClick={onOpenPass}
              className="p-2 text-zinc-300 hover:text-white cursor-pointer"
              title="모바일 출입증"
            >
              <QrCode className="w-5 h-5 text-[#E50914]" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-zinc-300 hover:text-white focus:outline-none p-2 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Directly Below SPOANY: 선착순 마감 프로모션 Ticker Bar */}
      <PromoTopBanner
        onSelectPromo={onSelectPromo}
        onOpenSubscribe={onOpenSubscribe}
      />

      {/* Mobile Drawer Menu: All 10 separated pages in order */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#1E1E22]/98 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6 space-y-1.5 animate-in fade-in slide-in-from-top-4 duration-200 max-h-[75vh] overflow-y-auto">
          <button
            type="button"
            onClick={(e) => handleNavClick(e, 'home')}
            className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-bold cursor-pointer ${
              currentPage === 'home'
                ? 'bg-[#E50914] text-white'
                : 'text-zinc-200 hover:bg-white/5'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>홈 (스포애니 2.0 메인)</span>
          </button>

          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;

            if (item.id === 'promotions') {
              return (
                <a
                  key={item.id}
                  href={item.hash}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-bold ${
                    isActive
                      ? 'bg-amber-500 text-black'
                      : 'text-amber-400 bg-amber-500/10 hover:bg-amber-500/20'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{item.mobileLabel}</span>
                </a>
              );
            }

            if (item.id === 'trainers') {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-bold cursor-pointer ${
                    isActive
                      ? 'bg-[#E50914] text-white'
                      : 'bg-[#E50914]/15 text-white border border-[#E50914]/40'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{item.mobileLabel}</span>
                  </span>
                  <span className="text-xs bg-black/30 px-2 py-0.5 rounded-full">NEW</span>
                </button>
              );
            }

            return (
              <a
                key={item.id}
                href={item.hash}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`block px-3 py-2 rounded-lg text-base font-medium ${
                  isActive
                    ? 'bg-white/15 text-white font-bold'
                    : item.id === 'social-proof'
                    ? 'text-amber-300 hover:bg-white/5'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.mobileLabel}
              </a>
            );
          })}

          <div className="pt-3 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPass();
              }}
              className="w-full glass-card hover:bg-white/10 text-white font-bold py-3 rounded-xl border border-white/15 flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-[#E50914]" />
              <span>{hasPass ? `출입증 (${activePass?.memberName} 님)` : '스마트 모바일 출입증 열기'}</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSubscribe();
              }}
              className="w-full bg-[#E50914] hover:bg-[#C10711] text-white font-bold py-3.5 rounded-xl shadow-glow flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <span>구독 시작하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
