window.SHOP = {
  name: '모락',
  start: 'matcha',
  phone: '02-555-0176',
  address: '서울 솔바람길 12, 1층',
  way: '솔바람 시장 버스 정류장에서 걸어서 5분, 골목 안 나무 대문',
  formUrl: '',
  hours: {
    월: null,
    화: ['11:00', '20:00'],
    수: ['11:00', '20:00'],
    목: ['11:00', '20:00'],
    금: ['11:00', '21:00'],
    토: ['10:30', '21:00'],
    일: ['10:30', '19:00']
  },
  themes: [
    { id: 'matcha', name: '말차 상보' },
    { id: 'porcelain', name: '백자 빛' },
    { id: 'persimmon', name: '익은 감' }
  ],
  brew: { min: 30, max: 300, step: 10, temps: [70, 80, 90, 100] },
  initialTea: 'green',
  initialTime: 40,
  initialTemp: 80,
  teas: [
    { id: 'green', name: '녹차', price: 7000, time: 90, temp: 70, grams: 3, ml: 150, color: ['#e9f0c8', '#b9cf55', '#8a8a1e'], taste: [2.4, 3.4, 4, 1.6], text: '어린 잎을 덖어 만든 차입니다. 풋콩 같은 향이 나고 끝에 단맛이 남습니다.', weak: '아직 옅습니다. 풋향만 살짝 납니다.', good: '풋콩 향과 단맛이 함께 납니다.', strong: '떫어집니다. 혀 양옆이 조이고 단맛이 가려집니다.' },
    { id: 'white', name: '백차', price: 9000, time: 150, temp: 80, grams: 3, ml: 150, color: ['#f6efd2', '#e6cd7c', '#bf9438'], taste: [1.4, 3.8, 3.6, 1.2], text: '솜털이 남은 싹을 그늘에서 말렸습니다. 마른 풀 향과 옅은 꿀 맛이 납니다.', weak: '아직 맹물에 가깝습니다. 솜털 싹은 천천히 풀립니다.', good: '마른 풀 향 뒤로 꿀 같은 단맛이 옵니다.', strong: '떫어집니다. 꿀 맛이 묻히고 입안이 마릅니다.' },
    { id: 'oolong', name: '청차', price: 9000, time: 120, temp: 90, grams: 5, ml: 150, color: ['#f4eac4', '#e0b243', '#a86c14'], taste: [2.2, 3, 4.6, 2.2], text: '동글게 말린 잎이 뜨거운 물에서 크게 펴집니다. 난초 같은 꽃향이 납니다.', weak: '잎이 아직 말려 있습니다. 향이 덜 열렸습니다.', good: '꽃향이 올라오고 뒷맛이 매끈합니다.', strong: '떫어집니다. 꽃향이 눌리고 혀끝이 까끌해집니다.' },
    { id: 'black', name: '홍차', price: 8000, time: 180, temp: 90, grams: 3, ml: 180, color: ['#f2c9a0', '#c4561f', '#6e230c'], taste: [3, 2.8, 3.8, 2.4], text: '잎을 끝까지 띄워 붉게 우러납니다. 말린 과일 향이 진합니다.', weak: '빛만 붉고 맛은 가볍습니다.', good: '말린 과일 향이 나고 맛이 묵직합니다.', strong: '떫어집니다. 입천장이 뻑뻑해지고 쓴맛이 남습니다.' },
    { id: 'flower', name: '말린 국화', price: 8000, time: 180, temp: 90, grams: 2, ml: 200, color: ['#f7f4cf', '#eedb48', '#b59a12'], taste: [1.2, 3.2, 4.4, 0.8], text: '작은 국화를 통째로 말렸습니다. 물속에서 다시 피어납니다.', weak: '꽃이 아직 덜 피었습니다.', good: '꽃이 활짝 피고 쌉싸래한 향 끝이 답니다.', strong: '쓴맛이 올라옵니다. 꽃향보다 풀 쓴맛이 앞섭니다.' },
    { id: 'barley', name: '보리', price: 6000, time: 240, temp: 100, grams: 8, ml: 300, color: ['#f1dcae', '#c28733', '#6f3e10'], taste: [0.7, 2.6, 2.4, 4.8], text: '통보리를 볶아 끓는 물에 우립니다. 누룽지처럼 구수합니다.', weak: '구수한 냄새만 나고 맛은 묽습니다.', good: '누룽지 같은 구수함이 가득합니다.', strong: '텁텁해집니다. 탄 맛이 섞여 뒤가 씁니다.' }
  ],
  snacks: [
    { id: 'yakgwa', name: '약과', price: 3000, count: '두 개', text: '밀가루 반죽을 기름에 지져 조청에 담갔습니다.' },
    { id: 'yanggaeng', name: '팥양갱', price: 3500, count: '세 쪽', text: '팥앙금을 한천으로 굳혔습니다.' },
    { id: 'gotgam', name: '곶감말이', price: 4500, count: '세 쪽', text: '곶감에 호두를 넣고 말아 썰었습니다.' }
  ],
  initialSnacks: ['yakgwa'],
  people: { min: 1, max: 6, initial: 2 },
  seats: [
    { id: 'window', name: '창가', max: 2, price: 0, minutes: 60, text: '골목이 보이는 긴 탁자에 나란히 앉습니다.', image: '' },
    { id: 'room', name: '좌식 방', max: 6, price: 6000, minutes: 100, text: '신발을 벗고 앉는 방 한 칸을 따로 씁니다.', image: '' },
    { id: 'yard', name: '마당', max: 4, price: 0, minutes: 80, text: '자갈 마당의 평상에 앉습니다. 비가 오면 안으로 옮깁니다.', image: '' }
  ],
  initialSeat: 'window',
  snackMinutes: 10,
  home: {
    steps: [
      '끓인 물을 숙우에 옮겨 알맞은 온도까지 식힙니다.',
      '데운 주전자에 잎을 넣고 물을 붓습니다.',
      '알맞은 시간이 되면 마지막 방울까지 따라 냅니다.'
    ],
    again: 30
  },
  leafShop: [
    { tea: 'green', grams: 50, price: 18000 },
    { tea: 'white', grams: 40, price: 24000 },
    { tea: 'oolong', grams: 50, price: 22000 },
    { tea: 'black', grams: 50, price: 16000 },
    { tea: 'flower', grams: 20, price: 14000 },
    { tea: 'barley', grams: 300, price: 9000 }
  ],
  classes: [
    { title: '처음 우려 보기', day: '둘째, 넷째 화요일 저녁 7시', minutes: 90, price: 35000, seats: 6, text: '온도와 시간을 바꿔 같은 잎을 세 번 우려 맛을 견줍니다.' },
    { title: '여섯 가지 견주기', day: '매주 토요일 오전 10시 30분', minutes: 120, price: 48000, seats: 6, text: '여섯 가지를 나란히 우려 빛과 향을 적어 봅니다.' }
  ],
  owner: {
    name: '윤서담',
    role: '찻집 주인',
    bio: '손님이 고른 잎을 그 자리에서 저울에 달아 우립니다. 첫 잔은 직접 따라 드리고, 두 번째부터는 우리는 법을 알려 드립니다.',
    image: ''
  },
  kinds: ['자리 예약', '찻자리 수업', '찻잎 주문', '그 밖의 문의']
};
