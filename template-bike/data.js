window.SHOP = {
  name: '두바퀴',
  start: 'signal',
  phone: '02-555-0173',
  address: '서울 맑은터로 41, 1층',
  way: '맑은터역 2번 출구에서 걸어서 6분, 가게 앞에 자전거를 세울 수 있습니다',
  formUrl: '',
  hours: {
    월: null,
    화: ['10:30', '20:00'],
    수: ['10:30', '20:00'],
    목: ['10:30', '20:00'],
    금: ['10:30', '20:00'],
    토: ['10:00', '18:00'],
    일: ['12:00', '17:00']
  },
  themes: [
    { id: 'signal', name: '신호' },
    { id: 'court', name: '코트' },
    { id: 'night', name: '밤길' }
  ],
  title: '내 몸에 맞게',
  basePrice: 420000,
  baseDays: 2,
  height: { min: 140, max: 190, start: 170 },
  sizes: [
    { id: 'S', from: 140, to: 159, seatTube: 43, note: '안장을 낮춰도 발끝이 땅에 닿는 작은 뼈대' },
    { id: 'M', from: 160, to: 174, seatTube: 49, note: '가장 많이 맞추는 가운데 크기' },
    { id: 'L', from: 175, to: 190, seatTube: 56, note: '머리대가 길어 허리를 덜 숙이는 큰 뼈대' }
  ],
  start_pick: { color: 'ivory', wheel: 'city', bar: 'flat', saddle: 'race', extras: ['fender', 'light'] },
  colors: [
    { id: 'ivory', name: '상아', hex: '#F3E7C9', price: 0, days: 0 },
    { id: 'ink', name: '먹색', hex: '#33363F', price: 0, days: 0 },
    { id: 'sky', name: '하늘', hex: '#4FA9DC', price: 25000, days: 1 },
    { id: 'mustard', name: '겨자', hex: '#EFB21E', price: 25000, days: 1 },
    { id: 'plum', name: '자두', hex: '#8E2A55', price: 35000, days: 2 }
  ],
  wheels: [
    { id: 'road', name: '얇은 길', price: 90000, days: 0, width: '폭 25mm', road: '매끈한 아스팔트', note: '가볍게 굴러가지만 턱과 자갈에서는 충격이 그대로 옵니다.' },
    { id: 'city', name: '보통', price: 0, days: 0, width: '폭 35mm', road: '보도블록과 동네 길', note: '출퇴근과 장보기에 무난하고 구멍이 덜 납니다.' },
    { id: 'trail', name: '산길', price: 120000, days: 1, width: '폭 55mm', road: '흙길과 자갈길', note: '돌기가 흙을 잡아 주지만 평지에서는 조금 무겁습니다.' }
  ],
  bars: [
    { id: 'flat', name: '일자', price: 0, days: 0, note: '어깨 너비로 곧게 잡는 손잡이' },
    { id: 'drop', name: '굽은', price: 60000, days: 1, note: '아래를 잡으면 몸이 낮아지는 손잡이' },
    { id: 'high', name: '높은', price: 30000, days: 0, note: '허리를 세우고 타는 손잡이' }
  ],
  saddles: [
    { id: 'race', name: '날렵', price: 40000, days: 0 },
    { id: 'spring', name: '폭신', price: 35000, days: 0 }
  ],
  extras: [
    { id: 'basket', name: '바구니', price: 28000 },
    { id: 'rack', name: '짐받이', price: 35000 },
    { id: 'fender', name: '흙받이', price: 22000 },
    { id: 'light', name: '전조등', price: 18000 }
  ],
  extraDayFrom: 3,
  repairs: [
    { id: 'tire', name: '타이어 펑크', symptom: '바람이 하루 만에 빠지거나 바닥에 눌려 덜컹거립니다.', price: 12000, time: '20분' },
    { id: 'brake', name: '브레이크 조정', symptom: '손잡이가 깊게 들어가거나 잡을 때 끼익 소리가 납니다.', price: 10000, time: '20분' },
    { id: 'chain', name: '체인 교체', symptom: '페달을 밟을 때 체인이 튀거나 자주 벗겨집니다.', price: 28000, time: '30분' },
    { id: 'gear', name: '변속 맞춤', symptom: '단을 바꾸면 한 번에 안 들어가고 드르륵거립니다.', price: 15000, time: '30분' },
    { id: 'wheel', name: '바퀴 휨 바로잡기', symptom: '돌릴 때 테가 좌우로 흔들리거나 브레이크에 스칩니다.', price: 20000, time: '40분' },
    { id: 'saddle', name: '안장과 안장대', symptom: '타는 중에 안장이 내려앉거나 돌아갑니다.', price: 8000, time: '10분' }
  ],
  checks: [
    { id: 'air', name: '바람', how: '타이어를 엄지로 세게 눌러 거의 들어가지 않는지 봅니다.' },
    { id: 'brake', name: '브레이크', how: '앞뒤 손잡이를 잡고 자전거를 밀어 바퀴가 멈추는지 봅니다.' },
    { id: 'chain', name: '체인', how: '녹이 슬었거나 말라 있으면 기름을 치고 닦아 냅니다.' },
    { id: 'bolt', name: '나사', how: '앞바퀴를 살짝 들었다 놓아 덜그럭 소리가 나는지 듣습니다.' },
    { id: 'light', name: '불빛', how: '해가 지기 전에 앞뒤 등이 켜지는지 눌러 봅니다.' }
  ],
  mechanic: {
    name: '한지우',
    role: '정비사',
    bio: '자전거를 거치대에 올려 바퀴, 브레이크, 체인 순서로 돌려 본 뒤 고칠 곳과 값을 먼저 말씀드립니다. 바꾼 부품은 버리기 전에 보여 드립니다.',
    image: ''
  }
};
