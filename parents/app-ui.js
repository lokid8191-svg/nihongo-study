/* 정원 산책 — 화면 렌더링 · 정원 산책 애니메이션 · 이벤트 */
(function () {
  var P = window.PARENTS, APP = window.APP, ART = P.ART, CUR = APP.CUR, Sync = window.Sync;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return APP.esc(s); }
  function isTyping() { var ae = document.activeElement; return !!(ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA')); }

  /* ── 토스트 ──────────────────────────────── */
  var toastTimer = 0;
  APP.toast = function (msg) {
    var el = $('toast'); if (!el) return;
    el.textContent = String(msg || '');
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  };

  /* ── 헤더·프로필 바 ──────────────────────── */
  function headerHTML() {
    var u = APP.activeUser();
    return '<header class="app-header">' +
      '<div class="brand"><span class="brand-mark">' + ART.logoMark() + '</span><span class="brand-name">정원 산책</span></div>' +
      (u ? '<div class="wallet" aria-label="내 별"><span>⭐</span><b>' + u.stars + '</b><small>개</small></div>'
         : '<div class="wallet"><span>👀</span><small>가족 기록</small></div>') +
      '</header>';
  }
  function profileBarHTML() {
    var p = APP.profile;
    return '<div class="profile-bar" role="tablist" aria-label="보는 사람 고르기">' +
      '<button class="profile-btn' + (p === 'mom' ? ' on' : '') + '" data-action="pickProfile" data-user="mom">👩 엄마</button>' +
      '<button class="profile-btn' + (p === 'dad' ? ' on' : '') + '" data-action="pickProfile" data-user="dad">👨 아빠</button>' +
      '<button class="profile-btn admin' + (p === 'admin' ? ' on' : '') + '" data-action="pickProfile" data-user="admin">👀 자녀 확인</button>' +
      '</div>';
  }
  function welcomeHTML() {
    var momAv = ART.avatar('mom', APP.state.users.mom.avatar);
    var dadAv = ART.avatar('dad', APP.state.users.dad.avatar);
    return '<div class="welcome">' +
      '<div class="welcome-art">' + ART.bg('bg_morning') + '</div>' +
      '<h1>정원 산책</h1>' +
      '<p class="w-sub">영어 한 모금, 루틴 한 조각<br>우리 가족 작은 정원</p>' +
      '<p class="w-q">누구세요?</p>' +
      '<div class="pick-row">' +
        '<button class="pick-btn mom" data-action="pickProfile" data-user="mom"><span class="pick-art">' + momAv + '</span>엄마</button>' +
        '<button class="pick-btn dad" data-action="pickProfile" data-user="dad"><span class="pick-art">' + dadAv + '</span>아빠</button>' +
      '</div>' +
      '<button class="pick-btn admin-link" data-action="pickProfile" data-user="admin">👀 자녀 확인 (세온)</button>' +
      '</div>';
  }

  /* ── 오늘(홈) 탭 ─────────────────────────── */
  function greetingFor(key, now) {
    var h = now.getHours();
    var name = key === 'dad' ? '아빠' : '엄마';
    var tg = h < 5 ? '늦은 밤이네요' : h < 11 ? '좋은 아침이에요' : h < 17 ? '좋은 오후예요' : h < 21 ? '좋은 저녁이에요' : '편안한 밤 되세요';
    var lines = ['오늘도 정원에 물 주러 오셨네요 🌱', '오늘 영어 한 입, 가볍게 해 볼까요? 🌷', '정원에 꽃이 기다리고 있어요 🌸', '오늘도 천천히, 함께 해요 ☀️'];
    return { title: tg + ', ' + name + '!', sub: lines[(now.getDate() + (key === 'dad' ? 1 : 0)) % lines.length] };
  }
  function weekRangeText() {
    var ws = new Date(); ws.setDate(ws.getDate() - ((ws.getDay() === 0 ? 7 : ws.getDay()) - 1));
    var we = new Date(ws.getTime()); we.setDate(ws.getDate() + 6);
    return (ws.getMonth() + 1) + '.' + ws.getDate() + ' ~ ' + (we.getMonth() + 1) + '.' + we.getDate();
  }
  function weekMessage(mom, dad, me) {
    var m = APP.weekStudyDays(mom), d = APP.weekStudyDays(dad);
    if (m === 0 && d === 0) return '이번 주 첫 걸음이에요. 오늘 한 입부터 시작해 볼까요? 🌱';
    if (m === d) return '이번 주는 나란히 ' + m + '일! 서로 박수 쳐 주세요 👏';
    var leadKey = m > d ? 'mom' : 'dad';
    var gap = Math.abs(m - d), lead = leadKey === 'mom' ? '엄마' : '아빠';
    var tail = '';
    if (me === leadKey) tail = ' ' + lead + '가 앞서고 있어요. 오늘도 화이팅! 🌟';
    else if (me) tail = ' ' + (me === 'mom' ? '엄마' : '아빠') + '도 조금만 더 하면 따라잡아요! 🌟';
    return '이번 주는 ' + lead + '가 ' + gap + '일 앞서고 있어요.' + tail;
  }
  function weeklyBoardHTML(me) {
    var mom = APP.state.users.mom, dad = APP.state.users.dad;
    function cells(fn) {
      return '<b class="wk-val' + (me === 'mom' ? ' me' : '') + '">' + fn(mom) + '</b>' +
             '<b class="wk-val' + (me === 'dad' ? ' me' : '') + '">' + fn(dad) + '</b>';
    }
    var rows = '';
    rows += '<div class="wk-row"><span class="wk-label">이번 주 공부</span>' + cells(function (u) { return APP.weekStudyDays(u) + '일'; }) + '</div>';
    rows += '<div class="wk-row"><span class="wk-label">연속 출석</span>' + cells(function (u) { var s = APP.streakNow(u); return s ? ('🔥 ' + s + '일') : '–'; }) + '</div>';
    rows += '<div class="wk-row"><span class="wk-label">이번 주 별</span>' + cells(function (u) { return '⭐ ' + APP.weekStars(u); }) + '</div>';
    rows += '<div class="wk-row"><span class="wk-label">오늘 공부</span>' + cells(function (u) { return APP.studiedToday(u) ? '✓ 완료' : '아직'; }) + '</div>';
    rows += '<div class="wk-row"><span class="wk-label">오늘 루틴</span>' + cells(function (u) { var s = APP.todayRoutineStats(u); return s.total ? (s.done + '/' + s.total) : '없음'; }) + '</div>';
    return '<section class="card">' +
      '<div class="sec-head"><span class="emoji">🏡</span><h2>이번 주 정원 소식</h2><span class="wk-range">' + weekRangeText() + '</span></div>' +
      '<div class="wk-board">' +
        '<div class="wk-row wk-head"><span class="wk-label"></span>' +
          '<b class="wk-val' + (me === 'mom' ? ' me' : '') + '">👩 엄마</b>' +
          '<b class="wk-val' + (me === 'dad' ? ' me' : '') + '">👨 아빠</b></div>' +
        rows +
      '</div>' +
      '<p class="wk-msg">' + weekMessage(mom, dad, me) + '</p>' +
      '</section>';
  }
  function todayEnglishCard(u) {
    var done = APP.studiedToday(u), all = APP.allDone(u);
    var day = done ? APP.todayStudyDay(u) : APP.currentDay(u);
    var entry = CUR[Math.min(day, CUR.length) - 1];
    var inner;
    if (all && done) {
      inner = '<div class="done-strip">🎉 70일차를 모두 마쳤어요! 대단해요!</div><button class="btn btn-ghost btn-sm" data-action="goStudy">복습하러 가기</button>';
    } else if (done) {
      inner = '<div class="done-strip">✅ 오늘 공부를 마쳤어요! 내일 ' + Math.min(day + 1, CUR.length) + '일차가 기다려요</div>' +
        '<button class="btn btn-ghost btn-sm" data-action="goStudy">오늘 배운 것 다시 듣기</button>';
    } else if (all) {
      inner = '<div class="done-strip">🎉 70일차를 모두 마쳤어요! 대단해요!</div><button class="btn btn-ghost btn-sm" data-action="goStudy">복습하러 가기</button>';
    } else {
      inner = '<button class="btn btn-primary" data-action="goStudy">📖 오늘 공부 시작하기</button>';
    }
    return '<section class="card">' +
      '<div class="sec-head"><span class="emoji">📖</span><h2>오늘의 영어</h2><span class="chip">' + day + '일차</span></div>' +
      '<p class="en-topic">오늘 주제 · <span>' + esc(entry.topic) + '</span> — ' + esc(entry.title) + '</p>' +
      '<p class="en-meta">기초 단어 ' + entry.words.length + '개 · 생활 숙어 1개 · 회화 2문장 · 퀴즈 2문제 (약 6분)</p>' +
      inner +
      '</section>';
  }
  function todayRoutineCard(u) {
    var rts = APP.routinesToday(u);
    var doneIds = APP.routineDoneIds(u, APP.todayKey());
    var wd = new Date().getDay();
    var rows = rts.map(function (r) {
      var done = doneIds.indexOf(r.id) >= 0;
      return '<button class="rt-row' + (done ? ' done' : '') + '" data-action="toggleRoutine" data-id="' + esc(r.id) + '" aria-pressed="' + (done ? 'true' : 'false') + '">' +
        '<span class="rt-ico" aria-hidden="true">' + esc(r.icon) + '</span><span class="rt-name">' + esc(r.name) + '</span><span class="rt-check" aria-hidden="true">✓</span></button>';
    }).join('');
    return '<section class="card">' +
      '<div class="sec-head"><span class="emoji">✅</span><h2>오늘의 루틴</h2><span class="chip amber">' + APP.WD_FULL[wd] + '</span></div>' +
      (rts.length ? '<div class="rt-list">' + rows + '</div>' : '<p class="rt-empty">오늘은 예정된 루틴이 없어요. 아래에서 루틴을 추가해 보세요.</p>') +
      '<button class="btn btn-soft btn-sm" data-action="openRoutines">＋ 루틴 추가·편집</button>' +
      '</section>';
  }
  function homeHTML() {
    var u = APP.activeUser(), key = APP.profile, now = new Date();
    var g = greetingFor(key, now);
    return '<div class="hero">' +
        '<div class="hero-text"><p class="hero-date">' + APP.fmtDate(now) + '</p><h1 class="hero-title">' + esc(g.title) + '</h1><p class="hero-sub">' + esc(g.sub) + '</p></div>' +
        '<div class="hero-art" aria-hidden="true">' + ART.avatar(key, u.avatar) + '</div>' +
      '</div>' +
      weeklyBoardHTML(key) +
      todayEnglishCard(u) +
      todayRoutineCard(u) +
      '<button class="btn btn-ghost settings-link" data-action="openSettings">⚙️ 세온 설정</button>';
  }

  /* ── 영어 탭 ─────────────────────────────── */
  function wordCardHTML(item, extraCls, badge) {
    var text = esc(item.en);
    return '<article class="word-card ' + (extraCls || '') + '">' +
      (badge ? '<span class="talk-badge">' + badge + '</span>' : '') +
      '<div class="w-top"><span class="w-en" lang="en">' + text + '</span><span class="w-ko">' + esc(item.ko) + '</span></div>' +
      '<div class="w-pron">발음 <b>[' + esc(item.pron) + ']</b></div>' +
      '<div class="listen-row">' +
        '<button class="btn-listen" data-action="speak" data-text="' + text + '" data-rate="0.95" aria-label="' + text + ' 보통 속도로 듣기">🔊 보통 듣기</button>' +
        '<button class="btn-listen slow" data-action="speak" data-text="' + text + '" data-rate="0.65" aria-label="' + text + ' 천천히 듣기">🐢 천천히 듣기</button>' +
      '</div></article>';
  }
  function quizCardHTML(q, qi, locked) {
    var ans = APP.study.answers[qi];
    var show = locked ? true : (ans !== null);
    var chosen = locked ? q.answer : ans;
    var opts = q.options.map(function (opt, oi) {
      var cls = 'q-opt', mark = String.fromCharCode(65 + oi);
      if (show) {
        if (oi === q.answer) { cls += ' ok'; mark = '✓'; }
        else if (oi === chosen) { cls += ' bad'; mark = '✕'; }
      }
      return '<button class="' + cls + '" data-action="answer" data-q="' + qi + '" data-i="' + oi + '"' + (show ? ' disabled' : '') + '>' +
        '<span class="q-mark">' + mark + '</span><span>' + esc(opt) + '</span></button>';
    }).join('');
    var feed = '';
    if (show) {
      var ok = locked ? true : (ans === q.answer);
      if (locked) feed = '<p class="q-feed ok">오늘 푼 문제예요. 정답은 ‘' + esc(q.options[q.answer]) + '’</p>';
      else if (ok) feed = '<p class="q-feed ok">정답이에요! 👍</p>';
      else feed = '<p class="q-feed bad">괜찮아요! 정답은 ‘' + esc(q.options[q.answer]) + '’예요. 한 번 더 들어 보면 금방 기억나요 😊</p>';
    }
    return '<article class="quiz-card"><p class="q-num">퀴즈 ' + (qi + 1) + '</p><p class="q-text">' + esc(q.prompt) + '</p>' +
      '<div class="q-opts">' + opts + '</div>' + feed + '</article>';
  }
  function finishHTML(u, day, locked, reviewing, allDone) {
    var todayDay = APP.todayStudyDay(u);
    if (allDone && !locked) {
      return '<div class="finish-wrap"><div class="done-strip">🎉 70일차를 모두 마쳤어요! 다른 날을 골라 복습해 보세요.</div>' +
        '<button class="btn btn-ghost" data-action="goHome">🏡 홈으로 돌아가기</button></div>';
    }
    if (reviewing) {
      return '<div class="finish-wrap"><div class="sheet-note">복습 중이에요. 별은 오늘의 영어(' + todayDay + '일차)를 마치면 받을 수 있어요.</div>' +
        '<button class="btn btn-primary" data-action="backToToday">오늘의 영어(' + todayDay + '일차) 하러 가기</button></div>';
    }
    if (locked) {
      return '<div class="finish-wrap"><div class="done-strip">✅ 오늘의 영어를 마쳤어요! 내일 다시 만나요 🌙</div>' +
        '<button class="btn btn-ghost" data-action="goGarden">🌷 정원 구경 가기</button>' +
        '<button class="btn btn-ghost" data-action="goHome">🏡 홈으로</button></div>';
    }
    return '<div class="finish-wrap"><button class="btn btn-primary" data-action="finishStudy">오늘 공부 마치기 · ⭐+' + P.STUDY_REWARD + '</button>' +
      '<p class="tiny-note">퀴즈 두 문제를 다 맞히면 보너스 별 ⭐+' + P.QUIZ_PERFECT_BONUS + '도 받아요</p></div>';
  }
  function celebrateHTML() {
    var c = APP.celebrate; if (!c) return '';
    return '<section class="celebrate" role="status"><div class="c-stars">⭐✨⭐</div><h2>' + c.day + '일차 완료! ' + esc(c.title) + '</h2>' +
      '<p>별 ' + c.stars + '개' + (c.bonus ? ' + 만점 보너스 ' + c.bonus + '개' : '') + '를 모았어요. 내일도 가볍게 와요!</p></section>';
  }
  function studyHTML() {
    var u = APP.activeUser();
    APP.ensureStudy();
    var day = APP.study.day, entry = CUR[day - 1];
    var todayDay = APP.todayStudyDay(u), allDone = APP.allDone(u), studiedToday = APP.studiedToday(u);
    var reviewing = !allDone && day !== todayDay;
    var locked = (!allDone && day === todayDay && studiedToday);
    var qs = APP.buildQuiz(entry, day);
    var html = '';
    if (APP.celebrate && day === APP.celebrate.day) html += celebrateHTML();
    html += '<div class="study-banner"><div class="sb-top">📖 ' + (reviewing ? '복습' : '오늘의 영어') + ' · ' + day + '일차</div>' +
      '<h1>' + esc(entry.title) + '</h1><p>' + esc(entry.topic) + ' · ' + (reviewing ? '들은 내용을 다시 확인해 보세요' : (locked ? '오늘 몫을 마쳤어요' : '오늘 완료하면 ⭐ ' + P.STUDY_REWARD + '개')) + '</p></div>';
    var doneNums = Object.keys(u.study.done).map(Number).sort(function (a, b) { return b - a; });
    var opts = '';
    if (!allDone) opts += '<option value="' + todayDay + '"' + (day === todayDay ? ' selected' : '') + '>오늘의 영어 · ' + todayDay + '일차</option>';
    doneNums.forEach(function (n) {
      if (!CUR[n - 1]) return;
      if (!allDone && n === todayDay) return;
      opts += '<option value="' + n + '"' + (n === day ? ' selected' : '') + '>' + n + '일차 · ' + esc(CUR[n - 1].title) + ' (복습)</option>';
    });
    html += '<div class="card"><div class="review-row"><label for="studyDaySel">다른 날 복습하기</label></div><select id="studyDaySel" class="field">' + opts + '</select></div>';
    html += '<section class="lesson-sec"><div class="sec-head"><span class="emoji">🔤</span><h2>기초 단어</h2><span class="count">' + entry.words.length + '개</span></div>';
    entry.words.forEach(function (w) { html += wordCardHTML(w); });
    html += '</section>';
    html += '<section class="lesson-sec"><div class="sec-head"><span class="emoji">💬</span><h2>생활 숙어</h2></div>' + wordCardHTML(entry.idiom, 'idiom-card') + '</section>';
    html += '<section class="lesson-sec"><div class="sec-head"><span class="emoji">🗣️</span><h2>짧은 회화</h2><span class="count">2문장</span></div>';
    entry.talk.forEach(function (t, i) { html += wordCardHTML(t, 'talk-card', '회화 ' + (i + 1)); });
    html += '</section>';
    html += '<section class="lesson-sec" id="quizSec"><div class="sec-head"><span class="emoji">✨</span><h2>가벼운 퀴즈</h2><span class="count">2문제</span></div>';
    qs.forEach(function (q, qi) { html += quizCardHTML(q, qi, locked); });
    html += '</section>';
    html += finishHTML(u, day, locked, reviewing, allDone);
    return html;
  }

  /* ── 정원 탭 + 미니룸 장면 ───────────────── */
  function themeName() { var it = P.getGardenItem(APP.activeTheme()); return it ? it.name : '아침 정원'; }
  function gardenSummaryText() {
    var g = APP.state.garden, n = 0;
    for (var s in g.placed) if (g.placed[s]) n++;
    return '정원에 ' + n + '개 놓음 · 보관함 ' + g.inventory.length + '개';
  }
  function roamerHTML(key, avatar, cls, label) {
    return '<div class="g-roam ' + cls + '" data-roamer="' + key + '" role="button" tabindex="0" aria-label="' + label + '">' +
      '<span class="g-bubble" aria-hidden="true"></span>' +
      '<span class="g-flip">' + ART.avatar(key, avatar) + '</span></div>';
  }
  function petRoamerHTML(slot, item) {
    return '<div class="g-roam pet' + (item.fly ? ' fly' : '') + '" data-roamer="' + slot + '" data-pet="' + item.id + '" role="button" tabindex="0" aria-label="' + esc(item.name) + ' 펫">' +
      '<span class="g-bubble" aria-hidden="true"></span>' +
      '<span class="g-flip">' + ART.pet(item.id) + '</span></div>';
  }
  function gardenSceneHTML(interactive) {
    var g = APP.state.garden;
    var html = '<div class="garden-scene" id="gardenScene" data-theme="' + APP.activeTheme() + '" aria-label="우리 가족 정원">';
    html += '<div class="g-bg">' + ART.bg(APP.activeTheme()) + '</div>';
    ['path', 'big1', 'big2', 'mid1', 'mid2', 'mid3', 'front1', 'front2'].forEach(function (slot) {
      var e = g.placed[slot]; if (!e) return;
      var item = P.getGardenItem(e.id); if (!item) return;
      if (interactive) {
        html += '<button class="g-slot ' + slot + '" data-action="slotTap" data-slot="' + slot + '" aria-label="' + esc(item.name) + ' · ' + P.SLOT_LABEL[slot] + '">' + ART.item(e.id) + '</button>';
      } else {
        html += '<div class="g-slot ' + slot + '">' + ART.item(e.id) + '</div>';
      }
    });
    html += roamerHTML('mom', APP.state.users.mom.avatar, 'g-av', '엄마 미니미');
    html += roamerHTML('dad', APP.state.users.dad.avatar, 'g-av', '아빠 미니미');
    ['pet1', 'pet2'].forEach(function (slot) {
      var e = g.placed[slot]; if (!e) return;
      var item = P.getGardenItem(e.id); if (!item) return;
      html += petRoamerHTML(slot, item);
    });
    if (interactive && !Object.keys(g.placed).length) {
      html += '<div class="garden-empty">정원 가게에서 꽃과 친구들을 데려와 보세요</div>';
    }
    html += '</div>';
    return html;
  }
  function gardenHTML() {
    return '<section>' +
      '<div class="sec-head"><span class="emoji">🌷</span><h2>우리 가족 정원</h2><span class="aside">' + esc(themeName()) + '</span></div>' +
      gardenSceneHTML(true) +
      '<div class="garden-actions"><button class="btn btn-primary" data-action="openShop">🛍️ 정원 가게</button><button class="btn btn-ghost" data-action="openInventory">🧺 보관함</button></div>' +
      '<p class="garden-tip">정원 속 아이템을 누르면 자리를 옮기거나 보관할 수 있어요. 미니미와 펫은 정원을 신나게 돌아다녀요!</p>' +
      '</section>';
  }

  /* ── 꾸미기 탭 ───────────────────────────── */
  function avatarHTML() {
    var u = APP.activeUser(), key = APP.profile, cat = APP.avCat;
    var items = P.AVATAR_ITEMS.filter(function (it) { return it.cat === cat; });
    var cards = items.map(function (it) {
      var owned = APP.isAvatarOwned(u, it);
      var val = (it.id === 'hat_none' || it.id === 'glasses_none' || it.id === 'prop_none') ? '' : it.id;
      var wearing = (u.avatar[cat] || '') === val;
      var prev = {}; for (var k in u.avatar) prev[k] = u.avatar[k]; prev[cat] = val;
      var sub = wearing ? '지금 입고 있어요' : (owned ? '내가 가진 아이템' : it.desc);
      var btn;
      if (wearing) btn = '<button class="btn btn-ghost btn-sm av-btn" disabled>입고 있어요 ✓</button>';
      else if (owned) btn = '<button class="btn btn-primary btn-sm av-btn" data-action="avatarPick" data-id="' + it.id + '">입어보기</button>';
      else if (u.stars >= it.price) btn = '<button class="btn btn-amber btn-sm av-btn" data-action="avatarPick" data-id="' + it.id + '">⭐ ' + it.price + ' · 사서 입기</button>';
      else btn = '<button class="btn btn-sm av-btn" disabled>별 ' + (it.price - u.stars) + '개 더 필요</button>';
      return '<div class="av-item' + (wearing ? ' wearing' : '') + '"><div class="av-item-art">' + ART.avatar(key, prev) + '</div>' +
        '<b class="av-item-name">' + esc(it.name) + '</b><span class="av-item-sub">' + esc(sub) + '</span>' + btn + '</div>';
    }).join('');
    var tabs = P.AVATAR_CATS.map(function (c) {
      return '<button class="cat-tab' + (c.id === cat ? ' on' : '') + '" data-action="avCat" data-cat="' + c.id + '">' + c.icon + ' ' + c.label + '</button>';
    }).join('');
    return '<section class="card av-stage"><div class="av-stage-art">' + ART.avatar(key, u.avatar) + '</div>' +
      '<div class="av-stage-info"><h2>' + esc(u.name) + '의 미니미</h2><p>별 <b>⭐ ' + u.stars + '</b>개로 머리·표정·옷·모자·안경·소품을 바꿔 보세요.</p></div></section>' +
      '<div class="cat-tabs">' + tabs + '</div>' +
      '<div class="av-grid">' + cards + '</div>' +
      '<p class="garden-tip">아이템을 사면 바로 입어 볼 수 있고, 언제든 다시 갈아입을 수 있어요.</p>';
  }

  /* ── 자녀 확인(관리자) ───────────────────── */
  function last7StudyCount(u) {
    var set = {}, n = 0;
    for (var i = 0; i < 7; i++) { var dk = APP.dateKey(APP.addDays(new Date(), -i)); if (!set[dk]) { set[dk] = 1; } }
    for (var k in u.study.done) { var d = u.study.done[k] && u.study.done[k].date; if (d && set[d]) n++; }
    return n;
  }
  function shortDate(dk) { var p = String(dk).split('-'); return (+p[1]) + '/' + (+p[2]); }
  function adminParentCard(key, u) {
    var qs = APP.quizStats(u), streak = APP.streakNow(u), dc = APP.doneCount(u);
    var lastEntry = dc ? CUR[Math.min(dc, CUR.length) - 1] : null;
    var act = APP.activityDates(u), studiedDates = {};
    for (var k in u.study.done) { var dd = u.study.done[k] && u.study.done[k].date; if (dd) studiedDates[dd] = 1; }
    var dots = '';
    for (var i = 6; i >= 0; i--) {
      var dt = APP.addDays(new Date(), -i), dk = APP.dateKey(dt);
      var cls = studiedDates[dk] ? 'study' : (act[dk] ? 'act' : '');
      dots += '<div class="day-dot">' + APP.WD_LABEL[dt.getDay()] + '<div class="dd ' + cls + '">' + (studiedDates[dk] ? '✓' : (act[dk] ? '·' : '')) + '</div></div>';
    }
    var rates = APP.weekdayRates(u);
    var wd = rates.map(function (r) {
      return '<div class="wd-row"><span class="wd-name">' + r.label + '</span><div class="wd-track"><div class="wd-fill" style="width:' + (r.pct === null ? 0 : r.pct) + '%"></div></div><span class="wd-pct">' + (r.pct === null ? '–' : r.pct + '%') + '</span></div>';
    }).join('');
    var acts = APP.recentActivity(u);
    var actHtml = acts.length ? '<ul class="act-list">' + acts.map(function (a) { return '<li><b>' + esc(shortDate(a.date)) + '</b><span>' + esc(a.text) + '</span></li>'; }).join('') + '</ul>' : '<p class="rt-empty" style="margin:0">아직 기록이 없어요.</p>';
    var ts = APP.todayRoutineStats(u);
    return '<section class="card admin-card">' +
      '<div class="a-head"><div class="a-av">' + ART.avatar(key, u.avatar) + '</div>' +
        '<div class="a-name"><h2>' + esc(u.name) + '</h2><p>보유 별 ⭐ ' + u.stars + ' · 연속 출석 🔥 ' + streak + '일 (최고 ' + (u.streak.best || 0) + '일)</p></div></div>' +
      '<div class="stat-grid">' +
        '<div class="stat-tile"><div class="st-label">최근 7일 공부</div><div class="st-val">' + last7StudyCount(u) + '일 <small>/ 7일</small></div></div>' +
        '<div class="stat-tile"><div class="st-label">전체 학습일</div><div class="st-val">' + dc + '일 <small>/ 70일</small></div></div>' +
        '<div class="stat-tile"><div class="st-label">퀴즈 정답률</div><div class="st-val">' + (qs.pct === null ? '–' : qs.pct + '%') + ' <small>' + (qs.total ? qs.correct + '/' + qs.total + '문제' : '기록 없음') + '</small></div></div>' +
        '<div class="stat-tile"><div class="st-label">이번 주 모은 별</div><div class="st-val">⭐ ' + APP.weekStars(u) + '</div></div>' +
      '</div>' +
      '<div class="mini-title">완료한 일차</div>' +
      '<p class="sheet-note" style="margin:0 0 6px">' + (dc ? ('1~' + dc + '일차 완료 · 최근 ' + dc + '일차 · ' + esc(lastEntry.topic) + ' / ' + esc(lastEntry.title)) : '아직 완료한 일차가 없어요') + '</p>' +
      '<div class="day-dots" aria-label="최근 7일">' + dots + '</div>' +
      '<div class="mini-title">요일별 루틴 달성률 <small style="font-weight:700;color:var(--ink3)">(최근 4주)</small></div>' +
      '<div class="wd-bars">' + wd + '</div>' +
      '<div class="mini-title">꾸미기 현황</div>' +
      '<p class="sheet-note" style="margin:0 0 6px">아바타 아이템 ' + APP.userAvatarOwnedCount(key) + '개 · 정원 아이템 ' + APP.userGardenOwnedCount(key) + '개 · 오늘 공부 ' + (APP.studiedToday(u) ? '완료 ✓' : '아직') + ' · 오늘 루틴 ' + (ts.total ? ts.done + '/' + ts.total : '없음') + '</p>' +
      '<div class="mini-title">최근 활동</div>' + actHtml +
      '</section>';
  }
  function adminHTML() {
    var mom = APP.state.users.mom, dad = APP.state.users.dad;
    var conn = Sync.isConnected();
    var syncInfo = conn ? ('🔄 ' + esc(APP.syncStatusText())) : '이 기기의 기록만 보고 있어요. ⚙️ 세온 설정에서 연결하면 두 분의 최신 기록을 받아요.';
    var html = '<section class="card admin-intro"><h1>👀 자녀 확인</h1><p>엄마·아빠의 영어 공부와 루틴, 정원 기록을 한눈에 볼 수 있어요.</p>' +
      '<div class="sync-line">' + syncInfo + '</div>' +
      '<div class="btn-row" style="margin-top:10px">' +
        (conn ? '<button class="btn btn-ghost btn-sm" data-action="settingsSync">🔄 지금 맞추기</button>' : '') +
        '<button class="btn btn-ghost btn-sm" data-action="openSettings">⚙️ 세온 설정</button>' +
      '</div></section>';
    html += adminParentCard('mom', mom) + adminParentCard('dad', dad);
    html += '<section class="card admin-garden"><div class="sec-head"><span class="emoji">🌷</span><h2>우리 가족 정원</h2><span class="aside">' + esc(themeName()) + '</span></div>' +
      gardenSceneHTML(false) + '<p class="garden-tip">' + esc(gardenSummaryText()) + ' · 아이템은 두 분이 모은 별로 함께 꾸며요.</p></section>';
    return html;
  }

  /* ── 바텀 내비 & 전체 렌더 ───────────────── */
  var TABS = [
    { id: 'home', icon: '🏠', label: '오늘' }, { id: 'study', icon: '📖', label: '영어' },
    { id: 'garden', icon: '🌷', label: '정원' }, { id: 'avatar', icon: '🎨', label: '꾸미기' }
  ];
  function bottomNavHTML() {
    return '<nav class="bottom-nav" aria-label="주요 메뉴">' + TABS.map(function (t) {
      return '<button class="nav-btn' + (APP.tab === t.id ? ' on' : '') + '" data-action="tab" data-tab="' + t.id + '"' + (APP.tab === t.id ? ' aria-current="page"' : '') + '><span class="nav-ico" aria-hidden="true">' + t.icon + '</span>' + t.label + '</button>';
    }).join('') + '</nav>';
  }
  function tabHTML() {
    if (APP.profile === 'admin') return adminHTML();
    if (APP.tab === 'study') return studyHTML();
    if (APP.tab === 'garden') return gardenHTML();
    if (APP.tab === 'avatar') return avatarHTML();
    return homeHTML();
  }
  APP.renderApp = function (opts) {
    opts = opts || {};
    var root = $('app'); if (!root) return;
    var scrollY = opts.keepScroll ? (window.scrollY || window.pageYOffset || 0) : null;
    if (!APP.profile) {
      root.className = 'no-nav';
      root.innerHTML = welcomeHTML();
      return;
    }
    var html = headerHTML() + profileBarHTML();
    var isAdmin = APP.profile === 'admin';
    if (isAdmin) {
      root.className = 'no-nav';
      html += '<main id="main">' + adminHTML() + '</main>';
    } else {
      root.className = '';
      html += '<main id="main">' + tabHTML() + '</main>' + bottomNavHTML();
    }
    root.innerHTML = html;
    if (scrollY !== null) window.scrollTo(0, scrollY);
    startRoam();
  };

  /* ── 바텀시트 ────────────────────────────── */
  function sheetHead(title) {
    return '<div class="sheet-head"><h3>' + title + '</h3><button class="sheet-close" data-action="closeSheet" aria-label="닫기">✕</button></div>';
  }
  function footClose() { return '<div class="form-foot"><button class="btn btn-ghost" data-action="closeSheet">닫기</button></div>'; }
  function sheetRoutinesHTML() {
    var u = APP.activeUser(); if (!u) return '';
    var rows = u.routines.map(function (r) {
      var dtext = r.days.length === 7 ? '매일' : r.days.map(function (d) { return APP.WD_LABEL[d]; }).join('·');
      return '<div class="rt-manage-row"><span class="rm-ico" aria-hidden="true">' + esc(r.icon) + '</span>' +
        '<div class="rm-main"><div class="rm-name">' + esc(r.name) + '</div><div class="rm-days">' + esc(dtext || '요일 없음') + '</div></div>' +
        '<div class="rm-btns"><button class="icon-btn" data-action="rtEdit" data-id="' + esc(r.id) + '" aria-label="' + esc(r.name) + ' 고치기">✏️</button>' +
        '<button class="icon-btn danger" data-action="rtDelete" data-id="' + esc(r.id) + '" aria-label="' + esc(r.name) + ' 지우기">🗑️</button></div></div>';
    }).join('');
    return sheetHead('✅ 루틴 추가·편집') +
      '<p class="sheet-note">요일마다 해야 할 일을 자유롭게 만들고 고칠 수 있어요. 하나 마칠 때마다 ⭐ 별 1개!</p>' +
      (u.routines.length ? '<div class="rt-manage">' + rows + '</div>' : '<p class="rt-empty">아직 루틴이 없어요. 아래 버튼으로 첫 루틴을 만들어 보세요.</p>') +
      '<button class="btn btn-primary" data-action="rtAdd">＋ 새 루틴 추가</button>' +
      footClose();
  }
  function sheetRoutineFormHTML() {
    var f = APP.routineForm; if (!f) return '';
    var icons = P.ROUTINE_ICONS.map(function (ic) {
      return '<button class="ico-pick' + (f.icon === ic ? ' on' : '') + '" data-action="rtPickIcon" data-icon="' + ic + '" aria-label="아이콘 ' + ic + '">' + ic + '</button>';
    }).join('');
    var days = P.WEEKDAYS.map(function (w) {
      return '<button class="wd-pick' + (f.days.indexOf(w.d) >= 0 ? ' on' : '') + '" data-action="rtToggleDay" data-day="' + w.d + '" aria-pressed="' + (f.days.indexOf(w.d) >= 0 ? 'true' : 'false') + '">' + w.label + '</button>';
    }).join('');
    return sheetHead(f.id ? '✏️ 루틴 고치기' : '＋ 새 루틴') +
      '<label class="field-label" for="rtName">루틴 이름</label>' +
      '<input class="field" id="rtName" type="text" maxlength="24" autocomplete="off" placeholder="예) 저녁 산책 20분" value="' + esc(f.name) + '">' +
      '<span class="field-label">아이콘</span><div class="ico-picker">' + icons + '</div>' +
      '<span class="field-label">반복할 요일 <span>여러 개 고를 수 있어요</span></span>' +
      '<div class="wd-picker">' + days + '</div>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="rtCancel">취소</button><button class="btn btn-primary btn-sm" data-action="rtSave">저장</button></div>';
  }
  function sheetShopHTML() {
    var u = APP.activeUser(); if (!u) return '';
    var cat = APP.shopCat || 'flower';
    var items = P.GARDEN_ITEMS.filter(function (it) { return it.cat === cat; });
    var cards = items.map(function (it) {
      var st = APP.itemState(it), can = u.stars >= it.price;
      var art = it.slot === 'theme' ? '<div class="shop-art theme">' + ART.bg(it.id) + '</div>' : '<div class="shop-art">' + ART.item(it.id) + '</div>';
      var status = '';
      if (st.where === 'theme') status = '<div class="owned-tag">✓ 지금 배경이에요</div>';
      else if (st.where === 'placed') status = '<div class="owned-tag">✓ 정원에 ' + st.count + '개 있어요</div>';
      else if (st.where === 'inventory') status = '<div class="owned-tag">🧺 보관함에 ' + st.count + '개 있어요</div>';
      var btn;
      if (it.price === 0) btn = '<button class="btn btn-ghost btn-sm shop-buy" disabled>기본 아이템</button>';
      else if (can) btn = '<button class="btn btn-amber btn-sm shop-buy" data-action="buyItem" data-id="' + it.id + '">⭐ ' + it.price + ' · 사기</button>';
      else btn = '<button class="btn btn-sm shop-buy" disabled>별 ' + (it.price - u.stars) + '개 더 필요</button>';
      return '<div class="shop-card">' + art + '<b class="shop-name">' + esc(it.name) + '</b><span class="shop-desc">' + esc(it.desc) + '</span>' + status + btn + '</div>';
    }).join('');
    var tabs = P.GARDEN_CATS.map(function (c) {
      return '<button class="cat-tab' + (c.id === cat ? ' on' : '') + '" data-action="shopCat" data-cat="' + c.id + '">' + c.icon + ' ' + c.label + '</button>';
    }).join('');
    return sheetHead('🛍️ 정원 가게') +
      '<div class="wallet-line">' + esc(u.name) + '의 별 <b>⭐ ' + u.stars + '</b><span>· 산 아이템은 우리 가족 정원에 놓여요</span></div>' +
      '<div class="cat-tabs">' + tabs + '</div>' +
      '<div class="shop-grid">' + cards + '</div>';
  }
  function sheetSpotPickHTML() {
    var sh = APP.sheet, item = P.getGardenItem(sh.itemId); if (!item) return '';
    var g = APP.state.garden;
    var slots = item.slot === 'theme' ? ['theme'] : (P.SLOT_IDS[item.slot] || []);
    var rows = slots.map(function (s) {
      var cur = (s === 'theme') ? g.theme : g.placed[s];
      var curItem = cur ? P.getGardenItem(cur.id) : null;
      var here = (sh.fromSlot && sh.fromSlot === s);
      var sub = here ? '지금 이 자리예요' : (curItem ? ('지금 ' + curItem.name + ' → 바꾸면 보관함으로 가요') : '비어 있어요');
      return '<button class="spot-btn' + (here ? ' here' : '') + '" data-action="placeAt" data-slot="' + s + '"' + (here ? ' disabled' : '') + '>' +
        '<span class="sp-art">' + (curItem && s !== 'theme' ? ART.item(curItem.id) : '') + '</span>' +
        '<span class="sp-main">' + esc(P.SLOT_LABEL[s]) + '<br><span class="sp-sub">' + esc(sub) + '</span></span></button>';
    }).join('');
    return sheetHead('어디에 놓을까요?') +
      '<div class="detail-art">' + ART.item(item.id) + '</div>' +
      '<p class="detail-name">' + esc(item.name) + '</p>' +
      '<p class="detail-desc">' + esc(item.desc) + '</p>' +
      '<div class="spot-list">' + rows + '</div>' +
      '<div class="form-foot"><button class="btn btn-ghost" data-action="closeSheet">취소</button></div>';
  }
  function sheetItemDetailHTML() {
    var sh = APP.sheet, slot = sh.slot, g = APP.state.garden, e = g.placed[slot]; if (!e) return '';
    var item = P.getGardenItem(e.id);
    return sheetHead('정원 아이템') +
      '<div class="detail-art">' + ART.item(item.id) + '</div>' +
      '<p class="detail-name">' + esc(item.name) + '</p>' +
      '<p class="detail-desc">' + esc(item.desc) + '</p>' +
      '<p class="detail-by">' + esc(P.SLOT_LABEL[slot]) + ' · ' + (e.by === 'dad' ? '아빠' : '엄마') + '가 샀어요</p>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="moveItem" data-slot="' + slot + '">↔ 다른 자리로</button>' +
      '<button class="btn btn-ghost btn-sm" data-action="removeItem" data-slot="' + slot + '">🧺 보관함에 넣기</button></div>' +
      footClose();
  }
  function sheetInventoryHTML() {
    var g = APP.state.garden;
    if (!g.inventory.length) return sheetHead('🧺 보관함') + '<p class="rt-empty">보관함이 비어 있어요. 정원에 놓지 않은 아이템이 여기에 모여요.</p>' + footClose();
    var rows = g.inventory.map(function (e, i) {
      var item = P.getGardenItem(e.id);
      return '<div class="rt-manage-row"><span class="sp-art" style="width:44px;flex:none">' + (item.slot === 'theme' ? '' : ART.item(item.id)) + '</span>' +
        '<div class="rm-main"><div class="rm-name">' + esc(item.name) + '</div><div class="rm-days">' + (e.by === 'dad' ? '아빠' : '엄마') + '가 샀어요</div></div>' +
        '<div class="rm-btns"><button class="btn btn-soft btn-sm" style="width:auto" data-action="invPlace" data-idx="' + i + '">놓기</button></div></div>';
    }).join('');
    return sheetHead('🧺 보관함') + '<div class="rt-manage">' + rows + '</div>' + footClose();
  }
  function sheetSettingsHTML() {
    var conn = Sync.isConnected(), last = Sync.getLast(), err = Sync.getError();
    var rows =
      '<div class="set-row"><span>연결 상태</span><b class="' + (conn ? 'ok' : '') + '">' + (conn ? '연결됨' : '연결 안 됨 · 이 기기에만 저장') + '</b></div>' +
      '<div class="set-row"><span>저장소</span><b>' + esc(Sync.getRepo()) + '</b></div>' +
      '<div class="set-row"><span>파일</span><b>' + esc(Sync.FILE_PATH) + '</b></div>' +
      (conn ? '<div class="set-row"><span>마지막 확인</span><b>' + (last ? esc(APP.timeAgo(last)) : '–') + '</b></div>' : '') +
      (err ? '<div class="set-row"><span>최근 오류</span><b class="err">' + esc(err) + '</b></div>' : '');
    return sheetHead('⚙️ 세온 설정') +
      '<p class="sheet-note">세온 님만 쓰는 비밀 연결 설정이에요. 부모님께는 보이지 않아도 괜찮아요.</p>' +
      '<div class="set-status">' + rows + '</div>' +
      '<label class="field-label" for="setToken">' + (conn ? '토큰 바꾸기' : 'GitHub 토큰') + ' <span>이 기기에만 저장돼요</span></label>' +
      '<input class="field" id="setToken" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + (conn ? '바꿀 때만 새 토큰을 붙여넣어요' : 'github_pat_…') + '">' +
      '<label class="field-label" for="setRepo">저장소</label>' +
      '<input class="field" id="setRepo" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="lokid8191-svg/task-private-data" value="' + esc(Sync.getRepo()) + '">' +
      '<p class="field-help">GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens 에서 저장소 <b>task-private-data</b>에 <b>Contents: Read and write</b> 권한으로 만든 토큰을 붙여넣으세요. 파일은 이 저장소의 parents/parents-data.json 한 곳만 씁니다.</p>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="settingsSync">🔄 지금 맞추기</button><button class="btn btn-primary btn-sm" data-action="settingsSave">' + (conn ? '연결 저장' : '연결하기') + '</button></div>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="settingsClear">연결 해제</button><button class="btn btn-ghost btn-sm" data-action="closeSheet">닫기</button></div>';
  }
  function sheetConfirmHTML() {
    var c = APP.confirm; if (!c) return '';
    return sheetHead(esc(c.title)) + '<p class="sheet-note amber">' + c.msg + '</p>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="confirmNo">아니요</button><button class="btn btn-amber btn-sm" data-action="confirmYes">' + esc(c.yes || '네') + '</button></div>';
  }
  APP.renderSheet = function (opts) {
    var wrap = $('sheetWrap'), body = $('sheetBody'); if (!wrap || !body) return;
    if (!APP.sheet) { wrap.classList.add('hidden'); wrap.setAttribute('aria-hidden', 'true'); body.innerHTML = ''; return; }
    if (opts && opts.quiet) {
      if (isTyping()) return;
    }
    var html = '';
    switch (APP.sheet.type) {
      case 'routines': html = sheetRoutinesHTML(); break;
      case 'routineForm': html = sheetRoutineFormHTML(); break;
      case 'shop': html = sheetShopHTML(); break;
      case 'spotpick': html = sheetSpotPickHTML(); break;
      case 'itemDetail': html = sheetItemDetailHTML(); break;
      case 'inventory': html = sheetInventoryHTML(); break;
      case 'settings': html = sheetSettingsHTML(); break;
      case 'confirm': html = sheetConfirmHTML(); break;
    }
    body.innerHTML = html;
    wrap.classList.remove('hidden'); wrap.setAttribute('aria-hidden', 'false');
    var sheetEl = body.closest('.sheet'); if (sheetEl) sheetEl.scrollTop = 0;
  };

  /* ── 정원 산책 애니메이션 (아바타·펫이 돌아다님) ── */
  var roam = {};
  var roamRaf = 0;
  var ZONES = {
    avatar: { x1: 6, x2: 71, y1: 48, y2: 60 },
    pet: { x1: 8, x2: 74, y1: 66, y2: 77 },
    fly: { x1: 10, x2: 72, y1: 24, y2: 42 }
  };
  var ROAM_PHRASES = {
    mom: ['♡', '🎵', '꽃이 참 예뻐~', '산책 좋아!', '오늘도 화이팅!', '🍀', '바람이 좋다~'],
    dad: ['♡', '🎶', '날씨 좋네!', '기분 좋아~', '💪', '🌱', '커피 한 잔?'],
    pet_dog: ['멍! 멍!', '♡', '♪', '꼬리 흔들~'],
    pet_cat: ['야옹~', '♡', 'zzz...', '♪'],
    pet_rabbit: ['깡충!', '♡', '♪', '🥕'],
    pet_chick: ['삐약!', '♡', '♪', '🐛'],
    pet_squirrel: ['도토리 발견!', '♡', '♪', '🌰'],
    pet_butterfly: ['훨훨~', '♡', '✨', '♪']
  };
  function randIn(a, b) { return a + Math.random() * (b - a); }
  function newRoamState(key, petId) {
    var item = petId ? P.getGardenItem(petId) : null;
    var kind = item ? (item.fly ? 'fly' : 'pet') : 'avatar';
    var z = ZONES[kind];
    var x = kind === 'avatar' ? (key === 'mom' ? z.x1 + 0.22 * (z.x2 - z.x1) : z.x1 + 0.66 * (z.x2 - z.x1)) : randIn(z.x1, z.x2);
    var y = kind === 'avatar' ? z.y1 + 0.45 * (z.y2 - z.y1) : randIn(z.y1, z.y2);
    return {
      key: key, petId: petId, kind: kind, zone: z, x: x, y: y, tx: x, ty: y,
      dir: key === 'dad' ? -1 : 1, pauseUntil: performance.now() + randIn(500, 2000),
      bubbleUntil: 0, el: null, bubble: null
    };
  }
  function phrasesFor(st) { return (st.kind === 'avatar' ? ROAM_PHRASES[st.key] : ROAM_PHRASES[st.petId]) || ['♡', '♪', '✨']; }
  function pickTarget(st) {
    for (var attempt = 0; attempt < 5; attempt++) {
      st.tx = randIn(st.zone.x1, st.zone.x2);
      st.ty = randIn(st.zone.y1, st.zone.y2);
      if (st.kind === 'avatar') {
        var other = roam[st.key === 'mom' ? 'dad' : 'mom'];
        if (other && Math.abs(other.x - st.tx) < 16 && Math.abs(other.y - st.ty) < 9) continue;
      }
      break;
    }
  }
  function showBubble(st, text, now, ms) {
    if (!st.bubble) return;
    st.bubble.textContent = text;
    if (st.el) st.el.classList.add('say');
    st.bubbleUntil = now + (ms || 2200);
  }
  function stepRoam(st, W, H, now, dt) {
    var speed = st.kind === 'avatar' ? 6.2 : (st.kind === 'fly' ? 11 : 8.6);
    var walking = false;
    if (st.el && st.el.classList.contains('say') && now > st.bubbleUntil) st.el.classList.remove('say');
    if (now >= st.pauseUntil) {
      var dx = st.tx - st.x, dy = st.ty - st.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var stepPct = speed * dt;
      if (dist <= Math.max(stepPct, 0.18)) {
        st.x = st.tx; st.y = st.ty;
        st.pauseUntil = now + randIn(1300, 3600);
        if (Math.random() < 0.62) {
          var list = phrasesFor(st);
          showBubble(st, list[Math.floor(Math.random() * list.length)], now, 2300);
        }
        pickTarget(st);
      } else {
        st.x += dx / dist * stepPct; st.y += dy / dist * stepPct;
        if (Math.abs(dx) > 0.4) st.dir = dx < 0 ? -1 : 1;
        walking = true;
      }
    }
    if (st.kind === 'fly' && walking) st.y += Math.sin(now / 240 + st.x) * 0.05;
    if (st.el) {
      st.el.style.transform = 'translate(' + (st.x * W / 100).toFixed(2) + 'px,' + (st.y * H / 100).toFixed(2) + 'px)';
      st.el.style.setProperty('--dir', String(st.dir));
      st.el.classList.toggle('walking', walking);
    }
  }
  function startRoam() {
    if (roamRaf) { cancelAnimationFrame(roamRaf); roamRaf = 0; }
    var scene = $('gardenScene'); if (!scene) return;
    var active = [];
    var els = scene.querySelectorAll('.g-roam');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], key = el.getAttribute('data-roamer'), petId = el.getAttribute('data-pet') || '';
      var st = roam[key];
      if (!st || st.petId !== petId) st = roam[key] = newRoamState(key, petId);
      st.el = el; st.bubble = el.querySelector('.g-bubble');
      if (!el.style.transform) {
        var W0 = scene.clientWidth, H0 = scene.clientHeight;
        el.style.transform = 'translate(' + (st.x * W0 / 100).toFixed(2) + 'px,' + (st.y * H0 / 100).toFixed(2) + 'px)';
        el.style.setProperty('--dir', String(st.dir));
      }
      active.push(st);
    }
    if (!active.length) return;
    var last = performance.now();
    function frame(now) {
      var sEl = $('gardenScene');
      if (!sEl || !sEl.isConnected) { roamRaf = 0; return; }
      roamRaf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var W = sEl.clientWidth, H = sEl.clientHeight;
      if (!W || !H) return;
      for (var j = 0; j < active.length; j++) {
        var st2 = active[j];
        if (!st2.el || !st2.el.isConnected) continue;
        stepRoam(st2, W, H, now, dt);
      }
    }
    roamRaf = requestAnimationFrame(frame);
  }
  function pokeRoamer(el) {
    var key = el.getAttribute('data-roamer'); var st = roam[key]; if (!st) return;
    st.el = el; st.bubble = el.querySelector('.g-bubble');
    var list = phrasesFor(st);
    var txt = list[Math.floor(Math.random() * list.length)];
    if (st.kind !== 'avatar' && Math.random() < 0.5) { var vibes = ['♡', '💕', '♪', '✨']; txt = vibes[Math.floor(Math.random() * 4)]; }
    showBubble(st, txt, performance.now(), 2000);
    st.pauseUntil = Math.max(st.pauseUntil, performance.now() + 900);
  }

  /* ── 이벤트 ──────────────────────────────── */
  function syncRoutineFormInput() {
    if (!APP.routineForm) return;
    var nameEl = $('rtName');
    if (nameEl) APP.routineForm.name = nameEl.value;
  }
  document.addEventListener('click', function (e) {
    var roamEl = e.target.closest ? e.target.closest('.g-roam') : null;
    if (roamEl && !(e.target.closest && e.target.closest('[data-action]'))) { pokeRoamer(roamEl); return; }
    var t = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!t) return;
    switch (t.getAttribute('data-action')) {
      case 'pickProfile': APP.setProfile(t.getAttribute('data-user')); break;
      case 'tab': APP.setTab(t.getAttribute('data-tab')); break;
      case 'goStudy': APP.setTab('study'); break;
      case 'goHome': APP.setTab('home'); break;
      case 'goGarden': APP.setTab('garden'); break;
      case 'speak': APP.speak(t.getAttribute('data-text'), parseFloat(t.getAttribute('data-rate')) || 0.95, t); break;
      case 'answer': APP.answerQuiz(Number(t.getAttribute('data-q')), Number(t.getAttribute('data-i'))); break;
      case 'finishStudy': APP.finishStudy(); break;
      case 'backToToday': APP.setReviewDay(0); break;
      case 'toggleRoutine': APP.toggleRoutine(t.getAttribute('data-id')); break;
      case 'openRoutines': APP.sheet = { type: 'routines' }; APP.renderSheet(); break;
      case 'rtAdd': APP.openRoutineForm(null); break;
      case 'rtEdit': APP.openRoutineForm(t.getAttribute('data-id')); break;
      case 'rtDelete': APP.askDeleteRoutine(t.getAttribute('data-id')); break;
      case 'rtPickIcon': syncRoutineFormInput(); if (APP.routineForm) APP.routineForm.icon = t.getAttribute('data-icon'); APP.renderSheet(); break;
      case 'rtToggleDay': {
        syncRoutineFormInput();
        var f = APP.routineForm, d = Number(t.getAttribute('data-day'));
        if (f) { var ix = f.days.indexOf(d); if (ix >= 0) f.days.splice(ix, 1); else f.days.push(d); }
        APP.renderSheet();
        break;
      }
      case 'rtSave': APP.saveRoutineForm(); break;
      case 'rtCancel': APP.routineForm = null; APP.sheet = { type: 'routines' }; APP.renderSheet(); break;
      case 'openShop': APP.sheet = { type: 'shop' }; APP.renderSheet(); break;
      case 'shopCat': APP.shopCat = t.getAttribute('data-cat'); APP.renderSheet(); break;
      case 'buyItem': APP.buyGardenItem(t.getAttribute('data-id')); break;
      case 'slotTap': APP.sheet = { type: 'itemDetail', slot: t.getAttribute('data-slot') }; APP.renderSheet(); break;
      case 'moveItem': {
        var sl = t.getAttribute('data-slot'), en = APP.state.garden.placed[sl];
        if (en) APP.openSpotPick({ id: en.id, by: en.by }, { fromSlot: sl });
        break;
      }
      case 'removeItem': APP.removeToInventory(t.getAttribute('data-slot')); break;
      case 'placeAt': APP.placeAt(t.getAttribute('data-slot')); break;
      case 'openInventory': APP.sheet = { type: 'inventory' }; APP.renderSheet(); break;
      case 'invPlace': APP.placeFromInventory(Number(t.getAttribute('data-idx'))); break;
      case 'avCat': APP.avCat = t.getAttribute('data-cat'); APP.renderApp({ keepScroll: true }); break;
      case 'avatarPick': APP.avatarPick(t.getAttribute('data-id')); break;
      case 'openSettings': APP.sheet = { type: 'settings' }; APP.renderSheet(); break;
      case 'settingsSave': APP.settingsSave(); break;
      case 'settingsSync': APP.syncRound(true); break;
      case 'settingsClear': APP.settingsClear(); break;
      case 'confirmYes': APP.confirmYes(); break;
      case 'confirmNo': APP.confirm = null; APP.sheet = APP.isParent() ? { type: 'routines' } : null; APP.renderSheet(); break;
      case 'closeSheet': APP.closeSheet(); break;
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'studyDaySel') APP.setReviewDay(e.target.value);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && APP.sheet) APP.closeSheet();
    if (e.key === 'Enter' && e.target && e.target.classList && e.target.classList.contains('g-roam')) pokeRoamer(e.target);
  });
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'rtName' && APP.routineForm) APP.routineForm.name = e.target.value;
  });

  APP.onSyncDone = function (result) {
    if (isTyping()) return;
    if (APP.renderApp) APP.renderApp({ keepScroll: true });
    if (APP.renderSheet) APP.renderSheet({ quiet: true });
    if (result && result.changed && !result.error && !result.manual) APP.toast('가족 기록을 새로 받았어요');
  };

  /* ── 시작 ────────────────────────────────── */
  function boot() {
    Sync.absorbHash();
    var q = new URLSearchParams(location.search);
    var qUser = q.get('user'), stored = '';
    try { stored = localStorage.getItem(APP.LS_PROFILE) || ''; } catch (e) {}
    if (['mom', 'dad', 'admin'].indexOf(qUser) >= 0) {
      APP.profile = qUser;
      try { localStorage.setItem(APP.LS_PROFILE, qUser); } catch (e) {}
    } else if (['mom', 'dad', 'admin'].indexOf(stored) >= 0) APP.profile = stored;
    else APP.profile = null;
    APP.state = APP.loadLocal();
    APP.renderApp();
    if (Sync.isConnected()) APP.syncRound(false);
    setInterval(function () {
      if (Sync.isConnected() && document.visibilityState === 'visible' && !isTyping()) APP.syncRound(false);
    }, 5 * 60 * 1000);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && Sync.isConnected() && !isTyping()) APP.syncRound(false);
    });
    window.addEventListener('online', function () { if (Sync.isConnected()) APP.syncRound(false); });
    if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('./sw.js').catch(function () {}); } catch (e) {} }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
