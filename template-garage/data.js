window.SHOP = {
  name: '시동',
  start: 'floor',
  phone: '02-555-0163',
  address: '서울 바람개비로 52, 1층',
  way: '바람개비 사거리에서 걸어서 3분, 정비소 앞 세 대 주차',
  formUrl: '',
  hours: {
    월: ['09:00', '19:00'],
    화: ['09:00', '19:00'],
    수: ['09:00', '19:00'],
    목: ['09:00', '19:00'],
    금: ['09:00', '19:00'],
    토: ['09:00', '15:00'],
    일: null
  },
  note: '견본 금액입니다. 차를 보고 확정합니다.',
  themes: [
    { id: 'floor', name: '바닥 초록' },
    { id: 'signal', name: '작업등 주황' },
    { id: 'steel', name: '밝은 철판' }
  ],
  initialSize: 'sedan',
  sizes: [
    { id: 'light', name: '경차', tires: [2, 4] },
    { id: 'sedan', name: '승용차', tires: [2, 4] },
    { id: 'suv', name: 'SUV', tires: [2, 4] },
    { id: 'bike', name: '오토바이', tires: [1, 2] }
  ],
  parts: [
    { id: 'tire', name: '타이어', unit: '1개', price: { light: [60000, 80000], sedan: [90000, 130000], suv: [130000, 190000], bike: [50000, 110000] }, min: { light: 15, sedan: 15, suv: 20, bike: 30 } },
    { id: 'brake', name: '브레이크', unit: '앞 패드', price: { light: [40000, 60000], sedan: [60000, 90000], suv: [80000, 120000], bike: [30000, 60000] }, min: { light: 40, sedan: 40, suv: 50, bike: 30 } },
    { id: 'oil', name: '엔진오일', unit: '오일과 필터', price: { light: [40000, 55000], sedan: [60000, 90000], suv: [80000, 120000], bike: [20000, 40000] }, min: { light: 30, sedan: 30, suv: 30, bike: 20 } },
    { id: 'battery', name: '배터리', unit: '1개', price: { light: [70000, 100000], sedan: [100000, 150000], suv: [130000, 200000], bike: [50000, 90000] }, min: { light: 20, sedan: 20, suv: 20, bike: 20 } },
    { id: 'wiper', name: '와이퍼', bikeName: '체인', unit: '앞 두 개', bikeUnit: '청소와 장력 조정', price: { light: [15000, 25000], sedan: [20000, 35000], suv: [25000, 40000], bike: [15000, 30000] }, min: { light: 10, sedan: 10, suv: 10, bike: 30 } },
    { id: 'light', name: '전조등', unit: '램프와 렌즈 연마', price: { light: [30000, 60000], sedan: [40000, 80000], suv: [40000, 90000], bike: [20000, 50000] }, min: { light: 30, sedan: 30, suv: 30, bike: 20 } }
  ],
  intervalNote: '일반적인 기준이며 차와 타는 습관에 따라 다릅니다. 차 설명서를 먼저 확인하세요.',
  intervals: [
    { part: 'oil', from: 7000, to: 10000, text: '거리가 안 차도 1년에 한 번은 갑니다.' },
    { part: 'brake', from: 30000, to: 50000, text: '끽 소리가 나면 거리와 상관없이 확인합니다.' },
    { part: 'tire', from: 40000, to: 60000, text: '홈 깊이가 1.6mm면 바로 바꿉니다.' },
    { part: 'battery', term: '3~4년', text: '엔진이 늦게 걸리면 확인합니다.' },
    { part: 'wiper', term: '6개월~1년', text: '유리에 줄이 남으면 바꿉니다.' },
    { part: 'light', term: '보이는 대로', text: '불이 나갔거나 렌즈가 누렇게 흐려졌을 때.' }
  ],
  steps: [
    { title: '방문 문의', text: '차 크기와 손볼 곳, 오실 날짜를 남깁니다.' },
    { title: '함께 확인', text: '리프트에 올려 손님과 같이 아래를 봅니다.' },
    { title: '금액 확정', text: '바꿀 부품과 금액을 먼저 말씀드리고 시작합니다.' },
    { title: '작업과 전달', text: '빼낸 부품을 보여 드리고 차를 돌려드립니다.' }
  ],
  photos: [
    { title: '타이어 교체', caption: '휠에서 빼고 끼운 뒤 균형을 맞춥니다.', image: '' },
    { title: '하부 점검', caption: '리프트에 올려 새는 곳과 녹슨 곳을 살핍니다.', image: '' },
    { title: '전조등 연마', caption: '누렇게 뜬 렌즈를 갈아 냅니다.', image: '' }
  ],
  photoNote: '사진은 예시입니다',
  mechanic: { name: '한도윤', role: '정비사', bio: '바꿔야 하는 것과 더 타도 되는 것을 나눠서 말씀드립니다. 빼낸 부품은 버리기 전에 보여 드립니다.', image: '' }
};
