export interface SearchVideoItem {
  kind: string;
  etag: string;
  id: {
    kind: string;
    videoId: string;
  };
  snippet: {
    publishedAt: string;
    channelId: string;
    title: string;
    description: string;
    thumbnails: {
      default: {
        url: string;
        width: number;
        height: number;
      };
      medium?: {
        url: string;
        width: number;
        height: number;
      };
      high?: {
        url: string;
        width: number;
        height: number;
      };
    };
    channelTitle: string;
    liveBroadcastContent: string;
    publishTime: string;
  };
}
export interface SearchVideoResult {
  kind: string;
  etag: string;
  nextPageToken?: string;
  prevPageToken?: string;
  regionCode?: string;
  items: SearchVideoItem[];
  pageInfo?: {
    totalResults: number;
    resultsPerPage: number;
  };
}

export interface VideoItem {
  kind: string;
  etag: string;
  id: string;
  channelThumbnailUrl?: string;
  snippet: {
    publishedAt: string;
    channelId: string;
    title: string;
    description: string;
    thumbnails: {
      default: {
        url: string;
        width: number;
        height: number;
      };
      medium?: {
        url: string;
        width: number;
        height: number;
      };
      high?: {
        url: string;
        width: number;
        height: number;
      };
      standard?: {
        url: string;
        width: number;
        height: number;
      };
      maxres?: {
        url: string;
        width: number;
        height: number;
      };
    };
    channelTitle: string;
    tags?: string[];
    categoryId: string;
    liveBroadcastContent: string;
    defaultLanguage: string;
    localized: {
      title: string;
      description: string;
    };
    defaultAudioLanguage: string;
  };
  statistics: {
    viewCount: string;
    likeCount: string;
    favoriteCount: string;
    commentCount: string;
  };
}
export interface FoundVideoResult {
  kind: string;
  etag: string;
  pageInfo?: {
    totalResults: number;
    resultsPerPage: number;
  };
  items: VideoItem[];
}

export interface SearchChannelItem {
  kind: string;
  etag: string;
  id: {
    kind: string;
    channelId: string;
  };
  snippet: {
    publishedAt: string;
    channelId: string;
    title: string;
    description: string;
    thumbnails: {
      default: { url: string };
      medium?: { url: string };
      high?: { url: string };
    };
    channelTitle: string;
    liveBroadcastContent: string;
    publishTime: string;
  };
}
export interface SearchChannelResult {
  kind: string;
  etag: string;
  nextPageToken?: string;
  prevPageToken?: string;
  regionCode?: string;
  pageInfo?: {
    totalResults: number;
    resultsPerPage: number;
  };
  items: SearchChannelItem[];
}

