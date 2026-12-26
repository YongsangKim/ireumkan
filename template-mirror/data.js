window.SHOP = {
  name: '거울앞',
  start: 'pink',
  who: 'both',
  title: '어떤 머리로 나갈까요?',
  phone: '02-555-0187',
  address: '서울 살구나무길 8, 1층',
  way: '살구나무역 1번 출구에서 걸어서 3분, 건너편 공영 주차장 이용',
  formUrl: '',
  hours: {
    월: ['11:00', '20:00'],
    화: null,
    수: ['11:00', '20:00'],
    목: ['11:00', '20:00'],
    금: ['11:00', '21:00'],
    토: ['10:00', '20:00'],
    일: ['11:00', '18:00']
  },
  paints: ['pink', 'mint', 'butter'],
  startJob: 0,
  lengths: ['짧은 머리', '중간 머리', '긴 머리'],
  services: [
    { name: '커트', text: '말리는 법까지 알려 드립니다.', prices: [35000, 38000, 45000], times: ['40분', '50분', '1시간'] },
    { name: '염색', text: '얼굴색에 맞는 색을 함께 고릅니다.', prices: [75000, 95000, 120000], times: ['1시간 30분', '2시간', '2시간 30분'] },
    { name: '펌', text: '굵기는 견본을 만져 보고 정합니다.', prices: [95000, 120000, 155000], times: ['2시간', '2시간 30분', '3시간'] },
    { name: '머리 손질', text: '약속 전에 말리고 모양을 잡습니다.', prices: [30000], times: ['30분'] }
  ],
  men: {
    title: '어떤 머리로 나갈까요?',
    styles: [
      { name: '페이드 컷', text: '옆과 뒤는 아주 짧게, 위로 갈수록 길게' },
      { name: '투블럭', text: '옆은 짧게 밀고 윗머리로 덮는 머리' },
      { name: '가르마 컷', text: '앞머리를 넘겨 이마가 보이는 머리' },
      { name: '내린 머리', text: '앞머리를 자연스럽게 내린 머리' },
      { name: '장발', text: '귀와 목덜미를 덮는 길이' }
    ],
    services: [
      { name: '커트', text: '두상과 가마를 먼저 보고 자릅니다.', prices: [35000, 30000, 30000, 30000, 38000], times: ['50분', '40분', '40분', '40분', '50분'] },
      { name: '펌', text: '커트까지 함께 합니다.', prices: [80000, 80000, 80000, 80000, 110000], times: ['1시간 40분', '1시간 40분', '1시간 40분', '1시간 40분', '2시간 20분'] },
      { name: '염색', text: '한 색으로 고르게 물들입니다.', prices: [60000, 60000, 60000, 60000, 85000], times: ['1시간 20분', '1시간 20분', '1시간 20분', '1시간 20분', '1시간 50분'] },
      { name: '머리 손질', text: '약속 전에 말리고 모양을 잡습니다.', prices: [30000], times: ['30분'] }
    ]
  },
  extras: [['앞머리 커트', 8000], ['뿌리 염색', 50000], ['올림머리', 60000], ['초등학생 커트', 22000]],
  priceNote: '머리를 이어 붙이거나 탈색한 머리는 상담한 뒤 금액을 정합니다.',
  looks: [
    { name: '앞머리 단발', service: '커트', length: '짧은 머리', text: '턱에서 똑 떨어지는 길이', art: 'bob', mirror: true, image: 'img/bob.jpg' },
    { name: '레이어드 긴 머리', service: '커트', length: '긴 머리', text: '얼굴 옆을 따라 가볍게 층을 낸 머리', art: 'layer', mirror: true, image: 'img/layer.jpg' },
    { name: '가벼운 숏컷', service: '커트', length: '짧은 머리', text: '옆은 붙이고 윗머리는 길게', art: 'short', mirror: true, image: 'img/short.jpg' },
    { name: '굵은 구름 펌', service: '펌', length: '중간 머리', text: '말리기만 해도 부푸는 굵은 컬', art: 'cloud', mirror: true, image: 'img/cloud.jpg' },
    { name: '옆을 올려 친 머리', who: 'men', service: '커트', length: '페이드 컷', text: '옆은 짧게, 위는 짧은 결을 살려', art: 'fade', mirror: true, image: 'img/fade.jpg' },
    { name: '투블럭 앞머리', who: 'men', service: '커트', length: '투블럭', text: '눈썹 위로 가볍게 내린 머리', art: 'dandy', mirror: true, image: 'img/dandy.jpg' },
    { name: '가운데 가르마', who: 'men', service: '커트', length: '가르마 컷', text: '눈썹 옆으로 떨어지는 앞머리', art: 'center', mirror: true, image: 'img/center.jpg' },
    { name: '폭신한 펌', who: 'men', service: '펌', length: '내린 머리', text: '손으로 털어 말리는 컬', art: 'mperm', mirror: true, image: 'img/mperm.jpg' },
    { name: '물결 펌', service: '펌', length: '긴 머리', text: '어깨 아래로 흐르는 굵은 물결', art: 'wave', image: 'img/wave.jpg' },
    { name: '올림머리', service: '머리 손질', length: '중간 머리', text: '잔머리를 남긴 가벼운 올림', art: 'bun', image: 'img/bun.jpg' },
    { name: '뒤로 넘긴 머리', who: 'men', service: '커트', length: '가르마 컷', text: '이마를 드러낸 단정한 머리', art: 'slick', image: 'img/slick.jpg' },
    { name: '옆으로 넘긴 단발', service: '커트', length: '짧은 머리', text: '앞머리 없이 옆으로 넘긴 단발', art: 'tassel', image: 'img/tassel.jpg' },
    { name: '남자 장발', who: 'men', service: '커트', length: '장발', text: '귀를 덮고 어깨 위에서 끝나는 길이', art: 'mlong', image: 'img/mlong.jpg' },
    { name: '먹색 생머리', service: '염색', length: '긴 머리', text: '푸른빛이 도는 검정', art: 'straight', image: 'img/straight.jpg' }
  ],
  people: [
    { name: '서지안', role: '원장', text: '단발과 숏컷을 주로 합니다.', days: '월 수 금 토', art: 'scissors', image: '' },
    { name: '오태리', role: '디자이너', text: '굵은 펌과 올림머리를 맡습니다.', days: '월 목 금 일', art: 'dryer', image: '' },
    { name: '강이든', role: '디자이너', text: '남자 커트와 펌을 맡습니다.', days: '수 목 토 일', art: 'comb', image: '' }
  ]
};
