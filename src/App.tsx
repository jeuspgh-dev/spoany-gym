import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LiveStats } from './components/LiveStats';
import { PromotionsSection } from './components/PromotionsSection';
import { WhySpoany } from './components/WhySpoany';
import { TransformationGallery } from './components/TransformationGallery';
import { PricingSection } from './components/PricingSection';
import { BranchFinder } from './components/BranchFinder';
import { SocialProofGallery } from './components/SocialProofGallery';
import { AppShowcase } from './components/AppShowcase';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ConversionStickyBar } from './components/ConversionStickyBar';
import { SubscriptionModal } from './components/SubscriptionModal';
import { DigitalPassModal } from './components/DigitalPassModal';
import { TrainersPage } from './components/TrainersPage';
import { PROMOTIONS } from './data/promotions';
import { PLANS } from './data/plans';
import { BRANCHES } from './data/branches';
import { AppPage, Promotion, Plan, Branch, MemberPass, EasyAuthMethod, Trainer } from './types';
import { CheckCircle2 } from 'lucide-react';

const HASH_TO_PAGE: Record<string, AppPage> = {
  '': 'home',
  '#': 'home',
  '#home': 'home',
  '#promotions-hub': 'promotions',
  '#promotions': 'promotions',
  '#why-spoany': 'why-spoany',
  '#transformations': 'transformations',
  '#pricing': 'pricing',
  '#branch-finder': 'branch-finder',
  '#trainers': 'trainers',
  '#social-proof': 'social-proof',
  '#app-experience': 'app-experience',
  '#faq': 'faq',
};

const PAGE_TO_HASH: Record<AppPage, string> = {
  home: '#',
  promotions: '#promotions-hub',
  'why-spoany': '#why-spoany',
  transformations: '#transformations',
  pricing: '#pricing',
  'branch-finder': '#branch-finder',
  trainers: '#trainers',
  'social-proof': '#social-proof',
  'app-experience': '#app-experience',
  faq: '#faq',
};

function resolvePageFromHash(): AppPage {
  if (typeof window === 'undefined') return 'home';
  return HASH_TO_PAGE[window.location.hash] || 'home';
}

