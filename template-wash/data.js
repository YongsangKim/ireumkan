window.SHOP = {
  name: '물광',
  start: 'neon',
  phone: '02-555-0172',
  address: '서울 새빛길 41, 지하 1층',
  way: '새빛역 3번 출구에서 걸어서 6분, 건물 오른쪽 차량 입구로 내려오면 세차 칸이 있습니다',
  formUrl: '',
  hours: {
    월: null,
    화: ['09:00', '20:00'],
    수: ['09:00', '20:00'],
    목: ['09:00', '20:00'],
    금: ['09:00', '21:00'],
    토: ['09:00', '21:00'],
    일: ['10:00', '18:00']
  },
  themes: [
    { id: 'neon', name: '밤 조명' },
    { id: 'foam', name: '분홍 거품' },
    { id: 'lemon', name: '레몬 타일' }
  ],
  cars: [
    { id: 'small', shape: 'small', name: '작은 차', example: '경차와 소형 해치백' },
    { id: 'sedan', shape: 'sedan', name: '승용차', example: '준중형과 중형 세단' },
    { id: 'big', shape: 'big', name: '큰 차', example: 'SUV와 승합차' },
    { id: 'truck', shape: 'truck', name: '짐차', example: '1톤 트럭과 적재함 차' }
  ],
  colors: [
    { id: 'red', name: '빨강', hex: '#cf2f3d' },
    { id: 'white', name: '흰색', hex: '#dfe5ec' },
    { id: 'blue', name: '파랑', hex: '#2563c9' },
    { id: 'black', name: '먹색', hex: '#2c313c' }
  ],
  washes: [
    { id: 'out', name: '겉만', inside: false, shine: false, price: { small: 25000, sedan: 30000, big: 38000, truck: 40000 }, min: { small: 40, sedan: 50, big: 60, truck: 60 }, note: '거품 세차, 휠 헹굼, 물기 닦기, 유리 닦기' },
    { id: 'full', name: '겉과 속', inside: true, shine: false, price: { small: 50000, sedan: 60000, big: 75000, truck: 65000 }, min: { small: 90, sedan: 100, big: 130, truck: 100 }, note: '겉 세차에 바닥 청소기, 매트 세척, 계기판과 문 안쪽 닦기' },
    { id: 'polish', name: '광내기', inside: false, shine: true, price: { small: 110000, sedan: 130000, big: 170000, truck: 140000 }, min: { small: 180, sedan: 210, big: 260, truck: 220 }, note: '겉 세차, 철분 제거, 기계 광택 한 번, 왁스 마무리' }
  ],
  extras: [
    { id: 'rain', mark: 'drop', name: '유리 발수', price: 30000, addMin: 30, note: '앞유리와 옆유리에 발수제를 발라 빗물이 방울져 흐르게 합니다' },
    { id: 'leather', mark: 'leather', name: '가죽 닦기', price: 40000, addMin: 40, note: '가죽 시트와 핸들의 손때를 닦고 보습제를 바릅니다' },
    { id: 'smell', mark: 'air', name: '냄새 빼기', price: 25000, addMin: 30, note: '송풍구와 실내를 살균하고 에어컨 필터 자리를 청소합니다' },
    { id: 'wheel', mark: 'wheel', name: '휠 분진', price: 20000, addMin: 25, note: '브레이크 가루를 약품으로 녹여 휠 안쪽까지 닦습니다' }
  ],
  initial: { car: 'sedan', color: 'red', wash: 'out', extras: [] },
  steps: [
    { title: '먼저 물 뿌리기', text: '위에서 아래로 높은 압력의 물을 뿌려 모래와 굵은 흙을 떨어냅니다.', min: 5 },
    { title: '거품 올리기', text: '차 전체에 거품을 덮고 3분 기다려 눌어붙은 때를 불립니다.', min: 5 },
    { title: '손으로 문지르기', text: '지붕부터 아래로 부드러운 장갑으로 닦고, 바닥에 닿은 장갑은 헹궈서 씁니다.', min: 15 },
    { title: '휠과 타이어', text: '휠 전용 솔로 살 사이를 닦고 타이어 옆면의 누런 때를 뺍니다.', min: 10 },
    { title: '헹구고 물기 닦기', text: '거품을 헹군 뒤 큰 수건과 바람으로 문 틈과 거울 속 물까지 뺍니다.', min: 10 },
    { title: '유리와 마무리', text: '유리 안팎을 닦고 타이어에 윤기를 내면 끝납니다.', min: 5 }
  ],
  inside: [
    { id: 'dash', title: '계기판과 송풍구', text: '작은 솔로 먼지를 털고 물기를 짠 수건으로 닦습니다.', min: 10, image: '' },
    { id: 'seat', title: '시트', text: '청소기로 틈새 부스러기를 빼고 천은 스팀, 가죽은 전용 약품으로 닦습니다.', min: 20, image: '' },
    { id: 'floor', title: '바닥과 매트', text: '매트를 꺼내 세척하고 바닥 모래를 빨아냅니다.', min: 20, image: '' },
    { id: 'door', title: '문 안쪽', text: '팔걸이와 수납 칸, 문틀에 낀 흙을 닦습니다.', min: 10, image: '' },
    { id: 'trunk', title: '짐칸', text: '짐을 옮기지 않아도 되는 범위를 여쭙고 바닥을 청소합니다.', min: 10, image: '' }
  ],
  rain: [
    { title: '비가 오는 날', text: '예약한 날 비 예보가 있으면 전날 저녁에 문자로 알리고, 날짜를 바꾸거나 그대로 진행할지 정합니다.' },
    { title: '세차한 날 비가 오면', text: '겉 세차를 받은 날 밤 12시 전에 비가 내리면 일주일 안에 겉 물 세차를 한 번 더 해 드립니다.' },
    { title: '예약 바꾸기', text: '예약 시간 3시간 전까지 전화하면 다른 시간으로 옮깁니다.' },
    { title: '늦게 오실 때', text: '20분이 넘게 늦으면 뒤 차를 먼저 하고 시간을 다시 잡습니다.' }
  ],
  ready: [
    { id: 'items', text: '차 안 귀중품과 현금, 주차권을 챙깁니다' },
    { id: 'trash', text: '컵과 음식물처럼 버릴 것을 미리 말씀해 주세요' },
    { id: 'seatbaby', text: '아이 카시트를 떼야 하는지 알려 주세요' },
    { id: 'scratch', text: '이미 있는 흠집은 맡길 때 함께 확인합니다' },
    { id: 'key', text: '보조 열쇠가 아닌 본 열쇠를 맡겨 주세요' },
    { id: 'roof', text: '지붕 짐대나 안테나가 따로 있으면 알려 주세요' }
  ],
  staff: {
    name: '배수현',
    role: '세차 담당',
    bio: '차를 받으면 흠집부터 손님과 함께 확인합니다. 지붕에서 바닥 순서를 지키고, 떨어뜨린 장갑은 다시 쓰지 않습니다. 끝나면 밝은 조명 아래에서 한 바퀴 돌며 보여 드립니다.',
    image: ''
  },
  kinds: ['세차 예약', '속 청소', '여러 대 맡기기', '그 밖의 문의']
};
