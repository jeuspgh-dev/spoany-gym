import { Trainer, TrainerReview, CoachingStyle, TrainerSpecialty } from '../types';
import jihoonImg from '../assets/images/trainer_jihoon_1794895765727.jpg';
import seoyeonImg from '../assets/images/trainer_seoyeon_1794895766869.jpg';
import taeyangImg from '../assets/images/trainer_taeyang_1794895767156.jpg';
import minjiImg from '../assets/images/trainer_minji_1794895768058.jpg';
import hyunwooImg from '../assets/images/trainer_hyunwoo_1794895767696.jpg';
import yunaImg from '../assets/images/trainer_yuna_1794895768621.jpg';

export const COACHING_STYLES: {
  id: CoachingStyle;
  shortDesc: string;
  vibe: string;
}[] = [
  {
    id: '스파르타 집중케어',
    shortDesc: '타협 없는 집중 텐션으로 한계 돌파',
    vibe: '고강도 · 확실한 감량',
  },
  {
    id: '다정·칭찬 멘토형',
    shortDesc: '부담 없이 즐겁게 붙이는 운동 습관',
    vibe: '초보 맞춤 · 동기부여',
  },
  {
    id: '데이터·해부학 분석형',
    shortDesc: '근육 해부학과 수치 기반의 정밀 코칭',
    vibe: '논리적 · 정확한 자극',
  },
  {
    id: '식단 밀착 관리형',
    shortDesc: '매일 카톡 식단 체크와 외식 솔루션',
    vibe: '체지방 컷 · 밀착 케어',
  },
  {
    id: '재활·통증 케어형',
    shortDesc: '거북목·라운드숄더 교정 및 가동성 회복',
    vibe: '자세 교정 · 통증 완화',
  },
];

export const SPECIALTY_CATEGORIES: TrainerSpecialty[] = [
  '바디프로필 / 다이어트',
  '근비대 / 스트렝스',
  '체형교정 / 재활·필라테스',
  '초보 입문 / 루틴 형성',
];

export const REVIEW_PRO_TAGS: string[] = [
  '#자세교정확실',
  '#식단피드백빠름',
  '#친절하고꼼꼼함',
  '#스파르타텐션',
  '#무리한영업없음',
  '#초보눈높이맞춤',
  '#시간약속철저',
  '#동기부여최고',
];

