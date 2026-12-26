window.SHOP = {
  name: '한조각',
  start: 'pistachio',
  startSize: 's2',
  startSheet: 'vanilla',
  startCream: 'white',
  startDecos: ['strawberry'],
  startLetter: '',
  phone: '02-555-0185',
  address: '서울 꽃담길 14, 1층',
  way: '꽃담길 작은 공원 정류장에서 걸어서 3분, 가게 옆 주차 한 대',
  formUrl: '',
  hours: {
    월: null,
    화: ['11:00', '19:30'],
    수: ['11:00', '19:30'],
    목: ['11:00', '19:30'],
    금: ['11:00', '20:00'],
    토: ['10:30', '20:00'],
    일: ['10:30', '18:30']
  },
  themes: [
    { id: 'pistachio', name: '피스타치오' },
    { id: 'peach', name: '복숭아크림' },
    { id: 'cocoa', name: '다크카카오' }
  ],
  sizes: [
    { id: 's1', name: '1호', cm: '15cm · 2~3인', price: 36000, days: 2, r: 92 },
    { id: 's2', name: '2호', cm: '18cm · 4~6인', price: 46000, days: 3, r: 114 },
    { id: 's3', name: '3호', cm: '21cm · 7~9인', price: 58000, days: 4, r: 132 }
  ],
  sheets: [
    { id: 'vanilla', name: '바닐라', price: 0, color: '#F0CF8E', edge: '#C99E52' },
    { id: 'choco', name: '초코', price: 2000, color: '#633824', edge: '#3E2013' },
    { id: 'matcha', name: '말차', price: 2500, color: '#6B9450', edge: '#466832' }
  ],
  creams: [
    { id: 'white', name: '생크림', price: 0, top: '#FFFDF8', side: '#EFE7D8', pipe: '#FFFFFF', stroke: '#C7BBA8', ink: '#6B2A38' },
    { id: 'berry', name: '딸기', price: 2000, top: '#F9D6DF', side: '#E8B3C1', pipe: '#FCE8EE', stroke: '#B87687', ink: '#61192E' },
    { id: 'butter', name: '버터크림', price: 2000, top: '#F8E7B8', side: '#E3CC8D', pipe: '#FDF3D6', stroke: '#B59B5C', ink: '#4A3114' },
    { id: 'choco', name: '초코', price: 3000, top: '#6E4535', side: '#4F2F23', pipe: '#825543', stroke: '#361E15', ink: '#FFF5EA' }
  ],
  decos: [
    { id: 'strawberry', name: '딸기', price: 3000 },
    { id: 'blueberry', name: '블루베리', price: 2500 },
    { id: 'ribbon', name: '리본', price: 2000 },
    { id: 'candle', name: '초', price: 1500 }
  ],
  photoNote: '사진은 예시입니다',
  works: [
    { name: '딸기 생크림', size: 's2', sheet: 'vanilla', cream: 'white', decos: ['strawberry'], image: 'img/strawberry.jpg' },
    { name: '초코 블루베리', size: 's1', sheet: 'choco', cream: 'choco', decos: ['blueberry'], image: 'img/choco.jpg' },
    { name: '분홍 리본', size: 's2', sheet: 'vanilla', cream: 'berry', decos: ['strawberry', 'ribbon'], image: 'img/ribbon.jpg' },
    { name: '말차 버터크림', size: 's1', sheet: 'matcha', cream: 'butter', decos: ['candle'], image: 'img/matcha.jpg' }
  ],
  gallery: [
    { id: 'whip', title: '동물성 생크림 100%', text: '주문 당일 아침에 바로 올려 느끼하지 않고 입안에서 부드럽게 녹습니다.', image: '' },
    { id: 'letter', title: '손글씨 레터링', text: '12글자 이내로 원하시는 문구를 짤주머니로 정성껏 적어 드립니다.', image: '' },
    { id: 'box', title: '보냉 포장과 초', text: '30분 이상 이동하실 때는 보냉백과 아이스팩을 함께 챙겨 드립니다.', image: '' }
  ],
  guide: [
    ['주문 마감', '1호는 2일 전, 2호는 3일 전, 3호는 4일 전까지 예약해 주세요.'],
    ['보관 방법', '냉장 보관 기준 이틀 안에 드시는 것이 가장 촉촉합니다.'],
    ['픽업 안내', '예약하신 시각에 맞춰 냉장 쇼케이스에서 바로 꺼내 드립니다.']
  ]
};
