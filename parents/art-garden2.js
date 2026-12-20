/* 정원 산책 — 도트(픽셀아트) 미니룸 배경 5종 + 코지 펫 + 도트 로고 (v6) */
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
    pet_dog: { pal: pal({ A: '#D69A5F', B: '#A96F3E', W: '#FFF4E2', N: '#382117', R: '#E2586A', Y: '#FFD257', G: '#F0C08C', P: '#F5A6A6' }), rows: [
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
    pet_cat: { pal: pal({ A: '#F2A85C', B: '#D4863B', W: '#FFF4E2', N: '#382117', R: '#F58E9A', P: '#F5A6A6' }), rows: [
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
    pet_rabbit: { pal: pal({ W: '#FFF7EE', w: '#E7DAC8', P: '#F5A6A6', K: '#382117' }), rows: [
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
    pet_squirrel: { pal: pal({ A: '#C98A52', B: '#A2663A', G: '#E0B487', W: '#FFF4E2', N: '#382117', Y: '#F2C14E', P: '#F5A6A6' }), rows: [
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
    pet_butterfly: { pal: pal({ A: '#F58BB0', B: '#A98AD8', Y: '#FFE07A', W: '#FFFFFF', D: '#382117' }), rows: [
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




  /* ── 도트 아이소메트릭 미니룸 배경 5종 (125×100 픽셀 격자) ─────────
     선명한 1px #382117 도트 아웃라인 + 2~3톤 픽셀 셀 셰이딩
     · 왼쪽 벽: 세로 줄무늬 벽지 + 아치형 창문(커튼·창살·창밖 풍경·하얀 울타리) + 창턱
     · 오른쪽 벽: 벽지 + 액자(보태니컬) + 책 선반 + 화분
     · 바닥: 나무결 마름모 + 앞면 두께 + 가운데 러그 / 천장 가랜드 현수막 / 계절 반짝이 */
  var RW = 125, RH = 100;
  var THEMES = {
 "bg_morning": {
  "out": "#382117",
  "wallL": "#FBF1DC",
  "wallL2": "#F2E2C6",
  "wallR": "#F7E8CE",
  "wallR2": "#EDD9B8",
  "base": "#FFFDF7",
  "baseD": "#DCC49C",
  "floor": "#D9A56C",
  "floor2": "#CF9A60",
  "seam": "#B9834F",
  "edge": "#A87346",
  "edgeD": "#8A5B35",
  "rug": "#FBF2E2",
  "rug2": "#EAD8BA",
  "rugA": "#E7A6A0",
  "rugB": "#9BBE9A",
  "rugD": "#D7C3A2",
  "sky1": "#B4E2F6",
  "sky2": "#F0FAFF",
  "hill": "#A6D29E",
  "hill2": "#8CC088",
  "cloud": "#FFFFFF",
  "sun": "#FFE9A8",
  "frame": "#BC9362",
  "frameD": "#9A7448",
  "canvas": "#FFF9EB",
  "leaf": "#6FA173",
  "leaf2": "#8FBF8C",
  "pot": "#D0876B",
  "curt": "#FFFDF6",
  "curtD": "#E7D8BE",
  "fence": "#F9F5EC",
  "fenceD": "#CDBFa8",
  "flag1": "#E88C96",
  "flag2": "#9DC2A3",
  "flag3": "#F3CE72",
  "flag4": "#FFF8EC",
  "accent": null,
  "outline2": "#6B4A33",
  "moon": null
 },
 "bg_spring": {
  "out": "#382117",
  "wallL": "#FEF3EF",
  "wallL2": "#F6DEDD",
  "wallR": "#FBE9E7",
  "wallR2": "#EFD2D2",
  "base": "#FFF9F7",
  "baseD": "#E0BFC0",
  "floor": "#E2BC92",
  "floor2": "#D9B186",
  "seam": "#C4996E",
  "edge": "#B58A5F",
  "edgeD": "#97704A",
  "rug": "#FFF7F3",
  "rug2": "#F7DEE4",
  "rugA": "#F0A5B5",
  "rugB": "#F7C6D0",
  "rugD": "#EAC7CF",
  "sky1": "#C6E9F7",
  "sky2": "#F7FBF7",
  "hill": "#B4DDA6",
  "hill2": "#9AD091",
  "cloud": "#FFFFFF",
  "sun": "#FFE9A8",
  "frame": "#C49A6C",
  "frameD": "#A27A50",
  "canvas": "#FFFBEF",
  "leaf": "#77A87A",
  "leaf2": "#98C894",
  "pot": "#DA8E8E",
  "curt": "#FFFFFF",
  "curtD": "#F2E0E6",
  "fence": "#FFFDF9",
  "fenceD": "#D8C4C4",
  "flag1": "#F29FB0",
  "flag2": "#B4D8B6",
  "flag3": "#F8D98A",
  "flag4": "#FFFBF4",
  "accent": "petal",
  "outline2": "#6B4A33",
  "moon": null
 },
 "bg_sunset": {
  "out": "#382117",
  "wallL": "#FADFC4",
  "wallL2": "#F0C8A2",
  "wallR": "#F3D0AF",
  "wallR2": "#E6BB95",
  "base": "#FFF3E4",
  "baseD": "#D9A980",
  "floor": "#CB9063",
  "floor2": "#C08559",
  "seam": "#A76D45",
  "edge": "#9E6841",
  "edgeD": "#825433",
  "rug": "#FAE4CC",
  "rug2": "#F0CDAA",
  "rugA": "#DE8F6B",
  "rugB": "#E7B58E",
  "rugD": "#DDB68F",
  "sky1": "#F3A15C",
  "sky2": "#FDE4BC",
  "hill": "#C99868",
  "hill2": "#B07F54",
  "cloud": "#FFE2C0",
  "sun": "#FFD27A",
  "frame": "#A9774C",
  "frameD": "#875C38",
  "canvas": "#FFF4E2",
  "leaf": "#8B7A4C",
  "leaf2": "#A8925C",
  "pot": "#C47A58",
  "curt": "#FFF3E2",
  "curtD": "#E9CFB0",
  "fence": "#FFF6EA",
  "fenceD": "#CDA98C",
  "flag1": "#E58F6A",
  "flag2": "#C9B77A",
  "flag3": "#F5C869",
  "flag4": "#FFF1DC",
  "accent": "bird",
  "outline2": "#6B4A33",
  "moon": null
 },
 "bg_autumn": {
  "out": "#382117",
  "wallL": "#F6E7CB",
  "wallL2": "#E9D1AA",
  "wallR": "#EFDBBB",
  "wallR2": "#DFC6A0",
  "base": "#FFF6E7",
  "baseD": "#D3B488",
  "floor": "#CB9C65",
  "floor2": "#BF8F5A",
  "seam": "#A17244",
  "edge": "#996B41",
  "edgeD": "#7E5332",
  "rug": "#F6E5C8",
  "rug2": "#E7CEA2",
  "rugA": "#D08B4A",
  "rugB": "#DDA877",
  "rugD": "#D9BD93",
  "sky1": "#EAD6AE",
  "sky2": "#F8EFD9",
  "hill": "#B69C60",
  "hill2": "#9E8550",
  "cloud": "#FFF3DC",
  "sun": "#FFE0A0",
  "frame": "#9C6C42",
  "frameD": "#7D5330",
  "canvas": "#FFF6E6",
  "leaf": "#B5713C",
  "leaf2": "#D19650",
  "pot": "#B96F4E",
  "curt": "#FBF0DC",
  "curtD": "#E4CFAC",
  "fence": "#FDF4E6",
  "fenceD": "#C6AE8C",
  "flag1": "#D6854E",
  "flag2": "#A7A867",
  "flag3": "#E6BA55",
  "flag4": "#FFF3E0",
  "accent": "leaves",
  "outline2": "#6B4A33",
  "moon": null
 },
 "bg_night": {
  "out": "#221723",
  "wallL": "#3A4462",
  "wallL2": "#333C58",
  "wallR": "#313A57",
  "wallR2": "#2B334E",
  "base": "#3C486C",
  "baseD": "#252C46",
  "floor": "#434862",
  "floor2": "#3B4058",
  "seam": "#2D3146",
  "edge": "#2A2E42",
  "edgeD": "#1E2233",
  "rug": "#4C5674",
  "rug2": "#3E4866",
  "rugA": "#8E96C8",
  "rugB": "#69739A",
  "rugD": "#5C6688",
  "sky1": "#16213F",
  "sky2": "#3C4F84",
  "hill": "#2C3B58",
  "hill2": "#243149",
  "cloud": "#5C6C9E",
  "sun": "#FFF0BE",
  "frame": "#7A654E",
  "frameD": "#5C4A38",
  "canvas": "#3E4A6C",
  "leaf": "#4F7C70",
  "leaf2": "#6B9C8C",
  "pot": "#7A5A6E",
  "curt": "#5D6A92",
  "curtD": "#45517A",
  "fence": "#7C88AC",
  "fenceD": "#4A567A",
  "flag1": "#9A6E86",
  "flag2": "#5E8C84",
  "flag3": "#B9A46E",
  "flag4": "#AAB4D6",
  "accent": "stars",
  "outline2": "#14111E",
  "moon": "#FFF0BE"
 }
};

  function buildRoom(theme) {
    var T = THEMES[theme] || THEMES.bg_morning;
    var g = [], y, x, i;
    for (y = 0; y < RH; y++) { g.push(new Array(RW)); for (x = 0; x < RW; x++) g[y][x] = null; }
    function px(x, y, c) { if (x >= 0 && x < RW && y >= 0 && y < RH) g[y][x] = c; }
    function fl(n) { return Math.floor(n); }

    var LX = 12, BX = 62, RXc = 112;
    var BY = 42, LY = 67, RY = 67, FY = 92, WH = 31;
    function wallBottom(x) {
      if (x <= BX) return LY - fl((x - LX) / 2);
      return BY + fl((x - BX) / 2);
    }

    /* 1. 벽 (줄무늬 벽지 + 걸레받이 + 윗선 외곽선) */
    for (x = LX; x <= RXc; x++) {
      var wb = wallBottom(x), wt = wb - WH;
      var u = x <= BX ? x - LX : x - BX;
      for (y = wt; y < wb; y++) {
        var v = wb - 1 - y, c;
        if (v < 3) c = v < 2 ? T.base : T.baseD;
        else {
          var stripe = (fl(u / 3) % 2) === 0;
          c = x <= BX ? (stripe ? T.wallL : T.wallL2) : (stripe ? T.wallR : T.wallR2);
          if (x <= BX && x > 56) c = T.wallL2;
          if (x > BX && x < 68) c = T.wallR2;
        }
        px(x, y, c);
      }
      px(x, wt, T.out);
    }
    for (y = LY - WH; y <= LY; y++) px(LX, y, T.out);
    for (y = RY - WH; y <= RY; y++) px(RXc, y, T.out);
    for (y = BY - WH; y <= BY; y++) px(BX, y, theme === 'bg_night' ? T.out : T.outline2);

    /* 2. 바닥 마름모 (나무결 플랭크) */
    for (y = BY; y <= FY; y++) {
      var half = y <= LY ? (y - BY) * 2 : (FY - y) * 2;
      for (x = BX - half; x <= BX + half; x++) {
        var k = x + 2 * y;
        var band = fl(k / 6) % 2;
        var fc = band === 0 ? T.floor : T.floor2;
        if (k % 6 === 0) fc = T.seam;
        if (y < BY + 5) fc = band === 0 ? T.floor2 : T.seam;
        px(x, y, fc);
      }
    }

    /* 3. 바닥 단면(앞쪽 두께) + 아랫선 외곽선 */
    for (x = LX; x <= BX; x++) {
      var yfL = LY + fl((x - LX) / 2);
      for (i = 1; i <= 4; i++) px(x, yfL + i, i < 3 ? T.edge : T.edgeD);
      px(x, yfL + 5, T.out);
    }
    for (x = BX; x <= RXc; x++) {
      var yfR = RY + fl((RXc - x) / 2);
      for (i = 1; i <= 4; i++) px(x, yfR + i, i < 3 ? T.edge : T.edgeD);
      px(x, yfR + 5, T.out);
    }

    /* 4. 창문 (왼쪽 벽 · 벽면 좌표 u,v) */
    function wallPx(side, uu, vv, c) {
      var xx = side === 'L' ? LX + uu : BX + uu;
      var wbb = side === 'L' ? LY - fl(uu / 2) : BY + fl(uu / 2);
      px(xx, wbb - 1 - vv, c);
    }
    var wu0 = 7, wu1 = 30, wv0 = 5, wv1 = 25, uu, vv;
    for (uu = wu0 - 4; uu < wu1 + 4; uu++) wallPx('L', uu, wv1 + 2, T.frameD);   /* 커튼봉 */
    for (uu = wu0 - 4; uu <= wu1 + 4; uu++) {
      for (vv = wv0 - 1; vv <= wv1 + 2; vv++) {
        if (uu < wu0 + 3 || uu > wu1 - 3) wallPx('L', uu, vv, ((uu + vv) % 4 === 0) ? T.curtD : T.curt);
      }
    }
    for (uu = wu0; uu <= wu1; uu++) {
      for (vv = wv0; vv <= wv1; vv++) {
        var edge = (uu <= wu0 + 1 || uu >= wu1 - 1 || vv <= wv0 + 1 || vv >= wv1 - 1);
        var gc;
        if (edge) gc = T.curt;
        else {
          var tt = (vv - wv0 - 2) / Math.max(1, (wv1 - wv0 - 4));
          if (vv < wv0 + 7) gc = (vv > wv0 + 4) ? T.hill : T.hill2;
          else gc = tt > 0.55 ? T.sky1 : T.sky2;
        }
        wallPx('L', uu, vv, gc);
      }
    }
    var midU = fl((wu0 + wu1) / 2);
    for (vv = wv0 + 2; vv <= wv1 - 2; vv++) wallPx('L', midU, vv, T.curt);
    for (uu = wu0 + 2; uu <= wu1 - 2; uu++) wallPx('L', uu, wv0 + 11, T.curt);
    for (uu = wu0 + 4; uu < wu0 + 10; uu++) wallPx('L', uu, wv1 - 6, T.cloud);
    for (uu = wu0 + 5; uu < wu0 + 8; uu++) wallPx('L', uu, wv1 - 7, T.cloud);
    if (T.moon) {
      for (uu = wu1 - 10; uu <= wu1 - 7; uu++) for (vv = wv1 - 11; vv <= wv1 - 8; vv++) wallPx('L', uu, vv, T.moon);
      wallPx('L', wu1 - 11, wv1 - 10, T.moon); wallPx('L', wu1 - 7, wv1 - 6, T.sky1); wallPx('L', wu1 - 8, wv1 - 6, T.sky1);
    } else {
      var cu = wu1 - 9, cv = wv1 - 10;
      for (uu = cu - 2; uu <= cu + 2; uu++) for (vv = cv - 1; vv <= cv + 2; vv++) {
        if ((uu - cu) * (uu - cu) + (vv - cv) * (vv - cv) <= 5) wallPx('L', uu, vv, T.sun);
      }
    }
    /* 창밖 정원의 하얀 삐죽 울타리 */
    for (uu = wu0 + 3; uu <= wu1 - 3; uu++) {
      if (uu % 3 !== 0) { wallPx('L', uu, wv0 + 4, T.fence); wallPx('L', uu, wv0 + 5, T.fence); wallPx('L', uu, wv0 + 7, T.fence); }
      else wallPx('L', uu, wv0 + 5, T.fenceD);
      wallPx('L', uu, wv0 + 6, T.fenceD);
    }
    /* 창턱 */
    for (uu = wu0 - 2; uu <= wu1 + 2; uu++) { wallPx('L', uu, wv0 - 2, T.curt); wallPx('L', uu, wv0 - 1, T.curtD); }

    /* 5. 오른쪽 벽: 액자 + 책 선반 + 화분 */
    var fu0 = 12, fu1 = 28, fv0 = 12, fv1 = 26;
    for (uu = fu0; uu <= fu1; uu++) for (vv = fv0; vv <= fv1; vv++) {
      if (uu <= fu0 + 1 || uu >= fu1 - 1 || vv <= fv0 + 1 || vv >= fv1 - 1) wallPx('R', uu, vv, T.frame);
      else wallPx('R', uu, vv, T.canvas);
    }
    var fmU = fl((fu0 + fu1) / 2);
    for (vv = fv0 + 5; vv <= fv1 - 3; vv++) wallPx('R', fmU, vv, T.leaf);
    var leaves = [[-4, 0], [-5, 1], [-3, 1], [4, 2], [5, 3], [3, 3], [-3, 4], [-4, 5], [4, 5], [3, 6]];
    for (i = 0; i < leaves.length; i++) wallPx('R', fmU + leaves[i][0], fv1 - 7 + leaves[i][1], T.leaf2);
    wallPx('R', fmU + 2, fv1 - 5, T.flag1); wallPx('R', fmU - 2, fv1 - 6, T.flag3);
    for (uu = 32; uu <= 50; uu++) { wallPx('R', uu, 13, T.frame); wallPx('R', uu, 12, T.frameD); }
    for (uu = 36; uu <= 46; uu++) { wallPx('R', uu, 10, '#C96A6A'); wallPx('R', uu, 11, '#C96A6A'); }
    for (uu = 41; uu <= 43; uu++) { wallPx('R', uu, 7, '#8C9C74'); wallPx('R', uu, 8, '#8C9C74'); wallPx('R', uu, 9, '#8C9C74'); }
    for (uu = 47; uu <= 49; uu++) { wallPx('R', uu, 9, T.pot); wallPx('R', uu, 10, T.pot); wallPx('R', uu, 11, T.pot); }

    /* 6. 러그 (가운데 타원 · 로즈/세이지 픽셀 문양) */
    var cx = 62, cy = 66;
    for (y = cy - 14; y <= cy + 14; y++) {
      for (x = cx - 30; x <= cx + 30; x++) {
        var e = ((x - cx) / 28.0) * ((x - cx) / 28.0) + ((y - cy) / 11.5) * ((y - cy) / 11.5);
        if (e <= 1.0) {
          var rc = ((x + 2 * y) % 7 === 0 && e > 0.80) ? T.rug2 : T.rug;
          if (e > 0.55 && e <= 0.66) rc = T.rug2;
          if (e > 0.38 && e <= 0.46) rc = T.rug2;
          if (Math.abs(x - cx) + Math.abs(y - cy) * 2.4 <= 10) rc = T.rugA;
          if (Math.abs(x - cx) + Math.abs(y - cy) * 2.4 <= 4) rc = T.rug;
          rc = pxRugDots(x, y, cx, cy, rc, T);
          px(x, y, rc);
        }
      }
    }
    function pxRugDots(x, y, cx, cy, rc, T) {
      var dots = [[-16, 0], [16, 0], [0, -6], [0, 6]];
      for (var d = 0; d < dots.length; d++) {
        var dx = x - cx - dots[d][0], dy = y - cy - dots[d][1];
        if (dx * dx + dy * dy * 4.84 <= 4) return T.rugB;
      }
      return rc;
    }

    /* 7. 가랜드 (벽 위쪽 현수막) */
    var flagcols = [T.flag1, T.flag2, T.flag3, T.flag4];
    function garland(side, u0, u1, baseV, sag, amp) {
      var fi = 0;
      for (var uu2 = u0; uu2 <= u1; uu2++) {
        var v2 = baseV - Math.round(amp * Math.sin(Math.PI * (((uu2 - u0) % sag) / sag)));
        wallPx(side, uu2, v2, theme === 'bg_night' ? T.flag4 : T.outline2);
        if ((uu2 - u0) % 6 === 0) {
          var colF = flagcols[fi % 4];
          for (var dd = 1; dd <= 3; dd++) for (var du = 0; du < 4 - dd; du++) wallPx(side, uu2 + du, v2 - dd, colF);
          fi++;
        }
      }
    }
    garland('L', 6, 54, 26, 22, 2);
    garland('R', 6, 56, 26, 24, 2);

    /* 8. 반짝이·꽃잎·낙엽·별 (방 바깥 여백) */
    var ac = T.accent, pts, j;
    function putPts(list, c) { for (j = 0; j < list.length; j++) px(list[j][0], list[j][1], c); }
    if (ac === 'stars') {
      putPts([[6, 14], [20, 8], [40, 6], [84, 8], [100, 14], [118, 30], [4, 42], [120, 52], [6, 78], [118, 82]], '#FFF6D8');
      putPts([[10, 22], [30, 12], [96, 20], [114, 40], [116, 72], [4, 58]], '#C9D4F2');
    } else if (ac === 'petal') {
      pts = [[4, 22, '#F7B3C4'], [22, 6, '#F9C6D2'], [44, 4, '#F7B3C4'], [78, 5, '#F9C6D2'], [98, 10, '#F7B3C4'], [118, 24, '#F9C6D2'], [4, 46, '#F9C6D2'], [120, 44, '#F7B3C4'], [4, 88, '#F7B3C4'], [120, 90, '#F9C6D2']];
      for (j = 0; j < pts.length; j++) { px(pts[j][0], pts[j][1], pts[j][2]); px(pts[j][0] + 1, pts[j][1], pts[j][2]); }
    } else if (ac === 'leaves') {
      pts = [[6, 20, '#D9944C'], [24, 8, '#C9763A'], [46, 5, '#D9944C'], [80, 6, '#C9763A'], [100, 12, '#D9944C'], [119, 26, '#C9763A'], [4, 48, '#C9763A'], [120, 48, '#D9944C'], [5, 88, '#D9944C'], [119, 88, '#C9763A']];
      for (j = 0; j < pts.length; j++) { px(pts[j][0], pts[j][1], pts[j][2]); px(pts[j][0] + 2, pts[j][1], pts[j][2]); }
    } else if (ac === 'bird') {
      var birds = [[14, 16], [34, 8], [88, 10], [114, 22], [6, 40], [118, 40]];
      for (j = 0; j < birds.length; j++) {
        for (var bd = -2; bd <= 2; bd++) px(birds[j][0] + bd, birds[j][1] + (Math.abs(bd) > 0 ? Math.abs(bd) - 1 : 0), '#8A5C40');
        px(birds[j][0], birds[j][1] + 1, '#8A5C40');
      }
    }

    /* 9. 그리디 사각형 병합 → SVG rect (crispEdges) */
    var used = [], out = [];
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