export const SearchVideoResultSample: SearchVideoResult = {
  kind: 'youtube#searchListResponse',
  etag: 'HAWSVJgM1fsot2HnhJizYGlPtDw',
  nextPageToken: 'CGQQAA',
  prevPageToken: 'CDIQAQ',
  regionCode: 'KR',
  pageInfo: {
    totalResults: 1000000,
    resultsPerPage: 50,
  },
  items: [
    {
      kind: 'youtube#searchResult',
      etag: 'YVQcfSdnrPlmp4ut1eExWCedj64',
      id: {
        kind: 'youtube#video',
        videoId: 'IzituDWNQ7I',
      },
      snippet: {
        publishedAt: '2023-05-11T09:41:51Z',
        channelId: 'UCSmFTDwPT5bGvik-EQsaAmg',
        title: '한국 관광 필수 코스',
        description: '사쿠라 #카즈하 #le_sserafim #일본 #한국 #shorts.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/IzituDWNQ7I/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/IzituDWNQ7I/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/IzituDWNQ7I/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '나예최예나',
        liveBroadcastContent: 'none',
        publishTime: '2023-05-11T09:41:51Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'niS2Qda-qgn5U7jsy1fUyaxqmt0',
      id: {
        kind: 'youtube#video',
        videoId: 'kEzi3HlceFw',
      },
      snippet: {
        publishedAt: '2025-05-13T09:39:35Z',
        channelId: 'UCcQTRi69dsVYHN3exePtZ1A',
        title:
          '“이번엔 K-등산이다”…외국인들 푹 빠진 한국 산, 이유는? [경제콘서트] / KBS  2025.05.13.',
        description:
          '외국인들의 한국 여행 필수코스죠. 한복 입고 경복궁 걷고, 길거리 음식 먹고, K-팝 굿즈에 화장품 쇼핑까지. 그런데 최근 뜻밖의 한 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/kEzi3HlceFw/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/kEzi3HlceFw/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/kEzi3HlceFw/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'KBS News',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-13T09:39:35Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '5N_eNQ5dOk6nNrU1xgr-m8eJVhk',
      id: {
        kind: 'youtube#video',
        videoId: 'nUae9VB3HxA',
      },
      snippet: {
        publishedAt: '2025-08-06T20:30:19Z',
        channelId: 'UC3GJ0ogp6f1eDJlKqV3jrSQ',
        title: '외국인들이 원본까지 찾아보는 이유?  힙이란게 폭발하는 한국',
        description:
          "외국인들이 원본까지 찾아보는 한국관광공사의 히트 홍보영상, '범내려온다'를 기억하시나요? 이번엔 '강강술래'가 경주를 배경으로 ...",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/nUae9VB3HxA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/nUae9VB3HxA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/nUae9VB3HxA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'unlockroom',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-06T20:30:19Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '-PWj_mBl6sLPayEuhn0fYacxvak',
      id: {
        kind: 'youtube#video',
        videoId: '6JWOKJuXGx0',
      },
      snippet: {
        publishedAt: '2024-06-05T10:00:03Z',
        channelId: 'UCr7K1Fp0EcaCcKi_DbTqPHg',
        title: '한국관광공사 100선에 선정된 국내 명소🔥',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/6JWOKJuXGx0/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/6JWOKJuXGx0/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/6JWOKJuXGx0/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '렌즈뚜껑 LENSCAP TRAVEL',
        liveBroadcastContent: 'none',
        publishTime: '2024-06-05T10:00:03Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '1t_7gftMSvOo2c2UWpFH39QL24E',
      id: {
        kind: 'youtube#video',
        videoId: 'y5cnpt8-u-c',
      },
      snippet: {
        publishedAt: '2025-07-18T21:01:05Z',
        channelId: 'UCCzXoezn6e6lHuG71e8YU7A',
        title: '민요가 이렇게 힙하다고?  한국 관광 공사 홍보영상 TOP5',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/y5cnpt8-u-c/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/y5cnpt8-u-c/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/y5cnpt8-u-c/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '7080kpop',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-18T21:01:05Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'NPHScMLPyPDgaKwMOQMUhTChziM',
      id: {
        kind: 'youtube#video',
        videoId: 'dQuJxURNSDM',
      },
      snippet: {
        publishedAt: '2025-01-13T14:45:03Z',
        channelId: 'UC8e4GGCLE-oFyl7y7A1KsdQ',
        title: '관광홍보영상의 새로운 패러다임을 연 한국홍보영상',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/dQuJxURNSDM/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/dQuJxURNSDM/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/dQuJxURNSDM/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '하는법',
        liveBroadcastContent: 'none',
        publishTime: '2025-01-13T14:45:03Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'HnnhMF3ac3PbQX-YWmTUzYq08nw',
      id: {
        kind: 'youtube#video',
        videoId: 'DoHpliiiOfA',
      },
      snippet: {
        publishedAt: '2025-08-18T07:00:09Z',
        channelId: 'UC8QdDi9llqSdU90xRWzSJQw',
        title: '최근 실제 외국인들의 한국 여행 코스?ㅋㅋㅋ',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/DoHpliiiOfA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/DoHpliiiOfA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/DoHpliiiOfA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '평양냉면',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-18T07:00:09Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '83hlACI4YEM5xRgE7wuza8qMbHY',
      id: {
        kind: 'youtube#video',
        videoId: 'xLD8oWRmlAE',
      },
      snippet: {
        publishedAt: '2020-07-30T05:49:20Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: 'Feel the Rhythm of KOREA: BUSAN',
        description:
          'Enjoy wonderful attractions of South Korea with a lively, rhythmic sound! Korean Tourism Organization collaborated with an ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/xLD8oWRmlAE/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/xLD8oWRmlAE/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/xLD8oWRmlAE/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'Imagine Your Korea',
        liveBroadcastContent: 'none',
        publishTime: '2020-07-30T05:49:20Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '9LBkG1FTs8cI3q6SiQcc6jpAkko',
      id: {
        kind: 'youtube#video',
        videoId: '3QwQUCs31nk',
      },
      snippet: {
        publishedAt: '2025-06-02T09:35:33Z',
        channelId: 'UC81r3hHm-GWld8IAHKX20Xw',
        title:
          '해외느낌 물씬 풍기는 이국적인 대한민국 여행지TOP 11 #여행 #여행지 #국내여행 #travel',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/3QwQUCs31nk/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/3QwQUCs31nk/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/3QwQUCs31nk/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'Korea travel',
        liveBroadcastContent: 'none',
        publishTime: '2025-06-02T09:35:33Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'qTNZ2hpaeS-N6_vDNuUm2hK6RLA',
      id: {
        kind: 'youtube#video',
        videoId: 'NAO_XNV2iY0',
      },
      snippet: {
        publishedAt: '2025-03-09T12:36:00Z',
        channelId: 'UCB3KQwwE5PsSlGXr7d1lNwQ',
        title: '외국인들이 일본보다 한국에 여행을 오지 않는 이유',
        description:
          '일본생활 #문화충격 #해외생활 #한국여행 #외국인반응 외국인들이 일본보다 한국에 여행을 오지 않는 이유.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/NAO_XNV2iY0/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/NAO_XNV2iY0/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/NAO_XNV2iY0/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '썰 푸는 곳',
        liveBroadcastContent: 'none',
        publishTime: '2025-03-09T12:36:00Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'CtrujJbLAQ-CFdhvlqGlHLKzi_w',
      id: {
        kind: 'youtube#video',
        videoId: 'TCSjw9poIFg',
      },
      snippet: {
        publishedAt: '2025-02-07T08:00:24Z',
        channelId: 'UC9C54LKW5r6mHFnLQksJxkQ',
        title: '한국 관광지의 여행객이 계속 줄어드는 이유',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/TCSjw9poIFg/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/TCSjw9poIFg/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/TCSjw9poIFg/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '웃음충전소',
        liveBroadcastContent: 'none',
        publishTime: '2025-02-07T08:00:24Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'lxD9cijjSjmh8L2t9UAYUnDUq4U',
      id: {
        kind: 'youtube#video',
        videoId: 'YXhINym2g1Y',
      },
      snippet: {
        publishedAt: '2025-05-27T07:55:47Z',
        channelId: 'UC41Ic2Z_XniljS60WCuQ0sg',
        title: '중국과 한국을 동시에 여행한 외국인 부부',
        description:
          '사실 그대로의 정보만을 제공합니다. 꾸준히 정보를 찾고 찾아 여러분께 전해드립니다. BGM Track - niwel-summer breath ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/YXhINym2g1Y/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/YXhINym2g1Y/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/YXhINym2g1Y/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '솔직한여자TV',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-27T07:55:47Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '9A0pFdnr4SImjP-AKnHCQZTNRhM',
      id: {
        kind: 'youtube#video',
        videoId: 'uxbpr11e3e0',
      },
      snippet: {
        publishedAt: '2025-05-12T12:44:42Z',
        channelId: 'UCkinYTS9IHqOEwR1Sze2JTw',
        title:
          '한국 여행왔는데 &quot;왜 안 돼?&quot; 답답한 외국인들…구글 부사장 만나보니 / SBS 8뉴스',
        description:
          '〈앵커〉 구글이 한국의 고정밀 지도를 외국에 반출하는 걸 허용해 달라고 요청했는데 원래 정부가 사흘 뒤까지 결정해야 했지만, 이걸 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/uxbpr11e3e0/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/uxbpr11e3e0/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/uxbpr11e3e0/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'SBS 뉴스',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-12T12:44:42Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'qmFMh6LayGf0q6vCXPlBj1BgJ_Y',
      id: {
        kind: 'youtube#video',
        videoId: 'Xj-1kdUU6_M',
      },
      snippet: {
        publishedAt: '2024-11-10T15:20:25Z',
        channelId: 'UCZgOOtjmyrfIgMvXnzyQB9A',
        title: '한국에서 알려지지 않은 숨은 명소 top10  #한국숨은명소 #한국여행지 #여행추천',
        description:
          '한국에서 알려지지 않은 숨은 명소입니다. #한국숨은명소 #추천여행지 #여행지추천.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/Xj-1kdUU6_M/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/Xj-1kdUU6_M/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/Xj-1kdUU6_M/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '호기심 토끼의 지식놀이터',
        liveBroadcastContent: 'none',
        publishTime: '2024-11-10T15:20:25Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'QJW5ryyCWvLhZRlDpXIMHgMESSk',
      id: {
        kind: 'youtube#video',
        videoId: '29M1hNx0WMY',
      },
      snippet: {
        publishedAt: '2025-07-24T21:00:02Z',
        channelId: 'UCLTaDcMv6aCn7PHetBS16cA',
        title: '외국인들이 충격받는 한국의 숨겨진 디테일들 #해외반응 #한국여행 #외국인반응 #shorts',
        description:
          '엘리베이터 버튼 취소됨. 횡단보도에 그늘막 있음. 식당은 벨 한 번이면 끝남. 의자 안에 옷장 있음. 이게 다 한국 기본임.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/29M1hNx0WMY/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/29M1hNx0WMY/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/29M1hNx0WMY/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '빵쇼',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-24T21:00:02Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'cNnwHgIuJneBY2rVepKyahUeQpw',
      id: {
        kind: 'youtube#video',
        videoId: 'u8yY9S29pJs',
      },
      snippet: {
        publishedAt: '2025-08-17T05:26:37Z',
        channelId: 'UCNmHn61KAwElQGjhVoTyprQ',
        title: '외국에서 난리난 한국 여행 패키지 코스.. ㄷㄷ',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/u8yY9S29pJs/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/u8yY9S29pJs/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/u8yY9S29pJs/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '숏날두',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-17T05:26:37Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'C_HTU21xPyvR9Qb0sfu3MFg1yYg',
      id: {
        kind: 'youtube#video',
        videoId: 'QHaPaDRNr1o',
      },
      snippet: {
        publishedAt: '2024-11-14T08:00:19Z',
        channelId: 'UCvfxFgXgu_QOnFVvef5uvIA',
        title: '중국 여행 갔다가 충격받았는데 한국에서 더 충격받은 외국인',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/QHaPaDRNr1o/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/QHaPaDRNr1o/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/QHaPaDRNr1o/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '이슈킹받네',
        liveBroadcastContent: 'none',
        publishTime: '2024-11-14T08:00:19Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'fXwfWFzMacJ5CqTn6YHKgNcLsW8',
      id: {
        kind: 'youtube#video',
        videoId: 'Wo-woWyqeV8',
      },
      snippet: {
        publishedAt: '2025-05-16T09:45:05Z',
        channelId: 'UCuD1nYuNqJdUI0pjve0SVUw',
        title: '엄청난 비주얼의 외국인이 부산에 와서 한국여행 첫경험',
        description:
          '한국여행 #한국 #외국인반응 #외국인 #해외반응 #스킨케어 #부산여행 #부산 #외국인여자.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/Wo-woWyqeV8/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/Wo-woWyqeV8/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/Wo-woWyqeV8/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '한국 돋보기',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-16T09:45:05Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'a0_BtgoAOxo2iqDAdvFLKaYPpKM',
      id: {
        kind: 'youtube#video',
        videoId: 'urWrRPhDasQ',
      },
      snippet: {
        publishedAt: '2024-08-12T09:00:49Z',
        channelId: 'UCvfxFgXgu_QOnFVvef5uvIA',
        title: '한국 여행중 낯선 남성에게 감동받은 외국인',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/urWrRPhDasQ/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/urWrRPhDasQ/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/urWrRPhDasQ/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '이슈킹받네',
        liveBroadcastContent: 'none',
        publishTime: '2024-08-12T09:00:49Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'zvlvjtqd-fiRIwNB4H5Ip_M47EU',
      id: {
        kind: 'youtube#video',
        videoId: 'iaQjclTi6kw',
      },
      snippet: {
        publishedAt: '2025-08-22T23:39:30Z',
        channelId: 'UCTHCOPwqNfZ0uiKOvFyhGwg',
        title:
          '케데헌 열풍에 한국 관심 &#39;쑥&#39;…경복궁 곳곳 갓 쓴 외국인 / 연합뉴스TV (YonhapnewsTV)',
        description:
          "[앵커] 넷플릭스 영화 '케이팝 데몬 헌터스' 열풍이 장기간 이어지면서 한국 전통 문화나 음식 등에 관심을 갖는 외국인들이 늘고 ...",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/iaQjclTi6kw/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/iaQjclTi6kw/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/iaQjclTi6kw/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '연합뉴스TV',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-22T23:39:30Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '91MFDV8Ct6RnhyhP7GLzvBZ5PRo',
      id: {
        kind: 'youtube#video',
        videoId: 'H_4h7-NxL_U',
      },
      snippet: {
        publishedAt: '2025-06-16T23:05:01Z',
        channelId: 'UCfFbTZ7jWq6jIrxgOOad2NQ',
        title: '한국 산에 미어터지는 외국인들, 관광객 필수코스가 된 K-등산 레전드',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/H_4h7-NxL_U/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/H_4h7-NxL_U/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/H_4h7-NxL_U/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '케이필름',
        liveBroadcastContent: 'none',
        publishTime: '2025-06-16T23:05:01Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'ZoClnyTAL0XJ2iSz9-7DDQNi1t8',
      id: {
        kind: 'youtube#video',
        videoId: 'EIOPUnvjMfg',
      },
      snippet: {
        publishedAt: '2025-07-10T10:33:10Z',
        channelId: 'UCLctTGJKoYfrok4dKWq5EsA',
        title: '아시아 통합 1위 먹은 한국 관광지',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/EIOPUnvjMfg/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/EIOPUnvjMfg/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/EIOPUnvjMfg/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '잼킥',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-10T10:33:10Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'oQjr1JLrvHhQlPL-hodcjAYNOgs',
      id: {
        kind: 'youtube#video',
        videoId: 'k8akaprOMWM',
      },
      snippet: {
        publishedAt: '2024-07-16T15:00:43Z',
        channelId: 'UCTg_voCcrAaZzXTR0IaWgXQ',
        title: '한국에 오는 일본인들 서울 코스 근황 최신편.ver',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/k8akaprOMWM/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/k8akaprOMWM/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/k8akaprOMWM/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '재밌쇼',
        liveBroadcastContent: 'none',
        publishTime: '2024-07-16T15:00:43Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'Se12UW9oswpz_Gk6nN5VVwwdWSs',
      id: {
        kind: 'youtube#video',
        videoId: 'yXa8XOyx__A',
      },
      snippet: {
        publishedAt: '2025-01-18T08:56:36Z',
        channelId: 'UCvfxFgXgu_QOnFVvef5uvIA',
        title: '한국 여행 중에 감동받아 온 가족이 눈물 흘렸다는 외국인',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/yXa8XOyx__A/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/yXa8XOyx__A/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/yXa8XOyx__A/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '이슈킹받네',
        liveBroadcastContent: 'none',
        publishTime: '2025-01-18T08:56:36Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'ouDj410_YVP6txWBX8xRpbcQxBM',
      id: {
        kind: 'youtube#video',
        videoId: 'M6-CmJzKBmo',
      },
      snippet: {
        publishedAt: '2025-01-18T08:17:00Z',
        channelId: 'UCuD1nYuNqJdUI0pjve0SVUw',
        title: '한국과 중국을 여행한 독일인이 느낀 현지인들의 대우 외국인 반응',
        description: '한국여행 #중국여행 #외국인반응 #외국인 #중국 #한국.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/M6-CmJzKBmo/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/M6-CmJzKBmo/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/M6-CmJzKBmo/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '한국 돋보기',
        liveBroadcastContent: 'none',
        publishTime: '2025-01-18T08:17:00Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'fBNPUmu2MQvfKFy1yLWsnlCFSe8',
      id: {
        kind: 'youtube#video',
        videoId: '_FzfuZ804zA',
      },
      snippet: {
        publishedAt: '2025-03-14T03:00:34Z',
        channelId: 'UCzlW9ZjH0wZSP0VMTaiAQYA',
        title: '최근 외국인들 사이에서 난리난 한국 택시기사의 매너',
        description:
          '외국인들이 한국의 택시기사 영상을보고 난리가 났다 #최신 #이슈 #한국 #택시 #택시기사 #해외여행 #외국인 #관광객 #한국여행 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/_FzfuZ804zA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/_FzfuZ804zA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/_FzfuZ804zA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '짤쌤',
        liveBroadcastContent: 'none',
        publishTime: '2025-03-14T03:00:34Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '8vpue2TpxaeSrYHDRYCySAikLbw',
      id: {
        kind: 'youtube#video',
        videoId: 'i8ZXe3PKb3s',
      },
      snippet: {
        publishedAt: '2023-10-24T03:00:27Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: 'QUEENDOM : KOREAN ARCHERY #Suwon #KoreanArchery #VisitKoreaYear',
        description:
          'The magnificent Suwon Hwaseong Fortress contains the history of the Joseon Dynasty. Enjoy the exciting chase and the ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/i8ZXe3PKb3s/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/i8ZXe3PKb3s/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/i8ZXe3PKb3s/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'Imagine Your Korea',
        liveBroadcastContent: 'none',
        publishTime: '2023-10-24T03:00:27Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'KKR3hd51UkAmI4K5vpfK4ilViGk',
      id: {
        kind: 'youtube#video',
        videoId: '1y08tcM49rg',
      },
      snippet: {
        publishedAt: '2025-07-23T09:00:03Z',
        channelId: 'UC2MDW7cjUSt7_Q2F7Cg2Iaw',
        title: '최수빈! 최연준! 최범규! 강태현! 휴닝카이! 투모로우바이투게더! TXT!',
        description:
          '한국관광공사 #공노비 #인천공항 #아르바이트 #알바 #투바투 #tomorrow_x_together #tommorowbytogether #투모로우바이투게더 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/1y08tcM49rg/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/1y08tcM49rg/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/1y08tcM49rg/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '한국관광공사TV',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-23T09:00:03Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'wM-EzLPqjDC2-51lPSS_T4QNGOg',
      id: {
        kind: 'youtube#video',
        videoId: 'F0O2nBBKGT8',
      },
      snippet: {
        publishedAt: '2025-08-19T07:21:33Z',
        channelId: 'UCkinYTS9IHqOEwR1Sze2JTw',
        title:
          '한국 관광 아닌 &#39;점령&#39; 시작…전국이 &#39;제2의 제주&#39; 된다 / SBS / 모아보는 뉴스',
        description:
          "00:00 9월 말 중국인들 모셔라?…무비자에 '조공 관광' 논란 01:04 전국이 제주화? 중국인 무비자 입국에…기대와 불안 교차 03:31 ...",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/F0O2nBBKGT8/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/F0O2nBBKGT8/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/F0O2nBBKGT8/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'SBS 뉴스',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-19T07:21:33Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'euBJEGQQV5eO_VZDfPI3Q4n3dkg',
      id: {
        kind: 'youtube#video',
        videoId: 'eim_EoTIlcc',
      },
      snippet: {
        publishedAt: '2024-12-16T08:05:28Z',
        channelId: 'UCm9mc1pB9jtEvGiWJYowJyQ',
        title: '한국 여행 온 외국인 부녀를 만났습니다 #streetphotography',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/eim_EoTIlcc/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/eim_EoTIlcc/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/eim_EoTIlcc/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '일프레임 1frame',
        liveBroadcastContent: 'none',
        publishTime: '2024-12-16T08:05:28Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'c1K3J9lZO9Ym3B1r_fAHeAaiHI4',
      id: {
        kind: 'youtube#video',
        videoId: 'Ya5c8iNkmRY',
      },
      snippet: {
        publishedAt: '2024-09-01T03:01:24Z',
        channelId: 'UCVyX0JTBmXX112pDLMB9IuA',
        title: '한국여행 중 감동을 받은 외국인',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/Ya5c8iNkmRY/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/Ya5c8iNkmRY/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/Ya5c8iNkmRY/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '김수 (꿈꾸는 돼지)',
        liveBroadcastContent: 'none',
        publishTime: '2024-09-01T03:01:24Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'Gf0-7Cd8c9JzJaLu04Qvidg2YSs',
      id: {
        kind: 'youtube#video',
        videoId: 'RMD91n01DuA',
      },
      snippet: {
        publishedAt: '2021-09-03T04:58:22Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: 'Feel the Rhythm of Korea - Seosan',
        description:
          'Collaborating untold stories of Seosan with the folk song "Ong Heya." "Ong Heya" has a fast tempo and light rhythm and was ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/RMD91n01DuA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/RMD91n01DuA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/RMD91n01DuA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'Imagine Your Korea',
        liveBroadcastContent: 'none',
        publishTime: '2021-09-03T04:58:22Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'Ve_0yh5dNYbYTWGzAyLCPGzf-bI',
      id: {
        kind: 'youtube#video',
        videoId: 'MdeaIVfJva8',
      },
      snippet: {
        publishedAt: '2024-05-24T04:45:31Z',
        channelId: 'UC2MDW7cjUSt7_Q2F7Cg2Iaw',
        title:
          'To. 2024년 취준생。。한국관광공사 채용정보 다 물어봐❛‿˂̵✧😁 영상으로 대답해줄게!(~5.28)',
        description:
          '한국관광공사 #shorts #국내여행 #공기업취업 #공기업취준생 #공공기관 #채용 #채용정보 #무물.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/MdeaIVfJva8/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/MdeaIVfJva8/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/MdeaIVfJva8/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '한국관광공사TV',
        liveBroadcastContent: 'none',
        publishTime: '2024-05-24T04:45:31Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'AhIFMvPVs78zZT-e9pNTe_aO4cg',
      id: {
        kind: 'youtube#video',
        videoId: '2dxWc15CiZs',
      },
      snippet: {
        publishedAt: '2024-12-05T07:12:08Z',
        channelId: 'UCXOE-RKKtrFugQvXXDXpD6A',
        title: '외국인들이 뽑은 한국의 최고 관광지 BEST 15',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/2dxWc15CiZs/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/2dxWc15CiZs/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/2dxWc15CiZs/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '뭐알남 - 뭐든지 알려주는 남자',
        liveBroadcastContent: 'none',
        publishTime: '2024-12-05T07:12:08Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'c8XzSslUovIsN6G0qdj4jRtYzk0',
      id: {
        kind: 'youtube#video',
        videoId: 'b-qUXmB8D-g',
      },
      snippet: {
        publishedAt: '2025-08-28T10:01:12Z',
        channelId: 'UC-3xwY9-kafXGbUpNWmm9DA',
        title:
          '한국에 관광으로 가장 많이 온 나라는? 순위 TOP10  #한국여행 #관광객순위 #한국관광공사',
        description:
          '2024년 한 해 동안 한국을 찾은 외국인 관광객 TOP 10입니다. 중국과 일본이 압도적으로 높은 비중을 차지했고, 대만·미국·홍콩 순 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/b-qUXmB8D-g/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/b-qUXmB8D-g/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/b-qUXmB8D-g/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '인생의 지혜쉼표',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-28T10:01:12Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'zBNhf-AZ3ZoNM5eUnLakc301GLo',
      id: {
        kind: 'youtube#video',
        videoId: 'C0m8_YFGuWM',
      },
      snippet: {
        publishedAt: '2024-07-27T02:16:46Z',
        channelId: 'UCObv7_Y9wlaK6iKBcHwXHlw',
        title: '한 외국인 유튜버를 감동시킨 한국 소도시',
        description: '그의이름은 #도시 #지역.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/C0m8_YFGuWM/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/C0m8_YFGuWM/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/C0m8_YFGuWM/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '그의이름은',
        liveBroadcastContent: 'none',
        publishTime: '2024-07-27T02:16:46Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'ClLTtRlDji8TGBSO8Y5if2xMoOg',
      id: {
        kind: 'youtube#video',
        videoId: 'jSurvJsRMk4',
      },
      snippet: {
        publishedAt: '2014-12-29T14:09:30Z',
        channelId: 'UChlgI3UHCOnwUGzWzbJ3H5w',
        title: '&quot;한국관광? 볼 것도, 먹을 것도 없네&quot; / YTN',
        description:
          "[앵커] 올해 우리나라에 입국한 외국인 관광객이 사상 처음으로 1400만명을 넘었습니다. 600만 명이 넘게 방한한 중국 관광객 '요우커' ...",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/jSurvJsRMk4/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/jSurvJsRMk4/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/jSurvJsRMk4/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: ' YTN',
        liveBroadcastContent: 'none',
        publishTime: '2014-12-29T14:09:30Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'fNExv2sLOLJdlXM15eCOP-4Eeo4',
      id: {
        kind: 'youtube#video',
        videoId: 'vBaXqMe415U',
      },
      snippet: {
        publishedAt: '2024-12-25T12:04:13Z',
        channelId: 'UCacmLlxhyME9V6xh1MNUoPg',
        title: '일본사람이 말해주는 한국여행이 충격적인 이유',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/vBaXqMe415U/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/vBaXqMe415U/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/vBaXqMe415U/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '지구촌소식',
        liveBroadcastContent: 'none',
        publishTime: '2024-12-25T12:04:13Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'T9ThbQeu8jf6fHTCvoA5hA9vFZU',
      id: {
        kind: 'youtube#video',
        videoId: '9VbMfTXkUCI',
      },
      snippet: {
        publishedAt: '2021-11-04T00:45:00Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: 'Feel the Rhythm of Korea – MOKPO (by 마미손)',
        description:
          'Collaborating the harbor city of Mokpo with a hip-hop reinterpretation of a Korean folk song “Pungnyeonga.” "Pungnyeonga" is a ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/9VbMfTXkUCI/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/9VbMfTXkUCI/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/9VbMfTXkUCI/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'Imagine Your Korea',
        liveBroadcastContent: 'none',
        publishTime: '2021-11-04T00:45:00Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'uC260iofQUjTS8AV32vlOAd7-1o',
      id: {
        kind: 'youtube#video',
        videoId: 'zZgrJ0wlr88',
      },
      snippet: {
        publishedAt: '2025-04-01T14:15:08Z',
        channelId: 'UCbr-SExCDonT0Nb7r7L1DNg',
        title: '한국에 여행온 첫날 어떤 곳인지 깨우친 외국인',
        description:
          '한국에 여행온 첫날 어려움이 발생하지만 많은 한국분들이 그냥 지나치지 않습니다   수준 높은 사람들의 언어수준을 경험하는 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/zZgrJ0wlr88/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/zZgrJ0wlr88/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/zZgrJ0wlr88/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '아깽이',
        liveBroadcastContent: 'none',
        publishTime: '2025-04-01T14:15:08Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'efsYNYe0FyvY7yiP5BAkL1ooIYE',
      id: {
        kind: 'youtube#video',
        videoId: 'ZVR9makxYvw',
      },
      snippet: {
        publishedAt: '2024-09-27T11:00:41Z',
        channelId: 'UCZsg1rkojx4OXb30xjtTRww',
        title:
          '5년간 전국을 다니고 선정한 한국 최고의 여행지 BEST5 /11월 국내여행지 추천 /10월에 가볼만한곳 /국내여행 추천 /통영 여행 /충주 여행 /인천 여행',
        description:
          '11월국내여행지추천 #11월에가볼만한곳 #국내여행 ✅️ Jay쌤여행TV는 드론 비행장치신고, 드론 보험 드론 사업등록을 받았고 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/ZVR9makxYvw/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/ZVR9makxYvw/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/ZVR9makxYvw/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'Jay쌤여행TV',
        liveBroadcastContent: 'none',
        publishTime: '2024-09-27T11:00:41Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'pvwVMPDicDMH1JX41O4dlkwv7d4',
      id: {
        kind: 'youtube#video',
        videoId: '4qpVRlcBkLY',
      },
      snippet: {
        publishedAt: '2025-06-18T03:00:12Z',
        channelId: 'UCg3YdmrYGa2O1IySuWvBT0w',
        title: '내가 지금 뭘 본거지?ㅋㅋ요즘 외국인 한국 여행 클라스 #shorts',
        description: '한국여행 #외국인 #한국인 #북촌 #한옥마을.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/4qpVRlcBkLY/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/4qpVRlcBkLY/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/4qpVRlcBkLY/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'CKOONY',
        liveBroadcastContent: 'none',
        publishTime: '2025-06-18T03:00:12Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'WUKLf_zgUM1bMQDD4C4eEbSaTWQ',
      id: {
        kind: 'youtube#video',
        videoId: 'iBLwSsBuDwQ',
      },
      snippet: {
        publishedAt: '2024-12-09T12:05:02Z',
        channelId: 'UCh9fe0Xbk2vyp2iKqAELIqw',
        title: '모두가 좋아하는 국내 여행지 추천 TOP10',
        description:
          '모두가 좋아하는 국내 여행지 추천 TOP10 Top 10 domestic destinations that everyone likes #세모내모 #한국 #한국인 #한국뉴스 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/iBLwSsBuDwQ/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/iBLwSsBuDwQ/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/iBLwSsBuDwQ/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '세모내모',
        liveBroadcastContent: 'none',
        publishTime: '2024-12-09T12:05:02Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'p3kVNCkhP2L4z6GbBdxQ717RRQE',
      id: {
        kind: 'youtube#video',
        videoId: 'U0KULuIF3uc',
      },
      snippet: {
        publishedAt: '2024-08-20T07:05:53Z',
        channelId: 'UCVeZHIWscs0cuyy_TCKSROg',
        title: '전설적인 한국인을 만났다는 외국인 여행 유튜버',
        description: '전설적인 한국인을 만났다는 외국인 여행 유튜버.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/U0KULuIF3uc/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/U0KULuIF3uc/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/U0KULuIF3uc/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '나만아는겨?',
        liveBroadcastContent: 'none',
        publishTime: '2024-08-20T07:05:53Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '33qb8fdewa89z6t-zjCjdWvfQfU',
      id: {
        kind: 'youtube#video',
        videoId: 'sFqT0sTgZvw',
      },
      snippet: {
        publishedAt: '2025-06-30T11:01:35Z',
        channelId: 'UCSvPlrOdVL2PCLoWh2Ax63Q',
        title: '한국 관광이 망할 수 밖에 없는 이유…',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/sFqT0sTgZvw/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/sFqT0sTgZvw/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/sFqT0sTgZvw/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '뭐하냥',
        liveBroadcastContent: 'none',
        publishTime: '2025-06-30T11:01:35Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'YwvBHdf8J8j3w8FbPSe5dxtVjCo',
      id: {
        kind: 'youtube#video',
        videoId: 'evJKIW1wLS4',
      },
      snippet: {
        publishedAt: '2025-05-11T16:51:00Z',
        channelId: 'UCB3KQwwE5PsSlGXr7d1lNwQ',
        title: '일본인들이 굳이 한국까지 와서 등산을 하고 가는 이유',
        description:
          '일본생활 #한일문화 #해외반응 #등산문화 #일본곰문제 한국을 찾는 일본인 관광객들이 기존의 쇼핑과 카페 투어를 넘어서, 최근에는 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/evJKIW1wLS4/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/evJKIW1wLS4/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/evJKIW1wLS4/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '썰 푸는 곳',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-11T16:51:00Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '98M3lzcWifRxcOuyqH4h6sB_BSM',
      id: {
        kind: 'youtube#video',
        videoId: 'vJeJ7nFCNho',
      },
      snippet: {
        publishedAt: '2025-04-23T10:35:22Z',
        channelId: 'UCm9mc1pB9jtEvGiWJYowJyQ',
        title: '한국 여행 온 외국인 가족이 직접 경험한 한국인들 #streetphotography',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/vJeJ7nFCNho/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/vJeJ7nFCNho/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/vJeJ7nFCNho/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '일프레임 1frame',
        liveBroadcastContent: 'none',
        publishTime: '2025-04-23T10:35:22Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'L3S4f-7A6U4yovHC0CMUGltF_Tw',
      id: {
        kind: 'youtube#video',
        videoId: 'NBLJM_EXbjc',
      },
      snippet: {
        publishedAt: '2025-09-01T00:58:50Z',
        channelId: 'UCkinYTS9IHqOEwR1Sze2JTw',
        title:
          '&#39;한국 로망&#39; 품고 왔더니…&quot;돈 쓰고 싶어도 돈 쓸 곳 없어요&quot; / SBS / 친절한 경제',
        description:
          '〈앵커〉 월요일 친절한 경제 오늘(1일)도 경제부 한지연 기자 나와 있습니다. 한 기자, 요새 우리나라 찾는 외국인들이 부쩍 늘었다 ...',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/NBLJM_EXbjc/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/NBLJM_EXbjc/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/NBLJM_EXbjc/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: 'SBS 뉴스',
        liveBroadcastContent: 'none',
        publishTime: '2025-09-01T00:58:50Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '1drwAosxgClGLnCfz6jEyf_vuLk',
      id: {
        kind: 'youtube#video',
        videoId: 'H3l7BNEeNJc',
      },
      snippet: {
        publishedAt: '2024-12-28T11:19:45Z',
        channelId: 'UCwhTxpLAY-_HN9_D7VJ3vOw',
        title: '한국관광중에 깜짝 놀라버린 외국인커플',
        description: '한국관광중에 깜짝 놀라버린 외국인커플.',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/H3l7BNEeNJc/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/H3l7BNEeNJc/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/H3l7BNEeNJc/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '나라사랑국뽕TV',
        liveBroadcastContent: 'none',
        publishTime: '2024-12-28T11:19:45Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'lf8_hdJVxGyydCGKztmEWega0bs',
      id: {
        kind: 'youtube#video',
        videoId: 'pqbgtu6eULw',
      },
      snippet: {
        publishedAt: '2025-06-30T08:55:01Z',
        channelId: 'UCyGxj0coBOzKGxesEP-IA3g',
        title: '한국 관광객이 2천만명 돌파한다는 이유..jpg',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/pqbgtu6eULw/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/pqbgtu6eULw/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/pqbgtu6eULw/hqdefault.jpg',
            width: 480,
            height: 360,
          },
        },
        channelTitle: '부산고양이',
        liveBroadcastContent: 'none',
        publishTime: '2025-06-30T08:55:01Z',
      },
    },
  ],
};

export const FoundVideoResultSample: FoundVideoResult = {
  kind: 'youtube#videoListResponse',
  etag: 'CPSdhM7Zf2nCPbid3-0WE745N-s',
  items: [
    {
      kind: 'youtube#video',
      etag: '1kQFewlTwPDSybQxRJbCPh8CP-I',
      id: 'j7TFz_dpQpg',
      snippet: {
        publishedAt: '2025-08-30T17:21:38Z',
        channelId: 'UChlgI3UHCOnwUGzWzbJ3H5w',
        title: "'케데헌' 열풍 타고 한국 관광도 고공 행진 조짐 / YTN",
        description:
          "[앵커]\n넷플릭스 애니메이션 '케이팝 데몬 헌터스'가 세계적인 열풍을 일으키면서 YTN서울타워와 낙산공원 등이 명소로 떠올랐습니다.\n\n관광업계는 이 열기가 최근 '큰 손'으로 떠오른 미국인의 한국 관광으로 이어질 수 있도록 대규모 행사를 열고 한국 홍보에 나섰습니다.\n\n뉴욕에서 이승윤 특파원입니다.\n\n[기자]\n미국 내 예선을 통해 선발된 14개 K-팝 댄스팀이 흥겨운 K팝 음악에 맞춰 집단 군무를 선보입니다.\n\n전 세계적으로 인기몰이 중인 '케이팝 데몬 헌터스'의 독창적 세계관을 연상시키는 K팝 댄스 경연 대회와 랜덤 플레이 댄스 현장입니다.\n\n한국 대중문화에 대한 미국 현지의 뜨거운 환호와 관심, 열정이 고스란히 느껴집니다.\n\n'케데헌' 열풍 덕에 최근 미국 버지니아주에서 열린 K-관광 로드쇼엔 무려 4만 명 넘는 인파가 몰려 대성황을 이뤘습니다.\n\n[발레리아 / 미국인 : 한국 문화에 대해 배우는 것이 좋아요. 조선 왕조에 대한 역사를 배웠고, 한복도 직접 입어봤어요.]\n\n[제니·재스민·재클린·애비 / 미국인 : (여러분들은 나중에 한국에 다시 방문하고 싶으신가요?) 그럼요, 예전에 가봤는데 꼭 다시 가고 싶어요.]\n\n한국관광공사는 '케데헌' 열풍이 한국 관광으로 이어질 수 있도록 미국 현지에서 다양한 홍보 활동에 나섰습니다.\n\n미국과 일본, 프랑스 등에서 구글 트렌드 검색 관심도를 보면 북촌과 낙산공원 등 케데헌 속 한국 명소에 대한 관심이 꾸준히 높아지고 있습니다.\n\n팬데믹 이후 중국 유커들의 발길이 끊긴 이후 미국 관광객이 큰 손으로 떠올랐습니다.\n\n2~3일 머무르는 중국, 일본, 타이완 관광객들과 달리 미국인 관광객은 일주일 이상 머무르는 경우가 많고, 쓰는 돈도 많기 때문입니다.\n\nK-콘텐츠 열풍을 타고 미국인 관광객은 상반기에 73만 명이 한국을 방문해 1년 전보다 13.9% 급증했습니다.\n\n또 강달러, 한미 항공 노선 신규 취항 덕분에 미국인의 한국 관광 시장은 앞으로도 성장세가 기대되지만, 트럼프 대통령의 관세로 인한 여행 수요 둔화는 중대 변수로 작용할 전망입니다.\n\n뉴욕에서 YTN 이승윤입니다.\n\n촬영 : 최고은\n화면제공 : 한국관광공사\n\n\n\n\nYTN 이승윤 (risungyoon@ytn.co.kr)\n\n※ '당신의 제보가 뉴스가 됩니다'\n[카카오톡] YTN 검색해 채널 추가\n[전화] 02-398-8585\n[메일] social@ytn.co.kr\n\n▶ 기사 원문 : https://www.ytn.co.kr/_ln/0104_202508310102026470\n▶ 제보 하기 : https://mj.ytn.co.kr/mj/mj_write.php\n\n▣ YTN 유튜브 채널 구독 : http://goo.gl/Ytb5SZ\n\nⓒ YTN 무단 전재, 재배포금지 및 AI 데이터 활용 금지",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/j7TFz_dpQpg/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/j7TFz_dpQpg/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/j7TFz_dpQpg/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/j7TFz_dpQpg/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/j7TFz_dpQpg/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: ' YTN',
        tags: ['source:영상', 'type:방송', 'genre:국제', 'format:리포트', 'person:이승윤'],
        categoryId: '25',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: "'케데헌' 열풍 타고 한국 관광도 고공 행진 조짐 / YTN",
          description:
            "[앵커]\n넷플릭스 애니메이션 '케이팝 데몬 헌터스'가 세계적인 열풍을 일으키면서 YTN서울타워와 낙산공원 등이 명소로 떠올랐습니다.\n\n관광업계는 이 열기가 최근 '큰 손'으로 떠오른 미국인의 한국 관광으로 이어질 수 있도록 대규모 행사를 열고 한국 홍보에 나섰습니다.\n\n뉴욕에서 이승윤 특파원입니다.\n\n[기자]\n미국 내 예선을 통해 선발된 14개 K-팝 댄스팀이 흥겨운 K팝 음악에 맞춰 집단 군무를 선보입니다.\n\n전 세계적으로 인기몰이 중인 '케이팝 데몬 헌터스'의 독창적 세계관을 연상시키는 K팝 댄스 경연 대회와 랜덤 플레이 댄스 현장입니다.\n\n한국 대중문화에 대한 미국 현지의 뜨거운 환호와 관심, 열정이 고스란히 느껴집니다.\n\n'케데헌' 열풍 덕에 최근 미국 버지니아주에서 열린 K-관광 로드쇼엔 무려 4만 명 넘는 인파가 몰려 대성황을 이뤘습니다.\n\n[발레리아 / 미국인 : 한국 문화에 대해 배우는 것이 좋아요. 조선 왕조에 대한 역사를 배웠고, 한복도 직접 입어봤어요.]\n\n[제니·재스민·재클린·애비 / 미국인 : (여러분들은 나중에 한국에 다시 방문하고 싶으신가요?) 그럼요, 예전에 가봤는데 꼭 다시 가고 싶어요.]\n\n한국관광공사는 '케데헌' 열풍이 한국 관광으로 이어질 수 있도록 미국 현지에서 다양한 홍보 활동에 나섰습니다.\n\n미국과 일본, 프랑스 등에서 구글 트렌드 검색 관심도를 보면 북촌과 낙산공원 등 케데헌 속 한국 명소에 대한 관심이 꾸준히 높아지고 있습니다.\n\n팬데믹 이후 중국 유커들의 발길이 끊긴 이후 미국 관광객이 큰 손으로 떠올랐습니다.\n\n2~3일 머무르는 중국, 일본, 타이완 관광객들과 달리 미국인 관광객은 일주일 이상 머무르는 경우가 많고, 쓰는 돈도 많기 때문입니다.\n\nK-콘텐츠 열풍을 타고 미국인 관광객은 상반기에 73만 명이 한국을 방문해 1년 전보다 13.9% 급증했습니다.\n\n또 강달러, 한미 항공 노선 신규 취항 덕분에 미국인의 한국 관광 시장은 앞으로도 성장세가 기대되지만, 트럼프 대통령의 관세로 인한 여행 수요 둔화는 중대 변수로 작용할 전망입니다.\n\n뉴욕에서 YTN 이승윤입니다.\n\n촬영 : 최고은\n화면제공 : 한국관광공사\n\n\n\n\nYTN 이승윤 (risungyoon@ytn.co.kr)\n\n※ '당신의 제보가 뉴스가 됩니다'\n[카카오톡] YTN 검색해 채널 추가\n[전화] 02-398-8585\n[메일] social@ytn.co.kr\n\n▶ 기사 원문 : https://www.ytn.co.kr/_ln/0104_202508310102026470\n▶ 제보 하기 : https://mj.ytn.co.kr/mj/mj_write.php\n\n▣ YTN 유튜브 채널 구독 : http://goo.gl/Ytb5SZ\n\nⓒ YTN 무단 전재, 재배포금지 및 AI 데이터 활용 금지",
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '17059',
        likeCount: '96',
        favoriteCount: '0',
        commentCount: '19',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'oBs4ElaaDchnRVW9QOb1y2WDqAU',
      id: 'a4jTVoTTWnA',
      snippet: {
        publishedAt: '2024-11-22T12:39:33Z',
        channelId: 'UC3-9Ul8LOKJzQMdo1nFb_sQ',
        title: "외국인들이 '한국 관광' 오는 이유 ㄹㅈㄷ",
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/a4jTVoTTWnA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/a4jTVoTTWnA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/a4jTVoTTWnA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/a4jTVoTTWnA/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/a4jTVoTTWnA/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '강석주',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: "외국인들이 '한국 관광' 오는 이유 ㄹㅈㄷ",
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '1598550',
        likeCount: '59332',
        favoriteCount: '0',
        commentCount: '569',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'myqyCsSbn7v6RexSWTHHN1pMewM',
      id: 'v8roDNWoXJY',
      snippet: {
        publishedAt: '2025-03-06T10:33:00Z',
        channelId: 'UCGsdSm0bBUrIb5x_E0UujmQ',
        title: '한국여행왔다가 4천달러 가방을 길에다 두고온 외국인',
        description:
          '#shorts #해외반응 #외국인반응 #한국여행   #koreatravel #한국 #korean #korea #유튜버\n#여행 #서울 #kfood',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/v8roDNWoXJY/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/v8roDNWoXJY/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/v8roDNWoXJY/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/v8roDNWoXJY/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/v8roDNWoXJY/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '월드스토리 World Story ',
        tags: ['국뽕'],
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '한국여행왔다가 4천달러 가방을 길에다 두고온 외국인',
          description:
            '#shorts #해외반응 #외국인반응 #한국여행   #koreatravel #한국 #korean #korea #유튜버\n#여행 #서울 #kfood',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '1135849',
        likeCount: '14198',
        favoriteCount: '0',
        commentCount: '899',
      },
    },
    {
      kind: 'youtube#video',
      etag: '5HfPGjsvI4d2D4ptt7CZLFNiHo8',
      id: 'dqkfpKJw348',
      snippet: {
        publishedAt: '2021-09-03T04:58:06Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: 'Feel the Rhythm of Korea - Gyeongju&Andong',
        description:
          'Introducing a hip-hop version of "Ganggangsullae," in the city of Gyeongju.\n\n"Ganggangsullae" is a folk song for Jeongwol Daeboreum, the festival of the first full moon of the Lunar New Year.  It was typically sung by women, who would gather in a circle, hold hands and dance under the direction of the lead singer.\nThe lyrics are prayers asking for our lives to be full of joy. \n\nEnjoy some of Korea\'s Cultural Heritage Sites alongside this addictive chorus!\n\n*Lyrics added separately\n\n한국의 민요인 ‘강강술래’ 를 재해석한 힙합음악과 어우러진 경주와 안동의 모습을 소개한다.\n\n강강술래는 대개 정월대보름에 부녀자들이 모여 손에 손을 잡고 원형으로 빙글빙글 돌면서 뛰놀때 부르던 민요다.\n유한한 인생에서 즐겁게 노닐며 살기을 염원하는 의미를 담고 있다. \n\n도시 구석구석에 펼쳐진 찬란한 한국의 전통문화유산을 중독적인 후렴구와 함께 감상해보자.\n\n*가사별첨\n\nThe original song will be released on various music channels on September 27th.\n본 오리지널 음원은 9월27일 각종 음원 채널에서 만나보실 수 있습니다.\n\nhttps://open.spotify.com/album/4WPiut74OmhbKBhfj1piZ9?si=_O3ca93QRayzw6wX3Afn1w&dl_branch=1\n\nGanggangsullae (Gyeongju & Andong) (Feat. sogumm) (Prod. GRAY) - Woo \n\nIf a flower blooms, that’s a mountain covered with flowers\nIf a leaf sprouts, that’s a mountain covered with greens\nMoon, moon, dear bright Moon\nThe moon reflected on a mountain and river of the universe\n\nCircle around me, Ganggangsullae\nLeft me with no choice but to play\nBulguk-dong is the home base\nCircle around me, Ganggangsullae\n\nGanggangsullae\nTurn around, slow down\nZone out, not gon’ do anything\nAct dumb\nPockets are heavy but\nI don’t replay again\nGotta pay for the replay\nNot the big hearted, but I’m the lazy grasshopper\nWhich surprises my mother\n\nTo build an alternative school is my first\nAdvance without struggle, I’m four-ball\nOh wait, the goddess of Mercy\nPatience, patience, patience, engrave these letters inside me\n\nStay, stay, everyone says its better off staying still\nI pray for myself, not to be better off\nWhere did you go my love, why can\'t you be here\nMarch, April, it’s taking forever\nThe one that’s frustrated is you, why are you rushing me\nMarch, April, it’s taking forever\n\nMoon, moon, dear bright Moon\nThe moon reflected on a mountain and river of the universe\nKeep circling around and around, Ganggangsullae\nGanggangsullae Ganggangsullae\n\nCircle around me, Ganggangsullae\nLeft me with no choice but to play\nBulguk-dong is the home base\nCircle around me, Ganggangsullae\n\nMoon, moon, dear bright Moon\nThe moon reflected on a mountain and river of the universe\nKeep circling around and around, Ganggangsullae\nGanggangsullae Ganggangsullae\n\n*본 영상 중 이매방 오고무는 1955년 이매방선생이 창작한 작품으로 우봉이매방아트컴퍼니와 저작권계약을 한 영상입니다.\n*본 음원은 국립국악원의 자료를 제공 받아 제작되었습니다.\n\n[제공 자료 가창자]\n- 국가중요무형문화재 제8호 강강술래 예능보유자 김종심\n- 국가중요무형문화재 제8호 강강술래 명예보유자 박부덕\n- 국가중요무형문화재 제8호 강강술래 이수자 이재심\n\n#Gyeongju #Andong #Woo\n#FeeltherhythmofKorea #Cheeruptheworld\n#Meetyousoon  #Kpop #Hiphop \n#Korea #Travel #AOMG\n#Ganggangsullae #강강술래\n#필더리듬오브코리아 #힙합 #한국여행\n#경주 #안동 #에이오엠지 #우원재',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/dqkfpKJw348/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/dqkfpKJw348/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/dqkfpKJw348/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/dqkfpKJw348/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/dqkfpKJw348/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'Imagine Your Korea',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: 'Feel the Rhythm of Korea - Gyeongju&Andong',
          description:
            'Introducing a hip-hop version of "Ganggangsullae," in the city of Gyeongju.\n\n"Ganggangsullae" is a folk song for Jeongwol Daeboreum, the festival of the first full moon of the Lunar New Year.  It was typically sung by women, who would gather in a circle, hold hands and dance under the direction of the lead singer.\nThe lyrics are prayers asking for our lives to be full of joy. \n\nEnjoy some of Korea\'s Cultural Heritage Sites alongside this addictive chorus!\n\n*Lyrics added separately\n\n한국의 민요인 ‘강강술래’ 를 재해석한 힙합음악과 어우러진 경주와 안동의 모습을 소개한다.\n\n강강술래는 대개 정월대보름에 부녀자들이 모여 손에 손을 잡고 원형으로 빙글빙글 돌면서 뛰놀때 부르던 민요다.\n유한한 인생에서 즐겁게 노닐며 살기을 염원하는 의미를 담고 있다. \n\n도시 구석구석에 펼쳐진 찬란한 한국의 전통문화유산을 중독적인 후렴구와 함께 감상해보자.\n\n*가사별첨\n\nThe original song will be released on various music channels on September 27th.\n본 오리지널 음원은 9월27일 각종 음원 채널에서 만나보실 수 있습니다.\n\nhttps://open.spotify.com/album/4WPiut74OmhbKBhfj1piZ9?si=_O3ca93QRayzw6wX3Afn1w&dl_branch=1\n\nGanggangsullae (Gyeongju & Andong) (Feat. sogumm) (Prod. GRAY) - Woo \n\nIf a flower blooms, that’s a mountain covered with flowers\nIf a leaf sprouts, that’s a mountain covered with greens\nMoon, moon, dear bright Moon\nThe moon reflected on a mountain and river of the universe\n\nCircle around me, Ganggangsullae\nLeft me with no choice but to play\nBulguk-dong is the home base\nCircle around me, Ganggangsullae\n\nGanggangsullae\nTurn around, slow down\nZone out, not gon’ do anything\nAct dumb\nPockets are heavy but\nI don’t replay again\nGotta pay for the replay\nNot the big hearted, but I’m the lazy grasshopper\nWhich surprises my mother\n\nTo build an alternative school is my first\nAdvance without struggle, I’m four-ball\nOh wait, the goddess of Mercy\nPatience, patience, patience, engrave these letters inside me\n\nStay, stay, everyone says its better off staying still\nI pray for myself, not to be better off\nWhere did you go my love, why can\'t you be here\nMarch, April, it’s taking forever\nThe one that’s frustrated is you, why are you rushing me\nMarch, April, it’s taking forever\n\nMoon, moon, dear bright Moon\nThe moon reflected on a mountain and river of the universe\nKeep circling around and around, Ganggangsullae\nGanggangsullae Ganggangsullae\n\nCircle around me, Ganggangsullae\nLeft me with no choice but to play\nBulguk-dong is the home base\nCircle around me, Ganggangsullae\n\nMoon, moon, dear bright Moon\nThe moon reflected on a mountain and river of the universe\nKeep circling around and around, Ganggangsullae\nGanggangsullae Ganggangsullae\n\n*본 영상 중 이매방 오고무는 1955년 이매방선생이 창작한 작품으로 우봉이매방아트컴퍼니와 저작권계약을 한 영상입니다.\n*본 음원은 국립국악원의 자료를 제공 받아 제작되었습니다.\n\n[제공 자료 가창자]\n- 국가중요무형문화재 제8호 강강술래 예능보유자 김종심\n- 국가중요무형문화재 제8호 강강술래 명예보유자 박부덕\n- 국가중요무형문화재 제8호 강강술래 이수자 이재심\n\n#Gyeongju #Andong #Woo\n#FeeltherhythmofKorea #Cheeruptheworld\n#Meetyousoon  #Kpop #Hiphop \n#Korea #Travel #AOMG\n#Ganggangsullae #강강술래\n#필더리듬오브코리아 #힙합 #한국여행\n#경주 #안동 #에이오엠지 #우원재',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '33714039',
        likeCount: '155046',
        favoriteCount: '0',
        commentCount: '5141',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'xtJlnmCAbVigIoHio2fDjFA0qWU',
      id: 'EJXXReXVPMo',
      snippet: {
        publishedAt: '2025-08-08T10:13:57Z',
        channelId: 'UCw82raJTgO6EhwvCb29_-Dw',
        title: '케데헌 때문에 완전히 바뀐 한국여행 필수 코스 TOP3',
        description:
          '케이팝 데몬 헌터스가 전 세계적으로 신드롬을 일으키며 한국여행이 큰 인기를 끌고 있습니다\n#쇼츠 #해외반응',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/EJXXReXVPMo/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/EJXXReXVPMo/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/EJXXReXVPMo/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/EJXXReXVPMo/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/EJXXReXVPMo/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '히스토리',
        tags: ['케이팝 데몬 헌터스 해외반응', '케이팝 데몬 헌터스 리액션', '케데헌 실제 장소'],
        categoryId: '24',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '케데헌 때문에 완전히 바뀐 한국여행 필수 코스 TOP3',
          description:
            '케이팝 데몬 헌터스가 전 세계적으로 신드롬을 일으키며 한국여행이 큰 인기를 끌고 있습니다\n#쇼츠 #해외반응',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '452448',
        likeCount: '4456',
        favoriteCount: '0',
        commentCount: '110',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'bo-B1kId94nDT1o4rlo2tQJSsv4',
      id: '-ckhl9OPF9o',
      snippet: {
        publishedAt: '2025-07-10T01:00:34Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: 'Echoes of Korea – Jeolla #ImagineYourKorea #Echoes_of_Korea #Jeolla',
        description:
          "Korea is a place where contrasts live in harmony.\nEnergy and stillness, culture and nature, tradition and modernity—all coexisting in one vibrant country.\nWe're now revealing a fresh take on Korea's unique regional charms.\n\nFeel the heartfelt beauty of Jeolla-do through korean traditional dance 'seungmu', a graceful traditional dance reimagined with modern and traditional music in perfect harmony.\n\n[Tourist Attractions in the Video] \n📍 Military Headquarters of Jeolla-do Province, Gangjin\n📍 Dosoram Hermitage, Haenam\n📍 Maengjongjuk Bamboo Grove, Gochangeupseong Walled Town, Gochang\n📍 Uhwajeong Pavilion, Jeongeup\n📍 Daehan Dawon Tea Plantation, Boseong\n📍 Mireuksa Temple Site, Iksan\n📍 Sani Garden, Haenam\n📍 Suncheonman National Garden, Suncheon\n📍 Chaeseokgang Cliff, Buan\n📍 Dolsando Island, Yeosu\n📍 Seonamsa Temple, Suncheon\n\n[Culinary Highlights]\n🥄 Local Cuisine of Jeolla\n🥄 Korean Tea Ceremony\n\nBackground music composed by @wool_music\n\n[Visit Korea] Everything about traveling to Korea\nEnglish : https://bit.ly/44h7gii\nJapanese : https://bit.ly/4l26WJK\nSimplified Chinese : https://bit.ly/4e3HQIe\nTraditional Chinese : https://bit.ly/3FIQ5No\n\n역동성과 고요, 문화와 자연, 전통과 현대\n서로 다른 것들이 조화를 이루며 공존하는 나라 대한민국\n각 지역 별 특색으로 가득한 모습을 새롭게 선보입니다.\n\n전통과 현대가 어우러진 음악과, 전통을 지키며 선을 살린 승무로 표현된\n전라도만의 가슴을 동하게 할 아름다움을 직접 느껴보세요!\n\n[영상 속 관광지]\n📍 강진 병영성\n📍 해남 도솔암\n📍 고창 고창읍성 맹종죽림\n📍 정읍 내장산 우화정\n📍 보성 대한다원 녹차밭\n📍 익산 미륵사지\n📍 해남 산이정원\n📍 순천 순천만국가정원\n📍 부안 채석강 해식동굴\n📍 여수 돌산도\n📍 순천 선암사\n\n[영상 속 즐길거리]\n🥄 전라 향토 음식\n🥄 한국 다도\n\nBackground music composed by @wool_music\n\n⁕ 이 영상은 전문가의 고증을 거쳐 제작되었습니다\n\n[대한민국 구석구석] 한국 여행에 대한 모든 것\n한국어 : https://bit.ly/3T16oYR\n영어 :  https://bit.ly/44h7gii\n일본어 : https://bit.ly/4l26WJK\n중국어(간체) :  https://bit.ly/4e3HQIe\n중국어(번체) : https://bit.ly/3FIQ5No\n\n#KOREA #KOREATOUR #KOREATRAVEL #KOREATRIP #Echoes_of_Korea #Jeolla",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/-ckhl9OPF9o/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/-ckhl9OPF9o/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/-ckhl9OPF9o/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/-ckhl9OPF9o/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/-ckhl9OPF9o/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'Imagine Your Korea',
        tags: [
          'travelkorea',
          'tripkorea',
          'todoinkorea',
          '한국',
          '한국관광',
          '한국여행',
          '여행',
          '한국관광공사',
          '전라도여행',
          '전라도',
          '승무',
        ],
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: 'Echoes of Korea – Jeolla #ImagineYourKorea #Echoes_of_Korea #Jeolla',
          description:
            "Korea is a place where contrasts live in harmony.\nEnergy and stillness, culture and nature, tradition and modernity—all coexisting in one vibrant country.\nWe're now revealing a fresh take on Korea's unique regional charms.\n\nFeel the heartfelt beauty of Jeolla-do through korean traditional dance 'seungmu', a graceful traditional dance reimagined with modern and traditional music in perfect harmony.\n\n[Tourist Attractions in the Video] \n📍 Military Headquarters of Jeolla-do Province, Gangjin\n📍 Dosoram Hermitage, Haenam\n📍 Maengjongjuk Bamboo Grove, Gochangeupseong Walled Town, Gochang\n📍 Uhwajeong Pavilion, Jeongeup\n📍 Daehan Dawon Tea Plantation, Boseong\n📍 Mireuksa Temple Site, Iksan\n📍 Sani Garden, Haenam\n📍 Suncheonman National Garden, Suncheon\n📍 Chaeseokgang Cliff, Buan\n📍 Dolsando Island, Yeosu\n📍 Seonamsa Temple, Suncheon\n\n[Culinary Highlights]\n🥄 Local Cuisine of Jeolla\n🥄 Korean Tea Ceremony\n\nBackground music composed by @wool_music\n\n[Visit Korea] Everything about traveling to Korea\nEnglish : https://bit.ly/44h7gii\nJapanese : https://bit.ly/4l26WJK\nSimplified Chinese : https://bit.ly/4e3HQIe\nTraditional Chinese : https://bit.ly/3FIQ5No\n\n역동성과 고요, 문화와 자연, 전통과 현대\n서로 다른 것들이 조화를 이루며 공존하는 나라 대한민국\n각 지역 별 특색으로 가득한 모습을 새롭게 선보입니다.\n\n전통과 현대가 어우러진 음악과, 전통을 지키며 선을 살린 승무로 표현된\n전라도만의 가슴을 동하게 할 아름다움을 직접 느껴보세요!\n\n[영상 속 관광지]\n📍 강진 병영성\n📍 해남 도솔암\n📍 고창 고창읍성 맹종죽림\n📍 정읍 내장산 우화정\n📍 보성 대한다원 녹차밭\n📍 익산 미륵사지\n📍 해남 산이정원\n📍 순천 순천만국가정원\n📍 부안 채석강 해식동굴\n📍 여수 돌산도\n📍 순천 선암사\n\n[영상 속 즐길거리]\n🥄 전라 향토 음식\n🥄 한국 다도\n\nBackground music composed by @wool_music\n\n⁕ 이 영상은 전문가의 고증을 거쳐 제작되었습니다\n\n[대한민국 구석구석] 한국 여행에 대한 모든 것\n한국어 : https://bit.ly/3T16oYR\n영어 :  https://bit.ly/44h7gii\n일본어 : https://bit.ly/4l26WJK\n중국어(간체) :  https://bit.ly/4e3HQIe\n중국어(번체) : https://bit.ly/3FIQ5No\n\n#KOREA #KOREATOUR #KOREATRAVEL #KOREATRIP #Echoes_of_Korea #Jeolla",
        },
        defaultAudioLanguage: 'en',
      },
      statistics: {
        viewCount: '15116733',
        likeCount: '22598',
        favoriteCount: '0',
        commentCount: '2316',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'rwZIhryDjddBw_46t_JKDbkAA4I',
      id: 'CHGpjXbwZkM',
      snippet: {
        publishedAt: '2025-07-24T01:00:09Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: '[Never Ending Korea with PARK BO GUM] - TEASER',
        description:
          '✨The most anticipated star-studded casting of 2025!✨\nLight, sound, people, scenery — a place where every moment becomes a movie, Korea\nand the main character is none other than ‘You’\n\nJoin actor PARK BO GUM\non a never ending journey across Korea.\nNow is your time to become the main character of this story!\n\n✨ Starring | PARK BO GUM\n🎥 Produced by | Korea Tourism Organization\n📍 Location | Anywhere in Korea\n\n📅 Full episode to be released on July 29\n\n[Visit Korea] Everything about traveling to Korea\nEnglish : https://bit.ly/44h7gii\nJapanese : https://bit.ly/4l26WJK\nSimplified Chinese : https://bit.ly/4e3HQIe\nTraditional Chinese : https://bit.ly/3FIQ5No\n\n✨2025년, 가장 기대되는 초호화 캐스팅!✨\n빛, 소리, 사람, 풍경 — 모든 순간이 영화가 되는 곳, 한국\n그리고 그 주인공은 바로 ‘당신’\n\n배우 박보검과 함께 떠나는\n끝없이 펼쳐지는 한국 여행 이야기.\n지금, 그 이야기의 주인공이 되어 주세요!\n\n✨ 출연 | 박보검\n🎥 제작 | 한국관광공사\n📍 로케이션 | 한국 어디든\n\n📅 7월 29일, 본편 공개 예정\n\n[대한민국 구석구석] 한국 여행에 대한 모든 것\n한국어 : https://bit.ly/3T16oYR\n영어 :  https://bit.ly/44h7gii\n일본어 : https://bit.ly/4l26WJK\n중국어(간체) :  https://bit.ly/4e3HQIe\n중국어(번체) : https://bit.ly/3FIQ5No\n\n#KOREA #KOREATOUR #KOREATRAVEL #KOREATRIP #VISITKOREA\n#Korea #KoreaTourism #KoreaTravel #Travel #KoreaTourismOrganization \n#ParkBoGum #NeverEndingKorea #PARKBOGUM',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/CHGpjXbwZkM/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/CHGpjXbwZkM/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/CHGpjXbwZkM/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/CHGpjXbwZkM/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/CHGpjXbwZkM/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'Imagine Your Korea',
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '[Never Ending Korea with PARK BO GUM] - TEASER',
          description:
            '✨The most anticipated star-studded casting of 2025!✨\nLight, sound, people, scenery — a place where every moment becomes a movie, Korea\nand the main character is none other than ‘You’\n\nJoin actor PARK BO GUM\non a never ending journey across Korea.\nNow is your time to become the main character of this story!\n\n✨ Starring | PARK BO GUM\n🎥 Produced by | Korea Tourism Organization\n📍 Location | Anywhere in Korea\n\n📅 Full episode to be released on July 29\n\n[Visit Korea] Everything about traveling to Korea\nEnglish : https://bit.ly/44h7gii\nJapanese : https://bit.ly/4l26WJK\nSimplified Chinese : https://bit.ly/4e3HQIe\nTraditional Chinese : https://bit.ly/3FIQ5No\n\n✨2025년, 가장 기대되는 초호화 캐스팅!✨\n빛, 소리, 사람, 풍경 — 모든 순간이 영화가 되는 곳, 한국\n그리고 그 주인공은 바로 ‘당신’\n\n배우 박보검과 함께 떠나는\n끝없이 펼쳐지는 한국 여행 이야기.\n지금, 그 이야기의 주인공이 되어 주세요!\n\n✨ 출연 | 박보검\n🎥 제작 | 한국관광공사\n📍 로케이션 | 한국 어디든\n\n📅 7월 29일, 본편 공개 예정\n\n[대한민국 구석구석] 한국 여행에 대한 모든 것\n한국어 : https://bit.ly/3T16oYR\n영어 :  https://bit.ly/44h7gii\n일본어 : https://bit.ly/4l26WJK\n중국어(간체) :  https://bit.ly/4e3HQIe\n중국어(번체) : https://bit.ly/3FIQ5No\n\n#KOREA #KOREATOUR #KOREATRAVEL #KOREATRIP #VISITKOREA\n#Korea #KoreaTourism #KoreaTravel #Travel #KoreaTourismOrganization \n#ParkBoGum #NeverEndingKorea #PARKBOGUM',
        },
        defaultAudioLanguage: 'en',
      },
      statistics: {
        viewCount: '6923896',
        likeCount: '3598',
        favoriteCount: '0',
        commentCount: '651',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'CWvrkCT40JiNGM58994lpvfM0PE',
      id: 'p26gAmHafrI',
      snippet: {
        publishedAt: '2025-09-01T06:25:28Z',
        channelId: 'UCimFn_Aa09leU8H3gLHSGsg',
        title:
          'K-드라마, K-POP, K-뷰티 타고 한국 관광 대세 등극!! #K관광 #한국여행 #K드라마 #KPOP #K뷰티 #의료관광 #여행트렌드',
        description:
          "2024년 상반기 외국인 관광객 수가 팬데믹 이전 기록을 120% 넘어서며 사상 최고치를 달성했어요! 🤩 K-드라마 촬영지, K-POP 콘서트, K-뷰티, 의료관광까지! 이제 한국 관광은 단순 방문을 넘어 '경험'과 '콘텐츠'를 찾아 떠나는 여행으로 진화하고 있습니다. 한국 관광의 놀라운 성장 스토리, 함께 보실까요? #K관광 #한국여행 #K드라마 #KPOP #K뷰티 #의료관광 #여행트렌드",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/p26gAmHafrI/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/p26gAmHafrI/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/p26gAmHafrI/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/p26gAmHafrI/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/p26gAmHafrI/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '잘될TV',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title:
            'K-드라마, K-POP, K-뷰티 타고 한국 관광 대세 등극!! #K관광 #한국여행 #K드라마 #KPOP #K뷰티 #의료관광 #여행트렌드',
          description:
            "2024년 상반기 외국인 관광객 수가 팬데믹 이전 기록을 120% 넘어서며 사상 최고치를 달성했어요! 🤩 K-드라마 촬영지, K-POP 콘서트, K-뷰티, 의료관광까지! 이제 한국 관광은 단순 방문을 넘어 '경험'과 '콘텐츠'를 찾아 떠나는 여행으로 진화하고 있습니다. 한국 관광의 놀라운 성장 스토리, 함께 보실까요? #K관광 #한국여행 #K드라마 #KPOP #K뷰티 #의료관광 #여행트렌드",
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '353',
        likeCount: '1',
        favoriteCount: '0',
        commentCount: '0',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'yVlzw_T-JMetPzYz_Ii-iCUmZQ8',
      id: '3P1CnWI62Ik',
      snippet: {
        publishedAt: '2020-07-30T05:46:28Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: 'Feel the Rhythm of KOREA: SEOUL',
        description:
          'Enjoy wonderful attractions of South Korea with a lively, rhythmic sound!\n\nKorean Tourism Organization collaborated with an alternative pop band ‘LEENALCHI’ and ‘Ambiguous Dance Company’.\nFeel the rhythm of Korea with the music that is based on a traditional Korean folk tale and wonderful dance.\n\nIt is time to fall in love with beautiful landmarks in South Korea!\nWe are looking forward to seeing you soon!\n\n#Kpop\n#Ourheartsarealwaysopen #Cheeruptheworld #Meetyoulater',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/3P1CnWI62Ik/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/3P1CnWI62Ik/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/3P1CnWI62Ik/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/3P1CnWI62Ik/sddefault.jpg',
            width: 640,
            height: 480,
          },
        },
        channelTitle: 'Imagine Your Korea',
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'en',
        localized: {
          title: 'Feel the Rhythm of KOREA: SEOUL',
          description:
            'Enjoy wonderful attractions of South Korea with a lively, rhythmic sound!\n\nKorean Tourism Organization collaborated with an alternative pop band ‘LEENALCHI’ and ‘Ambiguous Dance Company’.\nFeel the rhythm of Korea with the music that is based on a traditional Korean folk tale and wonderful dance.\n\nIt is time to fall in love with beautiful landmarks in South Korea!\nWe are looking forward to seeing you soon!\n\n#Kpop\n#Ourheartsarealwaysopen #Cheeruptheworld #Meetyoulater',
        },
        defaultAudioLanguage: 'en',
      },
      statistics: {
        viewCount: '52929224',
        likeCount: '271186',
        favoriteCount: '0',
        commentCount: '15564',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'HZq21xxCn9jw61WDEdkV2PsTj00',
      id: 'lHLAIkhVZNA',
      snippet: {
        publishedAt: '2025-07-17T01:02:30Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: 'Echoes of Korea – Gyeongsang #ImagineYourKorea #Echoes_of_Korea #Gyeongsang',
        description:
          "Korea is a place where contrasts live in harmony.\nEnergy and stillness, culture and nature, tradition and modernity—all coexisting in one vibrant country.\nWe're now revealing a fresh take on Korea's unique regional charms.\n\nExperience the dynamic spirit of Gyeongsang-do through a modern twist on the traditional dance 'geommu', set to music that bridges past and present.\n\n[Tourist Attractions in the Video] \n📍 Bulguksa Temple, Gyeongju\n📍 Wiyangji Reservoir, Miryang\n📍 Woljeonggyo Bridge, Gyeongju\n📍 Changnimsa Temple Site, Gyeongju\n📍 Gyeongju National Museum, Gyeongju\n📍 Daereungwon Ancient Tomb Complex, Gyeongju\n📍 Samyeongdaesa Park, Gimcheon \n📍 Woryeonggyo Bridge, Andong\n📍 Expo Grand Park, Gyeongju\n📍 The ARC Communication Space, Daegu\n📍 Kansong Art Museum Daegu, Daegu\n📍 Woljeonggyo Bridge, Gyeongju\n📍 Bomunjeong Pavilion, Gyeongju\n\nBackground music composed by @wool_music\n\n[Visit Korea] Everything about traveling to Korea\nEnglish : https://bit.ly/44h7gii\nJapanese : https://bit.ly/4l26WJK\nSimplified Chinese : https://bit.ly/4e3HQIe\nTraditional Chinese : https://bit.ly/3FIQ5No\n\n역동성과 고요, 문화와 자연, 전통과 현대\n서로 다른 것들이 조화를 이루며 공존하는 나라 대한민국\n각 지역 별 특색으로 가득한 모습을 새롭게 선보입니다.\n\n전통과 현대가 어우러진 음악과, 색다르게 재해석한 검무로 표현된\n경상도만의 잠들지 않는 활기찬 에너지를 직접 느껴보세요!\n\n[영상 속 관광지]\n📍 경주 불국사\n📍 밀양 위양지\n📍 경주 월정교\n📍 경주 창림사지\n📍 경주 국립경주박물관\n📍 경주 대릉원\n📍 김천 사명대사 공원\n📍 안동 월영교\n📍 경주 엑스포공원\n📍 대구 디아크문화관\n📍 대구 간송미술관\n📍 경주 월정교\n📍 경주 보문정\n\nBackground music composed by @wool_music\n\n⁕ 이 영상은 전문가의 고증을 거쳐 제작되었습니다\n\n[대한민국 구석구석] 한국 여행에 대한 모든 것\n한국어 : https://bit.ly/3T16oYR\n영어 :  https://bit.ly/44h7gii\n일본어 : https://bit.ly/4l26WJK\n중국어(간체) :  https://bit.ly/4e3HQIe\n중국어(번체) : https://bit.ly/3FIQ5No\n\n#KOREA #KOREATOUR #KOREATRAVEL #KOREATRIP #Echoes_of_Korea #Gyeongsang",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/lHLAIkhVZNA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/lHLAIkhVZNA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/lHLAIkhVZNA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/lHLAIkhVZNA/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/lHLAIkhVZNA/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'Imagine Your Korea',
        tags: [
          'travelkorea',
          'tripkorea',
          'todoinkorea',
          '한국',
          '한국관광',
          '한국여행',
          '여행',
          '한국관광공사',
          '경상도여행',
          '경상도',
          '기무간',
          '스테이지파이터',
          '스테파',
          '검무',
          '무용수',
        ],
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: 'Echoes of Korea – Gyeongsang #ImagineYourKorea #Echoes_of_Korea #Gyeongsang',
          description:
            "Korea is a place where contrasts live in harmony.\nEnergy and stillness, culture and nature, tradition and modernity—all coexisting in one vibrant country.\nWe're now revealing a fresh take on Korea's unique regional charms.\n\nExperience the dynamic spirit of Gyeongsang-do through a modern twist on the traditional dance 'geommu', set to music that bridges past and present.\n\n[Tourist Attractions in the Video] \n📍 Bulguksa Temple, Gyeongju\n📍 Wiyangji Reservoir, Miryang\n📍 Woljeonggyo Bridge, Gyeongju\n📍 Changnimsa Temple Site, Gyeongju\n📍 Gyeongju National Museum, Gyeongju\n📍 Daereungwon Ancient Tomb Complex, Gyeongju\n📍 Samyeongdaesa Park, Gimcheon \n📍 Woryeonggyo Bridge, Andong\n📍 Expo Grand Park, Gyeongju\n📍 The ARC Communication Space, Daegu\n📍 Kansong Art Museum Daegu, Daegu\n📍 Woljeonggyo Bridge, Gyeongju\n📍 Bomunjeong Pavilion, Gyeongju\n\nBackground music composed by @wool_music\n\n[Visit Korea] Everything about traveling to Korea\nEnglish : https://bit.ly/44h7gii\nJapanese : https://bit.ly/4l26WJK\nSimplified Chinese : https://bit.ly/4e3HQIe\nTraditional Chinese : https://bit.ly/3FIQ5No\n\n역동성과 고요, 문화와 자연, 전통과 현대\n서로 다른 것들이 조화를 이루며 공존하는 나라 대한민국\n각 지역 별 특색으로 가득한 모습을 새롭게 선보입니다.\n\n전통과 현대가 어우러진 음악과, 색다르게 재해석한 검무로 표현된\n경상도만의 잠들지 않는 활기찬 에너지를 직접 느껴보세요!\n\n[영상 속 관광지]\n📍 경주 불국사\n📍 밀양 위양지\n📍 경주 월정교\n📍 경주 창림사지\n📍 경주 국립경주박물관\n📍 경주 대릉원\n📍 김천 사명대사 공원\n📍 안동 월영교\n📍 경주 엑스포공원\n📍 대구 디아크문화관\n📍 대구 간송미술관\n📍 경주 월정교\n📍 경주 보문정\n\nBackground music composed by @wool_music\n\n⁕ 이 영상은 전문가의 고증을 거쳐 제작되었습니다\n\n[대한민국 구석구석] 한국 여행에 대한 모든 것\n한국어 : https://bit.ly/3T16oYR\n영어 :  https://bit.ly/44h7gii\n일본어 : https://bit.ly/4l26WJK\n중국어(간체) :  https://bit.ly/4e3HQIe\n중국어(번체) : https://bit.ly/3FIQ5No\n\n#KOREA #KOREATOUR #KOREATRAVEL #KOREATRIP #Echoes_of_Korea #Gyeongsang",
        },
        defaultAudioLanguage: 'en',
      },
      statistics: {
        viewCount: '13550143',
        likeCount: '25089',
        favoriteCount: '0',
        commentCount: '2871',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'FJhCtdkrM4ecCViIbdu-_ucRS2Q',
      id: 'nq9D8go5s3o',
      snippet: {
        publishedAt: '2025-08-31T05:30:21Z',
        channelId: 'UChlgI3UHCOnwUGzWzbJ3H5w',
        title: '[자막뉴스] "한국 꼭 다시 가고파"...외국인들 심상치 않은 조짐 / YTN',
        description:
          "미국 내 예선을 통해 선발된 14개 K-팝 댄스팀이 흥겨운 K팝 음악에 맞춰 집단 군무를 선보입니다.\n\n전 세계적으로 인기몰이 중인 '케이팝 데몬 헌터스'의 독창적 세계관을 연상시키는 K팝 댄스 경연 대회와 랜덤 플레이 댄스 현장입니다.\n\n한국 대중문화에 대한 미국 현지의 뜨거운 환호와 관심, 열정이 고스란히 느껴집니다.\n\n'케데헌' 열풍 덕에 최근 미국 버지니아주에서 열린 K-관광 로드쇼엔 무려 4만 명 넘는 인파가 몰려 대성황을 이뤘습니다.\n\n[발레리아 / 미국인 : 한국 문화에 대해 배우는 것이 좋아요. 조선 왕조에 대한 역사를 배웠고, 한복도 직접 입어봤어요.]\n\n[제니·재스민·재클린·애비 / 미국인 : (여러분들은 나중에 한국에 다시 방문하고 싶으신가요?) 그럼요, 예전에 가봤는데 꼭 다시 가고 싶어요.]\n\n한국관광공사는 '케데헌' 열풍이 한국 관광으로 이어질 수 있도록 미국 현지에서 다양한 홍보 활동에 나섰습니다.\n\n미국과 일본, 프랑스 등에서 구글 트렌드 검색 관심도를 보면 북촌과 낙산공원 등 케데헌 속 한국 명소에 대한 관심이 꾸준히 높아지고 있습니다.\n\n팬데믹 이후 중국 유커들의 발길이 끊긴 이후 미국 관광객이 큰 손으로 떠올랐습니다.\n\n2~3일 머무르는 중국, 일본, 타이완 관광객들과 달리 미국인 관광객은 일주일 이상 머무르는 경우가 많고, 쓰는 돈도 많기 때문입니다.\n\nK-콘텐츠 열풍을 타고 미국인 관광객은 상반기에 73만 명이 한국을 방문해 1년 전보다 13.9% 급증했습니다.\n\n또 강달러, 한미 항공 노선 신규 취항 덕분에 미국인의 한국 관광 시장은 앞으로도 성장세가 기대되지만, 트럼프 대통령의 관세로 인한 여행 수요 둔화는 중대 변수로 작용할 전망입니다.\n\n뉴욕에서 YTN 이승윤입니다.\n\n촬영ㅣ최고은\n화면제공ㅣ한국관광공사\n자막뉴스ㅣ이 선\n\n#YTN자막뉴스\n\n[저작권자(c) YTN 무단전재, 재배포 및 AI 데이터 활용 금지]",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/nq9D8go5s3o/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/nq9D8go5s3o/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/nq9D8go5s3o/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/nq9D8go5s3o/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/nq9D8go5s3o/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: ' YTN',
        tags: [
          'YTN실시간',
          'YTN',
          'source:영상',
          'type:디지털',
          'genre:국제',
          'format:기타',
          'series:자막뉴스',
          '케데헌',
          '한국관광',
          '미국인한국관광객',
          '유커',
          '관광큰손',
          '케이팝데몬헌터스',
          '넷플릭스',
          '한류',
        ],
        categoryId: '25',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '[자막뉴스] "한국 꼭 다시 가고파"...외국인들 심상치 않은 조짐 / YTN',
          description:
            "미국 내 예선을 통해 선발된 14개 K-팝 댄스팀이 흥겨운 K팝 음악에 맞춰 집단 군무를 선보입니다.\n\n전 세계적으로 인기몰이 중인 '케이팝 데몬 헌터스'의 독창적 세계관을 연상시키는 K팝 댄스 경연 대회와 랜덤 플레이 댄스 현장입니다.\n\n한국 대중문화에 대한 미국 현지의 뜨거운 환호와 관심, 열정이 고스란히 느껴집니다.\n\n'케데헌' 열풍 덕에 최근 미국 버지니아주에서 열린 K-관광 로드쇼엔 무려 4만 명 넘는 인파가 몰려 대성황을 이뤘습니다.\n\n[발레리아 / 미국인 : 한국 문화에 대해 배우는 것이 좋아요. 조선 왕조에 대한 역사를 배웠고, 한복도 직접 입어봤어요.]\n\n[제니·재스민·재클린·애비 / 미국인 : (여러분들은 나중에 한국에 다시 방문하고 싶으신가요?) 그럼요, 예전에 가봤는데 꼭 다시 가고 싶어요.]\n\n한국관광공사는 '케데헌' 열풍이 한국 관광으로 이어질 수 있도록 미국 현지에서 다양한 홍보 활동에 나섰습니다.\n\n미국과 일본, 프랑스 등에서 구글 트렌드 검색 관심도를 보면 북촌과 낙산공원 등 케데헌 속 한국 명소에 대한 관심이 꾸준히 높아지고 있습니다.\n\n팬데믹 이후 중국 유커들의 발길이 끊긴 이후 미국 관광객이 큰 손으로 떠올랐습니다.\n\n2~3일 머무르는 중국, 일본, 타이완 관광객들과 달리 미국인 관광객은 일주일 이상 머무르는 경우가 많고, 쓰는 돈도 많기 때문입니다.\n\nK-콘텐츠 열풍을 타고 미국인 관광객은 상반기에 73만 명이 한국을 방문해 1년 전보다 13.9% 급증했습니다.\n\n또 강달러, 한미 항공 노선 신규 취항 덕분에 미국인의 한국 관광 시장은 앞으로도 성장세가 기대되지만, 트럼프 대통령의 관세로 인한 여행 수요 둔화는 중대 변수로 작용할 전망입니다.\n\n뉴욕에서 YTN 이승윤입니다.\n\n촬영ㅣ최고은\n화면제공ㅣ한국관광공사\n자막뉴스ㅣ이 선\n\n#YTN자막뉴스\n\n[저작권자(c) YTN 무단전재, 재배포 및 AI 데이터 활용 금지]",
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '265248',
        likeCount: '2621',
        favoriteCount: '0',
        commentCount: '553',
      },
    },
    {
      kind: 'youtube#video',
      etag: '-UJ85XV7tf9OyAtYuUP8RqeFnek',
      id: 'iaQjclTi6kw',
      snippet: {
        publishedAt: '2025-08-22T23:39:30Z',
        channelId: 'UCTHCOPwqNfZ0uiKOvFyhGwg',
        title: "케데헌 열풍에 한국 관심 '쑥'…경복궁 곳곳 갓 쓴 외국인 / 연합뉴스TV (YonhapnewsTV)",
        description:
          '[앵커]\n\n넷플릭스 영화 \'케이팝 데몬 헌터스\' 열풍이 장기간 이어지면서 한국 전통 문화나 음식 등에 관심을 갖는 외국인들이 늘고 있습니다.\n\n관광업계 등이 낙수효과를 누릴 수 있을 것이란 기대감도 커지고 있는데요.\n\n오주현 기자의 보도입니다.\n\n[기자]\n\n무더운 날씨에도 한복을 빌려 입은 외국인들로 경복궁 인근 거리가 북적입니다.\n\n넷플릭스 애니메이션 영화 케이팝 데몬 헌터스 열풍이 불면서 영화에 등장한 호랑이가 새겨진 한복이나, 갓을 찾는 손님들도 늘었습니다.\n\n[한복 대여점 관계자] "(외국인 손님들이) 한복 입으면서 \'사자보이즈\' 이야기도 하시고. "저거 갓이잖아" 이런 이야기도 많이 하시는 편이에요."\n\n케데헌 열풍과 함께 최근 전 세계에서 \'한국\' 검색량은 2년 8개월 만에 최고치를 나타냈습니다.\n\n비상계엄을 선포한 직후인 지난해 12월 초보다도 높은 수준입니다.\n\n유럽에서 온 어린이 관광객도 케데헌을 보고 한국 여행을 고대했다고 말합니다.\n\n[아누샤 니아 /슬로베니아] "(케이팝 데몬 헌터스는) 제가 가장 좋아하는 영화에요. 엄마가 한국 여행을 할 거라고 이야기했을 때 너무 행복했어요. 한국에 또 오고 싶어요."\n\n영화 속 한국 음식들도 화제를 모으면서 기업들도 협업에 뛰어들었습니다.\n\n한 식품기업은 케데헌 캐릭터가 새겨진 라면과 과자 등을 이달 말부터 국내외에서 판매하기로 했습니다.\n\n전문가들은 콘텐츠를 타고 한국 문화와 음식 등에 대한 노출이 늘어날수록 국내 관광산업이 탄력을 받을 것이라고 전망했습니다.\n\n[정란수/한양대 관광학부 겸임교수] "한류나 K-팝을 너무 우리 것으로 가둬놓지 않고 오히려 전체가 소비하고 생산할 수 있다고 보는 것 자체가 굉장히 긍정적인 것 같고…앞으로는 실제 우리나라를 오겠다고 하는 관광 의향이 늘어날 것으로 예상이 되어서 굉장히 고무적인 것 같습니다."\n\n케이팝 데몬 헌터스의 인기가 이어지면서 관광업계에 더욱 활기가 돌 것이라는 기대감이 커지고 있습니다.\n\n연합뉴스TV 오주현입니다.\n\n[영상취재 권혁준]\n\n[영상편집 진화인]\n\n[그래픽 성현아]\n\n#케데헌 #케이팝데몬헌터스 #한류\n\n▣ 연합뉴스TV 다큐멘터리 전문 채널 \'다큐디깅\' 구독하기\nhttps://www.youtube.com/@Docu-Digging\n\n▣ 연합뉴스TV 유튜브 채널 구독\nhttps://www.youtube.com/@yonhapnewstv23\n\n▣ 대한민국 뉴스의 시작 연합뉴스TV / Yonhap News TV\nhttp://www.yonhapnewstv.co.kr/',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/iaQjclTi6kw/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/iaQjclTi6kw/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/iaQjclTi6kw/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/iaQjclTi6kw/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/iaQjclTi6kw/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '연합뉴스TV',
        tags: ['LIVE', 'NEWS', '뉴스', '라이브', '생방송', '생중계', '연합뉴스TV', '주요뉴스'],
        categoryId: '25',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title:
            "케데헌 열풍에 한국 관심 '쑥'…경복궁 곳곳 갓 쓴 외국인 / 연합뉴스TV (YonhapnewsTV)",
          description:
            '[앵커]\n\n넷플릭스 영화 \'케이팝 데몬 헌터스\' 열풍이 장기간 이어지면서 한국 전통 문화나 음식 등에 관심을 갖는 외국인들이 늘고 있습니다.\n\n관광업계 등이 낙수효과를 누릴 수 있을 것이란 기대감도 커지고 있는데요.\n\n오주현 기자의 보도입니다.\n\n[기자]\n\n무더운 날씨에도 한복을 빌려 입은 외국인들로 경복궁 인근 거리가 북적입니다.\n\n넷플릭스 애니메이션 영화 케이팝 데몬 헌터스 열풍이 불면서 영화에 등장한 호랑이가 새겨진 한복이나, 갓을 찾는 손님들도 늘었습니다.\n\n[한복 대여점 관계자] "(외국인 손님들이) 한복 입으면서 \'사자보이즈\' 이야기도 하시고. "저거 갓이잖아" 이런 이야기도 많이 하시는 편이에요."\n\n케데헌 열풍과 함께 최근 전 세계에서 \'한국\' 검색량은 2년 8개월 만에 최고치를 나타냈습니다.\n\n비상계엄을 선포한 직후인 지난해 12월 초보다도 높은 수준입니다.\n\n유럽에서 온 어린이 관광객도 케데헌을 보고 한국 여행을 고대했다고 말합니다.\n\n[아누샤 니아 /슬로베니아] "(케이팝 데몬 헌터스는) 제가 가장 좋아하는 영화에요. 엄마가 한국 여행을 할 거라고 이야기했을 때 너무 행복했어요. 한국에 또 오고 싶어요."\n\n영화 속 한국 음식들도 화제를 모으면서 기업들도 협업에 뛰어들었습니다.\n\n한 식품기업은 케데헌 캐릭터가 새겨진 라면과 과자 등을 이달 말부터 국내외에서 판매하기로 했습니다.\n\n전문가들은 콘텐츠를 타고 한국 문화와 음식 등에 대한 노출이 늘어날수록 국내 관광산업이 탄력을 받을 것이라고 전망했습니다.\n\n[정란수/한양대 관광학부 겸임교수] "한류나 K-팝을 너무 우리 것으로 가둬놓지 않고 오히려 전체가 소비하고 생산할 수 있다고 보는 것 자체가 굉장히 긍정적인 것 같고…앞으로는 실제 우리나라를 오겠다고 하는 관광 의향이 늘어날 것으로 예상이 되어서 굉장히 고무적인 것 같습니다."\n\n케이팝 데몬 헌터스의 인기가 이어지면서 관광업계에 더욱 활기가 돌 것이라는 기대감이 커지고 있습니다.\n\n연합뉴스TV 오주현입니다.\n\n[영상취재 권혁준]\n\n[영상편집 진화인]\n\n[그래픽 성현아]\n\n#케데헌 #케이팝데몬헌터스 #한류\n\n▣ 연합뉴스TV 다큐멘터리 전문 채널 \'다큐디깅\' 구독하기\nhttps://www.youtube.com/@Docu-Digging\n\n▣ 연합뉴스TV 유튜브 채널 구독\nhttps://www.youtube.com/@yonhapnewstv23\n\n▣ 대한민국 뉴스의 시작 연합뉴스TV / Yonhap News TV\nhttp://www.yonhapnewstv.co.kr/',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '66462',
        likeCount: '670',
        favoriteCount: '0',
        commentCount: '173',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'qh5n3wgbwugLnHrKTJtLse8MWFU',
      id: 'GjKzlFosRqA',
      snippet: {
        publishedAt: '2024-09-22T04:00:19Z',
        channelId: 'UCVyX0JTBmXX112pDLMB9IuA',
        title: '한국을 관광하다 충격 받은 외국인',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/GjKzlFosRqA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/GjKzlFosRqA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/GjKzlFosRqA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/GjKzlFosRqA/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/GjKzlFosRqA/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '김수 (꿈꾸는 돼지)',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '한국을 관광하다 충격 받은 외국인',
          description: '',
        },
        defaultAudioLanguage: 'en-US',
      },
      statistics: {
        viewCount: '1243829',
        likeCount: '13023',
        favoriteCount: '0',
        commentCount: '126',
      },
    },
    {
      kind: 'youtube#video',
      etag: '7OfQTweOW0SwVvzkwEhO4YhGWtE',
      id: 'ZfLlwGQnpME',
      snippet: {
        publishedAt: '2025-04-11T02:58:13Z',
        channelId: 'UCo6PWuWBgVlWojSU3BcJLew',
        title:
          '외국보다더 아름다운 2025년 한국관광공사가 선정한 대한민국 최고의 이국적인 여행지 BEST 33, #이국적인여행지, #국내여행지, #한국대표여행지',
        description:
          '외국보다더 아름다운 2025년 한국관광공사가 선정한 대한민국 최고의 이국적인 여행지 BEST 33, #이국적인여행지 #국내여행지 #한국대표여행지\n\n✅  영상순서 ✅ \n00:00 0. 인트로\n02:35 01. 제주 송악산둘레길\n03:36 02. 동해 추암촛대바위\n04:37 03. 울산 대왕암공원\n05:35 04. 임실 옥정호\n06:37 05. 진천 미르309출렁다리 \n07:43 06. 순천 순천만습지\n08:45 07. 충주 악어봉\n09:50 08. 여수 예술랜드\n11:16 09. 군산 대장도\n12:18 10. 남해 독일마을  \n13:28 11. 기장 죽성성당\n14:52 12. 진천 농다리\n16:18 13. 대전 대청호오백리길 5구간\n17:37 14. 곤지암 화담숲\n19:07 15. 동해 두타산 배틀바위\n20:00 16. 제주 신창풍차해안도로\n20:46 17. 삼척 강원종합박물관\n21:46 18. 제주 훈데르트힐즈\n22:43 19. 논산 온빛자연휴양림  \n23:39 20. 아산 지중해마을\n24:39 21. 제주 진곶네\n25:39 22. 제주 성산일출봉\n26:38 23. 제주 추자도\n27:39 24. 제주 안덕계곡\n28:39 25. 제주 용머리해안\n29:39 26. 강릉 정동진 썬쿠르즈\n30:38 27. 대전 상소동산림욕장\n31:44 28. 영동 월류봉\n32:42 29. 옥천 부소담악\n34:24 30. 옥천 수생식물학습원\n36:02 31. 단양 도담삼봉\n37:20 32. 대전 대청호오백리길 4구간\n38:37 33. 양평 두물머리\n\n몸과 마음이 꽁꽁 얼어붙은 요즘 날이 해동하는 4월부터 한국관광공사가\n추천하는 이삼월 걷기여행길과 힐링여행지 등 가볼만한 국내여행지 28곳을 \n소개하고자 합니다.  계절과 여행의 시기는 여행자의 취향에 따라 선호도가 \n다름을 양해 바랍니다. 순천시 순천만길에 있는 순천만은 전라남도 \n순천시지역에 있는 만으로 여수시, 고흥군의 여자만에 포함됩니다. \n순천시 지역의 만으로, 여자만에 발달한 대표적 연안습지 입니다. \n갯벌에 펼쳐지는 갈대밭과 칠면초 군락, S자형 수로 등이 어우러져 \n다양한 해안생태경관을 보여주는 경승지로 일몰이 아름다운 경승지 입니다.\n\n\n채널에 가입하여 혜택을 누려보세요.\nhttps://www.youtube.com/channel/UCo6PWuWBgVlWojSU3BcJLew/join',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/ZfLlwGQnpME/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/ZfLlwGQnpME/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/ZfLlwGQnpME/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/ZfLlwGQnpME/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/ZfLlwGQnpME/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '「기행채널」 감성여행스토리',
        tags: [
          '기행채널',
          'koreatravel',
          '국내여행지추천',
          'korea travel',
          '국내여행지 추천',
          'korea trip',
          '힐링여행지',
          '국내여행 추천',
          '국내여행',
          '기행채널 감성여행스토리',
          '#양평두물머리',
          '#여행크리에이터',
          '#여행전문채널',
          '3월 국내여행지 추천',
          '여행지추천',
          '국내여행지',
          '가족여행',
          '가볼만한곳',
          '국내여행 유튜버',
          '4월 한국 여행지',
          '4월 여행지 추천',
          '4월 여행',
          '4월 가볼만한곳',
          '봄에 가볼만한곳',
          '봄 여행지 추천',
          '봄 꽃 여행지',
          '국내 봄 여행지',
          '국내여행지추천 4월',
          '여행안내',
          '여행영상',
          '여행유튜버',
          '여행전문가',
          '여행지소개',
          '추천여행지',
          '국내여행지소개',
          'korea',
          '국내여행유튜버',
          '여행채널',
          '국내여행지추천 5월',
          '5월 국내여행지 추천',
          '4월 여행 브이로그',
        ],
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title:
            '외국보다더 아름다운 2025년 한국관광공사가 선정한 대한민국 최고의 이국적인 여행지 BEST 33, #이국적인여행지, #국내여행지, #한국대표여행지',
          description:
            '외국보다더 아름다운 2025년 한국관광공사가 선정한 대한민국 최고의 이국적인 여행지 BEST 33, #이국적인여행지 #국내여행지 #한국대표여행지\n\n✅  영상순서 ✅ \n00:00 0. 인트로\n02:35 01. 제주 송악산둘레길\n03:36 02. 동해 추암촛대바위\n04:37 03. 울산 대왕암공원\n05:35 04. 임실 옥정호\n06:37 05. 진천 미르309출렁다리 \n07:43 06. 순천 순천만습지\n08:45 07. 충주 악어봉\n09:50 08. 여수 예술랜드\n11:16 09. 군산 대장도\n12:18 10. 남해 독일마을  \n13:28 11. 기장 죽성성당\n14:52 12. 진천 농다리\n16:18 13. 대전 대청호오백리길 5구간\n17:37 14. 곤지암 화담숲\n19:07 15. 동해 두타산 배틀바위\n20:00 16. 제주 신창풍차해안도로\n20:46 17. 삼척 강원종합박물관\n21:46 18. 제주 훈데르트힐즈\n22:43 19. 논산 온빛자연휴양림  \n23:39 20. 아산 지중해마을\n24:39 21. 제주 진곶네\n25:39 22. 제주 성산일출봉\n26:38 23. 제주 추자도\n27:39 24. 제주 안덕계곡\n28:39 25. 제주 용머리해안\n29:39 26. 강릉 정동진 썬쿠르즈\n30:38 27. 대전 상소동산림욕장\n31:44 28. 영동 월류봉\n32:42 29. 옥천 부소담악\n34:24 30. 옥천 수생식물학습원\n36:02 31. 단양 도담삼봉\n37:20 32. 대전 대청호오백리길 4구간\n38:37 33. 양평 두물머리\n\n몸과 마음이 꽁꽁 얼어붙은 요즘 날이 해동하는 4월부터 한국관광공사가\n추천하는 이삼월 걷기여행길과 힐링여행지 등 가볼만한 국내여행지 28곳을 \n소개하고자 합니다.  계절과 여행의 시기는 여행자의 취향에 따라 선호도가 \n다름을 양해 바랍니다. 순천시 순천만길에 있는 순천만은 전라남도 \n순천시지역에 있는 만으로 여수시, 고흥군의 여자만에 포함됩니다. \n순천시 지역의 만으로, 여자만에 발달한 대표적 연안습지 입니다. \n갯벌에 펼쳐지는 갈대밭과 칠면초 군락, S자형 수로 등이 어우러져 \n다양한 해안생태경관을 보여주는 경승지로 일몰이 아름다운 경승지 입니다.\n\n\n채널에 가입하여 혜택을 누려보세요.\nhttps://www.youtube.com/channel/UCo6PWuWBgVlWojSU3BcJLew/join',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '25890',
        likeCount: '301',
        favoriteCount: '0',
        commentCount: '21',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'NMnIOIkXlIR7-5OS8kyaf3tNZiw',
      id: 'gJCnBgtvL80',
      snippet: {
        publishedAt: '2023-05-07T13:46:38Z',
        channelId: 'UCNbIuApep1oY2qybB0t1IJQ',
        title: '외국보다 훨씬 더 멋진 대한민국 여행지 5곳 | 사진보다 실제로 가보면 더 좋은 곳',
        description:
          '외국보다 훨씬 멋지고, 실제로 가보면 더 좋은 대한민국 여행지 5곳을 골라 소개해드립니다.\n\n☆★☆ 메모 ☆★☆\n▶ 부소담악 (충북 옥천)\n     – 호수 위에 떠 있는 산, 물 위로 솟아오른 700m 길이의 병풍바위\n▶ 상화원 (충남 보령)\n     – 한국식 전통정원과 세계에서 가장 긴 회랑\n▶ 비둘기낭 폭포 (경기 포천)\n     – 한탄강 유네스코 세계지질공원\n▶ 고석정 (강원 철원)\n     – 임꺽정의 활동무대, 유람선에서 즐기는 협곡 풍경\n▶ 소금산 그랜드밸리 (강원 원주)\n     – 404m 울렁다리, 200m 출렁다리, 아찔한 잔도길을 한곳에서 즐길 수 있는 곳\n\n\n▶ 음악 - Artlist에서 유료 결제\n▶ 저작 - 여행브로셔\n\n\n#죽도상화원 #비둘기낭폭포 #고석정 \n\n00:00 인트로\n00:32 부소담악\n02:59 죽도 상화원\n06:11 고석정\n08:38 비둘기낭 폭포\n10:50 소금산 그랜드밸리',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/gJCnBgtvL80/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/gJCnBgtvL80/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/gJCnBgtvL80/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/gJCnBgtvL80/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/gJCnBgtvL80/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '여행브로셔 - 출발 전에 꼭 봐야해!',
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '외국보다 훨씬 더 멋진 대한민국 여행지 5곳 | 사진보다 실제로 가보면 더 좋은 곳',
          description:
            '외국보다 훨씬 멋지고, 실제로 가보면 더 좋은 대한민국 여행지 5곳을 골라 소개해드립니다.\n\n☆★☆ 메모 ☆★☆\n▶ 부소담악 (충북 옥천)\n     – 호수 위에 떠 있는 산, 물 위로 솟아오른 700m 길이의 병풍바위\n▶ 상화원 (충남 보령)\n     – 한국식 전통정원과 세계에서 가장 긴 회랑\n▶ 비둘기낭 폭포 (경기 포천)\n     – 한탄강 유네스코 세계지질공원\n▶ 고석정 (강원 철원)\n     – 임꺽정의 활동무대, 유람선에서 즐기는 협곡 풍경\n▶ 소금산 그랜드밸리 (강원 원주)\n     – 404m 울렁다리, 200m 출렁다리, 아찔한 잔도길을 한곳에서 즐길 수 있는 곳\n\n\n▶ 음악 - Artlist에서 유료 결제\n▶ 저작 - 여행브로셔\n\n\n#죽도상화원 #비둘기낭폭포 #고석정 \n\n00:00 인트로\n00:32 부소담악\n02:59 죽도 상화원\n06:11 고석정\n08:38 비둘기낭 폭포\n10:50 소금산 그랜드밸리',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '8498704',
        likeCount: '187268',
        favoriteCount: '0',
        commentCount: '1818',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'l10K0Z7YgHvwCT0jPusBf8SpWiE',
      id: 'aaNd3h6Zbxo',
      snippet: {
        publishedAt: '2023-08-10T03:00:03Z',
        channelId: 'UCLChexBTEyyWwTAkbPymNNg',
        title: '4000만 해외 유튜버가 한국 여행하면서 놀란 이유',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/aaNd3h6Zbxo/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/aaNd3h6Zbxo/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/aaNd3h6Zbxo/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/aaNd3h6Zbxo/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/aaNd3h6Zbxo/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '진짜 잠깐만',
        categoryId: '1',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '4000만 해외 유튜버가 한국 여행하면서 놀란 이유',
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '7140912',
        likeCount: '80811',
        favoriteCount: '0',
        commentCount: '3263',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'DxPtCtypjEtEGwYVrVeo3ATi3YQ',
      id: 'sng8h9f98Mo',
      snippet: {
        publishedAt: '2024-10-23T01:00:02Z',
        channelId: 'UChhOtjq-3QyyLmP2jv9amrg',
        title: 'Feel the Night(bam) of KOREA #VisitKoreaYear',
        description:
          'Korea After Dark: The Real Korea That Appears When the Sun Sets!\nWhen the sun goes down, a whole new Korea comes to life. \nExperience the vibrant energy of Korea’s nights(bam), \nwhere the lights never dim and the fun continues 24/7.\n\nFrom indulging in street food at bustling night markets to immersing yourself in a movie-like experience at the Media Art Island, Korea shines brightest after dark. \nReady to explore the country where night time feels truly magical?\n\nTell us which night scene from the video caught your eye the most!♡\n\n[Korean Night Scenes From the Video]\n📍Seoul Cheongdam Intersection - 0:28\n📍Daegu Seomun Night Market - 0:32\n📍Ulsan Myeongseondo Island - 0:45\n📍Gyeongju Woljeonggyo Bridge - 1:03\n📍Seoul SEOULDAL - 1:08\n📍Busan Fireworks Festival - 1:11\n📍Jinju Namgang Yudeung Festival - 1:13\n📍Seoul Jamsil Sports Complex - 1:15\n📍Chuncheon Chuncheon Makguksu & Dakgalbi Festival - 1:16\n📍Seoul Samseong Haemaji Park - 1:18\n\n[VISITKOREA] Everything about traveling to Korea: visitkorea.or.kr\nEnglish: https://bit.ly/3C9Vueg\nJapanese: https://bit.ly/4fl1Aq8\nTraditional Chinese: https://bit.ly/4hu80Fg\n\n\n한국의 밤, 해가 지면 나타나는 또다른 진짜 한국!\n24시간 불이 꺼지지 않는, 한국의 ‘밤’을 느껴보세요\n\n밤에만 즐길 수 있는 야시장 먹거리 부터\n영화속에 들어온 것 같은 미디어 아트섬까지\n어둠이 깊어질 수록 반짝반짝 빛나는 나라\n밤이 더 특별한 한국으로 떠나보세요! \n\n영상 속 한국의 밤 중에서 가장 좋았던 곳을 댓글로 알려주세요♡ \n\n[영상 속 한국의 밤]\n📍 서울 청담 나들목 - 0:28\n📍 대구 서문 야시장 - 0:32\n📍 울산 명선도 - 0:45\n📍 경주 월정교 - 1:03\n📍 서울 서울달 - 1:08\n📍 부산 불꽃축제 - 1:11\n📍 진주 남강 유등 축제 - 1:13\n📍 서울 잠실 종합 운동장 - 1:15\n📍 춘천 춘천 막국수&닭갈비 축제 - 1:16\n📍 서울 삼성 해맞이공원 - 1:18\n\n\n#Feel_the_밤_of_Korea #한국 #한국관광 #한국여행',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/sng8h9f98Mo/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/sng8h9f98Mo/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/sng8h9f98Mo/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/sng8h9f98Mo/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/sng8h9f98Mo/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'Imagine Your Korea',
        tags: [
          '#필더밤오브코리아',
          '#Feel_the_bam_of_Korea',
          '#Feel_the_Night_of_Korea',
          '#KOREA',
          '#KOREATOUR',
          '#KOREATRAVEL',
          '#KOREATRIP',
          '#Travel',
          '#Traveling',
          '#FEEL_THE_RHYTHM_OF_KOREA',
          '#여행',
          '#한국의밤',
          '#한국도보여행',
          '#야경',
          '#야간관광',
        ],
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: 'Feel the Night(bam) of KOREA #VisitKoreaYear',
          description:
            'Korea After Dark: The Real Korea That Appears When the Sun Sets!\nWhen the sun goes down, a whole new Korea comes to life. \nExperience the vibrant energy of Korea’s nights(bam), \nwhere the lights never dim and the fun continues 24/7.\n\nFrom indulging in street food at bustling night markets to immersing yourself in a movie-like experience at the Media Art Island, Korea shines brightest after dark. \nReady to explore the country where night time feels truly magical?\n\nTell us which night scene from the video caught your eye the most!♡\n\n[Korean Night Scenes From the Video]\n📍Seoul Cheongdam Intersection - 0:28\n📍Daegu Seomun Night Market - 0:32\n📍Ulsan Myeongseondo Island - 0:45\n📍Gyeongju Woljeonggyo Bridge - 1:03\n📍Seoul SEOULDAL - 1:08\n📍Busan Fireworks Festival - 1:11\n📍Jinju Namgang Yudeung Festival - 1:13\n📍Seoul Jamsil Sports Complex - 1:15\n📍Chuncheon Chuncheon Makguksu & Dakgalbi Festival - 1:16\n📍Seoul Samseong Haemaji Park - 1:18\n\n[VISITKOREA] Everything about traveling to Korea: visitkorea.or.kr\nEnglish: https://bit.ly/3C9Vueg\nJapanese: https://bit.ly/4fl1Aq8\nTraditional Chinese: https://bit.ly/4hu80Fg\n\n\n한국의 밤, 해가 지면 나타나는 또다른 진짜 한국!\n24시간 불이 꺼지지 않는, 한국의 ‘밤’을 느껴보세요\n\n밤에만 즐길 수 있는 야시장 먹거리 부터\n영화속에 들어온 것 같은 미디어 아트섬까지\n어둠이 깊어질 수록 반짝반짝 빛나는 나라\n밤이 더 특별한 한국으로 떠나보세요! \n\n영상 속 한국의 밤 중에서 가장 좋았던 곳을 댓글로 알려주세요♡ \n\n[영상 속 한국의 밤]\n📍 서울 청담 나들목 - 0:28\n📍 대구 서문 야시장 - 0:32\n📍 울산 명선도 - 0:45\n📍 경주 월정교 - 1:03\n📍 서울 서울달 - 1:08\n📍 부산 불꽃축제 - 1:11\n📍 진주 남강 유등 축제 - 1:13\n📍 서울 잠실 종합 운동장 - 1:15\n📍 춘천 춘천 막국수&닭갈비 축제 - 1:16\n📍 서울 삼성 해맞이공원 - 1:18\n\n\n#Feel_the_밤_of_Korea #한국 #한국관광 #한국여행',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '73830251',
        likeCount: '77842',
        favoriteCount: '0',
        commentCount: '859',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'niJYdIBbbmkQFtw4AuXsX2a5rn0',
      id: '2_4BH_iuOyQ',
      snippet: {
        publishedAt: '2022-12-14T07:12:36Z',
        channelId: 'UChlgI3UHCOnwUGzWzbJ3H5w',
        title: "[전북] 전북 관광지 7곳, '한국관광 100선' 선정 / YTN",
        description:
          "문화체육관광부와 한국관광공사가 선정한 '한국관광 100선'에 무주 반디랜드와 태권도원, 고창 운곡습지마을, 정읍 내장산 국립공원 등 7곳이 선정됐습니다.\n\n특히 고창 운곡습지마을은 고인돌과 습지가 있는 곳으로, 지난해 지속 가능한 세계 100대 관광지로도 선정됐습니다.\n\n\n\n\n\nYTN 김민성 (kimms0708@ytn.co.kr)\n\n※ '당신의 제보가 뉴스가 됩니다'\n[카카오톡] YTN 검색해 채널 추가\n[전화] 02-398-8585\n[메일] social@ytn.co.kr\n\n▶ 기사 원문 : https://www.ytn.co.kr/_ln/0115_202212131602287910\n▶ 제보 하기 : https://mj.ytn.co.kr/mj/mj_write.php\n\n▣ YTN 유튜브 채널 구독 : http://goo.gl/Ytb5SZ\n\nⓒ YTN 무단 전재 및 재배포금지",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/2_4BH_iuOyQ/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/2_4BH_iuOyQ/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/2_4BH_iuOyQ/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/2_4BH_iuOyQ/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/2_4BH_iuOyQ/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: ' YTN',
        tags: ['source:영상', 'type:방송', 'genre:전국', 'format:단신', 'person:김민성'],
        categoryId: '25',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: "[전북] 전북 관광지 7곳, '한국관광 100선' 선정 / YTN",
          description:
            "문화체육관광부와 한국관광공사가 선정한 '한국관광 100선'에 무주 반디랜드와 태권도원, 고창 운곡습지마을, 정읍 내장산 국립공원 등 7곳이 선정됐습니다.\n\n특히 고창 운곡습지마을은 고인돌과 습지가 있는 곳으로, 지난해 지속 가능한 세계 100대 관광지로도 선정됐습니다.\n\n\n\n\n\nYTN 김민성 (kimms0708@ytn.co.kr)\n\n※ '당신의 제보가 뉴스가 됩니다'\n[카카오톡] YTN 검색해 채널 추가\n[전화] 02-398-8585\n[메일] social@ytn.co.kr\n\n▶ 기사 원문 : https://www.ytn.co.kr/_ln/0115_202212131602287910\n▶ 제보 하기 : https://mj.ytn.co.kr/mj/mj_write.php\n\n▣ YTN 유튜브 채널 구독 : http://goo.gl/Ytb5SZ\n\nⓒ YTN 무단 전재 및 재배포금지",
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '14525',
        likeCount: '42',
        favoriteCount: '0',
        commentCount: '1',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'pR9ljKO-FSRECVjW6iX6G2yT1ew',
      id: 'dfMJ6yr4XM4',
      snippet: {
        publishedAt: '2024-11-12T21:18:50Z',
        channelId: 'UCm9mc1pB9jtEvGiWJYowJyQ',
        title: '한국 관광온 모녀에게 감동 선물하기! #streetphotography',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/dfMJ6yr4XM4/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/dfMJ6yr4XM4/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/dfMJ6yr4XM4/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/dfMJ6yr4XM4/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/dfMJ6yr4XM4/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '일프레임 1frame',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '한국 관광온 모녀에게 감동 선물하기! #streetphotography',
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '2283701',
        likeCount: '29855',
        favoriteCount: '0',
        commentCount: '371',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'V1DuhAe3pZI3Ahm_MFAXbqMiXB0',
      id: 'srT39bRTJiA',
      snippet: {
        publishedAt: '2025-08-01T09:20:00Z',
        channelId: 'UCT-rnbJe-dMuPGaPwt1Kk4A',
        title: '1억 조회수 찍은 BTS 한국홍보영상',
        description:
          'BTS가 한국을 위해 만든 홍보영상이 무려 1억 조회수를 돌파했습니다.\n이 영상은 한국관광공사가 제작한 공식 뮤직비디오로, 대전의 아름다움을 담고 있는데요.\n해외 팬들도 이 영상에 놀라움을 금치 못했다고 합니다\n\nBTS의 글로벌 영향력, 그리고 한국의 감성적인 풍경이 완벽하게 어우러진 이 영상,\n세금이 이렇게 잘 쓰일 수 있다니... 인정할 수밖에 없네요\n\n🟡 이 영상이 멋졌다면\n💬 “BTS 최고다” 댓글로 함께해주세요!\n💜 좋아요는 덤으로 눌러주시면 더 많은 분들과 공유됩니다.\n\n#shorts #가수 #가요 #노래 #케이팝 #bts',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/srT39bRTJiA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/srT39bRTJiA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/srT39bRTJiA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/srT39bRTJiA/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/srT39bRTJiA/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '하루쉼표',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '1억 조회수 찍은 BTS 한국홍보영상',
          description:
            'BTS가 한국을 위해 만든 홍보영상이 무려 1억 조회수를 돌파했습니다.\n이 영상은 한국관광공사가 제작한 공식 뮤직비디오로, 대전의 아름다움을 담고 있는데요.\n해외 팬들도 이 영상에 놀라움을 금치 못했다고 합니다\n\nBTS의 글로벌 영향력, 그리고 한국의 감성적인 풍경이 완벽하게 어우러진 이 영상,\n세금이 이렇게 잘 쓰일 수 있다니... 인정할 수밖에 없네요\n\n🟡 이 영상이 멋졌다면\n💬 “BTS 최고다” 댓글로 함께해주세요!\n💜 좋아요는 덤으로 눌러주시면 더 많은 분들과 공유됩니다.\n\n#shorts #가수 #가요 #노래 #케이팝 #bts',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '731067',
        likeCount: '18012',
        favoriteCount: '0',
        commentCount: '225',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'Cb6xSNZQNsekJlXPBY7xw367VSg',
      id: 'W11yZfM2DmU',
      snippet: {
        publishedAt: '2024-10-30T08:00:31Z',
        channelId: 'UCvfxFgXgu_QOnFVvef5uvIA',
        title: '중국 여행에서 학을 떼고 한국은 꼭 다시 오겠다는 외국인',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/W11yZfM2DmU/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/W11yZfM2DmU/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/W11yZfM2DmU/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/W11yZfM2DmU/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/W11yZfM2DmU/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '이슈킹받네',
        categoryId: '24',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '중국 여행에서 학을 떼고 한국은 꼭 다시 오겠다는 외국인',
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '1163223',
        likeCount: '16946',
        favoriteCount: '0',
        commentCount: '199',
      },
    },
    {
      kind: 'youtube#video',
      etag: '8LnEd017QONsuqS4o0R1s2qzfv4',
      id: 'pYzX7cqK_JQ',
      snippet: {
        publishedAt: '2022-02-21T09:00:17Z',
        channelId: 'UC2MDW7cjUSt7_Q2F7Cg2Iaw',
        title:
          '영상미에 치인다... 🇰🇷🇰🇷 우리나라 이렇게 멋져도 되나요...? ㅣ 전통과 현재가 공존하는 대한민국',
        description:
          '국제회의, 세미나, 기업인센티브 관광 등 기업들의 비즈니스 목적 방문을 통해 관광객을 유치하는 것을 MICE관광이라고 합니다.\n\n비즈니스 목적의 여행인 만큼 MICE관광은 고부가가치 사업으로 알려져있는데요.\n하루빨리 어려운 시기가 지나가고 MICE관광도 활성화 되는 시기가 왔으면 좋겠습니다.\n\n#한국관광공사 #MICE #국제회의 #한국관광홍보영상',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/pYzX7cqK_JQ/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/pYzX7cqK_JQ/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/pYzX7cqK_JQ/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/pYzX7cqK_JQ/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/pYzX7cqK_JQ/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '한국관광공사TV',
        tags: [
          '한국관광공사',
          '관광공사',
          '한국관광 홍보영상',
          '관광공사 홍보영상',
          'MICE',
          '영상미',
          '국뽕',
        ],
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title:
            '영상미에 치인다... 🇰🇷🇰🇷 우리나라 이렇게 멋져도 되나요...? ㅣ 전통과 현재가 공존하는 대한민국',
          description:
            '국제회의, 세미나, 기업인센티브 관광 등 기업들의 비즈니스 목적 방문을 통해 관광객을 유치하는 것을 MICE관광이라고 합니다.\n\n비즈니스 목적의 여행인 만큼 MICE관광은 고부가가치 사업으로 알려져있는데요.\n하루빨리 어려운 시기가 지나가고 MICE관광도 활성화 되는 시기가 왔으면 좋겠습니다.\n\n#한국관광공사 #MICE #국제회의 #한국관광홍보영상',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '741226',
        likeCount: '13645',
        favoriteCount: '0',
        commentCount: '856',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'nG5vF3u8n1ji5ni7AwRovAMtwpY',
      id: 'RZ9V5l6WaEU',
      snippet: {
        publishedAt: '2025-07-26T00:00:26Z',
        channelId: 'UCxc0lOdbeXE8tPN1TV_lFDg',
        title: '케데헌 실사판급 한국관광공사 광고',
        description:
          '정말 멋있네요....\n\n#역사 #유머 #케이팝데몬헌터스 #케데헌 #한국관광공사 #기무간 #kpop #kpopdemonhunters #korea',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/RZ9V5l6WaEU/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/RZ9V5l6WaEU/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/RZ9V5l6WaEU/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/RZ9V5l6WaEU/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/RZ9V5l6WaEU/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '김나발',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '케데헌 실사판급 한국관광공사 광고',
          description:
            '정말 멋있네요....\n\n#역사 #유머 #케이팝데몬헌터스 #케데헌 #한국관광공사 #기무간 #kpop #kpopdemonhunters #korea',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '669456',
        likeCount: '9359',
        favoriteCount: '0',
        commentCount: '255',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'X5tUhBMhz_Q8O89AV28qK2oJ0G8',
      id: 'F0O2nBBKGT8',
      snippet: {
        publishedAt: '2025-08-19T07:21:33Z',
        channelId: 'UCkinYTS9IHqOEwR1Sze2JTw',
        title: "한국 관광 아닌 '점령' 시작…전국이 '제2의 제주' 된다 / SBS / 모아보는 뉴스",
        description:
          "00:00 9월 말 중국인들 모셔라?…무비자에 '조공 관광' 논란\n01:04 전국이 제주화? 중국인 무비자 입국에…기대와 불안 교차\n03:31 \"우도가 중국 땅?\"…제주 해변서 포착된 오성홍기\n\n#중국 #여행 #무비자 #점령 #한국 #제주도 #제주 #우도 #오성홍기\n\n▶SBS 뉴스로 제보해주세요\n홈페이지: https://news.sbs.co.kr\n애플리케이션: 'SBS 뉴스' 앱 설치하고 제보\n카카오톡: 'SBS 뉴스'와 친구 맺고 채팅\n페이스북: 'SBS 뉴스' 검색해 메시지 전송\n이메일: sbs8news@sbs.co.kr\n문자:  #　누르고 6000 \n전화: 02-2113-6000\n\n▶SBS 뉴스 채널 구독하기 : https://n.sbs.co.kr/youtube\n▶SBS 뉴스 라이브 : https://n.sbs.co.kr/live\n\nCopyright Ⓒ SBS. All rights reserved. 무단 전재, 재배포 및 AI학습 이용 금지",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/F0O2nBBKGT8/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/F0O2nBBKGT8/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/F0O2nBBKGT8/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/F0O2nBBKGT8/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/F0O2nBBKGT8/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'SBS 뉴스',
        tags: [
          'SBS NEWS',
          'SBS뉴스',
          'sbs뉴스',
          'sbs8뉴스',
          '에스비에스',
          'sbs 뉴스',
          'SBS',
          '실시간',
          'sbs 실시간',
          'SBS 8뉴스',
          'SBS 8시뉴스',
          'SBS LIVE',
          'sbs live',
          'sbs 생중계',
          'sbs 온에어',
          'SBS 모닝와이드',
          'sbs모바일24',
          '모바일24',
          'sbsmobile24',
          'sbs24시',
          'sbs라이브',
        ],
        categoryId: '25',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: "한국 관광 아닌 '점령' 시작…전국이 '제2의 제주' 된다 / SBS / 모아보는 뉴스",
          description:
            "00:00 9월 말 중국인들 모셔라?…무비자에 '조공 관광' 논란\n01:04 전국이 제주화? 중국인 무비자 입국에…기대와 불안 교차\n03:31 \"우도가 중국 땅?\"…제주 해변서 포착된 오성홍기\n\n#중국 #여행 #무비자 #점령 #한국 #제주도 #제주 #우도 #오성홍기\n\n▶SBS 뉴스로 제보해주세요\n홈페이지: https://news.sbs.co.kr\n애플리케이션: 'SBS 뉴스' 앱 설치하고 제보\n카카오톡: 'SBS 뉴스'와 친구 맺고 채팅\n페이스북: 'SBS 뉴스' 검색해 메시지 전송\n이메일: sbs8news@sbs.co.kr\n문자:  #　누르고 6000 \n전화: 02-2113-6000\n\n▶SBS 뉴스 채널 구독하기 : https://n.sbs.co.kr/youtube\n▶SBS 뉴스 라이브 : https://n.sbs.co.kr/live\n\nCopyright Ⓒ SBS. All rights reserved. 무단 전재, 재배포 및 AI학습 이용 금지",
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '346172',
        likeCount: '9445',
        favoriteCount: '0',
        commentCount: '7125',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'hUCpVuniAJzV5WqZQi_0tG0nXhk',
      id: 'h10bLLt5fJ0',
      snippet: {
        publishedAt: '2025-08-17T03:30:32Z',
        channelId: 'UCifJj8SKS7F7tQ7XVUeHkFA',
        title:
          '구름이 CG 같던날  ’케데헌‘ 속 서울명소 남산에서..🇰🇷 #케데헌 #남산 #서울명소 #서울 #한국 #kpopdemonhunters #namsan #seoul #korea',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/h10bLLt5fJ0/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/h10bLLt5fJ0/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/h10bLLt5fJ0/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/h10bLLt5fJ0/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/h10bLLt5fJ0/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'TRAVEL WALKER (트래블워커)',
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title:
            '구름이 CG 같던날  ’케데헌‘ 속 서울명소 남산에서..🇰🇷 #케데헌 #남산 #서울명소 #서울 #한국 #kpopdemonhunters #namsan #seoul #korea',
          description: '',
        },
        defaultAudioLanguage: 'en',
      },
      statistics: {
        viewCount: '201548',
        likeCount: '3517',
        favoriteCount: '0',
        commentCount: '150',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'DZHoB7QdKaR4SBR1NZL4jHnSnis',
      id: 'mVcebzLNaPo',
      snippet: {
        publishedAt: '2025-06-21T09:51:54Z',
        channelId: 'UCzelf3qtV8AdUXeoybhARsA',
        title: '일본 유튜버가 선정한 한국의 특별한 여행지',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/mVcebzLNaPo/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/mVcebzLNaPo/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/mVcebzLNaPo/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/mVcebzLNaPo/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/mVcebzLNaPo/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '요건 써봐야지',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '일본 유튜버가 선정한 한국의 특별한 여행지',
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '1915241',
        likeCount: '11975',
        favoriteCount: '0',
        commentCount: '474',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'MUvew-9B-Hi6aey9WEm_Leo7EWc',
      id: 'fqHdbXgFGJA',
      snippet: {
        publishedAt: '2025-08-12T07:07:13Z',
        channelId: 'UCK4kySqwIE79tngiSa18UAg',
        title:
          '케이팝 데몬 헌터스 열풍 외국인들로 가득한 서울남산타워 산책 K-pop Demon Hunters Spot, Namsan Seoul Tower, full of foreigners',
        description: '#케이팝데몬헌터스 #korea',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/fqHdbXgFGJA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/fqHdbXgFGJA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/fqHdbXgFGJA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/fqHdbXgFGJA/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/fqHdbXgFGJA/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'SEOUL LOVE',
        tags: [
          'Walking tour',
          'travel in Seoul',
          'travel in Korea',
          'trip to seoul',
          'trip to Korea',
          'a online trip',
          'seoul 4k',
          'seoul street',
          'seoul walker',
          'seoul view',
          '서울거리',
          '서울산책',
          '도보여행',
          '랜선여행',
          '서울의 핫한 명소',
        ],
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title:
            '케이팝 데몬 헌터스 열풍 외국인들로 가득한 서울남산타워 산책 K-pop Demon Hunters Spot, Namsan Seoul Tower, full of foreigners',
          description: '#케이팝데몬헌터스 #korea',
        },
        defaultAudioLanguage: 'rw',
      },
      statistics: {
        viewCount: '200058',
        likeCount: '2232',
        favoriteCount: '0',
        commentCount: '118',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'AGnb0G_k6ixyTDDdFDJcxokkdHU',
      id: 'YkEu62FJWQc',
      snippet: {
        publishedAt: '2025-03-26T10:00:45Z',
        channelId: 'UCkr6FslvvjK72Wc5kwaGbaQ',
        title: '외국인이 한국보다 일본 여행을 많이가는 이유',
        description:
          '외국인이 한국보다 일본 여행을 많이가는 이유\n#한국 #일본 #여행 #브이로그 #재미',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/YkEu62FJWQc/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/YkEu62FJWQc/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/YkEu62FJWQc/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/YkEu62FJWQc/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/YkEu62FJWQc/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '키보드지구촌',
        categoryId: '24',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '외국인이 한국보다 일본 여행을 많이가는 이유',
          description:
            '외국인이 한국보다 일본 여행을 많이가는 이유\n#한국 #일본 #여행 #브이로그 #재미',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '1965768',
        likeCount: '14878',
        favoriteCount: '0',
        commentCount: '4815',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'hnTQDYs-XB0DQ0DM8tJpzwf8VVY',
      id: 'eMP6B2QBTjQ',
      snippet: {
        publishedAt: '2025-08-27T00:54:55Z',
        channelId: 'UCn8WFi6pE4cJZP8MiUNGFxg',
        title: "한국인 따라 살기 최신 유행...케데헌 따라 핫플된 '이곳'은?",
        description:
          "📍기자 : 김찬규\n\n📌 뉴스\n- 외국인 관광 트렌드 변화...관광산업 낙수효과 기대\n\n요즘 외국에서는\n한국인의 최신 일상을\n따라하는 게\n유행이라고 합니다.\n\n여기에 '케이팝 데몬 헌터스'\n열풍까지 가세하며\n관광산업 활성화의\n기대감이 커지고 있습니다.\n\n#데몬헌터스 #케데헌 #한국 #관광 #산업",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/eMP6B2QBTjQ/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/eMP6B2QBTjQ/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/eMP6B2QBTjQ/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/eMP6B2QBTjQ/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/eMP6B2QBTjQ/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'KTV NEWS',
        tags: [
          '케데헌',
          '케이팝데몬헌터스',
          '데몬헌터스',
          '핫플',
          '한국',
          '산업',
          '관광',
          'KTV',
          '뉴스',
          '이슈',
          'news',
          'issue',
        ],
        categoryId: '25',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: "한국인 따라 살기 최신 유행...케데헌 따라 핫플된 '이곳'은?",
          description:
            "📍기자 : 김찬규\n\n📌 뉴스\n- 외국인 관광 트렌드 변화...관광산업 낙수효과 기대\n\n요즘 외국에서는\n한국인의 최신 일상을\n따라하는 게\n유행이라고 합니다.\n\n여기에 '케이팝 데몬 헌터스'\n열풍까지 가세하며\n관광산업 활성화의\n기대감이 커지고 있습니다.\n\n#데몬헌터스 #케데헌 #한국 #관광 #산업",
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '278475',
        likeCount: '2893',
        favoriteCount: '0',
        commentCount: '486',
      },
    },
    {
      kind: 'youtube#video',
      etag: '_FegY3iy6fzeKQDiqNT4-FsWHYc',
      id: '4kEJQgjiIrQ',
      snippet: {
        publishedAt: '2024-06-18T07:31:09Z',
        channelId: 'UCii3V4wxfkXC0RbmZF0oavA',
        title: '한국 여행오는 일본인들 국룰 코스!',
        description:
          '#쇼츠 #shorts #한국여행 #일본 #일본인 #명동 #여행 \n\n🏡 개인팟 유튜브 - youtube.com/channel/UCIBoeAMqlic3emU6_crV9Vw\n🎮 게임팟 유튜브 - youtube.com/channel/UCmdXRiW6qkjP0GTfIZygfew\n🏰 개마파크 - youtube.com/channel/UCii3V4wxfkXC0RbmZF0oavA\n⛺️ 개인팟의 직박구리 - youtube.com/channel/UCGSxY_Knx-Kkpp59bDeZEuQ\n💻 아프리카 생방송 - https://bj.afreecatv.com/slemf4063\n💻 치지직 생방송! - https://chzzk.naver.com/3afd1b6a31687d775be921e31d9be225\n📗 인스타그램 : https://www.instagram.com/slemf4062\n🌉 개마파크 / 네이버 카페 : https://cafe.naver.com/gainpot\n👾 개스코드 - https://discord.gg/2V4JQm7hBW',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/4kEJQgjiIrQ/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/4kEJQgjiIrQ/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/4kEJQgjiIrQ/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/4kEJQgjiIrQ/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/4kEJQgjiIrQ/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '개마파크',
        categoryId: '20',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '한국 여행오는 일본인들 국룰 코스!',
          description:
            '#쇼츠 #shorts #한국여행 #일본 #일본인 #명동 #여행 \n\n🏡 개인팟 유튜브 - youtube.com/channel/UCIBoeAMqlic3emU6_crV9Vw\n🎮 게임팟 유튜브 - youtube.com/channel/UCmdXRiW6qkjP0GTfIZygfew\n🏰 개마파크 - youtube.com/channel/UCii3V4wxfkXC0RbmZF0oavA\n⛺️ 개인팟의 직박구리 - youtube.com/channel/UCGSxY_Knx-Kkpp59bDeZEuQ\n💻 아프리카 생방송 - https://bj.afreecatv.com/slemf4063\n💻 치지직 생방송! - https://chzzk.naver.com/3afd1b6a31687d775be921e31d9be225\n📗 인스타그램 : https://www.instagram.com/slemf4062\n🌉 개마파크 / 네이버 카페 : https://cafe.naver.com/gainpot\n👾 개스코드 - https://discord.gg/2V4JQm7hBW',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '2271726',
        likeCount: '23164',
        favoriteCount: '0',
        commentCount: '1080',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'QmC18mBETrrPyeLjIvD1ap-gbCk',
      id: 'rLPAqAG4LkU',
      snippet: {
        publishedAt: '2024-11-16T06:15:04Z',
        channelId: 'UC8_cYcL4dm_-tCEKlZuMTDg',
        title: '중국이 한국한테 무비자 관광을 푼 이유...?',
        description:
          '채널에 가입하여 혜택을 누려보세요.\nhttps://www.youtube.com/channel/UC8_cYcL4dm_-tCEKlZuMTDg/join\n\n대륙남TV 구독하기 : https://bit.ly/2T44vNt\n많은 구독 부탁드립니다! Please Subscription\n↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓\n대륙남 아프리카TV\n★http://bj.afreecatv.com/hongdda\n대륙남 인스타그램\n★https://instagram.com/DLmantv\n\n#뉴스 #중국뉴스 #세계뉴스 #핫이슈 #중국 #차이나는뉴스 #clarktv #대륙남 #인풀루언서 #라이브스트리머 #유튜버 #현지반응 #경제 #국제뉴스 #무비자 #비자 \n#중국여행 #관광 #쇼츠 #shorts \n#influencer #livestream #youtuber',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/rLPAqAG4LkU/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/rLPAqAG4LkU/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/rLPAqAG4LkU/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/rLPAqAG4LkU/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/rLPAqAG4LkU/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '대륙남TV [Clarktv]',
        tags: [
          'Trip',
          'Travel',
          'afreecatv',
          '비제이',
          '인터넷방송',
          '글로벌',
          '문화교류',
          '큰그림',
          '맛집',
          '인터뷰',
          '대륙남',
          '대륙남tv',
          '아프리카',
          '아프리카tv',
          '홍상혁',
          '먹방',
          '차이나는뉴스',
          '국내여행',
          '세계여행',
          '해외여행',
          '힐링',
          '여행',
          '토크',
          '한달살기',
          'clark tv',
          '중국',
          '중국뉴스',
          '핫이슈',
          '세계뉴스',
          '뉴스',
          '중국반응',
          '현지반응',
          '경제',
          '중국경제',
          '무비자',
          '중국여행',
          '관광',
          '관광산업',
        ],
        categoryId: '24',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '중국이 한국한테 무비자 관광을 푼 이유...?',
          description:
            '채널에 가입하여 혜택을 누려보세요.\nhttps://www.youtube.com/channel/UC8_cYcL4dm_-tCEKlZuMTDg/join\n\n대륙남TV 구독하기 : https://bit.ly/2T44vNt\n많은 구독 부탁드립니다! Please Subscription\n↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓\n대륙남 아프리카TV\n★http://bj.afreecatv.com/hongdda\n대륙남 인스타그램\n★https://instagram.com/DLmantv\n\n#뉴스 #중국뉴스 #세계뉴스 #핫이슈 #중국 #차이나는뉴스 #clarktv #대륙남 #인풀루언서 #라이브스트리머 #유튜버 #현지반응 #경제 #국제뉴스 #무비자 #비자 \n#중국여행 #관광 #쇼츠 #shorts \n#influencer #livestream #youtuber',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '1287340',
        likeCount: '39781',
        favoriteCount: '0',
        commentCount: '4938',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'idNxl1pvaFFUSTE-kYq1H7x3OcU',
      id: 'S8XSstiNrLQ',
      snippet: {
        publishedAt: '2025-08-05T11:53:36Z',
        channelId: 'UCSM7SqfWpVc9zCI2qlJJRRQ',
        title: '한 편의 드라마  #KOREA #kpop #PARKBOGUM#KOREATRAVEL#한국관광공사#박보검',
        description:
          '박보검이 주연인 한 편의 드라마 같은 우리나라 홍보영상\n출처 - @imagineyourkorea\n\n#KOREA #KOREATOUR #KOREATRAVEL #KOREATRIP #VISITKOREA#박보검\n#KoreaTravel #Travel #PARKBOGUM #ImagineYourKorea#한국관광공사',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/S8XSstiNrLQ/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/S8XSstiNrLQ/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/S8XSstiNrLQ/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/S8XSstiNrLQ/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/S8XSstiNrLQ/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'NEWNEW',
        tags: ['한국', 'Korea', '박보검'],
        categoryId: '24',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '한 편의 드라마  #KOREA #kpop #PARKBOGUM#KOREATRAVEL#한국관광공사#박보검',
          description:
            '박보검이 주연인 한 편의 드라마 같은 우리나라 홍보영상\n출처 - @imagineyourkorea\n\n#KOREA #KOREATOUR #KOREATRAVEL #KOREATRIP #VISITKOREA#박보검\n#KoreaTravel #Travel #PARKBOGUM #ImagineYourKorea#한국관광공사',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '25725',
        likeCount: '459',
        favoriteCount: '0',
        commentCount: '35',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'WPZtyAIKuLsh4YcQA0ZWppCxQXQ',
      id: '3YSo-V1D88Q',
      snippet: {
        publishedAt: '2025-02-28T08:33:03Z',
        channelId: 'UCm9mc1pB9jtEvGiWJYowJyQ',
        title: '한국 관광지에 온 외국인에게 사진을 선물했습니다 #streetphotography #창덕궁',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/3YSo-V1D88Q/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/3YSo-V1D88Q/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/3YSo-V1D88Q/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/3YSo-V1D88Q/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/3YSo-V1D88Q/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '일프레임 1frame',
        tags: [
          '외국인',
          '외국인 반응',
          '한국 여행',
          '스냅사진',
          '스트릿포토',
          'street photography',
          'photography',
        ],
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '한국 관광지에 온 외국인에게 사진을 선물했습니다 #streetphotography #창덕궁',
          description: '',
        },
        defaultAudioLanguage: 'en',
      },
      statistics: {
        viewCount: '3847817',
        likeCount: '73373',
        favoriteCount: '0',
        commentCount: '723',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'WphHfnrePWvBn4lIb-FVfNDuJsg',
      id: '2knMcQBmcwo',
      snippet: {
        publishedAt: '2024-11-11T03:00:01Z',
        channelId: 'UCnibUZb7TuVknVdRQP3FSzg',
        title: '첫 한국 여행에서 한식에 반한 일본인 부부',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/2knMcQBmcwo/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/2knMcQBmcwo/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/2knMcQBmcwo/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/2knMcQBmcwo/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/2knMcQBmcwo/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '반응어때?',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '첫 한국 여행에서 한식에 반한 일본인 부부',
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '392096',
        likeCount: '6711',
        favoriteCount: '0',
        commentCount: '154',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'OAxlhVOuxZv6pPLRT7ZOJuBuqr8',
      id: 'CjNl2D_TQZA',
      snippet: {
        publishedAt: '2025-06-28T21:28:46Z',
        channelId: 'UChlgI3UHCOnwUGzWzbJ3H5w',
        title: '방한 관광객 역대 최대 2천만 명·29조 쓴다...갈 길 멀어 / YTN',
        description:
          '[앵커]\n내수 침체 속 우리 경제 단비 같은 존재죠.\n\n올해 우리나라를 방문하는 외국인 관광객이 역대 최대, 2천만 명을 넘을 것으로 보입니다.\n\n이들이 우리나라에서 쓰는 돈이 올해 1, 2차 추경 지출 규모에 육박할 것이라는 연구 결과가 나왔습니다.\n\n그런데 아직 갈 길이 멉니다.\n\n이승은 기자가 보도합니다.\n\n[기자]\n빌딩숲 속에서 한국의 전통과 자연을 한꺼번에 접할 수 있는 곳,\n\n경복궁에 입장하는 외국인들의 줄이 이어집니다.\n\n[무하마드 클리프·노르딘 디파야 / 사우디아라비아인 관광객 : 아름다운 경복궁에 와서 한국의 전통 의상을 입어봤습니다." "즐거운 시간이었습니다. 한국인들의 환대에 감사합니다.]\n\n요즘은 등산도 인기입니다.\n\n평지인 암스테르담에서 온 청년은 북한산에 오르는 방법을 상담하기 위해 서울 등산관광센터를 찾았습니다.\n\n깨끗한 등산화를 5천 원, 바지를 2천 원에 빌릴 수도 있습니다.\n\n[빅토르 제로/ 네덜란드 거주 관광객 : 북한산에 오르고 싶은 이유는 매우 큰 도시인 서울의 멋진 전경을 보고 싶기 때문입니다.]\n\n현대경제연구원은 올해 방한 외국인 관광객을 2,009만 명으로 전망했습니다.\n\n역대 최대 기록입니다.\n\n외국인 관광객 1인당 평균 지출액은 146만2천 원,  총 관광수입은 29조 4천억 원에 이를 것으로 내다봤습니다.\n\n올해 1, 2차 추경액에 육박하는 액수이자 지난해 명목 국내 소비 규모인 1,168조 원의 2.5%에 해당합니다.\n\n외국인 관광객 유입으로 국내 소비가 2.5%p 늘어날 것이라는 의미입니다.\n\n하지만 갈 길이 멉니다.\n\n중국과 일본, 타이완, 미국, 주요 4개국에서 온 관광객이 60%가 넘는 편중현상이 이어지고 있습니다.\n\n세계적으로 보면 독일과 영국 등 유럽국은 1인당 해외여행 지출액이 중국보다 10배 많습니다.\n\n또 외국인들은 서울이나 경기도에 머물다 가는 경우가 대부분입니다.\n\n[아바이 카심카노프 / 카자흐스탄인 관광객 : 서울 외의 지역에 가본 적이 없어요. 다른 지역도 가보고 싶어요. 하지만 아직 서울 방문에 그치고 있어요.]\n\n[노시연 / 현대경제연구원 연구위원 : 장기 체류형 또는 체험형 관광이 대세가 되고 있는데 우리나라에서는 그런 관광 콘텐츠가 좀 부족한 실정이라 그런 콘텐츠를 개발하는 게 필요할 것 같습니다.]\n\n관광 산업은 다양한 내수 분야로 연결되고, 일자리 창출 효과가 높아 경제적 파급효과를 높일 수 있는 전략이 필요합니다.\n\nYTN 이승은입니다.\n\n\n영상기자 : 이 규\n디자인 : 박지원\n화면제공 :서울관광재단\n\n\n\n\n\nYTN 이승은 (selee@ytn.co.kr)\n\n※ \'당신의 제보가 뉴스가 됩니다\'\n[카카오톡] YTN 검색해 채널 추가\n[전화] 02-398-8585\n[메일] social@ytn.co.kr\n\n▶ 기사 원문 : https://www.ytn.co.kr/_ln/0102_202506290621101505\n▶ 제보 하기 : https://mj.ytn.co.kr/mj/mj_write.php\n\n▣ YTN 유튜브 채널 구독 : http://goo.gl/Ytb5SZ\n\nⓒ YTN 무단 전재, 재배포금지 및 AI 데이터 활용 금지',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/CjNl2D_TQZA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/CjNl2D_TQZA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/CjNl2D_TQZA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/CjNl2D_TQZA/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/CjNl2D_TQZA/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: ' YTN',
        tags: ['source:영상', 'type:방송', 'genre:경제', 'format:기타', 'person:이승은'],
        categoryId: '25',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '방한 관광객 역대 최대 2천만 명·29조 쓴다...갈 길 멀어 / YTN',
          description:
            '[앵커]\n내수 침체 속 우리 경제 단비 같은 존재죠.\n\n올해 우리나라를 방문하는 외국인 관광객이 역대 최대, 2천만 명을 넘을 것으로 보입니다.\n\n이들이 우리나라에서 쓰는 돈이 올해 1, 2차 추경 지출 규모에 육박할 것이라는 연구 결과가 나왔습니다.\n\n그런데 아직 갈 길이 멉니다.\n\n이승은 기자가 보도합니다.\n\n[기자]\n빌딩숲 속에서 한국의 전통과 자연을 한꺼번에 접할 수 있는 곳,\n\n경복궁에 입장하는 외국인들의 줄이 이어집니다.\n\n[무하마드 클리프·노르딘 디파야 / 사우디아라비아인 관광객 : 아름다운 경복궁에 와서 한국의 전통 의상을 입어봤습니다." "즐거운 시간이었습니다. 한국인들의 환대에 감사합니다.]\n\n요즘은 등산도 인기입니다.\n\n평지인 암스테르담에서 온 청년은 북한산에 오르는 방법을 상담하기 위해 서울 등산관광센터를 찾았습니다.\n\n깨끗한 등산화를 5천 원, 바지를 2천 원에 빌릴 수도 있습니다.\n\n[빅토르 제로/ 네덜란드 거주 관광객 : 북한산에 오르고 싶은 이유는 매우 큰 도시인 서울의 멋진 전경을 보고 싶기 때문입니다.]\n\n현대경제연구원은 올해 방한 외국인 관광객을 2,009만 명으로 전망했습니다.\n\n역대 최대 기록입니다.\n\n외국인 관광객 1인당 평균 지출액은 146만2천 원,  총 관광수입은 29조 4천억 원에 이를 것으로 내다봤습니다.\n\n올해 1, 2차 추경액에 육박하는 액수이자 지난해 명목 국내 소비 규모인 1,168조 원의 2.5%에 해당합니다.\n\n외국인 관광객 유입으로 국내 소비가 2.5%p 늘어날 것이라는 의미입니다.\n\n하지만 갈 길이 멉니다.\n\n중국과 일본, 타이완, 미국, 주요 4개국에서 온 관광객이 60%가 넘는 편중현상이 이어지고 있습니다.\n\n세계적으로 보면 독일과 영국 등 유럽국은 1인당 해외여행 지출액이 중국보다 10배 많습니다.\n\n또 외국인들은 서울이나 경기도에 머물다 가는 경우가 대부분입니다.\n\n[아바이 카심카노프 / 카자흐스탄인 관광객 : 서울 외의 지역에 가본 적이 없어요. 다른 지역도 가보고 싶어요. 하지만 아직 서울 방문에 그치고 있어요.]\n\n[노시연 / 현대경제연구원 연구위원 : 장기 체류형 또는 체험형 관광이 대세가 되고 있는데 우리나라에서는 그런 관광 콘텐츠가 좀 부족한 실정이라 그런 콘텐츠를 개발하는 게 필요할 것 같습니다.]\n\n관광 산업은 다양한 내수 분야로 연결되고, 일자리 창출 효과가 높아 경제적 파급효과를 높일 수 있는 전략이 필요합니다.\n\nYTN 이승은입니다.\n\n\n영상기자 : 이 규\n디자인 : 박지원\n화면제공 :서울관광재단\n\n\n\n\n\nYTN 이승은 (selee@ytn.co.kr)\n\n※ \'당신의 제보가 뉴스가 됩니다\'\n[카카오톡] YTN 검색해 채널 추가\n[전화] 02-398-8585\n[메일] social@ytn.co.kr\n\n▶ 기사 원문 : https://www.ytn.co.kr/_ln/0102_202506290621101505\n▶ 제보 하기 : https://mj.ytn.co.kr/mj/mj_write.php\n\n▣ YTN 유튜브 채널 구독 : http://goo.gl/Ytb5SZ\n\nⓒ YTN 무단 전재, 재배포금지 및 AI 데이터 활용 금지',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '145674',
        likeCount: '1337',
        favoriteCount: '0',
        commentCount: '1008',
      },
    },
    {
      kind: 'youtube#video',
      etag: '3sbbW3v1W7fwb3W9pCR_9wOmdgc',
      id: '7d4aszRlplA',
      snippet: {
        publishedAt: '2025-08-28T08:00:18Z',
        channelId: 'UCuWgrKe9m4q2L5veShbmcMQ',
        title: '케데헌으로 뒤집어진 한국 관광업계 근황',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/7d4aszRlplA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/7d4aszRlplA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/7d4aszRlplA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/7d4aszRlplA/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/7d4aszRlplA/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '이사연',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '케데헌으로 뒤집어진 한국 관광업계 근황',
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '43283',
        likeCount: '281',
        favoriteCount: '0',
        commentCount: '7',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'cbN2uboGMapfTWuwd2DyHpONNGI',
      id: '1UIEiUBmsW8',
      snippet: {
        publishedAt: '2025-05-26T09:15:00Z',
        channelId: 'UChtRmHU4usu91jrcoEWby8A',
        title: '한국 여행 와서 감탄이 멈추지 않는 외국인',
        description:
          '#코파민 #외국인한국여행 #유튜버 #브이로그 #국뽕\n\n\n\n📺 풀영상은 Michael Min님 채널에서 확인하실 수 있어요!  \n👉 https://www.youtube.com/@minTwin',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/1UIEiUBmsW8/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/1UIEiUBmsW8/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/1UIEiUBmsW8/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/1UIEiUBmsW8/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/1UIEiUBmsW8/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '코파민',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '한국 여행 와서 감탄이 멈추지 않는 외국인',
          description:
            '#코파민 #외국인한국여행 #유튜버 #브이로그 #국뽕\n\n\n\n📺 풀영상은 Michael Min님 채널에서 확인하실 수 있어요!  \n👉 https://www.youtube.com/@minTwin',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '330789',
        likeCount: '2650',
        favoriteCount: '0',
        commentCount: '35',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'RhiOpoINOj5rXRHlF9igiGQkc2c',
      id: 'zRRuh16z0Xg',
      snippet: {
        publishedAt: '2025-06-22T09:01:21Z',
        channelId: 'UCcchy62YAbo-7OUO37_0hsA',
        title: '세계를 뜨겁게 달군 조선의 힙함',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/zRRuh16z0Xg/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/zRRuh16z0Xg/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/zRRuh16z0Xg/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/zRRuh16z0Xg/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/zRRuh16z0Xg/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '뭐랄까?',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '세계를 뜨겁게 달군 조선의 힙함',
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '11878061',
        likeCount: '175436',
        favoriteCount: '0',
        commentCount: '2529',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'dfVXvo1IHEJGy3eWkN0x8ItqZns',
      id: 'urCVyi0A_ms',
      snippet: {
        publishedAt: '2025-06-22T22:00:57Z',
        channelId: 'UCWA4-fPegcV7Y-K-rZD4UUA',
        title: '중국인들 사이에서 한국 관광지 안내문이 논란된 이유',
        description:
          '📌 본 영상은 한국 내 특정 관광지에서 발생한 문화 차이에 대한 경험을 소개하는 콘텐츠입니다.\n\n최근 일부 중국 여행자들이 한국의 서울 해방촌을 방문한 후 SNS에 남긴 반응이 화제가 되었습니다. 특정 표지판에 중국어 안내가 포함된 것을 보고 의아함을 표현했으며, 이를 계기로 현지 안내 문구의 의도와 문화적 차이에 대한 논의가 이어졌습니다.\n\n이 영상은 단순한 비판이 아닌, 외국인 관광객과 현지 문화 사이에서 발생할 수 있는 오해와 그 배경을 조명하기 위한 목적으로 제작되었습니다. 모든 해석은 개인의 경험을 바탕으로 하며, 특정 국가나 문화를 폄하하려는 의도가 없음을 분명히 밝힙니다.\n\n🇰🇷🇨🇳 여러분은 이런 상황을 어떻게 보시나요?\n\n#해방촌 #문화차이 #여행정보 #한국관광 #외국인반응 #중국여행자 #문화이해 #서울핫플 #표지판논란 #국제감성',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/urCVyi0A_ms/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/urCVyi0A_ms/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/urCVyi0A_ms/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/urCVyi0A_ms/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/urCVyi0A_ms/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '부추전',
        categoryId: '10',
        liveBroadcastContent: 'none',
        defaultLanguage: 'en-IN',
        localized: {
          title: '중국인들 사이에서 한국 관광지 안내문이 논란된 이유',
          description:
            '📌 본 영상은 한국 내 특정 관광지에서 발생한 문화 차이에 대한 경험을 소개하는 콘텐츠입니다.\n\n최근 일부 중국 여행자들이 한국의 서울 해방촌을 방문한 후 SNS에 남긴 반응이 화제가 되었습니다. 특정 표지판에 중국어 안내가 포함된 것을 보고 의아함을 표현했으며, 이를 계기로 현지 안내 문구의 의도와 문화적 차이에 대한 논의가 이어졌습니다.\n\n이 영상은 단순한 비판이 아닌, 외국인 관광객과 현지 문화 사이에서 발생할 수 있는 오해와 그 배경을 조명하기 위한 목적으로 제작되었습니다. 모든 해석은 개인의 경험을 바탕으로 하며, 특정 국가나 문화를 폄하하려는 의도가 없음을 분명히 밝힙니다.\n\n🇰🇷🇨🇳 여러분은 이런 상황을 어떻게 보시나요?\n\n#해방촌 #문화차이 #여행정보 #한국관광 #외국인반응 #중국여행자 #문화이해 #서울핫플 #표지판논란 #국제감성',
        },
        defaultAudioLanguage: 'hi',
      },
      statistics: {
        viewCount: '2930802',
        likeCount: '34725',
        favoriteCount: '0',
        commentCount: '2990',
      },
    },
    {
      kind: 'youtube#video',
      etag: '53XsSBkn28ATGPWbplrOlrS2JcE',
      id: 'IzituDWNQ7I',
      snippet: {
        publishedAt: '2023-05-11T09:41:51Z',
        channelId: 'UCSmFTDwPT5bGvik-EQsaAmg',
        title: '한국 관광 필수 코스',
        description: '#사쿠라 #카즈하 #le_sserafim #일본 #한국 #shorts',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/IzituDWNQ7I/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/IzituDWNQ7I/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/IzituDWNQ7I/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/IzituDWNQ7I/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/IzituDWNQ7I/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '나예최예나',
        categoryId: '24',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '한국 관광 필수 코스',
          description: '#사쿠라 #카즈하 #le_sserafim #일본 #한국 #shorts',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '1408611',
        likeCount: '33547',
        favoriteCount: '0',
        commentCount: '284',
      },
    },
    {
      kind: 'youtube#video',
      etag: '56tBbzTYEeADNo3oHeNKS22HQog',
      id: 'b-qUXmB8D-g',
      snippet: {
        publishedAt: '2025-08-28T10:01:12Z',
        channelId: 'UC-3xwY9-kafXGbUpNWmm9DA',
        title:
          '한국에 관광으로 가장 많이 온 나라는? 순위 TOP10  #한국여행 #관광객순위 #한국관광공사',
        description:
          '2024년 한 해 동안 한국을 찾은 외국인 관광객 TOP 10입니다.\n중국과 일본이 압도적으로 높은 비중을 차지했고,\n대만·미국·홍콩 순으로 뒤를 이었어요.\n\n특히 코로나 이후 방한 수요가 회복되면서\n중국·일본·동남아 관광객 증가세가 두드러졌습니다.\n\n여러분은 한국을 가장 많이 찾은 국가가 어디일 거라고 예상하셨나요?\n생각보다 순위가 의외였나요? 댓글로 남겨주세요!\n\n#외국인관광객 #입국자순위 #한국방문통계 #외국인관광 #한국여행 #관광객순위 #한국관광공사 #지혜채널 #관광통계 #외국인입국자',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/b-qUXmB8D-g/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/b-qUXmB8D-g/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/b-qUXmB8D-g/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/b-qUXmB8D-g/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/b-qUXmB8D-g/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '인생의 지혜쉼표',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title:
            '한국에 관광으로 가장 많이 온 나라는? 순위 TOP10  #한국여행 #관광객순위 #한국관광공사',
          description:
            '2024년 한 해 동안 한국을 찾은 외국인 관광객 TOP 10입니다.\n중국과 일본이 압도적으로 높은 비중을 차지했고,\n대만·미국·홍콩 순으로 뒤를 이었어요.\n\n특히 코로나 이후 방한 수요가 회복되면서\n중국·일본·동남아 관광객 증가세가 두드러졌습니다.\n\n여러분은 한국을 가장 많이 찾은 국가가 어디일 거라고 예상하셨나요?\n생각보다 순위가 의외였나요? 댓글로 남겨주세요!\n\n#외국인관광객 #입국자순위 #한국방문통계 #외국인관광 #한국여행 #관광객순위 #한국관광공사 #지혜채널 #관광통계 #외국인입국자',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '431073',
        likeCount: '141',
        favoriteCount: '0',
        commentCount: '27',
      },
    },
    {
      kind: 'youtube#video',
      etag: '0Ukwbwkpzkqvx-eNnXQ7mPedh-I',
      id: '6JWOKJuXGx0',
      snippet: {
        publishedAt: '2024-06-05T10:00:03Z',
        channelId: 'UCr7K1Fp0EcaCcKi_DbTqPHg',
        title: '한국관광공사 100선에 선정된 국내 명소🔥',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/6JWOKJuXGx0/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/6JWOKJuXGx0/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/6JWOKJuXGx0/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/6JWOKJuXGx0/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/6JWOKJuXGx0/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '렌즈뚜껑 LENSCAP TRAVEL',
        tags: ['국내여행', '여행지추천', '데이트코스', '가볼만한곳', '울산여행'],
        categoryId: '19',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '한국관광공사 100선에 선정된 국내 명소🔥',
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '17310',
        likeCount: '239',
        favoriteCount: '0',
        commentCount: '12',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'gHODXq57YcDD8xiHJzN-mtZHy3k',
      id: 'nUae9VB3HxA',
      snippet: {
        publishedAt: '2025-08-06T20:30:19Z',
        channelId: 'UC3GJ0ogp6f1eDJlKqV3jrSQ',
        title: '외국인들이 원본까지 찾아보는 이유?  힙이란게 폭발하는 한국',
        description:
          "외국인들이 원본까지 찾아보는 한국관광공사의 히트 홍보영상, '범내려온다'를 기억하시나요?\n이번엔 '강강술래'가 경주를 배경으로 한국 전통 민요와 현대음악을 완벽하게 믹스해 전 세계를 힙하게 사로잡고 있습니다.\n이게 진짜 K-HIP! 외국인들이 스킵 없이 끝까지 본다는 강강술래\n#shorts #한국관광공사 #강강술래 #범내려온다 #KoreanMusic",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/nUae9VB3HxA/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/nUae9VB3HxA/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/nUae9VB3HxA/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/nUae9VB3HxA/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/nUae9VB3HxA/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'unlockroom',
        categoryId: '10',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '외국인들이 원본까지 찾아보는 이유?  힙이란게 폭발하는 한국',
          description:
            "외국인들이 원본까지 찾아보는 한국관광공사의 히트 홍보영상, '범내려온다'를 기억하시나요?\n이번엔 '강강술래'가 경주를 배경으로 한국 전통 민요와 현대음악을 완벽하게 믹스해 전 세계를 힙하게 사로잡고 있습니다.\n이게 진짜 K-HIP! 외국인들이 스킵 없이 끝까지 본다는 강강술래\n#shorts #한국관광공사 #강강술래 #범내려온다 #KoreanMusic",
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '3689918',
        likeCount: '53871',
        favoriteCount: '0',
        commentCount: '742',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'fRIoI8z49VTrK53nJ8bSh-4l-NY',
      id: 'kEzi3HlceFw',
      snippet: {
        publishedAt: '2025-05-13T09:39:35Z',
        channelId: 'UCcQTRi69dsVYHN3exePtZ1A',
        title:
          '“이번엔 K-등산이다”…외국인들 푹 빠진 한국 산, 이유는? [경제콘서트] / KBS  2025.05.13.',
        description:
          "외국인들의 한국 여행 필수코스죠.\n\n한복 입고 경복궁 걷고, 길거리 음식 먹고, K-팝 굿즈에 화장품 쇼핑까지.\n\n 그런데 최근 뜻밖의 한 장면이 추가됐습니다.\n\n바로, '등산'입니다.\n\n 에베레스트, 히말라야도 아닌데, 한국 여행 와서 산을 오르는 외국인이 부쩍 늘었습니다.\n\n 한 글로벌 여행 플랫폼에 따르면, 지난해 외국인 대상 산행 상품 매출이 전년보다 120% 넘게 늘었는데요.\n\n 특히 세계적으로 드문 도심 속 자연공원인 북한산, 또 궁궐을 접하고 있는 인왕산 등이 인기입니다.\n\n새 한류로 떠오른 K-등산. 그 비결은 도심에서 쉽게 산에 오를 수 있다는 겁니다.\n\n 버스나 지하철만 타면 닿는 '도심형 산행'이 외국인들에겐 신선하게 다가온 거죠.\n\n[사라/이란/유튜브 '국립공원TV' : \"이란은 보통 산들이 너무 높아서 일반인 사람들은 자주 안 가요. 그런데 한국에서는 사람들이 산을 엄청 많이 가더라고요.\"] \n\n 도심 어디서든 산이 보이고, 그 산에 올라 도시 전경을 즐길 수 있다는 점도 매력입니다.\n\n 가볍게 걷기 좋은 트레킹 코스는 물론 산 속 사찰 등에서 전통문화도 함께 즐길 수 있으니 일석이조입니다.\n\n정상에선 라면, 하산 후엔 막걸리. \n\n한국인이라면 아는 등산의 묘미가 이젠 외국인들 사이에서도 통합니다.\n\n 단순한 산행을 넘어, 한국식 여가문화를 즐기는 특별한 방식이겠죠.\n\n[\"건배.\"]\n\n 높아지는 관심에 발맞춰 관련 인프라도 진화하고 있습니다.\n\n 서울시는 2022년부터 북한산, 북악산, 관악산 등에서 도심 등산관광센터를 운영 중인데요.\n\n 외국인 관광객들에게 등산화와 복장을 빌려주고, 샤워 시설까지 제공합니다.\n\n '몸만 오면 되는 산행'이 가능해진 겁니다.\n\n[데이비드/미국/KBS 뉴스/2022년 7월  : \"(등산 장비를) 무료로 빌려주는 건 기대하지 않았습니다. 꽤 좋은 아이디어라고 생각합니다.\"] \n\n 센터 방문객 절반이 외국인일 정도로 반응이 뜨겁다고 하는데요.\n\n[이윤상/자연환경해설사/국립공원공단/유튜브 '국립공원TV' : \"요 근래에 북한산에 외국인분들이 굉장히 많이 탐방을 오세요. 북한산에 대해서 국립공원에 대해서 긍정적인 이미지를 가질 수 있다면 굉장히 저로서도 뿌듯하고….\"]\n\n 단순한 산행을 넘어 자연과 문화를 함께 즐기는 K-등산.\n\n 한국을 찾는 외국인들에게 또 다른 매력을 전하고 있습니다.\n\n 영상편집:이인영\r\n\r\n▣ KBS 기사 원문보기 : http://news.kbs.co.kr/news/view.do?ncd=8252399\r\n\r\n▣ 제보 하기\r\n◇ 카카오톡 : 'KBS제보' 검색\r\n◇ 전화 : 02-781-1234\r\n◇ 홈페이지 : https://goo.gl/4bWbkG\r\n◇ 이메일 : kbs1234@kbs.co.kr\r\n\r\nCopyright ⓒ KBS. All rights reserved. 무단 전재, 재배포 및 이용(AI 학습 포함) 금지\n\n#등산 #외국인 #한국여행",
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/kEzi3HlceFw/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/kEzi3HlceFw/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/kEzi3HlceFw/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/kEzi3HlceFw/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/kEzi3HlceFw/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: 'KBS News',
        tags: [
          'KBS',
          'format:리포트',
          'genre:경제',
          'kbs news',
          'kbs 뉴스',
          'kbs뉴스',
          'series:경제콘서트',
          'source:영상',
          'type:방송',
          '경제콘서트',
          '뉴스',
        ],
        categoryId: '25',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title:
            '“이번엔 K-등산이다”…외국인들 푹 빠진 한국 산, 이유는? [경제콘서트] / KBS  2025.05.13.',
          description:
            "외국인들의 한국 여행 필수코스죠.\n\n한복 입고 경복궁 걷고, 길거리 음식 먹고, K-팝 굿즈에 화장품 쇼핑까지.\n\n 그런데 최근 뜻밖의 한 장면이 추가됐습니다.\n\n바로, '등산'입니다.\n\n 에베레스트, 히말라야도 아닌데, 한국 여행 와서 산을 오르는 외국인이 부쩍 늘었습니다.\n\n 한 글로벌 여행 플랫폼에 따르면, 지난해 외국인 대상 산행 상품 매출이 전년보다 120% 넘게 늘었는데요.\n\n 특히 세계적으로 드문 도심 속 자연공원인 북한산, 또 궁궐을 접하고 있는 인왕산 등이 인기입니다.\n\n새 한류로 떠오른 K-등산. 그 비결은 도심에서 쉽게 산에 오를 수 있다는 겁니다.\n\n 버스나 지하철만 타면 닿는 '도심형 산행'이 외국인들에겐 신선하게 다가온 거죠.\n\n[사라/이란/유튜브 '국립공원TV' : \"이란은 보통 산들이 너무 높아서 일반인 사람들은 자주 안 가요. 그런데 한국에서는 사람들이 산을 엄청 많이 가더라고요.\"] \n\n 도심 어디서든 산이 보이고, 그 산에 올라 도시 전경을 즐길 수 있다는 점도 매력입니다.\n\n 가볍게 걷기 좋은 트레킹 코스는 물론 산 속 사찰 등에서 전통문화도 함께 즐길 수 있으니 일석이조입니다.\n\n정상에선 라면, 하산 후엔 막걸리. \n\n한국인이라면 아는 등산의 묘미가 이젠 외국인들 사이에서도 통합니다.\n\n 단순한 산행을 넘어, 한국식 여가문화를 즐기는 특별한 방식이겠죠.\n\n[\"건배.\"]\n\n 높아지는 관심에 발맞춰 관련 인프라도 진화하고 있습니다.\n\n 서울시는 2022년부터 북한산, 북악산, 관악산 등에서 도심 등산관광센터를 운영 중인데요.\n\n 외국인 관광객들에게 등산화와 복장을 빌려주고, 샤워 시설까지 제공합니다.\n\n '몸만 오면 되는 산행'이 가능해진 겁니다.\n\n[데이비드/미국/KBS 뉴스/2022년 7월  : \"(등산 장비를) 무료로 빌려주는 건 기대하지 않았습니다. 꽤 좋은 아이디어라고 생각합니다.\"] \n\n 센터 방문객 절반이 외국인일 정도로 반응이 뜨겁다고 하는데요.\n\n[이윤상/자연환경해설사/국립공원공단/유튜브 '국립공원TV' : \"요 근래에 북한산에 외국인분들이 굉장히 많이 탐방을 오세요. 북한산에 대해서 국립공원에 대해서 긍정적인 이미지를 가질 수 있다면 굉장히 저로서도 뿌듯하고….\"]\n\n 단순한 산행을 넘어 자연과 문화를 함께 즐기는 K-등산.\n\n 한국을 찾는 외국인들에게 또 다른 매력을 전하고 있습니다.\n\n 영상편집:이인영\r\n\r\n▣ KBS 기사 원문보기 : http://news.kbs.co.kr/news/view.do?ncd=8252399\r\n\r\n▣ 제보 하기\r\n◇ 카카오톡 : 'KBS제보' 검색\r\n◇ 전화 : 02-781-1234\r\n◇ 홈페이지 : https://goo.gl/4bWbkG\r\n◇ 이메일 : kbs1234@kbs.co.kr\r\n\r\nCopyright ⓒ KBS. All rights reserved. 무단 전재, 재배포 및 이용(AI 학습 포함) 금지\n\n#등산 #외국인 #한국여행",
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '186427',
        likeCount: '1675',
        favoriteCount: '0',
        commentCount: '413',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'tU8TAOlwwKC8njJdYAGjIu8Lw3A',
      id: 'y5cnpt8-u-c',
      snippet: {
        publishedAt: '2025-07-18T21:01:05Z',
        channelId: 'UCCzXoezn6e6lHuG71e8YU7A',
        title: '민요가 이렇게 힙하다고?  한국 관광 공사 홍보영상 TOP5',
        description: '',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/y5cnpt8-u-c/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/y5cnpt8-u-c/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/y5cnpt8-u-c/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/y5cnpt8-u-c/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/y5cnpt8-u-c/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '7080kpop',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '민요가 이렇게 힙하다고?  한국 관광 공사 홍보영상 TOP5',
          description: '',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '661486',
        likeCount: '7954',
        favoriteCount: '0',
        commentCount: '83',
      },
    },
    {
      kind: 'youtube#video',
      etag: 'XmCQGF_FLJ_U6UYKT09VqjCSM8k',
      id: 'NAO_XNV2iY0',
      snippet: {
        publishedAt: '2025-03-09T12:36:00Z',
        channelId: 'UCB3KQwwE5PsSlGXr7d1lNwQ',
        title: '외국인들이 일본보다 한국에 여행을 오지 않는 이유',
        description:
          '#일본생활 #문화충격 #해외생활 #한국여행 #외국인반응 \n외국인들이 일본보다 한국에 여행을 오지 않는 이유',
        thumbnails: {
          default: {
            url: 'https://i.ytimg.com/vi/NAO_XNV2iY0/default.jpg',
            width: 120,
            height: 90,
          },
          medium: {
            url: 'https://i.ytimg.com/vi/NAO_XNV2iY0/mqdefault.jpg',
            width: 320,
            height: 180,
          },
          high: {
            url: 'https://i.ytimg.com/vi/NAO_XNV2iY0/hqdefault.jpg',
            width: 480,
            height: 360,
          },
          standard: {
            url: 'https://i.ytimg.com/vi/NAO_XNV2iY0/sddefault.jpg',
            width: 640,
            height: 480,
          },
          maxres: {
            url: 'https://i.ytimg.com/vi/NAO_XNV2iY0/maxresdefault.jpg',
            width: 1280,
            height: 720,
          },
        },
        channelTitle: '썰 푸는 곳',
        categoryId: '22',
        liveBroadcastContent: 'none',
        defaultLanguage: 'ko',
        localized: {
          title: '외국인들이 일본보다 한국에 여행을 오지 않는 이유',
          description:
            '#일본생활 #문화충격 #해외생활 #한국여행 #외국인반응 \n외국인들이 일본보다 한국에 여행을 오지 않는 이유',
        },
        defaultAudioLanguage: 'ko',
      },
      statistics: {
        viewCount: '1313572',
        likeCount: '11137',
        favoriteCount: '0',
        commentCount: '4214',
      },
    },
  ],
  pageInfo: {
    totalResults: 46,
    resultsPerPage: 46,
  },
};

export const SearchChannelResultSample: SearchChannelResult = {
  kind: 'youtube#searchListResponse',
  etag: 'KMs5eT3I9OmY9pPJAvGU5eNj8FE',
  nextPageToken: 'CDIQAA',
  regionCode: 'KR',
  pageInfo: {
    totalResults: 184,
    resultsPerPage: 50,
  },
  items: [
    {
      kind: 'youtube#searchResult',
      etag: 'TxMCidXCJDmMynyli75MxCpQVkg',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCuhTnTHzxVZTbF07uiuCk0w',
      },
      snippet: {
        publishedAt: '2025-08-18T12:39:04Z',
        channelId: 'UCuhTnTHzxVZTbF07uiuCk0w',
        title: '사연한조각',
        description:
          '사연 한 조각은 우리 삶 속에서 누구나 한 번쯤 겪을 법한 고민, 감동적인 순간, 그리고 잔잔한 위로의 이야기를 들려드립니다. 부모님과 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/8ziESpIkBxN7RqbKUUcazpNhY2ED3QfM1-P3m4-pNCRz7fnC90MFjlK0LFJCTovXlwYIC0qZnaA=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/8ziESpIkBxN7RqbKUUcazpNhY2ED3QfM1-P3m4-pNCRz7fnC90MFjlK0LFJCTovXlwYIC0qZnaA=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/8ziESpIkBxN7RqbKUUcazpNhY2ED3QfM1-P3m4-pNCRz7fnC90MFjlK0LFJCTovXlwYIC0qZnaA=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '사연한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-18T12:39:04Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '_T67cTlJG5bfUplJ8cxa1am-ttU',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCPzxLqfLfse-fZoy6nB4z7A',
      },
      snippet: {
        publishedAt: '2024-06-25T08:48:04Z',
        channelId: 'UCPzxLqfLfse-fZoy6nB4z7A',
        title: '사연한조각',
        description:
          '세상 모든 사연한조각 ₍₍ (̨̡⸝⸝ •̀ө•́⸝⸝)̧̢ ₎₎ 당신의 사연을 기다립니다 사연&비즈니스 문의 ⮑ yhmh97@nate.com ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/EG-OWcm1kty9bPJZuW11TETlNEjMZQpNpcWlT_iDdAT262O1LM53QT2GqGsuh5LULQ7DCpa_ng=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/EG-OWcm1kty9bPJZuW11TETlNEjMZQpNpcWlT_iDdAT262O1LM53QT2GqGsuh5LULQ7DCpa_ng=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/EG-OWcm1kty9bPJZuW11TETlNEjMZQpNpcWlT_iDdAT262O1LM53QT2GqGsuh5LULQ7DCpa_ng=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '사연한조각',
        liveBroadcastContent: 'none',
        publishTime: '2024-06-25T08:48:04Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'DWWwNsi1T3r4nxzfklilPHhEL4Q',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCoq5BNCXU5gX4nChsrlXNOw',
      },
      snippet: {
        publishedAt: '2025-08-24T15:28:35Z',
        channelId: 'UCoq5BNCXU5gX4nChsrlXNOw',
        title: '사연 한 조각',
        description:
          '"삶의 궤적에는 누구나 말하지 못한 사연과 소중한 기억이 담겨 있습니다. 본 채널은 그러한 이야기를 차분히 되새기며, 함께 공감하고 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/6cFfPhMJZ-12c8mwLJv6jTj_24BHmId9zmZs4NAsDI06n8HBW93HVIXGBBWCaFfVRvIjj8eg=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/6cFfPhMJZ-12c8mwLJv6jTj_24BHmId9zmZs4NAsDI06n8HBW93HVIXGBBWCaFfVRvIjj8eg=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/6cFfPhMJZ-12c8mwLJv6jTj_24BHmId9zmZs4NAsDI06n8HBW93HVIXGBBWCaFfVRvIjj8eg=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '사연 한 조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-24T15:28:35Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'st4D1EGUY3WcoEv3hkPNQWJf9FI',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCWL5TK4iYQhPfuBs0sP898w',
      },
      snippet: {
        publishedAt: '2023-08-29T10:58:17Z',
        channelId: 'UCWL5TK4iYQhPfuBs0sP898w',
        title: '사연 한 편 인생 한 조각',
        description: '사람 사는 이야기... 실제 사연을 바탕으로 만든 콘텐츠, 계속 보고 싶다면 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/7umORTMmHa-ZAD3QhWOoNgTjCJPoVyuZs4ZU8A9ERovAplT2mCEZ9YzQtGV3bDnaIJ3rpOdwF_8=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/7umORTMmHa-ZAD3QhWOoNgTjCJPoVyuZs4ZU8A9ERovAplT2mCEZ9YzQtGV3bDnaIJ3rpOdwF_8=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/7umORTMmHa-ZAD3QhWOoNgTjCJPoVyuZs4ZU8A9ERovAplT2mCEZ9YzQtGV3bDnaIJ3rpOdwF_8=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '사연 한 편 인생 한 조각',
        liveBroadcastContent: 'none',
        publishTime: '2023-08-29T10:58:17Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'PeUu2bwB-eNc9hynsg_r15btlew',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCeAdB7q2VcXXU2Fxfd9bxjw',
      },
      snippet: {
        publishedAt: '2025-09-04T01:48:15Z',
        channelId: 'UCeAdB7q2VcXXU2Fxfd9bxjw',
        title: '삶의 한 조각',
        description:
          '전 세계 가족들의 진솔한 이야기로 가득한 일상의 한 단면에 오신 것을 환영합니다. giupso 매일 여러분의 소중한 글, 예상치 못한 반전, ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/ZtuRGdyJHUfrIsU9W9UR7We6AepeHVsWstT5mu-T1dArsSBR9bS8Kw-y7XvqmWaqhmslzgE=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/ZtuRGdyJHUfrIsU9W9UR7We6AepeHVsWstT5mu-T1dArsSBR9bS8Kw-y7XvqmWaqhmslzgE=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/ZtuRGdyJHUfrIsU9W9UR7We6AepeHVsWstT5mu-T1dArsSBR9bS8Kw-y7XvqmWaqhmslzgE=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '삶의 한 조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-09-04T01:48:15Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'p2-H3DP-PYmzTsFHAi0ZBiOm2T4',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCzFDthBwdzmmrPh2BVqUr6Q',
      },
      snippet: {
        publishedAt: '2025-05-26T08:57:12Z',
        channelId: 'UCzFDthBwdzmmrPh2BVqUr6Q',
        title: '인생사연 한조각',
        description:
          '인생사연과 시니어라이프북, 이 채널은 노년의 가족 갈등과 삶의 이야기를 따뜻하게 전하는 공간입니다.” 실제 사연을 바탕으로 재구성 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/fkXId541lqaog2PItBLcyQFihOPioDhIVdbDhuEBTmr2XstXcUphNiraMUdb8qB5HNs9zcxeIA=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/fkXId541lqaog2PItBLcyQFihOPioDhIVdbDhuEBTmr2XstXcUphNiraMUdb8qB5HNs9zcxeIA=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/fkXId541lqaog2PItBLcyQFihOPioDhIVdbDhuEBTmr2XstXcUphNiraMUdb8qB5HNs9zcxeIA=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '인생사연 한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-26T08:57:12Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'ZNbq8HPerxIR-es0upu6dnXe91k',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCYal0qOfHGurjQk10qrQI0w',
      },
      snippet: {
        publishedAt: '2025-09-01T04:10:33Z',
        channelId: 'UCYal0qOfHGurjQk10qrQI0w',
        title: '좋은 하루',
        description:
          '여러분, 오늘 어떤 하루를 보내셨나요? 중년, 시니어 여러분들의 마음을 울릴수있는 여러분의 감동적인 인생사연을 읽어드립니다.',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/T3LX5-hTnM7BHvB-9XF4C5KDYjGC_U_zWStIZEcROaPiuQdhM0pgTk7HkGfUQr87V_qHNr7HWg=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/T3LX5-hTnM7BHvB-9XF4C5KDYjGC_U_zWStIZEcROaPiuQdhM0pgTk7HkGfUQr87V_qHNr7HWg=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/T3LX5-hTnM7BHvB-9XF4C5KDYjGC_U_zWStIZEcROaPiuQdhM0pgTk7HkGfUQr87V_qHNr7HWg=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '좋은 하루',
        liveBroadcastContent: 'none',
        publishTime: '2025-09-01T04:10:33Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '2uNMr8tyRC4zd6aN7gjp2pD5Pkg',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCwUZE4riHaIoQIYl4kXRcfg',
      },
      snippet: {
        publishedAt: '2024-09-27T07:32:23Z',
        channelId: 'UCwUZE4riHaIoQIYl4kXRcfg',
        title: '썰한조각',
        description:
          '짧지만 강렬한 이야기 한조각, 당신은 어떤 조각을 선택하시겠습니다? 모든 영상의 내용은 실제 사연을 바탕으로 개인정보 보호를 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/BDBUQ5IW-QNxAq8s2M7LsKReBSeKRpMCGGNzwPCukTPBKkQ8IG4cpFfe_9KSnd1TErB24nTL0g=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/BDBUQ5IW-QNxAq8s2M7LsKReBSeKRpMCGGNzwPCukTPBKkQ8IG4cpFfe_9KSnd1TErB24nTL0g=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/BDBUQ5IW-QNxAq8s2M7LsKReBSeKRpMCGGNzwPCukTPBKkQ8IG4cpFfe_9KSnd1TErB24nTL0g=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '썰한조각',
        liveBroadcastContent: 'none',
        publishTime: '2024-09-27T07:32:23Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'rLjYdvYCLeuoernofVCYulGyqvQ',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCzWYqwEdRdEq9wc-s5feqJQ',
      },
      snippet: {
        publishedAt: '2025-05-16T19:24:29Z',
        channelId: 'UCzWYqwEdRdEq9wc-s5feqJQ',
        title: '인생한조각·오디오북',
        description:
          '누구에게나, 말하지 못한 인생의 한 조각이 있습니다.” 인생한조각은 시청자 여러분의 실제 사연을 바탕으로 감정과 여운이 머무는 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/loNA1W1Ze7Gn_f_PTmm6rTM3SDGxxHfQS918ALHPd0PmCn-PP8jxzLLNCaHJ0nQUbN_qQfb9jg=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/loNA1W1Ze7Gn_f_PTmm6rTM3SDGxxHfQS918ALHPd0PmCn-PP8jxzLLNCaHJ0nQUbN_qQfb9jg=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/loNA1W1Ze7Gn_f_PTmm6rTM3SDGxxHfQS918ALHPd0PmCn-PP8jxzLLNCaHJ0nQUbN_qQfb9jg=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '인생한조각·오디오북',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-16T19:24:29Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'cNA1OLPZTUkY89ceQnHRS8xMJdE',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCSOCnJkUuv8jidSatq4mCFQ',
      },
      snippet: {
        publishedAt: '2025-05-28T03:07:29Z',
        channelId: 'UCSOCnJkUuv8jidSatq4mCFQ',
        title: ' 인생한조각',
        description:
          '매주 [요일] 업로드 : https://www.youtube.com/channel/UCSOCnJkUuv8jidSatq4mCFQ?sub_confirmation=1 누구에게나 인생의 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/FD-Nw4_dcdWRYNaqnVDSjJlajazPZc7-PX8Z1u8l86z4J0Ji9SrZ4ZJsW9fzsUCj2Nk8qKHfz4w=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/FD-Nw4_dcdWRYNaqnVDSjJlajazPZc7-PX8Z1u8l86z4J0Ji9SrZ4ZJsW9fzsUCj2Nk8qKHfz4w=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/FD-Nw4_dcdWRYNaqnVDSjJlajazPZc7-PX8Z1u8l86z4J0Ji9SrZ4ZJsW9fzsUCj2Nk8qKHfz4w=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: ' 인생한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-28T03:07:29Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'sp4MFwNd8tOBMZ-SKkKcC513DoI',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCupIrJK4uYmRjOUNq9_zHLw',
      },
      snippet: {
        publishedAt: '2025-09-01T14:00:27Z',
        channelId: 'UCupIrJK4uYmRjOUNq9_zHLw',
        title: '오디오 사연집',
        description: '',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/W--BfALsqsjuEjyyE0MXDdm3kZJ4ZWFgX8-PER_ttWrAYObX5r4DJDaezBQSsolSrnOfxHN4kQ=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/W--BfALsqsjuEjyyE0MXDdm3kZJ4ZWFgX8-PER_ttWrAYObX5r4DJDaezBQSsolSrnOfxHN4kQ=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/W--BfALsqsjuEjyyE0MXDdm3kZJ4ZWFgX8-PER_ttWrAYObX5r4DJDaezBQSsolSrnOfxHN4kQ=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '오디오 사연집',
        liveBroadcastContent: 'none',
        publishTime: '2025-09-01T14:00:27Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'DSJ01_Gkwy0vwcj08w8VC7JrEJ4',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCuCQc92A43hDiD4Z9u5QJRw',
      },
      snippet: {
        publishedAt: '2025-07-11T04:44:50Z',
        channelId: 'UCuCQc92A43hDiD4Z9u5QJRw',
        title: '삶의한조각TV',
        description:
          '가족이지만 때로는 세상 누구보다 낯선 사람들. 그 안에서 묵묵히 견뎌온 당신의 이야기 우리는 그 눈물의 무게를 압니다.',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/1T0v8diniqs4D9okvsA9Qsq3JmX8j_7uApkifZE7Dz97JPD_g4AWe7LIw6kdNzXu6grWAP4y_g=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/1T0v8diniqs4D9okvsA9Qsq3JmX8j_7uApkifZE7Dz97JPD_g4AWe7LIw6kdNzXu6grWAP4y_g=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/1T0v8diniqs4D9okvsA9Qsq3JmX8j_7uApkifZE7Dz97JPD_g4AWe7LIw6kdNzXu6grWAP4y_g=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '삶의한조각TV',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-11T04:44:50Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'faN7ZV2X6XGknVVsRhGEMRIYx_g',
      id: {
        kind: 'youtube#channel',
        channelId: 'UC_JSVAWEnQtEd2Xg47MM9Qg',
      },
      snippet: {
        publishedAt: '2025-06-26T07:24:28Z',
        channelId: 'UC_JSVAWEnQtEd2Xg47MM9Qg',
        title: '썰한조각',
        description:
          '일상 속 소소한 이야기들을 재미있게 각색한 채널입니다. 연출된 영상에 더빙을 입힌 영상이니 가벼운 마음으로 즐겁게 시청해주세요 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/pQhZea_XGzgE5MzNnl_i8ByRleimDNclSMA_QtpSiovZQByoYp_SGR8J8DOebr-1tH78Uue8=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/pQhZea_XGzgE5MzNnl_i8ByRleimDNclSMA_QtpSiovZQByoYp_SGR8J8DOebr-1tH78Uue8=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/pQhZea_XGzgE5MzNnl_i8ByRleimDNclSMA_QtpSiovZQByoYp_SGR8J8DOebr-1tH78Uue8=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '썰한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-06-26T07:24:28Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '-KTSWOML8V06JUU846OLICX2URM',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCdaoBp8RDbz1RywsDXDya9g',
      },
      snippet: {
        publishedAt: '2025-02-11T05:08:10Z',
        channelId: 'UCdaoBp8RDbz1RywsDXDya9g',
        title: '감동한조각',
        description:
          '한국과 세계를 잇는 다양한 이야기와 감동적인 순간들을 전해드리는 감동한조각입니다. 해외에서 바라본 한국의 아름다운 이야기 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/PiN-_5u6XXsfHGXrzNVbr9OIHGF7FDsHkEDKOppBTlZyEvG6ded4DQuaKLcJeiAZKdYKTiUR4g=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/PiN-_5u6XXsfHGXrzNVbr9OIHGF7FDsHkEDKOppBTlZyEvG6ded4DQuaKLcJeiAZKdYKTiUR4g=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/PiN-_5u6XXsfHGXrzNVbr9OIHGF7FDsHkEDKOppBTlZyEvG6ded4DQuaKLcJeiAZKdYKTiUR4g=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '감동한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-02-11T05:08:10Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'hi4V_1nsfw_FZdvrJ9RmUExW16Q',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCTkWPrbm8RqkPo_esQzBbdQ',
      },
      snippet: {
        publishedAt: '2025-07-29T06:46:02Z',
        channelId: 'UCTkWPrbm8RqkPo_esQzBbdQ',
        title: '진심 한 조각',
        description: '안녕하세요 감동적인 사연을 소개하는 진심 한 조각 채널 입니다.',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/gxhdtEi3cs0pYcVW8nN-7yMnYHy1G3s46cIOvQ30kZe6v1v6914Dgh6PEQ96IClCtRIsUmu7pw=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/gxhdtEi3cs0pYcVW8nN-7yMnYHy1G3s46cIOvQ30kZe6v1v6914Dgh6PEQ96IClCtRIsUmu7pw=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/gxhdtEi3cs0pYcVW8nN-7yMnYHy1G3s46cIOvQ30kZe6v1v6914Dgh6PEQ96IClCtRIsUmu7pw=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '진심 한 조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-29T06:46:02Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'mE6nKMh9_gMyvfhCoJ31JizoJ7I',
      id: {
        kind: 'youtube#channel',
        channelId: 'UC6zKxEvUtSRz_np7r2fLCmg',
      },
      snippet: {
        publishedAt: '2025-07-26T13:51:00Z',
        channelId: 'UC6zKxEvUtSRz_np7r2fLCmg',
        title: '감동한조각',
        description:
          '안녕하세요 감동 한조각 입니다! 해외감동사연! 외국인의 시선으로 본 놀랍고 감동적인 한국 이야기 당신이 몰랐던 한국의 위대함, ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/ZakTWGGNAKiItHLSQobgT2FBM5Lm5eCNvbo9D0Bldx6-eeqc7i8Wop8V-G28S9L3nacRtAjM=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/ZakTWGGNAKiItHLSQobgT2FBM5Lm5eCNvbo9D0Bldx6-eeqc7i8Wop8V-G28S9L3nacRtAjM=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/ZakTWGGNAKiItHLSQobgT2FBM5Lm5eCNvbo9D0Bldx6-eeqc7i8Wop8V-G28S9L3nacRtAjM=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '감동한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-26T13:51:00Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'TAcm9DigB9RbDzfTPVU0KJROtmM',
      id: {
        kind: 'youtube#channel',
        channelId: 'UC4gLOP4q9KbGrjoBcxSsklA',
      },
      snippet: {
        publishedAt: '2025-03-04T18:42:17Z',
        channelId: 'UC4gLOP4q9KbGrjoBcxSsklA',
        title: '사연 열두 조각',
        description:
          '세상 모든 사람에게는 말하지 못한 이야기 한 조각쯤은 있습니다. 《사연 열두 조각》은 그 조각들을 모아 전하는 감동 사연 채널 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/ib8r28v3UOeLwB0wMfYKUVMi6xA8JYjfcKqf4zRGfR248W2kujNM-tVaxWC_cR2J0rgpTEO00g=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/ib8r28v3UOeLwB0wMfYKUVMi6xA8JYjfcKqf4zRGfR248W2kujNM-tVaxWC_cR2J0rgpTEO00g=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/ib8r28v3UOeLwB0wMfYKUVMi6xA8JYjfcKqf4zRGfR248W2kujNM-tVaxWC_cR2J0rgpTEO00g=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '사연 열두 조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-03-04T18:42:17Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'C3j1Wpd0kgOSRLZRLJvqo_hLl4I',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCXLQssOeFi-e1sWol0bmWAQ',
      },
      snippet: {
        publishedAt: '2025-02-07T07:53:09Z',
        channelId: 'UCXLQssOeFi-e1sWol0bmWAQ',
        title: '감동 한 조각',
        description:
          '해외감동사연 #감동사연 #해외반응 한국을 경험한 전세계 사람들의 흥미롭고 다채로운 이야기를 전달해드려요. 시청자의 마음을 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/hbT6bnoANobb3o-PbgyYKsefbnEv-VvL3xQa8xgGHaL-zkx6ov1x_ONNFcUhhEs9IGZnbdQm=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/hbT6bnoANobb3o-PbgyYKsefbnEv-VvL3xQa8xgGHaL-zkx6ov1x_ONNFcUhhEs9IGZnbdQm=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/hbT6bnoANobb3o-PbgyYKsefbnEv-VvL3xQa8xgGHaL-zkx6ov1x_ONNFcUhhEs9IGZnbdQm=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '감동 한 조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-02-07T07:53:09Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'RyRQpTmZ6E4dGpyeVA5oIgJE3zM',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCtJoKr9wa85XZNnuOabn2Xw',
      },
      snippet: {
        publishedAt: '2025-03-29T15:31:14Z',
        channelId: 'UCtJoKr9wa85XZNnuOabn2Xw',
        title: '마음한조각',
        description: '',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/obyde3LAIWp1baVuY2P1MvL0CWTHSZyTE5A-82YjG4oiuLCtis9DKotekLt36n4cUllxJGwUCw=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/obyde3LAIWp1baVuY2P1MvL0CWTHSZyTE5A-82YjG4oiuLCtis9DKotekLt36n4cUllxJGwUCw=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/obyde3LAIWp1baVuY2P1MvL0CWTHSZyTE5A-82YjG4oiuLCtis9DKotekLt36n4cUllxJGwUCw=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '마음한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-03-29T15:31:14Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'mOK-T5Lphq7ePxeE8mYJ66juwCM',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCln6LFElpRH6Kyh0miuEvMQ',
      },
      snippet: {
        publishedAt: '2025-07-10T09:12:06Z',
        channelId: 'UCln6LFElpRH6Kyh0miuEvMQ',
        title: '감동한조각',
        description:
          'K-STORY 맛집, 감동한조각 안녕하세요! 감동한조각은 한국을 사랑하는 외국인들의 찐 감동 실화를 각색하여 소개합니다. 시청자 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/tbztUtJmdBaxvqH8G-LqtxpM2BK1-KV1hC6EFCbyFNV4n5u10adfAdZfhZiCZehcl8RHqgna=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/tbztUtJmdBaxvqH8G-LqtxpM2BK1-KV1hC6EFCbyFNV4n5u10adfAdZfhZiCZehcl8RHqgna=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/tbztUtJmdBaxvqH8G-LqtxpM2BK1-KV1hC6EFCbyFNV4n5u10adfAdZfhZiCZehcl8RHqgna=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '감동한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-10T09:12:06Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '6l72s73ZKBOB3uBDAu8jaBssqHs',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCgYVaF86_PqRxdE65mEO-9Q',
      },
      snippet: {
        publishedAt: '2025-07-19T05:19:02Z',
        channelId: 'UCgYVaF86_PqRxdE65mEO-9Q',
        title: '사연목소리',
        description:
          '사연 목소리는 삶의 조각들을 모아 따뜻한 이야기로 엮어가는 공간입니다. 평범해 보이던 순간 속에 숨은 뜻밖의 감동, 지나온 시간 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/xNCe4c1CNgd9HoBFSZDvdx2SG3WiBgfAmT_qJ3ukHXQ4s_YUO5vfviumc9mjOb5QpFRQ6ZO4=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/xNCe4c1CNgd9HoBFSZDvdx2SG3WiBgfAmT_qJ3ukHXQ4s_YUO5vfviumc9mjOb5QpFRQ6ZO4=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/xNCe4c1CNgd9HoBFSZDvdx2SG3WiBgfAmT_qJ3ukHXQ4s_YUO5vfviumc9mjOb5QpFRQ6ZO4=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '사연목소리',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-19T05:19:02Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '1mrXGdiJi8jlSCB1YKzrb0reEJk',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCp0DY9Zb2npBEc6MBetn3JQ',
      },
      snippet: {
        publishedAt: '2023-07-19T04:36:46Z',
        channelId: 'UCp0DY9Zb2npBEc6MBetn3JQ',
        title: '한조각의희망',
        description:
          "수,금,일 10시부터 라이브 방송을 하고 있습니다 토론, 고민, 상담, 철학 '한조각의희망' 채널에 오신것을 환영합니다.",
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/E96j-VbQcDhIYvz8YE79f4fuKLVgNgh1dM3iasecYDemGvvZHquwJZeMi5Miv0-CzYRHygF8=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/E96j-VbQcDhIYvz8YE79f4fuKLVgNgh1dM3iasecYDemGvvZHquwJZeMi5Miv0-CzYRHygF8=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/E96j-VbQcDhIYvz8YE79f4fuKLVgNgh1dM3iasecYDemGvvZHquwJZeMi5Miv0-CzYRHygF8=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '한조각의희망',
        liveBroadcastContent: 'none',
        publishTime: '2023-07-19T04:36:46Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'ml6DbbPbG82GhsWPJFC3_NvYEzA',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCTzZ-IaOjra9DpZ9GwKbXtA',
      },
      snippet: {
        publishedAt: '2017-02-10T09:58:22Z',
        channelId: 'UCTzZ-IaOjra9DpZ9GwKbXtA',
        title: '공감한조각',
        description:
          '힘들고 지친 당신을 위한 따뜻한 공간, 공감한조각입니다. 일상 속에서 만나는 작고 소중한 위로의 순간들, 공감 가득한 사연과 치유의 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/OBV25TR1DduVHN8tideggb_xmzqJRNtIY-PoDBVk3-jzHKr8_ZCPwQcCC5OhnR2m0Nl2o7Kvcg=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/OBV25TR1DduVHN8tideggb_xmzqJRNtIY-PoDBVk3-jzHKr8_ZCPwQcCC5OhnR2m0Nl2o7Kvcg=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/OBV25TR1DduVHN8tideggb_xmzqJRNtIY-PoDBVk3-jzHKr8_ZCPwQcCC5OhnR2m0Nl2o7Kvcg=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '공감한조각',
        liveBroadcastContent: 'none',
        publishTime: '2017-02-10T09:58:22Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'L6A-vEZ3b1u0_Pbc7TuCCU5ejzs',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCbNM782T25GHsFyGNPy59lw',
      },
      snippet: {
        publishedAt: '2025-05-18T14:09:30Z',
        channelId: 'UCbNM782T25GHsFyGNPy59lw',
        title: '느낌한조각',
        description:
          '느낌한조각은 시니어분들을 위한 따뜻한 이야기 공간입니다. 삶의 고민, 인생의 후회, 노후의 외로움까지, 다양한 감정과 생각들을 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/qIP_XiSHGKIrpd9vcC22hnvbDDK5YUu9v2EmfBslouOhm-7G_Bn8gJ-nGRzIprTO1rjHNJiX7A=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/qIP_XiSHGKIrpd9vcC22hnvbDDK5YUu9v2EmfBslouOhm-7G_Bn8gJ-nGRzIprTO1rjHNJiX7A=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/qIP_XiSHGKIrpd9vcC22hnvbDDK5YUu9v2EmfBslouOhm-7G_Bn8gJ-nGRzIprTO1rjHNJiX7A=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '느낌한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-18T14:09:30Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'ww_dfOlgad5qCnWFBdgIDEvUiKc',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCwc2L-sii4BUfz-cuC3j_Tg',
      },
      snippet: {
        publishedAt: '2025-08-30T20:59:09Z',
        channelId: 'UCwc2L-sii4BUfz-cuC3j_Tg',
        title: '마음녹음실 드라마사연관',
        description: '',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/v_NM2uk9o3SxYX88CRq7HM59obZ3YBKhBy3lKR9quY3SZW0ZPyjQFvIdHiESiahNi6KMWpzOqWY=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/v_NM2uk9o3SxYX88CRq7HM59obZ3YBKhBy3lKR9quY3SZW0ZPyjQFvIdHiESiahNi6KMWpzOqWY=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/v_NM2uk9o3SxYX88CRq7HM59obZ3YBKhBy3lKR9quY3SZW0ZPyjQFvIdHiESiahNi6KMWpzOqWY=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '마음녹음실 드라마사연관',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-30T20:59:09Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'C49F5jAReqGGnHTdZPJKpCo_rV0',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCVWI4VgkIsH1R897lAjUPvA',
      },
      snippet: {
        publishedAt: '2025-05-31T03:28:03Z',
        channelId: 'UCVWI4VgkIsH1R897lAjUPvA',
        title: '찐텐사연',
        description:
          '썰한조각에 오신 것을 환영합니다! 저희 채널은 흥미로운 이야기와 다채로운 삶의 조각들을 발견할 수 있는 곳입니다. 각 영상은 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/bd6FIu-6R7H55IgrSvVUTBdt1RryHqhQX7MDPyztu7B_kF4bPQcr-BAfhddOEWdPEG2R2xXw0Q=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/bd6FIu-6R7H55IgrSvVUTBdt1RryHqhQX7MDPyztu7B_kF4bPQcr-BAfhddOEWdPEG2R2xXw0Q=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/bd6FIu-6R7H55IgrSvVUTBdt1RryHqhQX7MDPyztu7B_kF4bPQcr-BAfhddOEWdPEG2R2xXw0Q=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '찐텐사연',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-31T03:28:03Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'EpCdNvLUdbrbtfCY0THp99J-Dgs',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCYXQBlRW0PwTmSGAYwUwnsw',
      },
      snippet: {
        publishedAt: '2024-08-17T05:47:01Z',
        channelId: 'UCYXQBlRW0PwTmSGAYwUwnsw',
        title: '감동사연',
        description:
          '"감동사연"은 평범한 일상부터 세상 곳곳의 가슴 따뜻한 이야기까지, 우리 삶의 모든 순간을 새롭게 조명하는 이야기 채널입니다.',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/MUv1lKwT8bScArXKfC6MfsXklIUv_phpkhVWPk_Tp9RBlV_pAs8UxNwiTlVf5vEpqgg6I6h0QQ=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/MUv1lKwT8bScArXKfC6MfsXklIUv_phpkhVWPk_Tp9RBlV_pAs8UxNwiTlVf5vEpqgg6I6h0QQ=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/MUv1lKwT8bScArXKfC6MfsXklIUv_phpkhVWPk_Tp9RBlV_pAs8UxNwiTlVf5vEpqgg6I6h0QQ=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '감동사연',
        liveBroadcastContent: 'none',
        publishTime: '2024-08-17T05:47:01Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '7KBqlYOvh6CyCYec0dXKYauAyN0',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCjiGQLNKKSeYV4P2swoYIYQ',
      },
      snippet: {
        publishedAt: '2025-05-06T14:54:48Z',
        channelId: 'UCjiGQLNKKSeYV4P2swoYIYQ',
        title: '사연담은소리보따리',
        description:
          "사연라디오 #오디오북 #실화사연 #감동사연 #인생사연 ✨'사연담은소리보따리'에서는 누군가의 평범한 일상속에서 찾아낸 인생의 ...",
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/VK8L7_d2AsdAmxNSXHX0pQY6pFCJ66487vicnXfzyj3nRuoVOrsLHBrxWpfrsIXsHkdOQ7qbRQ=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/VK8L7_d2AsdAmxNSXHX0pQY6pFCJ66487vicnXfzyj3nRuoVOrsLHBrxWpfrsIXsHkdOQ7qbRQ=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/VK8L7_d2AsdAmxNSXHX0pQY6pFCJ66487vicnXfzyj3nRuoVOrsLHBrxWpfrsIXsHkdOQ7qbRQ=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '사연담은소리보따리',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-06T14:54:48Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '5A9ayx7wY8N7A1Ccfegxp9STuhY',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCy6T1bMFzbgEDujGGpi1vVQ',
      },
      snippet: {
        publishedAt: '2025-08-13T11:07:55Z',
        channelId: 'UCy6T1bMFzbgEDujGGpi1vVQ',
        title: '마음 한 조각',
        description:
          '마음 한 조각 채널은 사람의 마음을 움직이는 모든 이야기를 담습니다. 때로는 눈물이 뚝 떨어질 만큼 따뜻한 선행의 이야기, 때로는 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/-Mh0s0wAQKhvR_ip1fBnxj_vuXbqhFTUjC_gPQaSoFK2tox1aavnzgY2iTbvIcZ8IdwF3qWMuA=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/-Mh0s0wAQKhvR_ip1fBnxj_vuXbqhFTUjC_gPQaSoFK2tox1aavnzgY2iTbvIcZ8IdwF3qWMuA=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/-Mh0s0wAQKhvR_ip1fBnxj_vuXbqhFTUjC_gPQaSoFK2tox1aavnzgY2iTbvIcZ8IdwF3qWMuA=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '마음 한 조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-13T11:07:55Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'nRRrdbaJrhzo-LDK5GYVZKxZRdA',
      id: {
        kind: 'youtube#channel',
        channelId: 'UC9LjB4U3ieoXGu5b4FXcu5A',
      },
      snippet: {
        publishedAt: '2019-02-21T05:49:58Z',
        channelId: 'UC9LjB4U3ieoXGu5b4FXcu5A',
        title: '하루 한 조각',
        description: '',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/E39IlS5FbrpbLKRas-ltl8r8aYnSdnygNFN3Le8yUbmaYBvRv0tIr6mIIeMZr_AnU2zsyEfN=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/E39IlS5FbrpbLKRas-ltl8r8aYnSdnygNFN3Le8yUbmaYBvRv0tIr6mIIeMZr_AnU2zsyEfN=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/E39IlS5FbrpbLKRas-ltl8r8aYnSdnygNFN3Le8yUbmaYBvRv0tIr6mIIeMZr_AnU2zsyEfN=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '하루 한 조각',
        liveBroadcastContent: 'none',
        publishTime: '2019-02-21T05:49:58Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'qu8lGZUgdKA9YekOZKVHh_Ja2sA',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCxgd9P4O_etH2EoD2_dn1kA',
      },
      snippet: {
        publishedAt: '2025-05-24T21:17:11Z',
        channelId: 'UCxgd9P4O_etH2EoD2_dn1kA',
        title: '빛나는 별 한조각',
        description:
          '인생의 깊이를 아는 당신에게, 오늘도 빛나는 한조각의 위로를 전합니다.” 빛나는 별 한조각은 50대 이상의 삶을 위한 이야기 채널 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/TXOcMeavftuREzKFVB265WqqoWfps6T0bHlYWyfAohbnLKWMitfMg1c7ijr5M_twR4oi0u5ahA=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/TXOcMeavftuREzKFVB265WqqoWfps6T0bHlYWyfAohbnLKWMitfMg1c7ijr5M_twR4oi0u5ahA=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/TXOcMeavftuREzKFVB265WqqoWfps6T0bHlYWyfAohbnLKWMitfMg1c7ijr5M_twR4oi0u5ahA=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '빛나는 별 한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-24T21:17:11Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'fHXmFJMKapjL1Oz42pX8oZJoQ2M',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCIAxnfJBcroLN6cucFNDnig',
      },
      snippet: {
        publishedAt: '2025-08-27T16:45:18Z',
        channelId: 'UCIAxnfJBcroLN6cucFNDnig',
        title: '숨겨진 이야기',
        description:
          '이 채널은 우리 삶의 한 조각, 한 조각을 모아 이야기를 들려드립니다. 때로는 깊은 슬픔에서, 때로는 반짝이는 희망에서 피어난 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/6ZHwQa9bx8xYwFb8-zb8oXKIibzHZX9Pf79y4mCJwUOagDU5zyUP4tUwySYEJNQFD_zaudE_=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/6ZHwQa9bx8xYwFb8-zb8oXKIibzHZX9Pf79y4mCJwUOagDU5zyUP4tUwySYEJNQFD_zaudE_=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/6ZHwQa9bx8xYwFb8-zb8oXKIibzHZX9Pf79y4mCJwUOagDU5zyUP4tUwySYEJNQFD_zaudE_=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '숨겨진 이야기',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-27T16:45:18Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'SQRZr_GQWyssAmnUwEZl_bPHRrA',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCWuL3n-vCQcyaeCEVtBONPw',
      },
      snippet: {
        publishedAt: '2025-05-15T04:28:53Z',
        channelId: 'UCWuL3n-vCQcyaeCEVtBONPw',
        title: '한 조각 인생',
        description: '구독하고 알림 설정.',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/2ZIB7K9Ih__gosIbLAQvf_g4Kf4Inb_1rLPgj8XnhXuldT9E5KvqJxHt4RMxfTWHPbUO_dbX=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/2ZIB7K9Ih__gosIbLAQvf_g4Kf4Inb_1rLPgj8XnhXuldT9E5KvqJxHt4RMxfTWHPbUO_dbX=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/2ZIB7K9Ih__gosIbLAQvf_g4Kf4Inb_1rLPgj8XnhXuldT9E5KvqJxHt4RMxfTWHPbUO_dbX=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '한 조각 인생',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-15T04:28:53Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'QQmIpK8b1mqUzaZHBqrDt1DJ-Pg',
      id: {
        kind: 'youtube#channel',
        channelId: 'UC4z_hp2mrpu5eRi2ocOWiKQ',
      },
      snippet: {
        publishedAt: '2025-09-01T11:59:57Z',
        channelId: 'UC4z_hp2mrpu5eRi2ocOWiKQ',
        title: '뭉게구름 이야기',
        description:
          '평범한 일상 속, 문득 떠오르는 이야기 한 조각. 이곳은 당신의 삶을 담아내는 사연 드라마 채널입니다. 가족의 사랑과 갈등, 이웃과의 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/lUhEJYN9DuoYZq5EjPxPqkpU2raX_PQstq3YtSEqKsfS9qnN1RVk8emQHD-j8lrEuFN4paGSEw=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/lUhEJYN9DuoYZq5EjPxPqkpU2raX_PQstq3YtSEqKsfS9qnN1RVk8emQHD-j8lrEuFN4paGSEw=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/lUhEJYN9DuoYZq5EjPxPqkpU2raX_PQstq3YtSEqKsfS9qnN1RVk8emQHD-j8lrEuFN4paGSEw=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '뭉게구름 이야기',
        liveBroadcastContent: 'none',
        publishTime: '2025-09-01T11:59:57Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'GCp1fcBsR-GON9m0M_Gs5S2O4os',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCmuYYOr46MPtpRzztdHm1cQ',
      },
      snippet: {
        publishedAt: '2025-08-08T05:33:58Z',
        channelId: 'UCmuYYOr46MPtpRzztdHm1cQ',
        title: '인생 한 조각 68',
        description: '',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/i5ErYUiK_CAR2buH3YXV8DsBrS5Uqz6xGe9d3Ia9oWUtMsX_yMMV6glTutcB37PB6NsSs8s_Fg=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/i5ErYUiK_CAR2buH3YXV8DsBrS5Uqz6xGe9d3Ia9oWUtMsX_yMMV6glTutcB37PB6NsSs8s_Fg=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/i5ErYUiK_CAR2buH3YXV8DsBrS5Uqz6xGe9d3Ia9oWUtMsX_yMMV6glTutcB37PB6NsSs8s_Fg=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '인생 한 조각 68',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-08T05:33:58Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'kktx4rWNlbsXSTK8ccO37-noIpg',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCl57MYi4lbpCDqtpm4UBekQ',
      },
      snippet: {
        publishedAt: '2025-07-02T04:57:30Z',
        channelId: 'UCl57MYi4lbpCDqtpm4UBekQ',
        title: '기억한편',
        description:
          "'기억한편'**은 60대 이상의 마음에 닿는 이야기 한 조각을 전합니다. 누구에게나 말 못 할 사연이 있고, 시간 속에 묻힌 감정이 있죠.",
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/h9hVPk4BKL_qhqxL4WMtD393q3XbccMqhGQH-2byJmxJ2N2h1nTgdv0ukzkoibQcZYsPPS4bJw=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/h9hVPk4BKL_qhqxL4WMtD393q3XbccMqhGQH-2byJmxJ2N2h1nTgdv0ukzkoibQcZYsPPS4bJw=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/h9hVPk4BKL_qhqxL4WMtD393q3XbccMqhGQH-2byJmxJ2N2h1nTgdv0ukzkoibQcZYsPPS4bJw=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '기억한편',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-02T04:57:30Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'qH9Fv5I7z3qkFboW6D2Lrw6Jqjo',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCvq9b3xrkh_pczmQvLOzPKw',
      },
      snippet: {
        publishedAt: '2025-08-26T08:31:26Z',
        channelId: 'UCvq9b3xrkh_pczmQvLOzPKw',
        title: '인생담 극장',
        description:
          "'인생담 극장'은 삶의 얽힌 사연, 잊지 못할 순간을 나누는 공간입니다. 누구나 가슴 깊이 간직한 특별한 이야기, 그리고 지나온 날의 ...",
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/g3uihbexF6MFLE2Erbo3wLA2Pxm1lWPpVVFFRNFLwL0WXQ0uOwY-kidV5hJqiUICkTXD3rvWhSo=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/g3uihbexF6MFLE2Erbo3wLA2Pxm1lWPpVVFFRNFLwL0WXQ0uOwY-kidV5hJqiUICkTXD3rvWhSo=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/g3uihbexF6MFLE2Erbo3wLA2Pxm1lWPpVVFFRNFLwL0WXQ0uOwY-kidV5hJqiUICkTXD3rvWhSo=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '인생담 극장',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-26T08:31:26Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'beXeBCNwMxu4Zd1d-5ssHwwV5jg',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCupUBh8gFajXWprQwYDKE3A',
      },
      snippet: {
        publishedAt: '2025-08-26T06:47:16Z',
        channelId: 'UCupUBh8gFajXWprQwYDKE3A',
        title: '한편의삶',
        description:
          '삶은 소설보다 더 극적이지 않을까요? 누군가의 하루, 누군가의 인생 한 조각이 모여 세상에서 가장 특별한 이야기가 됩니다. "한편의 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/KMr1TPxaPUzV949ibIFvceSbYIXYYS0w8YvWIGaYnipK4sWbkEb5Zlerk2U_Pm4mMajp465u=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/KMr1TPxaPUzV949ibIFvceSbYIXYYS0w8YvWIGaYnipK4sWbkEb5Zlerk2U_Pm4mMajp465u=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/KMr1TPxaPUzV949ibIFvceSbYIXYYS0w8YvWIGaYnipK4sWbkEb5Zlerk2U_Pm4mMajp465u=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '한편의삶',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-26T06:47:16Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'P5FzliYsqbBVxd7a2kEMp9JZFb4',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCe6w46AV-iSGWY2LZfUl0ww',
      },
      snippet: {
        publishedAt: '2024-08-22T13:38:20Z',
        channelId: 'UCe6w46AV-iSGWY2LZfUl0ww',
        title: '응원 한 조각',
        description: '오늘도 하루 힘낸 나, 오늘 하루도 힘내야하는 나에게 전하는 응원 한조각.',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/zrdOKzToMCWPsbqLInm_QcxNAAr9RXxO_okLhVyVPcby029c2PFrD4_5ob7LJaYBfZQcGZzXtA=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/zrdOKzToMCWPsbqLInm_QcxNAAr9RXxO_okLhVyVPcby029c2PFrD4_5ob7LJaYBfZQcGZzXtA=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/zrdOKzToMCWPsbqLInm_QcxNAAr9RXxO_okLhVyVPcby029c2PFrD4_5ob7LJaYBfZQcGZzXtA=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '응원 한 조각',
        liveBroadcastContent: 'none',
        publishTime: '2024-08-22T13:38:20Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'Ic1pKS3_3re4cmraKvAjIOe0RXw',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCiDWgOIZPJYIlEoQvmApqJQ',
      },
      snippet: {
        publishedAt: '2025-05-08T08:53:43Z',
        channelId: 'UCiDWgOIZPJYIlEoQvmApqJQ',
        title: '감싸조각',
        description:
          '감동 한 조각과 싸이다 한 모금을 드립니다. 사연 제보 gamssassul@gmail.com https://www.instagram.com/gamssassul/',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/3mWqRi4s4n-ScmkjoFOevqy5HWpgOScLeiCwKxhZ9iTtyl5rtovieJVcxDUq7vQqwJldzZCS_g=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/3mWqRi4s4n-ScmkjoFOevqy5HWpgOScLeiCwKxhZ9iTtyl5rtovieJVcxDUq7vQqwJldzZCS_g=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/3mWqRi4s4n-ScmkjoFOevqy5HWpgOScLeiCwKxhZ9iTtyl5rtovieJVcxDUq7vQqwJldzZCS_g=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '감싸조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-08T08:53:43Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'uTdrGaZEerGasrQWMNYYNBMzEWA',
      id: {
        kind: 'youtube#channel',
        channelId: 'UC55cSdusz_1rvKWS0ymRxZw',
      },
      snippet: {
        publishedAt: '2025-06-21T15:59:25Z',
        channelId: 'UC55cSdusz_1rvKWS0ymRxZw',
        title: '황혼의창가에서',
        description:
          '이 세상의 모든 이야기를《황혼의 창가에서》 함께 나누고 싶습니다. 우리 모두는 저마다의 인생 여정을 걷고 있죠. 기쁨과 슬픔, 만남 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/RKjKzINgTnyVrnLPfwG6y_oa9bmLcHY7iWiy1hOxcP_LCEjd1dTS8II58oICMUgLpQadQzLeWw=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/RKjKzINgTnyVrnLPfwG6y_oa9bmLcHY7iWiy1hOxcP_LCEjd1dTS8II58oICMUgLpQadQzLeWw=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/RKjKzINgTnyVrnLPfwG6y_oa9bmLcHY7iWiy1hOxcP_LCEjd1dTS8II58oICMUgLpQadQzLeWw=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '황혼의창가에서',
        liveBroadcastContent: 'none',
        publishTime: '2025-06-21T15:59:25Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'XlFWNReLJG_Nh_pEs86ROnyqmUM',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCEz5ZtZ8Rj32SaXNucyTiGQ',
      },
      snippet: {
        publishedAt: '2025-05-06T10:53:52Z',
        channelId: 'UCEz5ZtZ8Rj32SaXNucyTiGQ',
        title: 'story多',
        description: '',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/ytc/AIdro_nz0WQ2urjkwjkAfqK_EdLBYiMnKV9tTCAehms64-BY7J4wgAZK-pM-tV9QNNg395wpAQ=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/ytc/AIdro_nz0WQ2urjkwjkAfqK_EdLBYiMnKV9tTCAehms64-BY7J4wgAZK-pM-tV9QNNg395wpAQ=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/ytc/AIdro_nz0WQ2urjkwjkAfqK_EdLBYiMnKV9tTCAehms64-BY7J4wgAZK-pM-tV9QNNg395wpAQ=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: 'story多',
        liveBroadcastContent: 'none',
        publishTime: '2025-05-06T10:53:52Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'uP1QSdyCUFkOkHvJaqQeNJhBuMw',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCoz_Gp3CVmEshGzucIWoTlQ',
      },
      snippet: {
        publishedAt: '2025-04-06T05:35:00Z',
        channelId: 'UCoz_Gp3CVmEshGzucIWoTlQ',
        title: '사연공책',
        description:
          '사연공책에 오신 것을 환영합니다. 누군가의 인생 한 조각이, 다른 누군가에게는 따뜻한 위로가 되기를 바라며, 가슴속 깊이 묻어 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/4xRHRMs-rBhpPXQCpRHeJsvAJ6F8ppCd0E3dDfCWuT3RZ_0FPZDq8K_uvIn14uO0TVfYMH2cMw=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/4xRHRMs-rBhpPXQCpRHeJsvAJ6F8ppCd0E3dDfCWuT3RZ_0FPZDq8K_uvIn14uO0TVfYMH2cMw=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/4xRHRMs-rBhpPXQCpRHeJsvAJ6F8ppCd0E3dDfCWuT3RZ_0FPZDq8K_uvIn14uO0TVfYMH2cMw=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '사연공책',
        liveBroadcastContent: 'none',
        publishTime: '2025-04-06T05:35:00Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'eKfUHSg1lX82ha4CZ6NKAmJ3gHo',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCLSYEMQS1VXMRRjVBaEWY9g',
      },
      snippet: {
        publishedAt: '2025-07-31T14:53:36Z',
        channelId: 'UCLSYEMQS1VXMRRjVBaEWY9g',
        title: '용기한조각',
        description:
          '힘든 세상을 살아가면서 실패와 좌절은 누구에게나 있습니다. 그러한 순간마다 용기와 희망을 이야기하고 다시 일어설 힘을 주는 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/hnRcCif_n49BTNjFd16mm7EUP2Xui5bsfdXy1F4MUnXJLvTjqXriY23LFgxKkFeNZRaREx1HyTc=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/hnRcCif_n49BTNjFd16mm7EUP2Xui5bsfdXy1F4MUnXJLvTjqXriY23LFgxKkFeNZRaREx1HyTc=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/hnRcCif_n49BTNjFd16mm7EUP2Xui5bsfdXy1F4MUnXJLvTjqXriY23LFgxKkFeNZRaREx1HyTc=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '용기한조각',
        liveBroadcastContent: 'none',
        publishTime: '2025-07-31T14:53:36Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '07xxdSnIKc87bo0p4yMiKMnpkXs',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCHZonFL8VUT65l1m1KcV2Bg',
      },
      snippet: {
        publishedAt: '2025-04-14T08:11:02Z',
        channelId: 'UCHZonFL8VUT65l1m1KcV2Bg',
        title: '한조각드라마',
        description:
          '안녕하세요, 소소하지만 깊은 재미를 담은 한조각 드라마 채널입니다. 바쁘고 지친 하루 속에서 잠시 쉬어갈 수 있도록, 짧고 몰입감 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/bT_SOkJ2nTal1pmXjhVzbbeIPt5Kkohd3iLzFT3FzmjIHyUL7uJ5Dwo_yGjWgwCIYew3RaB5XZY=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/bT_SOkJ2nTal1pmXjhVzbbeIPt5Kkohd3iLzFT3FzmjIHyUL7uJ5Dwo_yGjWgwCIYew3RaB5XZY=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/bT_SOkJ2nTal1pmXjhVzbbeIPt5Kkohd3iLzFT3FzmjIHyUL7uJ5Dwo_yGjWgwCIYew3RaB5XZY=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '한조각드라마',
        liveBroadcastContent: 'none',
        publishTime: '2025-04-14T08:11:02Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'vBDTWShOeF3upVZy94flpq-mZek',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCft7aq68YYulMFY0lMoVO5w',
      },
      snippet: {
        publishedAt: '2025-08-23T05:32:11Z',
        channelId: 'UCft7aq68YYulMFY0lMoVO5w',
        title: '구름속사연',
        description:
          '구름속 사연은 누구에게도 말하지 못한, 조용히 마음속에 묻어둔 사연을 담는 곳입니다. 살아오며 겪은 기쁨과 슬픔, 사랑과 이별, ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/xZbkAItw2RC75r6JzKBbBFS3YZW9GNktijsDQRiqBP-FirqYKDW2yiySfrCdH2JDtc0fNX2Shw=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/xZbkAItw2RC75r6JzKBbBFS3YZW9GNktijsDQRiqBP-FirqYKDW2yiySfrCdH2JDtc0fNX2Shw=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/xZbkAItw2RC75r6JzKBbBFS3YZW9GNktijsDQRiqBP-FirqYKDW2yiySfrCdH2JDtc0fNX2Shw=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '구름속사연',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-23T05:32:11Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'l_kNBSDfRMJ2qZ3pRP5env0IhNc',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCSda1jXQb0RNSf8GkKzwf5g',
      },
      snippet: {
        publishedAt: '2025-08-13T14:16:28Z',
        channelId: 'UCSda1jXQb0RNSf8GkKzwf5g',
        title: '못다한이야기',
        description:
          '못다한 이야기 "누구나 마음속에 간직한 이야기 한 조각이 있습니다. 그때 하지 못했던 말, 다 전하지 못했던 마음, 그리고 미처 끝맺지 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/I8mfpY7o_6M1c5vPkW-lO1aJ6bScUHtwXjAy8msCilSgZkTsA-wf3g3MTtT-Hsr8x_z073OR7w=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/I8mfpY7o_6M1c5vPkW-lO1aJ6bScUHtwXjAy8msCilSgZkTsA-wf3g3MTtT-Hsr8x_z073OR7w=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/I8mfpY7o_6M1c5vPkW-lO1aJ6bScUHtwXjAy8msCilSgZkTsA-wf3g3MTtT-Hsr8x_z073OR7w=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '못다한이야기',
        liveBroadcastContent: 'none',
        publishTime: '2025-08-13T14:16:28Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 'igaFnm0kODYWiJx1C19HlObGgQ0',
      id: {
        kind: 'youtube#channel',
        channelId: 'UC1_McmzPBsTTCxgzZhxSh7g',
      },
      snippet: {
        publishedAt: '2012-12-31T14:00:43Z',
        channelId: 'UC1_McmzPBsTTCxgzZhxSh7g',
        title: '건강이 최고! 추억이 보약!',
        description:
          '건강이 최고! 추억이 보약!”은 시니어분들을 위한 건강 정보와 따뜻한 추억 이야기를 전해드리는 채널입니다. 생활 속에서 쉽게 실천할 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/jBZirhwBw5FpY9ORUWBtQ7KA1o8-RCDw3oWbC-w56raGxT8aHLVek6ywGOK7cxx2uJFd7CTssg=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/jBZirhwBw5FpY9ORUWBtQ7KA1o8-RCDw3oWbC-w56raGxT8aHLVek6ywGOK7cxx2uJFd7CTssg=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/jBZirhwBw5FpY9ORUWBtQ7KA1o8-RCDw3oWbC-w56raGxT8aHLVek6ywGOK7cxx2uJFd7CTssg=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '건강이 최고! 추억이 보약!',
        liveBroadcastContent: 'none',
        publishTime: '2012-12-31T14:00:43Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: '5j29v-Z-mGab25bxw8l2f1qbsv0',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCAZom4WvM3LF5BGZktQRzXw',
      },
      snippet: {
        publishedAt: '2017-06-08T05:10:03Z',
        channelId: 'UCAZom4WvM3LF5BGZktQRzXw',
        title: '비밀한조각',
        description:
          '화려한 말보다, 조용한 진심이 더 큰 울림을 줍니다. 비밀한조각은 누구나 겪을 수 있지만 아무도 몰랐던, 일상 속 숨겨진 이야기를 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/V2NV37SIL6Re5ueSFkVYT5Q5z9utj7sjZ98b6Cq6CegK04Ywqa8qCiulEsFzn7oXPg8Wu7AXaQ=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/V2NV37SIL6Re5ueSFkVYT5Q5z9utj7sjZ98b6Cq6CegK04Ywqa8qCiulEsFzn7oXPg8Wu7AXaQ=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/V2NV37SIL6Re5ueSFkVYT5Q5z9utj7sjZ98b6Cq6CegK04Ywqa8qCiulEsFzn7oXPg8Wu7AXaQ=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '비밀한조각',
        liveBroadcastContent: 'none',
        publishTime: '2017-06-08T05:10:03Z',
      },
    },
    {
      kind: 'youtube#searchResult',
      etag: 's229HFhL3AtKatEkcZdym5t8yik',
      id: {
        kind: 'youtube#channel',
        channelId: 'UCo4Edyema3IXixlNgtfsXLg',
      },
      snippet: {
        publishedAt: '2023-05-02T00:55:58Z',
        channelId: 'UCo4Edyema3IXixlNgtfsXLg',
        title: '분홍사연',
        description:
          '세상에 말하지 못했던 이야기, 가슴 한켠에 묻어 두었던 기억, 그리고 누군가에게 꼭 전하고 싶었던 마음— 이제 저희가 함께 전 ...',
        thumbnails: {
          default: {
            url: 'https://yt3.ggpht.com/yEBHmifMUpZhcHgSZR5rGfehz21-cuKY7POiCj2kPzXBXXl-5OW9O50mgxH9WHXD58ayI0oKlw=s88-c-k-c0xffffffff-no-rj-mo',
          },
          medium: {
            url: 'https://yt3.ggpht.com/yEBHmifMUpZhcHgSZR5rGfehz21-cuKY7POiCj2kPzXBXXl-5OW9O50mgxH9WHXD58ayI0oKlw=s240-c-k-c0xffffffff-no-rj-mo',
          },
          high: {
            url: 'https://yt3.ggpht.com/yEBHmifMUpZhcHgSZR5rGfehz21-cuKY7POiCj2kPzXBXXl-5OW9O50mgxH9WHXD58ayI0oKlw=s800-c-k-c0xffffffff-no-rj-mo',
          },
        },
        channelTitle: '분홍사연',
        liveBroadcastContent: 'none',
        publishTime: '2023-05-02T00:55:58Z',
      },
    },
  ],
};
