/* 정원 산책 v2 — 상태·계산·동작·동기화 (미미·두두 정원 분리 / 역할 고정) */
(function () {
  var P = window.PARENTS;
  var CUR = window.PARENTS_CURRICULUM || [];
  var LS_DATA = 'parents-garden-v1';
  var LS_PROFILE = 'parents-profile-v1';

  var APP = window.APP = {
    LS_DATA: LS_DATA, LS_PROFILE: LS_PROFILE,
    state: null, profile: null, sheet: null, confirm: null,
    celebrate: null, reviewDay: null,
    study: { day: null, profile: null, answers: [null, null], firstTry: [false, false] },
    shopCat: 'flower', avCat: 'hair', routineForm: null,
    CUR: CUR
  };

  /* ── 작은 유틸 ───────────────────────────── */
  function pad2(n) { return ('0' + n).slice(-2); }
  function dateKey(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function todayKey() { return dateKey(new Date()); }
  APP.todayKey = todayKey;
  APP.dateKey = dateKey;
  function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
  APP.addDays = addDays;
  function weekStartOf(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var wd = x.getDay(); x.setDate(x.getDate() + (wd === 0 ? -6 : 1 - wd)); return x; }
  function weekKeys() { var ws = weekStartOf(new Date()); var out = []; for (var i = 0; i < 7; i++) out.push(dateKey(addDays(ws, i))); return out; }
  APP.weekKeys = weekKeys;
  var WD_LABEL = { 0: '일', 1: '월', 2: '화', 3: '수', 4: '목', 5: '금', 6: '토' };
  var WD_FULL = { 0: '일요일', 1: '월요일', 2: '화요일', 3: '수요일', 4: '목요일', 5: '금요일', 6: '토요일' };
  APP.WD_LABEL = WD_LABEL; APP.WD_FULL = WD_FULL;
  function fmtDate(d) { return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + WD_FULL[d.getDay()]; }
  APP.fmtDate = fmtDate;
  function timeAgo(ts) {
    var s = Math.floor((Date.now() - ts) / 1000);
    if (s < 10) return '방금';
    if (s < 60) return s + '초 전';
    var m = Math.floor(s / 60); if (m < 60) return m + '분 전';
    var h = Math.floor(m / 60); if (h < 24) return h + '시간 전';
    return Math.floor(h / 24) + '일 전';
  }
  APP.timeAgo = timeAgo;
  function withObj(word) {
    var t = String(word || ''), ch = t.charCodeAt(t.length - 1);
    var batchim = (ch >= 0xAC00 && ch <= 0xD7A3) && ((ch - 0xAC00) % 28) !== 0;
    return t + (batchim ? '을' : '를');
  }
  APP.withObj = withObj;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  APP.esc = esc;
  APP.ownerName = function (key) { return key === 'dad' ? '두두' : '미미'; };
  APP.otherKey = function (k) { return k === 'mom' ? 'dad' : 'mom'; };

  /* ── 기본값·정규화 ────────────────────────── */
  function defaultUser(key) {
    var av = P.DEFAULT_AVATAR(key);
    return {
      name: key === 'dad' ? '두두' : '미미', avatar: av, avatarOwned: [], stars: 0, dailyStars: {},
      study: { done: {} }, routines: P.DEFAULT_ROUTINES(), routineLog: {},
      streak: { count: 0, best: 0, last: '', awarded: [] }, updatedAt: 0
    };
  }
  function defaultGarden() { return { theme: null, placed: {}, inventory: [], updatedAt: 0 }; }
  function defaultState() {
    return {
      version: 2, updatedAt: 0,
      gardens: { mom: defaultGarden(), dad: defaultGarden() },
      users: { mom: defaultUser('mom'), dad: defaultUser('dad') }
    };
  }
  function normalizeDays(arr) {
    if (!Array.isArray(arr)) return [];
    var out = [];
    arr.forEach(function (d) { d = Number(d); if (d >= 0 && d <= 6 && out.indexOf(d) < 0) out.push(d); });
    return out;
  }
  function validRoutine(r) { return r && typeof r === 'object' && typeof r.name === 'string' && r.name && Array.isArray(r.days); }
  function normalizeUser(u, key) {
    var d = defaultUser(key);
    if (!u || typeof u !== 'object') return d;
    var out = {};
    out.name = d.name;
    out.avatar = {};
    for (var k in d.avatar) out.avatar[k] = (u.avatar && typeof u.avatar[k] === 'string') ? u.avatar[k] : d.avatar[k];
    // 예전(v4 이하) 아바타 ID는 역할별 기본 헤어·의상으로 정규화 (미미 머리·옷 / 두두 머리·옷 완전 분리)
    ['hair', 'outfit'].forEach(function (cat) {
      var v = out.avatar[cat];
      var legacy = P.LEGACY_AVATAR_MAP ? P.LEGACY_AVATAR_MAP[v] : null;
      if (legacy && P.avatarItemAllowed(key, legacy)) v = legacy;
      if (!P.avatarItemAllowed(key, v)) v = d.avatar[cat];
      out.avatar[cat] = v;
    });
    if (!P.getAvatarItem(out.avatar.face)) out.avatar.face = d.avatar.face;
    if (out.avatar.hat && (!P.getAvatarItem(out.avatar.hat) || out.avatar.hat === 'hat_none')) out.avatar.hat = '';
    if (out.avatar.glasses && (!P.getAvatarItem(out.avatar.glasses) || out.avatar.glasses === 'glasses_none')) out.avatar.glasses = '';
    if (out.avatar.prop && (!P.getAvatarItem(out.avatar.prop) || out.avatar.prop === 'prop_none')) out.avatar.prop = '';
    out.avatarOwned = Array.isArray(u.avatarOwned) ? u.avatarOwned.filter(function (x) { return typeof x === 'string' && P.avatarItemAllowed(key, x); }) : [];
    out.stars = Math.max(0, Number(u.stars) || 0);
    out.dailyStars = {};
    if (u.dailyStars && typeof u.dailyStars === 'object') for (var dk in u.dailyStars) out.dailyStars[dk] = Math.max(0, Number(u.dailyStars[dk]) || 0);
    out.study = { done: {} };
    if (u.study && u.study.done && typeof u.study.done === 'object') {
      for (var day in u.study.done) {
        var e = u.study.done[day];
        if (e && typeof e === 'object' && typeof e.date === 'string') out.study.done[day] = { date: e.date, correct: Number(e.correct) || 0, total: Number(e.total) || 0 };
      }
    }
    out.routines = Array.isArray(u.routines) ? u.routines.filter(validRoutine).map(function (r) {
      return { id: String(r.id || ('r_' + Math.random().toString(36).slice(2, 8))), name: String(r.name).slice(0, 24), icon: String(r.icon || '🌱'), days: normalizeDays(r.days) };
    }) : P.DEFAULT_ROUTINES();
    out.routineLog = {};
    if (u.routineLog && typeof u.routineLog === 'object') for (var lk in u.routineLog) {
      if (Array.isArray(u.routineLog[lk])) out.routineLog[lk] = u.routineLog[lk].filter(function (x) { return typeof x === 'string'; });
    }
    var st = (u.streak && typeof u.streak === 'object') ? u.streak : {};
    out.streak = { count: Number(st.count) || 0, best: Number(st.best) || 0, last: typeof st.last === 'string' ? st.last : '', awarded: Array.isArray(st.awarded) ? st.awarded : [] };
    out.updatedAt = Number(u.updatedAt) || 0;
    return out;
  }
  var PLACE_SLOTS = ['big1', 'big2', 'mid1', 'mid2', 'mid3', 'front1', 'front2', 'pet1', 'pet2', 'path'];
  /* 정원의 모든 아이템은 그 정원 주인(owner)의 것 */
  function normEntry(e, owner) {
    if (e && typeof e === 'object' && typeof e.id === 'string' && P.getGardenItem(e.id)) return { id: e.id, by: owner };
    return null;
  }
  function normalizeGarden(g, owner) {
    g = (g && typeof g === 'object') ? g : {};
    var placed = {}, src = (g.placed && typeof g.placed === 'object') ? g.placed : {};
    PLACE_SLOTS.forEach(function (s) { var e = normEntry(src[s], owner); if (e) placed[s] = e; });
    var inv = [];
    if (Array.isArray(g.inventory)) g.inventory.forEach(function (e) { var n = normEntry(e, owner); if (n) inv.push(n); });
    var theme = normEntry(g.theme, owner);
    if (theme && P.getGardenItem(theme.id).slot !== 'theme') theme = null;
    return { theme: theme, placed: placed, inventory: inv, updatedAt: Number(g.updatedAt) || 0 };
  }
  /* 예전 공용 garden 하나뿐이던 자료는 by 를 보고 미미·두두 정원으로 나눠 옮김 */
  function migrateLegacyGarden(legacy) {
    legacy = (legacy && typeof legacy === 'object') ? legacy : {};
    var out = { mom: defaultGarden(), dad: defaultGarden() };
    var ts = Number(legacy.updatedAt) || 0;
    var src = (legacy.placed && typeof legacy.placed === 'object') ? legacy.placed : {};
    PLACE_SLOTS.forEach(function (s) {
      var e = normEntry(src[s], (src[s] && src[s].by === 'dad') ? 'dad' : 'mom'); if (!e) return;
      var owner = e.by === 'dad' ? 'dad' : 'mom';
      if (out[owner].placed[s]) out[owner].inventory.push({ id: e.id, by: owner });
      else out[owner].placed[s] = e;
    });
    if (Array.isArray(legacy.inventory)) legacy.inventory.forEach(function (e) {
      var n = normEntry(e, (e && e.by === 'dad') ? 'dad' : 'mom'); if (n) out[n.by === 'dad' ? 'dad' : 'mom'].inventory.push(n);
    });
    var lt = normEntry(legacy.theme, (legacy.theme && legacy.theme.by === 'dad') ? 'dad' : 'mom');
    if (lt && P.getGardenItem(lt.id).slot === 'theme') out[lt.by === 'dad' ? 'dad' : 'mom'].theme = lt;
    out.mom.updatedAt = ts; out.dad.updatedAt = ts;
    return out;
  }
  function normalizeDoc(doc) {
    doc = (doc && typeof doc === 'object') ? doc : {};
    var users = (doc.users && typeof doc.users === 'object') ? doc.users : {};
    var gardens;
    if (doc.gardens && typeof doc.gardens === 'object') {
      gardens = { mom: normalizeGarden(doc.gardens.mom, 'mom'), dad: normalizeGarden(doc.gardens.dad, 'dad') };
    } else {
      gardens = migrateLegacyGarden(doc.garden);
    }
    return {
      version: Number(doc.version) || 0, updatedAt: Number(doc.updatedAt) || 0,
      gardens: gardens,
      users: { mom: normalizeUser(users.mom, 'mom'), dad: normalizeUser(users.dad, 'dad') }
    };
  }
  APP.normalizeDoc = normalizeDoc;

  APP.persistLocal = function () {
    try { localStorage.setItem(LS_DATA, JSON.stringify(APP.state)); } catch (e) {}
  };
  APP.loadLocal = function () {
    var raw = '';
    try { raw = localStorage.getItem(LS_DATA) || ''; } catch (e) {}
    if (raw) { try { return normalizeDoc(JSON.parse(raw)); } catch (e) {} }
    return defaultState();
  };
  APP.defaultState = defaultState;
  APP.defaultGarden = defaultGarden;

  /* ── 역할·정원 접근 ───────────────────────── */
  APP.isParent = function () { return APP.profile === 'mom' || APP.profile === 'dad'; };
  APP.activeUser = function () { return APP.isParent() ? APP.state.users[APP.profile] : null; };
  APP.gardenOf = function (key) { return APP.state.gardens[key === 'dad' ? 'dad' : 'mom']; };
  APP.activeGarden = function () { return APP.isParent() ? APP.gardenOf(APP.profile) : null; };
  APP.gardenOwner = function () { return APP.profile === 'dad' ? 'dad' : 'mom'; };
  APP.studiedToday = function (u) { var t = todayKey(), done = u.study.done; for (var k in done) if (done[k] && done[k].date === t) return true; return false; };
  APP.doneCount = function (u) { return Object.keys(u.study.done).length; };
  APP.allDone = function (u) { return APP.doneCount(u) >= CUR.length; };
  APP.currentDay = function (u) { return Math.min(APP.doneCount(u) + 1, CUR.length); };
  /* 오늘 이미 마친 일차가 있으면 그 일차, 아니면 다음에 할 일차 */
  APP.todayStudyDay = function (u) {
    var t = todayKey();
    for (var k in u.study.done) { if (u.study.done[k] && u.study.done[k].date === t) return Number(k); }
    return APP.currentDay(u);
  };
  APP.studyDay = function (u) {
    if (APP.reviewDay) return APP.reviewDay;
    if (APP.allDone(u)) return CUR.length;
    return APP.todayStudyDay(u);
  };
  APP.weekStudyDays = function (u) {
    var wk = weekKeys(), set = {};
    for (var k in u.study.done) { var d = u.study.done[k] && u.study.done[k].date; if (wk.indexOf(d) >= 0) set[d] = 1; }
    return Object.keys(set).length;
  };
  APP.weekStars = function (u) { var wk = weekKeys(), s = 0; wk.forEach(function (d) { s += Number(u.dailyStars[d]) || 0; }); return s; };
  APP.activityDates = function (u) {
    var set = {};
    for (var k in u.study.done) { var d = u.study.done[k] && u.study.done[k].date; if (d) set[d] = 1; }
    for (var dk in u.routineLog) if (Array.isArray(u.routineLog[dk]) && u.routineLog[dk].length) set[dk] = 1;
    return set;
  };
  APP.streakNow = function (u) {
    var s = u.streak; if (!s.last) return 0;
    var t = todayKey(), y = dateKey(addDays(new Date(), -1));
    return (s.last === t || s.last === y) ? (s.count || 0) : 0;
  };
  APP.routinesToday = function (u) { var wd = new Date().getDay(); return u.routines.filter(function (r) { return r.days.indexOf(wd) >= 0; }); };
  APP.routineDoneIds = function (u, dk) { return Array.isArray(u.routineLog[dk]) ? u.routineLog[dk] : []; };
  /* 그날 루틴 체크 수로 지급되는 별 (하루 최대 P.ROUTINE_DAILY_CAP 개) */
  APP.routineDayStars = function (doneCount) {
    var n = Math.max(0, Number(doneCount) || 0);
    return Math.min(n * P.ROUTINE_REWARD, P.ROUTINE_DAILY_CAP);
  };
  APP.routineStarsToday = function (u) { return APP.routineDayStars(APP.routineDoneIds(u, todayKey()).length); };
  APP.todayRoutineStats = function (u) {
    var rts = APP.routinesToday(u), done = APP.routineDoneIds(u, todayKey());
    var n = rts.filter(function (r) { return done.indexOf(r.id) >= 0; }).length;
    return { done: n, total: rts.length };
  };
  APP.quizStats = function (u) {
    var c = 0, t = 0;
    for (var k in u.study.done) { var e = u.study.done[k]; if (e) { c += Number(e.correct) || 0; t += Number(e.total) || 0; } }
    return { correct: c, total: t, pct: t ? Math.round(c / t * 100) : null };
  };
  APP.weekdayRates = function (u) {
    var rates = [], today = new Date();
    [1, 2, 3, 4, 5, 6, 0].forEach(function (wd) {
      var scheduled = 0, done = 0;
      for (var b = 0; b < 28; b++) {
        var dt = addDays(today, -b);
        if (dt.getDay() !== wd) continue;
        var log = APP.routineDoneIds(u, dateKey(dt));
        u.routines.forEach(function (r) { if (r.days.indexOf(wd) >= 0) { scheduled++; if (log.indexOf(r.id) >= 0) done++; } });
      }
      rates.push({ d: wd, label: WD_LABEL[wd], pct: scheduled ? Math.min(100, Math.round(done / scheduled * 100)) : null });
    });
    return rates;
  };
  APP.recentActivity = function (u) {
    var list = [];
    for (var k in u.study.done) { var e = u.study.done[k]; if (e) list.push({ date: e.date, text: k + '일차 영어 공부 완료' }); }
    for (var dk in u.routineLog) {
      var ids = u.routineLog[dk] || [];
      ids.forEach(function (id) {
        var rt = null; u.routines.forEach(function (r) { if (r.id === id) rt = r; });
        list.push({ date: dk, text: (rt ? ('루틴 · ' + rt.icon + ' ' + rt.name) : '루틴 체크') });
      });
    }
    list.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    return list.slice(0, 5);
  };

  /* ── 정원 아이템 상태·계산 (정원 주인 key 기준) ── */
  APP.activeTheme = function (key) {
    var g = key ? APP.gardenOf(key) : APP.activeGarden();
    var t = g && g.theme; return (t && t.id) || 'bg_morning';
  };
  APP.themeName = function (key) {
    var it = P.getGardenItem(APP.activeTheme(key)); return it ? it.name : '아침 정원';
  };
  APP.placedOf = function (id, key) {
    var g = key ? APP.gardenOf(key) : APP.activeGarden(); if (!g) return [];
    var out = [], p = g.placed; for (var s in p) if (p[s] && p[s].id === id) out.push(s); return out;
  };
  APP.inventoryOf = function (id, key) {
    var g = key ? APP.gardenOf(key) : APP.activeGarden(); if (!g) return [];
    return g.inventory.filter(function (e) { return e.id === id; });
  };
  APP.itemState = function (item, key) {
    var g = key ? APP.gardenOf(key) : APP.activeGarden(); if (!g) return { owned: false, where: null, count: 0 };
    if (item.slot === 'theme') {
      if (g.theme && g.theme.id === item.id) return { owned: true, where: 'theme', count: 1 };
      var inv = APP.inventoryOf(item.id, key);
      return inv.length ? { owned: true, where: 'inventory', count: inv.length } : { owned: false, where: null, count: 0 };
    }
    var pl = APP.placedOf(item.id, key), iv = APP.inventoryOf(item.id, key), n = pl.length + iv.length;
    if (!n) return { owned: false, where: null, count: 0 };
    return { owned: true, where: pl.length ? 'placed' : 'inventory', count: n, slots: pl };
  };
  APP.userGardenOwnedCount = function (key) {
    var g = APP.gardenOf(key), n = 0;
    for (var s in g.placed) if (g.placed[s]) n++;
    if (g.theme) n++;
    g.inventory.forEach(function () { n++; });
    return n;
  };
  APP.gardenSummary = function (key) {
    var g = APP.gardenOf(key), placed = 0, pets = 0;
    for (var s in g.placed) { if (!g.placed[s]) continue; placed++; if (s.indexOf('pet') === 0) pets++; }
    return { placed: placed, pets: pets, inventory: g.inventory.length, owned: APP.userGardenOwnedCount(key) };
  };
  APP.isAvatarOwned = function (u, item) { return item.price === 0 || u.avatarOwned.indexOf(item.id) >= 0; };
  APP.userAvatarOwnedCount = function (key) {
    var u = APP.state.users[key], n = 0, seen = {};
    P.AVATAR_ITEMS.forEach(function (it) { if (it.price === 0) { n++; seen[it.id] = 1; } });
    u.avatarOwned.forEach(function (id) { var it = P.getAvatarItem(id); if (it && it.price > 0 && !seen[id]) { seen[id] = 1; n++; } });
    return n;
  };

  /* ── 퀴즈 만들기 ─────────────────────────── */
  function seededRnd(seed) { var s = seed >>> 0; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  function pickOptions(pool, correct, lang, seed) {
    function conflict(v) {
      if (v === correct) return true;
      if (lang === 'ko') return v.indexOf(correct) >= 0 || correct.indexOf(v) >= 0;
      var a = v.toLowerCase(), b = correct.toLowerCase();
      return a.indexOf(b) >= 0 || b.indexOf(a) >= 0;
    }
    var cands = [], seen = {};
    pool.forEach(function (v) { if (!v || seen[v]) return; seen[v] = 1; if (!conflict(v)) cands.push(v); });
    var rnd = seededRnd(seed);
    for (var i = cands.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var tmp = cands[i]; cands[i] = cands[j]; cands[j] = tmp; }
    var picks = cands.slice(0, 3);
    if (picks.length < 3) pool.forEach(function (v) { if (picks.length < 3 && v !== correct && picks.indexOf(v) < 0) picks.push(v); });
    var opts = picks.slice();
    var pos = Math.floor(rnd() * (opts.length + 1));
    opts.splice(pos, 0, correct);
    return { options: opts, answer: pos };
  }
  APP.buildQuiz = function (entry, day) {
    var all = entry.words.map(function (w) { return { en: w.en, ko: w.ko }; }).concat([{ en: entry.idiom.en, ko: entry.idiom.ko }], entry.talk.map(function (t) { return { en: t.en, ko: t.ko }; }));
    var w = entry.words[(day - 1) % entry.words.length];
    var q1 = pickOptions(all.map(function (x) { return x.ko; }), w.ko, 'ko', day * 131 + 17);
    q1.prompt = '‘' + w.en + '’의 뜻은 무엇일까요?';
    var target = (day % 2 === 0) ? { en: entry.idiom.en, ko: entry.idiom.ko } : entry.talk[(day - 1) % entry.talk.length];
    var q2 = pickOptions(all.map(function (x) { return x.en; }), target.en, 'en', day * 173 + 29);
    q2.prompt = '‘' + target.ko + '’는 영어로 무엇일까요?';
    return [q1, q2];
  };

  /* ── 말하기 (Web Speech API) ─────────────── */
  var speech = { voice: null, supported: ('speechSynthesis' in window) && typeof SpeechSynthesisUtterance !== 'undefined' };
  function pickVoice() {
    if (!speech.supported) return null;
    var vs = [];
    try { vs = window.speechSynthesis.getVoices() || []; } catch (e) {}
    var en = vs.filter(function (v) { return /^en([-_]|$)/i.test(v.lang || ''); });
    var us = en.filter(function (v) { return /^en[-_]US/i.test(v.lang || ''); });
    var pool = us.length ? us : en;
    var pref = pool.filter(function (v) { return /google|samantha|siri|natural|premium|us english/i.test(v.name || ''); });
    speech.voice = pref[0] || pool[0] || null;
    return speech.voice;
  }
  if (speech.supported) {
    pickVoice();
    try { window.speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
  }
  APP.speechSupported = function () { return speech.supported; };
  APP.speak = function (text, rate, btn) {
    if (!speech.supported) { APP.toast && APP.toast('이 기기에서는 소리를 들려줄 수 없어요'); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'en-US'; u.rate = rate || 0.95; u.pitch = 1;
      if (!speech.voice) pickVoice();
      if (speech.voice) u.voice = speech.voice;
      if (btn) {
        u.onstart = function () { btn.classList.add('speaking'); };
        u.onend = u.onerror = function () { btn.classList.remove('speaking'); };
      }
      window.speechSynthesis.speak(u);
    } catch (e) { APP.toast && APP.toast('소리를 재생하지 못했어요'); }
  };

  /* ── 동기화 (정원·사용자 각각 최신 updatedAt 기준 병합) ── */
  var Sync = window.Sync;
  var syncState = { busy: false, again: false, timer: null };

  function stableStr(x) {
    if (x === null || typeof x !== 'object') return JSON.stringify(x === undefined ? null : x);
    if (Array.isArray(x)) return '[' + x.map(stableStr).join(',') + ']';
    return '{' + Object.keys(x).sort().map(function (k) { return JSON.stringify(k) + ':' + stableStr(x[k]); }).join(',') + '}';
  }
  function canonGarden(g) {
    var out = { theme: g.theme || null, placed: {}, inventory: g.inventory || [], updatedAt: g.updatedAt || 0 };
    PLACE_SLOTS.forEach(function (s) { if (g.placed && g.placed[s]) out.placed[s] = g.placed[s]; });
    return out;
  }
  function canonDoc(doc) {
    var out = { version: doc.version || 0, updatedAt: doc.updatedAt || 0, gardens: {}, users: {} };
    ['mom', 'dad'].forEach(function (k) { out.gardens[k] = canonGarden(doc.gardens[k]); });
    ['mom', 'dad'].forEach(function (k) {
      var u = doc.users[k];
      out.users[k] = { name: u.name, avatar: u.avatar, avatarOwned: u.avatarOwned, stars: u.stars, dailyStars: u.dailyStars, study: u.study, routines: u.routines, routineLog: u.routineLog, streak: u.streak, updatedAt: u.updatedAt };
    });
    return out;
  }
  APP.sameContent = function (a, b) { return stableStr(canonDoc(a)) === stableStr(canonDoc(b)); };
  APP.mergeDoc = function (local, remote) {
    local = normalizeDoc(local); remote = normalizeDoc(remote);
    var out = { version: Math.max(local.version, remote.version), updatedAt: Math.max(local.updatedAt, remote.updatedAt), gardens: {}, users: {} };
    ['mom', 'dad'].forEach(function (k) {
      /* 미미 정원과 두두 정원은 따로따로 최신것을 고름 — 서로 덮어쓰지 않음 */
      var g = (remote.gardens[k].updatedAt > local.gardens[k].updatedAt) ? remote.gardens[k] : local.gardens[k];
      out.gardens[k] = g;
      out.gardens[k].updatedAt = Math.max(local.gardens[k].updatedAt, remote.gardens[k].updatedAt);
      out.users[k] = (remote.users[k].updatedAt > local.users[k].updatedAt) ? remote.users[k] : local.users[k];
    });
    return out;
  };

  APP.syncRound = function (manual) {
    if (!Sync.isConnected()) { if (manual) APP.toast('세온 설정에서 먼저 연결해 주세요'); return Promise.resolve({ skipped: true }); }
    if (syncState.busy) { syncState.again = true; return Promise.resolve({ busy: true }); }
    syncState.busy = true;
    var pushed = false, error = null, changedByRemote = false;
    var run = (async function () {
      for (var attempt = 0; attempt < 3; attempt++) {
        var rem = await Sync.getRemote();
        var remoteDoc = (rem.exists && rem.doc) ? normalizeDoc(rem.doc) : null;
        var merged = remoteDoc ? APP.mergeDoc(APP.state, remoteDoc) : normalizeDoc(APP.state);
        if (remoteDoc && APP.sameContent(merged, remoteDoc)) {
          if (!APP.sameContent(merged, APP.state)) { APP.state = merged; APP.persistLocal(); changedByRemote = true; }
          Sync.setSha(rem.sha); Sync.markSynced();
          break;
        }
        merged.version = Math.max(APP.state.version || 0, remoteDoc ? remoteDoc.version : 0) + 1;
        merged.updatedAt = Date.now();
        try {
          var res = await Sync.putRemote(merged, rem.exists ? rem.sha : null);
          APP.state = merged; APP.persistLocal();
          if (res.sha) Sync.setSha(res.sha);
          Sync.markSynced(); pushed = true;
          break;
        } catch (e) {
          if (e && (e.status === 409 || e.status === 422 || e.status === 404) && attempt < 2) continue;
          throw e;
        }
      }
    })();
    return run.then(function () {}, function (e) {
      error = (e && e.status !== undefined) ? Sync.errText(e.status) : Sync.errText(String((e && e.message) || e));
      Sync.setError(error);
    }).then(function () {
      syncState.busy = false;
      if (manual) APP.toast(error ? ('맞추지 못했어요 · ' + error) : (pushed ? '가족 기록을 맞췄어요' : '이미 최신이에요'));
      if (APP.onSyncDone) APP.onSyncDone({ error: error, pushed: pushed, changed: changedByRemote, manual: !!manual });
      var again = syncState.again; syncState.again = false;
      if (again && Sync.isConnected()) return APP.syncRound(false);
    });
  };
  APP.schedulePush = function () {
    if (!Sync.isConnected()) return;
    clearTimeout(syncState.timer);
    syncState.timer = setTimeout(function () { APP.syncRound(false); }, 1400);
  };
  APP.afterChange = function (opts) {
    APP.persistLocal();
    if (APP.renderApp) APP.renderApp({ keepScroll: true });
    if (APP.renderSheet) APP.renderSheet({ quiet: true, keepScroll: true });
    APP.schedulePush();
  };
  APP.bumpUser = function (key) { APP.state.users[key].updatedAt = Date.now(); APP.state.updatedAt = Date.now(); };
  APP.bumpGarden = function (key) {
    var k = key || APP.gardenOwner();
    APP.state.gardens[k].updatedAt = Date.now();
    APP.state.updatedAt = Date.now();
  };
  APP.bumpBothGardens = function () {
    var t = Date.now();
    APP.state.gardens.mom.updatedAt = t; APP.state.gardens.dad.updatedAt = t; APP.state.updatedAt = t;
  };

  APP.syncStatusText = function () {
    if (!Sync.isConnected()) return '이 기기에만 저장하는 중';
    var err = Sync.getError(), last = Sync.getLast();
    if (err) return '최근 확인 오류 · ' + err;
    if (!last) return '연결됨 · 곧 맞추는 중';
    return '마지막 확인 ' + timeAgo(last);
  };

  /* ── 역할(프로필) — 한 번 정하면 그 화면에 고정 ── */
  function clearTransient() {
    APP.sheet = null; APP.confirm = null; APP.celebrate = null; APP.reviewDay = null; APP.routineForm = null;
    APP.avCat = 'hair'; APP.shopCat = 'flower';
    APP.study = { day: null, profile: null, answers: [null, null], firstTry: [false, false] };
  }
  APP.setProfile = function (key) {
    if (['mom', 'dad', 'admin'].indexOf(key) < 0) return;
    APP.profile = key;
    try { localStorage.setItem(LS_PROFILE, key); } catch (e) {}
    clearTransient();
    if (APP.renderApp) APP.renderApp();
    if (APP.renderSheet) APP.renderSheet();
    if (key === 'admin' && Sync.isConnected()) APP.syncRound(false);
    window.scrollTo(0, 0);
  };
  APP.resetProfile = function () {
    APP.profile = null;
    try { localStorage.removeItem(LS_PROFILE); } catch (e) {}
    clearTransient();
    if (APP.renderApp) APP.renderApp();
    if (APP.renderSheet) APP.renderSheet();
    window.scrollTo(0, 0);
  };

  /* ── 팝업(코지 패널) 열기·닫기 ─────────────── */
  APP.openSheet = function (type, extra) {
    var sh = { type: type };
    if (extra) for (var k in extra) sh[k] = extra[k];
    APP.sheet = sh;
    if (APP.renderSheet) APP.renderSheet();
  };
  APP.closeSheet = function () {
    if (APP.sheet && APP.sheet.type === 'study') APP.celebrate = null;
    APP.sheet = null; APP.confirm = null; APP.routineForm = null;
    if (APP.renderSheet) APP.renderSheet();
  };

  /* ── 출석(연속) ──────────────────────────── */
  function touchActivity(u) {
    var s = u.streak, t = todayKey();
    if (s.last === t) return;
    var y = dateKey(addDays(new Date(), -1));
    if (s.last === y) s.count = (s.count || 0) + 1; else { s.count = 1; s.awarded = []; }
    s.last = t; s.best = Math.max(s.best || 0, s.count);
    var bonus = P.STREAK_BONUS[s.count];
    if (bonus && s.awarded.indexOf(s.count) < 0) {
      s.awarded.push(s.count);
      u.stars += bonus;
      u.dailyStars[t] = (Number(u.dailyStars[t]) || 0) + bonus;
      setTimeout(function () { APP.toast('🔥 ' + s.count + '일 연속 출석! 보너스 별 +' + bonus); }, 900);
    }
  }

  /* ── 루틴 체크 ───────────────────────────── */
  APP.toggleRoutine = function (id) {
    var u = APP.activeUser(); if (!u) return;
    var dk = todayKey(), wd = new Date().getDay();
    var rt = null; u.routines.forEach(function (r) { if (r.id === id) rt = r; });
    if (!rt || rt.days.indexOf(wd) < 0) return;
    var log = APP.routineDoneIds(u, dk).slice();
    var idx = log.indexOf(id);
    /* 일일 상한 기준으로 전후 지급 별을 비교해 차이만 반영 (4개째 체크는 별 0, 3개 이상 남기고 해제해도 차감 없음) */
    var was = APP.routineDayStars(log.length);
    if (idx >= 0) {
      log.splice(idx, 1);
      if (log.length) u.routineLog[dk] = log; else delete u.routineLog[dk];
      var lost = was - APP.routineDayStars(log.length);
      if (lost > 0) {
        u.stars = Math.max(0, u.stars - lost);
        u.dailyStars[dk] = Math.max(0, (Number(u.dailyStars[dk]) || 0) - lost);
        APP.toast('체크를 풀었어요 · 별 ' + lost + '개를 돌려놓았어요');
      } else {
        APP.toast('체크를 풀었어요 · 오늘 루틴 별은 ' + P.ROUTINE_DAILY_CAP + '개까지라 그대로예요');
      }
    } else {
      log.push(id); u.routineLog[dk] = log;
      var gain = APP.routineDayStars(log.length) - was;
      if (gain > 0) {
        u.stars += gain;
        u.dailyStars[dk] = (Number(u.dailyStars[dk]) || 0) + gain;
        APP.toast('⭐ 별 +' + gain + ' · ' + rt.name + ' 완료!');
      } else {
        APP.toast(rt.name + ' 완료! · 오늘 루틴 별은 ' + P.ROUTINE_DAILY_CAP + '개까지라 그대로예요');
      }
      touchActivity(u);
    }
    APP.bumpUser(APP.profile);
    APP.afterChange();
  };

  /* ── 루틴 저장/삭제 ──────────────────────── */
  APP.openRoutineForm = function (id) {
    var u = APP.activeUser(); if (!u) return;
    if (id) {
      var rt = null; u.routines.forEach(function (r) { if (r.id === id) rt = r; });
      if (!rt) return;
      APP.routineForm = { id: rt.id, name: rt.name, icon: rt.icon, days: rt.days.slice() };
    } else {
      APP.routineForm = { id: null, name: '', icon: '🌱', days: [1, 2, 3, 4, 5, 6, 0] };
    }
    APP.openSheet('routineForm');
  };
  APP.saveRoutineForm = function () {
    var u = APP.activeUser(); if (!u || !APP.routineForm) return;
    var form = APP.routineForm;
    var nameEl = document.getElementById('rtName');
    var name = (nameEl ? nameEl.value : form.name || '').trim().slice(0, 24);
    if (!name) { APP.toast('루틴 이름을 적어 주세요'); if (nameEl) nameEl.focus(); return; }
    var days = normalizeDays(form.days);
    if (!days.length) { APP.toast('요일을 하나 이상 골라 주세요'); return; }
    var icon = form.icon || '🌱';
    if (form.id) {
      u.routines.forEach(function (r) { if (r.id === form.id) { r.name = name; r.icon = icon; r.days = days; } });
      APP.toast('루틴을 고쳤어요');
    } else {
      u.routines.push({ id: 'r_' + Date.now().toString(36) + Math.floor(Math.random() * 900 + 100), name: name, icon: icon, days: days });
      APP.toast('새 루틴을 만들었어요');
    }
    APP.bumpUser(APP.profile);
    APP.routineForm = null;
    APP.sheet = { type: 'routines' };
    APP.afterChange();
  };
  APP.askDeleteRoutine = function (id) {
    var u = APP.activeUser(); if (!u) return;
    var rt = null; u.routines.forEach(function (r) { if (r.id === id) rt = r; });
    if (!rt) return;
    APP.confirm = { title: '루틴 지우기', msg: '‘' + rt.icon + ' ' + rt.name + '’ 루틴을 정말 지울까요?', yes: '지우기', action: 'confirmRoutineDelete', payload: id };
    APP.sheet = { type: 'confirm' };
    if (APP.renderSheet) APP.renderSheet();
  };
  APP.deleteRoutineYes = function (id) {
    var u = APP.activeUser(); if (!u) return;
    u.routines = u.routines.filter(function (r) { return r.id !== id; });
    APP.bumpUser(APP.profile);
    APP.confirm = null; APP.sheet = { type: 'routines' };
    APP.afterChange();
    APP.toast('루틴을 지웠어요');
  };

  /* ── 영어 공부 ───────────────────────────── */
  APP.ensureStudy = function () {
    var u = APP.activeUser(); if (!u) return;
    var day = APP.studyDay(u);
    if (APP.study.day !== day || APP.study.profile !== APP.profile) {
      APP.study = { day: day, profile: APP.profile, answers: [null, null], firstTry: [false, false] };
    }
  };
  APP.answerQuiz = function (qIdx, optIdx) {
    var u = APP.activeUser(); if (!u) return;
    APP.ensureStudy();
    var day = APP.study.day, entry = CUR[day - 1]; if (!entry) return;
    if (APP.studiedToday(u) && day === APP.todayStudyDay(u)) return;
    if (APP.study.answers[qIdx] !== null) return;
    var q = APP.buildQuiz(entry, day)[qIdx];
    APP.study.answers[qIdx] = optIdx;
    APP.study.firstTry[qIdx] = (optIdx === q.answer);
    if (APP.renderSheet) APP.renderSheet({ quiet: true, keepScroll: true });
    if (APP.renderApp) APP.renderApp({ keepScroll: true });
  };
  APP.finishStudy = function () {
    var u = APP.activeUser(); if (!u) return;
    if (APP.allDone(u)) { APP.toast('70일차를 모두 마쳤어요! 복습으로 들어 보세요'); return; }
    if (APP.studiedToday(u)) { APP.toast('오늘 공부는 이미 마쳤어요'); return; }
    var day = APP.currentDay(u);
    APP.ensureStudy();
    if (APP.study.day !== day) {
      APP.toast('오늘의 영어로 돌아와서 마쳐요');
      APP.reviewDay = null;
      APP.study = { day: null, profile: null, answers: [null, null], firstTry: [false, false] };
      if (APP.renderSheet) APP.renderSheet();
      return;
    }
    if (APP.study.answers[0] === null || APP.study.answers[1] === null) {
      APP.toast('퀴즈 2문제를 먼저 풀어 주세요 😊');
      var qs = document.getElementById('quizSec'); if (qs && qs.scrollIntoView) qs.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    var entry = CUR[day - 1];
    var firstOk = (APP.study.firstTry[0] ? 1 : 0) + (APP.study.firstTry[1] ? 1 : 0);
    var bonus = firstOk === 2 ? P.QUIZ_PERFECT_BONUS : 0;
    var stars = P.STUDY_REWARD + bonus;
    var t = todayKey();
    u.study.done[String(day)] = { date: t, correct: firstOk, total: 2 };
    u.stars += stars;
    u.dailyStars[t] = (Number(u.dailyStars[t]) || 0) + stars;
    touchActivity(u);
    APP.celebrate = { day: day, stars: P.STUDY_REWARD, bonus: bonus, total: stars, title: entry.title };
    APP.reviewDay = null;
    APP.bumpUser(APP.profile);
    APP.afterChange();
    var panel = document.querySelector('.pop-panel'); if (panel) panel.scrollTop = 0;
    APP.toast('오늘의 영어 완료! ⭐ +' + stars);
  };
  APP.setReviewDay = function (day) {
    var u = APP.activeUser(); if (!u) return;
    var n = Number(day) || 0;
    APP.reviewDay = (n && n !== APP.todayStudyDay(u)) ? n : null;
    APP.celebrate = null;
    APP.study = { day: null, profile: null, answers: [null, null], firstTry: [false, false] };
    if (APP.renderApp) APP.renderApp({ keepScroll: true });
    if (APP.renderSheet) APP.renderSheet();
  };

  /* ── 정원 상점·배치 (내 정원에서만) ────────── */
  function firstFreeSlot(slotType, g) {
    var ids = P.SLOT_IDS[slotType] || [];
    for (var i = 0; i < ids.length; i++) if (!g.placed[ids[i]]) return ids[i];
    return null;
  }
  APP.buyGardenItem = function (itemId) {
    var u = APP.activeUser(); if (!u) return;
    var g = APP.activeGarden(); if (!g) return;
    var owner = APP.gardenOwner();
    var item = P.getGardenItem(itemId); if (!item) return;
    if (u.stars < item.price) { APP.toast('별이 ' + (item.price - u.stars) + '개 더 필요해요'); return; }
    u.stars -= item.price;
    var entry = { id: itemId, by: owner };
    APP.bumpUser(owner);
    if (item.slot === 'theme') {
      if (g.theme) g.inventory.push(g.theme);
      g.theme = entry;
      APP.bumpGarden(owner);
      APP.sheet = null;
      APP.afterChange();
      APP.toast(APP.ownerName(owner) + ' 정원 배경이 ‘' + item.name + '’(으)로 바뀌었어요!');
      return;
    }
    var free = firstFreeSlot(item.slot, g);
    if (free) {
      g.placed[free] = entry;
      APP.bumpGarden(owner);
      APP.sheet = null;
      APP.afterChange();
      APP.toast(withObj(item.name) + ' ' + P.SLOT_LABEL[free] + '에 놓았어요!');
    } else {
      g.inventory.push(entry);
      APP.bumpGarden(owner);
      APP.persistLocal();
      APP.sheet = { type: 'spotpick', entry: entry, itemId: itemId, fromInv: g.inventory.length - 1 };
      if (APP.renderApp) APP.renderApp({ keepScroll: true });
      if (APP.renderSheet) APP.renderSheet();
      APP.toast('어느 자리에 놓을까요?');
    }
  };
  APP.openSpotPick = function (entry, opts) {
    APP.sheet = { type: 'spotpick', entry: entry, itemId: entry.id, fromInv: opts && opts.fromInv !== undefined ? opts.fromInv : undefined, fromSlot: opts && opts.fromSlot };
    if (APP.renderSheet) APP.renderSheet();
  };
  APP.placeAt = function (slot) {
    var sh = APP.sheet; if (!sh || sh.type !== 'spotpick') return;
    var g = APP.activeGarden(); if (!g) return;
    var owner = APP.gardenOwner();
    var item = P.getGardenItem(sh.entry.id); if (!item) return;
    if (item.slot !== 'theme' && (P.SLOT_IDS[item.slot] || []).indexOf(slot) < 0) return;
    var entry = { id: sh.entry.id, by: owner };
    var old = g.placed[slot] || null;
    if (item.slot === 'theme') {
      if (g.theme) g.inventory.push(g.theme);
      g.theme = entry;
    } else {
      if (sh.fromInv !== undefined && g.inventory[sh.fromInv]) {
        // 보관함에서 꺼낼 때는 인덱스가 바뀌지 않도록 먼저 제거
        g.inventory.splice(sh.fromInv, 1);
      }
      if (sh.fromSlot && g.placed[sh.fromSlot] && sh.fromSlot !== slot) delete g.placed[sh.fromSlot];
      if (old && !(sh.fromSlot === slot)) g.inventory.push(old);
      g.placed[slot] = entry;
    }
    APP.bumpGarden(owner);
    APP.sheet = null;
    APP.afterChange();
    APP.toast(withObj(item.name) + ' ' + P.SLOT_LABEL[slot] + '에 놓았어요!');
  };
  APP.removeToInventory = function (slot) {
    var g = APP.activeGarden(); if (!g) return;
    var e = g.placed[slot]; if (!e) return;
    delete g.placed[slot]; g.inventory.push(e);
    APP.bumpGarden(APP.gardenOwner());
    APP.sheet = null;
    APP.afterChange();
    APP.toast('보관함에 넣었어요');
  };
  APP.placeFromInventory = function (idx) {
    var g = APP.activeGarden(); if (!g) return;
    var owner = APP.gardenOwner();
    var e = g.inventory[idx]; if (!e) return;
    var item = P.getGardenItem(e.id); if (!item) return;
    if (item.slot === 'theme') {
      if (g.theme) g.inventory.push(g.theme);
      g.inventory.splice(idx, 1);
      g.theme = { id: e.id, by: owner };
      APP.bumpGarden(owner); APP.sheet = null; APP.afterChange();
      APP.toast('정원 배경이 ‘' + item.name + '’(으)로 바뀌었어요!');
      return;
    }
    var free = firstFreeSlot(item.slot, g);
    if (free) {
      g.inventory.splice(idx, 1);
      g.placed[free] = { id: e.id, by: owner };
      APP.bumpGarden(owner); APP.sheet = null; APP.afterChange();
      APP.toast(withObj(item.name) + ' ' + P.SLOT_LABEL[free] + '에 놓았어요!');
    } else {
      APP.openSpotPick({ id: e.id, by: owner }, { fromInv: idx });
    }
  };

  /* ── 아바타 꾸미기 ───────────────────────── */
  APP.avatarPick = function (itemId) {
    var u = APP.activeUser(); if (!u) return;
    var item = P.getAvatarItem(itemId); if (!item) return;
    if (!P.avatarItemAllowed(APP.profile, item.id)) { APP.toast('이 꾸미기는 지금 화면 주인 것만 입을 수 있어요'); return; }
    var owned = APP.isAvatarOwned(u, item);
    var value = (item.id === 'hat_none' || item.id === 'glasses_none' || item.id === 'prop_none') ? '' : item.id;
    if (!owned) {
      if (u.stars < item.price) { APP.toast('별이 ' + (item.price - u.stars) + '개 더 필요해요'); return; }
      u.stars -= item.price;
      u.avatarOwned.push(item.id);
      u.avatar[item.cat] = value;
      APP.bumpUser(APP.profile);
      APP.afterChange();
      APP.toast('샀어요! 바로 입어 봤어요 ✨');
    } else {
      u.avatar[item.cat] = value;
      APP.bumpUser(APP.profile);
      APP.afterChange();
      APP.toast('입어 봤어요!');
    }
  };

  /* ── 세온 설정 ───────────────────────────── */
  APP.settingsSave = function () {
    var tokEl = document.getElementById('setToken'), repoEl = document.getElementById('setRepo');
    var tok = tokEl ? tokEl.value.trim() : '';
    var repo = repoEl ? repoEl.value.trim() : '';
    if (tok) {
      if (!Sync.validToken(tok)) { APP.toast('토큰 형식이 아니에요 (github_pat_… 로 시작해요)'); return; }
      Sync.setToken(tok);
    } else if (!Sync.isConnected()) { APP.toast('토큰을 붙여넣어 주세요'); return; }
    if (repo) {
      if (!Sync.validRepo(repo)) { APP.toast('저장소는 “아이디/이름” 형식이에요'); return; }
      Sync.setRepo(repo);
    }
    APP.toast('연결했어요 · 가족 기록을 확인할게요');
    if (APP.renderSheet) APP.renderSheet();
    APP.syncRound(true);
  };
  APP.settingsClear = function () {
    Sync.setToken(''); Sync.setRepo(''); Sync.setError('');
    if (APP.renderSheet) APP.renderSheet();
    APP.toast('연결을 해제했어요 · 이 기기 기록은 그대로예요');
  };
  APP.askRoleReset = function () {
    APP.confirm = { title: '화면 다시 고르기', msg: '이 기기에서 볼 화면을 다시 고를까요?<br>지금 기록은 그대로 남아요.', yes: '다시 고르기', action: 'confirmRoleReset' };
    APP.sheet = { type: 'confirm' };
    if (APP.renderSheet) APP.renderSheet();
  };
  APP.confirmYes = function () {
    var c = APP.confirm; if (!c) return;
    APP.confirm = null;
    if (c.action === 'confirmRoutineDelete') APP.deleteRoutineYes(c.payload);
    else if (c.action === 'confirmRoleReset') APP.resetProfile();
  };
  APP.confirmNo = function () {
    APP.confirm = null;
    APP.sheet = APP.isParent() ? { type: 'routines' } : { type: 'settings' };
    if (APP.renderSheet) APP.renderSheet();
  };
})();
