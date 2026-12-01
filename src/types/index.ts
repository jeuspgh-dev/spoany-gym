export type PromotionSeason = 'chuseok' | 'newyear' | 'summer' | 'spring' | 'blackfriday';

export interface Promotion {
  id: string;
  season: PromotionSeason;
  badge: string;
  title: string;
  subtitle: string;
  tagline: string;
  discountHighlight: string;
  discountRate: number; // e.g. 0.20 for 20%
  extraMonths: number; // e.g. 1 month extra
  bonusValueKrw: number; // estimated KRW value of free gifts
  couponCode: string;
  themeColor: {
    accent: string;
    border: string;
    bgGradient: string;
    badgeBg: string;
    badgeText: string;
  };
  benefits: {
    icon: string;
    title: string;
    desc: string;
  }[];
  gifts: string[];
  daysLeft: number;
  endDateStr: string;
  isPopular?: boolean;
}

export interface Plan {
  id: string;
  name: string;
  badge?: string;
  subtitle: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  initialFee: number;
  isBest?: boolean;
  features: string[];
  excludedFeatures?: string[];
  highlightColor?: string;
}

export interface Branch {
  id: number;
  name: string;
  region: '서울 강남/서초' | '서울 강북/도심' | '서울 서남/여의도' | '경기 성남/판교' | '경기 남부';
  addr: string;
  tel: string;
  crowd: '여유' | '보통' | '혼잡';
  crowdLevel: 'low' | 'medium' | 'high';
  crowdPercent: number;
  tags: string[];
  coords: { x: number; y: number }; // percentage on interactive map canvas
  lat: number;
  lng: number;
  distanceKm?: number;
  hours: string;
  facilities: string[];
}

export interface SocialPost {
  id: string;
  authorHandle: string;
  authorName: string;
  authorAvatar: string;
  branchName: string;
  imageUrl: string;
  caption: string;
  tags: string[];
  likes: number;
  commentsCount: number;
  timeAgo: string;
  category: '오운완인증' | '바디프로필' | 'PT후기' | 'GX수업';
  verifiedMember: boolean;
  isLiked?: boolean;
}

export type EasyAuthMethod = 'kakao' | 'naver' | 'toss' | 'general';
export type PaymentMethod = 'kakaopay' | 'naverpay' | 'tosspay' | 'card';

export interface MemberPass {
  id: string;
  passNo: string;
  memberName: string;
  phone: string;
  planId: string;
  planName: string;
  branchName: string;
  issuedAt: string;
  expiresAt: string;
  appliedPromo?: string;
  totalPaid: number;
  attendanceCount: number;
  lockerFree: boolean;
  uniformFree: boolean;
  freePtSessions: number;
  authMethod?: EasyAuthMethod;
  paymentMethod?: PaymentMethod;
}

export interface FitnessClass {
  id: string;
  name: string;
  category: '요가/필라테스' | '고강도 근력' | '댄스/유산소' | '1:1 PT 세션';
  instructor: string;
  time: string;
  day: string;
  branchName: string;
  capacity: number;
  enrolled: number;
  room: string;
  intensity: '초급' | '중급' | '고급';
  isBooked?: boolean;
}

export type CoachingStyle =
  | '스파르타 집중케어'
  | '다정·칭찬 멘토형'
  | '데이터·해부학 분석형'
  | '식단 밀착 관리형'
  | '재활·통증 케어형';

export type TrainerSpecialty =
  | '바디프로필 / 다이어트'
  | '근비대 / 스트렝스'
  | '체형교정 / 재활·필라테스'
  | '초보 입문 / 루틴 형성';

export interface Trainer {
  id: string;
  name: string;
  roleTitle: string;
  branchId: number;
  branchName: string;
  gender: 'male' | 'female';
  experienceYears: number;
  imageUrl: string;
  specialties: TrainerSpecialty[];
  coachingStyles: CoachingStyle[];
  availableTimes: ('새벽/오전' | '점심/오후' | '저녁/야간')[];
  motto: string;
  bio: string;
  certifications: string[];
  curriculum: string[];
  sessionPriceKrw: number;
  completedTransformations: number;
  isTopRated?: boolean;
}

export interface TrainerReview {
  id: string;
  trainerId: string;
  anonymousAlias: string;
  rating: number; // 1 to 5
  purpose: '다이어트' | '근비대' | '체형교정' | '바디프로필' | '1회 체험/OT' | '기초체력';
  duration: '1회 체험/OT' | '1개월 이용' | '3개월 이상' | '6개월 이상';
  tags: string[];
  comment: string;
  wouldRecommend: boolean;
  helpfulCount: number;
  createdAt: string;
  timestamp: number;
  isUserSubmitted?: boolean;
}

export type AppPage =
  | 'home'
  | 'promotions'
  | 'why-spoany'
  | 'transformations'
  | 'pricing'
  | 'branch-finder'
  | 'trainers'
  | 'social-proof'
  | 'app-experience'
  | 'faq';

