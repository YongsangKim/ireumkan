window.SHOP = {
  name: '한뼘',
  start: 'yellow',
  who: 'both',
  title: '길이를 맞추면\n가격이 나옵니다',
  phone: '02-555-0168',
  address: '서울 느티나무길 12, 2층',
  way: '느티나무역 3번 출구에서 걸어서 4분, 건물 뒤 한 대 주차',
  formUrl: '',
  hours: {
    월: null,
    화: ['11:00', '20:00'],
    수: ['11:00', '20:00'],
    목: ['11:00', '21:00'],
    금: ['11:00', '21:00'],
    토: ['10:00', '19:00'],
    일: ['10:00', '17:00']
  },
  lengths: ['턱선', '어깨', '가슴', '허리'],
  services: [
    { name: '커트', text: '두피와 숱을 먼저 보고 자릅니다.', prices: [35000, 38000, 42000, 45000], times: ['40분', '50분', '1시간', '1시간'] },
    { name: '염색', text: '뿌리부터 끝까지 한 색으로 물들입니다.', prices: [70000, 85000, 105000, 130000], times: ['1시간 30분', '2시간', '2시간 20분', '2시간 40분'] },
    { name: '펌', text: '굵기를 정한 뒤 열로 모양을 잡습니다.', prices: [90000, 115000, 145000, 180000], times: ['2시간', '2시간 30분', '3시간', '3시간 30분'] },
    { name: '두피 관리', text: '각질을 불려 씻고 식혀 줍니다.', prices: [50000], times: ['40분'] }
  ],
  men: {
    title: '스타일을 고르면\n가격이 나옵니다',
    styles: [
      { name: '페이드 컷', text: '옆과 뒤는 아주 짧게, 위로 갈수록 길게', art: 'fade' },
      { name: '투블럭', text: '옆은 짧게 밀고 윗머리로 덮는 머리', art: 'twoblock' },
      { name: '가르마 컷', text: '앞머리를 넘겨 이마가 보이는 머리', art: 'part' },
      { name: '내린 머리', text: '앞머리를 자연스럽게 내린 머리', art: 'down' },
      { name: '장발', text: '귀와 목덜미를 덮는 길이', art: 'long' }
    ],
    services: [
      { name: '커트', text: '두상과 가마를 먼저 보고 자릅니다.', prices: [35000, 30000, 30000, 30000, 38000], times: ['50분', '40분', '40분', '40분', '50분'] },
      { name: '펌', text: '커트까지 함께 합니다.', prices: [80000, 80000, 80000, 80000, 110000], times: ['1시간 40분', '1시간 40분', '1시간 40분', '1시간 40분', '2시간 20분'] },
      { name: '염색', text: '한 색으로 고르게 물들입니다.', prices: [60000, 60000, 60000, 60000, 85000], times: ['1시간 20분', '1시간 20분', '1시간 20분', '1시간 20분', '1시간 50분'] },
      { name: '두피 관리', text: '각질을 불려 씻고 식혀 줍니다.', prices: [50000], times: ['40분'] }
    ]
  },
  extras: [['앞머리 커트', 8000], ['뿌리 염색', 50000], ['드라이', 20000], ['초등학생 커트', 20000]],
  priceNote: '숱이 아주 많거나 많이 상한 머리는 상담한 뒤 금액을 정합니다.',
  looks: [
    { name: '앞머리 단발', service: '커트', length: '턱선', text: '턱에서 똑 떨어지는 길이', art: 'bob', image: 'img/bob.jpg' },
    { name: '레이어드 긴 머리', service: '커트', length: '가슴', text: '얼굴 옆을 따라 가볍게 층을 낸 머리', art: 'layer', image: 'img/layer.jpg' },
    { name: '굵은 구름 펌', service: '펌', length: '어깨', text: '말리기만 해도 부푸는 굵은 컬', art: 'cloud', image: 'img/cloud.jpg' },
    { name: '옆으로 넘긴 가르마', who: 'men', service: '커트', length: '가르마 컷', text: '옆은 붙이고 윗머리는 길게', art: 'short', image: 'img/slick.jpg' },
    { name: '먹색 생머리', service: '염색', length: '가슴', text: '푸른빛이 도는 검정', art: 'straight', image: 'img/straight.jpg' },
    { name: '내린 앞머리', who: 'men', service: '커트', length: '내린 머리', text: '눈썹에 닿게 자연스럽게 내린 머리', art: 'dandy', image: 'img/dandy.jpg' }
  ],
  people: [
    { name: '한서윤', role: '원장', text: '짧은 머리와 층 낸 커트를 주로 합니다.', days: '화 목 금 토', art: 'scissors', image: '' },
    { name: '도하준', role: '디자이너', text: '탈색 없이 밝히는 염색을 맡습니다.', days: '수 목 금 일', art: 'comb', image: '' },
    { name: '민재이', role: '디자이너', text: '굵은 펌과 두피 관리를 맡습니다.', days: '화 수 토 일', art: 'dryer', image: '' }
  ]
};
