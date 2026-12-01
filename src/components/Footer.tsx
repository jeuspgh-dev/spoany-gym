import React from 'react';

interface FooterProps {
  onNavigateHome?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateHome }) => {
  return (
    <footer className="bg-black text-zinc-500 text-xs border-t border-white/10 py-16 pb-28 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            className="font-poppins font-black text-2xl text-white"
          >
            SPO<span className="text-[#E50914]">ANY</span>
          </a>

          {/* Links */}
          <div className="flex flex-wrap gap-6 text-zinc-400 font-medium">
            <a href="#" className="hover:text-white transition-colors">
              이용약관
            </a>
            <a href="#" className="hover:text-white transition-colors text-white font-bold">
              개인정보처리방침
            </a>
            <a href="#" className="hover:text-white transition-colors">
              구독서비스 약관
            </a>
            <a href="#" className="hover:text-white transition-colors">
              지점 제휴문의
            </a>
            <a href="#" className="hover:text-white transition-colors">
              고객센터
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 space-y-2.5 leading-relaxed text-zinc-400">
          <p>
            (주)KD스포츠 | 대표이사: 김경덕 | 사업자등록번호: 214-88-82910 | 통신판매업신고: 제2023-서울강남-0192호
          </p>
          <p>주소: 서울특별시 강남구 테헤란로 124 KD타워 8층 (스포애니 본사)</p>
          <p>고객센터: 1588-4981 (평일 09:00 ~ 18:00 운영, 주말 및 공휴일 휴무)</p>
          <p className="text-zinc-600 pt-2 text-[11px]">
            © SPOANY KD SPORTS Inc. All rights reserved. 대한민국 피트니스 구독 서비스 1등 스포애니.
          </p>
        </div>
      </div>
    </footer>
  );
};
