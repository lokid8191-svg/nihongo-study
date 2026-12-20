/* 정원 산책 v2 — 비공개 GitHub 저장소 동기화 (task-private-data / parents/parents-data.json)
   파일 구조: { version, updatedAt, gardens: { mom, dad }, users: { mom, dad } } — 미미·두두 정원은 app-core.js mergeDoc 에서 각각 최신 updatedAt 기준으로 따로 병합 */
window.Sync = (function () {
  var API = 'https://api.github.com';
  var DEFAULT_REPO = 'lokid8191-svg/task-private-data';
  var FILE_PATH = 'parents/parents-data.json';

  var K_TOKEN = 'parents_gh_token';
  var K_REPO = 'parents_gh_repo';
  var K_SHA = 'parents_gh_sha';
  var K_LAST = 'parents_gh_last';
  var K_ERR = 'parents_gh_err';

  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function setLs(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }

  function getToken() { return ls(K_TOKEN).trim(); }
  function setToken(t) { setLs(K_TOKEN, String(t || '').trim()); }
  function getRepo() { return (ls(K_REPO) || DEFAULT_REPO).trim(); }
  function setRepo(r) { var s = String(r || '').trim(); if (s && s !== DEFAULT_REPO) setLs(K_REPO, s); else setLs(K_REPO, ''); }
  function isConnected() { return !!getToken(); }
  function getSha() { return ls(K_SHA); }
  function setSha(s) { setLs(K_SHA, s); }
  function getLast() { return Number(ls(K_LAST) || 0) || 0; }
  function markSynced() { setLs(K_LAST, String(Date.now())); setLs(K_ERR, ''); }
  function setError(msg) { setLs(K_ERR, String(msg || '').slice(0, 120)); }
  function getError() { return ls(K_ERR); }
  function markError(status) { setError(errText(status)); }
  function errText(s) {
    if (s === 401) return '토큰 오류 (401)';
    if (s === 403) return '권한 부족 (403)';
    if (s === 404) return '저장소/파일 없음 (404)';
    if (s === 409 || s === 422) return '충돌 (' + s + ')';
    if (s === 0) return '네트워크 연결 안 됨';
    if (typeof s === 'string' && s) return s;
    return '오류 (' + s + ')';
  }
  function validToken(t) { return /^(github_pat_[A-Za-z0-9_]+|gh[psou]_[A-Za-z0-9]+)$/.test(String(t || '').trim()); }
  function validRepo(r) { return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(String(r || '').trim()); }

  function headers(extra) {
    var h = {
      'Authorization': 'Bearer ' + getToken(),
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (extra) for (var k in extra) h[k] = extra[k];
    return h;
  }
  function utf8ToB64(str) {
    var bytes = new TextEncoder().encode(str), bin = '', CH = 0x8000;
    for (var i = 0; i < bytes.length; i += CH) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    return btoa(bin);
  }
  function b64ToUtf8(b64) {
    var bin = atob(String(b64 || '').replace(/\s+/g, ''));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }
  function fileUrl() { return API + '/repos/' + getRepo() + '/contents/' + FILE_PATH; }
  function httpErr(status) { return { status: status || 0 }; }

  function getRemote() {
    return fetch(fileUrl() + '?_=' + Date.now(), { method: 'GET', headers: headers(), cache: 'no-store' })
      .catch(function () { throw httpErr(0); })
      .then(function (r) {
        if (r.status === 404) return { exists: false, sha: '', doc: null };
        if (r.status === 401) throw httpErr(401);
        if (r.status === 403) throw httpErr(403);
        if (!r.ok) throw httpErr(r.status);
        return r.json().then(function (j) {
          var text = '';
          try { text = b64ToUtf8(j.content); } catch (e) { text = ''; }
          var doc = null;
          try { doc = JSON.parse(text); } catch (e2) { doc = null; }
          if (!doc || typeof doc !== 'object') return { exists: true, sha: j.sha || '', doc: null, corrupt: true };
          return { exists: true, sha: j.sha || '', doc: doc };
        });
      });
  }

  function putRemote(doc, sha) {
    var body = {
      message: 'parents: 정원 산책 데이터 저장 ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC',
      content: utf8ToB64(JSON.stringify(doc))
    };
    if (sha) body.sha = sha;
    return fetch(fileUrl(), {
      method: 'PUT', headers: headers({ 'Content-Type': 'application/json' }), cache: 'no-store', body: JSON.stringify(body)
    }).catch(function () { throw httpErr(0); })
      .then(function (r) {
        if (!r.ok) throw httpErr(r.status);
        return r.json().then(function (j) { return { sha: (j && j.content && j.content.sha) || '' }; });
      });
  }

  /* #pat=...&repo=... 한 번만 받아 저장하고 주소에서 즉시 지웁니다 */
  function absorbHash() {
    var h = location.hash || '';
    if (h.length < 2) return false;
    var q = new URLSearchParams(h.slice(1));
    var pat = q.get('pat') || q.get('token');
    var repo = q.get('repo');
    if (!pat && !repo) return false;
    if (pat) {
      if (validToken(pat)) setToken(pat);
    }
    if (repo && validRepo(repo)) setRepo(repo);
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    return true;
  }

  return {
    DEFAULT_REPO: DEFAULT_REPO, FILE_PATH: FILE_PATH,
    K_TOKEN: K_TOKEN, K_REPO: K_REPO, K_SHA: K_SHA, K_LAST: K_LAST, K_ERR: K_ERR,
    getToken: getToken, setToken: setToken, getRepo: getRepo, setRepo: setRepo,
    isConnected: isConnected, getSha: getSha, setSha: setSha,
    getLast: getLast, markSynced: markSynced, setError: setError, getError: getError, markError: markError,
    errText: errText, validToken: validToken, validRepo: validRepo,
    getRemote: getRemote, putRemote: putRemote, absorbHash: absorbHash
  };
})();
