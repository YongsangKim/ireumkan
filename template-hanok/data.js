window.SHOP = {
  name: '마루끝',
  start: 'dawn',
  phone: '02-555-0149',
  address: '솔고개 돌담길 14',
  way: '솔고개 정류장에서 돌담을 따라 걸어서 7분, 마당 앞 두 대 주차',
  formUrl: '',
  hours: {
    월: ['09:00', '21:00'],
    화: null,
    수: ['09:00', '21:00'],
    목: ['09:00', '21:00'],
    금: ['09:00', '22:00'],
    토: ['09:00', '22:00'],
    일: ['09:00', '20:00']
  },
  themes: [
    { id: 'dawn', name: '창호지' },
    { id: 'pine', name: '솔잎' },
    { id: 'ink', name: '등불' }
  ],
  initialSeason: 'autumn',
  initialHour: 16,
  initialRoom: 'gam',
  initialNights: 1,
  initialPeople: 2,
  initialBreakfast: true,
  seasons: [
    { id: 'spring', name: '봄', rate: 1.15, note: '3~5월 성수기' },
    { id: 'summer', name: '여름', rate: 1, note: '6~8월 평소 값' },
    { id: 'autumn', name: '가을', rate: 1.2, note: '9~11월 성수기' },
    { id: 'winter', name: '겨울', rate: 1, note: '12~2월 평소 값' }
  ],
  extraPerson: 25000,
  rooms: [
    { id: 'byeot', name: '볕방', size: '2.5평', base: 2, max: 2, price: 90000, text: '아침 해가 가장 먼저 드는 작은 온돌방입니다. 요와 이불 두 채, 낮은 책상이 있습니다.', image: '' },
    { id: 'gam', name: '감나무방', size: '4평', base: 2, max: 3, price: 130000, text: '문을 열면 감나무가 정면에 보입니다. 앞마루가 넓어 둘이 앉아 차를 마시기 좋습니다.', image: '' },
    { id: 'sarang', name: '큰사랑', size: '6평', base: 3, max: 5, price: 190000, text: '두 칸을 터서 쓰는 방입니다. 다섯 식구가 나란히 눕고도 상을 펼 자리가 남습니다.', image: '' }
  ],
  breakfast: {
    price: 12000,
    time: '아침 8시에서 9시 사이',
    dishes: [
      { name: '솥밥', text: '아침에 안친 쌀밥을 작은 솥째 냅니다.' },
      { name: '된장국', text: '장독에서 뜬 된장에 두부와 애호박을 넣습니다.' },
      { name: '계란찜', text: '뚝배기에 폭신하게 쪄냅니다.' },
      { name: '나물', text: '그 철에 나는 것으로 두 가지를 무칩니다.' },
      { name: '김치', text: '겨울에 담가 묵힌 배추김치입니다.' },
      { name: '구운 김', text: '들기름을 발라 살짝 구웠습니다.' }
    ]
  },
  day: [
    { hour: 8, name: '아침상', text: '방 앞 마루로 상을 들여 드립니다.' },
    { hour: 11, name: '나가는 시간', text: '짐은 오후 2시까지 맡아 드립니다.' },
    { hour: 15, name: '들어오는 시간', text: '방을 데워 두고 기다립니다.' },
    { hour: 18, name: '장작불', text: '겨울에는 아궁이에 불을 넣는 것을 구경할 수 있습니다.' },
    { hour: 22, name: '조용한 밤', text: '마당 불을 끄고 말소리를 낮춥니다.' }
  ],
  promises: [
    { title: '짐', text: '바퀴 달린 가방은 마당에서 들고 옮겨 주세요. 마루에는 신을 벗고 오릅니다.' },
    { title: '불', text: '방 안에서는 초와 조리 기구를 쓰지 않습니다. 흡연은 대문 밖에서 합니다.' },
    { title: '소리', text: '밤 10시 뒤에는 말소리를 낮춰 주세요. 담 너머에 이웃이 삽니다.' }
  ],
  host: {
    name: '윤서경',
    role: '집주인',
    bio: '안채에 살면서 아침상을 차리고 방에 불을 넣습니다. 문고리가 뻑뻑하거나 이불이 더 필요하면 마당에서 불러 주세요.',
    image: ''
  }
};
