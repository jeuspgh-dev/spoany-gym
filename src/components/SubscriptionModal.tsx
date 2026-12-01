import React, { useState, useEffect } from 'react';
import { Plan, Promotion, Branch, MemberPass, EasyAuthMethod, PaymentMethod } from '../types';
import { PLANS } from '../data/plans';
import { BRANCHES } from '../data/branches';
import { PROMOTIONS } from '../data/promotions';
import {
  X,
  Sparkles,
  Gift,
  Check,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Tag,
  MapPin,
  Calendar,
  User,
  Phone,
  Zap,
  CreditCard,
  Lock,
} from 'lucide-react';
import { playSuccessChime } from '../utils/sound';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlan?: Plan;
  initialIsAnnual?: boolean;
  initialPromo?: Promotion;
  initialBranch?: Branch;
  initialAuthMethod?: EasyAuthMethod;
  initialTrainerName?: string;
  onPassCreated: (pass: MemberPass) => void;
  onShowToast: (title: string, msg: string) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  initialPlan,
  initialIsAnnual = false,
  initialPromo,
  initialBranch,
  initialAuthMethod = 'general',
  initialTrainerName,
  onPassCreated,
  onShowToast,
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedPlan, setSelectedPlan] = useState<Plan>(initialPlan || PLANS[1]);
  const [isAnnual, setIsAnnual] = useState<boolean>(initialIsAnnual);
  const [selectedBranch, setSelectedBranch] = useState<Branch>(initialBranch || BRANCHES[0]);
  const [selectedPromo, setSelectedPromo] = useState<Promotion | null>(initialPromo || PROMOTIONS[0]);
  const [customPromoCode, setCustomPromoCode] = useState<string>('');
  const [authMethod, setAuthMethod] = useState<EasyAuthMethod>(initialAuthMethod);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('kakaopay');

  // Form inputs
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [startDate, setStartDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [agreeTerms, setAgreeTerms] = useState<boolean>(true);

  // Sync props when opening
  useEffect(() => {
    if (initialPlan) setSelectedPlan(initialPlan);
    if (initialIsAnnual !== undefined) setIsAnnual(initialIsAnnual);
    if (initialPromo) setSelectedPromo(initialPromo);
    if (initialBranch) setSelectedBranch(initialBranch);
    if (initialAuthMethod && initialAuthMethod !== 'general') {
      applyQuickAuth(initialAuthMethod);
    }
  }, [initialPlan, initialIsAnnual, initialPromo, initialBranch, initialAuthMethod, isOpen]);

  if (!isOpen) return null;

  const applyQuickAuth = (method: EasyAuthMethod) => {
    setAuthMethod(method);
    if (method === 'kakao') {
      setName('김스포 (카카오 회원)');
      setPhone('010-8829-1004');
      setPaymentMethod('kakaopay');
      setAgreeTerms(true);
      onShowToast('카카오 1초 간편 인증 완료!', '카카오 계정 프로필이 자동으로 연동되었습니다.');
    } else if (method === 'naver') {
      setName('이네이버 (네이버 회원)');
      setPhone('010-9988-5522');
      setPaymentMethod('naverpay');
      setAgreeTerms(true);
      onShowToast('네이버 1초 간편 인증 완료!', '네이버 계정 프로필이 자동으로 연동되었습니다.');
    }
  };

  // Calculation
  const monthlyRate = isAnnual
    ? selectedPlan.annualMonthlyPrice
    : selectedPlan.monthlyPrice;
  const initialMonths = isAnnual ? 12 : 1;
  const regularPrice = monthlyRate * initialMonths;

  // Promo discount & extra
  const discountRate = selectedPromo ? selectedPromo.discountRate : 0;
  const promoDiscount = Math.round(regularPrice * discountRate);
  const finalPrice = Math.max(0, regularPrice - promoDiscount);
  const totalMonths = initialMonths + (selectedPromo?.extraMonths || 0);

  const handleApplyCustomCode = () => {
    const trimmed = customPromoCode.trim().toUpperCase();
    const matched = PROMOTIONS.find((p) => p.couponCode.toUpperCase() === trimmed);
    if (matched) {
      setSelectedPromo(matched);
      onShowToast('프로모션 코드가 적용되었습니다!', `[${matched.badge}] 혜택이 적용되었습니다.`);
    } else {
      onShowToast('유효하지 않은 코드입니다.', '추석: CHUSEOK2026, 새해: NEWYEAR123 등을 확인해주세요.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('이름과 휴대폰 번호를 모두 입력해주세요.');
      return;
    }

    // Calculate expiration date
    const start = new Date(startDate || Date.now());
    const expire = new Date(start);
    expire.setMonth(expire.getMonth() + totalMonths);

    const newPass: MemberPass = {
      id: `PASS-${Date.now()}`,
      passNo: `SPO-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
      memberName: name,
      phone,
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      branchName: selectedBranch.name,
      issuedAt: start.toLocaleDateString('ko-KR'),
      expiresAt: expire.toLocaleDateString('ko-KR'),
      appliedPromo: selectedPromo?.title,
      totalPaid: finalPrice,
      attendanceCount: 1,
      lockerFree: !!selectedPromo || selectedPlan.id === 'plan-pt',
      uniformFree: true,
      freePtSessions: selectedPlan.id === 'plan-pt' ? 2 : selectedPromo ? 1 : 0,
      authMethod,
      paymentMethod,
    };

    // Save to local storage
    localStorage.setItem('spoany_active_pass', JSON.stringify(newPass));
    playSuccessChime();
    onPassCreated(newPass);
    onShowToast('구독 신청 및 모바일 출입증 발급 완료!', `${name} 님의 스마트 출입증이 생성되었습니다.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="glass-card rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-white/15 space-y-6 relative my-8 shadow-2xl bg-[#16161A]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white text-xl p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1.5 pr-8">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#E50914] uppercase tracking-wider">
              SPOANY FAST SUBSCRIPTION
            </span>
            <span className="text-zinc-500 text-xs">·</span>
            <span className="text-xs text-amber-400 font-semibold">
              단계 {step} / 3
            </span>
          </div>
          <h3 className="text-2xl font-black text-white">스포애니 구독 시작하기</h3>
          <p className="text-xs text-zinc-400">
            약정 위약금 0원! 1초 간편 로그인으로 등록 즉시 모바일 스마트 출입증이 발급됩니다.
          </p>
          {initialTrainerName && (
            <div className="inline-flex items-center gap-1.5 mt-1 px-3 py-1 rounded-lg bg-[#E50914]/15 border border-[#E50914]/40 text-xs font-bold text-white">
              <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
              <span>선택한 전담 코치: {initialTrainerName} (1:1 OT 우선 배정)</span>
            </div>
          )}
        </div>

        {/* 1-Click Social Sign-in Banner */}
        <div className="bg-black/60 p-3.5 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-zinc-300">
            <Zap className="w-4 h-4 text-amber-400 shrink-0" />
            <span>정보 입력이 귀찮으신가요?</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => applyQuickAuth('kakao')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                authMethod === 'kakao'
                  ? 'bg-[#FEE500] text-black ring-2 ring-amber-400 shadow-md'
                  : 'bg-[#FEE500]/90 hover:bg-[#FEE500] text-black'
              }`}
            >
              <span>카카오 1초 연동</span>
              {authMethod === 'kakao' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </button>
            <button
              type="button"
              onClick={() => applyQuickAuth('naver')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs text-white transition-all cursor-pointer ${
                authMethod === 'naver'
                  ? 'bg-[#03C75A] ring-2 ring-emerald-400 shadow-md'
                  : 'bg-[#03C75A]/90 hover:bg-[#03C75A]'
              }`}
            >
              <span>네이버 1초 연동</span>
              {authMethod === 'naver' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </button>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { s: 1, label: '요금제 & 지점' },
            { s: 2, label: '시즌 프로모션' },
            { s: 3, label: '회원정보 & 간편결제' },
          ].map((item) => (
            <div
              key={item.s}
              className={`h-1.5 rounded-full transition-all ${
                step >= item.s ? 'bg-[#E50914]' : 'bg-zinc-800'
              }`}
            />
          ))}
        </div>

        {/* STEP 1: Select Plan & Branch */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            {/* Plan Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300 block">
                1. 멤버십 요금제 선택
              </label>
              <div className="grid grid-cols-3 gap-2">
                {PLANS.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedPlan.id === plan.id
                        ? 'bg-[#E50914]/20 border-[#E50914] text-white shadow-glow'
                        : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/20'
                    }`}
                  >
                    <div className="text-xs font-bold truncate text-white">{plan.name}</div>
                    <div className="text-xs font-black text-white mt-1">
                      월 {(isAnnual ? plan.annualMonthlyPrice : plan.monthlyPrice).toLocaleString()}원
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Billing Cycle Toggle */}
            <div className="bg-black/50 p-3 rounded-xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">결제 주기 선택</span>
                <span className="text-[11px] text-zinc-400">
                  {isAnnual ? '12개월 연간권 (최대 20% 할인)' : '1개월 정기 구독 (위약금 ZERO)'}
                </span>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsAnnual(false)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                    !isAnnual ? 'bg-[#E50914] text-white' : 'bg-white/5 text-zinc-400'
                  }`}
                >
                  월 정기
                </button>
                <button
                  type="button"
                  onClick={() => setIsAnnual(true)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                    isAnnual ? 'bg-[#E50914] text-white' : 'bg-white/5 text-zinc-400'
                  }`}
                >
                  12개월 연간
                </button>
              </div>
            </div>

            {/* Branch Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300 block">
                2. 주 이용 희망 지점 선택
              </label>
              <select
                value={selectedBranch.id}
                onChange={(e) => {
                  const b = BRANCHES.find((br) => br.id === Number(e.target.value));
                  if (b) setSelectedBranch(b);
                }}
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E50914]"
              >
                {BRANCHES.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name} - {branch.addr} ({branch.crowd})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-zinc-400">
                * 스마트 멤버십은 주 이용 지점 외에도 전국 100여 개 모든 지점을 자유롭게 교차 이용할 수 있습니다.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full bg-[#E50914] hover:bg-[#C10711] text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer shadow-glow"
              >
                <span>다음 단계: 시즌 프로모션 선택</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Seasonal Promotions Selection */}
        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300 block">
                적용할 시즌 프로모션 선택 (추석·새해·여름 등)
              </label>
              <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                {PROMOTIONS.map((promo) => {
                  const isSelected = selectedPromo?.id === promo.id;
                  return (
                    <div
                      key={promo.id}
                      onClick={() => setSelectedPromo(promo)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-500 text-white shadow-md'
                          : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/20'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-amber-400">{promo.badge}</span>
                          <span className="text-xs font-black text-white">{promo.title}</span>
                        </div>
                        <p className="text-[11px] text-zinc-300 truncate max-w-sm">
                          {promo.tagline}
                        </p>
                        <div className="text-[10px] text-emerald-400 font-medium">
                          코드: {promo.couponCode} ({Math.round(promo.discountRate * 100)}% 할인 +{' '}
                          {promo.extraMonths > 0 ? `+${promo.extraMonths}개월 추가` : '사은품 증정'})
                        </div>
                      </div>

                      <div className="shrink-0">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                            isSelected
                              ? 'bg-amber-500 border-amber-500 text-black'
                              : 'border-white/20'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom Promo Code Input */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs font-bold text-zinc-300 block">
                또는 직접 프로모션 쿠폰 코드 입력
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customPromoCode}
                  onChange={(e) => setCustomPromoCode(e.target.value)}
                  placeholder="예: CHUSEOK2026, NEWYEAR123, SUMMERBODY"
                  className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white uppercase placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
                />
                <button
                  type="button"
                  onClick={handleApplyCustomCode}
                  className="bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  적용
                </button>
              </div>
            </div>

            {/* Step 2 Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 glass-card text-zinc-300 font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>이전</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-2/3 bg-[#E50914] hover:bg-[#C10711] text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer shadow-glow"
              >
                <span>다음 단계: 회원 정보 입력</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Member Info & Final Confirmation & Easy Payment */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
            {/* Price Summary Box */}
            <div className="bg-black/60 p-4 rounded-2xl border border-white/10 space-y-2 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>선택 요금제</span>
                <span className="text-white font-bold">
                  {selectedPlan.name} ({isAnnual ? '12개월 연간' : '1개월 정기'})
                </span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>주 이용 지점</span>
                <span className="text-white font-bold">{selectedBranch.name}</span>
              </div>
              {selectedPromo && (
                <div className="flex justify-between text-amber-400 font-medium">
                  <span>적용 프로모션 ({selectedPromo.couponCode})</span>
                  <span>-{promoDiscount.toLocaleString()}원 ({selectedPromo.badge})</span>
                </div>
              )}
              {selectedPromo?.extraMonths ? (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>보너스 이용 기간</span>
                  <span>+{selectedPromo.extraMonths}개월 무료 추가!</span>
                </div>
              ) : null}
              <div className="flex justify-between text-zinc-400">
                <span>신규 가입비 (30,000원)</span>
                <span className="text-emerald-400 font-bold">전액 면제 (0원)</span>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between items-baseline">
                <span className="text-zinc-300 font-bold">최종 결제 금액</span>
                <div className="text-right">
                  <span className="text-2xl font-black text-white font-poppins">
                    {finalPrice.toLocaleString()}
                  </span>
                  <span className="text-xs text-zinc-400 ml-1">원</span>
                </div>
              </div>
            </div>

            {/* Inputs */}
            <div>
              <label className="block text-xs text-zinc-300 font-medium mb-1">
                회원 성명 {authMethod !== 'general' && <span className="text-emerald-400 font-bold">({authMethod} 자동 인증)</span>}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-zinc-300 font-medium mb-1">
                휴대폰 번호 (모바일 출입증 발송용)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-1234-5678"
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-zinc-300 font-medium mb-1">
                이용 희망 시작일
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>
            </div>

            {/* Easy Payment Method Selection */}
            <div className="space-y-1.5 pt-1">
              <label className="block text-xs text-zinc-300 font-bold mb-1">
                간편 결제 수단 선택
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'kakaopay', label: '카카오페이', badgeBg: 'bg-[#FEE500]' },
                  { id: 'naverpay', label: '네이버페이', badgeBg: 'bg-[#03C75A]' },
                  { id: 'tosspay', label: '토스페이', badgeBg: 'bg-[#0064FF]' },
                  { id: 'card', label: '일반카드', badgeBg: 'bg-zinc-400' },
                ].map((pay) => (
                  <button
                    key={pay.id}
                    type="button"
                    onClick={() => setPaymentMethod(pay.id as PaymentMethod)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      paymentMethod === pay.id
                        ? 'bg-white/15 border-white text-white shadow-md'
                        : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${pay.badgeBg}`} />
                    <span className="text-[11px] font-bold">{pay.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 rounded accent-[#E50914]"
              />
              <label htmlFor="terms" className="text-xs text-zinc-400">
                스포애니 구독 약관 및 개인정보 수집에 동의합니다 (위약금 0원 보장)
              </label>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 glass-card text-zinc-300 font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>이전</span>
              </button>
              <button
                type="submit"
                disabled={!agreeTerms}
                className="w-2/3 bg-[#E50914] hover:bg-[#C10711] text-white font-black py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer shadow-glow disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>혜택받고 1초 만에 구독 신청 완료</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
