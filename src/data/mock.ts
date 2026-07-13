export type Genre = '판타지' | '무협' | '현대판타지' | '로맨스' | '로판' | 'BL' | '대체역사';
export type Status = '연재' | '완결' | '신작' | '휴재';

export interface Episode {
  id: string;
  title: string;
  content: string;
  wordCount: number;
  publishedAt: string;
  views: number;
}

export interface Novel {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  synopsis: string;
  genres: Genre[];
  status: Status;
  views: number;
  likes: number;
  rating: number;
  episodes: Episode[];
  isAdult: boolean;
  isExclusive: boolean;
}

export const generateMockNovels = (): Novel[] => {
  const genres: Genre[] = ['판타지', '무협', '현대판타지', '로맨스', '로판', '대체역사'];
  const titles = [
    '검술명가 막내아들', '나 혼자만 레벨업', '화산귀환', '전지적 독자 시점', 
    '환생표사', '백작가의 망나니가 되었다', '재벌집 막내아들', '나노 마신', 
    '신입사원 김철수', '천마육성', '광마회귀', '무당기협', '이세계 검은머리 외국인',
    '아기 폭군', '공녀님의 이중생활', '악역의 엔딩은 죽음뿐', '북검전기', '튜토리얼이 너무 어렵다',
    '멸망한 세계의 사냥꾼', '회귀도 13번이면 지랄맞다'
  ];
  
  const authors = ['산경', '추공', '비가', '싱숑', '수정', '유려한', '우각', '지갑송', '글쟁이S', '한산이가'];

  return titles.map((title, index) => {
    const novelGenres = [genres[index % genres.length]];
    if (index % 3 === 0) novelGenres.push(genres[(index + 1) % genres.length]);

    const episodeCount = 10 + (index * 7) % 50;
    const episodes: Episode[] = Array.from({ length: episodeCount }).map((_, epIndex) => ({
      id: `ep-${index}-${epIndex}`,
      title: `${epIndex + 1}화. ${['시작', '위기', '절정', '결말', '새로운 만남'][epIndex % 5]}`,
      content: `이것은 ${title}의 ${epIndex + 1}화 내용입니다. \n\n 주인공은 눈을 떴다. 사방이 어두웠다.\n"이곳은 어디지?"\n기억이 가물가물하다. 하지만 분명한 것은 하나 있었다.\n살아남아야 한다는 것.\n\n[시스템이 가동됩니다.]\n\n머릿속에서 울리는 기계음에 주인공은 헛웃음을 지었다. 또 시작인가.\n\n... (계속) ...`,
      wordCount: 4500 + Math.floor(Math.random() * 1000),
      publishedAt: new Date(Date.now() - (episodeCount - epIndex) * 86400000).toISOString(),
      views: Math.floor(Math.random() * 50000) + 1000,
    }));

    return {
      id: `novel-${index}`,
      title,
      author: authors[index % authors.length],
      coverUrl: `https://picsum.photos/seed/novel${index}/400/600`,
      synopsis: `${title} - 한 남자의 처절한 복수극이 시작된다.\n세상은 그를 버렸지만, 그는 세상을 버리지 않았다.\n끝없는 기연과 시련 속에서 피어나는 진정한 먼치킨의 길!\n\n"내가 바로 법이다."\n\n압도적인 스케일과 숨막히는 전개! 지금 확인하세요.`,
      genres: novelGenres,
      status: index % 7 === 0 ? '완결' : (index % 5 === 0 ? '신작' : '연재'),
      views: Math.floor(Math.random() * 50000000) + 10000,
      likes: Math.floor(Math.random() * 500000) + 1000,
      rating: 4.0 + Math.random(),
      episodes: episodes.reverse(), // 최신화가 먼저 오도록
      isAdult: index % 11 === 0,
      isExclusive: index % 2 === 0,
    };
  });
};

export const MOCK_NOVELS = generateMockNovels();
export interface BannerItem {
  id: string;
  type: 'novel' | 'event';
  title: string;
  subtitle: string;
  coverUrl: string;
  author?: string;
  genres?: Genre[];
  novelId?: string;
  link?: string;
  color?: string;
}

export const BANNERS: BannerItem[] = [
  {
    id: 'banner-event-1',
    type: 'event',
    title: '여름 맞이 판타지 대축제!',
    subtitle: '최대 50% 코인 백팩 이벤트 진행 중',
    coverUrl: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=800&auto=format&fit=crop',
    link: '/event/summer',
    color: '#0d1b2a'
  },
  ...MOCK_NOVELS.slice(0, 3).map(n => ({
    id: `banner-novel-${n.id}`,
    type: 'novel' as const,
    title: n.title,
    subtitle: n.synopsis.split('\n')[0],
    coverUrl: n.coverUrl,
    author: n.author,
    genres: n.genres,
    novelId: n.id,
    color: '#1a1a24'
  })),
  {
    id: 'banner-event-2',
    type: 'event',
    title: '신작 열전 랭킹전',
    subtitle: '투표만 해도 무료 이용권 100% 지급',
    coverUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop',
    link: '/event/voting',
    color: '#2a1b1b'
  }
];
export const TODAYS_BEST = [...MOCK_NOVELS].sort((a, b) => b.views - a.views).slice(0, 10);
export const NEW_AND_HOT = MOCK_NOVELS.filter(n => n.status === '신작').slice(0, 10);
export const COMPLETED_BEST = MOCK_NOVELS.filter(n => n.status === '완결').sort((a, b) => b.rating - a.rating).slice(0, 10);
