window.SHOP = {
  name: '켜켜',
  start: 'ssuk',
  phone: '010-0000-0000',
  address: '견본시 맑은터로 12, 1층',
  way: '견본역 2번 출구에서 걸어서 5분, 찾으러 오실 때는 전화 먼저 주세요',
  formUrl: '',
  hours: {
    월: ['07:00', '18:00'],
    화: ['07:00', '18:00'],
    수: ['07:00', '18:00'],
    목: ['07:00', '18:00'],
    금: ['07:00', '19:00'],
    토: ['07:00', '15:00'],
    일: null
  },
  themes: [
    { id: 'ssuk', name: '쑥' },
    { id: 'pat', name: '팥' },
    { id: 'kong', name: '콩고물' }
  ],
  tteok: [
    { id: 'baek', name: '백설기', price: 900, stuff: '멥쌀, 설탕, 소금, 고명(대추, 호박씨)', allergy: [], note: '체에 두 번 내려 곱게 찝니다.', image: '' },
    { id: 'kkul', name: '꿀떡', price: 1000, stuff: '멥쌀, 깨, 설탕, 참기름', allergy: ['깨'], note: '한 입 크기로 빚어 속에 깨 설탕을 넣습니다.', image: '' },
    { id: 'injeol', name: '인절미', price: 1000, stuff: '찹쌀, 콩고물, 설탕, 소금', allergy: ['콩'], note: '찐 찹쌀을 친 뒤 썰어 고물을 묻힙니다.', image: '' },
    { id: 'song', name: '송편', price: 1200, stuff: '멥쌀, 쑥, 깨소, 참기름, 솔잎', allergy: ['깨'], note: '솔잎을 깔고 쪄서 참기름을 바릅니다.', image: '' },
    { id: 'yak', name: '약밥', price: 1400, stuff: '찹쌀, 흑설탕, 간장, 참기름, 대추, 밤, 잣', allergy: ['콩', '밀', '깨', '잣'], note: '간을 들인 찹쌀을 한 번 더 쪄 냅니다.', image: '' },
    { id: 'gyeong', name: '오색경단', price: 1300, stuff: '찹쌀, 콩고물, 쑥가루, 흑임자, 카스텔라 고물', allergy: ['콩', '깨', '밀', '달걀', '우유'], note: '삶아 건진 경단에 다섯 가지 고물을 입힙니다.', image: '' }
  ],
  boxes: [
    { cells: 2, cols: 2, price: 500 },
    { cells: 4, cols: 2, price: 800 },
    { cells: 6, cols: 3, price: 1100 }
  ],
  wraps: [
    { id: 'band', name: '종이 띠', price: 0 },
    { id: 'bojagi', name: '보자기', price: 1500 }
  ],
  count: { min: 10, max: 200, step: 10, start: 30 },
  lead: { limit: 50, near: 3, far: 7 },
  example: { cells: 6, fill: ['baek', 'kkul', 'injeol', 'song', 'yak', 'gyeong'], wrap: 'band' },
  sets: [
    { id: 'baby', name: '백일과 돌', text: '흰 백설기를 두 칸 담고 경단과 꿀떡을 곁들입니다.', cells: 4, fill: ['baek', 'baek', 'gyeong', 'kkul'], wrap: 'band', count: 50, kind: '잔치떡 주문', image: '' },
    { id: 'wedding', name: '결혼 답례', text: '여섯 가지를 한 칸씩 담아 보자기로 묶습니다.', cells: 6, fill: ['baek', 'kkul', 'injeol', 'song', 'yak', 'gyeong'], wrap: 'bojagi', count: 100, kind: '답례떡 주문', image: '' },
    { id: 'company', name: '회사 행사', text: '손에 묻지 않게 먹기 좋은 인절미와 약밥 두 칸입니다.', cells: 2, fill: ['injeol', 'yak'], wrap: 'band', count: 80, kind: '답례떡 주문', image: '' },
    { id: 'holiday', name: '명절', text: '송편을 넉넉히 담고 약밥과 인절미를 더합니다.', cells: 6, fill: ['song', 'song', 'song', 'yak', 'yak', 'injeol'], wrap: 'bojagi', count: 20, kind: '답례떡 주문', image: '' }
  ],
  keep: [
    { id: 'today', when: '받은 날', title: '그날 드시는 것이 가장 좋습니다', text: '뚜껑을 덮어 서늘한 곳에 둡니다. 날이 덥거나 실내가 따뜻하면 오래 두지 말고 바로 드시거나 얼립니다.', image: '' },
    { id: 'next', when: '다음 날', title: '냉장실에 두면 딱딱해집니다', text: '떡의 전분은 차게 두면 굳습니다. 다음 날 드실 것은 얼려 두고, 굳은 떡은 김에 살짝 쪄서 드십니다.', image: '' },
    { id: 'freeze', when: '얼릴 때', title: '한 번 먹을 만큼씩 싸 둡니다', text: '랩으로 하나씩 감싸 밀폐 용기에 넣어 냉동합니다. 실온에서 녹이거나 김에 쪄서 데웁니다.', image: '' }
  ],
  dawn: [
    { id: 'soak', time: '전날 밤', name: '쌀 불리기', text: '씻은 쌀을 물에 담가 둡니다.' },
    { id: 'mill', time: '새벽 4시', name: '빻기', text: '물을 뺀 쌀에 소금을 넣어 빻습니다.' },
    { id: 'sift', time: '새벽 5시', name: '안치기', text: '가루에 물을 주고 체에 내려 시루에 담습니다.' },
    { id: 'steam', time: '5시 30분', name: '찌기', text: '센 김을 올려 속까지 익힙니다.' },
    { id: 'shape', time: '6시', name: '썰고 빚기', text: '한 김 식혀 썰고, 빚고, 고물을 입힙니다.' },
    { id: 'pack', time: '7시', name: '담고 포장', text: '칸에 담아 띠를 두르거나 보자기로 묶습니다.' }
  ],
  maker: { name: '서다온', role: '떡 짓는 사람 (견본 이름)', bio: '쌀은 주문 수량에 맞춰 전날 밤에 씻어 불립니다. 찌는 것은 받으시는 날 새벽에 합니다. 상자에 담기 전에는 칸마다 고물이 옆 칸으로 넘어가지 않았는지 다시 봅니다.', image: '' }
};
