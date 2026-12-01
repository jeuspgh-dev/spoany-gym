import React, { useState } from 'react';
import {
  ChevronDown,
  HelpCircle,
  Search,
  Megaphone,
  Pin,
  Calendar,
  Eye,
  Sparkles,
} from 'lucide-react';

interface FaqItem {
  id: number;
  category: '구독/결제' | '지점 이용' | '프로모션' | 'PT/GX';
  question: string;
  answer: string;
}

interface NoticeItem {
  id: number;
  category: '필독/운영' | '지점 소식' | '시스템/앱' | '프로모션';
  title: string;
  date: string;
  views: number;
  isPinned?: boolean;
  isNew?: boolean;
  summary: string;
  content: string[];
}

type ViewTab = 'all' | 'notices' | 'faq';

const NOTICES: NoticeItem[] = [
  {
    id: 101,
    category: '필독/운영',
    title: '[필독] 시즌 연휴 전국 직영 지점 24시간 정상 운영 및 GX 수업 일정 안내',
    date: '2026.11.14',
    views: 1842,
    isPinned: true,
    isNew: true,
    summary: '스마트 멤버십 회원은 연휴 기간 중에도 전국 24H 직영 지점을 제한 없이 이용하실 수 있습니다.',
    content: [
      '• 헬스장 및 개인 라커/샤워실: 전국 24시간 운영 지점 연중무휴 정상 개방 (모바일 스마트 출입증 태깅 입장)',
      '• 단축 운영 지점(여의도점·분당정자점 등): 09:00 ~ 18:00 단축 운영 (앱 내 지점 찾기에서 실시간 혼잡도 확인 가능)',
      '• 그룹 엑서사이즈(GX): 연휴 당일 및 전일 정규 GX 클래스는 휴강되며, 익일 오전 09:00부터 정상 진행됩니다.',
    ],
  },
  {
    id: 102,
    category: '프로모션',
    title: '[신규 기능] 트레이너 스타일 매칭 & 100% 익명 리뷰 서비스 정식 오픈 안내',
    date: '2026.11.12',
    views: 1295,
    isPinned: true,
    isNew: true,
    summary: '원하는 코칭 스타일(스파르타/다정멘토/데이터분석 등)에 맞는 트레이너를 찾고 익명으로 솔직한 평점을 남기실 수 있습니다.',
    content: [
      '• 상단 메뉴 [트레이너 매칭·리뷰]에서 목표·스타일·시간대에 따른 실시간 매칭률(%)을 바로 확인하실 수 있습니다.',
      '• 모든 리뷰는 랜덤 익명 닉네임으로 등록되며 작성자의 실명과 연락처 등 개인정보는 일절 노출되지 않습니다.',
      '• 오픈 기념으로 첫 1:1 OT 상담 신청 시 인바디 정밀 분석 및 체형 평가 리포트를 무료 제공합니다.',
    ],
  },
  {
    id: 103,
    category: '지점 소식',
    title: '[지점 소식] 강남역점·판교역점 해머스트렝스 & 힙쓰러스트 머신 12종 신규 입고 완료',
    date: '2026.11.08',
    views: 964,
    summary: '회원 만족도 설문 결과를 반영하여 주요 거점 지점의 하체·등 머신 라인업을 대폭 업그레이드했습니다.',
    content: [
      '• 대상 지점: 강남역점(24H), 판교역점(24H), 역삼점(24H)',
      '• 신규 입고 기구: 플레이트 로드 힙 쓰러스트 머신, 펜듈럼 스쿼트, 아이소 레터럴 로우 등 총 12종',
      '• 기구 이용법이 낯선 입문 회원님은 지점 상주 트레이너에게 상시 5분 원포인트 자세 가이드를 요청하실 수 있습니다.',
    ],
  },
  {
    id: 104,
    category: '시스템/앱',
    title: '[앱 업데이트] 모바일 스마트 출입증 다이나믹 바코드 보안 강화(v2.4.0)',
    date: '2026.11.02',
    views: 743,
    summary: '출입 게이트 인식 속도를 0.3초로 단축하고 캡처 부정 사용 방지 다이나믹 바코드가 적용되었습니다.',
    content: [
      '• 웹 및 모바일 앱에서 출입증 열기 시 매 30초마다 실시간 암호화 바코드가 자동 갱신됩니다.',
      '• 기존 캡처 이미지는 스피드 게이트에서 인식이 제한되오니 반드시 실시간 스마트 출입증을 사용해주세요.',
    ],
  },
  {
    id: 105,
    category: '필독/운영',
    title: '[운영 안내] 구독 멤버십 일시정지(휴회) 온라인 셀프 신청 횟수 확대',
    date: '2026.10.25',
    views: 1120,
    summary: '회원님들의 편의를 위해 연간 최대 60일, 최소 7일 단위로 앱에서 즉시 휴회 신청이 가능하도록 개선했습니다.',
    content: [
      '• 적용 대상: 월 정기 구독 및 12개월 연간 멤버십 보유 전체 회원',
      '• 신청 방법: 스포애니 앱 [MY > 구독 관리 > 일시정지 신청]에서 시작일과 종료일을 선택하면 즉시 반영됩니다.',
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    id: 1,
    category: '구독/결제',
    question: '구독 해지는 어떻게 신청하나요? 위약금이 있나요?',
    answer:
      "스포애니 모바일 앱 내 '마이페이지 > 구독 관리' 메뉴에서 결제 예정일 3일 전까지 클릭 한 번으로 간편하게 해지하실 수 있습니다. 월 정기 구독형 멤버십은 별도의 장기 약정 기간이 없으므로 해지 시 위약금이 전혀 발생하지 않습니다.",
  },
  {
    id: 2,
    category: '지점 이용',
    question: '스마트 멤버십 가입 시 전국 지점 이용은 바로 가능한가요?',
    answer:
      '네, 스마트 멤버십 구독 완료 즉시 스포애니 앱에 바코드 스마트 회원권이 실시간으로 발급됩니다. 별도의 지점 방문 등록 절차 없이 전국 100여 개 직영 스포애니 지점 입구 스피드 게이트에 바코드를 스캔하여 즉시 입장하실 수 있습니다.',
  },
  {
    id: 3,
    category: '지점 이용',
    question: '출장이나 사정이 생겨 쉬고 싶을 때 일시정지(휴회)가 되나요?',
    answer:
      '네, 연간 최대 60일까지 앱에서 자유롭게 일시정지(휴회)를 신청하실 수 있습니다. 정지하신 기간만큼 결제 주기 및 서비스 이용 가능 일수가 자동으로 이월 처리됩니다.',
  },
  {
    id: 4,
    category: '지점 이용',
    question: '운동복과 타월, 사우나 이용 요금은 별도인가요?',
    answer:
      '아닙니다. 스포애니 구독 멤버십 회원은 쾌적한 땀수건/샤워타월, 최고급 샤워실 및 사우나(사우나 시설 보유 지점 기준) 이용이 전원 기본 무료 제공됩니다. (개인 라커는 필요 시 옵션 선택 가능)',
  },
  {
    id: 5,
    category: '프로모션',
    question: '추석 및 새해 프로모션 할인 코드는 언제까지 유효한가요?',
    answer:
      '프로모션 혜택은 정해진 시즌 프로모션 기간 동안 선착순 한정 수량으로 진행됩니다. 발급받으신 쿠폰 코드는 가입 신청 결제창에서 입력하시면 즉시 정가 대비 할인 및 무료 연장(+1개월, +3개월 등)이 자동 적용됩니다.',
  },
  {
    id: 6,
    category: 'PT/GX',
    question: '무료 GX 프로그램은 어떻게 참여하나요?',
    answer:
      "스마트 멤버십 회원은 스포애니 앱의 'GX 시간표' 탭에서 요가, 줌바, 타바타, 필라테스 등 원하는 수업을 실시간으로 예약한 후 해당 지점 GX룸에 입장하시면 무료로 수강하실 수 있습니다.",
  },
];

export const FaqSection: React.FC = () => {
  const [viewTab, setViewTab] = useState<ViewTab>('all');
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const [openNoticeId, setOpenNoticeId] = useState<number | null>(101);
  const [search, setSearch] = useState('');
  const [activeFaqCat, setActiveFaqCat] = useState<string>('전체');
  const [activeNoticeCat, setActiveNoticeCat] = useState<string>('전체');

  const query = search.trim().toLowerCase();

  const filteredNotices = NOTICES.filter((notice) => {
    const matchCat = activeNoticeCat === '전체' || notice.category === activeNoticeCat;
    const matchSearch =
      !query ||
      notice.title.toLowerCase().includes(query) ||
      notice.summary.toLowerCase().includes(query) ||
      notice.content.some((line) => line.toLowerCase().includes(query));
    return matchCat && matchSearch;
  });

  const filteredFaqs = FAQS.filter((faq) => {
    const matchCat = activeFaqCat === '전체' || faq.category === activeFaqCat;
    const matchSearch =
      !query ||
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  return (
    <section id="faq" className="py-28 sm:py-36 relative border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.2em] text-[#E50914]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>NOTICE &amp; FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            공지사항 &amp; 자주 묻는 질문
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            스포애니 최신 공지사항과 구독 서비스 이용 관련 궁금증을 한곳에서 빠르게 확인하세요.
          </p>

          {/* Unified Quick Search */}
          <div className="max-w-lg mx-auto pt-3 relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-[calc(50%+6px)] -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="공지사항 또는 궁금한 내용을 검색해보세요 (예: 연휴, 머신, 위약금, 휴회)"
              className="w-full bg-zinc-900/90 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] transition-colors"
            />
          </div>

          {/* View Switcher Tabs */}
          <div className="pt-3 flex items-center justify-center">
            <div className="inline-flex items-center gap-1.5 bg-[#18181D] p-1.5 rounded-2xl border border-white/10">
              <button
                type="button"
                onClick={() => setViewTab('all')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  viewTab === 'all'
                    ? 'bg-[#E50914] text-white shadow-glow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                전체 보기 ({filteredNotices.length + filteredFaqs.length})
              </button>
              <button
                type="button"
                onClick={() => setViewTab('notices')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  viewTab === 'notices'
                    ? 'bg-[#E50914] text-white shadow-glow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Megaphone className="w-3.5 h-3.5 text-amber-400" />
                <span>공지사항 ({filteredNotices.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setViewTab('faq')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  viewTab === 'faq'
                    ? 'bg-[#E50914] text-white shadow-glow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>자주 묻는 질문 ({filteredFaqs.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================
            1. NOTICE BOARD (공지사항)
           ============================================================ */}
        {(viewTab === 'all' || viewTab === 'notices') && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center text-[#E50914]">
                  <Megaphone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">공지사항</h3>
                  <p className="text-xs text-zinc-400">지점 운영, 신규 기구 도입 및 앱 업데이트 소식</p>
                </div>
              </div>

              {/* Notice Category Filter */}
              <div className="flex flex-wrap items-center gap-1.5">
                {['전체', '필독/운영', '지점 소식', '시스템/앱', '프로모션'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveNoticeCat(cat)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                      activeNoticeCat === cat
                        ? 'bg-amber-500 text-black border-amber-500 font-bold'
                        : 'bg-white/5 text-zinc-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredNotices.length === 0 ? (
                <div className="text-center py-10 glass-card rounded-2xl text-zinc-500 text-sm">
                  검색 조건에 맞는 공지사항이 없습니다.
                </div>
              ) : (
                filteredNotices.map((notice) => {
                  const isOpen = openNoticeId === notice.id;
                  return (
                    <div
                      key={notice.id}
                      className={`glass-card rounded-2xl border transition-all overflow-hidden ${
                        isOpen
                          ? 'border-amber-500/45 bg-[#1B1B20]'
                          : notice.isPinned
                          ? 'border-white/15 bg-[#17171C]'
                          : 'border-white/10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenNoticeId(isOpen ? null : notice.id)}
                        className="w-full px-5 sm:px-6 py-4.5 text-left flex justify-between items-start sm:items-center gap-4 focus:outline-none cursor-pointer"
                      >
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {notice.isPinned && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded bg-[#E50914] text-white">
                                <Pin className="w-2.5 h-2.5" />
                                <span>공지</span>
                              </span>
                            )}
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 text-zinc-300 border border-white/10">
                              {notice.category}
                            </span>
                            {notice.isNew && (
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40">
                                <Sparkles className="w-2.5 h-2.5" />
                                <span>NEW</span>
                              </span>
                            )}
                            <span className="text-[11px] text-zinc-500 flex items-center gap-1 tabular-nums">
                              <Calendar className="w-3 h-3" />
                              {notice.date}
                            </span>
                            <span className="text-[11px] text-zinc-500 hidden sm:flex items-center gap-1 tabular-nums">
                              <Eye className="w-3 h-3" />
                              {notice.views.toLocaleString()}
                            </span>
                          </div>

                          <div className="font-bold text-white text-sm sm:text-base leading-snug">
                            {notice.title}
                          </div>
                        </div>

                        <ChevronDown
                          className={`w-4 h-4 text-zinc-400 transition-transform duration-300 shrink-0 mt-1 sm:mt-0 ${
                            isOpen ? 'rotate-180 text-amber-400' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-white/10 bg-black/25 space-y-3 animate-in fade-in duration-200">
                          <p className="text-xs sm:text-sm font-semibold text-amber-300 leading-relaxed">
                            {notice.summary}
                          </p>
                          <div className="space-y-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                            {notice.content.map((line, i) => (
                              <p key={i}>{line}</p>
                            ))}
                          </div>
                          <div className="pt-2 text-[11px] text-zinc-500">
                            문의사항: 스포애니 고객센터 1588-4981 (평일 09:00 ~ 18:00)
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ============================================================
            2. FAQ ACCORDION (자주 묻는 질문)
           ============================================================ */}
        {(viewTab === 'all' || viewTab === 'faq') && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                  <HelpCircle className="w-4 h-4 text-[#E50914]" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">자주 묻는 질문 (FAQ)</h3>
                  <p className="text-xs text-zinc-400">회원님들이 가장 자주 문의하시는 핵심 답변 모음</p>
                </div>
              </div>

              {/* FAQ Category Filter Tags */}
              <div className="flex flex-wrap items-center gap-1.5">
                {['전체', '구독/결제', '지점 이용', '프로모션', 'PT/GX'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveFaqCat(cat)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                      activeFaqCat === cat
                        ? 'bg-[#E50914] text-white border-[#E50914]'
                        : 'bg-white/5 text-zinc-400 border-white/5 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3.5">
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-10 glass-card rounded-2xl text-zinc-500 text-sm">
                  검색 조건에 맞는 질문이 없습니다.
                </div>
              ) : (
                filteredFaqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`glass-card rounded-2xl border transition-all overflow-hidden ${
                        isOpen ? 'border-[#E50914]/40 bg-[#1E1E22]' : 'border-white/10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 focus:outline-none cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/10 shrink-0">
                            {item.category}
                          </span>
                          <span className="font-bold text-white text-sm sm:text-base">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-zinc-400 transition-transform duration-300 shrink-0 ${
                            isOpen ? 'rotate-180 text-[#E50914]' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-6 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/5 pt-4 animate-in fade-in duration-200">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
