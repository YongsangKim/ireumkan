window.SHOP = {
  name: '덧댐',
  start: 'denim',
  phone: '010-0000-0000',
  address: '견본시 바늘길 12, 1층',
  way: '견본 정류장에서 걸어서 3분. 큰 옷은 오시기 전에 전화해 주세요.',
  formUrl: '',
  hours: {
    월: ['10:00', '19:00'],
    화: ['10:00', '19:00'],
    수: ['10:00', '19:00'],
    목: ['10:00', '19:00'],
    금: ['10:00', '19:00'],
    토: ['11:00', '16:00'],
    일: null
  },
  themes: [
    { id: 'denim', name: '데님', a: '#1e3150', b: '#f0a53a' },
    { id: 'wool', name: '양모', a: '#e6dccb', b: '#8f3326' },
    { id: 'chalk', name: '초크', a: '#2b3034', b: '#a5dbec' }
  ],
  title: ['어디를', '고칠까요?'],
  lead: '옷을 고르고, 고치고 싶은 곳의 꼬리표를 눌러 보세요.',
  rushRate: 0.5,
  noRush: ['coat.lining'],
  example: ['pants.hem', 'pants.tear'],
  note: '견본 금액입니다. 옷감과 상태에 따라 달라질 수 있습니다.',
  garments: [
    { id: 'pants', name: '바지', items: [
      { id: 'hem', name: '기장 줄이기', price: 7000, days: 2 },
      { id: 'waist', name: '허리 줄이기', price: 12000, days: 2 },
      { id: 'zip', name: '지퍼 바꾸기', price: 13000, days: 2 },
      { id: 'tear', name: '터진 곳 꿰매기', price: 6000, days: 2 }
    ] },
    { id: 'shirt', name: '셔츠', items: [
      { id: 'sleeve', name: '소매 줄이기', price: 9000, days: 2 },
      { id: 'body', name: '품 줄이기', price: 14000, days: 2 },
      { id: 'button', name: '단추 달기', price: 3000, days: 2 },
      { id: 'collar', name: '깃 뒤집기', price: 12000, days: 2 }
    ] },
    { id: 'coat', name: '코트', items: [
      { id: 'sleeve', name: '소매 줄이기', price: 22000, days: 4 },
      { id: 'lining', name: '안감 바꾸기', price: 70000, days: 7 },
      { id: 'button', name: '단추 달기', price: 3000, days: 2 },
      { id: 'body', name: '품 줄이기', price: 35000, days: 4 }
    ] },
    { id: 'skirt', name: '치마', items: [
      { id: 'hem', name: '기장 줄이기', price: 7000, days: 2 },
      { id: 'waist', name: '허리 줄이기', price: 12000, days: 2 },
      { id: 'zip', name: '지퍼 바꾸기', price: 13000, days: 2 },
      { id: 'tear', name: '터진 곳 꿰매기', price: 6000, days: 2 }
    ] }
  ],
  compare: [
    { id: 'knee', title: '무릎 터짐', text: '안쪽에 천을 덧대고 결을 따라 여러 번 박아 올이 더 풀리지 않게 합니다.', before: '', image: '' },
    { id: 'lining', title: '코트 안감', text: '해진 안감을 뜯어내 본을 뜨고, 같은 모양으로 새 안감을 달아 드립니다.', before: '', image: '' },
    { id: 'hem', title: '바지 기장', text: '신던 신발에 맞춰 밑단이 접히지 않는 길이로 줄입니다.', before: '', image: '' }
  ],
  measures: [
    { id: 'leg', name: '바지 기장', text: '평소 신는 신발을 신고 곧게 선 뒤, 밑단을 안으로 접어 마음에 드는 길이를 만듭니다. 접어 올린 만큼이 줄일 길이입니다.' },
    { id: 'arm', name: '소매', text: '팔을 자연스럽게 내리고 소매 끝이 손목뼈를 얼마나 지나는지 잽니다. 양쪽을 따로 재 주세요.' },
    { id: 'belly', name: '허리', text: '바지를 입고 단추를 잠근 뒤 뒤쪽 가운데를 손으로 잡아 모읍니다. 잡힌 천 두 겹의 폭을 더하면 줄일 길이입니다.' }
  ],
  fabrics: [
    { id: 'denim', name: '데님', can: '기장, 허리, 터진 곳 덧대기, 지퍼 바꾸기', look: '물 빠진 원래 밑단을 살릴지 먼저 정합니다. 늘어나는 실이 섞였는지도 봅니다.', image: '' },
    { id: 'wool', name: '모직', can: '소매, 품, 안감 바꾸기, 단추 달기', look: '안쪽에 남은 천의 여유를 봅니다. 오래 접힌 자리는 자국이 남을 수 있습니다.', image: '' },
    { id: 'knit', name: '니트', can: '풀린 올 잡기, 팔꿈치 덧대기, 소매 끝 손보기', look: '잘라서 줄이면 올이 풀리기 쉽습니다. 실 굵기와 색을 맞출 수 있는지 봅니다.', image: '' },
    { id: 'leather', name: '가죽', can: '지퍼 바꾸기, 안감 바꾸기, 단추 달기', look: '한 번 난 바늘구멍은 남습니다. 길이 줄이기는 옷을 보고 정합니다.', image: '' },
    { id: 'thin', name: '얇은 옷감', can: '밑단, 터진 솔기 꿰매기', look: '바늘 자국과 올 당김이 생기기 쉬워 안 보이는 곳에 먼저 박아 봅니다.', image: '' }
  ],
  steps: [
    { id: 'check', name: '받아 확인', text: '옷을 함께 펼쳐 고칠 곳과 옷감, 얼룩을 확인하고 금액과 날짜를 말씀드립니다.' },
    { id: 'baste', name: '시침', text: '초크로 선을 긋고 시침핀으로 잡습니다. 입어 보실 수 있으면 이때 확인합니다.' },
    { id: 'sew', name: '박음질', text: '원래 실과 가까운 색과 굵기를 골라 땀 길이를 맞춰 박습니다.' },
    { id: 'iron', name: '다림질', text: '솔기를 눌러 펴고 남은 실과 초크 자국을 정리합니다.' },
    { id: 'return', name: '돌려드림', text: '고친 자리를 함께 보고, 다르게 느껴지는 곳은 말씀해 주시면 다시 봅니다.' }
  ],
  person: { name: '윤미정', role: '고치는 사람', bio: '옷을 자르기 전에 시침부터 하고, 줄일 길이가 애매하면 조금 덜 줄이는 쪽을 권합니다. 잘라 낸 천은 버리지 않고 옷과 함께 돌려드립니다. 고치기 어려운 옷은 맡기 전에 그렇게 말씀드립니다.', image: '' }
};
