import React, { useState } from 'react';
import { MemberPass } from '../types';
import {
  X,
  QrCode,
  CheckCircle2,
  Zap,
  Building,
  Calendar,
  Sparkles,
  Share2,
  RefreshCw,
  Award,
  Dumbbell,
} from 'lucide-react';
import { playGateBeep, playSuccessChime } from '../utils/sound';

interface DigitalPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  pass: MemberPass | null;
  onUpdatePass: (updated: MemberPass) => void;
  onShowToast: (title: string, msg: string) => void;
}

export const DigitalPassModal: React.FC<DigitalPassModalProps> = ({
  isOpen,
  onClose,
  pass,
  onUpdatePass,
  onShowToast,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [gateUnlocked, setGateUnlocked] = useState(false);
  const [showQr, setShowQr] = useState(false);

  if (!isOpen) return null;

  // Fallback demo pass if user hasn't registered yet
  const activePass: MemberPass = pass || {
    id: 'PASS-DEMO',
    passNo: 'SPO-8829-1004',
    memberName: '김스포',
    phone: '010-8829-1004',
    planId: 'plan-smart',
    planName: '스마트 멤버십',
    branchName: '강남역점 (24H)',
    issuedAt: '2026.11.02',
    expiresAt: '2027.02.02 (시즌 3+1 적용)',
    appliedPromo: '추석 황금연휴 칼로리 리셋 & 1+1',
    totalPaid: 110250,
    attendanceCount: 14,
    lockerFree: true,
    uniformFree: true,
    freePtSessions: 1,
  };

  const handleSimulateTag = () => {
    setIsScanning(true);
    playGateBeep();

    setTimeout(() => {
      setIsScanning(false);
      setGateUnlocked(true);
      const updated = {
        ...activePass,
        attendanceCount: activePass.attendanceCount + 1,
      };
      onUpdatePass(updated);
      onShowToast(
        '스피드 게이트 출입 승인!',
        `[${activePass.branchName}] 스피드 게이트가 열렸습니다. (누적 출석 ${updated.attendanceCount}회)`
      );

      setTimeout(() => {
        setGateUnlocked(false);
      }, 3500);
    }, 900);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: '스포애니 모바일 스마트 출입증',
          text: `${activePass.memberName} 님의 스포애니 스마트 멤버십 출입증입니다.`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      onShowToast('출입증 링크 복사 완료', '클립보드에 출입증 링크가 복사되었습니다.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="glass-card rounded-[36px] p-6 sm:p-8 max-w-md w-full border border-white/20 space-y-6 relative my-8 shadow-2xl bg-[#141418]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>실시간 정상 이용 중</span>
          </div>
          <h3 className="text-2xl font-black text-white">모바일 스마트 출입증</h3>
          <p className="text-xs text-zinc-400">
            전국 100여 개 직영 지점 스피드게이트 리더기에 태그하세요.
          </p>
        </div>

        {/* Digital Membership Card Graphic */}
        <div className="bg-gradient-to-br from-zinc-900 via-[#1E1E24] to-[#121214] p-6 rounded-3xl border border-white/15 shadow-2xl relative overflow-hidden space-y-5">
          {/* Hologram top edge */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#E50914] via-amber-400 to-[#E50914]" />

          {/* Card Top: Brand & Pass Type */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-poppins font-black text-lg text-white tracking-wider">
                SPO<span className="text-[#E50914]">ANY</span>
              </span>
              <span className="text-[10px] text-zinc-400 block font-mono">
                {activePass.passNo}
              </span>
            </div>
            <span className="bg-[#E50914]/20 border border-[#E50914]/50 text-[#E50914] text-xs font-black px-3 py-1 rounded-full">
              {activePass.planName}
            </span>
          </div>

          {/* Member Profile Row */}
          <div className="flex items-center justify-between pt-1">
            <div>
              <div className="text-[10px] text-zinc-400">MEMBER NAME</div>
              <div className="text-lg font-black text-white flex items-center gap-2">
                <span>{activePass.memberName} 님</span>
                <span className="text-xs font-normal text-emerald-400 flex items-center gap-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>인증됨</span>
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[10px] text-zinc-400">주 이용 지점</div>
              <div className="text-xs font-bold text-white flex items-center justify-end gap-1">
                <Building className="w-3 h-3 text-[#E50914]" />
                <span>{activePass.branchName}</span>
              </div>
            </div>
          </div>

          {/* Barcode / QR Section with Gate Simulator */}
          <div className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center space-y-2 relative overflow-hidden shadow-inner">
            {/* Laser scanning beam */}
            {isScanning && (
              <div className="absolute inset-x-0 h-1 bg-[#E50914] shadow-[0_0_15px_#E50914] animate-scan z-10" />
            )}

            {!showQr ? (
              /* Barcode graphic */
              <div className="flex space-x-1.5 h-14 items-center">
                <div className="w-1 h-full bg-black" />
                <div className="w-3 h-full bg-black" />
                <div className="w-0.5 h-full bg-black" />
                <div className="w-2.5 h-full bg-black" />
                <div className="w-1.5 h-full bg-black" />
                <div className="w-1 h-full bg-black" />
                <div className="w-3 h-full bg-black" />
                <div className="w-0.5 h-full bg-black" />
                <div className="w-2 h-full bg-black" />
                <div className="w-1 h-full bg-black" />
                <div className="w-2.5 h-full bg-black" />
                <div className="w-1.5 h-full bg-black" />
                <div className="w-0.5 h-full bg-black" />
                <div className="w-2 h-full bg-black" />
              </div>
            ) : (
              /* QR Code view */
              <div className="py-1">
                <QrCode className="w-24 h-24 text-zinc-950" />
              </div>
            )}

            <div className="flex items-center justify-between w-full text-[10px] font-mono font-bold text-zinc-800 pt-1">
              <span>{activePass.passNo}</span>
              <button
                type="button"
                onClick={() => setShowQr(!showQr)}
                className="text-[#E50914] hover:underline cursor-pointer"
              >
                {showQr ? '바코드로 보기' : 'QR코드로 보기'}
              </button>
            </div>
          </div>

          {/* Gate status banner */}
          {gateUnlocked && (
            <div className="bg-emerald-500/20 border border-emerald-500/50 p-3 rounded-xl text-center text-xs text-emerald-300 font-bold animate-in fade-in zoom-in-95 duration-200">
              🚪 스피드 게이트 오픈 완료! 즐거운 운동 되세요.
            </div>
          )}

          {/* Details & Validity */}
          <div className="grid grid-cols-2 gap-2 text-[11px] bg-black/40 p-3 rounded-xl border border-white/5">
            <div>
              <span className="text-zinc-500 block">이용 유효 기간</span>
              <span className="text-zinc-200 font-bold">~ {activePass.expiresAt}</span>
            </div>
            <div>
              <span className="text-zinc-500 block">누적 출석 횟수</span>
              <span className="text-emerald-400 font-bold">
                {activePass.attendanceCount}회 달성
              </span>
            </div>
          </div>

          {/* Unlocked Benefits Badges */}
          <div className="flex flex-wrap gap-1.5 pt-1 text-[10px]">
            <span className="bg-white/10 text-zinc-300 px-2.5 py-1 rounded-full">
              전국 100개 지점 무제한
            </span>
            <span className="bg-white/10 text-zinc-300 px-2.5 py-1 rounded-full">
              사우나/샤워실 무료
            </span>
            <span className="bg-white/10 text-zinc-300 px-2.5 py-1 rounded-full">
              운동복 무료
            </span>
            {activePass.freePtSessions > 0 && (
              <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full font-bold">
                1:1 PT {activePass.freePtSessions}회 무료 포함
              </span>
            )}
          </div>
        </div>

        {/* Simulate Gate Scan Button */}
        <div className="space-y-3">
          <button
            onClick={handleSimulateTag}
            disabled={isScanning}
            className="w-full bg-[#E50914] hover:bg-[#C10711] text-white font-black py-4 rounded-2xl shadow-glow text-sm flex items-center justify-center gap-2 transition-all cursor-pointer transform hover:scale-[1.02]"
          >
            <Zap className="w-4 h-4 text-amber-300" />
            <span>{isScanning ? '출입 인식 중...' : '지점 스피드게이트 태깅 시뮬레이션'}</span>
          </button>

          <div className="flex gap-2">
            <button
              onClick={handleShare}
              className="flex-1 glass-card hover:bg-white/10 text-white font-medium py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-white/10 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>출입증 공유</span>
            </button>
            <button
              onClick={() => {
                const refreshed = {
                  ...activePass,
                  passNo: `SPO-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
                };
                onUpdatePass(refreshed);
                onShowToast('보안 바코드 갱신', '도용 방지를 위해 새로운 1회성 바코드가 생성되었습니다.');
              }}
              className="flex-1 glass-card hover:bg-white/10 text-white font-medium py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-white/10 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>바코드 갱신</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
