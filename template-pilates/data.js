window.SHOP = {
  name: '바른결',
  start: 'birch',
  phone: '02-555-0175',
  address: '서울 맑은샘길 31, 3층',
  way: '맑은샘역 4번 출구에서 걸어서 3분, 건물 지하 주차 가능',
  formUrl: '',
  hours: {
    월: null,
    화: ['09:00', '21:00'],
    수: ['09:00', '21:00'],
    목: ['09:00', '21:00'],
    금: ['09:00', '21:00'],
    토: ['09:00', '16:00'],
    일: ['10:00', '15:00']
  },
  initialDay: '수',
  initialSlot: '11:00',
  initialPass: 1,
  photoNote: '사진은 예시입니다',
  themes: [
    { id: 'birch', name: '자작나무' },
    { id: 'oat', name: '린넨 오트' },
    { id: 'evening', name: '저녁 공간' }
  ],
  days: ['월', '화', '수', '목', '금', '토', '일'],
  slots: ['09:00', '11:00', '13:00', '19:00'],
  classes: {
    reformer: { id: 'reformer', name: '기구 리포머', min: 50, note: '스프링 저항에 맞춰 팔다리와 몸통을 고르게 움직이는 50분 수업입니다.', image: 'img/reformer.jpg' },
    mat: { id: 'mat', name: '매트 코어', min: 50, note: '소도구와 매트 위에서 호흡과 중심 움직임을 차분히 익히는 수업입니다.', image: 'img/mat.jpg' },
    align: { id: 'align', name: '자세 정렬', min: 50, note: '어깨와 골반의 좌우 움직임을 살피며 천천히 늘리는 수업입니다.', image: 'img/align.jpg' },
    cadillac: { id: 'cadillac', name: '캐딜락 스트레칭', min: 50, note: '바와 스트랩을 잡고 전신을 길게 뻗어 움직이는 저녁 수업입니다.', image: 'img/cadillac.jpg' }
  },
  timetable: {
    월: { '09:00': null, '11:00': null, '13:00': null, '19:00': null },
    화: { '09:00': 'mat', '11:00': 'reformer', '13:00': null, '19:00': 'cadillac' },
    수: { '09:00': 'align', '11:00': 'reformer', '13:00': null, '19:00': 'mat' },
    목: { '09:00': 'mat', '11:00': 'cadillac', '13:00': null, '19:00': 'reformer' },
    금: { '09:00': 'reformer', '11:00': 'align', '13:00': null, '19:00': 'cadillac' },
    토: { '09:00': 'reformer', '11:00': 'mat', '13:00': null, '19:00': null },
    일: { '09:00': null, '11:00': 'align', '13:00': null, '19:00': null }
  },
  emptyReasons: {
    closedDay: '월요일은 스튜디오 정기 휴무일이라 수업이 열리지 않습니다.',
    breakSlot: '13:00~14:00은 기구 점검과 환기 정비 시간이라 수업이 없습니다.',
    weekendEvening: '주말 저녁은 운영 마감 시간 이후라 수업이 열리지 않습니다.',
    sundayMorning: '일요일은 오전 10시에 문을 열어 11:00 수업부터 시작합니다.'
  },
  passes: [
    { count: 1, label: '1회 체험', total: 35000, valid: '당일 사용' },
    { count: 10, label: '10회권', total: 280000, valid: '3개월 사용' },
    { count: 20, label: '20회권', total: 500000, valid: '6개월 사용' }
  ],
  spaces: [
    { id: 'reformer', title: '리포머 존', caption: '창가 자연광이 들어오는 자리에 기구 4대를 간격 넓게 두었습니다.', image: 'img/reformer.jpg' },
    { id: 'mat', title: '매트 존', caption: '소규모 4인 정원으로 호흡 소리가 들릴 만큼 조용히 진행합니다.', image: 'img/mat.jpg' },
    { id: 'cadillac', title: '1:1 프라이빗 룸', caption: '캐딜락과 체어를 두고 개인 속도에 맞춰 움직임을 살핍니다.', image: 'img/cadillac.jpg' }
  ],
  instructor: {
    name: '김도현',
    role: '대표 강사',
    bio: '무용과 움직임 해부학을 공부한 뒤 소규모 기구 수업을 진행하고 있습니다. 무리한 강도보다 각자의 호흡과 관절 가동 범위에 맞춰 천천히 안내합니다.',
    image: ''
  }
};
