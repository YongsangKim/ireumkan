window.SHOP = {
  name: '한차',
  start: 'sign',
  phone: '02-555-0172',
  address: '서울 맑은터로 84, 1층',
  way: '맑은터역 3번 출구에서 걸어서 6분, 차고지 방문은 전화 후에',
  formUrl: '',
  hours: {
    월: ['07:00', '20:00'],
    화: ['07:00', '20:00'],
    수: ['07:00', '20:00'],
    목: ['07:00', '20:00'],
    금: ['07:00', '20:00'],
    토: ['07:00', '18:00'],
    일: null
  },
  themes: [
    { id: 'sign', name: '표지판 초록' },
    { id: 'dawn', name: '새벽 남색' },
    { id: 'noon', name: '한낮 시멘트' }
  ],
  trucks: [
    { id: 't1', name: '1톤', cols: 7, rows: 5, price: 70000, min: 60, fits: '원룸 짐: 냉장고, 세탁기, 책상, 상자 여섯 개', load: { fridge: 1, washer: 1, desk: 1, box: 6 } },
    { id: 't2', name: '2.5톤', cols: 11, rows: 5, price: 130000, min: 90, fits: '투룸 짐: 옷장, 냉장고, 세탁기, 소파, 상자 여덟 개', load: { wardrobe: 1, fridge: 1, washer: 1, sofa: 1, box: 8 } },
    { id: 't5', name: '5톤', cols: 16, rows: 6, price: 240000, min: 150, fits: '방 두세 개 살림: 침대 두 개, 옷장, 큰 가전, 소파, 책상, 상자 열 개', load: { bed: 2, wardrobe: 1, fridge: 1, washer: 1, sofa: 1, desk: 1, tv: 1, box: 10 } }
  ],
  items: [
    { id: 'box', name: '상자', w: 1, h: 1, price: 2000, min: 3, tier: 2, holds: ['box', 'tv'] },
    { id: 'bed', name: '침대', w: 5, h: 2, price: 15000, min: 20, tier: 0, holds: ['box', 'bed'] },
    { id: 'wardrobe', name: '옷장', w: 3, h: 4, price: 20000, min: 25, tier: 0, holds: ['box', 'tv', 'desk'] },
    { id: 'fridge', name: '냉장고', w: 2, h: 4, price: 15000, min: 15, tier: 0, holds: ['box'] },
    { id: 'washer', name: '세탁기', w: 2, h: 2, price: 10000, min: 12, tier: 0, holds: ['box'] },
    { id: 'desk', name: '책상', w: 3, h: 2, price: 8000, min: 10, tier: 1, holds: ['box', 'tv'] },
    { id: 'sofa', name: '소파', w: 4, h: 2, price: 15000, min: 15, tier: 0, holds: ['box', 'tv'] },
    { id: 'tv', name: '텔레비전', w: 3, h: 2, price: 8000, min: 8, tier: 1, holds: [] }
  ],
  initialItems: { fridge: 1, washer: 1, box: 4 },
  distances: [
    { id: 'near', name: '같은 동네', price: 0, min: 0 },
    { id: 'city', name: '같은 도시', price: 20000, min: 20 },
    { id: 'far', name: '다른 도시', price: 80000, min: 90 }
  ],
  floors: [
    { id: 'ground', name: '1층', price: 0, min: 0 },
    { id: 'stairs', name: '2~3층 계단', price: 20000, min: 30 },
    { id: 'lift', name: '엘리베이터', price: 10000, min: 10 }
  ],
  helpers: [
    { id: 'solo', name: '기사만', price: 0, rate: 1 },
    { id: 'pair', name: '한 명 더', price: 60000, rate: 0.7 }
  ],
  initialDistance: 'city',
  initialFrom: 'ground',
  initialTo: 'lift',
  initialHelper: 'solo',
  steps: [
    { time: '전날 저녁', title: '시간 확인 전화', text: '도착 시각과 주차할 자리를 한 번 더 맞춥니다.' },
    { time: '도착', title: '짐 둘러보기', text: '문의하신 목록과 다른 짐이 있으면 싣기 전에 금액을 알려 드립니다.' },
    { time: '싣기', title: '담요와 끈으로 고정', text: '가전과 가구는 담요로 감싸고 큰 것부터 앞쪽에 묶습니다.' },
    { time: '이동', title: '같은 차로 출발', text: '자리가 남으면 한 분은 조수석에 함께 타실 수 있습니다.' },
    { time: '내리기', title: '놓을 자리까지', text: '방마다 말씀하신 자리에 놓고, 긁힌 곳이 없는지 같이 확인합니다.' }
  ],
  checklist: [
    { id: 'fridge', text: '냉장고는 전날 비우고 전원 끄기' },
    { id: 'washer', text: '세탁기 물 빼고 호스 묶기' },
    { id: 'drawer', text: '서랍 속 무거운 물건은 상자에 옮기기' },
    { id: 'value', text: '현금, 통장, 귀금속은 직접 들기' },
    { id: 'park', text: '출발지와 도착지의 주차 자리 알아 두기' },
    { id: 'lift', text: '엘리베이터 사용 신청하기' }
  ],
  driver: {
    name: '문태수',
    role: '기사',
    bio: '전화를 받는 사람이 그날 운전대를 잡습니다. 담요, 고무 끈, 손수레를 싣고 갑니다.',
    image: ''
  }
};