export default function App() {
  // Separated page routing state (only changes via clicks or browser history, never mouse wheel)
  const [currentPage, setCurrentPage] = useState<AppPage>(resolvePageFromHash);

  // Active seasonal promotion (default to Chuseok)
  const [activePromo, setActivePromo] = useState<Promotion>(PROMOTIONS[0]);

  // Modal states
  const [isSubscribeModalOpen, setIsSubscribeModalOpen] = useState(false);
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);

  // Pre-selected parameters for subscription modal
  const [modalPlan, setModalPlan] = useState<Plan>(PLANS[1]);
  const [modalIsAnnual, setModalIsAnnual] = useState(false);
  const [modalPromo, setModalPromo] = useState<Promotion>(PROMOTIONS[0]);
  const [modalBranch, setModalBranch] = useState<Branch>(BRANCHES[0]);
  const [modalAuthMethod, setModalAuthMethod] = useState<EasyAuthMethod>('general');
  const [modalTrainerName, setModalTrainerName] = useState<string | undefined>(undefined);

  // User's active digital pass
  const [activePass, setActivePass] = useState<MemberPass | null>(null);

  // Toast state
  const [toast, setToast] = useState<{ show: boolean; title: string; msg: string }>({
    show: false,
    title: '',
    msg: '',
  });

  // Sync browser back/forward hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(resolvePageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Load saved pass from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('spoany_active_pass');
      if (saved) {
        setActivePass(JSON.parse(saved));
      }
    } catch (e) {
      console.debug('Error reading local pass', e);
    }
  }, []);

  const showToast = (title: string, msg: string) => {
    setToast({ show: true, title, msg });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3800);
  };

  const handleNavigate = (page: AppPage) => {
    setCurrentPage(page);
    const targetHash = PAGE_TO_HASH[page];
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Open subscribe modal with default or targeted parameters
  const handleOpenSubscribe = (promo?: Promotion) => {
    if (promo) {
      setModalPromo(promo);
    } else {
      setModalPromo(activePromo);
    }
    setModalTrainerName(undefined);
    setModalAuthMethod('general');
    setIsSubscribeModalOpen(true);
  };

  const handleSelectPlan = (plan: Plan, isAnnual: boolean) => {
    setModalPlan(plan);
    setModalIsAnnual(isAnnual);
    setModalPromo(activePromo);
    setModalTrainerName(undefined);
    setModalAuthMethod('general');
    setIsSubscribeModalOpen(true);
  };

  const handleSelectBranchForSubscription = (branch: Branch) => {
    setModalBranch(branch);
    setModalPromo(activePromo);
    setModalTrainerName(undefined);
    setModalAuthMethod('general');
    setIsSubscribeModalOpen(true);
  };

  const handleBookTrainer = (trainer: Trainer) => {
    const matchedBranch = BRANCHES.find((b) => b.id === trainer.branchId) || BRANCHES[0];
    setModalBranch(matchedBranch);
    setModalPlan(PLANS[2] || PLANS[1]);
    setModalIsAnnual(false);
    setModalPromo(activePromo);
    setModalTrainerName(`${trainer.name} ${trainer.roleTitle}`);
    setModalAuthMethod('general');
    setIsSubscribeModalOpen(true);
    showToast(
      `${trainer.name} 코치 전담 상담 선택됨`,
      `${matchedBranch.name}에서 1:1 OT 우선 배정 혜택과 함께 신청이 진행됩니다.`
    );
  };

  const handleQuickStartWithAuth = (method: EasyAuthMethod) => {
    setModalAuthMethod(method);
    setModalPromo(activePromo);
    setModalPlan(PLANS[1]);
    setModalTrainerName(undefined);
    setIsSubscribeModalOpen(true);
  };

  const handleApplyPromo = (promo: Promotion) => {
    setActivePromo(promo);
    setModalPromo(promo);
    setModalTrainerName(undefined);
    setModalAuthMethod('general');
    setIsSubscribeModalOpen(true);
  };

  const handlePassCreated = (newPass: MemberPass) => {
    setActivePass(newPass);
    setIsPassModalOpen(true);
  };

  const handleUpdatePass = (updated: MemberPass) => {
    setActivePass(updated);
    try {
      localStorage.setItem('spoany_active_pass', JSON.stringify(updated));
    } catch (e) {
      console.debug('Error updating pass in localStorage', e);
    }
  };

  return (
    <div className="min-h-screen bg-[#121214] text-zinc-100 flex flex-col selection:bg-[#E50914] selection:text-white">
      {/* 1. Main Navigation Bar with SPOANY at the top, and Promo Ticker right below it */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSubscribe={() => handleOpenSubscribe()}
        onOpenPass={() => setIsPassModalOpen(true)}
        hasPass={!!activePass}
        activePass={activePass}
        onSelectPromo={(promo) => {
          setActivePromo(promo);
          handleNavigate('promotions');
        }}
      />

      {/* Main Content Area: Strictly separated pages (click-navigated only, mouse wheel scrolls inside page only) */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection
              onOpenSubscribe={() => handleOpenSubscribe()}
              onOpenPass={() => setIsPassModalOpen(true)}
              onScrollToPromotions={() => handleNavigate('promotions')}
              onOpenTrainers={() => handleNavigate('trainers')}
              onOpenBranchFinder={() => handleNavigate('branch-finder')}
              onOpenAppShowcase={() => handleNavigate('app-experience')}
            />
            <LiveStats />
          </>
        )}

        {currentPage === 'promotions' && (
          <div className="pt-14 sm:pt-16">
            <PromotionsSection
              selectedPromo={activePromo}
              onSelectPromo={setActivePromo}
              onApplyPromo={handleApplyPromo}
              onShowToast={showToast}
            />
          </div>
        )}

        {currentPage === 'why-spoany' && (
          <div className="pt-14 sm:pt-16">
            <WhySpoany onNavigate={handleNavigate} />
          </div>
        )}

        {currentPage === 'transformations' && (
          <div className="pt-14 sm:pt-16">
            <TransformationGallery onOpenSubscribe={() => handleOpenSubscribe()} />
          </div>
        )}

        {currentPage === 'pricing' && (
          <div className="pt-14 sm:pt-16">
            <PricingSection
              onSelectPlan={handleSelectPlan}
              activePromo={activePromo}
              onQuickStartWithAuth={handleQuickStartWithAuth}
            />
          </div>
        )}

        {currentPage === 'branch-finder' && (
          <div className="pt-14 sm:pt-16">
            <BranchFinder
              onSelectBranchForSubscription={handleSelectBranchForSubscription}
              onShowToast={showToast}
            />
          </div>
        )}

        {currentPage === 'trainers' && (
          <TrainersPage
            onBackToHome={() => handleNavigate('home')}
            onBookTrainer={handleBookTrainer}
            onShowToast={showToast}
          />
        )}

        {currentPage === 'social-proof' && (
          <div className="pt-14 sm:pt-16">
            <SocialProofGallery onShowToast={showToast} />
          </div>
        )}

        {currentPage === 'app-experience' && (
          <div className="pt-14 sm:pt-16">
            <AppShowcase onShowToast={showToast} />
          </div>
        )}

        {currentPage === 'faq' && (
          <div className="pt-14 sm:pt-16">
            <FaqSection />
          </div>
        )}
      </main>

      {/* Corporate Footer */}
      <Footer onNavigateHome={() => handleNavigate('home')} />

      {/* Conversion Sticky Bar (Mobile Fixed Bottom Bar & Desktop Floating Widget) */}
      <ConversionStickyBar
        activePromo={activePromo}
        hasPass={!!activePass}
        activePass={activePass}
        onOpenSubscribe={() => handleOpenSubscribe()}
        onOpenPass={() => setIsPassModalOpen(true)}
      />

      {/* Interactive Subscription & Checkout Wizard Modal */}
      <SubscriptionModal
        isOpen={isSubscribeModalOpen}
        onClose={() => setIsSubscribeModalOpen(false)}
        initialPlan={modalPlan}
        initialIsAnnual={modalIsAnnual}
        initialPromo={modalPromo}
        initialBranch={modalBranch}
        initialAuthMethod={modalAuthMethod}
        initialTrainerName={modalTrainerName}
        onPassCreated={handlePassCreated}
        onShowToast={showToast}
      />

      {/* Real Digital Membership Pass Modal with Audio Gate Beep */}
      <DigitalPassModal
        isOpen={isPassModalOpen}
        onClose={() => setIsPassModalOpen(false)}
        pass={activePass}
        onUpdatePass={handleUpdatePass}
        onShowToast={showToast}
      />

      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed top-24 right-5 z-50 bg-[#1E1E22] border border-emerald-500/50 text-white text-xs px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-right-10 duration-300 max-w-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="space-y-0.5">
            <div className="font-bold text-sm text-white">{toast.title}</div>
            <div className="text-zinc-400 text-xs">{toast.msg}</div>
          </div>
        </div>
      )}
    </div>
  );
}
