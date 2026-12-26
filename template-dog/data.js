window.SHOP = {
  name: '털뭉치',
  start: 'tub',
  title: ['얼마나', '남길까요?'],
  phone: '02-555-0193',
  address: '서울 도토리길 31, 1층',
  way: '도토리공원 후문에서 걸어서 2분, 가게 옆 두 대 주차',
  formUrl: '',
  photoNote: '사진은 예시입니다',
  hours: {
    월: ['10:00', '19:00'],
    화: ['10:00', '19:00'],
    수: null,
    목: ['10:00', '19:00'],
    금: ['10:00', '20:00'],
    토: ['09:30', '18:00'],
    일: ['09:30', '16:00']
  },
  sizes: [
    { name: '소형', text: '7kg 아래', shape: 'small', coat: 'cream' },
    { name: '중형', text: '7kg부터 15kg', shape: 'medium', coat: 'cocoa' },
    { name: '대형', text: '15kg 넘음', shape: 'large', coat: 'gold' }
  ],
  startSize: 0,
  lengths: [
    { name: '3mm', fur: 3, add: 0, more: 0, text: '속살이 비칠 만큼 짧게' },
    { name: '1cm', fur: 12, add: 0, more: 0, text: '손에 잡히지 않는 보송한 길이' },
    { name: '2cm', fur: 24, add: 5000, more: 10, text: '동글동글 곰 인형처럼' },
    { name: '4cm', fur: 42, add: 10000, more: 20, text: '걸을 때 살랑이는 길이' },
    { name: '8cm', fur: 70, add: 15000, more: 30, text: '바닥에 닿을 듯 길게' }
  ],
  startLength: 2,
  cares: [
    { name: '목욕', text: '빗질, 두 번 샴푸, 속털까지 말리기', art: 'bath', keep: true, prices: [25000, 35000, 55000], minutes: [60, 80, 120] },
    { name: '부분 미용', text: '눈가, 발바닥, 엉덩이 둘레와 발톱', art: 'part', keep: true, prices: [20000, 25000, 35000], minutes: [30, 40, 50] },
    { name: '전체 미용', text: '목욕과 부분 미용, 온몸 털 길이 맞추기', art: 'full', prices: [50000, 70000, 110000], minutes: [120, 150, 210] }
  ],
  startCare: 2,
  extras: [['발톱만 깎기', 5000], ['귀 청소', 5000], ['이 닦기', 8000], ['엉킨 털 풀기 30분', 15000], ['진흙 팩', 20000]],
  priceNote: '2cm부터는 말리고 빗는 시간이 늘어 금액을 더합니다. 엉킨 털이 많으면 시작하기 전에 전화로 먼저 여쭙습니다.',
  day: [
    { title: '냄새부터 맡게 합니다', text: '테이블에 바로 올리지 않습니다. 가게를 한 바퀴 돌며 쉬는 동안 피부와 귀를 살핍니다.', time: '10분', art: 'paw' },
    { title: '엉킨 털을 풉니다', text: '귀 뒤와 겨드랑이부터 손가락으로 나누고 빗으로 풉니다. 당기지 않습니다.', time: '15분부터', art: 'comb' },
    { title: '미지근한 물로 씻깁니다', text: '37도에 맞춘 물로 발부터 적십니다. 얼굴은 물줄기 대신 젖은 수건으로 닦습니다.', time: '20분부터', art: 'shower' },
    { title: '속털까지 말립니다', text: '큰 소리를 무서워하면 약한 바람으로 바꿉니다. 오래 걸리면 중간에 쉽니다.', time: '20분부터', art: 'dryer' },
    { title: '길이를 맞춥니다', text: '덧날로 몸을 고르게 밀고 얼굴과 발은 가위로 둥글립니다. 끝나면 사진을 보내 드립니다.', time: '30분부터', art: 'scissors' }
  ],
  bring: ['예방접종을 마친 뒤 두 주가 지나야 합니다.', '밥은 두 시간 전까지만 주세요.', '아픈 곳이나 싫어하는 곳을 미리 알려 주세요.', '열 살이 넘으면 한 번에 한 시간씩 나눠 합니다.'],
  looks: [
    { name: '곰돌이컷', text: '몸은 1cm, 얼굴은 2cm로 공처럼 둥글게', size: 0, length: 2, care: 2, coat: 'apricot', cut: { body: 12, neck: 14, legs: 20, head: 27, ears: 20, tail: 24 }, image: 'img/teddy.jpg' },
    { name: '민둥 여름컷', text: '온몸을 3mm로, 꼬리털만 그대로 둡니다', size: 1, length: 0, care: 2, coat: 'ink', cut: { body: 3, neck: 3, legs: 3, head: 3, ears: 3, tail: 34 }, image: 'img/summer.jpg' },
    { name: '사자컷', text: '몸은 3mm, 갈기는 4cm로 풍성하게', size: 2, length: 3, care: 2, coat: 'gold', cut: { body: 3, neck: 52, legs: 3, head: 36, ears: 34, tail: 3 }, image: 'img/lion.jpg' },
    { name: '바지컷', text: '몸은 3mm, 다리털은 4cm로 통바지처럼', size: 1, length: 3, care: 2, coat: 'silver', cut: { body: 3, neck: 3, legs: 46, head: 24, ears: 28, tail: 3 }, image: 'img/trousers.jpg' },
    { name: '긴 털 그대로', text: '자르지 않고 씻겨서 결만 살립니다', size: 0, length: 4, care: 0, coat: 'cream', cut: null, image: 'img/long.jpg' }
  ],
  people: [
    { name: '윤가람', role: '원장', text: '겁이 많은 아이를 주로 맡습니다. 얼굴 가위질을 가장 오래 합니다.', days: '월 화 목 금 토', pet: '함께 출근하는 보리', shape: 'medium', coat: 'apricot', length: 26, image: '' },
    { name: '서도윤', role: '미용사', text: '대형견 목욕과 털갈이 철 빗질을 맡습니다.', days: '목 금 토 일', pet: '함께 출근하는 두부', shape: 'large', coat: 'cream', length: 30, image: '' }
  ]
};
