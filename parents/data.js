/* 정원 산책 — 아이템 도감·슬롯·기본값 */
window.PARENTS = window.PARENTS || {};

PARENTS.AVATAR_CATS = [
  { id: 'hair', label: '머리', icon: '💇' },
  { id: 'face', label: '표정', icon: '😊' },
  { id: 'outfit', label: '옷', icon: '👕' },
  { id: 'hat', label: '모자', icon: '👒' },
  { id: 'glasses', label: '안경', icon: '👓' },
  { id: 'prop', label: '소품', icon: '🧺' }
];

PARENTS.AVATAR_ITEMS = [
  /* ── 머리 — 미미 전용 5종 ── */
  { id: 'hair_m_cbob', cat: 'hair', role: 'mom', name: '우아한 C컬 단발', price: 0, desc: '미미의 기본 머리 · 단정한 C컬 단발' },
  { id: 'hair_m_wave', cat: 'hair', role: 'mom', name: '포근한 긴 웨이브', price: 35, desc: '어깨 아래로 잔잔하게 흐르는 긴 웨이브' },
  { id: 'hair_m_bun', cat: 'hair', role: 'mom', name: '사랑스러운 로우 번', price: 35, desc: '목덜미에 동그랗게 모은 로우 번' },
  { id: 'hair_m_bob', cat: 'hair', role: 'mom', name: '산뜻한 레이어드 보브', price: 40, desc: '가볍게 층을 낸 산뜻한 보브' },
  { id: 'hair_m_perm', cat: 'hair', role: 'mom', name: '부드러운 펌 단발', price: 40, desc: '잔잔한 웨이브가 둥글게 도는 펌 단발' },
  /* ── 머리 — 두두 전용 5종 ── */
  { id: 'hair_d_dandy', cat: 'hair', role: 'dad', name: '깔끔한 댄디 컷', price: 0, desc: '두두의 기본 머리 · 깔끔한 옆가르마' },
  { id: 'hair_d_part', cat: 'hair', role: 'dad', name: '오픈 가르마 컷', price: 35, desc: '6:4 가르마 트임으로 이마를 시원하게 연 오픈 가르마' },
  { id: 'hair_d_regent', cat: 'hair', role: 'dad', name: '올백 리젠트 포마드', price: 40, desc: '앞머리를 위로 세워 올린 시원한 올백 포마드' },
  { id: 'hair_d_silver', cat: 'hair', role: 'dad', name: '클래식 포마드 컷', price: 40, desc: '짙은 밤색 윗머리를 옆으로 말아 넘긴 클래식 포마드' },
  { id: 'hair_d_short', cat: 'hair', role: 'dad', name: '크롭 투블럭 쇼트', price: 35, desc: '짧고 산뜻하게 이마를 드러낸 크롭 쇼트' },
  /* ── 표정 (공용) ── */
  { id: 'face_smile', cat: 'face', name: '다정한 미소', price: 0, desc: '기본 표정 · 잔잔한 미소' },
  { id: 'face_happy', cat: 'face', name: '환한 웃음', price: 25, desc: '눈이 접혀지는 활짝 웃음' },
  { id: 'face_wink', cat: 'face', name: '윙크', price: 30, desc: '한쪽 눈을 찡긋' },
  { id: 'face_heart', cat: 'face', name: '하트 눈', price: 35, desc: '눈에 하트가 반짝반짝' },
  /* ── 옷 — 미미 전용 6종 ── */
  { id: 'outfit_m_cardigan', cat: 'outfit', role: 'mom', name: '플라워 가디건&스커트', price: 0, desc: '미미의 기본 옷 · 꽃 자수 가디건과 플리츠 스커트' },
  { id: 'outfit_m_dress', cat: 'outfit', role: 'mom', name: '라벤더 원피스', price: 40, desc: '보랏빛이 은은한 봄날 원피스' },
  { id: 'outfit_m_apron', cat: 'outfit', role: 'mom', name: '정원사 린넨 앞치마', price: 45, desc: '정원 가꾸기 좋은 린넨 앞치마' },
  { id: 'outfit_m_knit', cat: 'outfit', role: 'mom', name: '아이보리 케이블 니트', price: 40, desc: '보드라운 케이블 무늬 니트' },
  { id: 'outfit_m_trench', cat: 'outfit', role: 'mom', name: '봄날 트렌치 코트', price: 50, desc: '산뜻한 봄날의 베이지 트렌치' },
  { id: 'outfit_m_home', cat: 'outfit', role: 'mom', name: '포근한 홈웨어 세트', price: 40, desc: '집에서 입기 편한 분홍 맨투맨 세트' },
  /* ── 옷 — 두두 전용 6종 ── */
  { id: 'outfit_d_vest', cat: 'outfit', role: 'dad', name: '네이비 니트 조끼 셔츠', price: 0, desc: '두두의 기본 옷 · 셔츠 위 네이비 니트 조끼' },
  { id: 'outfit_d_flannel', cat: 'outfit', role: 'dad', name: '체크 플란넬 셔츠', price: 40, desc: '따뜻한 붉은 체크 플란넬 셔츠' },
  { id: 'outfit_d_garden', cat: 'outfit', role: 'dad', name: '카키 정원사 조끼', price: 45, desc: '주머니가 넉넉한 카키 정원사 조끼' },
  { id: 'outfit_d_polo', cat: 'outfit', role: 'dad', name: '클래식 카라 폴로', price: 40, desc: '단정한 하늘색 카라 폴로 셔츠' },
  { id: 'outfit_d_corduroy', cat: 'outfit', role: 'dad', name: '브라운 코듀로이 재킷', price: 50, desc: '골이 살아 있는 브라운 코듀로이 재킷' },
  { id: 'outfit_d_zip', cat: 'outfit', role: 'dad', name: '편안한 집업 가디건', price: 40, desc: '가볍게 걸치기 좋은 집업 가디건' },
  /* ── 모자 (공용) ── */
  { id: 'hat_none', cat: 'hat', name: '안 쓰기', price: 0, desc: '모자를 쓰지 않아요' },
  { id: 'hat_straw', cat: 'hat', name: '밀짚모자', price: 40, desc: '정원에 잘 어울리는 밀짚모자' },
  { id: 'hat_hood', cat: 'hat', name: '곰돌이 후드', price: 45, desc: '포근한 곰돌이 후드 모자' },
  { id: 'hat_beret', cat: 'hat', name: '베레모', price: 40, desc: '멋쟁이 베리색 베레모' },
  { id: 'hat_flower', cat: 'hat', name: '꽃 머리핀', price: 30, desc: '귀여운 꽃 세 송이' },
  /* ── 안경 (공용) ── */
  { id: 'glasses_none', cat: 'glasses', name: '안 쓰기', price: 0, desc: '안경을 쓰지 않아요' },
  { id: 'glasses_round', cat: 'glasses', name: '동그란 안경', price: 30, desc: '금빛 동그란 안경' },
  { id: 'glasses_square', cat: 'glasses', name: '멋쟁이 뿔테', price: 30, desc: '지적인 뿔테 안경' },
  { id: 'glasses_sun', cat: 'glasses', name: '선글라스', price: 40, desc: '햇살에 어울리는 선글라스' },
  /* ── 소품 (공용) ── */
  { id: 'prop_none', cat: 'prop', name: '안 들기', price: 0, desc: '손에 아무것도 들지 않아요' },
  { id: 'prop_watering', cat: 'prop', name: '물뿌리개', price: 35, desc: '초록 물뿌리개' },
  { id: 'prop_flower', cat: 'prop', name: '꽃다발', price: 35, desc: '정원에서 꺾은 꽃다발' },
  { id: 'prop_book', cat: 'prop', name: '영어 공부책', price: 30, desc: '오늘의 영어 책' },
  { id: 'prop_basket', cat: 'prop', name: '장바구니', price: 35, desc: '채소가 가득한 장바구니' },
  { id: 'prop_teacup', cat: 'prop', name: '따뜻한 차', price: 30, desc: '김이 모락모락 따뜻한 차' }
];

