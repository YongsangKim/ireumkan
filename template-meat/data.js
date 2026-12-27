window.SHOP = {
  name: '한근',
  start: 'ruby',
  phone: '02-555-0163',
  address: '서울 맑은터로 14, 1층',
  way: '맑은터역 2번 출구에서 걸어서 3분, 가게 앞 잠깐 정차 가능',
  formUrl: '',
  hours: {
    월: ['10:00', '20:00'],
    화: ['10:00', '20:00'],
    수: ['10:00', '20:00'],
    목: ['10:00', '20:00'],
    금: ['10:00', '21:00'],
    토: ['09:30', '21:00'],
    일: null
  },
  themes: [
    { id: 'ruby', name: '진열장 선홍' },
    { id: 'butcher', name: '흰 타일' },
    { id: 'char', name: '참숯' }
  ],
  unit: 100,
  minGram: 200,
  maxGram: 2000,
  stepGram: 100,
  perPerson: 200,
  initialCut: 'belly',
  initialGram: 600,
  methods: [
    { id: 'grill', name: '구이용', note: '도톰하게 썰어 불판에 바로 올립니다' },
    { id: 'soup', name: '국거리', note: '한입 크기로 깍둑 썰어 드립니다' },
    { id: 'thin', name: '얇게', note: '불고기, 볶음에 맞게 얇게 썹니다' },
    { id: 'block', name: '덩어리', note: '수육, 오븐 요리용으로 통째 드립니다' }
  ],
  groups: [
    { id: 'beef', name: '소' },
    { id: 'pork', name: '돼지' }
  ],
  cuts: [
    { id: 'sirloin', group: 'beef', name: '등심', price: 9800, origin: '국내산(견본)', grade: '1등급(견본)', look: 'sirloin', methods: ['grill', 'thin', 'block'], note: '잔지방이 고르게 퍼져 구이에 좋습니다', spot: 'sirloin', part: '등 앞쪽, 갈비 위', use: '구이, 스테이크, 샤브샤브', image: '' },
    { id: 'brisket', group: 'beef', name: '양지', price: 5900, origin: '국내산(견본)', grade: '1등급(견본)', look: 'brisket', methods: ['soup', 'thin', 'block'], note: '결이 길고 국물이 진하게 우러납니다', spot: 'brisket', part: '가슴과 배 아래쪽', use: '국, 탕, 장조림', image: '' },
    { id: 'bulgogi', group: 'beef', name: '불고기감', price: 4200, origin: '국내산(견본)', grade: '1등급(견본)', look: 'bulgogi', methods: ['thin', 'soup'], note: '지방이 적고 부드러워 양념이 잘 뱁니다', spot: 'round', part: '설도(엉덩이와 뒷다리 살)', use: '불고기, 국거리, 볶음', image: '' },
    { id: 'belly', group: 'pork', name: '삼겹살', price: 2900, origin: '국내산(견본)', grade: '1등급(견본)', look: 'belly', methods: ['grill', 'thin', 'block'], note: '살과 지방이 켜켜이 겹쳐 고소합니다', spot: 'belly', part: '배', use: '구이, 수육, 조림', image: '' },
    { id: 'neck', group: 'pork', name: '목살', price: 2700, origin: '국내산(견본)', grade: '1등급(견본)', look: 'neck', methods: ['grill', 'soup', 'block'], note: '살코기 사이에 지방이 그물처럼 박혀 있습니다', spot: 'neck', part: '목과 어깨 위쪽', use: '구이, 찌개, 수육', image: '' },
    { id: 'shoulder', group: 'pork', name: '앞다리', price: 1700, origin: '국내산(견본)', grade: '1등급(견본)', look: 'shoulder', methods: ['thin', 'soup', 'block'], note: '담백해서 제육볶음과 찌개에 많이 씁니다', spot: 'shoulder', part: '앞다리 위쪽', use: '제육볶음, 찌개, 수육', image: '' }
  ],
  cooking: [
    { title: '구이', text: '굽기 20분 전에 꺼내 두고, 달군 불판에서 한 면이 갈색이 되면 한 번만 뒤집습니다.' },
    { title: '국', text: '찬물에 30분 담갔다가 끓이기 시작하고, 떠오르는 거품은 걷어 냅니다.' },
    { title: '수육', text: '고기가 잠길 만큼 물을 붓고 중약불에서 50분쯤 삶은 뒤 10분 그대로 둡니다.' }
  ],
  storage: [
    { title: '냉장', text: '0~2도 칸에 두고, 구이용은 3일, 얇게 썬 고기는 2일 안에 드시길 권합니다.' },
    { title: '냉동', text: '한 번 먹을 양씩 납작하게 싸서 얼리고, 되도록 한 달 안에 드세요.' },
    { title: '해동', text: '전날 냉장실로 옮겨 천천히 녹이고, 녹인 고기는 다시 얼리지 않습니다.' }
  ],
  storageNote: '보관 기간은 냉장고와 포장 상태에 따라 달라집니다. 포장에 적힌 날짜를 먼저 확인하세요.',
  gifts: [
    { id: 'gift-grill', name: '구이 묶음', price: 72000, items: '등심 600g, 목살 600g', image: '' },
    { id: 'gift-soup', name: '국거리 묶음', price: 49000, items: '양지 600g, 불고기감 400g', image: '' },
    { id: 'gift-home', name: '집밥 묶음', price: 35000, items: '삼겹살 800g, 앞다리 800g', image: '' }
  ],
  people: [
    { name: '서도윤', role: '고기 손질', bio: '아침에 들어온 고기를 부위별로 나누고, 주문하신 두께에 맞춰 그 자리에서 썹니다.', image: '' }
  ],
  priceNote: '견본 금액입니다.',
  photoNote: '사진은 예시입니다'
};
