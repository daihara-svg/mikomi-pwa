/**
 * デモ版（?demo を付けて開いたとき）：シートにつながず、架空のデータで画面を動かす。
 * 会社名・人名・金額はすべて架空。みんなに見せる用。
 */
(function () {
  var today = (function () { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })();
  function addDays(n) { var d = new Date(today + 'T00:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function hm() { var d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  var areas = ['港区', '中央区', '新宿区', '渋谷区', 'リスト外×ambiリスト'];
  var heads = ['さくら', 'みなと', 'あおば', 'ひかり', 'こもれび', 'はるかぜ', 'ほしぞら', 'つばさ', 'いろは', 'みらい', 'あさひ', 'しずく'];
  var tails = ['商事', 'テック', '工務店', 'システムズ', 'デザイン', 'ラボ', 'フーズ', 'ロジスティクス'];
  var memos = ['', '担当は人事の方。来月また連絡', '受付で不在。午後が狙い目', '採用は春から本格化とのこと', '資料送付済み。反応待ち', ''];
  var P = [];
  for (var i = 0; i < 60; i++) {
    var area = areas[i % areas.length];
    var name = '株式会社' + heads[i % heads.length] + tails[(i * 3) % tails.length] + (i >= 24 ? '（デモ' + (i + 1) + '）' : '');
    var next = i < 14 ? addDays(-(i % 5)) : i < 30 ? addDays((i % 9) + 1) : null;
    P.push({
      key: area + '!' + (i + 2), sheet: area, row: i + 2, rowCheckId: 'DEMO' + i, area: area,
      kb: i % 4 === 0 ? '現アナ' : 'SFあり', customerId: 'DEMO' + String(1000 + i), name: name,
      addr: '東京都' + (area.indexOf('区') > 0 ? area : '港区') + 'デモ町' + (i % 9 + 1) + '-' + (i % 5 + 1),
      contact: area.indexOf('ambi') >= 0 ? '採用ご担当 様' : null, tel: area.indexOf('ambi') >= 0 ? '03-0000-' + String(1000 + i) : null,
      listSrc: area.indexOf('ambi') >= 0 ? 'ambi/IT' : null, memo: memos[i % memos.length], next: next,
      called: i % 3 === 0, touched: i % 7 === 0, ng: false, ngSupported: area.indexOf('ambi') < 0,
      lastResult: null,
      sf: i % 6 === 0 ? { owner: '自分', mine: true, apoBan: false, lastCall: addDays(-27), lastResult: '不在', lastApo: null, recordUrl: null, fetchedAt: today.replace(/-/g, '/') + ' 08:30', match: 'ID' }
        : i % 11 === 5 ? { owner: 'ほかの営業', mine: false, apoBan: false, lastCall: addDays(-3), lastResult: '担当NG', lastApo: null, recordUrl: null, fetchedAt: today.replace(/-/g, '/') + ' 08:30', match: 'ID' } : null
    });
  }
  P.forEach(function (p) { if (p.sf && p.sf.mine) { p.holdAlert = true; p.holdDays = 27; } });
  var D = [
    ['運用中', 'マイナビ転職', 900000], ['ヨミ', 'Indeed', 300000], ['ヨミ', 'ビズリーチ（運用代行）', 1500000],
    ['立ち上げ', 'doda', null], ['受注掘り起こし', 'エン転職', 600000], ['運用中', 'ジョブメドレー（運用代行）', 450000]
  ].map(function (x, i) {
    return { row: i + 2, rowCheckId: 'DEMOD' + i, customerId: 'DEMOD' + i, name: '株式会社' + heads[(i + 5) % heads.length] + tails[(i + 2) % tails.length],
      status: x[0], product: x[1], amount: x[2], amountRaw: x[2] ? x[2].toLocaleString('ja-JP') + '円' : '（記入なし）',
      next: addDays(i + 1), lastMtg: addDays(-(i + 3)), lastTouch: addDays(-i), latest: (i + 1) + '日前 メール：提案資料を送付し確認を依頼',
      result: '', nextCall: i % 2 ? addDays(i + 2) : null, noChance: false, address: '東京都港区デモ町' + (i + 1), tel: i % 3 === 2 ? null : '03-0000-' + String(2000 + i) };
  });

  function demoNk(n) { return String(n).normalize('NFKC').replace(/株式会社|有限会社|\s/g, '').toLowerCase(); }
  var DEMO_YOMI = { items: [
    { tab: 'デモ', row: 21, owner: 'demo@example.com', name: D[1].name, phase: '回答待ち', rank: 'B', answer: addDays(3).slice(5).replace('-', '/'), media: 'Indeed', month: '12月', sales: 300000, gross: 60000, tanto: 'デモ', kubun: '新規', next: '見積を再送して決裁者と再提案', note: '' },
    { tab: 'デモ', row: 22, name: D[1].name, phase: '回答待ち', rank: 'B', answer: addDays(3).slice(5).replace('-', '/'), media: '運用代行', month: '12月', sales: 100000, gross: 100000, tanto: 'デモ', kubun: '新規', next: '', note: '' },
    { tab: 'デモ', row: 23, name: '株式会社みなみ精工', phase: '再訪問待ち', rank: 'D', answer: '', media: 'マイナビ転職', month: '1月', sales: 600000, gross: 330000, tanto: 'デモ', kubun: 'リピート', next: '1月に再訪', note: '' }
  ], error: null };
  var DEMO_OPS = { items: [
    { tab: 'デモ', row: 5, tanto: 'デモ', updated: addDays(-2), name: D[0].name, media: 'マイナビ転職', start: addDays(-30), end: addDays(9), status: '掲載中', apply: 15, offer: 1, join: 0, ticket: '単発', support: 'CS', review: '12/10', note: '' },
    { tab: 'デモ', row: 6, tanto: 'デモ', name: D[0].name, media: 'Air work', start: addDays(-60), end: addDays(-3), status: '掲載終了', apply: 46, offer: 3, join: 1, ticket: '単発', support: '', review: '', note: '' },
    { tab: 'デモ', row: 7, tanto: 'デモ', name: '株式会社ひかり物流', media: 'ビズリーチ', start: addDays(5), end: addDays(185), status: '準備中', apply: 0, offer: 0, join: 0, ticket: '単発', support: 'CS', review: '未定', note: '' }
  ], error: null };
  var DEMO_EATS = [{ id: 'e' + Math.floor(Date.now() / 6e5), name: 'デモ次郎', food: 'おにぎり', tier: 5, gold: true, at: Date.now() - 6e4 }];
  var DEMO_TASKS = { manual: [{ id: 'm1', kind: '発注書送付', title: '発注書送付', co: '株式会社ひかり物流', due: addDays(1), created: 0 }], done: {} };
  function demoCal() {
    var t = new Date(), at = function (dd, h) { var x = new Date(t.getFullYear(), t.getMonth(), t.getDate() + dd, h, 0); return x.toISOString(); };
    var it = [
      { owner: 'demo@example.com', member: 'あなた', title: '【商談】' + D[1].name + '様 Indeed運用のご提案', start: at(2, 14), domains: ['example.co.jp'], people: [{ email: 'suzuki@example.co.jp', name: '鈴木 次郎', ext: true }], memo: null },
      { owner: 'demo@example.com', member: 'あなた', title: D[4].name + '様 掘り起こし面談', start: at(5, 10), domains: ['example.jp'], memo: null },
      { id: 'ev3', owner: 'demo@example.com', member: 'あなた', title: '【振り返り】' + D[0].name + '様', start: at(-3, 15), domains: ['example.com'], people: [{ email: 'tanaka@example.com', name: '田中 一郎', ext: true }, { email: 'yamada@example.com', name: '山田 花子', ext: true }, { email: 'boss@graham.example', name: '上長', ext: false }], memo: { id: 'demo-memo-000000000000', title: 'Gemini によるメモ', url: 'https://docs.google.com/' } }
    ];
    it.forEach(function (c) { c.nkey = demoNk(c.title); });
    return { items: it, errors: [] };
  }
  function demoMark(deals) {
    var y = {}, o = {};
    DEMO_YOMI.items.forEach(function (x) { x.nkey = demoNk(x.name); y[x.nkey] = 1; });
    DEMO_OPS.items.forEach(function (x) { x.nkey = demoNk(x.name); o[x.nkey] = 1; });
    deals.forEach(function (d) { d.nkey = demoNk(d.name); d.onYomi = !!y[d.nkey]; d.onOps = !!o[d.nkey]; });
    return deals;
  }
  var logs = [], seq = 0;
  // デモのコレクション（少しだけ集まった状態）
  var col = { forms: { '0:basic': { n: 1 }, '1:basic': { n: 1 }, '2:arm': { n: 1 }, '3:wing': { n: 1 } }, costumes: { 'コック': { n: 1 }, 'えいぎょうマン': { n: 1 }, 'まほうつかい': { n: 1 } }, foods: { 'おにぎり': { n: 2 }, 'カレーライス': { n: 1 }, 'うんこ': { n: 1 }, 'おすし（まぐろ）（金）': { n: 1 } } };
  var GACHA = [[5, '伝説のごちそう', 0.03, ['おすし（まぐろ）', 'メロン']], [4, 'ごちそう', 0.12, ['ハンバーガー', 'ショートケーキ']], [3, 'ちょっといいごはん', 0.25, ['カレーライス', 'ラーメン']], [2, 'ふつうのごはん', 0.35, ['おにぎり', 'うどん']], [1, 'はずれ', 0.25, ['うんこ']]];
  function demoGacha() { var r = Math.random(), a = 0; for (var i = 0; i < GACHA.length; i++) { a += GACHA[i][2]; if (r < a) break; } var g = GACHA[Math.min(i, 4)]; var o = { tier: g[0], tierName: g[1], food: g[3][Math.floor(Math.random() * g[3].length)], stars: g[0], gold: Math.random() < 0.01 }; var k = o.food + (o.gold ? '（金）' : ''); o.isNew = !col.foods[k]; col.foods[k] = col.foods[k] || { n: 0 }; col.foods[k].n++; return o; }
  var zoomCalls = 37;
  var pet = { total: 642, hist: [] };
  for (var k = 13; k >= 1; k--) pet.hist.push({ date: addDays(-k), count: 30 + ((k * 17) % 50) });
  var lastFed = Date.now() - 8 * 60000;

  function counts() {
    var c = { calls: 0, touch: 0, apo: 0 };
    logs.forEach(function (l) { if (l.undone || !l.result) return; c.calls++; if (['担当接触', '資料送付', 'アポ獲得'].indexOf(l.result) >= 0) c.touch++; if (l.result === 'アポ獲得') c.apo++; });
    return c;
  }
  var STAGES = [['たまご', 0], ['ベビー', 100], ['こども', 300], ['ヤング', 700], ['おとな', 1500], ['ヌシ', 3000], ['レジェンド', 6000]];
  var flagged = {};
  var petName = 'Gぱっち';
  function goals(ate) {
    var c = counts(), calls = zoomCalls + c.calls;
    var total = pet.total + calls, s = 0;
    while (s + 1 < STAGES.length && total >= STAGES[s + 1][1]) s++;
    var nx = STAGES[s + 1];
    var idle = Math.round((Date.now() - lastFed) / 60000), h = new Date().getHours();
    var mood = (h < 9 || h >= 18) ? 'ねむい' : idle >= 60 ? 'はらぺこ' : idle < 15 ? 'ごきげん' : 'ふつう';
    var items = [
      { type: 'calls', label: '架電', target: 105, count: calls, cleared: calls >= 105 },
      { type: 'touch', label: '担当接触', target: null, count: c.touch, cleared: false },
      { type: 'apo', label: 'アポ', target: 1, count: c.apo, cleared: c.apo >= 1 }
    ];
    var reached = []; for (var m = 50; m <= calls; m += 50) reached.push(m);
    var newClears = items.filter(function (it) { if (!it.cleared || flagged[it.type]) return false; flagged[it.type] = 1; return true; });
    var newMs = reached.filter(function (m) { if (flagged['m' + m]) return false; flagged['m' + m] = 1; return true; });
    var others = [['デモ太郎', '3課', 88, 1, 260], ['デモ花子', '3課', 64, 0, 180], ['デモ次郎', '3課', 0, 0, 95], ['デモ三郎', '4課', 71, 0, 140], ['デモ四郎', '4課', 35, 0, 60], ['デモ五子', '3課', 102, 2, 400]];
    var FORCE = { 'デモ次郎': 0, 'デモ四郎': 1, 'デモ三郎': 2, 'デモ太郎': 3, 'デモ花子': 4, 'あなた': 5, 'デモ五子': 6 }; // 発表用：広場にたまご〜レジェンドの7段階をそろえる
    var dd = +today.slice(8, 10), first = dd <= 15, mon = +today.slice(5, 7);
    var period = { start: today.slice(0, 8) + (first ? '01' : '16'), end: today.slice(0, 8) + (first ? '15' : '30'), half: first ? '前半' : '後半',
      label: mon + '/' + (first ? 1 : 16) + '〜' + mon + '/' + (first ? 15 : 30), bizDays: 11, elapsedBizDays: 3, perDay: 100, max: 1100 };
    var mem = others.map(function (o) { return { name: o[0], team: o[1], calls: o[2], apo: o[3], isMe: false, _t: o[4] + o[2] }; })
      .concat([{ name: 'あなた', team: '4課', calls: calls, apo: c.apo, isMe: true, _t: 210 }]);
    mem.sort(function (a, b) { return (b.calls - a.calls) || (b.apo - a.apo); });
    var rk = 0, pv = null;
    mem.forEach(function (m, i) {
      var k = m.calls + ':' + m.apo; if (k !== pv) { rk = i + 1; pv = k; } m.rank = rk;
      m.cum = m._t + m.calls; m.pace = { availH: 3, expected: 60, calls: m.calls, behind: m.calls < 60, perHour: 20 }; m.apoCum = ({ 'デモ太郎': 3, 'デモ花子': 5, 'デモ次郎': 0, 'デモ三郎': 1 })[m.name] || c.apo; delete m._t;
      var ss = FORCE[m.name] != null ? FORCE[m.name] : Math.min(6, Math.floor(m.cum * 6 / 1100)), nx = ss < 6 ? Math.ceil(1100 * (ss + 1) / 6) : null;
      var brs = [['wing', 'つばさ', '1日150件以上の日がある（爆発力）'], ['arm', 'うで', '毎日80件以上をキープ（コツコツ）'], ['head', 'でかがお', '直近の日が平均を上回っている（伸び盛り）'], ['basic', 'まるまる', 'まんべんなく育っている']];
      var br = brs[3];
      m.pet = { shiny: m.name === 'デモ花子', branch: br[0], branchName: br[1], branchWhy: br[2], stage: ss, stageName: STAGES[ss][0], level: Math.floor(m.cum / 10) + 1, total: m.cum, max: 1100, toNext: nx ? nx - m.cum : 0, nextName: ss < 6 ? STAGES[ss + 1][0] : null, progress: 0.5, ate: 0 };
    });
    var tm = {};
    mem.forEach(function (m) { var t = tm[m.team] || (tm[m.team] = { team: m.team, calls: 0, apo: 0, members: 0, active: 0 }); t.calls += m.calls; t.apo += m.apo; t.members++; if (m.calls > 0) t.active++; });
    var teams = Object.keys(tm).map(function (k) { var t = tm[k]; t.perHead = t.active ? Math.round(t.calls / t.active * 10) / 10 : 0; return t; }).sort(function (a, b) { return b.perHead - a.perHead; });
    return {
      ranking: (function () {
        var pm = mem.slice().sort(function (a, b) { return b.cum - a.cum; }); pm.forEach(function (m, i) { m.cumRank = i + 1; });
        var pt = {}; pm.forEach(function (m) { var t = pt[m.team] || (pt[m.team] = { team: m.team, calls: 0, apo: 0, members: 0, active: 0 }); t.calls += m.cum; t.apo += m.apo; t.members++; if (m.cum > 0) t.active++; });
        var pts = Object.keys(pt).map(function (k) { var t = pt[k]; t.perHead = Math.round(t.calls / t.active * 10) / 10; return t; }).sort(function (a, b) { return b.perHead - a.perHead; });
        return { checkedAt: hm(), error: null, period: period, periodMembers: pm, periodTeams: pts, members: mem, teams: teams, eats: DEMO_EATS };
      })(),
      pet: { name: petName, stage: s, stageName: STAGES[s][0], level: Math.floor(total / 10) + 1, total: total, today: calls,
        nextName: nx ? nx[0] : null, toNext: nx ? nx[1] - total : 0, progress: nx ? (total - STAGES[s][1]) / (nx[1] - STAGES[s][1]) : 1,
        ate: ate || 0, lastFedAt: new Date(lastFed).toTimeString().slice(0, 5), idleMin: idle, mood: mood,
        history: pet.hist.concat([{ date: today, count: calls }]) },
      items: items, milestone: { step: 50, reached: reached, next: (Math.floor(calls / 50) + 1) * 50 },
      callsSource: 'zoom', zoom: { count: zoomCalls, checkedAt: hm(), error: null }, appCalls: c.calls, kpiError: null,
      newClears: newClears, newMilestone: newMs.length ? newMs[newMs.length - 1] : null, posted: false
    };
  }
  goals(0); // 起動時点の到達分は演出しない
  function todayCalls() {
    var hold = P.filter(function (p) { return p.holdAlert; });
    var due = P.filter(function (p) { return !p.holdAlert && !p.ng && !(p.sf && p.sf.owner && !p.sf.mine) && p.next && p.next <= today; });
    return hold.concat(due.sort(function (a, b) { return a.next < b.next ? -1 : 1; }));
  }
  var API = {
    getBootstrap: function () {
      if (/[?&]mgr\b/.test(location.search)) {
        var g0 = goals(0), sum = { apo: 3, review: 4, meeting: 9, accompany: 5 }, W = { apo: 10, review: 5, meeting: 8, accompany: 4 }, pts = 0;
        Object.keys(W).forEach(function (k) { pts += sum[k] * W[k]; });
        var st = Math.min(6, Math.floor(pts * 6 / 220));
        g0.pet = Object.assign({}, g0.pet, { name: 'マネージャーのペット', stage: st, stageName: STAGES[st][0], total: pts, max: 220, toNext: Math.max(0, Math.ceil(220 * (st + 1) / 6) - pts), nextName: st < 6 ? STAGES[st + 1][0] : null, progress: 0.4, mood: 'ごきげん' });
        return { ok: true, role: 'manager', today: today, me: 'demo@example.com', myName: 'デモ 太郎', streak: { days: 3, best: 3, today: true },
          mgr: { name: 'デモ', period: { label: '12/1〜12/15' }, points: pts, max: 220, weight: W, labels: { mail: 'メール', apo: 'アポ', review: '振り返り', meeting: '商談', accompany: '同行商談' },
            sum: sum, today: { mail: 12, apo: 1, review: 0, meeting: 2, accompany: 1 }, mailReady: true, kpiError: null,
            reminders: [{ member: 'デモ太郎', name: '株式会社さくら商事', status: '受注掘り起こし', due: addDays(-1), lastTouch: addDays(-35), latest: '10/30 メール：お礼と次回の提案時期を確認', why: '予定日を過ぎています' },
                        { member: 'デモ花子', name: '株式会社みなとテック', status: 'ヨミ', due: today, lastTouch: addDays(-3), latest: '12/01 Slack：見積の再送を依頼', why: '今日が予定日' }] },
          goals: g0, todayCalls: [], deals: demoMark(D.map(function (d, i) { return Object.assign({}, d, { owner: 'demo' + (i % 2) + '@example.com', member: i % 2 ? 'デモ花子' : 'デモ太郎' }); })), yomi: DEMO_YOMI, ops: DEMO_OPS, cal: demoCal(), tasks: DEMO_TASKS, todayLog: [], week: [], areas: [], sfLoaded: true, total: 0 };
      }
      var w = []; for (var i = 6; i >= 0; i--) w.push({ date: addDays(-i), count: i ? 30 + ((i * 13) % 40) : counts().calls });
      return { ok: true, today: today, me: 'demo@example.com', myName: 'デモ 太郎', streak: { days: 7, best: 12, today: true }, todayCalls: todayCalls(), deals: demoMark(D.filter(function (d) { return !d.noChance; })), yomi: DEMO_YOMI, ops: DEMO_OPS, cal: demoCal(), tasks: DEMO_TASKS,
        todayLog: logs.filter(function (l) { return true; }).map(function (l) { return l; }), week: w, areas: areas, sfLoaded: true, total: P.length, goals: goals(0) };
    },
    searchProspects: function (o) {
      o = o || {}; var q = (o.q || '').toLowerCase();
      var hit = P.filter(function (p) {
        if (o.area && o.area !== 'すべて' && p.area !== o.area) return false;
        if (o.status === '未架電' && p.called) return false; if (o.status === '架電済' && !p.called) return false;
        if (o.status === '接触済' && !p.touched) return false; if (o.status === '架電NG' && !p.ng) return false;
        return !q || (p.name + p.memo + p.addr).toLowerCase().indexOf(q) >= 0;
      });
      var off = o.offset || 0; return { ok: true, items: hit.slice(off, off + 100), total: hit.length };
    },
    saveCall: function (r) {
      var p = P.filter(function (x) { return x.key === r.key; })[0]; if (!p) return { ok: false, code: 'MOVED' };
      var prev = JSON.parse(JSON.stringify(p));
      if (r.result) { p.called = true; if (['担当接触', '資料送付', 'アポ獲得'].indexOf(r.result) >= 0) p.touched = true; p.lastResult = r.result; }
      if (r.memo !== undefined) p.memo = r.memo || ''; if (r.next !== undefined) p.next = r.next || null; if (r.ng !== undefined && r.ng !== null && p.ngSupported) p.ng = !!r.ng;
      var id = 'demo' + (++seq);
      logs.push({ id: id, time: hm(), name: p.name, result: r.result || null, memo: p.memo, next: p.next, undone: false, _prev: prev, _key: p.key });
      if (r.result) lastFed = Date.now();
      return { ok: true, logId: id, relocated: false, prospect: p, goals: goals(r.result ? 1 : 0), gacha: r.result === 'アポ獲得' ? demoGacha() : null };
    },
    undoCall: function (id) {
      var l = logs.filter(function (x) { return x.id === id; })[0]; if (!l || l.undone) return { ok: false, code: 'ERROR', message: '戻せません' };
      if (l._apo) { l.undone = true; return { ok: true, prospect: null, goals: goals(0) }; }
      var later = logs.some(function (x) { return !x.undone && x._key === l._key && x !== l && logs.indexOf(x) > logs.indexOf(l); });
      if (later) return { ok: false, code: 'CONFLICT' };
      var i = P.findIndex(function (x) { return x.key === l._key; }); P[i] = l._prev; l.undone = true;
      return { ok: true, prospect: P[i], goals: goals(0) };
    },
    collect: function (r) {
      r = r || {}; var news = [];
      var st = Math.max(0, Math.min(6, +r.stage || 0)), br = st >= 2 ? (r.branch || 'basic') : 'basic', fk = st + ':' + br + (r.shiny ? ':shiny' : '');
      col.forms[fk] ? col.forms[fk].n++ : (col.forms[fk] = { n: 1 }, news.push({ kind: 'forms', key: fk }));
      if (r.costume) { col.costumes[r.costume] ? col.costumes[r.costume].n++ : (col.costumes[r.costume] = { n: 1 }, news.push({ kind: 'costumes', key: r.costume })); }
      return { ok: true, collection: col, news: news };
    },
    getCollection: function () { return { ok: true, collection: col }; },
    setTheme: function (k) { return { ok: true, theme: k }; },
    afterSave: function () { return { ok: true, goals: goals(0) }; },
    lookupContact: function () { return { ok: true, phones: [{ tel: '03-0000-0000', src: 'SF' }], emails: [{ email: 'saiyo@example.co.jp', n: 6, last: null, subject: '' }], others: [], warn: null }; },
    // メンタルトレーニング（デモ：架空の回答。保存はしない）
    mtGet: function () {
      var t = new Date(), y = t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
      var ago = new Date(t.getTime() - 30 * 864e5), y30 = ago.getFullYear() + '-' + ('0' + (ago.getMonth() + 1)).slice(-2) + '-' + ('0' + ago.getDate()).slice(-2);
      return { ok: true, role: 'caller', today: y, doneToday: window.__demoMt ? 1 : 0, doneCount: 12, streak: { days: window.__demoMt ? 6 : 5, best: 9, today: !!window.__demoMt },
        plan: { lessonId: 'u1-2', title: '言われた以上をする人', unitTitle: 'ユニット1 伸びる人の土台', no: 2, total: 8, review: false, qs: [
          { id: 'u1-2a', kind: '教材', teach: '働く人には「言われたこと“もしない”人」「言われたこと“しか”しない人」「言われた“以上”をする人」がいます。', q: '架電リストを全部かけ終えたとき、「言われた以上」をする人なら次に何をすると思いますか。', model: '断られた理由やつながった会話の共通点を書き出して、翌日のトークを自分で変える。', note: '言われた以上をする人は、課題を自分で見つけて動きます。' },
          { id: 'u1-2b', kind: '教材', teach: '言われた以上をする人は、自分の成長のために主体的に行動し、問題を解決するために工夫します。', q: '最近の仕事で「言われたことしかしなかった」と思う場面を1つ挙げ、どうすれば「以上」にできたかを書いてください。', model: '例：言われた件数だけかけて終わった。つながらなかった時間帯をメモして、翌日のかける順番を変えればよかった。', note: '振り返って「次はこうする」まで書けたら十分です。' },
          { id: 'u1-2c', kind: '教材', teach: '「言われた以上」は、言われたことをやり切ったうえで、自分から一歩足すことです。', q: '上司に「この資料、明日までにまとめておいて」と頼まれました。「言われた以上」にするなら、何を足しますか。', model: '期限より早く出す。自分なりの気づきや、次にやるとよいことを一言添える。', note: '頼まれたことを外さずに、相手の次の一手が楽になるものを足します。' },
          { id: 'd-win', kind: '振り返り', teach: '自信は、自分で決めたことが「できた」経験から生まれます。出来事の大小は問いません。', q: '今日「できた」ことを、小さなことでもいいので教えてください。', model: null, note: '「できた」を重ねるほど、自信が育ちます。' },
          { id: 'f-model', kind: '定点', teach: '実現したいことをすでに実現している人の言葉や考え方は、成長の手本になります。', q: 'あなたが「こんなふうになりたい」と思う人は誰ですか。その人を選んだ理由も教えてください。いない場合は、いない理由を教えてください。', model: null, note: '30日後にもう一度聞きます。そのときの答えと比べてみましょう。' }] },
        prevFixed: { 'f-model': { date: y30, text: 'まだいません。周りの人のことをよく知らないからです。' } },
        fixed: { 'f-model': [{ date: y30, text: 'まだいません。周りの人のことをよく知らないからです。', ai: null }] },
        history: [{ id: 'x1', date: y30, at: y30 + ' 18:10', lesson: 'u1-1', qid: 'd-fail', kind: '振り返り', q: '今日うまくいかなかったことを1つと、そのおかげで気づけたことを教えてください。', text: '受付で3回続けて断られた。でも、そのおかげで最初の一言が長すぎると気づけた。', input: '音声', ai: '断られた理由を「最初の一言」まで絞れていますね。明日は一言目を15字以内にして試してみましょう。', mgr: 'ここまで振り返れていれば十分です。明日一緒にトークを見直そう。', mgrBy: '上司' }] };
    },
    mtSubmit: function () { window.__demoMt = true; return { ok: true, gacha: demoGacha(), streak: { days: 6, best: 9, today: true }, doneToday: 1 }; },
    mtComment: function (r) { return { ok: true, mgr: r.text || null, mgrBy: r.text ? '上司' : null }; },
    claimGacha: function () { if (window.__demoClaimed) return { ok: true, results: [] }; window.__demoClaimed = true; return { ok: true, results: [demoGacha()] }; },
    saveTask: function (r) {
      var st = DEMO_TASKS, t = r.task || {};
      if (r.op === 'add') { t.id = 'm' + Date.now(); t.created = Date.now(); st.manual.push(t); }
      else if (r.op === 'done' || r.op === 'undo') { var m = st.manual.filter(function (x) { return x.id === t.id; })[0]; if (m) { if (r.op === 'done') m.doneAt = Date.now(); else delete m.doneAt; } else if (r.op === 'done') st.done[t.id] = Date.now(); else delete st.done[t.id]; }
      else if (r.op === 'delete') st.manual = st.manual.filter(function (x) { return x.id !== t.id; });
      return { ok: true, tasks: JSON.parse(JSON.stringify(st)) };
    },
    lookupContacts: function () { return { ok: true, items: {}, rest: 0 }; },
    getDocs: function () { var deck = {}, review = {}; deck['みなみ精工'] = 'https://docs.google.com/presentation/'; review[String(D[0].name).replace('株式会社', '')] = 'https://docs.google.com/spreadsheets/'; return { ok: true, deck: deck, review: review, errors: [] }; },
    updateYomi: function (r) { return { ok: true, written: Object.keys(r.fields || {}).length }; },
    updateOps: function (r) { return { ok: true, written: Object.keys(r.fields || {}).length }; },
    getMemo: function () { return { ok: true, title: 'デモ商談 - Gemini によるメモ', url: 'https://docs.google.com/', hasTranscript: true,
      sections: [{ head: 'まとめ', text: 'Indeed の運用状況を確認。応募は月15件で、うち面接に進んだのは3件。\n決裁者は来週の役員会で予算を判断する。' },
                 { head: '推奨される次のステップ', text: '・相原：見積の再送（12/10まで）\n・先方：役員会の結果を連絡' }] }; },
    addProspect: function (r) {
      r = r || {}; var cid = String(r.customerId || '').trim();
      if (!cid) return { ok: false, code: 'ERROR', message: '顧客IDを入れてください（英数字）' };
      var ex = P.filter(function (x) { return x.customerId === cid; })[0];
      if (ex) { ex.next = r.next; return { ok: true, existed: true, message: '「' + ex.sheet + '」にある会社なので、次回架電日を更新しました', prospect: ex, logId: null }; }
      var row = P.length + 2, p = { key: 'アプリ追加!' + row, sheet: 'アプリ追加', row: row, rowCheckId: cid, area: 'アプリ追加', kb: '', customerId: cid, name: String(r.name || '').trim() || cid,
        addr: '', contact: null, tel: null, listSrc: null, memo: r.memo || '', next: r.next, called: false, touched: false, ng: false, ngSupported: false, lastResult: null, sf: null };
      P.push(p); return { ok: true, existed: false, prospect: p, logId: null };
    },
    addApo: function (r) {
      r = r || {}; var id = 'demo' + (++seq), name = String(r.name || '').trim() || '（会社名なし）';
      var l = { id: id, time: hm(), name: name, result: 'アポ獲得', memo: r.memo || '', next: null, undone: false, _apo: true };
      logs.push(l); lastFed = Date.now();
      return { ok: true, gacha: demoGacha(), logId: id, log: { id: id, time: l.time, name: name, result: 'アポ獲得', memo: l.memo, next: null, undone: false }, goals: goals(0) };
    },
    setPetName: function (n) {
      n = String(n || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 12);
      if (!n) return { ok: false, code: 'ERROR', message: '名前を入れてください（12文字まで）' };
      petName = n; return { ok: true, name: n };
    },
    updateDeal: function (r) {
      var d = D.filter(function (x) { return x.row === r.row; })[0]; if (!d) return { ok: false, code: 'MOVED' };
      if (r.owner) d = Object.assign(d, { owner: r.owner, member: r.owner.indexOf('demo1') === 0 ? 'デモ花子' : 'デモ太郎' });
      if (r.nextCall !== undefined) d.nextCall = r.nextCall || null; if (r.noChance) d.noChance = true;
      return { ok: true, deal: d };
    }
  };
  // 30秒ごとに Zoom の件数が少し増える（ペットのごはん演出を見せるため）
  setInterval(function () { if (Math.random() < 0.6) { zoomCalls += 1 + Math.floor(Math.random() * 3); lastFed = Date.now(); } }, 30000);
  window.MIKOMI_DEMO_API = API;
})();
