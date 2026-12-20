/* 정원 산책 — 벡터 아이소메트릭 미니룸 배경 5종 + 코지 펫 + 로고 (v5) */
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

  /* ── 벡터 아이소메트릭 미니룸 (250×200) ─────────────────────
     바닥 마름모 좌(20,132) · 뒤(125,86) · 우(232,132) · 앞(125,180) + 두 벽(높이 62)
     벽지·아치 창·커튼·액자·선반·나무결 바닥·러그까지 매끄러운 벡터로 그린다 */
  var THEMES = {
    bg_morning: {
      wallL: '#FBF1DC', wallR: '#F3E4C9', stripe: 'rgba(255,255,255,.45)', baseboard: '#E2CCA5', baseLine: '#C9AF84',
      floor: '#DBA96E', floor2: '#D29E62', seam: '#BC8751', floorEdge: '#B27C47', floorEdge2: '#9D6A3B', out: '#7E5636',
      rug: '#FBF2E2', rugAlt: '#EAD8BA', rugAccent: '#9BBE9A', rugDot: '#E7B6A6',
      sky1: '#BEE4F4', sky2: '#F2FAFA', hill: '#A6D29E', hill2: '#8CC088', cloud: '#FFFFFF',
      frame: '#BC9362', canvas: '#FFF9EB', curtain: '#FFFBF2', curtainShade: '#EFE3CF', leaf: '#6FA173', leaf2: '#8FBF8C', pot: '#D0876B',
      particles: 'none'
    },
    bg_spring: {
      wallL: '#FEF5F2', wallR: '#F8E8E6', stripe: 'rgba(255,255,255,.5)', baseboard: '#EFD8D4', baseLine: '#D9B8B4',
      floor: '#E2BC92', floor2: '#D9B186', seam: '#C4996E', floorEdge: '#BB8F64', floorEdge2: '#A67B52', out: '#86603F',
      rug: '#FFF7F3', rugAlt: '#F7DEE4', rugAccent: '#F0A5B5', rugDot: '#F7C6D0',
      sky1: '#CDEBF6', sky2: '#F7FBF7', hill: '#B4DDA6', hill2: '#9AD091', cloud: '#FFFFFF',
      frame: '#C49A6C', canvas: '#FFFBEF', curtain: '#FFFFFF', curtainShade: '#F2E4EA', leaf: '#77A87A', leaf2: '#98C894', pot: '#DA8E8E',
      particles: 'petal'
    },
    bg_sunset: {
      wallL: '#FADFC4', wallR: '#F1CAA6', stripe: 'rgba(255,255,255,.28)', baseboard: '#DEAD86', baseLine: '#C08F67',
      floor: '#CB9063', floor2: '#C08559', seam: '#A76D45', floorEdge: '#A16B44', floorEdge2: '#865736', out: '#6F452B',
      rug: '#FAE4CC', rugAlt: '#F0CDAA', rugAccent: '#DE8F6B', rugDot: '#E7B58E',
      sky1: '#F5A963', sky2: '#FDE4BC', hill: '#C99868', hill2: '#B07F54', cloud: '#FFE2C0',
      frame: '#A9774C', canvas: '#FFF4E2', curtain: '#FFF3E2', curtainShade: '#EDD2B4', leaf: '#8B7A4C', leaf2: '#A8925C', pot: '#C47A58',
      particles: 'bird'
    },
    bg_autumn: {
      wallL: '#F6E7CB', wallR: '#EBD4B0', stripe: 'rgba(255,255,255,.34)', baseboard: '#D4B486', baseLine: '#B8956A',
      floor: '#CB9C65', floor2: '#BF8F5A', seam: '#A17244', floorEdge: '#9B6C41', floorEdge2: '#805331', out: '#6B4428',
      rug: '#F6E5C8', rugAlt: '#E7CEA2', rugAccent: '#D08B4A', rugDot: '#DDA877',
      sky1: '#E9D5AC', sky2: '#F8EFD9', hill: '#B69C60', hill2: '#9E8550', cloud: '#FFF3DC',
      frame: '#9C6C42', canvas: '#FFF6E6', curtain: '#FBF0DC', curtainShade: '#E6D1AE', leaf: '#B5713C', leaf2: '#D19650', pot: '#B96F4E',
      particles: 'leaves'
    },
    bg_night: {
      wallL: '#3A4462', wallR: '#2F3854', stripe: 'rgba(255,255,255,.05)', baseboard: '#262E46', baseLine: '#1E2438',
      floor: '#434862', floor2: '#3B4058', seam: '#2D3146', floorEdge: '#2A2E42', floorEdge2: '#202333', out: '#14111E',
      rug: '#4C5674', rugAlt: '#3E4866', rugAccent: '#8E96C8', rugDot: '#69739A',
      sky1: '#1C2848', sky2: '#3C4F84', hill: '#2C3B58', hill2: '#243149', cloud: '#5C6C9E',
      frame: '#7A654E', canvas: '#3E4A6C', curtain: '#5D6A92', curtainShade: '#45517A', leaf: '#4F7C70', leaf2: '#6B9C8C', pot: '#7A5A6E',
      particles: 'stars'
    }
  };

  var R = {
    A: [20, 132], B: [125, 86], C: [232, 132], D: [125, 180],
    AT: [20, 70], BT: [125, 24], CT: [232, 70],
    mL: [1, -0.4381, 0, -1, 20, 132],
    mR: [-1, -0.4299, 0, -1, 232, 132],
    mF: [0.525, -0.23, 0.525, 0.24, 20, 132]
  };
  function mat(m) { return 'matrix(' + m.join(',') + ')'; }

  function stripes(T, w, step) {
    var out = '';
    for (var u = step * 0.5; u < w; u += step) out += '<rect x="' + u.toFixed(1) + '" y="0" width="4" height="62" fill="' + T.stripe + '"/>';
    return out;
  }

  function windowSVG(id, T) {
    var o = [];
    o.push('<g transform="' + mat(R.mL) + '">');
    /* 창틀 */
    o.push('<path d="M29,13 L29,42 Q29,57 52,57 Q75,57 75,42 L75,13 Z" fill="' + T.curtain + '" stroke="' + T.out + '" stroke-width="1.3" stroke-linejoin="round"/>');
    o.push('<path d="M32.5,15.5 L32.5,42 Q32.5,53.5 52,53.5 Q71.5,53.5 71.5,42 L71.5,15.5 Z" fill="url(#sky_' + id + ')"/>');
    /* 창밖 풍경 (클립) */
    o.push('<g clip-path="url(#wc_' + id + ')">');
    if (T.particles === 'stars') {
      o.push('<circle cx="59" cy="40" r="6.5" fill="#FFF0BE"/><circle cx="56.4" cy="38.6" r="6.2" fill="url(#sky_' + id + ')"/>');
      [[40, 24], [44, 34], [62, 22], [67, 32], [47, 46], [58, 30], [38, 42], [66, 46]].forEach(function (p) { o.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="0.9" fill="#FFFFFF" opacity=".85"/>'); });
    } else {
      o.push('<ellipse cx="45" cy="25" rx="9" ry="3.4" fill="' + T.cloud + '" opacity=".9"/><ellipse cx="52" cy="23" rx="6" ry="2.8" fill="' + T.cloud + '" opacity=".9"/>');
      o.push('<ellipse cx="64" cy="31" rx="7" ry="2.6" fill="' + T.cloud + '" opacity=".75"/>');
      if (T.particles === 'bird' || T.particles === 'leaves') o.push('<circle cx="58" cy="38" r="6" fill="#FFE6B0" opacity=".9"/>');
    }
    o.push('<ellipse cx="52" cy="60" rx="30" ry="13" fill="' + T.hill + '"/>');
    o.push('<ellipse cx="38" cy="58" rx="14" ry="9" fill="' + T.hill2 + '"/>');
    o.push('<circle cx="68" cy="54" r="6" fill="' + T.hill2 + '"/><rect x="66.6" y="55" width="2.8" height="7" fill="' + T.hill + '"/>');
    o.push('</g>');
    /* 창살 */
    o.push('<path d="M52,15.5 L52,53.5 M32.5,30 L71.5,30 M32.5,42 L47,42 M57,42 L71.5,42" fill="none" stroke="' + T.curtain + '" stroke-width="2.2"/>');
    o.push('<path d="M32.5,15.5 L32.5,42 Q32.5,53.5 52,53.5 Q71.5,53.5 71.5,42 L71.5,15.5" fill="none" stroke="' + T.out + '" stroke-width="1.1" opacity=".55"/>');
    /* 커튼 */
    o.push('<path d="M25,61 C23,48 25,32 29,19 C30,15 37,14 40,18 C36,29 34,44 36,59 Z" fill="' + T.curtain + '" stroke="' + T.out + '" stroke-width="1" stroke-linejoin="round"/>');
    o.push('<path d="M79,61 C81,48 79,32 75,19 C74,15 67,14 64,18 C68,29 70,44 68,59 Z" fill="' + T.curtain + '" stroke="' + T.out + '" stroke-width="1" stroke-linejoin="round"/>');
    o.push('<path d="M29,22 C27,34 27,48 29,58 M31,24 C29,36 29,48 31,58 M75,22 C77,34 77,48 75,58 M73,24 C75,36 75,48 73,58" fill="none" stroke="' + T.curtainShade + '" stroke-width="1.2" stroke-linecap="round"/>');
    o.push('<path d="M22,60.5 L82,60.5" stroke="' + T.out + '" stroke-width="2.2" stroke-linecap="round"/>');
    o.push('<circle cx="22" cy="60.5" r="2" fill="' + T.out + '"/><circle cx="82" cy="60.5" r="2" fill="' + T.out + '"/>');
    /* 창턱 */
    o.push('<rect x="26" y="9" width="52" height="4.6" rx="1.6" fill="' + T.curtain + '" stroke="' + T.out + '" stroke-width="1.1"/>');
    o.push('<rect x="36" y="13.6" width="6" height="5" rx="1.5" fill="' + T.curtain + '" opacity="0"/>');
    o.push('</g>');
    return o.join('');
  }

  function rightWallDecor(id, T) {
    var o = [];
    o.push('<g transform="' + mat(R.mR) + '">');
    /* 액자 */
    o.push('<rect x="24" y="24" width="40" height="28" rx="2.4" fill="rgba(0,0,0,.10)"/>');
    o.push('<rect x="22" y="26" width="40" height="28" rx="2.4" fill="' + T.frame + '" stroke="' + T.out + '" stroke-width="1.3"/>');
    o.push('<rect x="25.5" y="29.5" width="33" height="21" rx="1.2" fill="' + T.canvas + '"/>');
    /* 액자 속 보태니컬 그림 */
    o.push('<path d="M42,48 C41,42 41,38 42,33" fill="none" stroke="' + T.leaf + '" stroke-width="1.6" stroke-linecap="round"/>');
    o.push('<path d="M42,42 C38,41 35,39 34,36 C38,36 41,38 42,42 Z" fill="' + T.leaf2 + '"/>');
    o.push('<path d="M42,40 C46,39 49,37 50,34 C46,34 43,36 42,40 Z" fill="' + T.leaf + '"/>');
    o.push('<path d="M42,36 C39,34 38,31 38,29 C41,30 43,32 42,36 Z" fill="' + T.leaf + '"/>');
    o.push('<circle cx="45" cy="33" r="3" fill="#EFA7B2"/><circle cx="45" cy="33" r="1.2" fill="#F7D26B"/>');
    o.push('<circle cx="37" cy="34" r="1.6" fill="#F7D26B"/>');
    /* 작은 선반 + 화분 */
    o.push('<rect x="70" y="30" width="28" height="3.6" rx="1.2" fill="' + T.frame + '" stroke="' + T.out + '" stroke-width="1.1"/>');
    o.push('<path d="M77,33.5 L89,33.5 L87.4,42.5 Q83,44 78.6,42.5 Z" fill="' + T.pot + '" stroke="' + T.out + '" stroke-width="1.1" stroke-linejoin="round"/>');
    o.push('<path d="M83,33.5 C83,28 79,25 76,24 C77,28 79,32 83,33.5 Z" fill="' + T.leaf + '"/>');
    o.push('<path d="M83,33.5 C84,27 88,24 92,23 C90,28 87,32 83,33.5 Z" fill="' + T.leaf2 + '"/>');
    o.push('<path d="M83,33.5 L83,25" stroke="' + T.leaf + '" stroke-width="1.4" stroke-linecap="round"/>');
    o.push('</g>');
    return o.join('');
  }

  function floorSVG(T) {
    var o = [];
    o.push('<g transform="' + mat(R.mF) + '">');
    o.push('<rect x="0" y="0" width="200" height="200" fill="' + T.floor + '"/>');
    for (var y = 0; y < 200; y += 16) {
      if ((y / 16) % 2 === 1) o.push('<rect x="0" y="' + y + '" width="200" height="16" fill="' + T.floor2 + '" opacity=".85"/>');
      o.push('<path d="M0,' + y + ' L200,' + y + '" stroke="' + T.seam + '" stroke-width="1" opacity=".75"/>');
      for (var x = ((y / 16) % 2 ? 30 : 70); x < 200; x += 80) o.push('<path d="M' + x + ',' + y + ' L' + x + ',' + (y + 16) + '" stroke="' + T.seam + '" stroke-width="1" opacity=".6"/>');
    }
    /* 벽그늘 */
    o.push('<path d="M0,0 L200,0 L200,14 L0,14 Z" fill="rgba(70,45,25,.10)"/>');
    /* 러그 */
    o.push('<ellipse cx="100" cy="116" rx="61" ry="48" fill="rgba(60,40,25,.13)"/>');
    o.push('<ellipse cx="100" cy="110" rx="58" ry="46" fill="' + T.rug + '" stroke="' + T.rugAlt + '" stroke-width="2"/>');
    o.push('<ellipse cx="100" cy="110" rx="50" ry="39.5" fill="none" stroke="' + T.rugAlt + '" stroke-width="3.2"/>');
    o.push('<ellipse cx="100" cy="110" rx="39" ry="30" fill="none" stroke="' + T.rugAccent + '" stroke-width="2" stroke-dasharray="4 6" opacity=".8"/>');
    /* 작은 꽃 문양 */
    [[100, 110], [74, 96], [126, 96], [74, 124], [126, 124], [100, 84], [100, 136]].forEach(function (p) {
      o.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="' + T.rugDot + '" opacity=".85"/>');
      o.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.2" fill="' + T.rugAccent + '"/>');
    });
    o.push('</g>');
    return o.join('');
  }

  function particlesSVG(T) {
    var o = '';
    var kind = T.particles;
    if (kind === 'petal') {
      var pts = [[34, 22], [58, 12], [92, 30], [126, 12], [160, 24], [196, 14], [218, 40], [44, 96], [210, 104], [26, 120], [196, 150], [70, 8]];
      pts.forEach(function (p, i) {
        o += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.4" ry="2" fill="#F7B3C4" opacity="' + (i % 2 ? '.85' : '.65') + '" transform="rotate(' + (i * 37 % 90 - 45) + ' ' + p[0] + ' ' + p[1] + ')"/>';
      });
    } else if (kind === 'leaves') {
      var lv = [[38, 26], [76, 12], [118, 26], [168, 14], [206, 34], [30, 104], [214, 116], [58, 6]];
      lv.forEach(function (p, i) {
        var c = i % 2 ? '#D9944C' : '#C9763A';
        o += '<path d="M' + p[0] + ',' + p[1] + ' q4,-4 8,0 q-4,4 -8,0 Z" fill="' + c + '" opacity=".85" transform="rotate(' + (i * 43 % 120 - 60) + ' ' + p[0] + ' ' + p[1] + ')"/>';
      });
    } else if (kind === 'stars') {
      var st = [[30, 22], [52, 10], [88, 16], [112, 6], [150, 12], [182, 8], [212, 24], [236, 44], [14, 50], [64, 38], [198, 52], [12, 90], [238, 98]];
      st.forEach(function (p, i) {
        o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 === 0 ? 1.5 : 1) + '" fill="#FFF6D8" opacity=".9"/>';
      });
      [[36, 160], [88, 168], [170, 162], [214, 148]].forEach(function (p) {
        o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.2" fill="#FFE792" opacity=".22"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#FFF2A8"/>';
      });
    } else if (kind === 'bird') {
      o += '<path d="M40,28 q4,-4 8,0 q4,-4 8,0" fill="none" stroke="#8A5C40" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>';
      o += '<path d="M70,16 q3,-3 6,0 q3,-3 6,0" fill="none" stroke="#8A5C40" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>';
      o += '<path d="M190,30 q3,-3 6,0 q3,-3 6,0" fill="none" stroke="#8A5C40" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>';
    }
    return o;
  }

  var BGC = {};
  function buildRoom(id) {
    var T = THEMES[id] || THEMES.bg_morning;
    var o = [];
    o.push('<svg class="room-svg room-' + id + '" viewBox="0 0 250 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">');
    o.push('<defs>' +
      '<linearGradient id="sky_' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + T.sky1 + '"/><stop offset="1" stop-color="' + T.sky2 + '"/></linearGradient>' +
      '<clipPath id="wc_' + id + '"><path d="M32.5,15.5 L32.5,42 Q32.5,53.5 52,53.5 Q71.5,53.5 71.5,42 L71.5,15.5 Z"/></clipPath>' +
      '<linearGradient id="lgL_' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(40,25,15,.10)"/></linearGradient>' +
      '<linearGradient id="lgR_' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(40,25,15,.10)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></linearGradient>' +
      '</defs>');
    /* 벽 */
    o.push('<path d="M20,132 L125,86 L125,24 L20,70 Z" fill="' + T.wallL + '"/>');
    o.push('<path d="M232,132 L125,86 L125,24 L232,70 Z" fill="' + T.wallR + '"/>');
    o.push('<g transform="' + mat(R.mL) + '">' + stripes(T, 105, 11) + '<rect x="0" y="0" width="105" height="6.4" fill="' + T.baseboard + '"/><path d="M0,6.4 L105,6.4" stroke="' + T.baseLine + '" stroke-width="1.1"/></g>');
    o.push('<g transform="' + mat(R.mR) + '">' + stripes(T, 107, 11) + '<rect x="0" y="0" width="107" height="6.4" fill="' + T.baseboard + '"/><path d="M0,6.4 L107,6.4" stroke="' + T.baseLine + '" stroke-width="1.1"/></g>');
    /* 바닥 */
    o.push(floorSVG(T));
    /* 벽 모서리 그늘 */
    o.push('<path d="M125,86 L125,24 L232,70 L232,132 Z" fill="url(#lgR_' + id + ')" opacity=".55"/>');
    o.push('<path d="M20,70 L125,24 L125,86 L20,132 Z" fill="url(#lgL_' + id + ')" opacity=".55"/>');
    /* 바닥 단면 */
    o.push('<path d="M20,132 L125,180 L125,190 L20,142 Z" fill="' + T.floorEdge + '"/>');
    o.push('<path d="M232,132 L125,180 L125,190 L232,142 Z" fill="' + T.floorEdge2 + '"/>');
    o.push('<path d="M20,132 L125,180 L232,132" fill="none" stroke="' + T.out + '" stroke-width="1.4" stroke-linejoin="round" opacity=".55"/>');
    o.push('<path d="M20,132 L125,86 L232,132 L125,180 Z" fill="none" stroke="' + T.out + '" stroke-width="1.2" stroke-linejoin="round" opacity=".28"/>');
    o.push('<path d="M20,132 L20,70 M232,132 L232,70 M125,86 L125,24 M20,70 L125,24 L232,70" fill="none" stroke="' + T.out + '" stroke-width="1.4" stroke-linejoin="round" opacity=".45"/>');
    /* 창 · 액자 */
    o.push(windowSVG(id, T));
    o.push(rightWallDecor(id, T));
    /* 반짝이·꽃잎·별 */
    o.push(particlesSVG(T));
    o.push('</svg>');
    return o.join('');
  }

  ART.bg = function (themeId) {
    var id = THEMES[themeId] ? themeId : 'bg_morning';
    if (!BGC[id]) BGC[id] = buildRoom(id);
    return BGC[id];
  };

  /* 헤더 로고 — 작은 꽃+새싹 마크 (벡터) */
  ART.logoMark = function () {
    return '<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
      '<rect x="1" y="1" width="38" height="38" rx="13" fill="#FBE6E4"/>' +
      '<path d="M20,33 C20,26 20,22 20,18" fill="none" stroke="#5F9170" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M20,25 C14,24 10,20 10,14 C16,15 20,19 20,25 Z" fill="#7FB08C"/>' +
      '<path d="M20,23 C26,22 30,18 30,12 C24,13 20,17 20,23 Z" fill="#9CC79F"/>' +
      '<circle cx="20" cy="12" r="5.2" fill="#E27D84"/>' +
      '<circle cx="20" cy="12" r="2" fill="#FBE6C4"/>' +
      '</svg>';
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
    return errs.slice(0, 20);
  };
  ART.__bgIds = Object.keys(THEMES);
})();
