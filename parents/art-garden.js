/* 정원 산책 — 정원 아이템 픽셀아트 (꽃·나무·소품·인테리어) */
(function () {
  var P = window.PARENTS = window.PARENTS || {};
  var ART = P.ART = P.ART || {};
  var BASE = { K: '#382117', W: '#FFFFFF', Y: '#FFE27A', G: '#8CC892', g: '#5E9A62' };
  function pal(extra) {
    var o = {}, k;
    for (k in BASE) o[k] = BASE[k];
    for (k in extra) o[k] = extra[k];
    return o;
  }
  var SPR = ART.SPR = ART.SPR || {};

  function S(id, w, h, extra, rows) {
    rows = rows.map(function (r) { return (r + '................................................').slice(0, w); });
    SPR[id] = { w: w, h: h, pal: pal(extra), rows: rows };
  }

  /* ── 꽃 (12×14 ~ 14×22) ───────────────────────────── */
  S('flower_daisy', 12, 14, { G: '#5E9A62', g: '#3F7A4A' }, [
    '.....KK.....',
    '....KWWK....',
    '..KK.WW.KK..',
    '.KWWKWWKWWK.',
    '.KWWWYYWWWK.',
    '..KWWYYWWK..',
    '.KWWWYYWWWK.',
    '.KWWKWWKWWK.',
    '..KK.KGG.KK.',
    '....KGGK....',
    '..KKKGGKK...',
    '.KGGGKGGK...',
    '..KK.KGGK...',
    '.....KK.....'
  ]);

  S('flower_tulip', 12, 14, { R: '#F0718A', r: '#D95875', G: '#5E9A62', g: '#3F7A4A' }, [
    '....KKKK....',
    '...KRRRRK...',
    '..KRWWRRRK..',
    '..KRRRRRRK..',
    '..KRrRRrRK..',
    '..KRRRRRRK..',
    '...KRRRRK...',
    '....KRRK....',
    '....KGGK....',
    '....KGGK....',
    '..KGKGGK....',
    '.KGGKGGK....',
    '..KKKGGK....',
    '.....KK.....'
  ]);

  S('flower_rose', 12, 16, { R: '#E04862', r: '#B03049', G: '#4E8C55', g: '#3A6E42' }, [
    '.....KK.....',
    '...KKRRKK...',
    '..KRRRRRRK..',
    '.KRRrRRrRRK.',
    '.KRrRRRRrRK.',
    '.KRRrRRrRRK.',
    '..KRRrrRRK..',
    '...KRRRRK...',
    '....KGGK....',
    '....KGGK....',
    '..KKKGGK....',
    '.KGGGKGGK...',
    '..KK.KGGK...',
    '....KGGK....',
    '....KGGK....',
    '.....KK.....'
  ]);

  S('flower_lavender', 12, 16, { L: '#9B7AD0', l: '#7C5DB5', G: '#5E9A62', g: '#3F7A4A' }, [
    '....KLLK....',
    '...KLlLLK...',
    '....KLLK....',
    '...KLlLK....',
    '....KLLK....',
    '...KLlLLK...',
    '....KLLK....',
    '...KLlLK....',
    '....KGGK....',
    '....KGGK....',
    '....KGGK....',
    '..KKKGGK....',
    '.KGGGKGGK...',
    '..KK.KGGK...',
    '....KGGK....',
    '.....KK.....'
  ]);

  S('flower_cosmos', 12, 16, { R: '#F28CB1', r: '#D9648F', Y: '#F7D34E', G: '#5E9A62', g: '#3F7A4A' }, [
    '....KKKK....',
    '...KRRRRK...',
    '..KRRrrRRK..',
    '..KRrYYrRK..',
    '..KRRrrRRK..',
    '...KRRRRK...',
    '....KGGK....',
    '....KGGK....',
    '....KGGK....',
    '..KKKGGK....',
    '.KGGKGGK....',
    '..KKKGGK....',
    '....KGGK....',
    '..KG.KGGK...',
    '....KGGK....',
    '.....KK.....'
  ]);

  S('flower_sunflower', 14, 22, { Y: '#F7CB3D', y: '#D9A62A', N: '#6B4B34', n: '#8E6238', G: '#4E8C55', g: '#3A6E42' }, [
    '.....KYYYYK...',
    '....KYyyyyYK..',
    '..KK.KYYYYK.KK',
    '.KYYKYYYYYYKYY',
    '.KYYYKNNNNKYYY',
    '..KYKNNNNNNKYK',
    '..KYKNnNNnNKYK',
    '..KYKNNNNNNKYK',
    '.KYYYKNNNNKYYY',
    '.KYYKYYYYYYKYK',
    '..KK.KYYYYK.KK',
    '....KYyyyyYK..',
    '.....KYYYYK...',
    '......KGGK....',
    '......KGGK....',
    '......KGGK....',
    '..KKK.KGGK....',
    '.KGGGKGGK.....',
    '..KKK.KGGK....',
    '......KGGK....',
    '......KGGK....',
    '.......KK.....'
  ]);

  /* ── 나무 (24×26) ─────────────────────────────────── */
  var PINE = [
    '...........KK...........',
    '..........KCCK..........',
    '.........KCCCCK.........',
    '........KCCCCCCK........',
    '.......KCCAAAACCK.......',
    '......KAAAAAAAAAAK......',
    '.....KAAAAAAAAAAAAK.....',
    '......KAAAAAAAAAAK......',
    '.....KAAAAAAAAAAAAK.....',
    '....KAAAAAAAAAAAAAAK....',
    '...KAAAAAAAAAAAAAAAAK...',
    '....KAAAAAAAAAAAAAAK....',
    '...KAAAAAAAAAAAAAAAAK...',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '.KAAAAAAAAAAAAAAAAAAAAK.',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '........KKTTTTKK........',
    '.........KTTTTK.........',
    '.........KTTTTK.........',
    '.........KtTTtK.........',
    '.........KTTTTK.........',
    '.........KTTTTK.........',
    '........KTTTTTTK........',
    '.......KTTTTTTTTK.......',
    '......KTTTTTTTTTTK......',
    '....GGKKTTTTTTTTKKGG....'
  ];
  S('tree_pine', 24, 26, { A: '#2F7A54', B: '#236043', C: '#4E9E72', T: '#7A5236', t: '#5E3D26' }, PINE);

  var ROUND_TREE = [
    '......KKKKKKKKKKKK......',
    '....KKCCCCCCCCCCCCKK....',
    '...KCCCCAAAAAAAACCCCK...',
    '..KCCCCCAAAAAAAACCCCCK..',
    '..KCCAAAAAAAAAAAAAACCK..',
    '.KAAAAAAAAAAAAAAAAAAAAK.',
    '.KAAAAAAAAAAAAAAAAAAAAK.',
    '.KAAAAAAAAAAAAAAAAAAAAK.',
    '.KAAAAAAAAAAAAAAAAAAAAK.',
    '.KAAAAAAAAAAAAAAAAAAAAK.',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KBBBBAAAAAAAAAABBBBK..',
    '...KBBBBBBBBBBBBBBBBK...',
    '....KKBBBBBBBBBBBBKK....',
    '......KKKKTTTTKKKK......',
    '.........KTTTTK.........',
    '.........KtTTtK.........',
    '.........KTTTTK.........',
    '.........KTTTTK.........',
    '.........KTTTTK.........',
    '.........KTTTTK.........',
    '........KTTTTTTK........',
    '.......KTTTTTTTTK.......',
    '......KTTTTTTTTTTK......',
    '....GGKKTTTTTTTTKKGG....'
  ];
  S('tree_maple', 24, 26, { A: '#E07B39', B: '#C4622A', C: '#F2A255', T: '#6E4A32', t: '#54371F' }, ROUND_TREE);
  S('tree_ginkgo', 24, 26, { A: '#EDC341', B: '#D3A62A', C: '#F7DC6F', T: '#7A5A3A', t: '#5E4327' }, ROUND_TREE);
  var APPLE_TREE = ROUND_TREE.map(function (row, i) {
    var a = [[5, 6], [5, 16], [6, 5], [7, 17], [8, 8], [9, 15], [10, 11]];
    var chars = row.split('');
    for (var k = 0; k < a.length; k++) {
      var rr = a[k][0], cc = a[k][1];
      if (i === rr && chars[cc] === 'A') { chars[cc] = 'R'; if (cc + 1 < 24 && chars[cc + 1] === 'A') chars[cc + 1] = 'R'; }
    }
    return chars.join('');
  });
  S('tree_apple', 24, 26, { A: '#4E9A5C', B: '#3B7C49', C: '#74B97E', R: '#E04848', r: '#B83232', T: '#7A5236', t: '#5E3D26' }, APPLE_TREE);

  /* ── 정원 소품 ────────────────────────────────────── */
  S('prop_pot', 14, 16, { P: '#C96F4A', p: '#A5553A', L: '#4E9A5C', l: '#3B7C49', R: '#F0718A', Y: '#F7D34E' }, [
    '......KK......',
    '.....KRRK.....',
    '.....KYYK.....',
    '......KK......',
    '....KLLLLK....',
    '...KLLLLLLK...',
    '..KLKLLKLKLK..',
    '...KLLLLLLK...',
    '....KLLLLK....',
    '..KKKKKKKKKK..',
    '..KPPPPPPPPK..',
    '..KPPPPPPPPK..',
    '..KppppppppK..',
    '...KPPPPPPK...',
    '...KPPPPPPK...',
    '....KKKKKK....'
  ]);

  S('prop_mailbox', 16, 22, { R: '#D9534F', r: '#B53A37', D: '#A8322E', Y: '#F2C14E', P: '#8A6A4A', K: '#382117' }, [
    '......KKKK......',
    '....KKRRRRKK....',
    '...KRRRRRRRRK...',
    '..KRRWWRRRRRRK..',
    '..KRRWWDRRRRRK..',
    '..KRRRRRRRRRRK..',
    '..KRRRRRRrrRRK..',
    '...KRRrrrrrrK...',
    '....KKPPPPKK....',
    '......KPPK......',
    '......KPPK......',
    '......KPPK......',
    '......KPPK......',
    '......KPPK......',
    '......KPPK......',
    '......KPPK......',
    '......KPPK......',
    '......KPPK......',
    '......KPPK......',
    '.....KKPPKK.....',
    '....KPPPPPPK....',
    '.....KKKKKK.....'
  ]);

  S('prop_lamp', 12, 24, { A: '#F2C14E', a: '#D99A2B', W: '#FFF6C9', P: '#3F4A44', K: '#382117' }, [
    '.....KK.....',
    '....KAAK....',
    '...KAAAAK...',
    '...KAWWAaK..'.slice(0, 11).padEnd(12, '.'),
    '..KAAWWWaaK.',
    '..KAAWWWaaK.',
    '..KAAWWWaaK.',
    '...KAAaaaK..',
    '....KAAK....',
    '.....KK.....',
    '.....KP.....',
    '.....KP.....',
    '.....KP.....',
    '.....KP.....',
    '.....KP.....',
    '.....KP.....',
    '.....KP.....',
    '.....KP.....',
    '.....KP.....',
    '.....KP.....',
    '.....KP.....',
    '....KPPK....',
    '...KPPPPK...',
    '....KKKK....'
  ]);

  S('prop_bench', 24, 14, { A: '#B9814F', a: '#98653A', P: '#8A6A4A', K: '#382117' }, [
    '..KKKKKKKKKKKKKKKKKKKK..',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KaaaaaaaaaaaaaaaaaaK..',
    '..KKKKKKKKKKKKKKKKKKKK..',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KAaAAaAAaAAaAAaAAAAK..',
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KKKKKKKKKKKKKKKKKKKK..',
    '..KPPPPPPPPPPPPPPPPPPK..',
    '..KPPPPPPPPPPPPPPPPPPK..',
    '..KPK..............KPK..',
    '..KPK..............KPK..',
    '..KPK..............KPK..',
    '..KKK..............KKK..'
  ]);

  S('prop_fountain', 24, 20, { S: '#C9CFD2', s: '#A2AAAF', W: '#BFE6F5', w: '#8FD0EA', K: '#382117' }, [
    '...........WW...........',
    '..........KWWK..........',
    '.....KK...KWWK...KK.....',
    '....KWWK..KwwK..KWWK....',
    '.....KWWK.KWWK.KWWK.....',
    '....KWWK..KWWK..KWWK....',
    '...KWWK...KwwK...KWWK...',
    '....KWWKKKKWWKKKKWWK....',
    '..KKKSSSSSSSSSSSSSSKKK..',
    '.KSSSSSSWWWWWWWWSSSSSSK.',
    '..KSSSSSSSSSSSSSSSSSSK..',
    '...KSSSSSSSSSSSSSSSSK...',
    '....KKSSSSSSSSSSSSKK....',
    '......KKssssssssKK......',
    '........KSSSSSSK........',
    '.........KSSSSK.........',
    '........KSSSSSSK........',
    '.......KSSSSSSSSK.......',
    '......KssssssssssK......',
    '.....KKKKKKKKKKKKKK.....'
  ]);

  /* ── 인테리어 ─────────────────────────────────────── */
  S('int_fence', 28, 14, { A: '#F7F3EA', a: '#D8D0BF', K: '#382117' }, [
    '...KK....KK....KK....KK....K',
    '..KAAK..KAAK..KAAK..KAAK..KA',
    '..KAAK..KAAK..KAAK..KAAK..KA',
    'KKKAAKKKKAAKKKKAAKKKKAAKKKAA',
    'KAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    'Kaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    'KKKAAKKKKAAKKKKAAKKKKAAKKKAA',
    '..KAAK..KAAK..KAAK..KAAK..KA',
    '..KAAK..KAAK..KAAK..KAAK..KA',
    '..KAAK..KAAK..KAAK..KAAK..KA',
    '..KAAK..KAAK..KAAK..KAAK..KA',
    '..KaaK..KaaK..KaaK..KaaK..Ka',
    '..KKKK..KKKK..KKKK..KKKK..KK',
    '............................'
  ]);

  S('int_path', 84, 20, { S: '#E8DFCB', W: '#F7F1E3', s: '#C9BCA2', K: '#6B5B45' }, [
    '....................................................................................',
    '....................................................................................',
    '....................................................................................',
    '....................................................................................',
    '....................................................................................',
    '........KK..............KK..............KK..............KK..............KK..........',
    '......KKSSKK..........KKSSKK..........KKSSKK..........KKSSKK..........KKSSKK........',
    '.....KSSSSSSK........KSSSSSSK........KSSSSSSK........KSSSSSSK........KSSSSSSK.......',
    '...KKSSSSSSSSKK....KKSSSSSSSSKK....KKSSSSSSSSKK....KKSSSSSSSSKK....KKSSSSSSSSKK.....',
    '..KSSSSWWSSSSSSK..KSSSSWWSSSSSSK..KSSSSWWSSSSSSK..KSSSSWWSSSSSSK..KSSSSWWSSSSSSK....',
    '..KSSSWWWSSSSSSK..KSSSWWWSSSSSSK..KSSSWWWSSSSSSK..KSSSWWWSSSSSSK..KSSSWWWSSSSSSK....',
    '...KKssssssssKK....KKssssssssKK....KKssssssssKK....KKssssssssKK....KKssssssssKK.....',
    '.....KssssssK........KssssssK........KssssssK........KssssssK........KssssssK.......',
    '......KKssKK..........KKssKK..........KKssKK..........KKssKK..........KKssKK........',
    '........KK..............KK..............KK..............KK..............KK..........',
    '....................................................................................',
    '....................................................................................',
    '....................................................................................',
    '....................................................................................',
    '....................................................................................'
  ]);

  S('int_arch', 24, 26, { A: '#F7F3EA', a: '#D8D0BF', R: '#F0718A', Y: '#F7D34E', L: '#4E9A5C', l: '#3B7C49', K: '#382117' }, [
    '.......KKKKKKKKKK.......',
    '.....KKRRLLRRLLRRKK.....',
    '....KRRLLRRYYRRLLRRK....',
    '...KRLRRLLRRLLRRLLRRK...',
    '...KLLRRLLRRLLRRLLRRK...',
    '..KRRLLK........KLLRRK..',
    '..KLRLK..........KLRRK..',
    '..KRLK............KLLK..',
    '..KRLK............KLRK..',
    '..KLLK............KLLK..',
    '..KRLK............KRLK..',
    '..KLLK............KLLK..',
    '..KRLK............KRLK..',
    '..KLLK............KLLK..',
    '..KRLK............KRLK..',
    '..KAaK............KAaK..',
    '..KAAK............KAAK..',
    '..KAAK............KAAK..',
    '..KAAK............KAAK..',
    '..KAAK............KAAK..',
    '..KaaK............KaaK..',
    '..KAAK............KAAK..',
    '..KaaK............KaaK..',
    '..KKKK............KKKK..',
    '..KaaK............KaaK..',
    'KKKKKKKKKKKKKKKKKKKKKKKK'
  ]);

  S('int_greenhouse', 24, 26, { F: '#F5F0E4', f: '#CFC6B4', G: '#BFE6EE', g: '#9CD3DE', L: '#4E9A5C', R: '#F0718A', Y: '#F7D34E', K: '#382117' }, [
    '...........KK...........',
    '..........KFFK..........',
    '.........KFFFFK.........',
    '........KFFFFFFK........',
    '.......KFFGGGGFFK.......',
    '......KFFGGGGGGFFK......',
    '.....KFFGGGGGGGGFFK.....',
    '....KFFGGGGGGGGGGFFK....',
    '...KFFFFFFFFFFFFFFFFK...',
    '..KFFGGGGGGFFGGGGGGFFK..',
    '..KFFGGGGGGFFGGGGGGFFK..',
    '..KFFGLGGGGFFGGGGLGFFK..',
    '..KFFLLGGGGFFGGGGLLFFK..',
    '..KFFGGLGGGFFGGGLGGFFK..',
    '..KFFGRGGGGFFGGGGYGFFK..',
    '..KFFGGLGGGFFGGGLGGFFK..',
    '..KFFGGGGGGFFGGGGGGFFK..',
    '..KFFGGGGGGFFGGGGGGFFK..',
    '..KFFGGGGGGFFGGGGGGFFK..',
    '..KFFGGGGGGFFGGGGGGFFK..',
    '..KFFGGGGGGFFGGGGGGFFK..',
    '..KFFFFFFFFFFFFFFFFFFK..',
    '..KffffffffffffffffffK..',
    '..KKKKKKKKKKKKKKKKKKKK..',
    '...GGGGGGGGGGGGGGGGGG...',
    '....GGGGGGGGGGGGGGGG....'
  ]);

  S('int_gazebo', 24, 26, { A: '#C98652', a: '#A66A3D', B: '#8E5630', C: '#F2D7AE', P: '#F7F3EA', K: '#382117' }, [
    '...........KK...........',
    '..........KAAK..........',
    '.........KAAAAK.........',
    '........KAAAAAAK........',
    '.......KAAAAAAAAK.......',
    '......KAAAAAAAAAAK......',
    '.....KAAAAAAAAAAAAK.....',
    '....KAAAAAAAAAAAAAAK....',
    '...KAAAAAAAAAAAAAAAAK...',
    '..KKKKKKKKKKKKKKKKKKKK..',
    '..KaaaaaaaaaaaaaaaaaaK..',
    '..KKKKKKKKKKKKKKKKKKKK..',
    '..KPK..............KPK..',
    '..KPK..............KPK..',
    '..KPK..KKKKKKKKKK..KPK..',
    '..KPK..KCCCCCCCCK..KPK..',
    '..KPK..KaCCCCCCaK..KPK..',
    '..KPK..KKKKKKKKKK..KPK..',
    '..KPK....KCCK..KPK.KPK..',
    '..KPK....KCCK..KPK.KPK..',
    '..KPK....KCCK..KPK.KPK..',
    '..KAAK..KCCCCK.KAAAKPK..',
    '..KKKKKKKKKKKKKKKKKKKK..'.slice(0, 24),
    '..KAAAAAAAAAAAAAAAAAAK..',
    '..KaaaaaaaaaaaaaaaaaaK..',
    '..KKKKKKKKKKKKKKKKKKKK..'
  ].map(function (r) { return (r + '........................').slice(0, 24); }).map(function (r, i) {
    if (i === 22) return '..KKKKKKKKKKKKKKKKKKKK..';
    return r;
  }));

  ART.item = function (id) {
    var s = SPR[id];
    if (!s) return '';
    var layers = [{ rows: s.rows, x: 0, y: 0, pal: s.pal }];
    return ART.pix(s.w, s.h, layers, 'item-svg item-' + id);
  };
})();
