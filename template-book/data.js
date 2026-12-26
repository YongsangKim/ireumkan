window.SHOP = {
  name: '밑줄',
  start: 'forest',
  phone: '02-555-0162',
  address: '서울 느티나무길 17, 1층',
  way: '느티나무길 버스 정류장에서 걸어서 2분, 초록 문 안쪽',
  formUrl: '',
  hours: {
    월: null,
    화: ['12:00', '21:00'],
    수: ['12:00', '21:00'],
    목: ['12:00', '21:00'],
    금: ['12:00', '22:00'],
    토: ['11:00', '21:00'],
    일: ['11:00', '18:00']
  },
  themes: [
    { id: 'forest', name: '숲 책장' },
    { id: 'noon', name: '한낮 책장' },
    { id: 'midnight', name: '한밤 책장' }
  ],
  initialBook: 'weather',
  maxBooks: 5,
  moods: [
    { id: 'sleep', name: '잠이 안 올 때' },
    { id: 'laugh', name: '웃고 싶을 때' },
    { id: 'far', name: '멀리 가고 싶을 때' },
    { id: 'learn', name: '배우고 싶을 때' },
    { id: 'gift', name: '선물할 때' }
  ],
  books: [
    { id: 'weather', title: '이불 속 기상청', author: '문해온', price: 14000, moods: ['sleep'], color: '#2f4a63', ink: '#f6efdc', art: 'moon', lines: ['잠들지 못하는 사람이 창밖 날씨를 밤마다 받아 적습니다.', '새벽 세 시의 바람 소리를 설명하는 대목에서 눈이 감깁니다.'], mark: '밤마다 받아 적습니다', image: '' },
    { id: 'goat', title: '우리 팀장은 염소', author: '서다온', price: 15000, moods: ['laugh'], color: '#d9a32b', ink: '#231a08', art: 'goat', lines: ['어느 월요일, 새로 온 팀장이 결재 서류를 먹기 시작합니다.', '아무도 놀라지 않는 회의 장면이 가장 웃깁니다.'], mark: '결재 서류를 먹기 시작합니다', image: '' },
    { id: 'island', title: '섬에서 온 시간표', author: '차윤슬', price: 16500, moods: ['far'], color: '#1f6a6b', ink: '#f7f1e1', art: 'boat', lines: ['하루에 배가 두 번 뜨는 섬에서 한 계절을 지낸 기록입니다.', '배를 놓친 날에만 할 수 있는 일들이 차례로 적혀 있습니다.'], mark: '배를 놓친 날에만', image: '' },
    { id: 'stone', title: '돌멩이의 나이', author: '모가람', price: 18000, moods: ['learn'], color: '#d8cfbb', ink: '#2a241a', art: 'stone', lines: ['길에서 주운 돌 하나로 땅의 긴 시간을 읽는 법을 알려 줍니다.', '책을 덮으면 발밑의 색과 줄무늬를 먼저 보게 됩니다.'], mark: '땅의 긴 시간을 읽는 법', image: '' },
    { id: 'noodle', title: '느린 국수의 밤', author: '류새벽', price: 13500, moods: ['sleep', 'gift'], color: '#8c3b2e', ink: '#fbf0dc', art: 'bowl', lines: ['늦게 문을 여는 국숫집에 손님이 한 사람씩 들어옵니다.', '국물이 끓는 소리처럼 이야기가 낮고 천천히 흘러갑니다.'], mark: '낮고 천천히 흘러갑니다', image: '' },
    { id: 'sock', title: '양말 실종 보고서', author: '한도담', price: 12500, moods: ['laugh'], color: '#e7dcc4', ink: '#8a2a1e', art: 'sock', lines: ['짝 잃은 양말 서른 켤레의 행방을 한 식구가 진지하게 추적합니다.', '세탁기를 심문하는 대목은 소리 내어 읽게 됩니다.'], mark: '세탁기를 심문하는 대목', image: '' },
    { id: 'desert', title: '낙타 없는 사막', author: '기은솔', price: 17000, moods: ['far'], color: '#b9652c', ink: '#190d04', art: 'dune', lines: ['길을 잘못 든 여행자가 모래 마을에서 열흘을 머뭅니다.', '해 질 무렵 모래 색이 바뀌는 묘사가 오래 남습니다.'], mark: '모래 색이 바뀌는 묘사', image: '' },
    { id: 'kitchen', title: '부엌의 물리 시간', author: '연서후', price: 19000, moods: ['learn'], color: '#35523a', ink: '#f3ecd8', art: 'pot', lines: ['밥이 뜸 드는 까닭부터 얼음이 갈라지는 까닭까지 냄비 앞에서 풀어 줍니다.', '식 하나 없이도 고개가 끄덕여집니다.'], mark: '냄비 앞에서 풀어 줍니다', image: '' },
    { id: 'snail', title: '달팽이 우체부', author: '탁누리', price: 13000, moods: ['sleep', 'far'], color: '#c9d3c2', ink: '#203223', art: 'snail', lines: ['편지 한 통을 일 년 걸려 배달하는 달팽이의 길을 따라갑니다.', '한 장에 한 걸음이라 잠들기 전에 두세 장이면 충분합니다.'], mark: '한 장에 한 걸음', image: '' },
    { id: 'remote', title: '엄마의 리모컨', author: '설이안', price: 14500, moods: ['laugh', 'gift'], color: '#5b3355', ink: '#f8ecd9', art: 'remote', lines: ['거실의 주도권을 두고 삼 대가 벌이는 조용한 싸움입니다.', '마지막 장을 읽고 나면 집에 전화를 걸고 싶어집니다.'], mark: '집에 전화를 걸고 싶어집니다', image: '' },
    { id: 'bread', title: '북쪽 끝 빵 지도', author: '반지호', price: 18500, moods: ['far'], color: '#23395d', ink: '#f4e7c6', art: 'bread', lines: ['추운 마을의 빵집을 하나씩 걸어서 이어 그린 여행기입니다.', '갓 구운 냄새를 따라 골목을 도는 손그림 지도가 들어 있습니다.'], mark: '손그림 지도가 들어 있습니다', image: '' },
    { id: 'bird', title: '새 이름 배우기', author: '옥하랑', price: 17500, moods: ['learn', 'sleep'], color: '#86a3a0', ink: '#10201f', art: 'bird', lines: ['동네에서 흔히 마주치는 새 스무 마리의 이름과 울음을 익힙니다.', '한 마리씩 읽다 보면 아침 소리가 다르게 들립니다.'], mark: '아침 소리가 다르게 들립니다', image: '' },
    { id: 'window', title: '열두 달의 창문', author: '나보늬', price: 21000, moods: ['gift'], color: '#a8323a', ink: '#fff3df', art: 'window', lines: ['한 창문에서 내다본 열두 달을 그림과 짧은 글로 담았습니다.', '받는 사람의 생일이 있는 달부터 펼쳐 보게 됩니다.'], mark: '생일이 있는 달부터', image: '' },
    { id: 'pot', title: '너의 첫 화분', author: '제여울', price: 16000, moods: ['gift', 'learn'], color: '#efe6cf', ink: '#2c4a2b', art: 'sprout', lines: ['물 주기를 자주 잊는 사람을 위한 다정한 안내서입니다.', '시든 잎을 보고도 포기하지 않는 법을 그림으로 보여 줍니다.'], mark: '포기하지 않는 법', image: '' }
  ],
  wraps: [
    { id: 'plain', name: '그냥', price: 0 },
    { id: 'gift', name: '선물 포장', price: 2000 },
    { id: 'card', name: '손글씨 카드', price: 1500 }
  ],
  ways: [
    { id: 'shop', name: '가게에서', price: 0 },
    { id: 'post', name: '우편', price: 3500 }
  ],
  monthly: {
    picks: ['island', 'weather', 'pot'],
    note: '이번 달에는 천천히 읽기 좋은 세 권을 골랐습니다.'
  },
  meetings: [
    { week: 1, day: '목', time: '19:30', name: '소리 내어 읽는 밤', price: 8000, seats: 8, text: '한 쪽씩 돌아가며 소리 내어 읽습니다. 책은 가게에 준비해 둡니다.' },
    { week: 2, day: '토', time: '14:00', name: '첫 문장 쓰기', price: 15000, seats: 6, text: '마음에 든 책의 첫 문장을 빌려 내 이야기를 한 쪽 씁니다.' },
    { week: 3, day: '금', time: '20:00', name: '조용히 읽는 시간', price: 5000, seats: 12, text: '말없이 한 시간 읽고, 원하는 사람만 읽은 것을 나눕니다.' }
  ],
  keeper: {
    name: '윤소담',
    role: '책방 주인',
    text: '들여놓은 책은 먼저 읽고 꽂습니다. 어떤 책을 찾는지 모르겠으면 요즘 어떤 하루를 보내는지 들려주세요.',
    image: ''
  }
};
