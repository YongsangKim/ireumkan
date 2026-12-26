window.SHOP = {
  name: '빳빳',
  start: 'sky',
  phone: '02-555-0172',
  address: '서울 맑은터로 48, 1층',
  way: '맑은터역 2번 출구에서 걸어서 3분, 파란 차양이 있는 가게',
  formUrl: '',
  hours: {
    월: ['08:00', '20:00'],
    화: ['08:00', '20:00'],
    수: ['08:00', '20:00'],
    목: ['08:00', '20:00'],
    금: ['08:00', '20:00'],
    토: ['09:00', '17:00'],
    일: null
  },
  themes: [
    { id: 'sky', name: '맑은 하늘' },
    { id: 'soap', name: '비누 분홍' },
    { id: 'press', name: '다림질 밤' }
  ],
  items: [
    { id: 'shirt', name: '셔츠', price: 2500, days: 2, thick: false, color: '#FDFDFB', care: '물세탁 30도, 옷깃과 소매는 손으로 먼저 문지름', sym: ['w30','iron'], image: '' },
    { id: 'pants', name: '바지', price: 4000, days: 2, thick: false, color: '#B89A6E', care: '드라이클리닝, 앞주름을 살려 다림질', sym: ['dry','iron'], image: '' },
    { id: 'suit', name: '정장 윗옷', price: 6500, days: 2, thick: false, color: '#2F3A5C', care: '드라이클리닝, 어깨 모양을 잡아 스팀', sym: ['dry','iron'], image: '' },
    { id: 'dress', name: '원피스', price: 8000, days: 2, thick: false, color: '#D9534F', care: '소재 확인 뒤 중성 세제 손세탁 또는 드라이', sym: ['hand','shade'], image: '' },
    { id: 'coat', name: '코트', price: 12000, days: 3, thick: true, color: '#C8894A', care: '드라이클리닝, 안감까지 확인', sym: ['dry','iron'], image: '' },
    { id: 'padding', name: '패딩', price: 14000, days: 3, thick: true, color: '#3E7C68', care: '전용 세제 물세탁 뒤 털을 두드려 가며 건조', sym: ['w30','flat'], image: '' },
    { id: 'duvet', name: '이불', unit: '채', price: 18000, days: 3, thick: true, color: '#F1E3C2', care: '단독 세탁, 속까지 말린 뒤 비닐 포장', sym: ['w30','flat'], image: '' },
    { id: 'sneaker', name: '운동화', unit: '켤레', price: 5000, days: 3, thick: false, color: '#F4F4F2', care: '깔창과 끈을 분리해 솔로 손세탁, 그늘 건조', sym: ['hand','shade'], image: '' }
  ],
  extras: [
    { id: 'stain', name: '얼룩 빼기', price: 3000, not: [] },
    { id: 'button', name: '단추 달기', price: 1000, not: ['duvet', 'sneaker'] },
    { id: 'hem', name: '길이 줄이기', price: 5000, not: ['duvet', 'sneaker', 'padding'] }
  ],
  start_items: ['shirt', 'suit', 'dress', 'coat', 'padding'],
  maxItems: 30,
  pickups: [
    { id: 'drop', name: '직접 맡기기', price: 0 },
    { id: 'collect', name: '집으로 받으러 오기', price: 4000, freeOver: 30000 }
  ],
  stains: [
    { id: 'coffee', name: '커피', color: '#7A4A26', steps: ['문지르지 말고 마른 천으로 눌러 남은 물기를 뺍니다.', '중성 세제를 묻혀 뒤쪽에서 두드려 밀어냅니다.', '미지근한 물로 헹구고 남은 갈색은 산소계 표백제로 마무리합니다.'] },
    { id: 'oil', name: '기름', color: '#B58A2A', steps: ['가루를 뿌려 겉에 남은 기름을 먼저 흡수시킵니다.', '기름 성분을 녹이는 전용액을 묻혀 솔로 두드립니다.', '따뜻한 물에 세탁하고 마르기 전에 다시 확인합니다.'] },
    { id: 'pen', name: '볼펜', color: '#233A9E', steps: ['아래에 흰 천을 대고 잉크가 번지지 않게 둘레부터 적십니다.', '알코올 계열 약품으로 잉크를 아래 천에 옮깁니다.', '세제로 다시 빨아 약품과 잉크 자국을 씻어냅니다.'] },
    { id: 'sweat', name: '땀', color: '#C9B23E', steps: ['누런 부분을 찬물에 불려 단백질을 풀어 줍니다.', '효소 세제에 담가 둔 뒤 결을 따라 가볍게 비빕니다.', '그늘에서 말려 누런 자국이 다시 올라오는지 확인합니다.'] }
  ],
  route: [
    { title: '번호표 받기', text: '맡긴 옷에 번호표를 달고 보관증을 드립니다.' },
    { title: '살펴보기', text: '주머니, 단추, 얼룩 위치를 함께 확인합니다.' },
    { title: '세탁과 수선', text: '소재별로 나눠 빨고, 수선은 치수를 재서 진행합니다.' },
    { title: '다림질과 포장', text: '모양을 잡아 다린 뒤 비닐을 씌워 걸어 둡니다.' },
    { title: '찾아가기', text: '번호표를 보여 주시거나 댁으로 가져다 드립니다.' }
  ],
  repairs: [
    { id: 'hem', title: '바지 길이 줄이기', before: '밑단이 구두를 덮고 바닥에 끌립니다.', after: '원래 밑단 모양을 살려 복숭아뼈 아래로 맞춥니다.', price: 5000, image: '' },
    { id: 'button', title: '단추 달기', before: '단추가 떨어지고 실밥만 남았습니다.', after: '같은 크기의 단추를 골라 실기둥을 세워 답니다.', price: 1000, image: '' },
    { id: 'zipper', title: '지퍼 교체', before: '이빨이 벌어져 잠겨도 다시 열립니다.', after: '색과 길이를 맞춘 새 지퍼로 갈아 답니다.', price: 12000, image: '' }
  ],
  owner: {
    name: '박순영',
    role: '세탁소 주인',
    bio: '맡은 옷은 주머니 속과 단추부터 확인합니다. 빼기 어려운 얼룩은 먼저 말씀드리고, 수선은 입어 보신 뒤 표시한 자리에 맞춥니다.',
    image: ''
  }
};
