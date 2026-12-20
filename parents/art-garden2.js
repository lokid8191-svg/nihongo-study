/* 정원 산책 — 펫 픽셀아트 + 픽셀 배경(미니룸) + 로고 */
(function () {
  var P = window.PARENTS = window.PARENTS || {};
  var ART = P.ART = P.ART || {};
  var SPR = ART.SPR = ART.SPR || {};
  var BASE = { K: '#3B2F2A', W: '#FFFFFF', E: '#2B2320', K2: '#2B2320' };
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

  /* ── 펫 (정원을 걸어 다니는 친구들) ───────────────── */
  S('pet_dog', 16, 14, { A: '#C9905A', B: '#A8703F', W: '#FBF3E2', N: '#3B2F2A', R: '#F0718A', C: '#D9534F' }, [
    '...KK......KK...',
    '..KAAK....KAAK..',
    '..KABAK..KABAK..',
    '..KABBK..KABBK..',
    '...KKKKKKKKKK...',
    '..KAAAAAAAAAAK..',
    '..KAAEAAAAEAAK..',
    '..KAAAWNNWAAAK..',
    '..KAAABWRWBAAK..',
    '....KCCCCCCK....',
    '...KAAWWAAAAK...',
    '...KAAWWAAAAK...',
    '..KAAAKAAAKAAK..',
    '..KKKKKKKKKKKK..'
  ]);

  S('pet_cat', 16, 13, { A: '#F2A85C', B: '#D98A3F', W: '#FBF3E2', P: '#F4A9B8', R: '#D9534F' }, [
    '..KK........KK..',
    '.KAAK......KAAK.',
    '.KAPAK....KAPAK.',
    '.KAAAKKKKKKAAAK.',
    '..KAAAAAAAAAAK..',
    '..KAEAAAAAAEAK..',
    '..KAAAAWWAAAAK..',
    '..KAAABRRBAAAK..',
    '..KAABWWWWBAAK..',
    '...KKAAAAAAKK...',
    '...KAAAWWAAAK...',
    '...KAAAWWAAAK...',
    '..KKAAAKKAAAKK..'
  ]);

  S('pet_rabbit', 14, 15, { W: '#FBF6EE', w: '#E3DACB', P: '#F4A9B8' }, [
    '..KK......KK..',
    '.KWWK....KWWK.',
    '.KWPWK..KWPWK.',
    '.KWPWK..KWPWK.',
    '.KWWWK..KWWWK.',
    '..KWWKKKKWWK..',
    '..KWWWWWWWWK..',
    '.KWWEWWWWEWWK.',
    '.KWWWWPPWWWWK.',
    '..KWWPPPPWWK..',
    '..KWWWWWWWWK..',
    '.KWWWWWWWWWWK.',
    '.KWWWWWWWWWWK.',
    '..KwwwwwwwwK..',
    '...KK.KK.KK...'
  ]);

  S('pet_chick', 12, 10, { Y: '#FFE066', y: '#E8C23E', O: '#F28C3C' }, [
    '....KKKK....',
    '...KYYYYK...',
    '..KYYYYYYK..',
    '..KYEYYEYK..',
    '..KYYOOYYK..',
    '..KYYYYYYK..',
    '.KKYYYYYYKK.',
    '.KYYYYYYYYK.',
    '..KyyyyyyK..',
    '...KK..KK...'
  ]);

  S('pet_squirrel', 14, 15, { A: '#C07A45', B: '#9C5E30', W: '#FBF3E2', N: '#3B2F2A' }, [
    '..........KKK.',
    '.........KAAAK',
    '....KKK..KAAAK',
    '...KAAAK.KAAAK',
    '..KAAAAAK.KABK',
    '..KAEAAAK.KAAK',
    '..KAAANAK.KAAK',
    '..KAAAAAKKKAAK',
    '...KAAWWWAKAAK',
    '...KAAAWWAAKKK',
    '...KAAAWAAAK..',
    '...KAAAAAAK...',
    '...KAAAAAAK...',
    '..KKAAAAAAKK..',
    '...KK....KK...'
  ]);

  S('pet_butterfly', 14, 10, { A: '#F28CB1', B: '#9B7AD0', Y: '#F7D34E', D: '#6B4B34' }, [
    '..KK......KK..',
    '...K......K...',
    '.KKKK....KKKK.',
    'KAAAAK..KAAAAK',
    'KAYAAKDDKAAYAK',
    'KAAAAKDDKAAAAK',
    '.KBBK.DDKABBK.',
    '..KKK.DD.KKK..',
    '......DD......',
    '......KK......'
  ]);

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

  /* ── 픽셀 배경 (미니룸) ────────────────────────────── */
  var W = 96, H = 84;
  function hsh(x, y) {
    var n = ((x * 374761393 + y * 668265263) | 0) ^ 0x5bd1e995;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return Math.abs((n ^ (n >>> 16)) | 0);
  }
  var CLOUDS_A = [[20, 12, 9, 3], [26, 10, 5, 2], [52, 7, 6, 2], [56, 9, 4, 2]];
  var CLOUDS_B = [[16, 16, 8, 3], [22, 14, 5, 2], [62, 11, 7, 3], [67, 13, 4, 2], [40, 6, 4, 2]];

  var BGS = {
    bg_morning: {
      sky: ['#9FD8EA', '#BCE4EF', '#DCF2EA', '#FBF1D6'], sun: { x: 76, y: 13, r: 6, c: '#FFE27A', g: '#FFF2B8' },
      clouds: CLOUDS_A, cloud: '#FFFFFF', cloudShade: '#E2F1F6',
      farY: 46, nearY: 51, hillFar: '#B9DDB4', hillNear: '#93C98F',
      grass: ['#86C488', '#77B87F', '#6AAB76'], speck: ['#5E9C6C', '#9FD49F'],
      flowers: ['#FFFFFF', '#F7A8B8', '#FFE27A'], petals: null, stars: false
    },
    bg_spring: {
      sky: ['#BFE3F5', '#D6EEF6', '#F5E7EE', '#FDEFEF'], sun: { x: 74, y: 12, r: 5, c: '#FFE79A', g: '#FFF4C8' },
      clouds: CLOUDS_B, cloud: '#FFFFFF', cloudShade: '#F2E4EC',
      farY: 45, nearY: 50, hillFar: '#C4E2BE', hillNear: '#A2D29E',
      grass: ['#95CC92', '#84BF88', '#74B27C'], speck: ['#68A773', '#ACE0AC'],
      flowers: ['#F7A8B8', '#FFFFFF', '#F7D34E'], petals: '#F7B8CB', stars: false
    },
    bg_sunset: {
      sky: ['#E88B6A', '#F2A97E', '#F8C99A', '#FDE9C4'], sun: { x: 24, y: 40, r: 9, c: '#FFD27A', g: '#F9C08A' },
      clouds: [[58, 16, 10, 3], [64, 14, 5, 2], [36, 10, 6, 2]], cloud: '#FBD9B8', cloudShade: '#F2BE9A',
      farY: 46, nearY: 51, hillFar: '#D9A36F', hillNear: '#B98258',
      grass: ['#8FA766', '#7E975A', '#6E854F'], speck: ['#66794A', '#A8BD79'],
      flowers: ['#F7D34E', '#F0718A', '#FFFFFF'], petals: null, stars: false
    },
    bg_autumn: {
      sky: ['#F2D8A8', '#F6E3BC', '#FAEEDA', '#FBF3E2'], sun: { x: 72, y: 14, r: 5, c: '#FFE08A', g: '#FFF0C2' },
      clouds: CLOUDS_A, cloud: '#FFFFFF', cloudShade: '#F0E2C8',
      farY: 45, nearY: 50, hillFar: '#E2B36A', hillNear: '#C98C4F',
      grass: ['#A8A75B', '#969850', '#848845'], speck: ['#7A7C3E', '#BDBC6E'],
      flowers: ['#E07B39', '#F2C14E', '#FBF3E2'], petals: '#D9762F', stars: false
    },
    bg_night: {
      sky: ['#1E2A4A', '#2A3A63', '#3B4F7D', '#4E6392'], sun: null, moon: { x: 74, y: 13, r: 6, c: '#FFF3C4', g: '#5E73A0' },
      clouds: [[20, 14, 8, 2], [50, 20, 6, 2]], cloud: '#3E5280', cloudShade: '#354871',
      farY: 46, nearY: 51, hillFar: '#2D4A55', hillNear: '#243D47',
      grass: ['#2E5A50', '#274E46', '#20433C'], speck: ['#1B3A34', '#3B6C60'],
      flowers: ['#FFF2A8', '#BFD8FF', '#FFE27A'], petals: null, stars: true, fireflies: true
    }
  };

  function bgColorAt(T, x, y) {
    /* 해 / 달 */
    var orb = T.sun || T.moon;
    if (orb) {
      var dx = x - orb.x, dy = y - orb.y, d2 = dx * dx + dy * dy;
      if (d2 <= orb.r * orb.r) return orb.c;
      if (d2 <= (orb.r + 2) * (orb.r + 2)) return orb.g;
    }
    if (T.stars && y < 44 && hsh(x, y) % 29 === 0) return '#FFF6C9';
    /* 구름 */
    for (var i = 0; i < T.clouds.length; i++) {
      var c = T.clouds[i];
      var ex = (x - c[0]) / c[2], ey = (y - c[1]) / c[3];
      if (ex * ex + ey * ey <= 1) return (y > c[1]) ? T.cloudShade : T.cloud;
    }
    /* 하늘 띠 + 산 */
    if (y < 56) {
      var yF = T.farY + 4 * Math.sin((x + 8) / W * Math.PI * 2 * 1.3);
      if (y >= yF) {
        var yN = T.nearY + 3 * Math.sin(x / W * Math.PI * 2 * 1.7 + 1);
        if (y >= yN) return T.hillNear;
        return T.hillFar;
      }
      if (T.petals && y > 4 && y < 44 && hsh(x, y) % 47 === 0) return T.petals;
      var band = Math.floor(y / 56 * T.sky.length);
      if (band > T.sky.length - 1) band = T.sky.length - 1;
      return T.sky[band];
    }
    /* 잔디 */
    var top = 55 + Math.round(1.4 * Math.sin(x / W * Math.PI * 2));
    if (y < top) return T.nearY > 55 ? T.hillNear : T.grass[0];
    var gi = Math.floor((y - 56) / 28 * T.grass.length);
    if (gi > T.grass.length - 1) gi = T.grass.length - 1;
    var h = hsh(x, y);
    if (T.stars && h % 61 === 0) return '#FFF2A8';
    if (h % 41 === 0 && y > 61) return T.flowers[h % T.flowers.length];
    if (h % 9 === 0) return T.speck[h % T.speck.length];
    return T.grass[gi];
  }

  var bgCache = {};
  ART.bg = function (themeId) {
    var id = BGS[themeId] ? themeId : 'bg_morning';
    if (bgCache[id]) return bgCache[id];
    var T = BGS[id], parts = [];
    for (var y = 0; y < H; y++) {
      var x = 0;
      while (x < W) {
        var col = bgColorAt(T, x, y), st = x;
        while (x < W && bgColorAt(T, x, y) === col) x++;
        parts.push('<rect x="' + st + '" y="' + y + '" width="' + (x - st) + '" height="1" fill="' + col + '"/>');
      }
    }
    bgCache[id] = '<svg class="pix bg-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + parts.join('') + '</svg>';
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
  ART.__bgIds = Object.keys(BGS);
})();
