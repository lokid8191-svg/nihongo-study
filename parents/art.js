/* 정원 산책 — 픽셀아트(싸이월드 미니미·미니룸 감성) 아바타 렌더러 */
(function () {
  var P = window.PARENTS = window.PARENTS || {};
  var ART = P.ART = {};
  var ERRORS = [];

  var BASE = {
    K: '#3B2F2A', W: '#FFFFFF', E: '#2B2320', T: '#B5584F', P: '#F29B9B', R: '#E2557B',
    S: '#F8D2B6', s: '#E6B190', Y: '#FFE27A', O: '#6F4E37'
  };
  function pal(extra) {
    var o = {}, k;
    for (k in BASE) o[k] = BASE[k];
    for (k in extra) o[k] = extra[k];
    return o;
  }

  /* 픽셀 격자 → SVG (같은 색이 이어진 가로 구간을 rect 하나로 합침) */
  function pix(w, h, layers, cls) {
    var out = [];
    for (var li = 0; li < layers.length; li++) {
      var L = layers[li]; if (!L) continue;
      var rows = L.rows, ox = L.x || 0, oy = L.y || 0, pl = L.pal || BASE;
      for (var r = 0; r < rows.length; r++) {
        var line = rows[r], c = 0;
        while (c < line.length) {
          var ch = line.charAt(c);
          if (ch === '.' || ch === ' ') { c++; continue; }
          var st = c;
          while (c < line.length && line.charAt(c) === ch) c++;
          var fill = pl[ch];
          if (!fill) continue;
          out.push('<rect x="' + (ox + st) + '" y="' + (oy + r) + '" width="' + (c - st) + '" height="1" fill="' + fill + '"/>');
        }
      }
    }
    return '<svg class="pix ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + out.join('') + '</svg>';
  }
  ART.pix = pix;

  /* ── 아바타(미니미) 격자 ─────────────────────────────── */
  var HEAD = [
    '........................',
    '......KKKKKKKKKKKK......',
    '....KKSSSSSSSSSSSSKK....',
    '...KSSSSSSSSSSSSSSSSK...',
    '..KSSSSSSSSSSSSSSSSSSK..',
    '..KSSSSSSSSSSSSSSSSSSK..',
    '..KSSSSSSSSSSSSSSSSSSK..',
    '.KKSSSSSSSSSSSSSSSSSSKK.',
    '.KSSSSSSSSSSSSSSSSSSSSK.',
    '.KSSSSSSSSSSSSSSSSSSSSK.',
    '.KSSSSSSSSSSSSSSSSSSSSK.',
    '.KKSSSSSSSSSSSSSSSSSSKK.',
    '..KSSSSSSSSSSSSSSSSSSK..',
    '..KSSSSSSSSSSSSSSSSSSK..',
    '...KSSSSSSSSSSSSSSSSK...',
    '....KKSSSSSSSSSSSSKK....',
    '......KKKSSSSSSKKK......',
    '.........KSSSSK.........'
  ];

  var BODY = [
    '......KKKKKKKKKKKK......',
    '....KKAAAAAAAAAAAAKK....',
    '...KAAAAAAAAAAAAAAAAK...',
    '...KAAAAAAAAAAAAAAAAK...',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KSSKAAAAAAAAAAAAKSSK..',
    '..KSSKAAAAAAAAAAAAKSSK..',
    '.....KPPPPPPPPPPPPK.....',
    '.....KPPPPPPPPPPPPK.....',
    '.....KPPPPKKKKPPPPK.....',
    '.....KPPPPK..KPPPPK.....',
    '.....KPPPPK..KPPPPK.....',
    '....KOOOOOOKKOOOOOOK....'
  ];

  var FACE = {
    face_smile: [
      '..............',
      '..KK......KK..',
      '..WE......WE..',
      '..EE......EE..',
      'PP..........PP',
      '.....TTTT.....',
      '..............'
    ],
    face_happy: [
      '..............',
      '..KK......KK..',
      '..KK......KK..',
      '.K..K....K..K.',
      'PP..........PP',
      '....TTTTTT....',
      '..............'
    ],
    face_wink: [
      '..............',
      '..KK......KK..',
      '..WE.......K..',
      '..EE......K...',
      'PP........K.PP',
      '....TTTTTT....',
      '..............'
    ],
    face_heart: [
      '..............',
      '..R.R....R.R..',
      '..RRR....RRR..',
      '...R......R...',
      'PP..........PP',
      '....TTTTTT....',
      '..............'
    ]
  };

  var HAIR = {
    hair_short: { pal: pal({ H: '#5B5B62', G: '#80808A' }), rows: [
      '......KKKKKKKKKKKK......',
      '....KKHHHHHHHHHHHHKK....',
      '...KHHHHHHGGGGHHHHHHK...',
      '..KHHHHHHHGGGGGGHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHGGHHHHHHHHK..',
      '...KHHHHHHHHHHHHHHHHK...',
      '..KH................HK..',
      '..KH................HK..',
      '..KH................HK..',
      '..KH................HK..'
    ] },
    hair_bob: { pal: pal({ H: '#6A5244', G: '#937562' }), rows: [
      '......KKKKKKKKKKKK......',
      '....KKHHHHHHHHHHHHKK....',
      '...KHHHHHHHHHHHHHHHHK...',
      '..KHHHHHHGGGGGHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHGHHHHHHHGHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      'KHHH................HHHK',
      'KHGH................HGHK',
      'KHHH................HHHK',
      'KHHH................HHHK',
      'KHHH................HHHK',
      '.KHH................HHK.',
      '..KK................KK..'
    ] },
    hair_wave: { pal: pal({ H: '#7C5C45', G: '#A58366' }), rows: [
      '......KKKKKKKKKKKK......',
      '....KKHHHHHHHHHHHHKK....',
      '...KHHHHHHHHHHHHHHHHK...',
      '..KHHHHHHGGGGGHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      'KHHH................HHHK',
      'KHGH................HGHK',
      'KHHH................HHHK',
      'KHHH................HHHK',
      'KHHH................HHHK',
      'KHHHH..............HHHHK',
      '.KHHH..............HHHK.',
      '..KHK..............KHK..'
    ] },
    hair_bun: { pal: pal({ H: '#8A8F98', G: '#B8BDC6' }), rows: [
      '.........KKKKKK.........',
      '........KHHGGHHK........',
      '......KKKHHHHHHKKK......',
      '...KHHHHHHGGHHHHHHHHK...',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHHHHHHHHHHHK..',
      '...KHHHHHHHHHHHHHHHHK...',
      '....KKHHHHHHHHHHHHKK....',
      '..KH................HK..',
      '..KH................HK..'
    ] },
    hair_curl: { pal: pal({ H: '#C9CDD4', G: '#ECEFF3' }), rows: [
      '......KKKKKKKKKKKK......',
      '...KKKHHHHHHHHHHHHKKK...',
      '..KHHHHHHGGGGHHHHHHHHK..',
      '.KHHHHHHHHHHHHHHHHHHHHK.',
      '.KHHHGHHHHHHHHHHHHGHHHK.',
      'KHHHHHHHHHHHHHHHHHHHHHHK',
      'KHHGHHHHHHHHHHHHHHHHGHHK',
      'KHHHHHHHHHHHHHHHHHHHHHHK',
      '.KHH................HHK.',
      '.KHH................HHK.',
      'KHHK................KHHK',
      '.KK..................KK.'
    ] }
  };

  var HAT = {
    hat_straw: { pal: pal({ A: '#E8C56B', B: '#C79F4A', C: '#A0562D', D: '#F2D98C' }), rows: [
      '.......KKKKKKKKKK.......',
      '......KAAAAAAAAAAK......',
      '......KAAAAAAAAAAK......',
      '.....KAAAAAAAAAAAAK.....',
      '.....KCCCYRRCCCCCCK.....',
      '.KDDDDDDDDDDDDDDDDDDDDK.',
      '.KBBBBBBBBBBBBBBBBBBBBK.',
      '..KKKKKKKKKKKKKKKKKKKK..'
    ] },
    hat_sun: { pal: pal({ A: '#9CC5A1', B: '#7FAE87', C: '#F28C7C', D: '#FBF0DC' }), rows: [
      '........KKKKKKKK........',
      '.......KAAAAAAAAK.......',
      '......KAAAAAAAAAAK......',
      '.....KAAACCCCCCAAAK.....',
      '....KAAACCCCCCCCAAAK....',
      'KDDDDDDDDDDDDDDDDDDDDDDK',
      'KBBBBBBBBBBBBBBBBBBBBBBK',
      '.KKKKKKKKKKKKKKKKKKKKKK.'
    ] },
    hat_beret: { pal: pal({ A: '#B5485D', B: '#8F3548', D: '#D97B8B' }), rows: [
      '..........KK............',
      '......KKKKKKKKKKK.......',
      '.....KAAAAAAAAAAAK......',
      '....KAAAADDDDAAAAAAK....',
      '...KAAADDDDDDDDAAAAAK...',
      '....KBBBBBBBBBBBBBBK....',
      '......KKKKKKKKKKKK......'
    ] },
    hat_flower: { pal: pal({ R: '#F0718A', Y: '#F7D34E', G: '#5E9A62' }), rows: [
      '........................',
      '........................',
      '........................',
      '.................KKK....',
      '................KRRRK...',
      '...............KYRRRK...',
      '................KYYYK...',
      '.................KKK....',
      '..............KGGK......'
    ] }
  };

  var GLASSES = {
    glasses_round: { pal: pal({ F: '#C9963F' }), rows: [
      '..KKKK....KKKK..',
      '.KFFFFKKKKFFFFK.',
      '.KF..FK..KF..FK.',
      '..KKKK....KKKK..'
    ] },
    glasses_square: { pal: pal({ F: '#4A3A32', K: '#2E2320' }), rows: [
      '.KKKKK....KKKKK.',
      '.KFFFK....KFFFK.',
      '.KFFFK....KFFFK.',
      '.KKKKK....KKKKK.'
    ] },
    glasses_sun: { pal: pal({ F: '#2F3B45', D: '#5E7482' }), rows: [
      '.KKKKK....KKKKK.',
      '.KDDDDK..KDDDDK.',
      '.KDFFDK..KDFFDK.',
      '.KKKKK....KKKKK.'
    ] }
  };

  var OUTFIT = {
    outfit_cardigan: {
      base: { A: '#86AE93', P: '#8C7D6D', O: '#7A4F38' },
      opal: pal({ C: '#FBF0DC', D: '#E7B54C', B: '#6B9479' }),
      overlay: [
        '........................',
        '........................',
        '.........CCCCCC.........',
        '.........BCCCCB.........',
        '.........BCCCCB.........',
        '..........CDCC..........',
        '.........BCCCCB.........',
        '.........BCCCCB.........',
        '..........CDCC..........',
        '.........BCCCCB.........',
        '.........BCCCCB.........',
        '......BBBBCCCCBBBB......'
      ]
    },
    outfit_vest: {
      base: { A: '#F4EAD7', P: '#7B6A59', O: '#5C4433' },
      opal: pal({ G: '#2F6B50', D: '#F4EAD7', H: '#224D39' }),
      overlay: [
        '........................',
        '........................',
        '......GGGGDDDDGGGG......',
        '......GGGGGDDGGGGG......',
        '......GGGGGGDGGGGG......',
        '......GGGGGGGGGGGG......',
        '......GGGGGGDGGGGG......',
        '......GGGGGGGGGGGG......',
        '......GGGGGGDGGGGG......',
        '......GGGGGGGGGGGG......',
        '......GGGGGGDGGGGG......',
        '......HHHHHHHHHHHH......'
      ]
    },
    outfit_apron: {
      base: { A: '#F6ECD9', P: '#8D8259', O: '#6B4B34' },
      opal: pal({ G: '#6A8FA8', H: '#557892', D: '#F2C14E', L: '#6B9E6F', C: '#FBF3E2' }),
      overlay: [
        '........................',
        '........................',
        '........GG....GG........',
        '........GG....GG........',
        '........GGGGGGGG........',
        '......KGGGGGGGGGGK......',
        '......KGGGGGGGGGGK......',
        '......KGGGGGGGGGGK......',
        '......KGGHHHHHHGGK......',
        '......KGGHDLLDHGGK......',
        '......KGGHHHHHHGGK......',
        '......CCCCCCCCCCCC......',
        '......GGGGGGGGGGGG......',
        '......GGGHHHHHHGGG......',
        '......GGGGGGGGGGGG......'
      ]
    },
    outfit_knit: {
      base: { A: '#E0A33F', P: '#4F5A5A', O: '#5A4032' },
      opal: pal({ C: '#FBF0DC', D: '#C4882D' }),
      overlay: [
        '........................',
        '.........CCCCCC.........',
        '.........CCCCCC.........',
        '........................',
        '......CDCDCDCDCDCD......',
        '......DCDCDCDCDCDC......',
        '........................',
        '........................',
        '......CDCDCDCDCDCD......',
        '......DCDCDCDCDCDC......',
        '........................',
        '......DDDDDDDDDDDD......'
      ]
    },
    outfit_polo: {
      base: { A: '#8EB8D9', P: '#C2AD8A', O: '#6F4E37' },
      opal: pal({ C: '#FBF6EC', D: '#6C98BC' }),
      overlay: [
        '........................',
        '.........CCCCCC.........',
        '........CC....CC........',
        '...........DD...........',
        '...........CD...........',
        '...........DD...........',
        '...........CD...........',
        '...........DD...........'
      ]
    },
    outfit_hiking: {
      base: { A: '#3E7F5F', P: '#4A4E55', O: '#4A3A2E' },
      opal: pal({ D: '#EDC15A', H: '#2F6349', L: '#D7E2DC' }),
      overlay: [
        '........................',
        '........................',
        '........................',
        '............L...........',
        '............L...........',
        '......DDDDDDLDDDDDD.....',
        '............L...........',
        '............L...........',
        '.......HH...L...HH......',
        '.......HH...L...HH......',
        '............L...........',
        '......HHHHHHHHHHHH......'
      ]
    }
  };

  var PROP = {
    prop_watering: { pal: pal({ A: '#4F9D8A', B: '#3B7F70', D: '#BFE3D8' }), rows: [
      '........................',
      '...............KKKKKK...',
      '..............KAAAAAAK..',
      '.........KKK..KAAAAAAK..',
      '........KDDDK.KAAAAAAK..',
      '.......KDDDDKAKAAAAAAK..',
      '......KKKKK...KAAAAAAK..',
      '.....KDDDDK...KAAAAAAK..',
      '......KKKK....KAAAAAAK..',
      '..............KBBBBBBK..',
      '...............KKKKKK...',
      '........................'
    ] },
    prop_flower: { pal: pal({ R: '#F0718A', Y: '#F7D34E', G: '#5E9A62', W2: '#FFFFFF', P2: '#E7D4B8' }), rows: [
      '........................',
      '.............KK.KK......',
      '............KRRKYYK.....',
      '...........KRWRKYYK.....',
      '...........KRRKYYYK.....',
      '............KWWWGK......',
      '............KGGKK.......',
      '.............KPPK.......',
      '.............KPPK.......',
      '..............KK........',
      '........................',
      '........................'
    ] },
    prop_book: { pal: pal({ A: '#2D6A4F', W: '#FBF3E2', D: '#E7B54C' }), rows: [
      '........................',
      '........................',
      '........................',
      '................KKKKKK..',
      '...............KAAAAAAK.',
      '...............KADDDDAK.',
      '...............KAAAAAAK.',
      '...............KAWWWAAK.',
      '...............KAAAAAAK.',
      '................KKKKKK..',
      '........................',
      '........................'
    ] },
    prop_basket: { pal: pal({ A: '#C9965B', B: '#A6763F', G: '#5E9A62', R: '#E4572E' }), rows: [
      '........................',
      '........................',
      '..............KKKKKK....',
      '.............K......K...',
      '..............KGG..K....',
      '.............KARGGAAK...',
      '.............KABABAABK..',
      '.............KABABAABK..',
      '..............KBBBBK....',
      '...............KKKK.....',
      '........................',
      '........................'
    ] },
    prop_teacup: { pal: pal({ A: '#FBF3E2', B: '#D9C9AE', D: '#C96F4A' }), rows: [
      '........................',
      '........................',
      '................W.......',
      '.................W......',
      '................W.W.....',
      '...............KKKKKK...',
      '...............KAAAAD...',
      '...............KAAAAD...',
      '...............KBBBBK...',
      '................KKKK....',
      '........................',
      '........................'
    ] }
  };

  function addErr(id, rows) {
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].length !== rows[0].length) ERRORS.push(id + ' row ' + i + ' len ' + rows[i].length + ' != ' + rows[0].length + ' :: ' + rows[i]);
    }
  }

  ART.avatar = function (key, av, opts) {
    av = av || {};
    var layers = [];
    var outfit = OUTFIT[av.outfit] || OUTFIT.outfit_cardigan;
    layers.push({ rows: BODY, x: 0, y: 16, pal: pal({ A: outfit.base.A, P: outfit.base.P, O: outfit.base.O }) });
    if (outfit.overlay) layers.push({ rows: outfit.overlay, x: 0, y: 16, pal: outfit.opal });
    layers.push({ rows: HEAD, x: 0, y: 0 });
    var hair = HAIR[av.hair] || HAIR.hair_bob;
    layers.push({ rows: hair.rows, x: 0, y: 0, pal: hair.pal });
    var face = FACE[av.face] || FACE.face_smile;
    layers.push({ rows: face, x: 5, y: 8 });
    if (av.glasses && GLASSES[av.glasses]) layers.push({ rows: GLASSES[av.glasses].rows, x: 4, y: 9, pal: GLASSES[av.glasses].pal });
    if (av.hat && HAT[av.hat]) layers.push({ rows: HAT[av.hat].rows, x: 0, y: 0, pal: HAT[av.hat].pal });
    if (av.prop && PROP[av.prop]) layers.push({ rows: PROP[av.prop].rows, x: 0, y: 20, pal: PROP[av.prop].pal });
    return pix(24, 34, layers, (opts && opts.cls) || 'av-svg');
  };

  ART.__validate = function () {
    ERRORS = [];
    var libs = [['HEAD', [HEAD]], ['BODY', [BODY]]];
    for (var k in FACE) libs.push(['FACE.' + k, [FACE[k]]]);
    for (k in HAIR) libs.push(['HAIR.' + k, [HAIR[k].rows]]);
    for (k in HAT) libs.push(['HAT.' + k, [HAT[k].rows]]);
    for (k in GLASSES) libs.push(['GLASSES.' + k, [GLASSES[k].rows]]);
    for (k in OUTFIT) libs.push(['OUTFIT.' + k, [OUTFIT[k].overlay || []]]);
    for (k in PROP) libs.push(['PROP.' + k, [PROP[k].rows]]);
    libs.forEach(function (it) { it[1].forEach(function (rows) { addErr(it[0], rows); }); });
    return ERRORS.slice();
  };
  ART.__palettes = { HEAD: HEAD, BODY: BODY, FACE: FACE, HAIR: HAIR, HAT: HAT, GLASSES: GLASSES, OUTFIT: OUTFIT, PROP: PROP };
})();