/* 역할별로 보여 줄 아바타 아이템 (미미 화면에는 미미 머리·옷만, 두두 화면에는 두두 머리·옷만) */
PARENTS.avatarItemsFor = function (key, cat) {
  var role = key === 'dad' ? 'dad' : 'mom';
  return PARENTS.AVATAR_ITEMS.filter(function (it) {
    if (cat && it.cat !== cat) return false;
    return !it.role || it.role === role;
  });
};
PARENTS.AVATAR_IDS_FOR = { mom: {}, dad: {} };
['mom', 'dad'].forEach(function (role) {
  PARENTS.AVATAR_ITEMS.forEach(function (it) {
    if (!it.role || it.role === role) PARENTS.AVATAR_IDS_FOR[role][it.id] = 1;
  });
});

PARENTS.GARDEN_CATS = [
  { id: 'flower', label: '꽃·나무', icon: '🌷' },
  { id: 'animal', label: '동물 친구', icon: '🐾' },
  { id: 'prop', label: '정원 소품', icon: '🪑' },
  { id: 'interior', label: '인테리어', icon: '🏡' },
  { id: 'theme', label: '배경', icon: '🌅' }
];

PARENTS.GARDEN_ITEMS = [
  /* 꽃·나무 */
  { id: 'flower_daisy', cat: 'flower', slot: 'mid', name: '데이지', price: 15, desc: '하얀 꽃잎이 앙증맞아요' },
  { id: 'flower_tulip', cat: 'flower', slot: 'mid', name: '튤립', price: 20, desc: '봄마다 피는 알록달록 튤립' },
  { id: 'flower_rose', cat: 'flower', slot: 'mid', name: '장미', price: 20, desc: '빨간 장미가 활짝' },
  { id: 'flower_lavender', cat: 'flower', slot: 'mid', name: '라벤더', price: 20, desc: '보랏빛 향기 가득' },
  { id: 'flower_cosmos', cat: 'flower', slot: 'mid', name: '코스모스', price: 15, desc: '가을 바람에 흔들흔들' },
  { id: 'flower_sunflower', cat: 'flower', slot: 'mid', name: '해바라기', price: 25, desc: '해를 닮은 큰 꽃' },
  { id: 'tree_pine', cat: 'flower', slot: 'big', name: '소나무', price: 50, desc: '사계절 푸른 소나무' },
  { id: 'tree_maple', cat: 'flower', slot: 'big', name: '단풍나무', price: 55, desc: '가을이면 빨갛게 물들어요' },
  { id: 'tree_ginkgo', cat: 'flower', slot: 'big', name: '은행나무', price: 55, desc: '노란 은행잎이 반짝반짝' },
  { id: 'tree_apple', cat: 'flower', slot: 'big', name: '사과나무', price: 60, desc: '빨간 사과가 주렁주렁' },
  /* 동물 친구 */
  { id: 'pet_butterfly', cat: 'animal', slot: 'pet', name: '나비', price: 30, desc: '꽃 사이를 훨훨 날아다녀요', fly: true },
  { id: 'pet_chick', cat: 'animal', slot: 'pet', name: '병아리', price: 45, desc: '삐약삐약 노란 병아리' },
  { id: 'pet_rabbit', cat: 'animal', slot: 'pet', name: '토끼', price: 55, desc: '깡충깡충 귀여운 토끼' },
  { id: 'pet_squirrel', cat: 'animal', slot: 'pet', name: '다람쥐', price: 60, desc: '도토리를 좋아하는 다람쥐' },
  { id: 'pet_cat', cat: 'animal', slot: 'pet', name: '고양이', price: 70, desc: '햇볕을 좋아하는 고양이' },
  { id: 'pet_dog', cat: 'animal', slot: 'pet', name: '강아지', price: 70, desc: '꼬리를 흔드는 강아지' },
  /* 정원 소품 */
  { id: 'prop_pot', cat: 'prop', slot: 'mid', name: '꽃 화분', price: 25, desc: '정원 한켠에 놓인 화분' },
  { id: 'prop_mailbox', cat: 'prop', slot: 'front', name: '우체통', price: 40, desc: '손편지를 넣고 싶은 우체통' },
  { id: 'prop_lamp', cat: 'prop', slot: 'mid', name: '정원등', price: 45, desc: '저녁이면 불이 들어오는 정원등' },
  { id: 'prop_bench', cat: 'prop', slot: 'front', name: '나무 벤치', price: 50, desc: '앉아서 쉬기 좋은 벤치' },
  { id: 'prop_fountain', cat: 'prop', slot: 'big', name: '작은 분수', price: 90, desc: '물소리가 시원한 분수' },
  /* 인테리어 */
  { id: 'int_path', cat: 'interior', slot: 'path', name: '돌길', price: 40, desc: '정원 한가운데 구불구불 돌길' },
  { id: 'int_fence', cat: 'interior', slot: 'front', name: '하얀 울타리', price: 45, desc: '하얀 삐죽 울타리' },
  { id: 'int_arch', cat: 'interior', slot: 'big', name: '꽃 아치', price: 70, desc: '꽃으로 뒤덮인 아치' },
  { id: 'int_greenhouse', cat: 'interior', slot: 'big', name: '작은 온실', price: 110, desc: '초록 식물이 가득한 유리 온실' },
  { id: 'int_gazebo', cat: 'interior', slot: 'big', name: '정원 정자', price: 110, desc: '차 한 잔 마시기 좋은 정자' },
  /* 배경 */
  { id: 'bg_morning', cat: 'theme', slot: 'theme', name: '아침 정원', price: 0, desc: '기본 배경 · 맑은 아침 정원' },
  { id: 'bg_spring', cat: 'theme', slot: 'theme', name: '봄꽃 정원', price: 60, desc: '분홍 꽃잎이 흩날리는 봄 정원' },
  { id: 'bg_sunset', cat: 'theme', slot: 'theme', name: '노을 정원', price: 70, desc: '주황빛 노을이 번지는 정원' },
  { id: 'bg_autumn', cat: 'theme', slot: 'theme', name: '가을 정원', price: 70, desc: '낙엽이 쌓인 가을 정원' },
  { id: 'bg_night', cat: 'theme', slot: 'theme', name: '별빛 정원', price: 80, desc: '반딧불이 날아다니는 밤 정원' }
];

