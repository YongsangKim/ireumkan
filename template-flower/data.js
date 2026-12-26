window.SHOP = {
  name: '한아름',
  start: 'paper',
  phone: '02-555-0184',
  address: '서울 풀꽃길 18, 1층',
  way: '풀꽃길 사거리에서 걸어서 4분, 가게 옆 골목 한 대 주차',
  formUrl: '',
  photoNote: '사진은 예시입니다',
  hours: {
    월: null,
    화: ['10:30', '20:00'],
    수: ['10:30', '20:00'],
    목: ['10:30', '20:00'],
    금: ['10:30', '20:30'],
    토: ['10:30', '20:30'],
    일: ['11:00', '18:00']
  },
  maxStems: 15,
  initialStems: ['peony', 'tulip', 'freesia', 'delphinium', 'eucalyptus'],
  wraps: [
    { id: 'paper', name: '미색 한지', desc: '꽃 색을 차분히 받쳐 주는 결 있는 한지' },
    { id: 'sage', name: '이끼 종이', desc: '잎과 줄기에 자연스럽게 어우러지는 연녹색 종이' },
    { id: 'slate', name: '먹빛 종이', desc: '꽃잎 색을 또렷하게 살려 주는 짙은 회청색 종이' }
  ],
  flowers: [
    { id: 'peony', name: '작약', price: 6500, note: '겹겹이 풍성하게 피는 둥근 꽃송이', image: '' },
    { id: 'tulip', name: '튤립', price: 4500, note: '곧은 줄기 끝에 단정히 오므린 꽃잎', image: '' },
    { id: 'freesia', name: '프리지아', price: 3500, note: '노란 봉오리가 나란히 달린 향기 좋은 꽃', image: '' },
    { id: 'delphinium', name: '델피늄', price: 5500, note: '키가 크고 시원한 푸른 별 모양 꽃대', image: '' },
    { id: 'ranunculus', name: '라넌큘러스', price: 5000, note: '얇은 살구빛 꽃잎이 촘촘히 말린 송이', image: '' },
    { id: 'eucalyptus', name: '유칼립투스', price: 3000, note: '은빛 도는 둥근 잎으로 다발에 숨결을 더함', image: '' }
  ],
  sizes: [
    { name: '한 송이 포장', stems: '1~2송이', price: 8000, note: '가벼운 인사에 어울리는 단정한 포장' },
    { name: '작은 다발', stems: '5~7송이', price: 32000, note: '계절 꽃 두세 가지와 잎을 묶은 다발' },
    { name: '보통 다발', stems: '9~12송이', price: 55000, note: '생일이나 축하 자리에 넉넉히 들기 좋은 크기' },
    { name: '큰 다발', stems: '13~15송이', price: 80000, note: '풍성한 얼굴 꽃을 중심으로 층을 쌓은 다발' },
    { name: '계절 꽃바구니', stems: '화기 포함', price: 75000, note: '물주머니 없이 바로 식탁에 올려 두는 바구니' }
  ],
  works: [
    { id: 'bouquet', title: '제철 꽃다발', caption: '아침 경매에서 들여온 꽃으로 색을 맞춰 묶습니다.', image: 'img/bouquet.jpg' },
    { id: 'centerpiece', title: '식탁 센터피스', caption: '앉았을 때 시선을 가리지 않는 낮은 높이로 꽂습니다.', image: 'img/centerpiece.jpg' },
    { id: 'wreath', title: '마른 잎 리스', caption: '유칼립투스와 계절 잎을 말려 문에 걸기 좋게 엮습니다.', image: 'img/wreath.jpg' }
  ],
  florist: {
    name: '서연주',
    role: '꽃을 다듬고 묶는 사람',
    bio: '매일 아침 꽃시장에서 줄기가 단단한 제철 꽃을 직접 고릅니다. 과한 장식 대신 꽃이 가진 색과 선이 오래 남도록 다듬습니다.',
    image: ''
  }
};