export const TRAINERS: Trainer[] = [
  {
    id: 'trainer-jihoon',
    name: '박지훈',
    roleTitle: '마스터 팀장 트레이너',
    branchId: 1,
    branchName: '강남역점 (24H)',
    gender: 'male',
    experienceYears: 9,
    imageUrl: jihoonImg,
    specialties: ['바디프로필 / 다이어트', '근비대 / 스트렝스'],
    coachingStyles: ['스파르타 집중케어', '식단 밀착 관리형'],
    availableTimes: ['새벽/오전', '저녁/야간'],
    motto: '타협 없는 50분, 거울 속 몸이 가장 정직하게 대답합니다.',
    bio: '9년 차 보디빌딩 선수 출신으로 140건 이상의 직장인 바디프로필 및 급찐급빠 감량 프로젝트를 완주했습니다. 운동 강도는 확실하게 잡되, 회식과 야근이 잦은 직장인 현실에 맞춘 지속 가능한 식단 가이드를 제공합니다.',
    certifications: [
      '생활스포츠지도사 2급 (보디빌딩)',
      'NSCA-CPT 공인 퍼스널 트레이너',
      '스포츠영양코치 1급 (ISSN)',
    ],
    curriculum: [
      '체성분 & 대사량 기반 주간 탄단지 정밀 설계',
      '상체 프레임(어깨·등) 집중 타격 루틴',
      '12주 바디프로필 포징 & 수분 조절 매뉴얼',
    ],
    sessionPriceKrw: 65000,
    completedTransformations: 142,
    isTopRated: true,
  },
  {
    id: 'trainer-seoyeon',
    name: '강서연',
    roleTitle: '체형교정 수석 코치',
    branchId: 5,
    branchName: '판교역점 (24H)',
    gender: 'female',
    experienceYears: 7,
    imageUrl: seoyeonImg,
    specialties: ['체형교정 / 재활·필라테스', '초보 입문 / 루틴 형성'],
    coachingStyles: ['재활·통증 케어형', '다정·칭찬 멘토형'],
    availableTimes: ['점심/오후', '저녁/야간'],
    motto: '안 아픈 몸이 먼저입니다. 바른 정렬 위에 예쁜 라인이 만들어집니다.',
    bio: 'IT 개발자·사무직 회원님들의 거북목, 라운드숄더, 골반 불균형 케어를 전문으로 합니다. 리포머 필라테스와 프리웨이트를 결합하여 통증을 잡으면서 자연스럽게 탄탄한 코어 라인을 완성합니다.',
    certifications: [
      '물리치료학 전공 / 기능해부학 수료',
      'KPTA 기구 필라테스 지도자 과정',
      'CES Korea 교정운동 전문가',
    ],
    curriculum: [
      '1:1 체형 정렬 평가 및 근육 단축/약화 테스트',
      '흉추 가동성 회복 및 목·허리 통증 제로 루틴',
      '기구 필라테스 + 웨이트 하이브리드 바디라인',
    ],
    sessionPriceKrw: 60000,
    completedTransformations: 118,
    isTopRated: true,
  },
  {
    id: 'trainer-taeyang',
    name: '최태양',
    roleTitle: '스트렝스 헤드 코치',
    branchId: 6,
    branchName: '역삼점 (24H)',
    gender: 'male',
    experienceYears: 10,
    imageUrl: taeyangImg,
    specialties: ['근비대 / 스트렝스', '바디프로필 / 다이어트'],
    coachingStyles: ['데이터·해부학 분석형', '스파르타 집중케어'],
    availableTimes: ['새벽/오전', '점심/오후', '저녁/야간'],
    motto: '중량은 거짓말하지 않습니다. 원리를 이해하면 부상 없이 성장합니다.',
    bio: '관절 지렛대와 생체역학 원리를 기반으로 스쿼트·벤치프레스·데드리프트 3대 운동 퍼포먼스를 안전하게 끌어올립니다. 정체기에 빠진 중급자와 제대로 기본기를 배우고 싶은 입문자 모두에게 명쾌한 피드백을 드립니다.',
    certifications: [
      'NASM-PES 스포츠 퍼포먼스 전문가',
      '파워리프팅 코칭 레벨 2 인증',
      '기능성 움직임 평가 FMS Level 2',
    ],
    curriculum: [
      '바벨 궤적 및 관절 가동범위 정밀 분석',
      '3대 중량 100kg+ 돌파 주기화 프로그램',
      '근비대 볼륨 트래킹 & 점진적 과부하 설계',
    ],
    sessionPriceKrw: 65000,
    completedTransformations: 165,
    isTopRated: true,
  },
  {
    id: 'trainer-minji',
    name: '이민지',
    roleTitle: '다이어트·HIIT 전담 코치',
    branchId: 8,
    branchName: '건대입구점 (24H)',
    gender: 'female',
    experienceYears: 6,
    imageUrl: minjiImg,
    specialties: ['바디프로필 / 다이어트', '초보 입문 / 루틴 형성'],
    coachingStyles: ['다정·칭찬 멘토형', '식단 밀착 관리형'],
    availableTimes: ['점심/오후', '저녁/야간'],
    motto: '헬스장이 설레는 놀이터가 되도록! 즐겁게 웃다 보면 어느새 -5kg!',
    bio: '운동이 처음이라 기구 앞에 서기 두려웠던 분들도 2주 만에 혼자 즐기게 만드는 긍정 에너지의 소유자입니다. 굶지 않는 맛있고 현실적인 편의점·배달 식단 조합과 지루할 틈 없는 서킷 트레이닝으로 확실한 감량을 돕습니다.',
    certifications: [
      '생활스포츠지도사 2급 (보디빌딩)',
      '타바타 & HIIT 그룹 트레이닝 마스터',
      '비만관리 영양상담사 1급',
    ],
    curriculum: [
      '초보 탈출! 머신 풀코스 혼자 정복하기',
      '외식·배달음식 허용하는 지속 가능 다이어트 식단',
      '심폐지구력 & 체지방 연소 부스터 40분 루틴',
    ],
    sessionPriceKrw: 55000,
    completedTransformations: 94,
  },
  {
    id: 'trainer-hyunwoo',
    name: '정현우',
    roleTitle: '입문·재활 맞춤 코치',
    branchId: 4,
    branchName: '여의도점',
    gender: 'male',
    experienceYears: 8,
    imageUrl: hyunwooImg,
    specialties: ['초보 입문 / 루틴 형성', '체형교정 / 재활·필라테스'],
    coachingStyles: ['데이터·해부학 분석형', '재활·통증 케어형', '다정·칭찬 멘토형'],
    availableTimes: ['새벽/오전', '점심/오후'],
    motto: '무리한 푸시보다 중요한 건 내일도 운동하고 싶은 건강한 몸 상태입니다.',
    bio: '운동 경험이 전혀 없는 헬린이, 혹은 과거 무리한 운동으로 어깨/무릎 통증을 겪은 직장인에게 가장 신뢰받는 코치입니다. 수업 전 5분 컨디션 체크를 통해 매일 최적화된 강도와 대체 동작을 과학적으로 설계합니다.',
    certifications: [
      '한국체육대학교 스포츠의학 석사',
      '대한운동사협회 공인 운동처방사',
      'SFMA 선택적 기능 움직임 평가 수료',
    ],
    curriculum: [
      '어깨 충돌/무릎 통증 예방 프리햅 루틴',
      '새벽·점심시간 45분 고효율 직장인 분할 프로그램',
      'PT 종료 후에도 스스로 운동 가능한 자립 노트 제공',
    ],
    sessionPriceKrw: 60000,
    completedTransformations: 109,
  },
  {
    id: 'trainer-yuna',
    name: '한유나',
    roleTitle: '바디쉐이핑 프로 코치',
    branchId: 7,
    branchName: '분당정자점',
    gender: 'female',
    experienceYears: 7,
    imageUrl: yunaImg,
    specialties: ['바디프로필 / 다이어트', '체형교정 / 재활·필라테스'],
    coachingStyles: ['스파르타 집중케어', '데이터·해부학 분석형'],
    availableTimes: ['새벽/오전', '저녁/야간'],
    motto: '원하는 부위만 정확히 타격하는 디테일이 전체 실루엣을 바꿉니다.',
    bio: '단순히 체중계 숫자만 줄이는 것이 아니라 힙업, 직각 어깨, 탄탄한 11자 복근 등 비율과 실루엣을 설계합니다. 해부학적 각도 미세 조정을 통해 5분 만에 타겟 근육에 타는 듯한 정확한 자극을 찾아드립니다.',
    certifications: [
      '비키니/웰니스 피트니스 그랑프리 입상',
      'NASM-CPT 공인 퍼스널 트레이너',
      '골반·둔근 활성화 트레이닝 전문가',
    ],
    curriculum: [
      '허벅지 앞벅지 개입 없는 100% 힙 집중 고립 루틴',
      '승모근 개입 최소화 등·직각어깨 라인 설계',
      '눈바디 & 둘레 사이즈 주간 트래킹 리포트',
    ],
    sessionPriceKrw: 62000,
    completedTransformations: 127,
  },
];

