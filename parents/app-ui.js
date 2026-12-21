/* 정원 산책 v2 — 코지 게임 HUD · 정원 다이오라마 · 도크 메뉴 · 코지 팝업 */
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

  /* ── 주간 비교 문구 ──────────────────────── */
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
    var gap = Math.abs(m - d), lead = leadKey === 'mom' ? '미미' : '두두';
    var tail = '';
    if (me === leadKey) tail = ' ' + lead + '가 앞서고 있어요. 오늘도 화이팅! 🌟';
    else if (me) tail = ' ' + (me === 'mom' ? '미미' : '두두') + '도 조금만 더 하면 따라잡아요! 🌟';
    return '이번 주는 ' + lead + '가 ' + gap + '일 앞서고 있어요.' + tail;
  }
  function weekShort(mom, dad, me) {
    var m = APP.weekStudyDays(mom), d = APP.weekStudyDays(dad);
    if (m === 0 && d === 0) return '첫 걸음! 오늘 한 입부터 🌱';
    if (m === d) return '나란히 ' + m + '일! 서로 박수 👏';
    var leadKey = m > d ? 'mom' : 'dad';
    var lead = leadKey === 'mom' ? '미미' : '두두';
    var gap = Math.abs(m - d);
    if (me === leadKey) return lead + ' ' + gap + '일 앞서요 🌟';
    return lead + ' ' + gap + '일 앞서요 · 따라잡아요!';
  }
  function greetLine(key) {
    var h = new Date().getHours();
    var tg = h < 5 ? '늦은 밤이네요' : h < 11 ? '좋은 아침이에요' : h < 17 ? '좋은 오후예요' : h < 21 ? '좋은 저녁이에요' : '편안한 밤 되세요';
    return tg;
  }

  /* ── 상단 헤더 (미니멀 로고 + 현황·설정 + 아바타 뱃지) ── */
  function todayLine(u) {
    var h = new Date().getHours();
    return h < 5 ? '늦은 밤이에요' : h < 11 ? '좋은 아침이에요' : h < 17 ? '좋은 오후예요' : h < 21 ? '좋은 저녁이에요' : '편안한 밤 되세요';
  }
  var CHEERS = [
    '오늘도 천천히 한 걸음이면 충분해요 🌱',
    '정원은 조급해하지 않아도 잘 자라요 🌷',
    '어제보다 한 단어만 더 알면 오늘은 성공이에요 ✨',
    '따뜻한 차 한 잔과 함께 가볍게 시작해 봐요 ☕',
    '오늘 하루도 건강하고 평안하시길 바라요 🍀',
    '루틴 하나만 해도 오늘이 반짝여요 🌟'
  ];
  function cheerLine() {
    var d = new Date();
    var n = Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 86400000);
    return CHEERS[n % CHEERS.length];
  }
  function topbarHTML() {
    var key = APP.profile, u = APP.activeUser();
    return '<header class="topbar">' +
      '<div class="brand">' +
        '<span class="brand-mark">' + ART.logoMark() + '</span>' +
        '<span class="brand-text"><b>정원 산책</b><small>GARDEN WALK</small></span>' +
      '</div>' +
      '<div class="topbar-right">' +
        '<button class="top-icon" data-action="openCompete" aria-label="이번 주 현황"><span aria-hidden="true">🏆</span></button>' +
        '<button class="top-icon hud-gear" data-action="openSettings" aria-label="설정"><span aria-hidden="true">⚙️</span></button>' +
        '<button class="avatar-badge" data-action="openCloset" aria-label="내 미니미 꾸미기">' + ART.avatar(key, u.avatar) + '</button>' +
      '</div>' +
    '</header>';
  }

  /* ── 첫 화면 (역할 1회 선택) ─────────────── */
  function welcomeHTML() {
    var mom = APP.state.users.mom, dad = APP.state.users.dad;
    return '<div class="welcome">' +
      '<div class="welcome-card">' +
        '<div class="w-brand"><span class="brand-mark">' + ART.logoMark() + '</span><span class="brand-text"><b>정원 산책</b><small>GARDEN WALK</small></span></div>' +
        '<div class="welcome-art"><div class="wa-scene">' + ART.bg('bg_morning') + '</div></div>' +
        '<h1>정원 산책</h1>' +
        '<p class="w-sub">영어 한 모금, 루틴 한 조각<br>우리 가족 작은 정원</p>' +
        '<p class="w-q">누구세요?</p>' +
        '<div class="pick-row">' +
          '<button class="pick-btn mom" data-action="pickProfile" data-user="mom"><span class="pick-art">' + ART.avatar('mom', mom.avatar) + '</span><b>👩 미미</b></button>' +
          '<button class="pick-btn dad" data-action="pickProfile" data-user="dad"><span class="pick-art">' + ART.avatar('dad', dad.avatar) + '</span><b>👨 두두</b></button>' +
        '</div>' +
        '<button class="pick-btn admin-link" data-action="pickProfile" data-user="admin">👀 자녀 확인 (세온)</button>' +
        '<p class="w-note">한 번 고르면 이 폰에서는 그 화면만 보여요.<br>바꿀 때는 ⚙️ 설정 맨 아래에서 다시 고를 수 있어요.</p>' +
      '</div>' +
    '</div>';
  }

  /* ── 정원 다이오라마 장면 ────────────────── */
  function roamerHTML(ownerKey, avatar, label) {
    return '<div class="g-roam g-av" data-roamer="' + ownerKey + '" role="button" tabindex="0" aria-label="' + esc(label) + '">' +
      '<span class="g-bubble" aria-hidden="true"></span>' +
      '<span class="g-flip">' + ART.avatar(ownerKey, avatar) + '</span></div>';
  }
  function petRoamerHTML(slot, item) {
    return '<div class="g-roam pet' + (item.fly ? ' fly' : '') + '" data-roamer="' + slot + '" data-pet="' + item.id + '" role="button" tabindex="0" aria-label="' + esc(item.name) + ' 펫">' +
      '<span class="g-bubble" aria-hidden="true"></span>' +
      '<span class="g-flip">' + ART.pet(item.id) + '</span></div>';
  }
  function sceneHTML(ownerKey, interactive) {
    var g = APP.gardenOf(ownerKey);
    var u = APP.state.users[ownerKey];
    var theme = APP.activeTheme(ownerKey);
    var html = '<div class="garden-scene' + (interactive ? '' : ' read-only') + '" data-garden="' + ownerKey + '" data-theme="' + theme + '" aria-label="' + esc(APP.ownerName(ownerKey)) + '의 정원">';
    html += '<div class="g-bg">' + ART.bg(theme) + '</div>';
    ['path', 'big1', 'big2', 'mid1', 'mid2', 'mid3', 'front1', 'front2'].forEach(function (slot) {
      var e = g.placed[slot]; if (!e) return;
      var item = P.getGardenItem(e.id); if (!item) return;
      if (interactive) {
        html += '<button class="g-slot ' + slot + '" data-action="slotTap" data-slot="' + slot + '" aria-label="' + esc(item.name) + ' · ' + P.SLOT_LABEL[slot] + '">' + ART.item(e.id) + '</button>';
      } else {
        html += '<div class="g-slot ' + slot + '">' + ART.item(e.id) + '</div>';
      }
    });
    html += roamerHTML(ownerKey, u.avatar, APP.ownerName(ownerKey) + ' 미니미');
    ['pet1', 'pet2'].forEach(function (slot) {
      var e = g.placed[slot]; if (!e) return;
      var item = P.getGardenItem(e.id); if (!item) return;
      html += petRoamerHTML(slot, item);
    });
    if (interactive && !Object.keys(g.placed).length) {
      html += '<div class="garden-empty">🛍️ 상점에서 꽃과 친구를 데려와 보세요</div>';
    }
    html += '</div>';
    return html;
  }

  /* ── 부모님 메인 화면 (땡스 앱 레퍼런스 레이아웃) ── */
  function studyCardHTML(u, key) {
    var done = APP.studiedToday(u), all = APP.allDone(u);
    var day = done ? APP.todayStudyDay(u) : APP.currentDay(u);
    var entry = CUR[Math.min(day, CUR.length) - 1];
    var title, sub;
    if (done) {
      title = '오늘의 영어 완료! · ' + day + '일차 ' + entry.title;
      sub = all ? '모든 일차를 마쳤어요 · 복습하러 가기' : '내일 ' + Math.min(day + 1, CUR.length) + '일차가 기다려요';
    } else if (all) {
      title = '70일차 · ' + entry.title + ', 복습해 볼까요?';
      sub = '오늘 주제 · ' + entry.topic + ' — ' + entry.title;
    } else {
      title = day + '일차 · ' + entry.title + ', 가볍게 해볼까요?';
      sub = '오늘 주제 · ' + entry.topic + ' — ' + entry.title;
    }
    return '<button class="home-card study-card mission study' + (done ? ' done' : '') + '" data-action="openStudy">' +
      '<span class="hc-top"><span class="hc-label">오늘의 영어</span><span class="hc-more">' + (done ? '복습하기' : '시작하기') + ' ›</span></span>' +
      '<span class="study-row">' +
        '<span class="sc-avatar" aria-hidden="true">' + ART.avatar(key, u.avatar) + '</span>' +
        '<span class="sc-text"><b>' + esc(title) + '</b><em>' + esc(sub) + '</em></span>' +
        '<span class="sc-go" aria-hidden="true">›</span>' +
      '</span>' +
    '</button>';
  }
  function routineCardHTML(u) {
    var streak = APP.streakNow(u), rt = APP.todayRoutineStats(u);
    var total = rt.total ? rt.total : 0, rdone = rt.done || 0;
    var rtText = total ? (rdone + '/' + total) : '–';
    return '<section class="home-card routine-card">' +
      '<div class="hc-top"><span class="hc-label">오늘의 루틴 요약</span>' +
        '<button class="hc-more" data-action="openRoutines">전체 보기 ›</button></div>' +
      '<div class="rc-body">' +
        '<div class="rc-tiles">' +
          '<button class="rc-tile rose" data-action="openCompete" aria-label="연속 출석 ' + streak + '일"><i aria-hidden="true">🔥</i><span class="v">' + (streak ? streak + '일' : '–') + '</span><small>연속 출석</small></button>' +
          '<button class="rc-tile amber" data-action="openCloset" aria-label="보유 별 ' + u.stars + '개"><i aria-hidden="true">⭐</i><span class="v">' + u.stars + '개</span><small>보유 별</small></button>' +
          '<button class="rc-tile sage" data-action="openRoutines" aria-label="오늘 루틴 ' + rdone + '개 중 ' + total + '개 완료"><i aria-hidden="true">✅</i><span class="v">' + rtText + '</span><small>오늘 루틴</small></button>' +
        '</div>' +
        '<div class="rc-note"><span class="rc-note-label">오늘의 응원 한 마디</span><p>' + esc(cheerLine()) + '</p><span class="rc-heart" aria-hidden="true">♥</span></div>' +
      '</div>' +
    '</section>';
  }
  /* 하단 5탭 — 가운데 돌출 원형 버튼은 '홈'(정원 미니룸 메인): 영어 · 루틴 · [🏠 홈] · 꾸미기 · 현황 */
  var TABS = [
    { action: 'openStudy', icon: '📖', label: '영어' },
    { action: 'openRoutines', icon: '✅', label: '루틴' },
    { action: 'goHomeTab', icon: '🏠', label: '홈', center: true },
    { action: 'openCloset', icon: '👗', label: '꾸미기' },
    { action: 'openCompete', icon: '🏆', label: '현황' }
  ];
  function tabbarHTML() {
    return '<nav class="tabbar" aria-label="메뉴">' + TABS.map(function (t) {
      if (t.center) {
        return '<button class="tab-btn tab-center" data-action="' + t.action + '" aria-label="홈 · ' + esc(APP.ownerName(APP.profile)) + '의 정원"><span class="tc-circle"><span aria-hidden="true">' + t.icon + '</span><b>' + t.label + '</b></span></button>';
      }
      return '<button class="tab-btn dock-btn" data-action="' + t.action + '"><span class="tab-ico" aria-hidden="true">' + t.icon + '</span><span class="tab-label">' + t.label + '</span></button>';
    }).join('') + '</nav>';
  }
  function parentMainHTML() {
    var key = APP.profile, u = APP.activeUser();
    var d = new Date();
    var dateText = (d.getMonth() + 1) + '.' + d.getDate() + ' (' + APP.WD_LABEL[d.getDay()] + ')';
    return '<main id="main" class="home-main">' +
      '<section class="room-stage" aria-label="' + esc(u.name) + '의 정원">' +
        '<div class="float-card today-card">' +
          '<span class="tc-label">TODAY <i aria-hidden="true">✿</i></span>' +
          '<b class="tc-date">' + dateText + '</b>' +
          '<span class="tc-line">' + esc(todayLine(u)) + '</span>' +
        '</div>' +
        '<button class="float-add" data-action="openShop" aria-label="정원 상점 열기"><span class="fa-ico" aria-hidden="true">🧺</span><span class="fa-label">상점</span></button>' +
        '<div class="stage-frame">' + sceneHTML(key, true) + '</div>' +
        '<div class="room-chip-row">' +
          '<button class="room-chip" data-action="openPeek"><span class="stage-title">' + esc(u.name) + '의 정원</span><span class="chip-caret" aria-hidden="true">▾</span></button>' +
          '<button class="room-mini-btn" data-action="openInventory" aria-label="보관함"><span class="rmb-ico" aria-hidden="true">📦</span><span class="rmb-label">보관함</span></button>' +
        '</div>' +
      '</section>' +
      studyCardHTML(u, key) +
      routineCardHTML(u) +
    '</main>' + tabbarHTML();
  }

  /* ── 자녀 확인(관리) 화면 ────────────────── */
  function adminHeaderHTML() {
    return '<header class="hud admin-hud"><div class="hud-row">' +
      '<div class="hud-who admin-who"><b>👀 자녀 확인</b><small>미미·두두의 오늘 기록과 정원</small></div>' +
      '<button class="hud-gear" data-action="openSettings" aria-label="세온 설정"><span>⚙️</span></button>' +
    '</div></header>';
  }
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
    var gsum = APP.gardenSummary(key);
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
      '<div class="mini-title">요일별 루틴 달성률 <small class="mini-sub">(최근 4주)</small></div>' +
      '<div class="wd-bars">' + wd + '</div>' +
      '<div class="mini-title">' + esc(u.name) + '의 정원</div>' +
      '<div class="stage-frame small">' + sceneHTML(key, false) + '</div>' +
      '<p class="sheet-note" style="margin:8px 0 0">' + esc(APP.themeName(key)) + ' · ' + gsum.placed + '개 놓음 · 보관함 ' + gsum.inventory + '개 · 아바타 아이템 ' + APP.userAvatarOwnedCount(key) + '개 · 오늘 공부 ' + (APP.studiedToday(u) ? '완료 ✓' : '아직') + ' · 오늘 루틴 ' + (ts.total ? ts.done + '/' + ts.total : '없음') + '</p>' +
      '<div class="mini-title">최근 활동</div>' + actHtml +
      '</section>';
  }
  function adminHTML() {
    var mom = APP.state.users.mom, dad = APP.state.users.dad;
    var conn = Sync.isConnected();
    var syncInfo = conn ? ('🔄 ' + esc(APP.syncStatusText())) : '이 기기의 기록만 보고 있어요. ⚙️ 세온 설정에서 연결하면 두 분의 최신 기록을 받아요.';
    var html = '<section class="card admin-intro"><h2>오늘의 우리 가족</h2><p>미미·두두의 영어 공부와 루틴, 각자의 정원을 한눈에 볼 수 있어요.</p>' +
      '<div class="sync-line">' + syncInfo + '</div>' +
      '<div class="btn-row" style="margin-top:10px">' +
        (conn ? '<button class="btn btn-ghost btn-sm" data-action="settingsSync">🔄 지금 맞추기</button>' : '') +
        '<button class="btn btn-soft btn-sm" data-action="openSettings">⚙️ 세온 설정</button>' +
      '</div></section>';
    html += adminParentCard('mom', mom) + adminParentCard('dad', dad);
    return html;
  }

  /* ── 팝업 공통 ───────────────────────────── */
  function popHead(title, sub) {
    return '<div class="pop-head"><h3 id="popTitle">' + title + (sub ? ' <small>' + esc(sub) + '</small>' : '') + '</h3><button class="pop-close" data-action="closeSheet" aria-label="닫기">✕</button></div>';
  }
  function footClose(label) { return '<div class="form-foot"><button class="btn btn-ghost" data-action="closeSheet">' + (label || '닫기') + '</button></div>'; }

  /* ── 주간 경쟁 현황 팝업 ─────────────────── */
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
    return '<div class="wk-board">' +
        '<div class="wk-row wk-head"><span class="wk-label"></span>' +
          '<b class="wk-val' + (me === 'mom' ? ' me' : '') + '">👩 미미</b>' +
          '<b class="wk-val' + (me === 'dad' ? ' me' : '') + '">👨 두두</b></div>' +
        rows +
      '</div>';
  }
  function sheetCompeteHTML() {
    var key = APP.profile, mom = APP.state.users.mom, dad = APP.state.users.dad;
    return popHead('🏆 이번 주 정원 소식', weekRangeText()) +
      weeklyBoardHTML(key) +
      '<p class="wk-msg">' + esc(weekMessage(mom, dad, key)) + '</p>' +
      '<p class="tiny-note" style="margin-top:10px">매주 월요일마다 새로 세어요 · 점수는 공부한 날과 루틴, 모은 별로 매겨요</p>' +
      footClose('정원으로 돌아가기');
  }

  /* ── 오늘의 영어 팝업 ────────────────────── */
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
        '<button class="btn btn-primary" data-action="closeSheet">🏡 정원으로 돌아가기</button></div>';
    }
    if (reviewing) {
      return '<div class="finish-wrap"><div class="sheet-note">복습 중이에요. 별은 오늘의 영어(' + todayDay + '일차)를 마치면 받을 수 있어요.</div>' +
        '<button class="btn btn-primary" data-action="backToToday">오늘의 영어(' + todayDay + '일차) 하러 가기</button></div>';
    }
    if (locked) {
      return '<div class="finish-wrap"><div class="done-strip">✅ 오늘의 영어를 마쳤어요! 내일 다시 만나요 🌙</div>' +
        '<button class="btn btn-primary" data-action="closeSheet">🏡 정원으로 돌아가기</button></div>';
    }
    return '<div class="finish-wrap"><button class="btn btn-primary" data-action="finishStudy">오늘 공부 마치기 · ⭐+' + P.STUDY_REWARD + '</button>' +
      '<p class="tiny-note">퀴즈 두 문제를 다 맞히면 보너스 별 ⭐+' + P.QUIZ_PERFECT_BONUS + '을 더 받아요 · 영어는 최대 ⭐' + (P.STUDY_REWARD + P.QUIZ_PERFECT_BONUS) + ' (루틴 별까지 하루 최대 ⭐' + ((P.STUDY_REWARD + P.QUIZ_PERFECT_BONUS) + P.ROUTINE_DAILY_CAP) + ')</p></div>';
  }
  function celebrateHTML() {
    var c = APP.celebrate; if (!c) return '';
    return '<section class="celebrate" role="status"><div class="c-stars">⭐✨⭐</div><h2>' + c.day + '일차 완료! ' + esc(c.title) + '</h2>' +
      '<p>' + (c.bonus ? ('별 ' + c.stars + '개 + 만점 보너스 ' + c.bonus + '개, 총 ' + ((Number(c.stars) || 0) + (Number(c.bonus) || 0)) + '개를 모았어요.') : ('별 ' + c.stars + '개를 모았어요.')) + ' 내일도 가볍게 와요!</p></section>';
  }
  function sheetStudyHTML() {
    var u = APP.activeUser(); if (!u) return '';
    APP.ensureStudy();
    var day = APP.study.day, entry = CUR[day - 1];
    var todayDay = APP.todayStudyDay(u), allDone = APP.allDone(u), studiedToday = APP.studiedToday(u);
    var reviewing = !allDone && day !== todayDay;
    var locked = (!allDone && day === todayDay && studiedToday);
    var qs = APP.buildQuiz(entry, day);
    var html = popHead('📖 ' + (reviewing ? '복습' : '오늘의 영어'), day + '일차');
    if (APP.celebrate && day === APP.celebrate.day) html += celebrateHTML();
    html += '<div class="study-banner"><div class="sb-top">📖 ' + (reviewing ? '복습' : '오늘의 영어') + ' · ' + day + '일차</div>' +
      '<h3>' + esc(entry.title) + '</h3><p>' + esc(entry.topic) + ' · ' + (reviewing ? '들은 내용을 다시 확인해 보세요' : (locked ? '오늘 몫을 마쳤어요' : '오늘 완료하면 ⭐ ' + P.STUDY_REWARD + '개 (만점이면 +' + P.QUIZ_PERFECT_BONUS + '개)')) + '</p></div>';
    var doneNums = Object.keys(u.study.done).map(Number).sort(function (a, b) { return b - a; });
    var opts = '';
    if (!allDone) opts += '<option value="' + todayDay + '"' + (day === todayDay ? ' selected' : '') + '>오늘의 영어 · ' + todayDay + '일차</option>';
    doneNums.forEach(function (n) {
      if (!CUR[n - 1]) return;
      if (!allDone && n === todayDay) return;
      opts += '<option value="' + n + '"' + (n === day ? ' selected' : '') + '>' + n + '일차 · ' + esc(CUR[n - 1].title) + ' (복습)</option>';
    });
    html += '<div class="review-box"><label for="studyDaySel">다른 날 복습하기</label><select id="studyDaySel" class="field">' + opts + '</select></div>';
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

  /* ── 루틴 팝업 ───────────────────────────── */
  function sheetRoutinesHTML() {
    var u = APP.activeUser(); if (!u) return '';
    var rts = APP.routinesToday(u), doneIds = APP.routineDoneIds(u, APP.todayKey());
    var routineStars = APP.routineStarsToday(u);
    var wd = new Date().getDay();
    var todayRows = rts.map(function (r) {
      var done = doneIds.indexOf(r.id) >= 0;
      return '<button class="rt-row' + (done ? ' done' : '') + '" data-action="toggleRoutine" data-id="' + esc(r.id) + '" aria-pressed="' + (done ? 'true' : 'false') + '">' +
        '<span class="rt-ico" aria-hidden="true">' + esc(r.icon) + '</span><span class="rt-name">' + esc(r.name) + '</span><span class="rt-check" aria-hidden="true">✓</span></button>';
    }).join('');
    var manage = u.routines.map(function (r) {
      var dtext = r.days.length === 7 ? '매일' : r.days.map(function (d) { return APP.WD_LABEL[d]; }).join('·');
      return '<div class="rt-manage-row"><span class="rm-ico" aria-hidden="true">' + esc(r.icon) + '</span>' +
        '<div class="rm-main"><div class="rm-name">' + esc(r.name) + '</div><div class="rm-days">' + esc(dtext || '요일 없음') + '</div></div>' +
        '<div class="rm-btns"><button class="icon-btn" data-action="rtEdit" data-id="' + esc(r.id) + '" aria-label="' + esc(r.name) + ' 고치기">✏️</button>' +
        '<button class="icon-btn danger" data-action="rtDelete" data-id="' + esc(r.id) + '" aria-label="' + esc(r.name) + ' 지우기">🗑️</button></div></div>';
    }).join('');
    return popHead('✅ ' + esc(u.name) + '의 루틴', APP.WD_FULL[wd]) +
      '<p class="sheet-note">오늘 할 일을 누르면 체크돼요. 하나 마칠 때마다 ⭐ 별 ' + P.ROUTINE_REWARD + '개, 하루 최대 ' + P.ROUTINE_DAILY_CAP + '개까지 받아요! (오늘 루틴 별 ⭐ ' + routineStars + '/' + P.ROUTINE_DAILY_CAP + (routineStars >= P.ROUTINE_DAILY_CAP ? ' · 오늘 몫을 다 받았어요' : '') + ')</p>' +
      '<div class="mini-title">오늘의 루틴</div>' +
      (rts.length ? '<div class="rt-list">' + todayRows + '</div>' : '<p class="rt-empty">오늘은 예정된 루틴이 없어요. 아래에서 루틴을 추가해 보세요.</p>') +
      '<div class="mini-title">내 루틴 목록</div>' +
      (u.routines.length ? '<div class="rt-manage">' + manage + '</div>' : '<p class="rt-empty">아직 루틴이 없어요. 아래 버튼으로 첫 루틴을 만들어 보세요.</p>') +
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
    return popHead(f.id ? '✏️ 루틴 고치기' : '＋ 새 루틴') +
      '<label class="field-label" for="rtName">루틴 이름</label>' +
      '<input class="field" id="rtName" type="text" maxlength="24" autocomplete="off" placeholder="예) 저녁 산책 20분" value="' + esc(f.name) + '">' +
      '<span class="field-label">아이콘</span><div class="ico-picker">' + icons + '</div>' +
      '<span class="field-label">반복할 요일 <span>여러 개 고를 수 있어요</span></span>' +
      '<div class="wd-picker">' + days + '</div>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="rtCancel">취소</button><button class="btn btn-primary btn-sm" data-action="rtSave">저장</button></div>';
  }

  /* ── 정원 상점 팝업 ──────────────────────── */
  function sheetShopHTML() {
    var u = APP.activeUser(); if (!u) return '';
    var owner = APP.gardenOwner();
    var cat = APP.shopCat || 'flower';
    var items = P.GARDEN_ITEMS.filter(function (it) { return it.cat === cat; });
    var cards = items.map(function (it) {
      var st = APP.itemState(it), can = u.stars >= it.price;
      var art = it.slot === 'theme' ? '<div class="shop-art theme">' + ART.bg(it.id) + '</div>' : '<div class="shop-art">' + ART.item(it.id) + '</div>';
      var cls = 'shop-card ' + (st.where === 'theme' ? 'current owned' : (st.owned ? 'owned' : 'unowned'));
      var badge = st.where === 'theme' ? '<span class="own-badge cur">사용 중</span>' : (st.owned ? '<span class="own-badge">✓ 내 것</span>' : '');
      var status = '';
      if (st.where === 'theme') status = '<div class="owned-tag cur">✓ 지금 배경이에요</div>';
      else if (st.where === 'placed') status = '<div class="owned-tag">✓ 내 정원에 ' + st.count + '개</div>';
      else if (st.where === 'inventory') status = '<div class="owned-tag">📦 보관함에 ' + st.count + '개</div>';
      var btn;
      if (it.price === 0) btn = '<button class="btn btn-ghost btn-sm shop-buy" disabled>기본 아이템</button>';
      else if (can) btn = '<button class="btn btn-amber btn-sm shop-buy" data-action="buyItem" data-id="' + it.id + '">⭐ ' + it.price + ' · 사기</button>';
      else btn = '<button class="btn btn-sm shop-buy" disabled>별 ' + (it.price - u.stars) + '개 더 필요</button>';
      return '<div class="' + cls + '">' + badge + art + '<b class="shop-name">' + esc(it.name) + '</b><span class="shop-desc">' + esc(it.desc) + '</span>' + status + btn + '</div>';
    }).join('');
    var tabs = P.GARDEN_CATS.map(function (c) {
      return '<button class="cat-tab' + (c.id === cat ? ' on' : '') + '" data-action="shopCat" data-cat="' + c.id + '">' + c.icon + ' ' + c.label + '</button>';
    }).join('');
    return popHead('🛍️ ' + esc(APP.ownerName(owner)) + '의 정원 상점') +
      '<div class="wallet-line"><span>내 별 <b>⭐ ' + u.stars + '</b></span><span class="wl-note">· 산 아이템은 내 정원에만 놓여요</span></div>' +
      '<div class="cat-tabs">' + tabs + '</div>' +
      '<div class="shop-grid">' + cards + '</div>';
  }
  function sheetSpotPickHTML() {
    var sh = APP.sheet, item = P.getGardenItem(sh.itemId); if (!item) return '';
    var g = APP.activeGarden();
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
    return popHead('어디에 놓을까요?') +
      '<div class="detail-art">' + (item.slot === 'theme' ? '' : ART.item(item.id)) + '</div>' +
      '<p class="detail-name">' + esc(item.name) + '</p>' +
      '<p class="detail-desc">' + esc(item.desc) + '</p>' +
      '<div class="spot-list">' + rows + '</div>' +
      '<div class="form-foot"><button class="btn btn-ghost" data-action="closeSheet">취소</button></div>';
  }
  function sheetItemDetailHTML() {
    var sh = APP.sheet, slot = sh.slot, g = APP.activeGarden(), e = g.placed[slot]; if (!e) return '';
    var item = P.getGardenItem(e.id);
    return popHead('정원 아이템') +
      '<div class="detail-art">' + ART.item(item.id) + '</div>' +
      '<p class="detail-name">' + esc(item.name) + '</p>' +
      '<p class="detail-desc">' + esc(item.desc) + '</p>' +
      '<p class="detail-by">' + esc(P.SLOT_LABEL[slot]) + ' · ' + esc(APP.ownerName(e.by)) + '의 정원</p>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="moveItem" data-slot="' + slot + '">↔ 다른 자리로</button>' +
      '<button class="btn btn-ghost btn-sm" data-action="removeItem" data-slot="' + slot + '">📦 보관함에 넣기</button></div>' +
      footClose();
  }
  function sheetInventoryHTML() {
    var g = APP.activeGarden();
    if (!g.inventory.length) return popHead('📦 보관함') + '<p class="rt-empty">보관함이 비어 있어요. 정원에 놓지 않은 아이템이 여기에 모여요.</p>' + footClose();
    var rows = g.inventory.map(function (e, i) {
      var item = P.getGardenItem(e.id);
      return '<div class="rt-manage-row"><span class="sp-art" style="width:44px;flex:none">' + (item.slot === 'theme' ? '' : ART.item(item.id)) + '</span>' +
        '<div class="rm-main"><div class="rm-name">' + esc(item.name) + '</div><div class="rm-days">' + esc(APP.ownerName(APP.gardenOwner())) + '의 정원 보관함</div></div>' +
        '<div class="rm-btns"><button class="btn btn-soft btn-sm" style="width:auto" data-action="invPlace" data-idx="' + i + '">놓기</button></div></div>';
    }).join('');
    return popHead('📦 보관함') + '<div class="rt-manage">' + rows + '</div>' + footClose();
  }

  /* ── 꾸미기(옷장) 팝업 — 미미 화면엔 미미 헤어·옷만, 두두 화면엔 두두 헤어·옷만 ── */
  function sheetClosetHTML() {
    var u = APP.activeUser(), key = APP.profile, cat = APP.avCat;
    var items = P.avatarItemsFor(key, cat);
    if (!items.length) { cat = APP.avCat = 'hair'; items = P.avatarItemsFor(key, cat); }
    var cards = items.map(function (it) {
      var owned = APP.isAvatarOwned(u, it);
      var val = (it.id === 'hat_none' || it.id === 'glasses_none' || it.id === 'prop_none') ? '' : it.id;
      var wearing = (u.avatar[cat] || '') === val;
      var prev = {}; for (var k in u.avatar) prev[k] = u.avatar[k]; prev[cat] = val;
      var cls = 'av-item ' + (wearing ? 'wearing owned' : (owned ? 'owned' : 'unowned'));
      var badge = wearing ? '<span class="own-badge cur">입는 중</span>' : (owned ? '<span class="own-badge">✓ 내 것</span>' : '');
      var sub = wearing ? '지금 입고 있어요' : (owned ? '내가 가진 아이템' : it.desc);
      var btn;
      if (wearing) btn = '<button class="btn btn-ghost btn-sm av-btn" disabled>입고 있어요 ✓</button>';
      else if (owned) btn = '<button class="btn btn-primary btn-sm av-btn" data-action="avatarPick" data-id="' + it.id + '">입어보기</button>';
      else if (u.stars >= it.price) btn = '<button class="btn btn-amber btn-sm av-btn" data-action="avatarPick" data-id="' + it.id + '">⭐ ' + it.price + ' · 사서 입기</button>';
      else btn = '<button class="btn btn-sm av-btn" disabled>별 ' + (it.price - u.stars) + '개 더 필요</button>';
      return '<div class="' + cls + '">' + badge + '<div class="av-item-art">' + ART.avatar(key, prev) + '</div>' +
        '<b class="av-item-name">' + esc(it.name) + '</b><span class="av-item-sub">' + esc(sub) + '</span>' + btn + '</div>';
    }).join('');
    var tabs = P.AVATAR_CATS.map(function (c) {
      return '<button class="cat-tab' + (c.id === cat ? ' on' : '') + '" data-action="avCat" data-cat="' + c.id + '">' + c.icon + ' ' + c.label + '</button>';
    }).join('');
    var isMom = key === 'mom';
    return popHead('👗 ' + esc(u.name) + '의 미니미 꾸미기', isMom ? '미미 헤어·의상' : '두두 헤어·의상') +
      '<section class="av-stage"><div class="av-stage-art">' + ART.avatar(key, u.avatar) + '</div>' +
        '<div class="av-stage-info"><h4>' + esc(u.name) + '의 미니미</h4><p>별 <b>⭐ ' + u.stars + '</b>개로 ' + (isMom ? '미미 취향 헤어·옷' : '두두 취향 헤어·옷') + '과 표정·모자·안경·소품을 바꿔 보세요.</p>' +
        '<div class="av-stage-links"><button class="chip-btn" data-action="openShop">🧺 정원 상점</button><button class="chip-btn" data-action="openInventory">📦 보관함</button></div></div></section>' +
      '<div class="cat-tabs">' + tabs + '</div>' +
      '<div class="av-grid">' + cards + '</div>' +
      '<p class="garden-tip">아이템을 사면 바로 입어 볼 수 있고, 언제든 다시 갈아입을 수 있어요.</p>';
  }

  /* ── 다른 사람 정원 구경(읽기 전용) ───────── */
  function sheetPeekHTML() {
    var key = APP.sheet.key || APP.otherKey(APP.profile);
    var u = APP.state.users[key], g = APP.gardenOf(key);
    var gsum = APP.gardenSummary(key);
    return popHead('👀 ' + esc(u.name) + '의 정원 구경', APP.themeName(key)) +
      '<div class="peek-note">' + esc(u.name) + '의 정원이에요. 구경만 할 수 있고, 꾸미기는 ' + esc(u.name) + '만 해요 🌿</div>' +
      '<div class="stage-frame">' + sceneHTML(key, false) + '</div>' +
      '<p class="sheet-note" style="margin-top:10px">' + esc(APP.themeName(key)) + ' · 정원에 ' + gsum.placed + '개 놓음 · 보관함 ' + gsum.inventory + '개' + (gsum.pets ? ' · 펫 ' + gsum.pets + '마리' : '') + '</p>' +
      footClose('내 정원으로 돌아가기');
  }

  /* ── 설정 팝업 ───────────────────────────── */
  function sheetSettingsHTML() {
    var conn = Sync.isConnected(), last = Sync.getLast(), err = Sync.getError();
    var rows =
      '<div class="set-row"><span>연결 상태</span><b class="' + (conn ? 'ok' : '') + '">' + (conn ? '연결됨' : '연결 안 됨 · 이 기기에만 저장') + '</b></div>' +
      '<div class="set-row"><span>저장소</span><b>' + esc(Sync.getRepo()) + '</b></div>' +
      '<div class="set-row"><span>파일</span><b>' + esc(Sync.FILE_PATH) + '</b></div>' +
      (conn ? '<div class="set-row"><span>마지막 확인</span><b>' + (last ? esc(APP.timeAgo(last)) : '–') + '</b></div>' : '') +
      (err ? '<div class="set-row"><span>최근 오류</span><b class="err">' + esc(err) + '</b></div>' : '');
    return popHead('⚙️ 세온 설정') +
      '<p class="sheet-note">세온 님이 쓰는 비밀 연결 설정이에요. 부모님 기록은 미미·두두 정원이 따로 저장돼요.</p>' +
      '<div class="set-status">' + rows + '</div>' +
      '<label class="field-label" for="setToken">' + (conn ? '토큰 바꾸기' : 'GitHub 토큰') + ' <span>이 기기에만 저장돼요</span></label>' +
      '<input class="field" id="setToken" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + (conn ? '바꿀 때만 새 토큰을 붙여넣어요' : 'github_pat_…') + '">' +
      '<label class="field-label" for="setRepo">저장소</label>' +
      '<input class="field" id="setRepo" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="lokid8191-svg/task-private-data" value="' + esc(Sync.getRepo()) + '">' +
      '<p class="field-help">GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens 에서 저장소 <b>task-private-data</b>에 <b>Contents: Read and write</b> 권한으로 만든 토큰을 붙여넣으세요. 파일은 이 저장소의 parents/parents-data.json 한 곳만 씁니다.</p>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="settingsSync">🔄 지금 맞추기</button><button class="btn btn-primary btn-sm" data-action="settingsSave">' + (conn ? '연결 저장' : '연결하기') + '</button></div>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="settingsClear">연결 해제</button><button class="btn btn-ghost btn-sm" data-action="closeSheet">닫기</button></div>' +
      '<div class="role-reset-row"><button class="role-reset-link" data-action="askRoleReset">↺ 이 기기의 화면 다시 고르기</button></div>';
  }
  function sheetConfirmHTML() {
    var c = APP.confirm; if (!c) return '';
    return popHead(esc(c.title)) + '<p class="sheet-note amber">' + c.msg + '</p>' +
      '<div class="form-foot"><button class="btn btn-ghost btn-sm" data-action="confirmNo">아니요</button><button class="btn btn-amber btn-sm" data-action="confirmYes">' + esc(c.yes || '네') + '</button></div>';
  }

  APP.renderSheet = function (opts) {
    var wrap = $('sheetWrap'), body = $('sheetBody'); if (!wrap || !body) return;
    if (!APP.sheet) {
      wrap.classList.add('hidden'); wrap.classList.remove('open'); wrap.setAttribute('aria-hidden', 'true'); body.innerHTML = '';
      document.body.classList.remove('modal-open');
      return;
    }
    if (opts && opts.quiet && isTyping()) return;
    var html = '';
    switch (APP.sheet.type) {
      case 'study': html = sheetStudyHTML(); break;
      case 'routines': html = sheetRoutinesHTML(); break;
      case 'routineForm': html = sheetRoutineFormHTML(); break;
      case 'shop': html = sheetShopHTML(); break;
      case 'spotpick': html = sheetSpotPickHTML(); break;
      case 'itemDetail': html = sheetItemDetailHTML(); break;
      case 'inventory': html = sheetInventoryHTML(); break;
      case 'closet': html = sheetClosetHTML(); break;
      case 'compete': html = sheetCompeteHTML(); break;
      case 'peek': html = sheetPeekHTML(); break;
      case 'settings': html = sheetSettingsHTML(); break;
      case 'confirm': html = sheetConfirmHTML(); break;
    }
    body.innerHTML = html;
    wrap.classList.remove('hidden'); wrap.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () { wrap.classList.add('open'); });
    document.body.classList.add('modal-open');
    var panel = body.closest('.pop-panel');
    if (panel && !(opts && opts.keepScroll)) panel.scrollTop = 0;
  };

  /* ── 정원 산책 애니메이션 (여러 장면 동시 지원) ── */
  var roamRaf = 0, roamStore = {};
  /* 아이소메트릭 마름모 바닥 안쪽에서만 걷도록 — 장면 % 기준 마름모 중심·반폭·반높이 */
  var ZONES = {
    avatar: { cx: 50, cy: 69.5, hw: 25, hh: 11.5 },
    pet: { cx: 50, cy: 71.5, hw: 27.5, hh: 12.5 },
    fly: { cx: 50, cy: 50, hw: 28, hh: 15 }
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
  function phrasesFor(st) { return (st.kind === 'avatar' ? ROAM_PHRASES[st.key] : ROAM_PHRASES[st.petId]) || ['♡', '♪', '✨']; }
  function diamondPoint(z) {
    /* |a|+|b| <= 1 인 마름모 안 임의의 점 */
    var a = randIn(-1, 1), b = randIn(-1, 1), guard = 0;
    while (Math.abs(a) + Math.abs(b) > 1 && guard++ < 40) { a = randIn(-1, 1); b = randIn(-1, 1); }
    if (Math.abs(a) + Math.abs(b) > 1) { a *= 0.5; b *= 0.5; }
    return { x: z.cx + a * z.hw, y: z.cy + b * z.hh };
  }
  function placeRoamer(st, W, H) {
    if (!st.el) return;
    var w = st.el.offsetWidth || 0, h = st.el.offsetHeight || 0;
    var px = st.x * W / 100 - w / 2, py = st.y * H / 100 - h;   /* 발끝 기준 앵커 */
    st.el.style.transform = 'translate(' + px.toFixed(2) + 'px,' + py.toFixed(2) + 'px)';
    st.el.style.setProperty('--dir', String(st.dir));
    /* 깊이 정렬: 화면 아래쪽(앞)일수록 위 z-index (앞줄 소품 z=9 보다 낮게) */
    st.el.style.zIndex = String(Math.max(4, Math.min(8, Math.round(st.y / 9))));
  }
  function newRoamState(sceneKey, el) {
    var key = el.getAttribute('data-roamer'), petId = el.getAttribute('data-pet') || '';
    var item = petId ? P.getGardenItem(petId) : null;
    var kind = item ? (item.fly ? 'fly' : 'pet') : 'avatar';
    var z = ZONES[kind];
    var storeKey = sceneKey + '|' + key + '|' + petId;
    var st = roamStore[storeKey];
    if (!st) {
      var side = key === 'dad' ? 0.28 : -0.28;
      var x = z.cx + side * z.hw, y = z.cy + (key === 'dad' ? -0.22 : 0.18) * z.hh;
      var p0 = diamondPoint(z);
      if (Math.abs(p0.x - x) + Math.abs(p0.y - y) < 6) { p0.x = z.cx - side * z.hw * 0.5; p0.y = z.cy - (key === 'dad' ? -0.2 : 0.2) * z.hh; }
      st = roamStore[storeKey] = { sceneKey: sceneKey, key: key, petId: petId, kind: kind, x: x, y: y, tx: p0.x, ty: p0.y, dir: 1, pauseUntil: 0, bubbleUntil: 0 };
    }
    st.zone = z; st.el = el; st.bubble = el.querySelector('.g-bubble');
    return st;
  }
  function initScene(scene) {
    var sceneKey = scene.getAttribute('data-garden') || 'g';
    var els = scene.querySelectorAll('.g-roam');
    var list = [];
    var W = scene.clientWidth || 1, H = scene.clientHeight || 1;
    for (var i = 0; i < els.length; i++) {
      var st = newRoamState(sceneKey, els[i]);
      placeRoamer(st, W, H);
      list.push(st);
    }
    scene.__roam = list;
  }
  function pickTarget(st) {
    var p = diamondPoint(st.zone);
    st.tx = p.x; st.ty = p.y;
  }
  function showBubble(st, text, now, ms) {
    if (!st.bubble) return;
    st.bubble.textContent = text;
    if (st.el) st.el.classList.add('say');
    st.bubbleUntil = now + (ms || 2200);
  }
  function stepRoam(st, W, H, now, dt) {
    var speed = st.kind === 'avatar' ? 5.4 : (st.kind === 'fly' ? 10.5 : 8.2);
    var walking = false;
    if (st.el && st.el.classList.contains('say') && now > st.bubbleUntil) st.el.classList.remove('say');
    if (now >= st.pauseUntil) {
      var dx = st.tx - st.x, dy = st.ty - st.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var stepPct = speed * dt;
      if (dist <= Math.max(stepPct, 0.22)) {
        st.x = st.tx; st.y = st.ty;
        st.pauseUntil = now + randIn(1500, 3800);
        if (Math.random() < 0.58) {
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
      placeRoamer(st, W, H);
      st.el.classList.toggle('walking', walking);
    }
  }
  function roamTick(now) {
    roamRaf = requestAnimationFrame(roamTick);
    var scenes = document.querySelectorAll('.garden-scene');
    for (var s = 0; s < scenes.length; s++) {
      var scene = scenes[s];
      if (!scene.__roam) initScene(scene);
      var W = scene.clientWidth, H = scene.clientHeight;
      if (!W || !H) continue;
      var dt = Math.min(0.05, (now - (scene.__last || now)) / 1000); scene.__last = now;
      var list = scene.__roam;
      for (var j = 0; j < list.length; j++) {
        var st = list[j];
        if (!st.el || !st.el.isConnected) continue;
        stepRoam(st, W, H, now, dt);
      }
    }
  }
  function startRoam() { if (!roamRaf) roamRaf = requestAnimationFrame(roamTick); }
  function pokeRoamer(el) {
    var scene = el.closest ? el.closest('.garden-scene') : null; if (!scene) return;
    if (!scene.__roam) initScene(scene);
    var st = null;
    (scene.__roam || []).forEach(function (x) { if (x.el === el) st = x; });
    if (!st) return;
    var list = phrasesFor(st);
    var txt = list[Math.floor(Math.random() * list.length)];
    if (st.kind !== 'avatar' && Math.random() < 0.5) { var vibes = ['♡', '💕', '♪', '✨']; txt = vibes[Math.floor(Math.random() * 4)]; }
    showBubble(st, txt, performance.now(), 2000);
    st.pauseUntil = Math.max(st.pauseUntil, performance.now() + 900);
  }

  /* ── 전체 렌더 ───────────────────────────── */
  APP.renderApp = function (opts) {
    opts = opts || {};
    var root = $('app'); if (!root) return;
    var scrollY = opts.keepScroll ? (window.scrollY || window.pageYOffset || 0) : null;
    if (!APP.profile) {
      root.className = 'no-dock';
      root.innerHTML = welcomeHTML();
      return;
    }
    if (APP.profile === 'admin') {
      root.className = 'no-dock admin-mode';
      root.innerHTML = adminHeaderHTML() + adminHTML();
    } else {
      root.className = '';
      root.innerHTML = topbarHTML() + parentMainHTML();
    }
    if (scrollY !== null) window.scrollTo(0, scrollY);
    startRoam();
  };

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
      case 'openStudy': APP.openSheet('study'); break;
      case 'openRoutines': APP.openSheet('routines'); break;
      case 'openShop': APP.openSheet('shop'); break;
      case 'openCloset': APP.openSheet('closet'); break;
      case 'openCompete': APP.openSheet('compete'); break;
      case 'openSettings': APP.openSheet('settings'); break;
      case 'openInventory': APP.openSheet('inventory'); break;
      case 'openPeek': APP.openSheet('peek', { key: APP.otherKey(APP.profile) }); break;
      case 'goStudy': APP.openSheet('study'); break;
      case 'goHome': case 'goGarden': APP.closeSheet(); break;
      case 'goHomeTab': APP.closeSheet(); window.scrollTo(0, 0); break;
      case 'speak': APP.speak(t.getAttribute('data-text'), parseFloat(t.getAttribute('data-rate')) || 0.95, t); break;
      case 'answer': APP.answerQuiz(Number(t.getAttribute('data-q')), Number(t.getAttribute('data-i'))); break;
      case 'finishStudy': APP.finishStudy(); break;
      case 'backToToday': APP.setReviewDay(0); break;
      case 'toggleRoutine': APP.toggleRoutine(t.getAttribute('data-id')); break;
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
      case 'shopCat': APP.shopCat = t.getAttribute('data-cat'); APP.renderSheet(); break;
      case 'buyItem': APP.buyGardenItem(t.getAttribute('data-id')); break;
      case 'slotTap': APP.sheet = { type: 'itemDetail', slot: t.getAttribute('data-slot') }; APP.renderSheet(); break;
      case 'moveItem': {
        var sl = t.getAttribute('data-slot'), en = APP.activeGarden().placed[sl];
        if (en) APP.openSpotPick({ id: en.id, by: en.by }, { fromSlot: sl });
        break;
      }
      case 'removeItem': APP.removeToInventory(t.getAttribute('data-slot')); break;
      case 'placeAt': APP.placeAt(t.getAttribute('data-slot')); break;
      case 'invPlace': APP.placeFromInventory(Number(t.getAttribute('data-idx'))); break;
      case 'avCat': APP.avCat = t.getAttribute('data-cat'); APP.renderSheet(); break;
      case 'avatarPick': APP.avatarPick(t.getAttribute('data-id')); break;
      case 'settingsSave': APP.settingsSave(); break;
      case 'settingsSync': APP.syncRound(true); break;
      case 'settingsClear': APP.settingsClear(); break;
      case 'askRoleReset': APP.askRoleReset(); break;
      case 'confirmYes': APP.confirmYes(); break;
      case 'confirmNo': APP.confirmNo(); break;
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
    if (APP.renderSheet) APP.renderSheet({ quiet: true, keepScroll: true });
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
    APP.renderSheet();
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
