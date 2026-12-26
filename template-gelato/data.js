window.SHOP = {
  name: '세스쿱',
  start: 'parlor',
  phone: '02-555-0173',
  address: '서울 차양길 12, 1층',
  way: '차양길 사거리에서 걸어서 2분, 가게 앞 자전거 거치대 있음',
  formUrl: '',
  hours: {
    월: null,
    화: ['12:00', '21:00'],
    수: ['12:00', '21:00'],
    목: ['12:00', '21:00'],
    금: ['12:00', '22:00'],
    토: ['11:00', '22:00'],
    일: ['11:00', '21:00']
  },
  themes: [
    { id: 'parlor', name: '딸기 분홍' },
    { id: 'mint', name: '민트 초코' },
    { id: 'night', name: '늦은 밤' }
  ],
  scoopPrices: [4300, 7800, 11000],
  initialScoops: ['chocolate', 'strawberry', 'pistachio'],
  initialContainer: 'cone',
  flavors: [
    { id: 'vanilla', name: '바닐라', price: 0, color: '#F8E6AE', light: '#FFF8DC', dark: '#D9B869', tint: '#FFF0C2', shade: '#4A3D14', bits: 'bean', bit: ['#4B3420', '#6E5232'], allergens: ['milk', 'egg'], ingredients: '우유, 생크림, 바닐라빈, 달걀노른자', left: 70, image: '' },
    { id: 'strawberry', name: '딸기', price: 0, color: '#F4889B', light: '#FFC1CB', dark: '#C94A66', tint: '#FFCBD3', shade: '#5A1B2E', bits: 'seed', bit: ['#B81F3D', '#FFE9A8'], allergens: ['milk'], ingredients: '딸기, 우유, 생크림, 설탕', left: 55, image: '' },
    { id: 'chocolate', name: '초콜릿', price: 0, color: '#7A4A34', light: '#A97459', dark: '#46261A', tint: '#E7C9B4', shade: '#3A2016', bits: 'chip', bit: ['#2B140C', '#4A2517'], allergens: ['milk'], ingredients: '다크 초콜릿, 우유, 코코아, 초코 조각', left: 40, image: '' },
    { id: 'pistachio', name: '피스타치오', price: 500, color: '#B9CD7C', light: '#DFEBB0', dark: '#83994A', tint: '#DCEBAE', shade: '#2F3D12', bits: 'nut', bit: ['#5F7A26', '#8F6B45', '#D5E29A'], allergens: ['milk', 'nut'], ingredients: '볶은 피스타치오, 우유, 생크림, 소금', left: 25, image: '' },
    { id: 'mintchoco', name: '민트 초코', price: 0, color: '#97DCC2', light: '#CDF5E6', dark: '#56A98D', tint: '#C2EEDD', shade: '#0E4436', bits: 'chip', bit: ['#2F1A10', '#4B2C1B'], allergens: ['milk'], ingredients: '우유, 생크림, 페퍼민트, 초코 조각', left: 62, image: '' },
    { id: 'sesame', name: '흑임자', price: 300, color: '#A49C96', light: '#CBC4BD', dark: '#6D655F', tint: '#DDD6CF', shade: '#34302C', bits: 'sesame', bit: ['#1E1A18', '#3A322D'], allergens: ['milk'], ingredients: '볶은 검은깨, 우유, 생크림, 조청', left: 80, image: '' },
    { id: 'mango', name: '망고', price: 0, color: '#FFBA3D', light: '#FFDC85', dark: '#D9830F', tint: '#FFDD99', shade: '#553100', bits: 'fiber', bit: ['#FFE39A', '#E8890C'], allergens: [], ingredients: '망고, 물, 설탕, 라임즙', left: 34, image: '' },
    { id: 'cookie', name: '쿠키 크림', price: 300, color: '#EFE7DC', light: '#FFFDF8', dark: '#BFB1A0', tint: '#EDE2D2', shade: '#3D352C', bits: 'cookie', bit: ['#2A201C', '#46362D'], allergens: ['milk', 'wheat'], ingredients: '우유, 생크림, 초코 쿠키', left: 48, image: '' },
    { id: 'caramel', name: '솔티 캐러멜', price: 300, color: '#E3A55A', light: '#F6CC8C', dark: '#AC6E28', tint: '#F6D3A4', shade: '#4F2E0C', bits: 'swirl', bit: ['#9A4E0E', '#D5862A'], allergens: ['milk', 'egg'], ingredients: '캐러멜, 우유, 생크림, 달걀노른자, 천일염', left: 58, image: '' },
    { id: 'blueberry', name: '블루베리', price: 0, color: '#AE9BD6', light: '#D8CCF0', dark: '#735CA6', tint: '#DACFF2', shade: '#2D2054', bits: 'swirl', bit: ['#44286F', '#6E4A9E'], allergens: ['milk'], ingredients: '블루베리, 요거트, 우유, 설탕', left: 15, image: '' }
  ],
  containers: [
    { id: 'cone', name: '콘', price: 0, allergens: ['wheat'] },
    { id: 'cup', name: '컵', price: 0, allergens: [] },
    { id: 'waffle', name: '와플콘', price: 1000, allergens: ['wheat', 'egg', 'milk'] }
  ],
  toppings: [
    { id: 'nuts', name: '견과', price: 800, allergens: ['nut'] },
    { id: 'stick', name: '초코 막대', price: 700, allergens: ['milk', 'wheat'] },
    { id: 'syrup', name: '시럽', price: 500, allergens: [] }
  ],
  allergens: [
    { id: 'milk', name: '우유' },
    { id: 'nut', name: '견과' },
    { id: 'wheat', name: '밀' },
    { id: 'egg', name: '달걀' }
  ],
  packs: [
    { id: 1, name: '1시간', price: 0, dryIce: 300 },
    { id: 2, name: '2시간', price: 700, dryIce: 600 },
    { id: 3, name: '3시간', price: 1300, dryIce: 900 }
  ],
  case: {
    title: '오늘의 통',
    note: '남은 양은 문 열기 전에 적어 둔 값입니다. 다 떨어진 맛은 그날 더 만들지 않습니다.'
  },
  priceNote: '덩이 수에 따른 값에 맛, 담는 곳, 올리는 것의 추가 금액을 더합니다.',
  making: [
    { time: '07:00', title: '우유 받기', text: '그날 쓸 우유와 생크림을 냉장고에 넣고 온도를 잽니다.' },
    { time: '08:00', title: '섞어 데우기', text: '설탕과 재료를 넣고 85도까지 데웁니다.' },
    { time: '09:00', title: '식혀 재우기', text: '4도에서 세 시간 두어 맛이 배게 합니다.' },
    { time: '12:00', title: '돌려 얼리기', text: '제조기에서 저으며 얼려 공기를 조금만 넣습니다.' },
    { time: '13:00', title: '통에 담기', text: '영하 12도 진열장에 옮기고 만든 날을 적습니다.' }
  ],
  maker: {
    name: '윤보람',
    role: '만드는 사람',
    bio: '아침마다 그날 팔 만큼만 끓이고 얼립니다. 과일 맛은 들어오는 과일을 먼저 맛보고 설탕 양을 맞춥니다.',
    image: ''
  },
  kinds: ['포장 주문', '단체 주문', '행사 문의', '그 밖의 문의']
};
