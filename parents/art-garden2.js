/* 정원 산책 — 코지 치비 펫 + 아이소메트릭 분위기 정원 배경 + 로고 (v2) */
(function () {
  var P = window.PARENTS = window.PARENTS || {};
  var ART = P.ART = P.ART || {};
  var SPR = ART.SPR = ART.SPR || {};
  var BASE = { K: '#4A3428', W: '#FFFFFF', E: '#33241C' };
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

  /* ── 펫 (정원을 걸어 다니는 코지 친구들) ─────────────── */
  var PETS_DEF = {
    pet_dog: { pal: pal({ A: '#D69A5F', B: '#A96F3E', W: '#FFF4E2', N: '#4A3428', R: '#E2586A', Y: '#FFD257', G: '#F0C08C', P: '#F5A6A6' }), rows: [
      '..................',
      '.......KGGK.......',
      '.....KKGAAAKK.....',
      '..KKKAAAAAAAAKKK..',
      '.KBBKAAAAAAAAKBBK.',
      '.KBKAWEAAAAWEAKBK.',
      '.KBKAEEAWWAEEAKBK.',
      '.KBKAAAWNNWAAAKBK.',
      '..KKPAWWWWWWAPKK..',
      '.....KAKWWKAK.....',
      '.....RRRRRRRR.....',
      '....KAAAWYAAAK....',
      '....KAAWWWWAAK....',
      '....KWWWWWWWWK....',
      '.....KKWWWWKK.....',
      '.......KKKK.......'
    ] },
    pet_cat: { pal: pal({ A: '#F2A85C', B: '#D4863B', W: '#FFF4E2', N: '#4A3428', R: '#F58E9A', P: '#F5A6A6' }), rows: [
      '..................',
      '....KK.......KK...',
      '...KPKKKKKKKKPK...',
      '...KKKBABBABKKKK..',
      '....KAAAAAAAAK....',
      '....KWEAAAAWEK....',
      '....KEEAAAAEEK....',
      '.K..KAAARRAAAK..K.',
      '..K.PAAAAAAAAP.K..',
      '.....KAKAAKAK.KK..',
      '.....KKKKKKKK.KBK.',
      '....KAAAWWAAAKKBK.',
      '....KAAWWWWAAKKBK.',
      '....KWWWWWWWWKKBK.',
      '.....KKKWWKKK.KK..',
      '........KK........'
    ] },
    pet_rabbit: { pal: pal({ W: '#FFF7EE', w: '#E7DAC8', P: '#F5A6A6', K: '#4A3428' }), rows: [
      '.....KK....KK.....',
      '.....KWK..KWK.....',
      '.....KPK..KPK.....',
      '.....KPK..KPK.....',
      '.....KKKKwKKK.....',
      '.....KWWwWWWK.....',
      '....KWWWWWWWWK....',
      '....KWEWWWWWEK....',
      '....KEEWWWWEEK....',
      '....KWWWPPWWWK....',
      '....PKWKWWKWKP....',
      '.....KKKKKKKK.....',
      '....KWWWWWWWWK....',
      '.....KwWWWWwK.....',
      '......KKKKKK......',
      '..................'
    ] },
    pet_chick: { pal: pal({ Y: '#FFDF6B', y: '#EDBE3C', O: '#F28C3C', W: '#FFFFFF', P: '#F5A6A6' }), rows: [
      '..................',
      '.........Y........',
      '........YYY.......',
      '.......KKKK.......',
      '.....KKWWYYKK.....',
      '....KYYYYYYYYK....',
      '....KYYYYYYYYK....',
      '...KKWEYYYYWEKK...',
      '..KKKEEYYYYEEKKK..',
      '..KyKYYYOOYYYKyK..',
      '..KKPYYYOOYYYPKK..',
      '..KK.KYYYYYYK.KK..',
      '......KKYYKK......',
      '........KK........',
      '......O....O......',
      '......OO..OO......'
    ] },
    pet_squirrel: { pal: pal({ A: '#C98A52', B: '#A2663A', G: '#E0B487', W: '#FFF4E2', N: '#4A3428', Y: '#F2C14E', P: '#F5A6A6' }), rows: [
      '..................',
      '....KK....KK......',
      '....AAKKK.AA......',
      '....KKAAAKKA.KK...',
      '...KAAAAAAK.KGBK..',
      '...KWEAAAWEKGGGBK.',
      '...KEEAAAEEKGGBBK.',
      '...KAANNAAAKGGBGK.',
      '..P.KAAAAAKKPBBGK.',
      '....KKAAKK.KBBBGK.',
      '....KAKKANNKBBBGK.',
      '...KAWWWWYYKBBBBK.',
      '...KAWWWWYY.KBBK..',
      '....KWWWWKK..KK...',
      '.....KKKK.........',
      '..................'
    ] },
    pet_butterfly: { pal: pal({ A: '#F58BB0', B: '#A98AD8', Y: '#FFE07A', W: '#FFFFFF', D: '#5C4033' }), rows: [
      '................',
      '...KKK.K.KKKK...',
      '..KAAAK.DKAAAK..',
      '.KAAYYAKWAAYYAK.',
      '.KAAAAAKDAAAAAK.',
      '..KAAAK.DKAAAK..',
      '..KKKKK.DKKKKK..',
      '...KBBK.DKBBK...',
      '...KBWBKDBBWK...',
      '...KKKK.DKKKK...',
      '........D.......',
      '................'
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

  /* ── 코지 정원 배경 (120×96 · 쿼터뷰 다이아 타일 잔디 + 울타리 + 전구 줄) ── */
  var BW = 120, BH = 96;

  function bkh(x, y) {
    var n = ((x * 374761393 + y * 668265263) | 0) ^ 0x5bd1e995;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return Math.abs((n ^ (n >>> 16)) | 0);
  }
  function seeded(seed) {
    var s = seed >>> 0;
    return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }

  var THEMES = {
    bg_morning: {
      sky: ['#8FD5EC', '#B6E5F0', '#DCF2EA', '#FFF0CF'],
      orb: { x: 96, y: 16, r: 7, c: '#FFE27A', g: '#FFF3BE' },
      clouds: [[22, 13, 10, 3], [28, 11, 5, 2.2], [78, 10, 9, 2.8], [84, 9, 4, 2], [56, 6, 5, 1.8]],
      cloud: '#FFFFFF', cloudShade: '#E2F1F6',
      hillA: '#A9D7B0', hillB: '#8AC68F',
      hedgeA: '#5E9A62', hedgeB: '#4F8A56', hedgeHi: '#7FBD84',
      fenceL: '#FBF0DA', fenceS: '#E3D0B0', fenceO: '#A98C63',
      grass: ['#93CD91', '#82BF88'], grassF: ['#87C48B', '#77B57F'], grassEdge: '#69A873',
      pathA: '#F4E7CB', pathB: '#E5D6B5', pathEdge: '#C9B58E',
      flowers: ['#FFFFFF', '#FF9FB4', '#FFE27A', '#C3A6E8'],
      bulbs: '#FFE9A8', wire: '#6B4E3A', rimL: '#A9744A', rimD: '#7C5334'
    },
    bg_spring: {
      sky: ['#B7E3F4', '#D3EEF6', '#F8E3ED', '#FFF1F0'],
      orb: { x: 94, y: 14, r: 6, c: '#FFE79A', g: '#FFF4C8' },
      clouds: [[18, 16, 8, 2.8], [24, 14, 5, 2], [66, 10, 8, 2.6], [72, 9, 4, 1.8], [42, 6, 4, 1.6]],
      cloud: '#FFFFFF', cloudShade: '#F2E4EC',
      hillA: '#B7DEB3', hillB: '#9ACF9B',
      hedgeA: '#66A86C', hedgeB: '#56975C', hedgeHi: '#8CCB92',
      fenceL: '#FFF6E6', fenceS: '#EBD8C2', fenceO: '#B38F74',
      grass: ['#A0D69C', '#8FC992'], grassF: ['#93CD93', '#82BF88'], grassEdge: '#79BB80',
      pathA: '#F7EAD3', pathB: '#E9D8BF', pathEdge: '#D0B99C',
      flowers: ['#FF9FB4', '#FFFFFF', '#FFD1DC', '#FFE27A'],
      bulbs: '#FFE9A8', wire: '#7A5A48', rimL: '#B07C56', rimD: '#845A3A', petals: '#FFC4D6'
    },
    bg_sunset: {
      sky: ['#E77E63', '#F29B74', '#F8C48F', '#FDE3B8'],
      orb: { x: 30, y: 32, r: 10, c: '#FFD27A', g: '#FCD9A4' },
      clouds: [[68, 14, 11, 2.8], [76, 12, 5, 2], [42, 8, 6, 1.8]],
      cloud: '#FBD9B8', cloudShade: '#F2BE9A',
      hillA: '#D6A06E', hillB: '#B17E58',
      hedgeA: '#6E8250', hedgeB: '#5C7043', hedgeHi: '#8CA268',
      fenceL: '#F5E0C0', fenceS: '#D8B893', fenceO: '#96704F',
      grass: ['#A3AB6C', '#939C5F'], grassF: ['#8E9A63', '#7F8C57'], grassEdge: '#7A8650',
      pathA: '#F2DDBB', pathB: '#E2C89F', pathEdge: '#BFA27A',
      flowers: ['#F7D34E', '#F0718A', '#FFFFFF', '#F2A255'],
      bulbs: '#FFE0A0', wire: '#6B4638', rimL: '#9C6A48', rimD: '#74492F'
    },
    bg_autumn: {
      sky: ['#F1D5A3', '#F6E2BA', '#FAEEDA', '#FCF4E4'],
      orb: { x: 96, y: 15, r: 6, c: '#FFE08A', g: '#FFF0C2' },
      clouds: [[20, 12, 9, 2.8], [26, 10, 5, 2], [62, 8, 6, 2]],
      cloud: '#FFFFFF', cloudShade: '#F0E2C8',
      hillA: '#E2B36A', hillB: '#C78D52',
      hedgeA: '#8A7C3E', hedgeB: '#766832', hedgeHi: '#A99A55',
      fenceL: '#F9EAD0', fenceS: '#DFC7A4', fenceO: '#A5825B',
      grass: ['#B4AE61', '#A39D54'], grassF: ['#9E9958', '#8F8A4B'], grassEdge: '#888444',
      pathA: '#F4E4C4', pathB: '#E3CEAA', pathEdge: '#C2A980',
      flowers: ['#E07B39', '#F2C14E', '#FBF3E2', '#D9762F'],
      bulbs: '#FFE4A8', wire: '#6B4E3A', rimL: '#A06F48', rimD: '#76503A', leaves: '#E0893C'
    },
    bg_night: {
      sky: ['#1C2A4B', '#26375F', '#354B7A', '#475F90'],
      orb: { x: 96, y: 14, r: 6, c: '#FFF3C4', g: '#6479A8' },
      clouds: [[22, 15, 8, 2.2], [60, 10, 6, 1.8], [84, 17, 7, 2]],
      cloud: '#3E5280', cloudShade: '#354871',
      hillA: '#2D4B57', hillB: '#243D49',
      hedgeA: '#2F5449', hedgeB: '#26463E', hedgeHi: '#3F6B5A',
      fenceL: '#C7B8A0', fenceS: '#9E8F7B', fenceO: '#5E5148',
      grass: ['#3B6B5D', '#33604F'], grassF: ['#325C52', '#2B5248'], grassEdge: '#233F37',
      pathA: '#7C89A0', pathB: '#6C7890', pathEdge: '#556078',
      flowers: ['#FFF2A8', '#BFD8FF', '#FFE27A', '#C6F3D0'],
      bulbs: '#FFE7A0', wire: '#28324E', stars: true, fireflies: true, bulbGlow: '#8E7F5E',
      rimL: '#3E3A4A', rimD: '#2C2938'
    }
  };

  var LAWN_TOP = 46;

  function bgColorAt(T, x, y) {
    /* 달 / 해 */
    var orb = T.orb;
    if (orb) {
      var dx = x - orb.x, dy = y - orb.y, d2 = dx * dx + dy * dy;
      if (d2 <= orb.r * orb.r) return orb.c;
      if (d2 <= (orb.r + 2) * (orb.r + 2)) return orb.g;
    }
    if (y >= LAWN_TOP) {
      /* 바닥 나무 테두리 */
      if (y >= 94) return (y === 94) ? T.rimL : ((x % 7 === 0) ? T.rimD : ((y === 95 && x % 7 === 3) ? T.rimL : T.rimD));
      /* 아이소메트릭 다이아 타일 잔디 */
      var ddx = x - 59.5, ddy = y - LAWN_TOP;
      var ii = ddx / 22 + ddy / 11, jj = -ddx / 22 + ddy / 11;
      var ti = Math.floor(ii), tj = Math.floor(jj);
      var fi = ii - ti, fj = jj - tj;
      var edge = fi < 0.085 || fj < 0.085;
      var par = (ti + tj) & 1;
      if (y === LAWN_TOP) return T.grassEdge;
      var pathW = 4.0 + (y - LAWN_TOP) * 0.14;
      var isPath = Math.abs(ddx) < pathW;
      if (isPath) return edge ? T.pathEdge : (par ? T.pathA : T.pathB);
      var gr = (y >= 70) ? T.grassF : T.grass;
      return edge ? T.grassEdge : (par ? gr[0] : gr[1]);
    }
    /* 하늘 */
    if (T.stars && y < 32 && bkh(x, y) % 47 === 0) return '#FFF6C9';
    /* 구름 */
    for (var i = 0; i < T.clouds.length; i++) {
      var c = T.clouds[i];
      var ex = (x - c[0]) / c[2], ey = (y - c[1]) / c[3];
      if (ex * ex + ey * ey <= 1) return (y > c[1]) ? T.cloudShade : T.cloud;
    }
    /* 전구 줄 */
    var wx = Math.max(0, Math.min(BW, x));
    var wy = 5 + Math.round(6.2 * Math.sin(Math.PI * wx / BW));
    if (y === wy) return T.wire;
    var bx = 12 * Math.round(x / 12);
    if (bx >= 12 && bx <= 108) {
      var bwy = 5 + Math.round(6.2 * Math.sin(Math.PI * bx / BW));
      if ((x === bx || x === bx + 1) && (y === bwy + 1 || y === bwy + 2)) return T.bulbs;
      if ((x === bx - 1 || x === bx + 2) && y === bwy + 2) return T.bulbGlow || T.bulbs;
    }
    if (T.petals && y > 5 && y < 38 && bkh(x, y) % 71 === 0) return T.petals;
    if (T.leaves && y > 5 && y < 42 && bkh(x, y) % 59 === 0) return T.leaves;
    if (T.fireflies && y > 44 && y < 92 && bkh(x, y) % 127 === 0) return '#FFF2A8';
    /* 뒤편 동산 */
    var ht = 34 + Math.round(1.6 * Math.sin(x / BW * Math.PI * 2 * 5));
    if (y >= ht && y < 47) {
      /* 울타리 (울타리 뒤 = 울타리 나무) */
      if (y >= 37 && y <= 45) {
        var pp = x % 9, isPicket = pp < 5;
        if (isPicket || (y >= 41 && y <= 43)) {
          if (y === 37) return T.fenceO;
          if (isPicket && (pp === 0 || pp === 4)) return T.fenceO;
          if (y === 43 && !isPicket) return T.fenceO;
          if (y === 44 && isPicket) return T.fenceO;
          if (y === 41 && !isPicket) return T.fenceS;
          if (y === 42 && !isPicket) return T.fenceL;
          if (y === 45 && isPicket) return T.fenceS;
          return T.fenceL;
        }
      }
      /* 생울타리 */
      var hc = ((x >> 1) + (y >> 1)) & 1;
      var col = hc ? T.hedgeA : T.hedgeB;
      if (bkh(x, y) % 23 === 0) col = T.hedgeHi;
      if (y === ht) col = T.hedgeHi;
      return col;
    }
    var yF = 26.5 + 3.6 * Math.sin((x + 6) / BW * Math.PI * 2 * 1.25);
    var yN = 30.5 + 2.6 * Math.sin(x / BW * Math.PI * 2 * 1.9 + 1.0);
    if (y >= yN) return T.hillB;
    if (y >= yF) return T.hillA;
    var band = Math.floor(y / 38 * T.sky.length);
    if (band > T.sky.length - 1) band = T.sky.length - 1;
    if (band < 0) band = 0;
    return T.sky[band];
  }

  function rect(x, y, w, h, c) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>';
  }

  function buildBg(id) {
    var T = THEMES[id];
    var parts = [], y, x;
    for (y = 0; y < BH; y++) {
      x = 0;
      while (x < BW) {
        var col = bgColorAt(T, x, y), st = x;
        while (x < BW && bgColorAt(T, x, y) === col) x++;
        parts.push('<rect x="' + st + '" y="' + y + '" width="' + (x - st) + '" height="1" fill="' + col + '"/>');
      }
    }
    /* 작은 들꽃·풀숲 (잔디 위, 길은 피해서) */
    var rnd = seeded(97 + id.length * 13 + id.charCodeAt(3) * 7);
    var n, fx, fy;
    for (n = 0; n < 30; n++) {
      fx = 5 + Math.floor(rnd() * 110); fy = 52 + Math.floor(rnd() * 38);
      if (Math.abs(fx - 59.5) < 5 + (fy - LAWN_TOP) * 0.14 + 2) continue;
      var kind = Math.floor(rnd() * 4);
      if (kind === 0) {
        parts.push(rect(fx, fy, 1, 1, '#FFD34E'));
        parts.push(rect(fx - 1, fy, 1, 1, T.flowers[0])); parts.push(rect(fx + 1, fy, 1, 1, T.flowers[0]));
        parts.push(rect(fx, fy - 1, 1, 1, T.flowers[0])); parts.push(rect(fx, fy + 1, 1, 1, T.flowers[0]));
      } else if (kind === 1) {
        parts.push(rect(fx, fy, 2, 1, T.flowers[1])); parts.push(rect(fx, fy + 1, 1, 1, T.flowers[2]));
      } else if (kind === 2) {
        parts.push(rect(fx, fy, 1, 1, T.flowers[2])); parts.push(rect(fx + 1, fy + 1, 1, 1, T.flowers[2]));
      } else {
        parts.push(rect(fx, fy - 1, 1, 2, T.flowers[3])); parts.push(rect(fx, fy + 1, 1, 1, '#7BB07F'));
      }
    }
    for (n = 0; n < 16; n++) {
      fx = 4 + Math.floor(rnd() * 112); fy = 52 + Math.floor(rnd() * 38);
      if (Math.abs(fx - 59.5) < 5 + (fy - LAWN_TOP) * 0.14 + 2) continue;
      parts.push(rect(fx, fy - 1, 1, 2, T.grassEdge)); parts.push(rect(fx + 1, fy, 1, 1, T.grassEdge));
    }
    /* 반딧불 반짝임 (밤) */
    if (T.fireflies) {
      for (n = 0; n < 12; n++) {
        fx = 6 + Math.floor(rnd() * 108); fy = 48 + Math.floor(rnd() * 40);
        parts.push(rect(fx, fy, 2, 1, '#FFF2A8')); parts.push(rect(fx, fy - 1, 1, 1, '#D8D48A'));
      }
    }
    return '<svg class="pix bg-svg" viewBox="0 0 ' + BW + ' ' + BH + '" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + parts.join('') + '</svg>';
  }

  var bgCache = {};
  ART.bg = function (themeId) {
    var id = THEMES[themeId] ? themeId : 'bg_morning';
    if (bgCache[id]) return bgCache[id];
    bgCache[id] = buildBg(id);
    return bgCache[id];
  };

  /* 헤더 로고 — 작은 새싹 */
  ART.logoMark = function () {
    var rows = [
      '.....KK.....',
      '..KK.KGKK...',
      '.KGGKGGGGK..',
      '.KGGGGGGK...',
      '..KKKGGK....',
      '....KGGK....',
      '..KKGGGK....',
      '.KGGGKGK....',
      '..KKKKKK....',
      '...KYYK.....',
      '....KK......'
    ];
    return ART.pix(12, 11, [{ rows: rows, x: 0, y: 0, pal: pal({ G: '#5E9A62', g: '#3F7A4A', Y: '#E7B54C' }) }], 'logo-svg');
  };

  /* 모든 스프라이트 줄 길이 검증 */
  ART.__validateGarden = function () {
    var errs = [];
    for (var id in SPR) {
      var rows = SPR[id].rows, w = SPR[id].w;
      if (rows.length !== SPR[id].h) errs.push(id + ' height ' + rows.length + ' != ' + SPR[id].h);
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].length !== w) errs.push(id + ' row ' + i + ' len ' + rows[i].length + ' != ' + w + ' :: ' + rows[i]);
      }
    }
    return errs;
  };
  ART.__bgIds = Object.keys(THEMES);
})();
