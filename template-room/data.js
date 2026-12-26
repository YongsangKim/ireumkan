window.SHOP = {
  name: '온벽',
  start: 'brick',
  phone: '02-555-0172',
  address: '서울 볕드는길 18, 1층',
  way: '볕드는길역 2번 출구에서 걸어서 6분, 견본책은 방문해서 볼 수 있습니다',
  formUrl: '',
  hours: {
    월: ['09:00', '18:00'],
    화: ['09:00', '18:00'],
    수: ['09:00', '18:00'],
    목: ['09:00', '18:00'],
    금: ['09:00', '18:00'],
    토: ['10:00', '15:00'],
    일: null
  },
  themes: [
    { id: 'brick', name: '붉은 벽돌', wall: 'terra', floor: 'oak' },
    { id: 'mint', name: '민트 회색', wall: 'mint', floor: 'oak' },
    { id: 'ink', name: '짙은 남색', wall: 'navy', floor: 'herring' }
  ],
  initialSize: '24',
  initialScope: 'both',
  walls: [
    { id: 'terra', name: '벽돌 민무늬', short: '벽돌', kind: 'plain', base: '#C7694A', accent: '#B95E40', rate: 46000, addDays: 0, note: '색 하나로 벽 전체를 덮는 합지' },
    { id: 'mint', name: '민트 민무늬', short: '민트', kind: 'plain', base: '#CBDDD5', accent: '#BBCFC6', rate: 46000, addDays: 0, note: '햇빛을 은은하게 되비추는 옅은 합지' },
    { id: 'navy', name: '남색 민무늬', short: '남색', kind: 'plain', base: '#25324F', accent: '#2E3D5E', rate: 49000, addDays: 0, note: '한쪽 벽에 포인트로 쓰기 좋은 짙은 합지' },
    { id: 'stripe', name: '버터 줄무늬', short: '줄무늬', kind: 'stripe', base: '#EBD7A8', accent: '#DCC084', rate: 54000, addDays: 0, note: '천장이 높아 보이는 세로 줄 실크' },
    { id: 'sprig', name: '풀잎 잔무늬', short: '잔무늬', kind: 'sprig', base: '#A8B494', accent: '#E8E6CE', rate: 58000, addDays: 0, note: '작은 잎이 반복되는 실크, 무늬 맞춤 시공' },
    { id: 'lime', name: '회벽 질감', short: '회벽', kind: 'plaster', base: '#E5DCCD', accent: '#A89A84', rate: 69000, addDays: 1, note: '흙손 자국처럼 얼룩진 두꺼운 실크' }
  ],
  floors: [
    { id: 'oak', name: '밝은 마루', kind: 'plank', colors: ['#D9AE74', '#CFA067', '#E1BA83', '#D4A86E'], line: '#8F6537', rate: 105000, addDays: 0, note: '참나무 색 강마루' },
    { id: 'walnut', name: '짙은 마루', kind: 'plank', colors: ['#6E452C', '#63391F', '#7A5034', '#5A351F'], line: '#2F1A0E', rate: 118000, addDays: 0, note: '호두나무 색 강마루' },
    { id: 'herring', name: '헤링본', kind: 'herring', colors: ['#BC8652', '#A97443', '#C9955F', '#B37E4C'], line: '#6B4423', rate: 152000, addDays: 1, note: '짧은 조각을 사선으로 맞물려 까는 마루' },
    { id: 'tile', name: '타일', kind: 'tile', colors: ['#D8D4CB', '#D1CDC3', '#DDD9D1', '#D4D0C7'], line: '#8D887E', rate: 164000, addDays: 1, note: '600각 무광 포세린' }
  ],
  sizes: [
    { id: '10', name: '10평', pyeong: 10, wallDays: 1, floorDays: 1 },
    { id: '18', name: '18평', pyeong: 18, wallDays: 1, floorDays: 1 },
    { id: '24', name: '24평', pyeong: 24, wallDays: 2, floorDays: 2 },
    { id: '32', name: '32평', pyeong: 32, wallDays: 2, floorDays: 3 }
  ],
  scopes: [
    { id: 'wall', name: '도배만', kind: '도배' },
    { id: 'floor', name: '바닥만', kind: '바닥' },
    { id: 'both', name: '둘 다', kind: '도배와 바닥' }
  ],
  priceNote: '견본 단가입니다. 현장을 보고 확정합니다.',
  photoNote: '사진은 예시입니다',
  compare: { beforeImage: '', afterImage: '' },
  steps: [
    { day: '1일째', art: 'strip', title: '뜯고 고르기', text: '낡은 벽지와 장판을 걷어 내고 벽의 금과 못 구멍을 메웁니다.', image: '' },
    { day: '2일째', art: 'base', title: '초배', text: '얇은 밑종이를 먼저 발라 벽 색과 요철이 비치지 않게 합니다.', image: '' },
    { day: '3일째', art: 'paper', title: '벽지 바르기', text: '창 쪽 벽부터 무늬를 맞춰 바르고 이음매를 눌러 줍니다.', image: '' },
    { day: '4일째', art: 'done', title: '바닥과 마무리', text: '바닥을 깔고 걸레받이를 두른 뒤 가구를 제자리에 놓습니다.', image: '' }
  ],
  leader: {
    name: '서은우',
    role: '현장 담당',
    bio: '견적을 본 사람이 공사 날에도 현장에 나옵니다. 벽지를 붙이기 전에 견본 조각을 벽에 대고 낮과 저녁 색을 함께 확인합니다.',
    image: ''
  }
};
