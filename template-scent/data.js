window.SHOP = {
  name: '잔향실',
  start: 'amber',
  phone: '02-555-0176',
  address: '서울 느린볕길 18, 2층',
  way: '느린볕역 2번 출구에서 걸어서 5분, 1층 서점 옆 계단으로 올라옵니다',
  formUrl: '',
  hours: {
    월: null,
    화: ['11:00', '20:00'],
    수: ['11:00', '20:00'],
    목: ['11:00', '21:00'],
    금: ['11:00', '21:00'],
    토: ['10:00', '19:00'],
    일: ['10:00', '18:00']
  },
  themes: [
    { id: 'amber', name: '호박색 병' },
    { id: 'fig', name: '무화과 잎' },
    { id: 'salt', name: '소금 바람' }
  ],
  groups: [
    { id: 'top', name: '처음 향', hold: '뿌리고 15분 안팎', note: '가장 먼저 코에 닿고 가장 빨리 날아갑니다.' },
    { id: 'heart', name: '가운데 향', hold: '30분에서 3시간', note: '처음 향이 걷힌 뒤 배합의 중심이 됩니다.' },
    { id: 'base', name: '끝 향', hold: '4시간 넘게', note: '천천히 날아가며 살갗과 옷에 오래 머뭅니다.' }
  ],
  ingredients: [
    { id: 'peel', group: 'top', name: '귤껍질', color: '#ec9a22', art: 'peel', phrase: '귤껍질을 벗길 때 튀는 새콤함으로 시작해', plant: '귤나무 열매의 겉껍질', text: '껍질을 눌러 짜서 기름을 얻습니다. 밝고 새콤하며 오래가지 않아 다른 원료의 첫인상을 엽니다.' },
    { id: 'pepper', group: 'top', name: '후추', color: '#8d6a4a', art: 'pepper', phrase: '갓 갈아 낸 후추의 톡 쏘는 기운으로 시작해', plant: '후추 덩굴의 덜 익은 열매', text: '말린 열매를 증류합니다. 매운맛보다 마른 나무 같은 따뜻함이 앞서고, 달콤한 원료를 또렷하게 잡아 줍니다.' },
    { id: 'figleaf', group: 'top', name: '무화과잎', color: '#86a446', art: 'figleaf', phrase: '비벼 놓은 무화과잎의 풋풋한 초록 냄새로 시작해', plant: '무화과나무의 넓은 잎', text: '잎을 비비면 나는 우유 같고 풋풋한 냄새를 옮긴 원료입니다. 여름 그늘 같은 인상을 줍니다.' },
    { id: 'rose', group: 'heart', name: '장미', color: '#cf4f68', art: 'rose', phrase: '막 벌어진 장미 꽃잎의 달큰함이 가운데를 채우고', plant: '장미의 꽃잎', text: '꽃잎을 증류하거나 용매로 뽑습니다. 달큰하면서 살짝 새콤해 가운데를 넓게 채웁니다.' },
    { id: 'tea', group: 'heart', name: '홍차', color: '#a8481f', art: 'tea', phrase: '오래 우린 홍차의 떫은 온기가 가운데를 채우고', plant: '차나무의 발효한 잎', text: '발효한 찻잎에서 뽑습니다. 떫고 구수해서 꽃이나 과일의 단맛을 눌러 줍니다.' },
    { id: 'seasalt', group: 'heart', name: '소금', color: '#8fbcc4', art: 'salt', phrase: '바닷가 바위에 말라붙은 소금기가 가운데를 채우고', plant: '소금 냄새를 흉내 낸 배합 원료', text: '소금 자체는 냄새가 거의 없어 바닷바람과 젖은 돌을 닮은 원료를 섞어 만듭니다. 배합을 가볍게 띄워 줍니다.' },
    { id: 'cedar', group: 'base', name: '삼나무', color: '#9a5b33', art: 'cedar', phrase: '끝에는 연필을 깎은 듯한 삼나무 냄새가 오래갑니다', plant: '삼나무의 속나무', text: '톱밥과 나뭇조각을 증류합니다. 마르고 곧은 나무 냄새로 배합의 뼈대가 됩니다.' },
    { id: 'leather', group: 'base', name: '가죽', color: '#5c2f24', art: 'leather', phrase: '끝에는 손때 묻은 가죽 가방 같은 묵직함이 오래갑니다', plant: '가죽 냄새를 흉내 낸 배합 원료', text: '동물 원료 없이 나무 타르와 합성 원료로 만듭니다. 그을린 듯 묵직해서 조금만 넣습니다.' },
    { id: 'vanilla', group: 'base', name: '바닐라', color: '#d9ab5c', art: 'vanilla', phrase: '끝에는 긁어 낸 바닐라 씨앗의 포근한 단내가 오래갑니다', plant: '바닐라 난초의 꼬투리', text: '발효해 말린 꼬투리에서 뽑습니다. 포근하고 달아서 거친 모서리를 둥글게 합니다.' }
  ],
  initialPick: ['peel', 'rose', 'cedar'],
  initialRatio: [3, 4, 3],
  products: [
    { id: 'p30', name: '향수 30ml', price: 55000, min: 90, level: 252, art: 'perfume', note: '병에 담아 당일에 가져갑니다. 2주 두었다가 쓰면 좋습니다.' },
    { id: 'p50', name: '향수 50ml', price: 75000, min: 100, level: 206, art: 'tall', note: '30ml와 같은 순서이며 용량만 늘립니다.' },
    { id: 'candle', name: '향초', price: 45000, min: 120, level: 230, art: 'candle', note: '콩 왁스에 섞어 붓고 하루 굳힌 뒤 찾아갑니다.' },
    { id: 'diffuser', name: '방향제', price: 40000, min: 80, level: 238, art: 'diffuser', note: '갈대 막대를 꽂는 150ml 병입니다. 당일에 가져갑니다.' }
  ],
  initialProduct: 'p30',
  people: { min: 1, max: 6, initial: 2, extraFrom: 4, extraMin: 20 },
  steps: [
    { at: 0, title: '원료 맡아 보기', text: '종이 시향지에 원료를 하나씩 묻혀 맡고 좋아하는 것에 표시합니다.' },
    { at: 25, title: '세 가지 고르기', text: '처음, 가운데, 끝에서 하나씩 골라 시향지를 겹쳐 흔들어 봅니다.' },
    { at: 50, title: '비율 시험', text: '방울 수를 바꿔 작은 병 셋을 만들고 적어 둡니다.' },
    { at: 80, title: '본 병에 섞기', text: '고른 비율을 저울로 달아 본 병에 담고 천천히 흔듭니다.' },
    { at: 105, title: '이름 붙이고 포장', text: '향 이름을 적은 이름표를 붙이고 배합표를 함께 넣습니다.' }
  ],
  gifts: [
    { name: '시향지 묶음 상자', price: 12000, art: 'strips', text: '고른 원료 세 가지의 시향지와 배합표를 담습니다.' },
    { name: '향수 30ml 선물', price: 62000, art: 'perfume', text: '적어 주신 배합이나 조향사가 고른 배합을 포장해 보냅니다.' },
    { name: '향초 두 개 상자', price: 68000, art: 'candles', text: '같은 배합의 작은 향초 두 개를 나무 상자에 담습니다.' }
  ],
  group: { min: 7, max: 16, price: 40000, text: '회사, 동아리, 가족 모임은 7명부터 시간을 따로 잡습니다. 방문 수업은 원료 상자를 들고 찾아갑니다.' },
  perfumer: {
    name: '윤서하',
    role: '조향사',
    bio: '원료를 직접 맡아 보고 방울 수를 적는 방식으로 수업합니다. 정해진 정답 대신 손님이 고른 비율을 배합표에 남겨, 다시 만들 수 있게 해 드립니다.',
    image: ''
  }
};