PARENTS.SLOT_IDS = {
  big: ['big1', 'big2'],
  mid: ['mid1', 'mid2', 'mid3'],
  front: ['front1', 'front2'],
  pet: ['pet1', 'pet2'],
  path: ['path'],
  theme: ['theme']
};

PARENTS.SLOT_LABEL = {
  big1: '왼쪽 큰 자리', big2: '오른쪽 큰 자리',
  mid1: '왼쪽 꽃밭', mid2: '가운데 꽃밭', mid3: '오른쪽 꽃밭',
  front1: '앞줄 왼편', front2: '앞줄 오른편',
  pet1: '펫 자리 1', pet2: '펫 자리 2',
  path: '정원 길', theme: '정원 배경'
};

PARENTS.ROUTINE_ICONS = ['🤸', '💧', '📖', '🚶', '🧘', '🍎', '💊', '🌞', '🛏️', '🧹', '☎️', '🌱', '☕', '🦷', '🙏', '🎵', '✍️', '🧺'];
PARENTS.WEEKDAYS = [
  { d: 1, label: '월' }, { d: 2, label: '화' }, { d: 3, label: '수' }, { d: 4, label: '목' },
  { d: 5, label: '금' }, { d: 6, label: '토' }, { d: 0, label: '일' }
];

PARENTS.DEFAULT_ROUTINES = function () {
  return [
    { id: 'r_stretch', name: '가벼운 스트레칭', icon: '🤸', days: [1, 2, 3, 4, 5, 6, 0] },
    { id: 'r_water', name: '물 한 잔 마시기', icon: '💧', days: [1, 2, 3, 4, 5, 6, 0] },
    { id: 'r_english', name: '오늘 영어 한 입', icon: '📖', days: [1, 2, 3, 4, 5, 6, 0] }
  ];
};

