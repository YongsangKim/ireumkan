window.SHOP = {
  name: '뚝딱',
  start: 'denim',
  phone: '02-555-0193',
  address: '서울 맑은터로 63, 1층',
  way: '맑은터역 3번 출구에서 걸어서 5분, 방문 수리라 오시기 전에 전화해 주세요',
  formUrl: '',
  hours: {
    월: ['08:00', '21:00'],
    화: ['08:00', '21:00'],
    수: ['08:00', '21:00'],
    목: ['08:00', '21:00'],
    금: ['08:00', '21:00'],
    토: ['09:00', '18:00'],
    일: ['10:00', '17:00']
  },
  themes: [
    { id: 'denim', name: '작업복 파랑' },
    { id: 'brass', name: '황동' },
    { id: 'night', name: '정전된 밤' }
  ],
  priceNote: '견본 금액입니다. 현장을 보고 확정합니다.',
  emptyText: '그림에서 고장 난 곳을 눌러 주세요',
  times: [
    { id: 'day', name: '평일 낮', fee: 20000, note: '월~금 낮 방문' },
    { id: 'night', name: '밤', fee: 35000, note: '저녁 7시 이후 방문' },
    { id: 'holiday', name: '휴일', fee: 40000, note: '토·일·공휴일 방문' }
  ],
  initialTime: 'day',
  initialFaults: [],
  faults: [
    { id: 'faucet', name: '수도꼭지 물 샘', short: '수도꼭지', min: 20000, max: 50000, minutes: 30, note: '패킹이나 카트리지를 확인해 물방울을 멈춥니다' },
    { id: 'toilet', name: '변기 막힘', short: '변기', min: 30000, max: 70000, minutes: 40, note: '막힌 것을 빼내고 물 내림을 확인합니다' },
    { id: 'sink', name: '싱크대 막힘', short: '싱크대', min: 30000, max: 80000, minutes: 50, note: '배수관과 트랩의 찌꺼기를 걷어냅니다' },
    { id: 'leak', name: '천장 누수', short: '천장 누수', min: 50000, max: 150000, minutes: 90, note: '새는 곳을 찾아 보고 고칠 범위를 먼저 알려 드립니다' },
    { id: 'light', name: '거실 전구 나감', short: '전구', min: 15000, max: 50000, minutes: 30, note: '전구, 스위치, 콘센트를 교체합니다' },
    { id: 'door', name: '방문 안 닫힘', short: '방문', min: 20000, max: 60000, minutes: 40, note: '경첩과 문틀을 맞춰 문을 바로 세웁니다' },
    { id: 'screen', name: '방충망 찢어짐', short: '방충망', min: 20000, max: 60000, minutes: 40, note: '찢어진 망을 새 망으로 갈아 끼웁니다' }
  ],
  beforeVisit: [
    { id: 'valve', title: '물이 새면 수도 밸브를 잠급니다', text: '계량기함이나 세면대 아래의 밸브를 시계 방향으로 돌립니다.', image: '' },
    { id: 'breaker', title: '전기가 이상하면 차단기를 내립니다', text: '분전함에서 해당 차단기를 내리고 젖은 손으로 만지지 않습니다.', image: '' }
  ],
  steps: [
    { title: '고장 알리기', text: '고른 곳과 증상을 문의로 남기거나 전화합니다.' },
    { title: '방문 날짜 정하기', text: '부르는 때에 따라 출장비를 먼저 알려 드립니다.' },
    { title: '현장 확인과 금액 확정', text: '눈으로 보고 금액을 말씀드린 뒤 동의하시면 시작합니다.' },
    { title: '수리와 확인', text: '고친 곳을 함께 작동해 보고 마칩니다.' }
  ],
  photoNote: '사진은 예시입니다',
  works: [
    { id: 'faucet', title: '세면대 수도', caption: '물방울이 떨어지던 수전', before: '', after: '' },
    { id: 'sink', title: '싱크대 배수', caption: '물이 고이던 개수대', before: '', after: '' },
    { id: 'door', title: '방문 경첩', caption: '바닥에 끌리던 문', before: '', after: '' }
  ],
  worker: {
    name: '한기범',
    role: '수리 기사',
    bio: '고장 난 곳을 먼저 보고, 고칠 범위와 금액을 말씀드린 다음에 공구를 꺼냅니다.',
    image: ''
  }
};
