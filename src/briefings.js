export const uiCopy = {
  en: {
    dashboardTitle: 'US Stocks & Futures Financial Briefing',
    subtitle: 'Professional daily intelligence stream for active traders',
    language: 'Language',
    marketWatch: 'Market Watch',
    upcoming: 'Scheduled Briefings (KST)',
    focusedNews: 'Smart Filtered News',
    aboutMe: 'About Me',
    profile:
      'A visual artist sculpting dreams by night, seeking the spot between cute and sophisticated.',
    readMore: 'Read More',
    noNews: 'No filtered stories right now. Edge Function refresh is pending.',
    sources: 'Sources',
    sundayOutlook: 'Weekly Sunday Outlook (ICT Methodology)',
  },
  ko: {
    dashboardTitle: '미국 주식/선물 파이낸셜 브리핑',
    subtitle: '액티브 트레이더를 위한 전문 데일리 인텔리전스',
    language: '언어',
    marketWatch: '시장 모니터',
    upcoming: '핵심 브리핑 일정 (KST)',
    focusedNews: '스마트 필터 뉴스',
    aboutMe: '소개',
    profile: '밤에는 꿈을 조각하는 비주얼 아티스트, 귀여움과 세련됨 사이의 균형점을 찾고 있습니다.',
    readMore: '원문 보기',
    noNews: '필터링된 뉴스가 아직 없습니다. Edge Function 갱신을 기다리는 중입니다.',
    sources: '출처',
    sundayOutlook: '주간 일요일 아웃룩 (ICT 방법론)',
  },
};

export const schedule = [
  {
    key: 'morning',
    time: '07:00',
    title: {
      en: 'Morning Close Brief',
      ko: '모닝 마감 브리핑',
    },
    detail: {
      en: 'US market close wrap, Bloomberg/CNN/Economist digest, and expected impact on Korean equities.',
      ko: '미국장 마감 요약, Bloomberg/CNN/Economist 핵심 정리, 한국 증시에 미칠 영향 분석.',
    },
    icon: 'sunrise',
  },
  {
    key: 'euro',
    time: '16:00',
    title: {
      en: 'EU Open + US Futures Pulse',
      ko: '유럽장 오픈 + 미국 선물 추적',
    },
    detail: {
      en: 'European open status and real-time Nasdaq/S&P futures direction check.',
      ko: '유럽장 개장 흐름과 나스닥/S&P 선물의 실시간 방향성 점검.',
    },
    icon: 'globe',
  },
  {
    key: 'premarket',
    time: '21:30',
    title: {
      en: 'US Pre-market Final Check',
      ko: '미국장 프리마켓 최종 점검',
    },
    detail: {
      en: 'Final headline scan one hour before US open, including CPI and other macro indicators.',
      ko: '미국장 개장 1시간 전 최종 뉴스 점검 및 CPI 등 주요 거시지표 체크.',
    },
    icon: 'clock',
  },
  {
    key: 'weekly',
    time: 'Sunday',
    title: {
      en: 'Economic Calendar + ICT Outlook',
      ko: '경제 캘린더 + ICT 아웃룩',
    },
    detail: {
      en: 'Weekly setup focused on key events, liquidity zones, and ICT methodology narrative.',
      ko: '주요 이벤트, 유동성 구간, ICT 내러티브 중심의 주간 시나리오 브리핑.',
    },
    icon: 'calendar',
  },
];

export const seedNews = [
  {
    id: '1',
    source: 'Bloomberg',
    title: 'Nvidia and Samsung supply chain gains as AI chip demand rebounds',
    link: 'https://www.bloomberg.com/',
    content:
      'US semiconductor names rose after new guidance pointed to stronger AI accelerator demand. Samsung suppliers in Korea tracked gains amid optimism on memory pricing recovery. Futures markets signaled risk-on tone ahead of the US cash open.',
    published_at: new Date().toISOString(),
  },
  {
    id: '2',
    source: 'Reuters',
    title: 'Defense contractors lead premarket as geopolitical risk lifts futures hedging flows',
    link: 'https://www.reuters.com/',
    content:
      'US defense stocks outperformed in premarket trade as investors increased hedges around geopolitical headlines. S&P 500 futures remained range-bound but volume climbed into the European session. Korean defense exporters were highlighted by analysts as sympathy beneficiaries.',
    published_at: new Date().toISOString(),
  },
  {
    id: '3',
    source: 'Economist',
    title: 'Consumer disinflation trend could reshape Fed path after next CPI release',
    link: 'https://www.economist.com/',
    content:
      'Economists expect core inflation to moderate, opening debate on a shallower rate trajectory. Nasdaq futures drifted higher as duration-sensitive sectors stabilized. Traders in Seoul watched implications for foreign flows into Korea tech.',
    published_at: new Date().toISOString(),
  },
];