PARENTS.DEFAULT_AVATAR = function (key) {
  if (key === 'dad') return { hair: 'hair_d_dandy', face: 'face_smile', outfit: 'outfit_d_vest', hat: '', glasses: '', prop: '' };
  return { hair: 'hair_m_cbob', face: 'face_smile', outfit: 'outfit_m_cardigan', hat: '', glasses: '', prop: '' };
};
/* 예전(v4 이하) 아바타 ID가 저장돼 있으면 역할별 기본값으로 정규화 */
PARENTS.LEGACY_AVATAR_MAP = {
  hair_short: 'hair_d_dandy', hair_bob: 'hair_m_cbob', hair_wave: 'hair_m_wave', hair_bun: 'hair_m_bun', hair_curl: 'hair_d_part',
  outfit_cardigan: 'outfit_m_cardigan', outfit_vest: 'outfit_d_vest', outfit_apron: 'outfit_m_apron', outfit_knit: 'outfit_m_knit',
  outfit_polo: 'outfit_d_polo', outfit_hiking: 'outfit_d_zip'
};
PARENTS.avatarItemAllowed = function (key, id) {
  if (!id) return true;
  var role = key === 'dad' ? 'dad' : 'mom';
  var it = PARENTS.getAvatarItem(id);
  return !!(it && (!it.role || it.role === role));
};

PARENTS.STUDY_REWARD = 2;      /* 오늘 공부 완료 기본 별 */
PARENTS.QUIZ_PERFECT_BONUS = 1; /* 퀴즈 만점 보너스 별 (영어 합계 최대 3개) */
PARENTS.ROUTINE_REWARD = 1;     /* 루틴 하나 완료 별 */
PARENTS.ROUTINE_DAILY_CAP = 3;  /* 하루 루틴으로 받는 별 최대 (영어 3 + 루틴 3 = 하루 최대 6개) */
PARENTS.STREAK_BONUS = { 3: 2, 7: 5, 14: 10, 30: 20 };

PARENTS.getAvatarItem = function (id) {
  for (var i = 0; i < PARENTS.AVATAR_ITEMS.length; i++) if (PARENTS.AVATAR_ITEMS[i].id === id) return PARENTS.AVATAR_ITEMS[i];
  return null;
};
PARENTS.getGardenItem = function (id) {
  for (var i = 0; i < PARENTS.GARDEN_ITEMS.length; i++) if (PARENTS.GARDEN_ITEMS[i].id === id) return PARENTS.GARDEN_ITEMS[i];
  return null;
};
