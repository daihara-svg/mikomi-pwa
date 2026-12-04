/**
 * PWA 版の橋渡し：画面（index.html）が使う google.script.run を、API への fetch に置き換える。
 * 画面のコードは GAS 版と同じものを使えるようにするため、ここだけで差を吸収する。
 * ログインは Google Identity Services の ID トークン（1時間有効）。切れたら自動で取り直す。
 */
(function () {
  var CFG = window.MIKOMI_CONFIG || {};
  var KEY = 'mikomi_idtoken';
  var token = null, exp = 0, waiters = [], inited = false;
  try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s) { token = s.t; exp = s.e; } } catch (e) {}

  function jwtExp(t) {
    try { return JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp * 1000; } catch (e) { return 0; }
  }
  function gate() { return document.getElementById('mk-login'); }
  function showLogin(msg) {
    var g = gate();
    if (!g) {
      g = document.createElement('div');
      g.id = 'mk-login';
      g.setAttribute('style', 'position:fixed;inset:0;z-index:99;display:grid;place-content:center;gap:16px;text-align:center;' +
        'background:linear-gradient(160deg,#ff7aae,#ff4f8f 60%,#f2397e);color:#fff;font-family:"M PLUS Rounded 1c",sans-serif;padding:24px');
      g.innerHTML = '<div style="font-size:28px;font-weight:800">見込み管理</div>' +
        '<div id="mk-login-msg" style="font-size:14px;opacity:.95"></div><div id="mk-login-btn" style="display:flex;justify-content:center"></div>';
      document.body.appendChild(g);
    }
    document.getElementById('mk-login-msg').textContent = msg || 'graham.co.jp のアカウントでログインしてください';
    g.style.display = 'grid';
    if (!window.google || !google.accounts || !google.accounts.id) { setTimeout(function () { showLogin(msg); }, 300); return; }
    if (!inited) {
      google.accounts.id.initialize({
        client_id: CFG.clientId, callback: onCredential, auto_select: true, hd: 'graham.co.jp',
        itp_support: true, use_fedcm_for_prompt: true
      });
      inited = true;
    }
    var btn = document.getElementById('mk-login-btn');
    btn.innerHTML = '';
    google.accounts.id.renderButton(btn, { theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with', locale: 'ja' });
    google.accounts.id.prompt();
  }
  function onCredential(r) {
    token = r.credential; exp = jwtExp(token);
    try { sessionStorage.setItem(KEY, JSON.stringify({ t: token, e: exp })); } catch (e) {}
    var g = gate(); if (g) g.style.display = 'none';
    waiters.splice(0).forEach(function (f) { f(token); });
  }
  function getToken() {
    if (token && exp - Date.now() > 120000) return Promise.resolve(token);
    return new Promise(function (res) { waiters.push(res); showLogin(); });
  }
  function dropToken() { token = null; exp = 0; try { sessionStorage.removeItem(KEY); } catch (e) {} }

  var DEMO = /[?&]demo\b/.test(location.search) || !CFG.clientId;
  function callApi(fn, arg, retried) {
    if (DEMO) {
      return new Promise(function (res) {
        setTimeout(function () {
          var f = window.MIKOMI_DEMO_API && window.MIKOMI_DEMO_API[fn];
          res(f ? JSON.parse(JSON.stringify(f(arg === undefined ? null : arg))) : { ok: false, code: 'ERROR', message: 'デモにない関数です' });
        }, 250);
      });
    }
    return getToken().then(function (t) {
      var ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
      if (ac) setTimeout(function () { ac.abort(); }, 40000);
      return fetch(CFG.apiUrl, {
        method: 'POST', redirect: 'follow', signal: ac ? ac.signal : undefined,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // text/plain にして事前確認（CORS）を起こさない
        body: JSON.stringify({ fn: fn, arg: arg === undefined ? null : arg, idToken: t })
      });
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      if (j && j.code === 'UNAUTH' && !retried) { dropToken(); return callApi(fn, arg, true); }
      return j;
    });
  }

  function runner(ok, ng) {
    return new Proxy({}, {
      get: function (_, name) {
        if (name === 'withSuccessHandler') return function (h) { return runner(h, ng); };
        if (name === 'withFailureHandler') return function (h) { return runner(ok, h); };
        return function (arg) {
          callApi(String(name), arg).then(function (r) { if (ok) ok(r); }, function (e) { if (ng) ng(e); });
        };
      }
    });
  }
  window.google = window.google || {};
  window.google.script = { run: runner(null, null) };
  window.mikomiLogout = function () { dropToken(); if (window.google.accounts) google.accounts.id.disableAutoSelect(); location.reload(); };
})();