export const INITIAL_TRAINER_REVIEWS: TrainerReview[] = [
  {
    id: 'rev-101',
    trainerId: 'trainer-jihoon',
    anonymousAlias: '익명의 득근러 #418',
    rating: 5,
    purpose: '바디프로필',
    duration: '3개월 이상',
    tags: ['#스파르타텐션', '#식단피드백빠름', '#시간약속철저'],
    comment:
      '야근 때문에 식단 무너질 뻔한 적이 여러 번이었는데 카톡 보내면 10분 안에 대체 메뉴를 바로 짜주셔서 완주했습니다. 수업 50분 동안 딴짓 절대 못 하게 꽉 잡아주시는데 끝나면 진짜 상쾌합니다. 무리한 연장 영업 없어서 제일 좋았어요.',
    wouldRecommend: true,
    helpfulCount: 19,
    createdAt: '2일 전',
    timestamp: Date.now() - 1000 * 60 * 60 * 48,
  },
  {
    id: 'rev-102',
    trainerId: 'trainer-jihoon',
    anonymousAlias: '강남점 새벽반 #802',
    rating: 5,
    purpose: '다이어트',
    duration: '1개월 이용',
    tags: ['#자세교정확실', '#스파르타텐션'],
    comment:
      '말로만 파이팅 하는 게 아니라 무게랑 횟수를 회차마다 정확히 기록해두고 저번 주보다 1개라도 더 밀게 만들어주세요. 1달 만에 체지방 4kg 빠졌습니다.',
    wouldRecommend: true,
    helpfulCount: 11,
    createdAt: '5일 전',
    timestamp: Date.now() - 1000 * 60 * 60 * 120,
  },
  {
    id: 'rev-103',
    trainerId: 'trainer-seoyeon',
    anonymousAlias: '판교 개발자 #204',
    rating: 5,
    purpose: '체형교정',
    duration: '3개월 이상',
    tags: ['#자세교정확실', '#친절하고꼼꼼함', '#무리한영업없음'],
    comment:
      '모니터 오래 봐서 승모근이랑 허리 통증이 너무 심했는데 첫 OT 때 바로 원인 짚어주시고 매 수업마다 스트레칭이랑 코어 루틴을 꼼꼼하게 봐주셨어요. 지금은 두통도 사라지고 스쿼트 자세도 안정적으로 나옵니다.',
    wouldRecommend: true,
    helpfulCount: 24,
    createdAt: '1일 전',
    timestamp: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    id: 'rev-104',
    trainerId: 'trainer-seoyeon',
    anonymousAlias: '익명의 필라테스 #551',
    rating: 4,
    purpose: '기초체력',
    duration: '1개월 이용',
    tags: ['#친절하고꼼꼼함', '#초보눈높이맞춤'],
    comment:
      '항상 다정하게 칭찬해주셔서 PT 가는 날이 기다려집니다. 강도가 엄청 하드한 스타일은 아니라서 부드럽게 체형 잡으려는 분들께 강력 추천해요!',
    wouldRecommend: true,
    helpfulCount: 7,
    createdAt: '1주 전',
    timestamp: Date.now() - 1000 * 60 * 60 * 168,
  },
  {
    id: 'rev-105',
    trainerId: 'trainer-taeyang',
    anonymousAlias: '3대300목표 #913',
    rating: 5,
    purpose: '근비대',
    duration: '6개월 이상',
    tags: ['#자세교정확실', '#시간약속철저', '#무리한영업없음'],
    comment:
      '유튜브만 보고 데드리프트 하다가 허리 삐끗했는데 코치님한테 발바닥 중심 잡는 것부터 호흡법까지 싹 다시 배웠습니다. 감정적인 푸시보다 왜 이 각도로 밀어야 하는지 논리적으로 설명해주셔서 혼자 운동할 때도 기억이 잘 납니다.',
    wouldRecommend: true,
    helpfulCount: 28,
    createdAt: '3일 전',
    timestamp: Date.now() - 1000 * 60 * 60 * 72,
  },
  {
    id: 'rev-106',
    trainerId: 'trainer-minji',
    anonymousAlias: '익명의 헬린이 #107',
    rating: 5,
    purpose: '다이어트',
    duration: '3개월 이상',
    tags: ['#초보눈높이맞춤', '#식단피드백빠름', '#동기부여최고'],
    comment:
      '헬스장 등록만 3번 하고 안 갔던 사람인데 민지쌤 만나고 주 4회 출석 도장 찍고 있어요. 닭가슴살만 강요 안 하시고 편의점 조합까지 알려주셔서 스트레스 없이 6kg 뺐습니다!',
    wouldRecommend: true,
    helpfulCount: 16,
    createdAt: '4일 전',
    timestamp: Date.now() - 1000 * 60 * 60 * 96,
  },
  {
    id: 'rev-107',
    trainerId: 'trainer-hyunwoo',
    anonymousAlias: '여의도 직장인 #329',
    rating: 5,
    purpose: '1회 체험/OT',
    duration: '1회 체험/OT',
    tags: ['#무리한영업없음', '#초보눈높이맞춤', '#자세교정확실'],
    comment:
      '무료 OT 받으면 PT 등록하라고 압박할까 봐 걱정했는데 전혀 그런 거 없이 제 어깨 비대칭 원인이랑 혼자 할 수 있는 머신 4개 세팅값까지 메모장에 적어주셨습니다. 신뢰가 가서 결국 20회 결제했어요.',
    wouldRecommend: true,
    helpfulCount: 31,
    createdAt: '12시간 전',
    timestamp: Date.now() - 1000 * 60 * 60 * 12,
  },
  {
    id: 'rev-108',
    trainerId: 'trainer-yuna',
    anonymousAlias: '익명의 바디체크 #645',
    rating: 5,
    purpose: '바디프로필',
    duration: '3개월 이상',
    tags: ['#자세교정확실', '#스파르타텐션', '#동기부여최고'],
    comment:
      '레그프레스 할 때마다 앞벅지만 터졌는데 유나 코치님이 발 위치 3cm만 바꿨는데 엉덩이에 불나는 느낌을 처음 겪어봤어요. 디테일이 남다르십니다.',
    wouldRecommend: true,
    helpfulCount: 15,
    createdAt: '6일 전',
    timestamp: Date.now() - 1000 * 60 * 60 * 144,
  },
];

const ANONYMOUS_ADJECTIVES = [
  '익명의',
  '새벽반',
  '오늘도',
  '열정적인',
  '꾸준한',
  '득근하는',
  '성실한',
  '건강한',
];

const ANONYMOUS_NOUNS = [
  '덤벨러',
  '스쿼트왕',
  '프로틴',
  '바디체커',
  '벤치프레스',
  '러닝머신',
  '헬린이',
  '운동메이트',
];

export function generateAnonymousAlias(): string {
  const adj = ANONYMOUS_ADJECTIVES[Math.floor(Math.random() * ANONYMOUS_ADJECTIVES.length)];
  const noun = ANONYMOUS_NOUNS[Math.floor(Math.random() * ANONYMOUS_NOUNS.length)];
  const num = Math.floor(100 + Math.random() * 899);
  return `${adj} ${noun} #${num}`;
}
