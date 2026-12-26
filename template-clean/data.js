window.SHOP = {
  name: '빈집',
  start: 'soap',
  phone: '02-555-0148',
  address: '서울 맑은터로 27, 1층',
  way: '맑은터역 1번 출구에서 걸어서 4분, 방문 상담 전 전화 예약',
  formUrl: '',
  hours: {
    월: ['08:30', '19:00'],
    화: ['08:30', '19:00'],
    수: ['08:30', '19:00'],
    목: ['08:30', '19:00'],
    금: ['08:30', '19:00'],
    토: ['09:00', '17:00'],
    일: null
  },
  initialSize: '24',
  initialExtras: ['veranda'],
  photoNote: '사진은 예시입니다',
  themes: [
    { id: 'soap', name: '비누 거품' },
    { id: 'sunlight', name: '햇살 마루' },
    { id: 'night', name: '저녁 점검' }
  ],
  sizes: [
    { id: '15', name: '15평 이하', price: 210000, crew: 2, min: 180, note: '원룸·오피스텔·소형 빌라 기준' },
    { id: '24', name: '24평', price: 300000, crew: 3, min: 240, note: '방 3개·욕실 1~2개 아파트 기준' },
    { id: '34', name: '34평', price: 410000, crew: 4, min: 300, note: '방 3개·욕실 2개·거실 확장형 기준' },
    { id: '42', name: '42평 이상', price: 520000, crew: 5, min: 360, note: '대형 평수·복층·단독주택 기본가' }
  ],
  extras: [
    { id: 'veranda', name: '베란다', price: 35000, addMin: 30, note: '바닥 타일 물청소와 배수구·난간 먼지 제거' },
    { id: 'fridge', name: '냉장고 속', price: 45000, addMin: 35, note: '선반 분리 세척과 고무 패킹 틈새 닦기' },
    { id: 'sill', name: '창틀·방충망', price: 40000, addMin: 30, note: '외부 먼지가 쌓인 샷시 레일과 방충망 세척' },
    { id: 'hood', name: '오븐·후드', price: 35000, addMin: 25, note: '주방 후드 필터와 가스레인지 주변 기름때 제거' }
  ],
  zones: [
    { id: 'kitchen', title: '주방과 싱크대', caption: '상하부장 선반, 서랍 레일, 수전 물때와 타일 틈새를 닦아냅니다.', image: 'img/kitchen.jpg' },
    { id: 'window', title: '창문과 마루', caption: '유리창 양면, 창틀 레일, 원목 마루 결 사이의 공사 분진을 정리합니다.', image: 'img/window.jpg' },
    { id: 'bath', title: '욕실과 배수구', caption: '거울, 세면대, 변기, 배수구 거름망을 분리해 물때를 씻어냅니다.', image: 'img/bath.jpg' }
  ],
  leader: {
    name: '오정훈',
    role: '현장 팀장',
    bio: '입주 전 공실 현장을 직접 확인하고 창틀, 걸레받이, 수납장 안쪽까지 체크리스트 순서대로 정리합니다. 작업이 끝나면 손님과 함께 둘러본 뒤 마무리합니다.',
    image: ''
  }
};
