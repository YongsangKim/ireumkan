window.SHOP = {
  name: '칸칸',
  start: 'hanji',
  startBox: 6,
  startPicked: ['spinach', 'lotus', 'pajeon', 'kimchi'],
  phone: '02-555-0154',
  address: '서울 장독길 27, 1층',
  way: '장독길 시장 입구 정류장에서 걸어서 2분, 가게 앞 잠시 정차 가능',
  formUrl: '',
  hours: {
    월: ['10:00', '19:30'],
    화: ['10:00', '19:30'],
    수: ['10:00', '19:30'],
    목: ['10:00', '19:30'],
    금: ['10:00', '19:30'],
    토: ['10:00', '18:00'],
    일: null
  },
  themes: [
    { id: 'hanji', name: '한지' },
    { id: 'bojagi', name: '보자기' },
    { id: 'dolsot', name: '돌솥' }
  ],
  boxes: [
    { count: 4, name: '4칸 도시락', cols: 2 },
    { count: 6, name: '6칸 도시락', cols: 3 },
    { count: 9, name: '9칸 도시락', cols: 3 }
  ],
  photoNote: '사진은 예시입니다',
  dishes: [
    { id: 'spinach', name: '시금치나물', kind: '나물', price: 3500, tags: [], text: '살짝 데친 시금치에 국간장과 참기름, 깨를 넣어 조물조물 무쳤습니다.', image: 'img/spinach.jpg' },
    { id: 'lotus', name: '연근조림', kind: '조림', price: 4500, tags: [], text: '아삭한 식감이 남도록 간장과 조청에 윤기 있게 졸였습니다.', image: 'img/lotus.jpg' },
    { id: 'pajeon', name: '애호박전', kind: '전', price: 4000, tags: [], text: '도톰하게 썬 애호박에 달걀물을 입혀 노릇하게 부쳤습니다.', image: 'img/pajeon.jpg' },
    { id: 'anchovy', name: '견과 멸치볶음', kind: '볶음', price: 5000, tags: ['견과류'], text: '바삭하게 볶은 잔멸치에 구운 호두와 아몬드를 함께 버무렸습니다.', image: 'img/anchovy.jpg' },
    { id: 'kimchi', name: '배추겉절이', kind: '김치', price: 4000, tags: ['매움'], text: '절인 알배추에 고춧가루와 멸치액젓 양념을 매일 새로 무칩니다.', image: 'img/kimchi.jpg' },
    { id: 'eggroll', name: '달걀말이', kind: '부침', price: 4500, tags: [], text: '다진 당근과 쪽파를 넣어 도톰하고 부드럽게 말아 썰었습니다.', image: 'img/eggroll.jpg' },
    { id: 'pork', name: '제육볶음', kind: '볶음', price: 6500, tags: ['매움'], text: '돼지 앞다리살을 고추장 양념에 재워 센 불에 빠르게 볶았습니다.', image: 'img/pork.jpg' },
    { id: 'quail', name: '메추리알 장조림', kind: '조림', price: 5000, tags: [], text: '껍질 깐 메추리알과 꽈리고추를 짭조름한 간장 육수에 졸였습니다.', image: 'img/quail.jpg' }
  ],
  kitchen: [
    { id: 'morning', title: '매일 오전 조리', text: '오전 아홉 시부터 나물, 전, 조림 순으로 그날 팔 분량만 만듭니다.', image: '' },
    { id: 'pack', title: '국물 새지 않는 밀폐 포장', text: '조림과 볶음도 국물이 흐르지 않게 단단히 닫히는 용기에 담아 드립니다.', image: '' },
    { id: 'label', title: '재료와 만든 날 표기', text: '뚜껑마다 만든 날짜와 매움·견과류 여부를 적어 안심하고 고르실 수 있습니다.', image: '' }
  ]
};
