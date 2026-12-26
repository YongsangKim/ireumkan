window.SHOP = {
  name: '물레방',
  start: 'celadon',
  startH: 12,
  startW: 11,
  phone: '02-555-0178',
  address: '서울 가마터길 42, 1층',
  way: '가마터길 버스 정류장에서 걸어서 3분, 공방 앞 두 대 주차',
  formUrl: '',
  photoNote: '사진은 예시입니다',
  hours: {
    월: null,
    화: ['11:00', '20:00'],
    수: ['11:00', '20:00'],
    목: ['11:00', '20:00'],
    금: ['11:00', '21:00'],
    토: ['10:00', '20:00'],
    일: ['10:00', '18:00']
  },
  themes: [
    { id: 'celadon', name: '청자' },
    { id: 'porcelain', name: '백토' },
    { id: 'blackglaze', name: '흑유' }
  ],
  presets: [
    { id: 'plate', label: '접시', h: 6, w: 20 },
    { id: 'bowl', label: '국그릇', h: 9, w: 16 },
    { id: 'mug', label: '머그컵', h: 12, w: 11 },
    { id: 'vase', label: '화병', h: 21, w: 9 }
  ],
  classes: [
    { id: 'plate', vessel: '넓은 접시', title: '접시 물레 원데이', price: 55000, minutes: 90, h: 6, w: 20, text: '낮고 넓게 흙을 펴서 파스타나 반찬을 담는 접시 한 점을 빚습니다.' },
    { id: 'bowl', vessel: '국그릇·볼', title: '식기 물레 원데이', price: 60000, minutes: 100, h: 9, w: 16, text: '손에 감기는 곡선을 살려 밥그릇이나 국그릇 한 점을 만듭니다.' },
    { id: 'mug', vessel: '손잡이 컵', title: '머그컵 물레 원데이', price: 55000, minutes: 90, h: 12, w: 11, text: '물레로 몸통을 올리고 굽 정리와 손잡이까지 마무리하는 기본 수업입니다.' },
    { id: 'vase', vessel: '긴 화병', title: '화병 물레 심화반', price: 75000, minutes: 120, h: 21, w: 9, text: '높게 흙을 끌어올리고 목을 좁혀 꽃 한 송이를 꽂는 화병을 빚습니다.' },
    { id: 'jar', vessel: '항아리', title: '항아리 물레 심화반', price: 85000, minutes: 150, h: 22, w: 20, text: '넉넉한 배와 부드러운 어깨 선을 살려 묵직한 항아리 한 점을 빚습니다.' }
  ],
  works: [
    { id: 'trim', title: '초벌 전 굽 깎기', text: '반건조된 그릇을 거꾸로 올려 바닥 굽을 단정하게 다듬습니다.', image: 'img/trim.jpg' },
    { id: 'glaze', title: '유약 입히기', text: '청자, 백토, 흑유 세 가지 유약 가운데 고른 색을 고르게 입힙니다.', image: 'img/glaze.jpg' },
    { id: 'kiln', title: '1250도 재벌 소성', text: '초벌과 재벌 두 차례 구워 약 3주 뒤 공방에서 찾거나 택배로 받습니다.', image: 'img/kiln.jpg' }
  ],
  maker: {
    name: '한도현 도예가',
    role: '물레 수업과 가마 소성 담당',
    image: '',
    text: '처음 물레에 앉는 분도 흙이 돌아가는 감각을 차분히 익힐 수 있도록 한 시간에 최대 네 분까지만 함께합니다. 빚은 그릇은 직접 굽을 다듬어 구워 드립니다.',
    facts: [
      ['흙', '국내산 백자토·산백토'],
      ['소성', '초벌 850도 · 재벌 1250도'],
      ['수령', '수업 후 약 3주 뒤 방문 또는 택배']
    ]
  }
};
