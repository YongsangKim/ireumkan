window.SHOP = {
  name: '또렷',
  start: 'optical',
  phone: '02-555-0152',
  address: '서울 유리길 14, 1층',
  way: '유리길 사거리에서 걸어서 2분, 가게 앞 한 대 주차',
  formUrl: '',
  hours: {
    월: null,
    화: ['10:30', '20:00'],
    수: ['10:30', '20:00'],
    목: ['10:30', '20:00'],
    금: ['10:30', '20:30'],
    토: ['10:30', '20:00'],
    일: ['11:00', '18:00']
  },
  initialFrame: 'boston',
  initialColor: 'tortoise',
  initialLens: 'bluecut',
  initialFace: 'oval',
  photoNote: '사진은 예시입니다',
  themes: [
    { id: 'optical', name: '밝은 시력표' },
    { id: 'tortoise', name: '호박 작업대' },
    { id: 'titanium', name: '티타늄 다크' }
  ],
  frames: [
    { id: 'round', name: '둥근 테', price: 95000, note: '부드러운 곡선으로 얼굴 인상을 편안하게 정리하는 얇은 금속 테', photoColor: 'gold', image: 'img/round.jpg' },
    { id: 'square', name: '네모 테', price: 110000, note: '단정한 가로선과 안정감 있는 두께의 아세테이트 사각 테', photoColor: 'black', image: 'img/square.jpg' },
    { id: 'browline', name: '하금테', price: 135000, note: '위쪽 림만 굵게 살리고 아래는 얇게 마감한 클래식 구조', photoColor: 'black', image: 'img/browline.jpg' },
    { id: 'boston', name: '보스턴', price: 118000, note: '위쪽은 둥글고 아래로 살짝 좁아져 누구에게나 무난한 형태', photoColor: 'tortoise', image: 'img/boston.jpg' }
  ],
  frameColors: [
    { id: 'black', name: '블랙', hex: '#1E2126', rim2: '#3B4049', metal: '#9AA3AE' },
    { id: 'tortoise', name: '호박색', hex: '#7C4722', rim2: '#B2723F', metal: '#B89758' },
    { id: 'silver', name: '실버', hex: '#7A8694', rim2: '#B5C0CC', metal: '#A8B3BF' },
    { id: 'gold', name: '골드', hex: '#9D7B3C', rim2: '#CFAF6E', metal: '#B59452' }
  ],
  lenses: [
    { id: 'clear', name: '투명 렌즈', price: 35000, days: '당일 완성 (약 30분)', fill: 'rgba(240,248,255,0.16)', note: '빛 투과율이 높은 기본 비구면 투명 렌즈' },
    { id: 'bluecut', name: '파란빛 차단', price: 55000, days: '1~2일 소요', fill: 'rgba(205,232,255,0.22)', note: '화면 작업이 많은 분들을 위한 맑은 반사 코팅 렌즈' },
    { id: 'sunglass', name: '선글라스', price: 70000, days: '2~3일 소요', fill: 'rgba(28,44,38,0.68)', note: '야외 햇빛을 부드럽게 걸러 주는 짙은 그레이그린 착색 렌즈' }
  ],
  faces: [
    { id: 'oval', name: '계란형' },
    { id: 'round', name: '둥근형' },
    { id: 'square', name: '각진형' }
  ],
  services: [
    { name: '정밀 검안 및 도수 확인', price: 0, note: '안경 맞춤 방문 시 무료 진행 (약 20분)' },
    { name: '코받침·다리 피팅 조정', price: 0, note: '구입 고객 상시 무료 조정' },
    { name: '렌즈만 단독 교체', price: 35000, note: '가지고 계신 테 상태 확인 후 가공' },
    { name: '초슬림 고굴절 렌즈 업그레이드', price: 45000, note: '도수가 높은 분을 위한 얇은 렌즈 옵션' }
  ],
  optician: {
    name: '한승우',
    role: '안경사·피팅 담당',
    bio: '코 높이와 귀 위치, 동공 거리를 꼼꼼히 재어 하루 종일 써도 눌림이 덜하도록 다리와 코받침 각도를 손으로 맞춥니다.',
    image: ''
  }
};
