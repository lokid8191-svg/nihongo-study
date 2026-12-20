/* 정원 산책 — 고정밀 SVG 벡터 치비 아바타 렌더러 v5 (120×160 · 2.2등신)
   · 부드러운 곡선·둥근 턱선·맑고 반짝이는 눈·은은한 살구핑크 홍조·자연스러운 미소 곡선
   · 놀란 빨간 점 입(ㅇ) 없음
   · 엄마 전용 헤어 5종·의상 6종 / 아빠 전용 헤어 5종·의상 6종
   · 표정 4·모자 5·안경 4·소품 6 (공용) */
(function () {
  var P = window.PARENTS = window.PARENTS || {};
  var ART = P.ART = {};
  var ERRORS = [];

  var OUT = '#4A3326';
  var SKIN = '#FDE5CB', SKIN_S = '#F1C7A4';
  var MOUTH = '#B25F58';
  var BROW = '#8A614C';

  var uidN = 0;
  function uid(p) { uidN++; return p + uidN; }

  /* 픽셀 격자 → SVG (정원 아이템·펫 스프라이트용, 같은 색이 이어진 가로 구간을 rect 하나로 합침) */
  function pix(w, h, layers, cls) {
    var out = [];
    for (var li = 0; li < layers.length; li++) {
      var L = layers[li]; if (!L) continue;
      var rows = L.rows, ox = L.x || 0, oy = L.y || 0, pl = L.pal || {};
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

  /* ── 공용 부품 ───────────────────────────── */
  function defs() {
    var sk = uid('sk'), hg = uid('hg'), eg = uid('eg'), bl = uid('bl'), tg = uid('tg');
    return '<defs>' +
      '<linearGradient id="' + sk + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEFDC"/><stop offset="1" stop-color="#F9D7B6"/></linearGradient>' +
      '<linearGradient id="' + hg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="HIHI"/><stop offset="1" stop-color="BASEBASE"/></linearGradient>' +
      '<radialGradient id="' + eg + '" cx="0.5" cy="0.32" r="0.8"><stop offset="0" stop-color="#7A523B"/><stop offset="0.55" stop-color="#3F2A22"/><stop offset="1" stop-color="#2B1B16"/></radialGradient>' +
      '<radialGradient id="' + bl + '"><stop offset="0" stop-color="#F59E94" stop-opacity="0.62"/><stop offset="1" stop-color="#F59E94" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + tg + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="TOPTOP"/><stop offset="1" stop-color="BOTBOT"/></linearGradient>' +
      '</defs>';
  }
  function skinDefs(d) { return { sk: d.match(/id="(sk\d+)"/)[1], eg: d.match(/id="(eg\d+)"/)[1], bl: d.match(/id="(bl\d+)"/)[1], hg: d.match(/id="(hg\d+)"/)[1], tg: d.match(/id="(tg\d+)"/)[1] }; }

  function hairDefs(d, hi, base) {
    return d.replace('HIHI', hi).replace('BASEBASE', base);
  }
  function topDefs(d, top, bot) {
    return d.replace('TOPTOP', top).replace('BOTBOT', bot);
  }

  function shadow() { return '<ellipse cx="60" cy="154" rx="32" ry="6.8" fill="rgba(92,58,36,0.17)"/>'; }

  function headBase(S) {
    return '<ellipse cx="16.5" cy="61" rx="6.6" ry="8.2" fill="' + SKIN + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<ellipse cx="103.5" cy="61" rx="6.6" ry="8.2" fill="' + SKIN + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<path d="M60,15 C91,15 105,35 105,55 C105,77 88,94 60,94 C32,94 15,77 15,55 C15,35 29,15 60,15 Z" fill="url(#' + S.sk + ')" stroke="' + OUT + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M18.5,66 C19.5,70 21,73 23.5,76" fill="none" stroke="#E8B592" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M101.5,66 C100.5,70 99,73 96.5,76" fill="none" stroke="#E8B592" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>';
  }
  function neck() { return '<rect x="52.5" y="83" width="15" height="15" rx="6.5" fill="' + SKIN_S + '" stroke="' + OUT + '" stroke-width="2" stroke-linejoin="round"/>'; }

  /* ── 표정 ───────────────────────────────── */
  function eyeL(S, cx, cy, flip) {
    var dx = flip ? -1 : 1;
    return '<g>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="7.3" ry="9.3" fill="url(#' + S.eg + ')" stroke="#2A1A15" stroke-width="1.5"/>' +
      '<circle cx="' + (cx - 2.4 * dx) + '" cy="' + (cy - 3.4) + '" r="2.9" fill="#FFFFFF"/>' +
      '<circle cx="' + (cx + 2.3 * dx) + '" cy="' + (cy + 3.6) + '" r="1.5" fill="#FFFFFF" opacity=".88"/>' +
      '<path d="M' + (cx - 7.2) + ',' + (cy - 4.5) + ' Q' + cx + ',' + (cy - 11.2) + ' ' + (cx + 7.2) + ',' + (cy - 4.5) + '" fill="none" stroke="#2A1A15" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g>';
  }
  function brow(cx, cy, flip, col) {
    var d = flip ? -1 : 1;
    return '<path d="M' + (cx - 6.4 * d) + ',' + (cy + 0.8) + ' Q' + cx + ',' + (cy - 2.2) + ' ' + (cx + 6.4 * d) + ',' + (cy + 0.8) + '" fill="none" stroke="' + (col || BROW) + '" stroke-width="1.9" stroke-linecap="round" opacity=".8"/>';
  }
  function blush(S) {
    return '<ellipse cx="30.5" cy="73.5" rx="10" ry="6.6" fill="url(#' + S.bl + ')"/>' +
      '<ellipse cx="89.5" cy="73.5" rx="10" ry="6.6" fill="url(#' + S.bl + ')"/>';
  }
  function nose() { return '<path d="M58.9,70.4 Q60.6,72.2 62.3,70.6" fill="none" stroke="#DFA684" stroke-width="1.5" stroke-linecap="round" opacity=".9"/>'; }
  function smileMouth() { return '<path d="M55.4,77.8 Q60,82.2 64.6,77.8" fill="none" stroke="' + MOUTH + '" stroke-width="2" stroke-linecap="round"/>'; }

  var FACE = {
    face_smile: function (S) {
      return eyeL(S, 42.5, 61.5, false) + eyeL(S, 77.5, 61.5, true) +
        brow(42.5, 48, false) + brow(77.5, 48, true) +
        blush(S) + nose() + smileMouth();
    },
    face_happy: function (S) {
      var arcL = '<path d="M35.4,62.6 Q42.5,53.6 49.6,62.6" fill="none" stroke="#2A1A15" stroke-width="2.7" stroke-linecap="round"/>';
      var arcR = '<path d="M70.4,62.6 Q77.5,53.6 84.6,62.6" fill="none" stroke="#2A1A15" stroke-width="2.7" stroke-linecap="round"/>';
      var mouth = '<path d="M52.4,75.4 Q60,85.6 67.6,75.4 Q60,78.4 52.4,75.4 Z" fill="#C96A5E" stroke="#9E4E47" stroke-width="1.7" stroke-linejoin="round"/>' +
        '<path d="M56.6,79.6 Q60,81.8 63.4,79.6" fill="none" stroke="#F7C2B6" stroke-width="1.5" stroke-linecap="round" opacity=".9"/>';
      return arcL + arcR + brow(42.5, 47, false) + brow(77.5, 47, true) + blush(S) + nose() + mouth;
    },
    face_wink: function (S) {
      var wink = '<path d="M70.8,61.6 Q77.5,55.4 84.2,61.6" fill="none" stroke="#2A1A15" stroke-width="2.7" stroke-linecap="round"/>' +
        '<path d="M85.6,54.5 l1.6,3 3.2,-0.6 -2.2,2.5 0.9,3.1 -3.1,-1.5 -2.9,1.7 0.7,-3.2 -2.4,-2.3 3.2,0.3 Z" fill="#F3C15E" opacity=".95"/>';
      return eyeL(S, 42.5, 61.5, false) + wink + brow(42.5, 48, false) + brow(77.5, 46.5, true) +
        blush(S) + nose() + '<path d="M54.6,77.2 Q60,83.6 65.8,76.6" fill="none" stroke="' + MOUTH + '" stroke-width="2.1" stroke-linecap="round"/>';
    },
    face_heart: function (S) {
      function heart(cx, cy, k) {
        return '<g transform="translate(' + cx + ',' + cy + ') scale(' + k + ')">' +
          '<path d="M0,7 C-9.5,1 -11,-6.5 -5.6,-8.4 C-2.4,-9.5 0,-6.8 0,-4.4 C0,-6.8 2.4,-9.5 5.6,-8.4 C11,-6.5 9.5,1 0,7 Z" fill="#E86A7C" stroke="#9E3C50" stroke-width="1.4"/>' +
          '<ellipse cx="-3.4" cy="-4.4" rx="2.1" ry="1.5" fill="#FFFFFF" opacity=".8" transform="rotate(-25 -3.4 -4.4)"/></g>';
      }
      return heart(42.5, 61.5, 1.05) + heart(77.5, 61.5, 1.05) + brow(42.5, 48, false) + brow(77.5, 48, true) +
        blush(S) + nose() + '<path d="M54.8,77.2 Q60,83.2 65.4,77.2" fill="none" stroke="' + MOUTH + '" stroke-width="2.1" stroke-linecap="round"/>';
    }
  };

  /* ── 손·팔·다리 ──────────────────────────── */
  function armSleeve(col, pts) {
    pts = pts || { l: 'M46,103 C38,106 33,115 32,125', r: 'M74,103 C82,106 87,115 88,125' };
    function one(p) {
      return '<path d="' + p + '" fill="none" stroke="' + OUT + '" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + p + '" fill="none" stroke="' + col + '" stroke-width="10.8" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return one(pts.l) + one(pts.r);
  }
  function hands() {
    return '<circle cx="31.5" cy="127.4" r="5.4" fill="' + SKIN + '" stroke="' + OUT + '" stroke-width="2.1"/>' +
      '<circle cx="88.5" cy="127.4" r="5.4" fill="' + SKIN + '" stroke="' + OUT + '" stroke-width="2.1"/>';
  }
  function legs(opt) {
    opt = opt || {};
    var legCol = opt.leg || SKIN, shoe = opt.shoe || '#7A5138', sock = opt.sock || '';
    var out = '';
    out += '<rect x="47.6" y="122" width="10.8" height="28.5" rx="5.4" fill="' + legCol + '" stroke="' + OUT + '" stroke-width="2.2"/>';
    out += '<rect x="61.6" y="122" width="10.8" height="28.5" rx="5.4" fill="' + legCol + '" stroke="' + OUT + '" stroke-width="2.2"/>';
    if (sock) {
      out += '<rect x="48.2" y="141.5" width="9.6" height="6" rx="2.6" fill="' + sock + '" stroke="' + OUT + '" stroke-width="1.6"/>';
      out += '<rect x="62.2" y="141.5" width="9.6" height="6" rx="2.6" fill="' + sock + '" stroke="' + OUT + '" stroke-width="1.6"/>';
    }
    out += '<ellipse cx="52.4" cy="151" rx="8.4" ry="5.1" fill="' + shoe + '" stroke="' + OUT + '" stroke-width="2.2"/>';
    out += '<ellipse cx="67.6" cy="151" rx="8.4" ry="5.1" fill="' + shoe + '" stroke="' + OUT + '" stroke-width="2.2"/>';
    out += '<path d="M47.4,149.4 Q52.4,146.6 57.4,149.4" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.6" stroke-linecap="round"/>';
    out += '<path d="M62.6,149.4 Q67.6,146.6 72.6,149.4" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.6" stroke-linecap="round"/>';
    return out;
  }
  function bodyBase(col) {
    return '<path d="M44.5,99 C51,95 69,95 75.5,99 C80.5,108 81.5,118 80.5,130 L39.5,130 C38.5,118 39.5,108 44.5,99 Z" fill="' + col + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
  }
  function skirtPath(col, top, bot, wTop, wBot, yTop, yBot) {
    return '<path d="M' + (60 - wTop) + ',' + yTop + ' L' + (60 + wTop) + ',' + yTop + ' C' + (60 + wBot - 2) + ',' + (yTop + (yBot - yTop) * 0.55) + ' ' + (60 + wBot) + ',' + (yBot - 4) + ' ' + (60 + wBot) + ',' + yBot + ' Q60,' + (yBot + 4) + ' ' + (60 - wBot) + ',' + yBot + ' C' + (60 - wBot) + ',' + (yBot - 4) + ' ' + (60 - wBot + 2) + ',' + (yTop + (yBot - yTop) * 0.55) + ' ' + (60 - wTop) + ',' + yTop + ' Z" fill="' + col + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
  }
  function collar(col, kind) {
    if (kind === 'round') {
      return '<path d="M49,98 C53,104 67,104 71,98 L66,96 C64,99.6 56,99.6 54,96 Z" fill="' + col + '" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>';
    }
    return '<path d="M50,97 L60,106 L70,97 L66,95 L60,99.5 L54,95 Z" fill="' + col + '" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>';
  }

  /* ── 엄마 의상 6종 ───────────────────────── */
  var OUTFIT = { mom: {}, dad: {} };

  OUTFIT.mom.outfit_m_cardigan = function () {
    var body = '';
    body += legs({ leg: SKIN, shoe: '#7C533A', sock: '#FFF9EF' });
    body += '<path d="M41,124 L79,124 L87,141 Q60,147 33,141 Z" fill="#F5ECDC" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += '<path d="M48,126 L46,141 M60,126 L60,144 M72,126 L74,141" stroke="#DCCCB1" stroke-width="1.6" fill="none"/>';
    body += armSleeve('#9DC2A3');
    body += bodyBase('#9DC2A3');
    body += '<path d="M52,97 L60,113 L68,97" fill="none" stroke="' + OUT + '" stroke-width="1.8"/>';
    body += collar('#FFF7EA', 'round');
    body += '<circle cx="60" cy="116" r="2.2" fill="#FFF4E0" stroke="' + OUT + '" stroke-width="1.4"/><circle cx="60" cy="123.5" r="2.2" fill="#FFF4E0" stroke="' + OUT + '" stroke-width="1.4"/>';
    function flower(x, y, r, c) {
      var p = '';
      for (var i = 0; i < 5; i++) { var a = i * Math.PI * 2 / 5; p += '<circle cx="' + (x + Math.cos(a) * r).toFixed(1) + '" cy="' + (y + Math.sin(a) * r).toFixed(1) + '" r="' + (r * 0.72).toFixed(1) + '" fill="' + c + '"/>'; }
      p += '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.5).toFixed(1) + '" fill="#F6D26B"/>';
      return p;
    }
    body += flower(46, 108, 2.6, '#F7C3CD') + flower(74, 110, 2.3, '#FFF8EF') + flower(72, 119, 2.1, '#F7C3CD') + flower(47, 119, 2.1, '#FBE08E');
    body += hands();
    return body;
  };

  OUTFIT.mom.outfit_m_dress = function () {
    var body = '';
    body += legs({ leg: SKIN, shoe: '#7A4F38', sock: '#FFF9EF' });
    body += armSleeve('#C3B1E2', { l: 'M45.5,102 C38,105 34,113 33,122', r: 'M74.5,102 C82,105 86,113 87,122' });
    body += '<path d="M44.5,99 C51,95 69,95 75.5,99 C79,108 79,116 78,121 L42,121 C41,116 41,108 44.5,99 Z" fill="#B9A5DC" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += '<path d="M42,120 L78,120 C84,128 89,136 91,143 Q60,151 29,143 C31,136 36,128 42,120 Z" fill="#B9A5DC" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += '<path d="M42,120 C50,125 70,125 78,120" fill="none" stroke="#8E79BE" stroke-width="4.5" stroke-linecap="round"/>';
    body += '<path d="M60,121 C63,123 65,126 66,129 M60,121 C57,123 55,126 54,129" stroke="#8E79BE" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    body += '<circle cx="60" cy="122.5" r="3.4" fill="#F5C1CD" stroke="' + OUT + '" stroke-width="1.6"/>';
    body += '<path d="M50,130 L48,144 M60,132 L60,147 M70,130 L72,144" stroke="#A38FCB" stroke-width="1.5" fill="none" opacity=".8"/>';
    body += collar('#FFF9F0', 'round');
    body += '<circle cx="57.5" cy="107" r="1.8" fill="#FFF8EF"/><circle cx="66" cy="112" r="1.6" fill="#FFF8EF"/><circle cx="54.5" cy="116" r="1.6" fill="#FFF8EF"/><circle cx="66.5" cy="101" r="1.4" fill="#FFF8EF"/>';
    body += hands();
    return body;
  };

  OUTFIT.mom.outfit_m_apron = function () {
    var body = '';
    body += legs({ leg: '#EFE3CF', shoe: '#6E4C36', sock: '#FFF9EF' });
    body += armSleeve('#EFE4D0');
    body += bodyBase('#EFE4D0');
    body += '<path d="M40,124 L80,124 L84,139 Q60,144 36,139 Z" fill="#E4D6BC" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>';
    body += '<path d="M49,102 L49,96 M71,102 L71,96" stroke="#8C9C74" stroke-width="4" stroke-linecap="round"/>';
    body += '<path d="M47,104 L73,104 L76,128 L76,137 Q60,141 44,137 L44,128 Z" fill="#8E9E76" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += '<path d="M44,127 Q60,131 76,127" fill="none" stroke="#6F7F5A" stroke-width="2.4"/>';
    body += '<rect x="53" y="112" width="14" height="10" rx="2.5" fill="#A7B68D" stroke="#6F7F5A" stroke-width="1.6"/>';
    body += '<path d="M56,114 C56,120 64,120 64,114" fill="none" stroke="#6F7F5A" stroke-width="1.5"/>';
    body += collar('#FFF9F0', 'round');
    body += '<path d="M52,96 C45,98 42,104 43,112" fill="none" stroke="#8E9E76" stroke-width="3" stroke-linecap="round" opacity="0"/>';
    body += '<circle cx="60" cy="108" r="1.9" fill="#F5ECD8" stroke="#6F7F5A" stroke-width="1.2"/>';
    body += hands();
    return body;
  };

  OUTFIT.mom.outfit_m_knit = function () {
    var body = '';
    body += legs({ leg: '#CBB79C', shoe: '#73513A' });
    body += '<path d="M41,122 L79,122 L83,131 Q60,135 37,131 Z" fill="#CBB79C" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += armSleeve('#F4EAD9');
    body += bodyBase('#F4EAD9');
    /* 케이블 무늬 */
    body += '<path d="M52,103 C56,107 48,111 52,115 C56,119 48,123 52,127" fill="none" stroke="#DAC8AD" stroke-width="2.2" stroke-linecap="round"/>';
    body += '<path d="M68,103 C64,107 72,111 68,115 C64,119 72,123 68,127" fill="none" stroke="#DAC8AD" stroke-width="2.2" stroke-linecap="round"/>';
    body += '<path d="M60,103 L60,128" stroke="#DAC8AD" stroke-width="2" stroke-linecap="round"/>';
    body += '<path d="M40,125 L80,125" stroke="#DAC8AD" stroke-width="1.8" opacity=".9"/>';
    body += collar('#FFF9EE', 'round');
    body += '<path d="M29,120 L36,120 M84,120 L91,120" stroke="#DAC8AD" stroke-width="2" stroke-linecap="round"/>';
    body += hands();
    return body;
  };

  OUTFIT.mom.outfit_m_trench = function () {
    var body = '';
    body += legs({ leg: SKIN, shoe: '#6A4A36', sock: '#FFF9EF' });
    body += '<path d="M42,122 L78,122 L82,138 Q60,142 38,138 Z" fill="#F2E7D6" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += armSleeve('#D8B88C');
    body += '<path d="M43,99 C50,95 70,95 77,99 C82,110 83,122 83,133 L37,133 C37,122 38,110 43,99 Z" fill="#D8B88C" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += '<path d="M60,100 L60,133" stroke="#B8956A" stroke-width="1.8"/>';
    body += '<path d="M49,97 L60,108 L52,111 Z" fill="#E8CBA1" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>';
    body += '<path d="M71,97 L60,108 L68,111 Z" fill="#E8CBA1" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>';
    body += '<path d="M60,113 L60,131" stroke="#F6E7CC" stroke-width="1.6" opacity=".0"/>';
    body += '<circle cx="66" cy="115" r="1.9" fill="#6B4E36"/><circle cx="66" cy="122" r="1.9" fill="#6B4E36"/><circle cx="54.5" cy="115" r="1.9" fill="#6B4E36"/><circle cx="54.5" cy="122" r="1.9" fill="#6B4E36"/>';
    body += '<path d="M38,119 L82,119" stroke="#A98457" stroke-width="3.6"/>';
    body += '<rect x="56" y="116.5" width="8" height="6" rx="1.8" fill="#C29D6E" stroke="' + OUT + '" stroke-width="1.5"/>';
    body += collar('#FFF9EE', 'round');
    body += hands();
    return body;
  };

  OUTFIT.mom.outfit_m_home = function () {
    var body = '';
    body += legs({ leg: '#F3EADB', shoe: '#C98F93' });
    body += '<path d="M45,99 C51,95 69,95 75,99 C81,110 83,124 82,140 L38,140 C37,124 39,110 45,99 Z" fill="#F0B9BC" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += armSleeve('#F0B9BC');
    body += '<path d="M46,120 L74,120 L74,141 L46,141 Z" fill="#F6DED2" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round" opacity="0"/>';
    body += '<path d="M53,97 L53,104 M67,97 L67,104" stroke="#FFF5EC" stroke-width="2.6" stroke-linecap="round"/>';
    body += '<circle cx="53" cy="106" r="2" fill="#FFF5EC"/><circle cx="67" cy="106" r="2" fill="#FFF5EC"/>';
    body += '<path d="M50,98 C53,104 67,104 70,98" fill="none" stroke="#FFF5EC" stroke-width="3.2" stroke-linecap="round"/>';
    body += '<path d="M44,128 Q60,133 76,128" fill="none" stroke="#DA9EA2" stroke-width="2.2"/>';
    body += '<path d="M60,123 l2.6,3.4 -2.6,3.4 -2.6,-3.4 Z" fill="#FFF5EC" opacity=".0"/>';
    body += '<path d="M44,133 C44,136 46,139 49,139 L49,141 L71,141 L71,139 C74,139 76,136 76,133" fill="none" stroke="' + OUT + '" stroke-width="0"/>';
    body += hands();
    return body;
  };

  /* ── 아빠 의상 6종 ───────────────────────── */
  OUTFIT.dad.outfit_d_vest = function () {
    var body = '';
    body += legs({ leg: '#B79B74', shoe: '#5E4535' });
    body += armSleeve('#F6F4EF');
    body += '<path d="M44.5,99 C51,95 69,95 75.5,99 C80,108 81,118 80,130 L40,130 C39,118 40,108 44.5,99 Z" fill="#F6F4EF" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += '<path d="M45,99 C50,96 56,96 58,99 L58,128 L41,130 C40,118 41,108 45,99 Z" fill="#3F5476" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>';
    body += '<path d="M75,99 C70,96 64,96 62,99 L62,128 L79,130 C80,118 79,108 75,99 Z" fill="#3F5476" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>';
    body += '<path d="M58,99 L60,106 L62,99" fill="none" stroke="' + OUT + '" stroke-width="1.8"/>';
    body += '<path d="M41,126 L79,126" stroke="#2E405C" stroke-width="2.2"/>';
    body += '<path d="M43,109 L43,122 M77,109 L77,122" stroke="#2E405C" stroke-width="1.4" opacity=".7"/>';
    body += collar('#FFFFFF', 'point');
    body += '<path d="M60,106 L60,125" stroke="#D9DDD2" stroke-width="1.6" opacity="0"/>';
    body += '<circle cx="60" cy="111" r="1.7" fill="#FFF8E8"/><circle cx="60" cy="117" r="1.7" fill="#FFF8E8"/><circle cx="60" cy="123" r="1.7" fill="#FFF8E8"/>';
    body += hands();
    return body;
  };

  OUTFIT.dad.outfit_d_flannel = function () {
    var body = '';
    body += legs({ leg: '#5D5348', shoe: '#4A372B' });
    body += armSleeve('#B6534A');
    body += '<path d="M44.5,99 C51,95 69,95 75.5,99 C80.5,108 81.5,118 80.5,130 L39.5,130 C38.5,118 39.5,108 44.5,99 Z" fill="#B6534A" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    /* 체크 무늬 */
    body += '<path d="M46,104 L46,129 M55,99 L55,130 M65,99 L65,130 M74,104 L74,129" stroke="#F0D8C4" stroke-width="1.8" opacity=".75"/>';
    body += '<path d="M40,108 L80,108 M39,117 L81,117 M39,125 L81,125" stroke="#8E3A36" stroke-width="2" opacity=".7"/>';
    body += '<path d="M60,98 L60,130" stroke="#8E3A36" stroke-width="2.2"/>';
    body += '<circle cx="60" cy="105" r="1.8" fill="#F6E3CE"/><circle cx="60" cy="113" r="1.8" fill="#F6E3CE"/><circle cx="60" cy="121" r="1.8" fill="#F6E3CE"/>';
    body += '<path d="M49,96 L60,105 L52,109 Z" fill="#C96A5F" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>';
    body += '<path d="M71,96 L60,105 L68,109 Z" fill="#C96A5F" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>';
    body += hands();
    return body;
  };

  OUTFIT.dad.outfit_d_garden = function () {
    var body = '';
    body += legs({ leg: '#7A5C43', shoe: '#4E3A2D' });
    body += armSleeve('#F1EADB');
    body += '<path d="M44.5,99 C51,95 69,95 75.5,99 C80.5,108 81.5,118 80.5,130 L39.5,130 C38.5,118 39.5,108 44.5,99 Z" fill="#F1EADB" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += '<path d="M45,100 C50,97 55,97 57.5,100 L57.5,130 L40.5,130 C39.5,118 40.5,109 45,100 Z" fill="#8C8D5C" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>';
    body += '<path d="M75,100 C70,97 65,97 62.5,100 L62.5,130 L79.5,130 C80.5,118 79.5,109 75,100 Z" fill="#8C8D5C" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>';
    body += '<path d="M57.5,100 L60,107 L62.5,100" fill="none" stroke="' + OUT + '" stroke-width="1.8"/>';
    body += '<rect x="45.5" y="113" width="9" height="8" rx="2" fill="#7A7C4E" stroke="#5E6039" stroke-width="1.5"/>';
    body += '<rect x="65.5" y="113" width="9" height="8" rx="2" fill="#7A7C4E" stroke="#5E6039" stroke-width="1.5"/>';
    body += '<path d="M41,127 L79,127" stroke="#6B6D43" stroke-width="2.2"/>';
    body += collar('#FFFBF2', 'point');
    body += '<path d="M47,102 L52,106 M73,102 L68,106" stroke="#6B6D43" stroke-width="1.5"/>';
    body += '<circle cx="60" cy="111" r="1.7" fill="#EADFC4"/><circle cx="60" cy="117.5" r="1.7" fill="#EADFC4"/><circle cx="60" cy="124" r="1.7" fill="#EADFC4"/>';
    body += hands();
    return body;
  };

  OUTFIT.dad.outfit_d_polo = function () {
    var body = '';
    body += legs({ leg: '#CDB790', shoe: '#634735' });
    body += armSleeve('#6D93B8');
    body += bodyBase('#6D93B8');
    body += '<path d="M49,96 L60,105 L71,96 L66,94 L60,99 L54,94 Z" fill="#5D84AB" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>';
    body += '<path d="M60,100 L60,112" stroke="#4E7399" stroke-width="1.8"/>';
    body += '<circle cx="60" cy="105" r="1.6" fill="#F4F0E4"/><circle cx="60" cy="110.5" r="1.6" fill="#F4F0E4"/>';
    body += '<path d="M40.5,126 L79.5,126" stroke="#4F779F" stroke-width="2"/>';
    /* 작은 악어 자수 */
    body += '<path d="M70,115 c2,-2 4,-2 5,0 c1,2 -1,4 -3,3" fill="none" stroke="#EAF1F8" stroke-width="1.6" stroke-linecap="round"/>';
    body += hands();
    return body;
  };

  OUTFIT.dad.outfit_d_corduroy = function () {
    var body = '';
    body += legs({ leg: '#4F5A48', shoe: '#46342A' });
    body += armSleeve('#8C5F43');
    body += '<path d="M43.5,99 C50,95 70,95 76.5,99 C81.5,110 82.5,120 82,133 L38,133 C37.5,120 38.5,110 43.5,99 Z" fill="#8C5F43" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    body += '<path d="M60,98 L60,133" stroke="#6E4933" stroke-width="1.8"/>';
    body += '<path d="M47,104 L47,132 M52,100 L52,133 M68,100 L68,133 M73,104 L73,132" stroke="#754E37" stroke-width="1.4" opacity=".8"/>';
    body += '<path d="M50,96 L60,109 L54,111 Z" fill="#9C6E50" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>';
    body += '<path d="M70,96 L60,109 L66,111 Z" fill="#9C6E50" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>';
    body += '<rect x="50" y="115" width="8" height="7" rx="1.6" fill="#7C533B" stroke="#5E3F2D" stroke-width="1.4"/>';
    body += '<rect x="62" y="115" width="8" height="7" rx="1.6" fill="#7C533B" stroke="#5E3F2D" stroke-width="1.4"/>';
    body += '<circle cx="60" cy="113" r="1.8" fill="#E3C6A2"/><circle cx="60" cy="121" r="1.8" fill="#E3C6A2"/><circle cx="60" cy="129" r="1.8" fill="#E3C6A2"/>';
    body += '<path d="M52,100 L60,107 L56,109 M68,100 L60,107 L64,109" fill="none" stroke="' + OUT + '" stroke-width="1.7"/>';
    body += hands();
    return body;
  };

  OUTFIT.dad.outfit_d_zip = function () {
    var body = '';
    body += legs({ leg: '#5E5A57', shoe: '#42342C' });
    body += armSleeve('#8D9BA8');
    body += bodyBase('#8D9BA8');
    body += '<path d="M52,98 L60,105 L68,98 L64,96 L60,100 L56,96 Z" fill="#F4F1EA" stroke="' + OUT + '" stroke-width="1.8" stroke-linejoin="round"/>';
    body += '<path d="M60,100 L60,130" stroke="#6E7C89" stroke-width="2.4"/>';
    body += '<path d="M60,103 L60,130" stroke="#E8EDF2" stroke-width="1.1" stroke-dasharray="2.2 2.2"/>';
    body += '<rect x="58.2" y="106" width="3.6" height="5.4" rx="1.4" fill="#D8E0E8" stroke="#5C6975" stroke-width="1.1"/>';
    body += '<path d="M43,116 L52,116 M44,123 L52,123" stroke="#7B8996" stroke-width="2" stroke-linecap="round"/>';
    body += hands();
    return body;
  };

  /* ── 엄마 헤어 5종 ───────────────────────── */
  var HAIR = { mom: {}, dad: {} };

  HAIR.mom.hair_m_cbob = {
    hi: '#B27E5B', base: '#86583E', dk: '#643E2B',
    back: function () {
      return '<path d="M17,52 C9,70 8,88 16,97 C24,105 37,104 45,99 L60,96 L75,99 C83,104 96,105 104,97 C112,88 111,70 103,52 C95,43 82,39 60,39 C38,39 25,43 17,52 Z" fill="BASE" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    },
    front: function (hi, base, dk) {
      return '<path d="M16,56 C12,33 32,9 60,9 C88,9 108,33 104,56 C99,46 91,39 80,35 C68,42 47,45 33,38 C26,43 20,49 16,56 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M16,52 C12,66 12,82 19,92 C24,98 32,98 36,92 C30,83 28,68 29,54 C24,51 19,50 16,52 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M104,52 C108,66 108,82 101,92 C96,98 88,98 84,92 C90,83 92,68 91,54 C96,51 101,50 104,52 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M58,11 C50,16 44,24 42,33" fill="none" stroke="' + dk + '" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M33,26 C46,15 74,14 90,25" fill="none" stroke="' + hi + '" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>' +
        '<path d="M24,39 C30,30 38,24 48,20" fill="none" stroke="' + hi + '" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M20,64 C18,74 19,84 23,90 M100,64 C102,74 101,84 97,90" fill="none" stroke="' + dk + '" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>';
    }
  };

  HAIR.mom.hair_m_wave = {
    hi: '#C08E67', base: '#92603F', dk: '#6E4630',
    back: function () {
      return '<path d="M17,50 C5,62 2,78 11,89 C1,97 1,112 13,117 C9,128 20,138 32,131 C36,122 38,112 40,104 L60,100 L80,104 C82,112 84,122 88,131 C100,138 111,128 107,117 C119,112 119,97 109,89 C118,78 115,62 103,50 C95,42 82,39 60,39 C38,39 25,42 17,50 Z" fill="BASE" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M14,96 C10,104 12,112 18,118 M106,96 C110,104 108,112 102,118" fill="none" stroke="DK" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>' +
        '<path d="M22,112 C24,120 28,126 34,128 M98,112 C96,120 92,126 86,128" fill="none" stroke="HI" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>';
    },
    front: function (hi, base, dk) {
      return '<path d="M15,57 C11,34 32,9 60,9 C88,9 109,34 105,57 C99,48 92,42 82,38 C70,47 48,49 31,42 C25,46 19,51 15,57 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M15,52 C8,66 10,82 20,90 C16,98 22,105 30,101 C35,92 30,80 30,66 C30,58 30,52 30,50 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M105,52 C112,66 110,82 100,90 C104,98 98,105 90,101 C85,92 90,80 90,66 C90,58 90,52 90,50 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M30,27 C45,14 76,13 92,26" fill="none" stroke="' + hi + '" stroke-width="3.3" stroke-linecap="round" opacity=".62"/>' +
        '<path d="M57,11 C50,17 46,25 48,33" fill="none" stroke="' + dk + '" stroke-width="1.8" stroke-linecap="round" opacity=".65"/>' +
        '<path d="M18,66 C15,76 17,86 21,94 M12,100 C15,105 20,107 25,106 M102,66 C105,76 103,86 99,94 M108,100 C105,105 100,107 95,106" fill="none" stroke="' + dk + '" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>';
    }
  };

  HAIR.mom.hair_m_bun = {
    hi: '#A67351', base: '#7C5139', dk: '#5D3A28',
    back: function () {
      return '<path d="M17,52 C12,66 13,82 20,90 C26,96 36,96 42,92 L60,90 L78,92 C84,96 94,96 100,90 C107,82 108,66 103,52 C95,43 82,39 60,39 C38,39 25,43 17,52 Z" fill="BASE" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<circle cx="96" cy="96" r="15.5" fill="BASE" stroke="' + OUT + '" stroke-width="2.4"/>' +
        '<path d="M88,92 C92,86 101,88 102,95 C103,101 96,105 91,102 C87,99 89,94 93,94" fill="none" stroke="DK" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
        '<path d="M90,82 C96,80 100,82 102,85" fill="none" stroke="#D98A96" stroke-width="4.2" stroke-linecap="round"/>' +
        '<path d="M96,82 C102,79 106,82 105,86 C104,89 99,88 96,82 Z" fill="#E7A0A9" stroke="' + OUT + '" stroke-width="1.6" stroke-linejoin="round"/>';
    },
    front: function (hi, base, dk) {
      return '<path d="M16,56 C12,33 32,9 60,9 C88,9 108,33 104,56 C100,48 92,41 81,37 C70,44 50,46 34,40 C27,44 20,50 16,56 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M54,11 C42,18 34,29 33,40" fill="none" stroke="' + dk + '" stroke-width="1.9" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M30,27 C45,14 76,13 92,26" fill="none" stroke="' + hi + '" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>' +
        '<path d="M17,52 C15,64 16,76 21,86 C24,88 27,84 26,78 C24,70 25,60 27,52 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M103,52 C105,62 104,74 100,82 C97,84 94,80 95,75 C96,68 95,59 93,52 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M83,35 C80,40 75,44 69,45 M43,42 C39,44 36,45 33,44" fill="none" stroke="' + dk + '" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M78,40 C82,44 84,50 84,56" fill="none" stroke="' + hi + '" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>';
    }
  };

  HAIR.mom.hair_m_bob = {
    hi: '#976B4D', base: '#714C36', dk: '#523425',
    back: function () {
      return '<path d="M16,50 C10,62 10,76 16,84 C21,89 28,89 34,85 L60,82 L86,85 C92,89 99,89 104,84 C110,76 110,62 104,50 C96,42 82,39 60,39 C38,39 24,42 16,50 Z" fill="BASE" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>';
    },
    front: function (hi, base, dk) {
      return '<path d="M16,55 C12,32 32,9 60,9 C88,9 108,32 104,55 C99,45 92,38 82,34 C78,43 72,47 66,46 C64,41 62,38 60,36 C58,41 54,46 48,47 C44,43 40,39 35,36 C28,40 21,47 16,55 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M30,27 C45,15 76,14 92,26" fill="none" stroke="' + hi + '" stroke-width="3.1" stroke-linecap="round" opacity=".6"/>' +
        '<path d="M15,50 C10,62 10,74 15,82 C17,87 22,89 26,87 C29,85 28,82 26,80 C24,74 24,64 26,54 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M105,50 C110,62 110,74 105,82 C103,87 98,89 94,87 C91,85 92,82 94,80 C96,74 96,64 94,54 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M22,60 C20,68 21,76 24,82 M98,60 C100,68 99,76 96,82" fill="none" stroke="' + dk + '" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>' +
        '<path d="M58,12 C52,17 48,24 49,31" fill="none" stroke="' + dk + '" stroke-width="1.7" stroke-linecap="round" opacity=".65"/>' +
        '<path d="M70,30 C73,36 76,41 79,44 M46,31 C44,36 42,40 40,43" fill="none" stroke="' + hi + '" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>';
    }
  };

  HAIR.mom.hair_m_perm = {
    hi: '#BC8A63', base: '#8E5B3C', dk: '#6A402A',
    back: function () {
      return '<path d="M15,50 C4,52 1,66 9,74 C1,82 4,96 17,99 C14,109 27,115 36,106 C34,114 46,118 52,108 L68,108 C74,118 86,114 84,106 C93,115 106,109 103,99 C116,96 119,82 111,74 C119,66 116,52 105,50 C97,42 82,38 60,38 C38,38 23,42 15,50 Z" fill="BASE" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M8,62 C4,68 6,76 12,76 M112,62 C116,68 114,76 108,76 M12,88 C10,94 14,98 20,98 M108,88 C110,94 106,98 100,98" fill="none" stroke="DK" stroke-width="1.7" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M20,104 C20,110 24,114 30,114 M100,104 C100,110 96,114 90,114" fill="none" stroke="HI" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>';
    },
    front: function (hi, base, dk) {
      return '<path d="M14,58 C10,33 32,9 60,9 C88,9 110,33 106,58 C101,48 96,42 90,39 C87,45 81,47 77,43 C72,48 65,49 61,44 C57,48 50,49 45,44 C41,48 35,47 31,42 C25,45 19,50 14,58 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M28,27 C43,14 79,14 94,27" fill="none" stroke="' + hi + '" stroke-width="3.2" stroke-linecap="round" opacity=".6"/>' +
        '<circle cx="13" cy="60" r="7" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
        '<circle cx="107" cy="60" r="7" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
        '<circle cx="14" cy="73" r="6.6" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.1"/>' +
        '<circle cx="106" cy="73" r="6.6" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.1"/>' +
        '<circle cx="19" cy="85" r="6" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.1"/>' +
        '<circle cx="101" cy="85" r="6" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.1"/>' +
        '<path d="M32,36 C33,40 36,43 40,42 M88,36 C87,40 84,43 80,42 M60,36 C60,40 60,43 60,45" fill="none" stroke="' + dk + '" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>';
    }
  };

  /* ── 아빠 헤어 5종 ───────────────────────── */
  HAIR.dad.hair_d_dandy = {
    hi: '#70594D', base: '#4F3C34', dk: '#382922',
    back: function () {
      return '<path d="M19,46 C16,54 16,64 20,70 L27,68 L27,50 Z M103,46 C106,54 106,64 102,70 L95,68 L95,50 Z" fill="BASE" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>';
    },
    front: function (hi, base, dk) {
      /* 옆가르마(왼쪽 4:6) 깔끔한 댄디 컷 — 이마를 살짝 내고 오른쪽으로 쓸어 넘김 */
      return '<path d="M20,54 C17,38 27,16 55,11 C78,7 101,20 103,46 C99,40 94,37 88,36 C84,41 78,43 72,42 C64,37 50,36 40,31 C33,38 26,45 20,54 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M40,31 C36,21 40,14 48,11" fill="none" stroke="' + dk + '" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
        '<path d="M56,13 C70,9 88,15 97,28" fill="none" stroke="' + hi + '" stroke-width="3" stroke-linecap="round" opacity=".62"/>' +
        '<path d="M58,17 C68,17 78,22 86,30 M52,24 C60,23 68,26 74,33" fill="none" stroke="' + dk + '" stroke-width="1.5" stroke-linecap="round" opacity=".5"/>' +
        '<path d="M19,52 C19,60 20,66 23,70 C26,67 26,60 25,52 Z M101,52 C101,60 100,66 97,70 C94,67 94,60 95,52 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2" stroke-linejoin="round"/>';
    }
  };

  HAIR.dad.hair_d_part = {
    hi: '#7E6352', base: '#5A4236', dk: '#402D25',
    back: function () {
      return '<path d="M16,48 C12,58 12,68 17,74 L26,71 L26,52 Z M104,48 C108,58 108,68 103,74 L94,71 L94,52 Z" fill="BASE" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>';
    },
    front: function (hi, base, dk) {
      /* 6:4 가르마 사이로 이마가 살짝 보이는 부드러운 볼륨 펌 */
      return '<path d="M17,54 C13,35 28,13 54,10 C60,9 64,10 68,11 C88,13 106,30 104,52 C101,45 96,41 89,39 C85,45 79,47 73,45 C69,42 66,40 63,40 C60,40 58,42 55,44 C50,47 45,46 41,42 C39,38 36,36 32,36 C26,41 20,47 17,54 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M60,10 C60,18 61,26 63,34" fill="none" stroke="' + dk + '" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
        '<path d="M34,27 C44,16 54,13 58,12 M64,13 C76,14 90,22 95,32" fill="none" stroke="' + hi + '" stroke-width="3" stroke-linecap="round" opacity=".6"/>' +
        '<path d="M30,30 C26,36 23,42 21,50 M88,33 C94,39 98,45 101,51" fill="none" stroke="' + dk + '" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M44,36 C48,32 54,31 58,33 M68,34 C74,31 80,33 84,37" fill="none" stroke="' + hi + '" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>';
    }
  };

  HAIR.dad.hair_d_regent = {
    hi: '#695248', base: '#49362F', dk: '#30221D',
    back: function () {
      return '<path d="M18,46 C15,54 15,64 19,70 L26,68 L26,50 Z M102,46 C105,54 105,64 101,70 L94,68 L94,50 Z" fill="BASE" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>';
    },
    front: function (hi, base, dk) {
      /* 앞머리를 위로 쓸어 올린 리젠트 컷 — 이마가 넓고 정수리가 높음 */
      return '<path d="M20,54 C16,44 16,31 24,23 C30,9 46,0 68,1 C90,2 106,16 104,42 C100,36 92,32 84,33 C72,36 58,36 45,32 C36,36 26,44 20,54 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M30,22 C42,8 66,3 88,10" fill="none" stroke="' + hi + '" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>' +
        '<path d="M40,28 C44,18 52,10 64,6 M52,30 C56,20 64,12 76,9 M66,31 C70,23 78,16 90,14" fill="none" stroke="' + dk + '" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>' +
        '<path d="M19,52 C19,60 20,66 23,70 C26,67 26,60 25,52 Z M101,52 C101,60 100,66 97,70 C94,67 94,60 95,52 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2" stroke-linejoin="round"/>';
    }
  };

  HAIR.dad.hair_d_silver = {
    hi: '#E2DCD6', base: '#B2ABA4', dk: '#827B76',
    back: function () {
      return '<path d="M14,56 C6,46 8,32 20,22 C34,8 84,6 100,20 C112,30 114,46 106,58 C111,66 108,76 100,80 C96,86 88,86 84,80 L80,70 L40,70 L36,80 C32,86 24,86 20,80 C12,76 9,66 14,56 Z" fill="BASE" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M16,60 C12,68 15,76 21,78 M104,60 C108,68 105,76 99,78" fill="none" stroke="DK" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>';
    },
    front: function (hi, base, dk) {
      return '<path d="M13,56 C9,36 28,11 60,9 C89,9 109,30 106,52 C102,44 96,40 89,39 C84,46 76,47 70,43 C64,46 52,46 44,43 C38,46 30,44 25,38 C21,42 16,48 13,56 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M28,26 C44,13 78,12 94,25" fill="none" stroke="' + hi + '" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>' +
        '<path d="M15,52 C9,60 10,70 15,76 C18,80 24,79 25,74 C24,66 25,58 27,52 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M105,52 C111,60 110,70 105,76 C102,80 96,79 95,74 C96,66 95,58 93,52 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M50,14 C44,22 42,32 44,41 M72,13 C78,21 81,30 79,40 M60,10 C56,18 54,26 56,34" fill="none" stroke="' + dk + '" stroke-width="1.7" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M34,32 C40,36 46,37 52,36 M86,33 C82,37 76,39 70,38" fill="none" stroke="' + hi + '" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>';
    }
  };

  HAIR.dad.hair_d_short = {
    hi: '#5E4B42', base: '#40322C', dk: '#2B211D',
    back: function () { return ''; },
    front: function (hi, base, dk) {
      /* 짧고 산뜻한 스포츠 쇼트 — 정수리에 잔머리 결 */
      return '<path d="M20,53 C18,38 28,20 55,15 C62,13 70,12 78,14 C94,17 104,30 102,50 C98,43 91,39 83,38 C77,41 71,42 65,40 C59,42 51,42 45,39 C36,41 26,46 20,53 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        '<path d="M38,24 C46,17 58,13 72,13 C82,13 91,17 96,24" fill="none" stroke="' + hi + '" stroke-width="2.8" stroke-linecap="round" opacity=".6"/>' +
        '<path d="M42,26 C47,21 54,19 60,19 M52,30 C58,24 66,21 73,21 M64,32 C70,27 77,25 84,26" fill="none" stroke="' + dk + '" stroke-width="1.5" stroke-linecap="round" opacity=".5"/>' +
        '<path d="M19,52 C19,60 20,66 23,70 C26,67 26,60 25,52 Z M101,52 C101,60 100,66 97,70 C94,67 94,60 95,52 Z" fill="' + base + '" stroke="' + OUT + '" stroke-width="2" stroke-linejoin="round"/>';
    }
  };

  /* ── 모자 5종 ────────────────────────────── */
  var HAT = {
    hat_none: function () { return ''; },
    hat_straw: function () {
      return '<g>' +
        '<ellipse cx="60" cy="33.5" rx="53" ry="14.5" fill="#F3DC9C" stroke="#A9853F" stroke-width="2.4"/>' +
        '<ellipse cx="60" cy="32.5" rx="42" ry="9.5" fill="none" stroke="#D9BC7A" stroke-width="1.3" opacity=".8"/>' +
        '<path d="M31,33 C31,15 44,6 60,6 C76,6 89,15 89,33 C76,38 44,38 31,33 Z" fill="#F7E4AC" stroke="#A9853F" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M32.5,27 C45,33 75,33 87.5,27 L87.5,32.5 C75,38 45,38 32.5,32.5 Z" fill="#D9848F" stroke="#A45C67" stroke-width="1.6"/>' +
        '<path d="M84,29 C89,25 93,27 92,31 C91,34 87,34 86,31" fill="#E7A0A9" stroke="#A45C67" stroke-width="1.5"/>' +
        '<path d="M40,20 L48,13 M52,15 L58,9 M66,12 L70,9 M78,16 L73,12" fill="none" stroke="#D9BC7A" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>' +
        '</g>';
    },
    hat_hood: function () {
      return '<g>' +
        '<circle cx="25" cy="17" r="13.5" fill="#C8925D" stroke="' + OUT + '" stroke-width="2.4"/>' +
        '<circle cx="25" cy="17" r="7" fill="#F0CBA3"/>' +
        '<circle cx="95" cy="17" r="13.5" fill="#C8925D" stroke="' + OUT + '" stroke-width="2.4"/>' +
        '<circle cx="95" cy="17" r="7" fill="#F0CBA3"/>' +
        '<path fill-rule="evenodd" d="M60,1 C93,1 115,26 115,57 C115,82 98,100 60,102 C22,100 5,82 5,57 C5,26 27,1 60,1 Z M60,31 C41,31 28,44 28,63 C28,83 42,97 60,97 C78,97 92,83 92,63 C92,44 79,31 60,31 Z" fill="#C8925D" stroke="' + OUT + '" stroke-width="2.4" fill-rule="evenodd"/>' +
        '<path d="M24,40 C18,48 15,56 15,64 C10,60 8,52 12,44 M96,40 C102,48 105,56 105,64 C110,60 112,52 108,44" fill="none" stroke="#A9764A" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M60,7 C45,9 31,17 22,31" fill="none" stroke="#DDAE82" stroke-width="3.2" stroke-linecap="round" opacity=".65"/>' +
        '</g>';
    },
    hat_beret: function () {
      return '<g transform="rotate(-9 60 26)">' +
        '<ellipse cx="57" cy="22" rx="35" ry="16.5" fill="#B85C74" stroke="' + OUT + '" stroke-width="2.4"/>' +
        '<path d="M30,30 C44,39 76,39 88,28 L87,35 C74,43 44,43 31,35 Z" fill="#9E4860" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M58,6 C58,2.5 61,1 64,2" fill="none" stroke="' + OUT + '" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M36,20 C46,13 70,12 82,18" fill="none" stroke="#D48FA1" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>' +
        '</g>';
    },
    hat_flower: function () {
      function fl(x, y, k, petal, center) {
        var p = '';
        for (var i = 0; i < 5; i++) {
          var a = i * Math.PI * 2 / 5 - Math.PI / 2;
          p += '<circle cx="' + (Math.cos(a) * 4.3).toFixed(1) + '" cy="' + (Math.sin(a) * 4.3).toFixed(1) + '" r="3.4" fill="' + petal + '" stroke="' + OUT + '" stroke-width="1.2"/>';
        }
        return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + p +
          '<circle r="2.7" fill="' + center + '" stroke="' + OUT + '" stroke-width="1.1"/>' +
          '<path d="M7,5 C12,8 14,12 15,15" fill="none" stroke="#6E9A6E" stroke-width="2" stroke-linecap="round"/></g>';
      }
      return fl(30, 30, 1.05, '#F7C4D0', '#F6D26B') + fl(42, 21, 0.9, '#FFF9EF', '#F3C15E') + fl(20, 42, 0.8, '#FBE08E', '#F0A86A');
    }
  };

  /* ── 안경 4종 ────────────────────────────── */
  var GLASSES = {
    glasses_none: function () { return ''; },
    glasses_round: function () {
      return '<g fill="rgba(255,255,255,.20)" stroke="#BF9448" stroke-width="2.6">' +
        '<circle cx="42.5" cy="61.5" r="11.2"/><circle cx="77.5" cy="61.5" r="11.2"/>' +
        '<path d="M53.7,60 Q60,56.4 66.3,60" fill="none"/>' +
        '<path d="M31.3,60 L17,57 M88.7,60 L103,57" fill="none" stroke-linecap="round"/></g>' +
        '<path d="M35,56 Q38,53.4 42,53.4" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>';
    },
    glasses_square: function () {
      return '<g fill="rgba(255,255,255,.14)" stroke="#4C3A30" stroke-width="2.6" stroke-linejoin="round">' +
        '<rect x="30.5" y="51.5" width="24" height="20" rx="5.5"/><rect x="65.5" y="51.5" width="24" height="20" rx="5.5"/>' +
        '<path d="M54.5,59 Q60,55.6 65.5,59" fill="none"/>' +
        '<path d="M30.5,58 L17,56 M89.5,58 L103,56" fill="none" stroke-linecap="round"/></g>' +
        '<path d="M34,56 L39,55" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" opacity=".6"/>';
    },
    glasses_sun: function () {
      return '<g stroke="#3A2A22" stroke-width="2.6" stroke-linejoin="round">' +
        '<path d="M29,54 L55,54 C55,66 50,72 42.5,72 C35,72 30.5,66 29,54 Z" fill="#4B3E44"/>' +
        '<path d="M65,54 L91,54 C89.5,66 85,72 77.5,72 C70,72 65,66 65,54 Z" fill="#4B3E44"/>' +
        '<path d="M55,56 Q60,53 65,56" fill="none"/>' +
        '<path d="M29,54.5 L17,52 M91,54.5 L103,52" fill="none" stroke-linecap="round"/></g>' +
        '<path d="M34,57 L42,56 M70,57 L78,56" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".55"/>';
    }
  };

  /* ── 소품 6종 ────────────────────────────── */
  var PROP = {
    prop_none: function () { return ''; },
    prop_watering: function () {
      return '<g>' +
        '<path d="M14,126 L30,126 C33,126 35,129 35,132 L35,140 C35,143 33,145 30,145 L14,145 C11,145 9,143 9,140 L9,132 C9,129 11,126 14,126 Z" fill="#7FAF8A" stroke="' + OUT + '" stroke-width="2.2"/>' +
        '<path d="M34,136 L46,128 L49,132 L36,141 Z" fill="#7FAF8A" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<ellipse cx="48" cy="129" rx="4.2" ry="3" fill="#9CC9A6" stroke="' + OUT + '" stroke-width="1.8" transform="rotate(-30 48 129)"/>' +
        '<path d="M11,130 C13,118 26,118 28,130" fill="none" stroke="' + OUT + '" stroke-width="4.6" stroke-linecap="round"/>' +
        '<path d="M11,130 C13,118 26,118 28,130" fill="none" stroke="#9CC9A6" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M14,133 L24,133" stroke="#A9D3B3" stroke-width="2" stroke-linecap="round" opacity=".8"/>' +
        '</g>';
    },
    prop_flower: function () {
      return '<g>' +
        '<path d="M30,140 L20,116 M30,140 L31,112 M30,140 L40,118" stroke="#5E8F63" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
        '<path d="M30,140 C24,130 22,124 22,119 L38,119 C38,126 36,134 30,140 Z" fill="#F1E0C6" stroke="' + OUT + '" stroke-width="1.9" stroke-linejoin="round"/>' +
        '<circle cx="20" cy="114" r="5.4" fill="#F7A9B8" stroke="' + OUT + '" stroke-width="1.7"/><circle cx="20" cy="114" r="2" fill="#F6D26B"/>' +
        '<circle cx="31" cy="108" r="5.8" fill="#FFF2DC" stroke="' + OUT + '" stroke-width="1.7"/><circle cx="31" cy="108" r="2" fill="#F3C15E"/>' +
        '<circle cx="41" cy="116" r="5" fill="#F6D26B" stroke="' + OUT + '" stroke-width="1.7"/><circle cx="41" cy="116" r="1.9" fill="#E8956A"/>' +
        '<path d="M27,122 C28,126 29,130 30,134" stroke="#D9C3A2" stroke-width="1.4" fill="none"/>' +
        '</g>';
    },
    prop_book: function () {
      return '<g transform="rotate(-8 26 128)">' +
        '<path d="M12,121 L27,119 L27,136 L12,138 Z" fill="#FFF7E8" stroke="' + OUT + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M27,119 L42,121 L42,138 L27,136 Z" fill="#FBF0DA" stroke="' + OUT + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M27,119 L27,136" stroke="' + OUT + '" stroke-width="1.8"/>' +
        '<path d="M15,125 L24,124 M15,129 L24,128 M30,124 L39,125 M30,128 L39,129" stroke="#B9A88C" stroke-width="1.3" stroke-linecap="round"/>' +
        '</g>';
    },
    prop_basket: function () {
      return '<g>' +
        '<path d="M8,128 L44,128 L40,146 C40,148 38,149 36,149 L16,149 C14,149 12,148 12,146 Z" fill="#D9B27C" stroke="' + OUT + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M11,134 L42,134 M12,140 L41,140 M14,146 L39,146 M19,128 L18,149 M28,128 L28,149 M37,128 L38,149" stroke="#B58A54" stroke-width="1.5" fill="none"/>' +
        '<path d="M12,130 C12,113 40,113 40,130" fill="none" stroke="' + OUT + '" stroke-width="4.6" stroke-linecap="round"/>' +
        '<path d="M12,130 C12,113 40,113 40,130" fill="none" stroke="#D9B27C" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="20" cy="126" r="5" fill="#F08A6E" stroke="' + OUT + '" stroke-width="1.7"/><path d="M20,121 C21,118 23,117 25,117" stroke="#5E8F63" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="31" cy="125" rx="5.5" ry="4.2" fill="#8DBF7E" stroke="' + OUT + '" stroke-width="1.7"/><path d="M31,121 L31,116" stroke="#5E8F63" stroke-width="2" stroke-linecap="round"/>' +
        '</g>';
    },
    prop_teacup: function () {
      return '<g>' +
        '<ellipse cx="24" cy="140" rx="16" ry="4" fill="#F4ECE0" stroke="' + OUT + '" stroke-width="1.9"/>' +
        '<path d="M12,127 L36,127 C36,136 32,140 24,140 C16,140 12,136 12,127 Z" fill="#FFF8EE" stroke="' + OUT + '" stroke-width="2"/>' +
        '<path d="M35,130 C42,130 42,137 36,137" fill="none" stroke="' + OUT + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M11,127 C18,124 30,124 37,127" fill="#C98B62" stroke="' + OUT + '" stroke-width="1.8"/>' +
        '<path d="M24,130 C21,127 18,131 24,135 C30,131 27,127 24,130 Z" fill="#E88A96" opacity=".9"/>' +
        '<path d="M19,120 C17,116 21,114 19,110 M28,120 C26,116 30,114 28,110" fill="none" stroke="#D9C4AE" stroke-width="1.8" stroke-linecap="round" opacity=".9"/>' +
        '</g>';
    }
  };

  /* ── 조립 ────────────────────────────────── */
  var DEFAULT_HAIR = { mom: 'hair_m_cbob', dad: 'hair_d_dandy' };
  var DEFAULT_OUTFIT = { mom: 'outfit_m_cardigan', dad: 'outfit_d_vest' };

  ART.avatar = function (key, av, opts) {
    key = key === 'dad' ? 'dad' : 'mom';
    av = av || {};
    var hairId = HAIR[key].hasOwnProperty(av.hair) ? av.hair : DEFAULT_HAIR[key];
    var outfitId = OUTFIT[key].hasOwnProperty(av.outfit) ? av.outfit : DEFAULT_OUTFIT[key];
    var H = HAIR[key][hairId];
    var d = defs();
    var S = skinDefs(d);
    d = hairDefs(d, H.hi, H.base);
    d = topDefs(d, '#FFFFFF', '#EFE3D2');

    var hairBack = H.back().replace(/BASE/g, H.base).replace(/HI/g, H.hi).replace(/DK/g, H.dk);
    var hairFront = H.front(H.hi, H.base, H.dk);

    var faceFn = FACE[av.face] || FACE.face_smile;
    var hatFn = HAT[av.hat] || HAT.hat_none;
    var glFn = GLASSES[av.glasses] || GLASSES.glasses_none;
    var prFn = PROP[av.prop] || PROP.prop_none;

    var inner = d +
      '<g class="av-shadow">' + shadow() + '</g>' +
      '<g class="av-hair-back">' + hairBack + '</g>' +
      '<g class="av-body">' + neck() + OUTFIT[key][outfitId]() + '</g>' +
      '<g class="av-head">' + headBase(S) + '</g>' +
      '<g class="av-face">' + faceFn(S) + '</g>' +
      '<g class="av-hair">' + hairFront + '</g>' +
      '<g class="av-glasses">' + glFn() + '</g>' +
      '<g class="av-hat">' + hatFn() + '</g>' +
      '<g class="av-prop">' + prFn() + '</g>';

    return '<svg class="chibi ' + ((opts && opts.cls) || 'av-svg') + '" viewBox="0 0 120 160" aria-hidden="true" focusable="false">' + inner + '</svg>';
  };

  ART.__validate = function () {
    ERRORS = [];
    ['mom', 'dad'].forEach(function (role) {
      var hairs = OUTFIT[role], hs = HAIR[role];
      P.AVATAR_ITEMS.forEach(function (it) {
        if (it.role && it.role !== role) return;
        if (it.cat === 'hair' && !hs[it.id]) ERRORS.push(role + ' missing hair art ' + it.id);
        if (it.cat === 'outfit' && !hairs[it.id]) ERRORS.push(role + ' missing outfit art ' + it.id);
      });
      for (var k in hs) if (!P.getAvatarItem(k)) ERRORS.push('hair item missing in data ' + k);
      for (var o in hairs) if (!P.getAvatarItem(o)) ERRORS.push('outfit item missing in data ' + o);
    });
    for (var f in FACE) if (!P.getAvatarItem(f)) ERRORS.push('face missing ' + f);
    for (var h in HAT) if (h !== 'hat_none' && !P.getAvatarItem(h)) ERRORS.push('hat missing ' + h);
    for (var g in GLASSES) if (g !== 'glasses_none' && !P.getAvatarItem(g)) ERRORS.push('glasses missing ' + g);
    for (var p in PROP) if (p !== 'prop_none' && !P.getAvatarItem(p)) ERRORS.push('prop missing ' + p);
    /* 모든 조합이 예외 없이 그려지는지 */
    ['mom', 'dad'].forEach(function (role) {
      P.avatarItemsFor(role, 'hair').forEach(function (h) {
        P.avatarItemsFor(role, 'outfit').forEach(function (o) {
          try { ART.avatar(role, { hair: h.id, outfit: o.id, face: 'face_smile' }); } catch (e) { ERRORS.push('render ' + role + ' ' + h.id + '/' + o.id + ' :: ' + e.message); }
        });
      });
    });
    return ERRORS.slice(0, 30);
  };
  ART.__hairIds = { mom: Object.keys(HAIR.mom), dad: Object.keys(HAIR.dad) };
  ART.__outfitIds = { mom: Object.keys(OUTFIT.mom), dad: Object.keys(OUTFIT.dad) };
})();
