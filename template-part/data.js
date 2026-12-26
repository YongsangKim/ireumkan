window.SHOP = {
  name: '가르마 미용실',
  start: 'copper',
  who: 'both',
  title: '결부터\n보고 자릅니다',
  intro: '한 번에 한 분만 받는 1인 미용실입니다.',
  phone: '02-555-0142',
  address: '서울 은행나무길 27, 1층',
  way: '은행나무역 2번 출구에서 걸어서 6분, 골목 안쪽 붉은 벽돌 건물',
  formUrl: '',
  hours: {
    월: null,
    화: null,
    수: ['11:00', '20:00'],
    목: ['11:00', '20:00'],
    금: ['11:00', '21:00'],
    토: ['10:00', '18:00'],
    일: ['10:00', '17:00']
  },
  paints: ['dark', 'choco', 'copper', 'milktea', 'burgundy'],
  dyes: [
    { id: 'dark', name: '흑갈색', tone: [24, 38, 15], deep: '#1a100d' },
    { id: 'choco', name: '초콜릿', tone: [18, 52, 24], deep: '#2a130b' },
    { id: 'copper', name: '구리색', tone: [16, 72, 38], deep: '#3d1406' },
    { id: 'milktea', name: '밀크티', tone: [32, 40, 58], deep: '#3b2718' },
    { id: 'burgundy', name: '버건디', tone: [348, 58, 26], deep: '#2e0812' }
  ],
  dyeService: '염색',
  lengths: ['턱선', '어깨', '가슴', '허리'],
  services: [
    { name: '커트', text: '마른 결을 먼저 보고 자릅니다.', prices: [45000, 48000, 52000, 55000], times: ['50분', '1시간', '1시간', '1시간 10분'] },
    { name: '염색', text: '두피에 닿지 않게 한 올씩 바릅니다.', prices: [90000, 110000, 135000, 160000], times: ['1시간 50분', '2시간 10분', '2시간 40분', '3시간'] },
    { name: '펌', text: '상한 끝은 잘라 낸 뒤 말아 줍니다.', prices: [120000, 145000, 175000, 210000], times: ['2시간', '2시간 30분', '3시간', '3시간 30분'] },
    { name: '결 관리', text: '푸석한 머리에 단백질을 채웁니다.', prices: [60000], times: ['50분'] }
  ],
  men: {
    title: '결부터\n보고 자릅니다',
    styles: [
      { name: '페이드 컷', text: '옆과 뒤는 아주 짧게, 위로 갈수록 길게' },
      { name: '투블럭', text: '옆은 짧게 밀고 윗머리로 덮는 머리' },
      { name: '가르마 컷', text: '앞머리를 넘겨 이마가 보이는 머리' },
      { name: '내린 머리', text: '앞머리를 자연스럽게 내린 머리' },
      { name: '장발', text: '귀와 목덜미를 덮는 길이' }
    ],
    services: [
      { name: '커트', text: '두상과 가마를 먼저 보고 자릅니다.', prices: [42000, 37000, 37000, 37000, 45000], times: ['50분', '40분', '40분', '40분', '50분'] },
      { name: '펌', text: '커트까지 함께 합니다.', prices: [100000, 100000, 100000, 100000, 130000], times: ['1시간 40분', '1시간 40분', '1시간 40분', '1시간 40분', '2시간 20분'] },
      { name: '염색', text: '한 색으로 고르게 물들입니다.', prices: [75000, 75000, 75000, 75000, 100000], times: ['1시간 20분', '1시간 20분', '1시간 20분', '1시간 20분', '1시간 50분'] },
      { name: '결 관리', text: '푸석한 머리에 단백질을 채웁니다.', prices: [60000], times: ['40분'] }
    ]
  },
  extras: [['앞머리 커트', 10000], ['뿌리 염색', 65000], ['드라이', 25000], ['색 상담만', 10000]],
  priceNote: '탈색한 머리는 상태를 보고 상담한 뒤 금액을 정합니다.',
  looks: [
    { name: '옆으로 넘긴 단발', service: '커트', length: '턱선', text: '앞머리 없이 턱에 맞춘 단발', art: 'tassel', image: 'img/tassel.jpg' },
    { name: '흐르는 물결 펌', service: '펌', length: '가슴', text: '빗으면 풀리고 말리면 살아나는 물결', art: 'wave', image: 'img/wave.jpg' },
    { name: '낮은 올림머리', service: '커트', length: '어깨', text: '묶었을 때 옆선이 예쁜 길이', art: 'bun', image: 'img/bun.jpg' },
    { name: '먹색 생머리', service: '염색', length: '가슴', text: '푸른빛이 도는 검정', art: 'straight', image: 'img/straight.jpg' },
    { name: '가운데로 나눈 머리', who: 'men', service: '커트', length: '가르마 컷', text: '눈썹 옆으로 떨어지는 앞머리', art: 'center', image: 'img/center.jpg' },
    { name: '뒤로 넘긴 머리', who: 'men', service: '커트', length: '페이드 컷', text: '이마를 드러내고 결대로 넘긴 머리', art: 'slick', image: 'img/slick.jpg' }
  ],
  people: [
    { name: '윤해인', role: '원장', text: '머리마다 자라는 방향이 다릅니다. 처음 오시면 10분 동안 마른 머리를 빗으며 결부터 봅니다. 자르기 전에 길이와 금액을 먼저 말씀드립니다.', days: '수 목 금 토 일', art: 'comb', image: '' }
  ]
};
