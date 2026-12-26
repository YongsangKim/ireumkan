window.SHOP = {
  name: '필름실',
  start: 'baryta',
  phone: '02-555-0163',
  address: '서울 빛고개길 9, 지하 1층',
  way: '빛고개역 2번 출구에서 걸어서 5분, 건물 앞 한 대 주차',
  formUrl: '',
  photoNote: '사진은 예시입니다',
  hours: {
    월: null,
    화: ['10:00', '19:30'],
    수: ['10:00', '19:30'],
    목: ['10:00', '19:30'],
    금: ['10:00', '20:30'],
    토: ['10:00', '20:00'],
    일: ['11:00', '18:00']
  },
  initialShoot: 'family',
  initialSize: '8x10',
  themes: [
    { id: 'baryta', name: '밝은 인화지' },
    { id: 'darkroom', name: '어두운 방' },
    { id: 'sepia', name: '갈색 사진' }
  ],
  shoots: [
    { id: 'id', name: '증명·여권', basePrice: 28000, min: 20, note: '단정한 정면 조명과 자연스러운 피부 톤 보정', image: 'img/id.jpg' },
    { id: 'profile', name: '개인 프로필', basePrice: 65000, min: 45, note: '인물의 결이 살아 있는 반신·전신 스튜디오 컷', image: 'img/profile.jpg' },
    { id: 'family', name: '가족 사진', basePrice: 120000, min: 60, note: '세 사람 이상이 편안하게 기대어 앉는 기념 초상', image: 'img/family.jpg' },
    { id: 'pet', name: '반려동물', basePrice: 75000, min: 40, note: '플래시 자극을 줄인 지속광으로 천천히 담는 컷', image: 'img/pet.jpg' },
    { id: 'mono', name: '흑백 초상', basePrice: 85000, min: 50, note: '깊은 명암과 은염 인화 질감에 맞춘 흑백 촬영', image: 'img/mono.jpg' }
  ],
  sizes: [
    { id: '3x4', name: '3×4', cm: '3 × 4 cm (4매 묶음)', addPrice: 0, addMin: 0, scale: 0.34 },
    { id: '4x6', name: '4×6', cm: '10 × 15 cm', addPrice: 6000, addMin: 5, scale: 0.44 },
    { id: '5x7', name: '5×7', cm: '13 × 18 cm', addPrice: 14000, addMin: 10, scale: 0.58 },
    { id: '8x10', name: '8×10', cm: '20 × 25 cm', addPrice: 32000, addMin: 15, scale: 0.74 },
    { id: 'a3', name: 'A3 대형', cm: '30 × 42 cm', addPrice: 65000, addMin: 20, scale: 0.92 }
  ],
  extras: [
    { name: '원본 파일 전체 제공', price: 20000, note: '촬영 당일 링크로 전달' },
    { name: '추가 1컷 정밀 보정', price: 15000, note: '인화 1매 포함' },
    { name: '원목 탁상 액자 (5×7)', price: 28000, note: '유리 앞면·받침대 포함' },
    { name: '알루미늄 벽걸이 액자 (A3)', price: 58000, note: '무반사 아크릴 마감' }
  ],
  gallery: [
    { id: 'family', title: '가족 기념 초상', caption: '따뜻한 측면광 아래 세 사람의 어깨선을 맞춰 담았습니다.', image: 'img/family.jpg' },
    { id: 'mono', title: '흑백 프로필', caption: '배경 장식을 덜어내고 밝고 어두운 톤의 단계만 남겼습니다.', image: 'img/mono.jpg' },
    { id: 'pet', title: '반려견과 함께', caption: '바닥 매트 위에서 낯가림이 풀릴 때까지 기다려 찍습니다.', image: 'img/pet.jpg' }
  ],
  photographer: {
    name: '정민우',
    role: '촬영·인화 담당',
    bio: '필름 카메라와 중형 디지털로 인물 초상을 찍고 직접 인화합니다. 과한 보정보다 눈빛과 자세가 오래 남는 사진을 만듭니다.',
    image: ''
  }
};
