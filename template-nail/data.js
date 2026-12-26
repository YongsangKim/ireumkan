window.SHOP = {
  name: '열손가락',
  start: 'chalk',
  phone: '02-555-0197',
  address: '서울 물빛로 42, 2층',
  way: '물빛로 정류장에서 걸어서 3분, 건물 뒤편 두 대 주차',
  formUrl: '',
  photoNote: '사진은 예시입니다',
  hours: {
    월: null,
    화: ['11:00', '20:30'],
    수: ['11:00', '20:30'],
    목: ['11:00', '20:30'],
    금: ['11:00', '21:00'],
    토: ['10:30', '20:00'],
    일: ['11:00', '18:00']
  },
  baseNailPrice: 4500,
  baseNailMin: 5,
  initialNails: {
    L0: { c: 'cherry', s: 'solid' },
    L1: { c: 'milk', s: 'pearl' },
    L2: { c: 'cherry', s: 'french' },
    L3: { c: 'milk', s: 'dot' },
    L4: { c: 'cherry', s: 'solid' },
    R0: { c: 'cherry', s: 'solid' },
    R1: { c: 'milk', s: 'dot' },
    R2: { c: 'cherry', s: 'french' },
    R3: { c: 'milk', s: 'pearl' },
    R4: { c: 'cherry', s: 'solid' }
  },
  themes: [
    { id: 'chalk', name: '석고 화이트' },
    { id: 'sand', name: '로즈 클레이' },
    { id: 'noir', name: '블랙 라커' }
  ],
  polishes: [
    { id: 'cherry', name: '체리', hex: '#C82848', light: '#F29EB0' },
    { id: 'milk', name: '밀크', hex: '#F3ECE4', light: '#FFFFFF' },
    { id: 'terracotta', name: '테라코타', hex: '#C65D45', light: '#EAA795' },
    { id: 'olive', name: '올리브', hex: '#5A6F52', light: '#A5B89E' },
    { id: 'ink', name: '먹빛', hex: '#23252A', light: '#7A7F8A' }
  ],
  styles: [
    { id: 'solid', name: '원컬러', addPrice: 0, addMin: 0 },
    { id: 'french', name: '프렌치', addPrice: 2000, addMin: 3 },
    { id: 'dot', name: '도트', addPrice: 2500, addMin: 4 },
    { id: 'pearl', name: '진주', addPrice: 3500, addMin: 5 }
  ],
  menu: [
    {
      title: '손 젤 시술',
      items: [
        { name: '원컬러 젤', price: 45000, min: 50 },
        { name: '프렌치 젤', price: 65000, min: 80 },
        { name: '이달의 아트', price: 68000, min: 85 },
        { name: '투명 케어 젤', price: 35000, min: 40 }
      ]
    },
    {
      title: '발 젤 시술',
      items: [
        { name: '패디 원컬러', price: 55000, min: 60 },
        { name: '패디 프렌치', price: 72000, min: 85 },
        { name: '각질 정리 + 보습', price: 40000, min: 45 }
      ]
    },
    {
      title: '케어와 제거',
      items: [
        { name: '기본 큐티클 케어', price: 22000, min: 30 },
        { name: '자샵 젤 제거', price: 10000, min: 15 },
        { name: '타샵 젤 제거', price: 15000, min: 20 },
        { name: '손톱 보수 (1손가락)', price: 6000, min: 10 }
      ]
    }
  ],
  samples: [
    {
      id: 'classic-french',
      title: '밀크 프렌치',
      desc: '맑은 바탕 위에 밀크 끝선을 가늘게 올린 조합입니다.',
      image: 'img/classic-french.jpg',
      preset: [
        { c: 'milk', s: 'french' }, { c: 'milk', s: 'french' }, { c: 'milk', s: 'pearl' },
        { c: 'milk', s: 'french' }, { c: 'milk', s: 'french' }
      ]
    },
    {
      id: 'cherry-point',
      title: '체리 포인트',
      desc: '선명한 체리 원컬러에 약지만 진주로 힘을 주었습니다.',
      image: 'img/cherry-point.jpg',
      preset: [
        { c: 'cherry', s: 'solid' }, { c: 'cherry', s: 'solid' }, { c: 'cherry', s: 'solid' },
        { c: 'milk', s: 'pearl' }, { c: 'cherry', s: 'solid' }
      ]
    },
    {
      id: 'olive-dot',
      title: '올리브 도트',
      desc: '차분한 올리브와 밀크를 번갈아 칠하고 점으로 마무리했습니다.',
      image: 'img/olive-dot.jpg',
      preset: [
        { c: 'olive', s: 'solid' }, { c: 'milk', s: 'dot' }, { c: 'olive', s: 'solid' },
        { c: 'milk', s: 'dot' }, { c: 'olive', s: 'solid' }
      ]
    },
    {
      id: 'ink-line',
      title: '먹빛 프렌치',
      desc: '짧은 손톱에도 단정하게 떨어지는 짙은 끝선 디자인입니다.',
      image: 'img/ink-line.jpg',
      preset: [
        { c: 'ink', s: 'french' }, { c: 'ink', s: 'solid' }, { c: 'ink', s: 'french' },
        { c: 'terracotta', s: 'solid' }, { c: 'ink', s: 'french' }
      ]
    }
  ],
  artist: {
    name: '윤채린',
    role: '1인 네일 시술',
    bio: '손톱 두께와 결을 먼저 살핀 뒤 과하게 갈아내지 않는 얇은 베이스로 시술합니다. 손끝 모양에 맞춰 길이와 선을 천천히 다듬습니다.',
    image: ''
  }
};
