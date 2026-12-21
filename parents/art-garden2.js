/* 정원 산책 — 도트(픽셀아트) 야외 정원 배경 5종 + 코지 펫 6종(v9 재작성) + 도트 로고 */
(function () {
  var P = window.PARENTS = window.PARENTS || {};
  var ART = P.ART = P.ART || {};
  var SPR = ART.SPR = ART.SPR || {};
  var BASE = { K: '#382117', W: '#FFFFFF', E: '#2A1810' };
  function pal(extra) {
    var o = {}, k;
    for (k in BASE) o[k] = BASE[k];
    for (k in extra) o[k] = extra[k];
    return o;
  }
  function S(id, w, h, extra, rows) {
    rows = rows.map(function (r) { return r.length < w ? (r + '................................................').slice(0, w) : r; });
    SPR[id] = { w: w, h: h, pal: pal(extra), rows: rows };
  }

  /* ── 펫 (정원 미니룸을 거니는 코지 친구들) ─────────────── */
  var PETS_DEF = {
    pet_dog: { pal: pal({ K: '#382117', E: '#2A1810', A: '#D69A5F', G: '#F0C08C', B: '#A96F3E', W: '#FFF4E2', N: '#382117', R: '#E2586A', Y: '#FFD257', P: '#F5A6A6' }), rows: [
      '......KKKKKK......',
      '.....KAGGAAAK.....',
      '....KAGGAAAABK....',
      '..KKAGGAAAAAABKK..',
      '.KABAAAAAAAAABBAK.',
      'KBBBAAEAAAAEABBBBK',
      'KBBBAAEAAAAEAABBBK',
      'KBBBPAAWNNWAAPBBBK',
      'KBBBAAWWWWWWAABBBK',
      '.KKKKAWWWWWWBKAAK.',
      '....KRRRYYRRRKAK..',
      '....KBWWYWWWBKK...',
      '...KAAWWWWWWAAK...',
      '...KWWWWAAWWWWK...',
      '....KKKKKKKKKK....',
      '..................'
    ] },
    pet_cat: { pal: pal({ K: '#382117', E: '#2A1810', A: '#F2A85C', G: '#FFD09A', B: '#D4863B', W: '#FFF4E2', R: '#F58E9A', P: '#F5A6A6' }), rows: [
      '....K........K....',
      '...KAKKKKKKKKAK...',
      '..KARAAAAAAAARAK..',
      '..KAAAAABBAAAAAK..',
      '...KAGABAABAABK...',
      '...KAWEAAAEWABK...',
      '...KAEEAAAEEABK.K.',
      '...KPAAWRRWAAPKKAK',
      '...KAAWWWWWWAAKAAK',
      '...KAAWWWWWWBAKAAK',
      '....KAAAAAAAAKAABK',
      '....KBWWWWWWBKABK.',
      '...KAAWWWWWWAABK..',
      '...KWWWWAAWWWWK...',
      '....KKKKKKKKKK....',
      '..................'
    ] },
    pet_rabbit: { pal: pal({ K: '#382117', E: '#2A1810', W: '#FFF7EE', w: '#E7DAC8', P: '#F5A6A6' }), rows: [
      '....KWWK..KWWK....',
      '....KWPK..KPWK....',
      '....KWPK..KPWK....',
      '....KWPKKKKPWK....',
      '....KWWWWWWWWK....',
      '...KWWWWWWWWWWK...',
      '..KWWWWWWWWWWwWK..',
      '..KWWWEWWWWEWwWK..',
      '..KWPWEWPPWEWPWK..',
      '..KWWWWWwwWWWwWK..',
      '..KWwWWWWWWWwWWK..',
      '...KWwwwwwwwwWK...',
      '...KWWWWWWWWWWK...',
      '...KWWwwWWwwWWK...',
      '....KWWWwwWWWK....',
      '.....KKKKKKKK.....'
    ] },
    pet_chick: { pal: pal({ K: '#382117', E: '#2A1810', Y: '#FFDF6B', y: '#EDBE3C', O: '#F28C3C', W: '#FFF6D8', P: '#F5A6A6' }), rows: [
      '......KYKYK.......',
      '......KYYYYK......',
      '.....KKYYYYYK.....',
      '....KYWWYYYYYK....',
      '...KYWWYYYYYYYK...',
      '..KYYYYYYYYYYyYK..',
      '..KYYYEYYYYEYyYK..',
      '.KyYYYEYYYYEYyYyK.',
      '.KyYPYYYOOYYYPYyK.',
      '.KyYYYYYOOYYYYYyK.',
      '..KYYYYYYYYYYYYK..',
      '...KYYYYYYYYyYK...',
      '....KYYYYYyyYK....',
      '.....KyyyyyyK.....',
      '......KOKKOK......',
      '.....KOOKKOOK.....'
    ] },
    pet_squirrel: { pal: pal({ K: '#382117', E: '#2A1810', A: '#C98A52', G: '#E0B487', B: '#A2663A', W: '#FFF4E2', N: '#382117', Y: '#F2C14E', P: '#F5A6A6' }), rows: [
      '..............KK..',
      '...KKK...KKK.KBBK.',
      '..KABAKKKABAKBGBBK',
      '...KKGAAAAAKKBBGBK',
      '...KAGAAAAABKKBGBK',
      '...KWEAAAEWBKKBGBK',
      '...KEEAAAEEBKKBBBK',
      '..KPAAWNNAAAKKBBBK',
      '...KAWWWWWAPKKBGBK',
      '...KAWWWWWBAKKBBBK',
      '...KAAAAAAAAKBBGBK',
      '...KAWWWBBBAKBBBK.',
      '...KAWWWYGYAKBGK..',
      '...KAWWWYYYAKBBK..',
      '....KKKKKKKK.KK...',
      '..................'
    ] },
    pet_butterfly: { pal: pal({ K: '#382117', A: '#F58BB0', B: '#A98AD8', Y: '#FFE07A', W: '#FFFFFF', D: '#382117' }), rows: [
      '...KKYK..KYKK...',
      '..KAAADKKDAAAK..',
      '.KAAAAADDAAAAAK.',
      'KAAYYAAKKAAYYAAK',
      'KAAAAAAKKAAAAAAK',
      '.KAAAAADDAAAAAK.',
      '..KBBBBDDBBBBK..',
      '.KBWWBBDDBBWWBK.',
      '.KBBBBBDDBBBBBK.',
      '..KBBBKDDKBBBK..',
      '...KKKKDDKKKK...',
      '.......KK.......'
    ] }
  };
  for (var pid in PETS_DEF) {
    var pd = PETS_DEF[pid];
    SPR[pid] = { w: pd.rows[0].length, h: pd.rows.length, pal: pd.pal, rows: pd.rows };
  }

  ART.item = ART.item || function (id) {
    var s = SPR[id];
    if (!s) return '';
    return ART.pix(s.w, s.h, [{ rows: s.rows, x: 0, y: 0, pal: s.pal }], 'item-svg item-' + id);
  };

  ART.pet = function (id) {
    var s = SPR[id];
    if (!s) return '';
    return ART.pix(s.w, s.h, [{ rows: s.rows, x: 0, y: 0, pal: s.pal }], 'pet-svg pet-' + id);
  };





  /* ── 도트 아이소메트릭 '야외 정원(테라스)' 배경 5종 (125×100 픽셀 격자) ─────────
     선명한 1px #382117 도트 아웃라인 + 2~3톤 픽셀 셀 셰이딩
     · 바닥: 푸른 잔디밭(부드러운 투톤 픽셀 질감) + 앞쪽 두툼한 잔디 립·흙 단면
     · 뒤쪽 ㄱ자 두 면: 높은 실내 벽 대신 낮고 아기자기한 정원 울타리
       아침=우드 울타리+생울타리 덤불+전구 가랜드 / 봄꽃=흰 격자 울타리+아치 게이트+분홍 꽃덤불
       노을=테라코타 낮은 벽돌담+담쟁이 덩굴 / 가을=단풍 덩굴 나무 울타리 / 별빛=흰 트렐리스+반딧불이+별밤 */
  var RW = 125, RH = 100, LX = 12, BX = 62, RXc = 112, BY = 42, LY = 67, RY = 67, FY = 92;
  /* 플로팅 UI(TODAY 카드·+ 버튼·빈 정원 알약)가 덮는 영역 — 장식을 이 안에 두지 않는다 */
  var SAFE_BOXES = [[0, 0, 57, 35], [104, 0, 125, 25], [10, 72, 115, 88]];
  var THEMES = {
 "bg_morning": {
  "out": "#382117",
  "out2": "#6B4A33",
  "grass1": "#B2DC90",
  "grass2": "#A3CF82",
  "grassHi": "#C9E9A6",
  "grassSh": "#8FBC74",
  "lip": "#CDED9F",
  "lip2": "#84BA68",
  "soil": "#B07A4C",
  "soilD": "#8E603A",
  "pebble": "#D3A376",
  "woodL": "#EFC791",
  "wood": "#D6A268",
  "woodD": "#B17C4B",
  "post": "#C58F58",
  "rail": "#B5804F",
  "railHi": "#E2B47C",
  "lf1": "#8FC283",
  "lf2": "#6FA36B",
  "lf3": "#557F58",
  "lfHi": "#B8DC9A",
  "lfWarm": "#A6D18F",
  "fl1": "#FFF2D6",
  "fl2": "#F5C96A",
  "fl3": "#F0A0A8",
  "bulb": "#FFD35C",
  "bulbCore": "#FFF4C0",
  "wire": "#6B4A33",
  "accent": [
   [
    18,
    26,
    "#FFFFFF"
   ],
   [
    64,
    8,
    "#FFFFFF"
   ],
   [
    84,
    12,
    "#FFFFFF"
   ],
   [
    116,
    46,
    "#FFFFFF"
   ],
   [
    4,
    50,
    "#FFFFFF"
   ]
  ],
  "accentHi": "#E9F3D8"
 },
 "bg_spring": {
  "out": "#382117",
  "out2": "#8A6A5E",
  "grass1": "#BDE5A0",
  "grass2": "#AEDA92",
  "grassHi": "#D4F0B8",
  "grassSh": "#97C682",
  "lip": "#D8F2B4",
  "lip2": "#8EC172",
  "soil": "#B37D50",
  "soilD": "#90623C",
  "pebble": "#D6A87C",
  "woodL": "#FFFFFF",
  "wood": "#FFF9F5",
  "woodD": "#DCC8C4",
  "post": "#FFFDF9",
  "rail": "#EADAD6",
  "railHi": "#FFFFFF",
  "lf1": "#9ACE92",
  "lf2": "#79B07A",
  "lf3": "#5E9263",
  "lfHi": "#C5E6B2",
  "lfWarm": "#B4DDA6",
  "fl1": "#F9B3C4",
  "fl2": "#FCD6DF",
  "fl3": "#F27E9C",
  "blossom": "#F7A7BC",
  "blossom2": "#FFE2EA",
  "archFl": "#F58CA6",
  "accent": [
   [
    8,
    44,
    "#F8B8C8"
   ],
   [
    16,
    30,
    "#F8B8C8"
   ],
   [
    72,
    10,
    "#F8B8C8"
   ],
   [
    96,
    28,
    "#F8B8C8"
   ],
   [
    116,
    40,
    "#F8B8C8"
   ],
   [
    6,
    64,
    "#F8B8C8"
   ],
   [
    120,
    72,
    "#F8B8C8"
   ],
   [
    62,
    30,
    "#F8B8C8"
   ]
  ],
  "accentHi": "#FFFFFF"
 },
 "bg_sunset": {
  "out": "#382117",
  "out2": "#6B4A33",
  "grass1": "#B3CE86",
  "grass2": "#A4BF76",
  "grassHi": "#C7DC96",
  "grassSh": "#90AA66",
  "lip": "#C6DD98",
  "lip2": "#8AA662",
  "soil": "#A87048",
  "soilD": "#865636",
  "pebble": "#C9946A",
  "brickL": "#DD976E",
  "brick": "#CC8259",
  "brickD": "#B56C48",
  "mortar": "#F0C7A2",
  "coping": "#EDB58D",
  "copingD": "#D39468",
  "vine": "#86994F",
  "vineHi": "#AEBB6C",
  "vineD": "#5F7239",
  "vineMid": "#9BAB60",
  "fl1": "#F2B37E",
  "fl2": "#E07F55",
  "accent": [
   [
    10,
    34,
    "#E8935E"
   ],
   [
    64,
    8,
    "#E8935E"
   ],
   [
    98,
    18,
    "#E8935E"
   ],
   [
    116,
    34,
    "#E8935E"
   ],
   [
    6,
    52,
    "#E8935E"
   ],
   [
    120,
    56,
    "#E8935E"
   ]
  ],
  "accentHi": "#F5CB8E"
 },
 "bg_autumn": {
  "out": "#382117",
  "out2": "#5E3D25",
  "grass1": "#B5CC86",
  "grass2": "#A6BD75",
  "grassHi": "#CBDF9A",
  "grassSh": "#90A865",
  "lip": "#C9DF99",
  "lip2": "#8DA962",
  "soil": "#A66F46",
  "soilD": "#835434",
  "pebble": "#C79268",
  "woodL": "#DFB27A",
  "wood": "#BE8C55",
  "woodD": "#986A3E",
  "post": "#AB7948",
  "rail": "#986A3E",
  "railHi": "#CFA067",
  "lf1": "#D9823F",
  "lf2": "#C45A3A",
  "lf3": "#E7B24E",
  "lfHi": "#F3CE74",
  "lfDeep": "#A8482F",
  "lfWarm": "#E59A46",
  "trunk": "#8A5B3B",
  "trunkD": "#6A432B",
  "vine": "#C45A3A",
  "vineHi": "#E7B24E",
  "vineD": "#A8482F",
  "fl1": "#F1C15C",
  "fl2": "#D9813F",
  "accent": [
   [
    8,
    42,
    "#D9823F"
   ],
   [
    16,
    28,
    "#E7B24E"
   ],
   [
    30,
    16,
    "#C45A3A"
   ],
   [
    58,
    12,
    "#E7B24E"
   ],
   [
    92,
    16,
    "#D9823F"
   ],
   [
    110,
    30,
    "#C45A3A"
   ],
   [
    118,
    50,
    "#E7B24E"
   ],
   [
    6,
    62,
    "#C45A3A"
   ],
   [
    118,
    70,
    "#D9823F"
   ],
   [
    88,
    42,
    "#E7B24E"
   ]
  ],
  "accentHi": "#F3CE74"
 },
 "bg_night": {
  "out": "#221723",
  "out2": "#3A3350",
  "grass1": "#4E7D6C",
  "grass2": "#426F60",
  "grassHi": "#5F8F7A",
  "grassSh": "#35594F",
  "lip": "#63967F",
  "lip2": "#426B5C",
  "soil": "#453B4C",
  "soilD": "#2F2838",
  "pebble": "#6C5F78",
  "woodL": "#E4EAFB",
  "wood": "#C5CEEA",
  "woodD": "#8F9CC4",
  "post": "#D2DAF2",
  "rail": "#A9B4D8",
  "railHi": "#EDF1FF",
  "lf1": "#4F7C6C",
  "lf2": "#3D6659",
  "lf3": "#2E4F47",
  "lfHi": "#6E9E88",
  "lfWarm": "#5A8977",
  "star1": "#FFF6D8",
  "star2": "#C9D4F2",
  "moon": "#FFF0BE",
  "accent": [],
  "accentHi": "#FFFFFF"
 }
};

  function safe(x, y) {
    for (var i = 0; i < SAFE_BOXES.length; i++) {
      var b = SAFE_BOXES[i];
      if (x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]) return false;
    }
    return true;
  }
  function mod(a, b) { return ((a % b) + b) % b; }
  function ytop(x) { if (x <= BX) return BY + Math.floor((63 - x) / 2); return BY + Math.floor((x - 61) / 2); }
  function yfront(x) { if (x <= BX) return LY + Math.floor((x - LX) / 2); return RY + Math.floor((RXc - x) / 2); }
  function rnd(v) { return Math.floor(v + 0.5); }
  var HSH_A = BigInt(73856093), HSH_B = BigInt(19349663), HSH_M = BigInt(1274126177), HSH_K = BigInt(13), HSH_MASK = BigInt(0x7fffffff);
  function hsh(x, y, m) {
    var v = (BigInt(x) * HSH_A) ^ (BigInt(y) * HSH_B);
    v = ((v ^ (v >> HSH_K)) * HSH_M) & HSH_MASK;
    return Number(v % BigInt(m));
  }

  function Canvas() {
    this.g = [];
    for (var y = 0; y < RH; y++) { var row = new Array(RW); for (var x = 0; x < RW; x++) row[x] = null; this.g.push(row); }
  }
  Canvas.prototype.px = function (x, y, c) { if (x >= 0 && x < RW && y >= 0 && y < RH) this.g[y][x] = c; };

  function fk(x, y) { return x + ',' + y; }
  function fhas(fd, x, y) { return Object.prototype.hasOwnProperty.call(fd, fk(x, y)); }
  function fset(fd, x, y, c) { fd[fk(x, y)] = c; }
  function eachFd(fd, fn) {
    for (var k in fd) { var p = k.split(','); fn(+p[0], +p[1], fd[k]); }
  }

  /* ── 공통: 잔디 바닥 + 잔디 립·흙 단면 ── */
  function drawFloor(cv, T, theme) {
    var y, x;
    for (y = BY; y <= FY; y++) {
      var half = y <= LY ? (y - BY) * 2 : (FY - y) * 2;
      for (x = BX - half; x <= BX + half; x++) {
        var k = x + 2 * y;
        var band = Math.floor(k / 9) % 2;
        var c = band ? T.grass2 : T.grass1;
        var kk = mod(k, 9);
        if (kk === 0 && mod(x + y, 2) === 0) c = band ? T.grass1 : T.grass2;
        else if (kk === 1 && mod(x + y, 2) === 1) c = band ? T.grass1 : T.grass2;
        var h = hsh(x, y, 71);
        if (h === 0) c = T.grassHi;
        else if (h === 1 && band === 0) c = T.grass2;
        cv.px(x, y, c);
      }
    }
    for (x = LX; x <= RXc; x++) {
      var yt = ytop(x);
      cv.px(x, yt, T.grassSh);
      if (x % 2 === 0) cv.px(x, yt + 1, T.grassSh);
    }
    if (theme === 'bg_spring') {
      for (y = BY + 1; y <= FY; y++) for (x = BX - 55; x <= BX + 55; x++) {
        if (hsh(x, y, 173) === 0) {
          cv.px(x, y, hsh(x, y, 7) % 2 ? T.fl1 : T.fl3);
          if (hsh(x, y, 5) % 3 === 0) cv.px(x + 1, y, T.fl2);
        }
      }
    } else if (theme === 'bg_morning') {
      for (y = BY + 1; y <= FY; y++) for (x = BX - 55; x <= BX + 55; x++) {
        if (hsh(x, y, 197) === 0) {
          cv.px(x, y, T.fl1);
          if (hsh(x, y, 3) % 2 === 0) cv.px(x, y - 1, T.fl2);
        }
      }
    } else if (theme === 'bg_sunset') {
      for (y = BY + 1; y <= FY; y++) for (x = BX - 55; x <= BX + 55; x++) {
        if (hsh(x, y, 211) === 0) cv.px(x, y, T.fl1);
        else if (hsh(x, y, 223) === 0) cv.px(x, y, T.fl2);
      }
    } else if (theme === 'bg_autumn') {
      var cols = [T.lf1, T.lf2, T.lf3];
      for (y = BY + 1; y <= FY; y++) for (x = BX - 55; x <= BX + 55; x++) {
        if (hsh(x, y, 191) === 0) {
          cv.px(x, y, cols[hsh(x, y, 5) % 3]);
          if (hsh(x, y, 11) % 3 === 0) cv.px(x + 1, y, cols[hsh(x, y, 13) % 3]);
        }
      }
    }
  }

  function drawFront(cv, T) {
    for (var x = LX; x <= RXc; x++) {
      var yf = yfront(x);
      var over = (x % 5 === 0 || x % 5 === 1 || x % 5 === 2);
      var peb = (hsh(x, 7, 23) === 0);
      cv.px(x, yf + 1, T.lip);
      cv.px(x, yf + 2, T.lip2);
      if (over) {
        cv.px(x, yf + 3, T.lip2);
        cv.px(x, yf + 4, T.soil);
      } else {
        cv.px(x, yf + 3, T.soil);
        cv.px(x, yf + 4, peb ? T.pebble : T.soilD);
      }
      cv.px(x, yf + 5, T.soilD);
      cv.px(x, yf + 6, T.out);
    }
  }

  /* ── 요소 그리기 도우미 ── */
  function paint(cv, fd, out, sides, top) {
    eachFd(fd, function (x, y, c) { cv.px(x, y, c); });
    if (top !== false) {
      eachFd(fd, function (x, y) { if (!fhas(fd, x, y - 1)) cv.px(x, y - 1, out); });
    }
    if (sides) {
      var x0 = 1e9, x1 = -1e9;
      eachFd(fd, function (x) { if (x < x0) x0 = x; if (x > x1) x1 = x; });
      eachFd(fd, function (x, y) {
        if (x === x0 && !fhas(fd, x - 1, y)) cv.px(x - 1, y, out);
        if (x === x1 && !fhas(fd, x + 1, y)) cv.px(x + 1, y, out);
      });
    }
  }
  function paintOutlineAll(cv, fd, out) {
    var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    eachFd(fd, function (x, y) {
      for (var i = 0; i < 4; i++) {
        var nx = x + dirs[i][0], ny = y + dirs[i][1];
        if (!fhas(fd, nx, ny)) cv.px(nx, ny, out);
      }
    });
    eachFd(fd, function (x, y, c) { cv.px(x, y, c); });
  }
  function blob(fd, cx, cy, rx, ry, cols, hi, warm, dots, dotMod, hiMod) {
    dotMod = dotMod || 11; hiMod = hiMod || 11;
    var dx, dy;
    for (dy = -ry; dy <= ry; dy++) for (dx = -rx; dx <= rx; dx++) {
      var ex = dx / rx, ey = dy / ry, e = ex * ex + ey * ey;
      if (e > 1.0) continue;
      var c = cols[0];
      if (dy > ry * 0.28 || e > 0.86) c = cols[1];
      if (dy > ry * 0.64) c = cols[2];
      var a = mod((cx + dx) * 3 + (cy + dy) * 5, hiMod);
      if (hi && dy < -ry * 0.15 && e < 0.62) {
        if (a === 0) c = hi; else if (a === 5 && warm) c = warm;
      }
      if (dots && dy > -ry * 0.25 && e < 0.80 && hsh(cx + dx, cy + dy, 17) % dotMod === 0) {
        c = dots[hsh(cx + dx, cy + dy, 3) % dots.length];
      }
      fset(fd, cx + dx, cy + dy, c);
    }
  }

  /* ── 울타리: 우드 피켓 (아침 / 가을) ── */
  function woodPiece(f, x, base, d, T, H) {
    var rails = [2, 3, 6, 7];
    for (var i = 0; i < rails.length; i++) {
      var r = rails[i];
      var c = (r === 3 || r === 7) ? T.railHi : T.rail;
      fset(f, x, base - r, c);
    }
    if ((d >= 4 && d <= 6) || (d >= 9 && d <= 11)) {
      var c0 = d < 8 ? 5 : 10;
      for (var rr = 0; rr < H; rr++) {
        var yy = base - rr;
        if (rr === H - 1) { if (d === c0) fset(f, x, yy, T.wood); continue; }
        fset(f, x, yy, d === c0 - 1 ? T.woodL : (d === c0 + 1 ? T.woodD : T.wood));
      }
    }
    if (d >= 0 && d <= 2) {
      for (var r2 = 0; r2 < H + 2; r2++) {
        if (r2 === H + 1 && d !== 1) continue;
        var c2 = d === 0 ? T.woodL : (d === 2 ? T.woodD : T.post);
        if (r2 === H) c2 = T.woodL;
        fset(f, x, base - r2, c2);
      }
    }
  }
  function fenceWood(cv, T, H, skip) {
    var f = {}; H = H || 11;
    for (var x = LX; x <= RXc; x++) {
      if (skip && x >= skip[0] && x <= skip[1]) continue;
      woodPiece(f, x, ytop(x) - 1, mod(x - BX, 12), T, H);
    }
    paint(cv, f, T.out, true, true);
    return f;
  }

  /* ── 울타리: 흰 격자 / 트렐리스 (봄 / 별빛) ── */
  function fenceLattice(cv, T, H, P, step, skip, night) {
    var f = {}, topPts = {}; H = H || 11; P = P || 14; step = step || 5;
    for (var x = LX; x <= RXc; x++) {
      if (skip && x >= skip[0] && x <= skip[1]) continue;
      var base = ytop(x) - 1;
      var d = mod(x - BX, P);
      if (d >= 0 && d <= 2) {
        for (var r = 0; r < H + 2; r++) {
          if (r === H + 1 && d !== 1) continue;
          var c = d === 0 ? T.woodL : (d === 2 ? T.woodD : T.post);
          if (r === H + 1) c = T.woodL;
          fset(f, x, base - r, c);
        }
        if (d === 1) {
          fset(f, x, base - H - 2, T.wood);
          fset(f, x, base - H - 3, T.woodL);
          fset(topPts, x, base - H - 3, 1);
        }
        continue;
      }
      fset(f, x, base - (H - 1), T.railHi);
      fset(f, x, base - (H - 2), T.rail);
      fset(f, x, base, T.rail);
      fset(f, x, base - 1, T.rail);
      fset(topPts, x, base - (H - 1), 1);
      for (var r2 = 2; r2 < H - 2; r2++) {
        if (night) {
          if (r2 % step === 0 || mod(x - BX, step) === 0) fset(f, x, base - r2, (r2 % step === 0) ? T.rail : T.wood);
        } else {
          var a = mod(x + r2, step) === 0, b = mod(x - r2, step) === 0;
          if (a && b) fset(f, x, base - r2, T.woodD);
          else if (a) fset(f, x, base - r2, T.woodL);
          else if (b) fset(f, x, base - r2, T.woodD);
        }
      }
    }
    eachFd(topPts, function (x, y) { if (!fhas(f, x, y - 1)) cv.px(x, y - 1, T.out); });
    eachFd(f, function (x, y, c) { cv.px(x, y, c); });
    var x0 = 1e9, x1 = -1e9;
    eachFd(f, function (x) { if (x < x0) x0 = x; if (x > x1) x1 = x; });
    eachFd(f, function (x, y) {
      if (x === x0 && !fhas(f, x - 1, y)) cv.px(x - 1, y, T.out);
      if (x === x1 && !fhas(f, x + 1, y)) cv.px(x + 1, y, T.out);
    });
    return f;
  }

  /* ── 울타리: 테라코타 벽돌담 (노을) ── */
  function wallBrick(cv, T, H) {
    var f = {}; H = H || 10;
    for (var x = LX; x <= RXc; x++) {
      var base = ytop(x) - 1;
      for (var r = 0; r < H; r++) {
        var yy = base - r;
        if (r >= H - 2) { fset(f, x, yy, r === H - 1 ? T.coping : T.copingD); continue; }
        var course = Math.floor(r / 3), rr = r % 3, off = (course * 3) % 6;
        var c;
        if (rr === 0 || mod(x + off, 6) === 0) c = T.mortar;
        else {
          var bi = Math.floor((x + off) / 6) % 2;
          c = bi === 0 ? T.brickL : T.brick;
          if (rr === 2) c = bi ? T.brickD : T.brick;
        }
        fset(f, x, yy, c);
      }
    }
    paint(cv, f, T.out, true, true);
    return f;
  }

  /* ── 뒤쪽 장식 ── */
  function bushes(cv, T, baseH, clusters, dots, dotMod) {
    var fd = {}, cols = [T.lf1, T.lf2, T.lf3];
    for (var i = 0; i < clusters.length; i++) {
      var cl = clusters[i];
      blob(fd, cl[0], ytop(cl[0]) - baseH + 1, cl[1], cl[2], cols, T.lfHi, T.lfWarm, dots, dotMod || 11);
    }
    paint(cv, fd, T.out);
  }

  function garlandMorning(cv, T, H) {
    var poles = [14, 38, 62, 86, 110], topOf = {}, f = {}, i, y;
    for (i = 0; i < poles.length; i++) {
      var x0 = poles[i];
      var top = ytop(x0) - 1 - (H + 3);
      for (y = top; y < ytop(x0); y++) {
        fset(f, x0, y, T.post);
        fset(f, x0 + 1, y, T.woodD);
        if (y === top) { fset(f, x0, y, T.woodL); fset(f, x0 + 1, y, T.wood); }
      }
      topOf[x0 + 1] = top - 1;
    }
    paint(cv, f, T.out);
    var wire = {}, bulbs = {};
    for (i = 0; i < poles.length - 1; i++) {
      var xa = poles[i] + 1, xb = poles[i + 1] + 1;
      var ya = topOf[xa], yb = topOf[xb], span = xb - xa;
      for (var x = xa; x <= xb; x++) {
        var t = (x - xa) / span;
        var baseY = ya + (yb - ya) * t;
        var sag = 3.2 * Math.sin(Math.PI * t);
        var y2 = rnd(baseY + sag);
        fset(wire, x, y2, T.wire);
        if ((x - xa) % 6 === 3 && x < xb - 1) {
          fset(bulbs, x, y2 + 1, T.bulb); fset(bulbs, x + 1, y2 + 1, T.bulb);
          fset(bulbs, x, y2 + 2, T.bulbCore); fset(bulbs, x + 1, y2 + 2, T.bulbCore);
        }
      }
    }
    eachFd(bulbs, function (x, y, c) { cv.px(x, y, c); });
    eachFd(wire, function (x, y, c) { cv.px(x, y, c); });
    eachFd(bulbs, function (x, y) {
      if (!fhas(bulbs, x, y - 1) && !fhas(wire, x, y - 1)) cv.px(x, y - 1, T.out);
    });
  }

  function archSpring(cv, T, cx, half) {
    var f = {}, top = 29, y, dx, i;
    var sxs = [cx - half, cx + half];
    for (var si = 0; si < 2; si++) {
      var sx = sxs[si], base = ytop(sx) - 1;
      for (y = top; y <= base; y++) for (dx = -1; dx <= 1; dx++) {
        var c = dx === -1 ? T.woodL : (dx === 1 ? T.woodD : T.wood);
        if (dx === 1 && y % 3 === 0) c = T.woodD;
        fset(f, sx + dx, y, c);
      }
    }
    var rxO = half + 1.5, ryO = 9.0, rxI = half - 3.5, ryI = 4.6;
    for (var x = cx - half - 2; x <= cx + half + 2; x++) {
      for (y = top - 11; y <= top; y++) {
        var nx = (x - cx) / rxO, ny = (top - y) / ryO;
        var eo = nx * nx + ny * ny;
        var ix = (x - cx) / rxI, iy = (top - y) / ryI;
        var di = ix * ix + iy * iy;
        if (eo <= 1.0 && di > 1.0) {
          var c2 = T.wood;
          if (y % 3 === 0 && x % 2 === 0) c2 = T.woodD;
          if ((x + y) % 5 === 0) c2 = T.woodL;
          fset(f, x, y, c2);
        }
      }
    }
    var blooms = [[cx - 10, top - 3], [cx - 9, top - 7], [cx - 5, top - 10], [cx - 1, top - 11],
      [cx + 4, top - 10], [cx + 8, top - 8], [cx + 11, top - 4],
      [cx - 11, top + 3], [cx + 12, top + 2], [cx - 10, top - 8], [cx + 10, top - 7]];
    for (i = 0; i < blooms.length; i++) {
      var bx = blooms[i][0], by = blooms[i][1];
      fset(f, bx, by, T.archFl);
      fset(f, bx + 1, by, T.blossom2);
      fset(f, bx, by + 1, T.archFl);
      if (i % 2 === 0) fset(f, bx + 1, by + 1, T.lf2); else fset(f, bx - 1, by, T.lf2);
    }
    paintOutlineAll(cv, f, T.out);
  }

  function ivyCascade(cv, T, clusters, holes, H) {
    var fd = {}, ci, i;
    for (ci = 0; ci < clusters.length; ci++) {
      var cx = clusters[ci][0], rx = clusters[ci][1], maxd = clusters[ci][2];
      var cols = clusters[ci][3], hi = clusters[ci][4], warm = clusters[ci][5];
      for (var dx = -rx; dx <= rx; dx++) {
        var x = cx + dx;
        if (x < LX || x > RXc) continue;
        var ex = dx / (rx + 0.5);
        var e = 1.0 - ex * ex;
        if (e < 0) continue;
        var depth = rnd(maxd * Math.pow(e, 0.5));
        var wob = (depth > 1 && e > 0.25) ? (hsh(x, 3, 3) % 2) : 0;
        var bump = (hsh(x, 7, 4) === 0 && e > 0.35) ? 1 : 0;
        var top = ytop(x) - H - 1 - bump;
        var last = depth + wob + bump;
        for (i = 0; i <= last; i++) {
          var y = top + i;
          var c = cols[0];
          if (i >= last) c = cols[1];
          else if (i >= last - 1) c = (x % 2 === 0) ? cols[1] : cols[0];
          var a = mod(x * 3 + y * 5, 9);
          if (i <= 1 && a === 0) c = hi;
          else if (i <= 1 && a === 4 && warm) c = warm;
          fset(fd, x, y, c);
        }
      }
    }
    if (holes) {
      for (ci = 0; ci < holes.length; ci++) {
        var hx = holes[ci][0], ln = holes[ci][1];
        for (i = 0; i < ln; i++) {
          var xx = hx + (i % 4 === 3 ? 1 : 0);
          var yy = ytop(hx) - H + i;
          if (!fhas(fd, xx, yy)) fset(fd, xx, yy, i % 2 === 0 ? T.vine : T.vineHi);
          if (i % 3 === 1 && !fhas(fd, xx + 1, yy)) fset(fd, xx + 1, yy, T.vineD);
        }
      }
    }
    paint(cv, fd, T.out);
  }

  function autumnTree(cv, T, cx) {
    var f = {}, y;
    var base = ytop(cx) + 2, trunkTop = 30;
    for (y = trunkTop; y <= base; y++) {
      fset(f, cx - 1, y, T.trunkD); fset(f, cx, y, T.trunk); fset(f, cx + 1, y, T.trunkD);
      if (y > base - 6) { fset(f, cx - 2, y, T.trunkD); fset(f, cx + 2, y, T.trunkD); }
    }
    fset(f, cx - 4, trunkTop + 1, T.trunk); fset(f, cx - 5, trunkTop, T.trunk);
    fset(f, cx + 4, trunkTop + 1, T.trunk); fset(f, cx + 5, trunkTop, T.trunk);
    paint(cv, f, T.out);
    var fd = {}, cols = [T.lf1, T.lf2, T.lfDeep];
    var dots = [T.lf2, T.lf3];
    blob(fd, cx, 22, 11, 8, cols, T.lfHi, T.lf3, dots, 13);
    blob(fd, cx - 7, 27, 5, 4, cols, T.lfHi, T.lf3, dots, 13);
    blob(fd, cx + 7, 27, 5, 4, cols, T.lfHi, T.lf3, dots, 13);
    paint(cv, fd, T.out);
  }

  function nightSky(cv, T) {
    var stars = [[60, 8], [70, 14], [82, 6], [94, 14], [102, 26], [66, 26], [88, 26], [76, 36],
      [108, 40], [60, 40], [4, 40], [8, 52], [120, 52], [3, 28], [120, 30], [96, 44], [48, 44]];
    for (var i = 0; i < stars.length; i++) {
      var x = stars[i][0], y = stars[i][1];
      if (!safe(x, y)) continue;
      cv.px(x, y, i % 3 ? T.star1 : T.star2);
      if (i % 4 === 0) { cv.px(x + 1, y, T.star1); cv.px(x, y - 1, T.star1); }
    }
    var cx = 96, cy = 10, r = 5;
    for (var yy = cy - 6; yy <= cy + 6; yy++) for (var xx = cx - 6; xx <= cx + 6; xx++) {
      var d1 = (xx - cx) * (xx - cx) + (yy - cy) * (yy - cy);
      var d2 = (xx - cx - 2) * (xx - cx - 2) + (yy - cy + 1) * (yy - cy + 1);
      if (d1 <= r * r && d2 > (r - 1) * (r - 1)) cv.px(xx, yy, T.moon);
    }
  }

  function nightFireflies(cv, T) {
    var pts = [[26, 52, 1], [40, 46, 0], [52, 36, 0], [64, 40, 1], [74, 52, 0], [86, 42, 0], [100, 50, 1],
      [110, 58, 0], [20, 60, 0], [34, 64, 1], [48, 58, 0], [58, 74, 0], [72, 68, 1], [88, 76, 0],
      [104, 66, 0], [44, 80, 0], [80, 58, 0]];
    for (var i = 0; i < pts.length; i++) {
      var x = pts[i][0], y = pts[i][1], big = pts[i][2];
      cv.px(x, y, '#FFF8C4');
      cv.px(x - 1, y, '#D9E688'); cv.px(x + 1, y, '#D9E688');
      cv.px(x, y - 1, '#D9E688'); cv.px(x, y + 1, '#B7CB72');
      if (big) {
        cv.px(x - 1, y - 1, '#9EB562'); cv.px(x + 1, y - 1, '#9EB562');
        cv.px(x - 1, y + 1, '#8AA257'); cv.px(x + 1, y + 1, '#8AA257');
      }
    }
  }

  function accents(cv, T, theme) {
    if (theme === 'bg_night') return;
    var hi = T.accentHi;
    for (var i = 0; i < T.accent.length; i++) {
      var x = T.accent[i][0], y = T.accent[i][1], c = T.accent[i][2];
      if (!safe(x, y)) continue;
      if (theme === 'bg_spring') { cv.px(x, y, c); cv.px(x + 1, y, c); cv.px(x, y + 1, hi); }
      else if (theme === 'bg_autumn') { cv.px(x, y, c); cv.px(x + 1, y, c); cv.px(x, y + 1, i % 2 ? hi : T.lfDeep); }
      else if (theme === 'bg_sunset') { cv.px(x - 1, y - 1, '#8A5C40'); cv.px(x, y, '#8A5C40'); cv.px(x + 1, y - 1, '#8A5C40'); }
      else if (theme === 'bg_morning') { cv.px(x, y, c); cv.px(x, y - 1, hi); }
    }
  }

  function buildRoom(theme) {
    var T = THEMES[theme] || THEMES.bg_morning;
    var cv = new Canvas();
    var x;

    if (theme === 'bg_night') nightSky(cv, T);
    accents(cv, T, theme);

    if (theme === 'bg_morning') {
      bushes(cv, T, 11, [[24, 8, 7], [40, 7, 6], [78, 8, 7], [96, 9, 8], [108, 6, 6]], [T.fl1, T.fl2], 11);
      fenceWood(cv, T, 11, null);
      garlandMorning(cv, T, 11);
    } else if (theme === 'bg_spring') {
      bushes(cv, T, 10, [[22, 8, 7], [36, 7, 6], [98, 9, 8], [110, 6, 6]], [T.blossom, T.blossom2, T.fl3], 7);
      archSpring(cv, T, 78, 9);
      fenceLattice(cv, T, 10, 14, 5, [68, 88], false);
    } else if (theme === 'bg_sunset') {
      wallBrick(cv, T, 10);
      ivyCascade(cv, T, [
        [24, 8, 8, [T.vine, T.vineD, T.vineD], T.vineHi, T.vineMid],
        [44, 6, 7, [T.vine, T.vineD, T.vineD], T.vineHi, T.vineMid],
        [72, 7, 9, [T.vine, T.vineD, T.vineD], T.vineHi, T.vineMid],
        [94, 8, 8, [T.vine, T.vineD, T.vineD], T.vineHi, T.vineMid],
        [109, 5, 6, [T.vine, T.vineD, T.vineD], T.vineHi, T.vineMid]
      ], [[22, 7], [74, 8], [96, 6]], 10);
    } else if (theme === 'bg_autumn') {
      autumnTree(cv, T, 76);
      fenceWood(cv, T, 11, null);
      ivyCascade(cv, T, [
        [26, 8, 6, [T.lf1, T.lf2, T.lfDeep], T.lfHi, T.lf3],
        [47, 6, 5, [T.lf1, T.lf2, T.lfDeep], T.lfHi, T.lf3],
        [98, 8, 6, [T.lf1, T.lf2, T.lfDeep], T.lfHi, T.lf3],
        [110, 4, 4, [T.lf1, T.lf2, T.lfDeep], T.lfHi, T.lf3]
      ], [[24, 5], [100, 5]], 11);
    } else if (theme === 'bg_night') {
      fenceLattice(cv, T, 10, 14, 4, null, true);
    }

    drawFloor(cv, T, theme);
    for (x = LX; x <= RXc; x++) cv.px(x, ytop(x), T.grassSh);
    drawFront(cv, T);
    if (theme === 'bg_night') nightFireflies(cv, T);

    /* 그리디 사각형 병합 → SVG rect (crispEdges) */
    var g = cv.g, used = [], out = [], y;
    for (y = 0; y < RH; y++) { used.push(new Array(RW)); for (x = 0; x < RW; x++) used[y][x] = false; }
    for (y = 0; y < RH; y++) {
      x = 0;
      while (x < RW) {
        if (used[y][x] || !g[y][x]) { x++; continue; }
        var c0 = g[y][x], st = x;
        while (x < RW && g[y][x] === c0 && !used[y][x]) x++;
        var ww = x - st, hh = 1, okk;
        while (y + hh < RH) {
          okk = true;
          for (var xx = st; xx < x; xx++) { if (used[y + hh][xx] || g[y + hh][xx] !== c0) { okk = false; break; } }
          if (!okk) break;
          hh++;
        }
        for (var yy = y; yy < y + hh; yy++) for (var x2 = st; x2 < x; x2++) used[yy][x2] = true;
        out.push('<rect x="' + st + '" y="' + y + '" width="' + ww + '" height="' + hh + '" fill="' + c0 + '"/>');
      }
    }
    return '<svg class="pix room-svg room-' + theme + '" viewBox="0 0 ' + RW + ' ' + RH + '" preserveAspectRatio="xMidYMid meet" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + out.join('') + '</svg>';
  }

  var bgCache = {};
  ART.bg = function (themeId) {
    var id = THEMES[themeId] ? themeId : 'bg_morning';
    if (!bgCache[id]) bgCache[id] = buildRoom(id);
    return bgCache[id];
  };

  /* 헤더 로고 — 작은 도트 새싹 마크 */
  ART.logoMark = function () {
    var rows = [
      '.....KK.....',
      '...KKGGKK...',
      '..KGGGGGGK..',
      '..KGGgGGGK..',
      '...KKgGKK...',
      '.....KgK....',
      '..KK.KgK.KK.',
      '.KGGKKgKKGGK',
      '.KGGGGgGGGGK',
      '..KKKYYKKK..',
      '....KKKK....'
    ];
    return ART.pix(12, 11, [{ rows: rows, x: 0, y: 0, pal: pal({ G: '#7FA77E', g: '#4E7C5A', Y: '#E7B54C' }) }], 'logo-svg');
  };

  /* 모든 스프라이트·배경 검증 */
  ART.__validateGarden = function () {
    var errs = [];
    for (var id in SPR) {
      var rows = SPR[id].rows, w = SPR[id].w;
      if (rows.length !== SPR[id].h) errs.push(id + ' height ' + rows.length + ' != ' + SPR[id].h);
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].length !== w) errs.push(id + ' row ' + i + ' len ' + rows[i].length + ' != ' + w + ' :: ' + rows[i]);
      }
      for (var r = 0; r < rows.length; r++) {
        for (var c = 0; c < rows[r].length; c++) {
          var ch = rows[r].charAt(c);
          if (ch !== '.' && ch !== ' ' && !SPR[id].pal[ch]) errs.push(id + ' pal missing ' + ch);
        }
      }
    }
    P.GARDEN_ITEMS.forEach(function (it) {
      if (it.slot === 'theme') { if (!THEMES[it.id]) errs.push('theme art missing ' + it.id); }
      else if (!SPR[it.id]) errs.push('garden art missing ' + it.id);
    });
    Object.keys(THEMES).forEach(function (tid) {
      try { if (!bgCache[tid]) bgCache[tid] = buildRoom(tid); } catch (e) { errs.push('room build ' + tid + ' :: ' + e.message); }
    });
    return errs.slice(0, 20);
  };
  ART.__bgIds = Object.keys(THEMES);
})();
