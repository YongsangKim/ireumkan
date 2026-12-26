window.SHOP = {
  name: '첫판',
  start: 'butter',
  startSlot: '12:00',
  phone: '02-555-0194',
  address: '서울 밀밭길 18, 1층',
  way: '밀밭길 버스 정류장에서 걸어서 4분, 가게 옆 자전거 거치대',
  formUrl: '',
  photoNote: '사진은 예시입니다',
  hours: {
    월: null,
    화: ['08:00', '19:00'],
    수: ['08:00', '19:00'],
    목: ['08:00', '19:00'],
    금: ['08:00', '20:00'],
    토: ['08:00', '20:00'],
    일: ['08:00', '18:00']
  },
  themes: [
    { id: 'butter', name: '버터 노랑' },
    { id: 'rye', name: '호밀' },
    { id: 'oven', name: '밤오븐' }
  ],
  slots: [
    { time: '08:00', title: '아침 오븐', note: '문 열자마자 식빵과 소금빵이 먼저 나옵니다.' },
    { time: '10:00', title: '오전 오븐', note: '바게트와 치아바타가 바삭하게 구워집니다.' },
    { time: '12:00', title: '정오 오븐', note: '식사빵과 브리오슈까지 진열대가 채워집니다.' },
    { time: '15:00', title: '오후 오븐', note: '달콤한 간식 빵까지 하루 분량이 모두 나옵니다.' }
  ],
  breads: [
    { id: 'salt', time: '08:00', name: '소금빵', price: 3500, shape: 'salt', image: 'img/salt.jpg', text: '발효 버터를 감싸 구워 겉은 바삭하고 바닥은 고소합니다.' },
    { id: 'loaf', time: '08:00', name: '우유 식빵', price: 6000, shape: 'loaf', image: 'img/loaf.jpg', text: '하룻밤 저온 숙성한 반죽을 결이 살아 있게 구웠습니다.' },
    { id: 'baguette', time: '10:00', name: '바게트', price: 4500, shape: 'baguette', image: 'img/baguette.jpg', text: '천연 발효종으로 천천히 키워 구수한 껍질이 살아 있습니다.' },
    { id: 'ciabatta', time: '10:00', name: '올리브 치아바타', price: 4800, shape: 'ciabatta', image: 'img/ciabatta.jpg', text: '블랙 올리브와 로즈마리를 넣고 수분감 있게 구웠습니다.' },
    { id: 'campagne', time: '12:00', name: '호밀 깜빠뉴', price: 7500, shape: 'campagne', image: 'img/campagne.jpg', text: '통호밀과 호두를 넣어 묵직하고 산미가 은은합니다.' },
    { id: 'brioche', time: '12:00', name: '버터 브리오슈', price: 5200, shape: 'brioche', image: 'img/brioche.jpg', text: '달걀과 버터를 듬뿍 넣어 결이 부드럽고 촉촉합니다.' },
    { id: 'cinnamon', time: '15:00', name: '시나몬 롤', price: 4600, shape: 'cinnamon', image: 'img/cinnamon.jpg', text: '계피 설탕을 겹겹이 말아 따뜻할 때 향이 진합니다.' },
    { id: 'fig', time: '15:00', name: '무화과 파운드', price: 6500, shape: 'fig', image: 'img/fig.jpg', text: '조린 무화과를 넉넉히 넣어 묵직하게 구운 오후 빵입니다.' }
  ],
  scenes: [
    { id: 'oven', title: '돌판 데크 오븐', text: '230도 돌판에서 수증기를 쏘아 껍질을 얇고 바삭하게 굽습니다.', image: 'img/oven.jpg' },
    { id: 'dough', title: '18시간 저온 발효', text: '전날 오후에 반죽해 차가운 방에서 천천히 숙성합니다.', image: 'img/dough.jpg' },
    { id: 'pack', title: '종이 봉투 포장', text: '갓 나온 빵은 김이 빠지도록 윗면을 열어 담아 드립니다.', image: 'img/pack.jpg' }
  ],
  baker: {
    name: '윤서연 제빵사',
    role: '오전 반죽과 굽기 담당',
    image: '',
    text: '매일 새벽 다섯 시에 오븐을 켭니다. 한 번에 많이 굽기보다 시간대마다 두 가지씩 새로 내어, 들르시는 시각에 가장 알맞은 빵을 고르실 수 있게 합니다.',
    facts: [
      ['밀가루', '프랑스 T65, 국내산 통호밀'],
      ['발효', '천연 르방 18시간 저온 숙성'],
      ['굽기', '하루 네 차례, 시간대별 소량 생산']
    ]
  }
};
