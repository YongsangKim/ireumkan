window.SHOP = {
  name: '밤자리',
  start: 'valley',
  startSite: 'f2',
  startMode: 'night',
  startPeople: 2,
  startNights: 1,
  startRentals: ['wood'],
  phone: '031-555-0139',
  address: '솔바람골 물길 88',
  way: '솔바람골 버스 정류장에서 차로 5분, 자리마다 차 한 대 주차',
  formUrl: '',
  hours: {
    월: ['10:00', '18:00'],
    화: ['10:00', '18:00'],
    수: ['10:00', '18:00'],
    목: ['10:00', '18:00'],
    금: ['09:00', '20:00'],
    토: ['09:00', '20:00'],
    일: ['09:00', '18:00']
  },
  photoNote: '사진은 예시입니다',
  themes: [
    { id: 'valley', name: '아침계곡' },
    { id: 'forest', name: '깊은숲' },
    { id: 'starlight', name: '별밤' }
  ],
  sites: [
    { id: 'f1', zone: '숲', name: '숲 1', max: 4, price: 55000, x: 118, y: 158, text: '소나무 그늘이 깊은 나무 데크 자리입니다.' },
    { id: 'f2', zone: '숲', name: '숲 2', max: 4, price: 60000, x: 218, y: 146, text: '숲 안쪽이라 조용하고 바람이 잔잔합니다.' },
    { id: 'f3', zone: '숲', name: '숲 3', max: 2, price: 45000, x: 158, y: 234, text: '둘이 머물기 알맞은 아담한 데크 자리입니다.' },
    { id: 'w1', zone: '물가', name: '물가 1', max: 4, price: 65000, x: 138, y: 294, text: '시냇물 소리가 바로 들리는 자갈 자리입니다.' },
    { id: 'w2', zone: '물가', name: '물가 2', max: 6, price: 75000, x: 286, y: 306, text: '가족이나 여럿이 쓰기 넉넉한 넓은 물가 자리입니다.' },
    { id: 'w3', zone: '물가', name: '물가 3', max: 4, price: 60000, x: 440, y: 288, text: '징검다리 옆 탁 트인 파쇄석 자리입니다.' },
    { id: 'h1', zone: '언덕', name: '언덕 1', max: 3, price: 65000, x: 446, y: 158, text: '하늘이 넓게 열려 밤하늘 보기에 좋은 잔디 자리입니다.' },
    { id: 'h2', zone: '언덕', name: '언덕 2', max: 6, price: 80000, x: 542, y: 212, text: '언덕 위 가장 넓은 자리로 큰 텐트도 여유롭습니다.' }
  ],
  rentals: [
    { id: 'tent', name: '텐트', price: 25000 },
    { id: 'pit', name: '화로', price: 15000 },
    { id: 'wood', name: '장작', price: 12000 }
  ],
  facilities: [
    { id: 'shower', title: '온수 샤워실과 개수대', text: '겨울에도 따뜻한 물이 나오며 자리에서 걸어서 2분 거리에 있습니다.', image: 'img/shower.jpg' },
    { id: 'fire', title: '화로와 장작 안내', text: '바닥 보호를 위해 화로대만 사용하며 밤 열한 시 이후에는 조용히 쉽니다.', image: 'img/fire.jpg' },
    { id: 'time', title: '입실과 퇴실 시각', text: '입실은 오후 두 시, 퇴실은 다음 날 오전 열한 시입니다.', image: 'img/time.jpg' }
  ]
};
