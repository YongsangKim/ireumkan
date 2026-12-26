window.SHOP = {
  name: '한그릇',
  start: 'nam',
  startBroth: 'clear',
  startSize: 'regular',
  startToppings: ['eggstrip', 'seaweed', 'scallion'],
  phone: '02-555-0163',
  address: '서울 버들천길 31, 1층',
  way: '버들천 다리 정류장에서 걸어서 2분, 가게 뒤 공영 주차장',
  formUrl: '',
  hours: {
    월: null,
    화: ['11:00', '20:30'],
    수: ['11:00', '20:30'],
    목: ['11:00', '20:30'],
    금: ['11:00', '21:00'],
    토: ['11:00', '21:00'],
    일: ['11:00', '19:30']
  },
  themes: [
    { id: 'nam', name: '사기 쪽빛' },
    { id: 'kelp', name: '다시마' },
    { id: 'iron', name: '무쇠솥' }
  ],
  broths: [
    { id: 'clear', name: '맑은 국물', dish: '잔치국수', price: 7500, color: '#D9A75A', edge: '#B68034', image: 'img/janchi.jpg', text: '남해 멸치와 다시마를 여섯 시간 우린 맑고 구수한 국물입니다.' },
    { id: 'spicy', name: '매운 국물', dish: '얼큰국수', price: 8500, color: '#C73B22', edge: '#8F2412', image: 'img/spicy.jpg', text: '고춧가루와 마늘을 볶아 칼칼하고 개운하게 끓인 붉은 국물입니다.' },
    { id: 'bibim', name: '비빔', dish: '비빔국수', price: 8500, color: '#B52B1D', edge: '#7A190E', image: 'img/bibim.jpg', text: '배와 사과를 갈아 숙성한 양념장에 쫄깃한 중면을 비벼 냅니다.' }
  ],
  sizes: [
    { id: 'regular', name: '보통', price: 0 },
    { id: 'large', name: '곱빼기', price: 1500 }
  ],
  toppings: [
    { id: 'eggstrip', name: '달걀 지단', price: 500 },
    { id: 'seaweed', name: '김가루', price: 500 },
    { id: 'scallion', name: '다진 대파', price: 500 },
    { id: 'pork', name: '수육 두 점', price: 2500 },
    { id: 'egg', name: '삶은 달걀', price: 1000 }
  ],
  sides: [
    { name: '한입 수육 접시', price: 9000, image: 'img/suyuk.jpg', text: '된장과 대파를 넣어 부드럽게 삶아 낸 돼지 앞다리 수육입니다.' },
    { name: '부추전', price: 8000, image: 'img/buchujeon.jpg', text: '송송 썬 부추와 애호박을 바삭하게 부쳐 냅니다.' },
    { name: '김치만두 네 알', price: 5500, image: 'img/mandu.jpg', text: '직접 담근 묵은지와 두부를 꽉 채워 찐 만두입니다.' },
    { name: '주먹밥 두 덩이', price: 4000, image: 'img/riceball.jpg', text: '참기름과 볶은 김치를 넣어 국물과 함께 먹기 좋습니다.' }
  ],
  kitchen: [
    { id: 'pot', title: '여섯 시간 멸치 육수', text: '내장을 뺀 대멸치와 다시마, 무를 약한 불에 뭉근히 우려냅니다.', image: 'img/kitchen.jpg' },
    { id: 'noodle', title: '주문 즉시 삶는 중면', text: '미리 삶아 두지 않고 주문이 들어오면 바로 삶아 찬물에 헹굽니다.', image: '' },
    { id: 'pack', title: '면과 국물 분리 포장', text: '포장하실 때는 면이 불지 않게 육수와 고명을 따로 담아 드립니다.', image: '' }
  ],
  cook: {
    name: '박정훈 주방장',
    role: '육수와 반찬 담당',
    image: 'img/cook.jpg',
    text: '아침 일곱 시에 멸치 손질부터 시작합니다. 면은 탱글하게, 국물은 끝까지 짜지 않게 맞추는 것이 매일 지키는 기준입니다.',
    facts: [
      ['육수', '국내산 대멸치·완도 다시마 6시간'],
      ['면', '주문 후 3분 30초 즉석 삶기'],
      ['포장', '면·국물·고명 3단 분리 용기']
    ]
  }
};
