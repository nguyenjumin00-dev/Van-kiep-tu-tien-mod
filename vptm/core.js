/* Vạn Pháp Tông Môn (vptm) v1.0.0 — core.js (đặt tại vptm/core.js trên GitHub) */
(function (G) {
  'use strict';
  if (G.__VPTM_CORE && G.__VPTM_CORE.destroy) { try { G.__VPTM_CORE.destroy(); } catch (e) {} }

  var VER = '1.0.0', NS = 'vptm', TT = null, UNSUB = null;
  var TOTAL_SLOTS = 183, FAC_PER_TICK = 5, NPC_BATCH = 35, NEWS_MAX = 60;
  var BANDS = [{ k: 'truc_co', n: 'Trúc Cơ' }, { k: 'ket_dan', n: 'Kết Đan' }, { k: 'nguyen_anh', n: 'Nguyên Anh' }];
  var CHAP = [
    { t: 'Chương 1 · Khai Sơn Lập Phái', d: 'Lập tông môn.', stone: 1000, exp: 500, bt: 0.01 },
    { t: 'Chương 2 · Chiêu Binh Mãi Mã', d: 'Có ít nhất 3 đệ tử.', stone: 2000, exp: 1500, bt: 0.01 },
    { t: 'Chương 3 · Ngân Khố Dồi Dào', d: 'Ngân khố đạt 5000.', stone: 4000, exp: 3000, bt: 0.01 },
    { t: 'Chương 4 · Phân Chức Định Vị', d: 'Bổ nhiệm 1 Trưởng Lão và Đại Đệ Tử.', stone: 6000, exp: 6000, bt: 0.02 },
    { t: 'Chương 5 · Danh Chấn Nhất Phương', d: 'Thăng tông môn lên 3★.', stone: 10000, exp: 12000, bt: 0.02 },
    { t: 'Chương 6 · Tranh Phong Đại Hội', d: 'Ghi danh Vạn Tông Đại Hội 1 lần.', stone: 20000, exp: 30000, bt: 0.03 }
  ];
  var LINES = [['chien', 'Chiến Đường'], ['dan', 'Đan Đường'], ['khi', 'Khí Đường'], ['ngoai', 'Ngoại Vụ Đường']];
  var ITEM_POOL = [
    { id: 'hoi_xuan_dan', eq: false, val: 120 }, { id: 'tu_linh_dan', eq: false, val: 300 },
    { id: 'thiet_kiem', eq: true, val: 400 }, { id: 'huyen_giap', eq: true, val: 500 }
  ];
  var EQ_RE = /kiem|giap|bao_|phap_khi|trang|giay|khien|ao_/i;

  /* ---------- tiện ích ---------- */
  function mod(p) { try { return TT.core[p] || null; } catch (e) { return null; } }
  function call(m, fn) {
    try { if (m && typeof m[fn] === 'function') return m[fn].apply(m, Array.prototype.slice.call(arguments, 2)); } catch (e) {}
    return undefined;
  }
  function num(x, d) { x = +x; return isFinite(x) ? x : (d || 0); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function fmt(n) { n = Math.floor(num(n)); return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function alive(n) { return !!n && typeof n === 'object' && n.song !== false && !n.daChet && !n.chet; }
  function nm(n) { return (n && (n.ten || n.name || n.hoTen)) || '???'; }
  function plr(r) { return r.player || r.nhanVat || r.me || r; }

  function getRun(ctx) {
    return (ctx && (ctx.run || (ctx.state && ctx.state.run) || (ctx.draft && ctx.draft.run))) || null;
  }
  function readRun() {
    try {
      var s = (TT.getState && TT.getState()) || (TT.store && TT.store.getState && TT.store.getState()) || TT.state;
      if (!s) return null;
      return s.run || (s.tuTien && s.tuTien.run) || null;
    } catch (e) { return null; }
  }
  function tpl() {
    return {
      sect: { founded: false, name: '', power: 0, def: 0, fame: 0, treasury: 0, tier: 1, route: '' },
      staff: { truongLao: [], daiDe: null, chapSu: {} }, members: [], vault: [], hunts: [],
      news: [], quest: { ch: 1 }, buff: 0, cur: { f: 0, n: 0 }, reg: { pre: {}, done: {} },
      snap: {}, scan: [], scouts: [], msg: '', n: 0, ts: 0
    };
  }
  function V(r, ro) {
    var v = Object.assign(tpl(), r[NS] || {});
    ['sect', 'staff', 'quest', 'cur', 'reg'].forEach(function (k) { v[k] = Object.assign(tpl()[k], v[k] || {}); });
    if (!ro) r[NS] = v;
    return v;
  }
  function wallet(r) {
    var p = plr(r), K = ['linhThach', 'linh_thach', 'stone', 'linhThachSo'], i;
    for (i = 0; i < K.length; i++) {
      if (typeof p[K[i]] === 'number') return { o: p, k: K[i] };
      if (typeof r[K[i]] === 'number') return { o: r, k: K[i] };
    }
    return null;
  }
  function stones(r) { var w = wallet(r); return w ? w.o[w.k] : 0; }
  function addStones(r, d) {
    var w = wallet(r); if (!w || w.o[w.k] + d < 0) return false;
    w.o[w.k] += d; return true;
  }
  function addExp(r, d) {
    var p = plr(r), K = ['tuVi', 'tu_vi', 'exp', 'kinhNghiem'], i;
    for (i = 0; i < K.length; i++) if (typeof p[K[i]] === 'number') { p[K[i]] += d; return true; }
    return false;
  }
  function npcList(r) {
    var x = r.npc, out = [];
    if (!x) return out;
    if (Array.isArray(x)) x.forEach(function (n, i) { if (alive(n)) out.push({ id: n.id != null ? n.id : i, n: n }); });
    else Object.keys(x).forEach(function (k) { var n = x[k]; if (alive(n)) out.push({ id: n && n.id != null ? n.id : k, n: n }); });
    return out;
  }
  function npcById(r, id) {
    var x = r.npc; if (!x) return null;
    if (Array.isArray(x)) { for (var i = 0; i < x.length; i++) if (x[i] && (x[i].id === id || i === id)) return x[i]; return null; }
    return x[id] || null;
  }
  function realmOf(n) { var c = n && (n.canhGioi != null ? n.canhGioi : n.cg); return c == null ? '?' : String(c).replace(/_/g, ' '); }
  function pcScore(n) {
    var pc = n && n.phamChat, m = { ha: 1, trung: 2, thuong: 3, hoan_my: 4 }, t = 0, k;
    if (typeof pc === 'number') return pc;
    if (pc && typeof pc === 'object') for (k in pc) t += m[pc[k]] || 0;
    return t;
  }
  function powerOf(n) { return num(n.chienLuc != null ? n.chienLuc : (n.cl != null ? n.cl : (n.luc != null ? n.luc : n.tuVi))); }
  function slotOf(n) { var s = n && (n.slot != null ? n.slot : (n.faction != null ? n.faction : n.theLuc)); return typeof s === 'number' ? s : undefined; }
  function news(v, txt, slot, nid) {
    v.news.unshift({ t: v.n, txt: txt, slot: slot, nid: nid });
    if (v.news.length > NEWS_MAX) v.news.length = NEWS_MAX;
  }
  function bagList(r) {
    var b = r.tuiDo || r.tui || r.bag || r.inventory, out = [];
    if (!b) return out;
    if (Array.isArray(b)) b.forEach(function (it) { if (it && it.id != null && num(it.qty != null ? it.qty : it.sl, 1) > 0) out.push({ id: it.id, qty: num(it.qty != null ? it.qty : it.sl, 1) }); });
    else Object.keys(b).forEach(function (k) { var q = b[k]; if (typeof q === 'object' && q) q = q.qty != null ? q.qty : q.sl; if (num(q) > 0) out.push({ id: k, qty: num(q) }); });
    return out;
  }
  function takeFromBag(ctx, r, id, qty) {
    var td = mod('character/tui_do'), fns = ['boKhoiTui', 'layKhoiTui', 'xoaKhoiTui', 'truKhoiTui', 'removeFromBag'], i, res;
    for (i = 0; i < fns.length; i++) {
      if (td && typeof td[fns[i]] === 'function') { try { res = td[fns[i]](ctx, id, qty, 'mod'); if (res !== false) return true; } catch (e) {} }
    }
    var b = r.tuiDo || r.tui || r.bag || r.inventory; if (!b) return false;
    if (Array.isArray(b)) {
      for (i = 0; i < b.length; i++) if (b[i] && b[i].id === id) { var k = b[i].qty != null ? 'qty' : 'sl'; if (num(b[i][k]) < qty) return false; b[i][k] -= qty; return true; }
      return false;
    }
    if (typeof b[id] === 'number') { if (b[id] < qty) return false; b[id] -= qty; return true; }
    if (b[id] && typeof b[id] === 'object') { var kk = b[id].qty != null ? 'qty' : 'sl'; if (num(b[id][kk]) < qty) return false; b[id][kk] -= qty; return true; }
    return false;
  }
  function vaultAdd(v, id, qty, eq, val) {
    for (var i = 0; i < v.vault.length; i++) if (v.vault[i].id === id) { v.vault[i].qty += qty; return; }
    v.vault.push({ id: id, qty: qty, eq: !!eq, val: val || 50 });
  }
  function rank(v) { var s = v.sect; return Math.floor(s.power + s.def); }
  function memberOk(v, id) { return v.members.indexOf(id) >= 0; }
  function tierCost(v) { return v.sect.tier * 5000; }

  /* ---------- Động cơ thế giới (chạy trong addTickHook) ---------- */
  function headOf(seat) { return seat && (seat.head != null ? seat.head : (Array.isArray(seat) ? seat[0] : (typeof seat !== 'object' ? seat : undefined))); }

  function stepAwaken(ctx, r, v) {
    var fw = mod('world/faction'), ft = mod('world/faction_town'), i, slot, live, tier, hd, s;
    for (i = 0; i < FAC_PER_TICK; i++) {
      slot = (v.cur.f + i) % TOTAL_SLOTS;
      call(fw, 'realizeFaction', ctx, slot);
      call(ft, 'awakenTown', ctx, slot);
      live = r.factionLive && r.factionLive[slot];
      tier = live && (live.tier != null ? live.tier : live.cap);
      hd = headOf(r.factionSeats && r.factionSeats[slot]);
      s = v.snap[slot];
      if (s) {
        if (tier != null && s.tier != null && tier !== s.tier)
          news(v, 'Thế lực #' + slot + (num(tier) > num(s.tier) ? ' thăng cấp' : ' bị giáng cấp') + ' (' + s.tier + ' → ' + tier + ').', slot);
        if (hd != null && s.hd != null && hd !== s.hd) {
          var nn = npcById(r, hd);
          news(v, (nn ? nm(nn) : 'Kẻ lạ') + ' đoạt vị chưởng môn thế lực #' + slot + '.', slot, hd);
        }
      }
      v.snap[slot] = { tier: tier, hd: hd };
    }
    v.cur.f = (v.cur.f + FAC_PER_TICK) % TOTAL_SLOTS;
  }
  function stepSync(ctx, r, v) {
    var L = npcList(r), ns = mod('character/npc_life'), i, k;
    if (!L.length) return;
    for (i = 0; i < NPC_BATCH && i < L.length; i++) {
      k = (v.cur.n + i) % L.length;
      call(ns, 'syncNpc', ctx, L[k].id);   // tu luyện + đột phá, kể cả NPC chuaGap
    }
    v.cur.n = (v.cur.n + NPC_BATCH) % Math.max(L.length, 1);
  }
  function stepBonds(ctx, r, v) {
    var L = npcList(r), nb = mod('character/npc_bonds'), K = ['ket_giao', 'dao_lu', 'ket_thu', 'giao_thu'],
      T = ['kết giao', 'kết đạo lữ', 'kết thù', 'giao thủ'], i, a, b, ki;
    if (L.length < 2) return;
    for (i = 0; i < 4; i++) {
      a = L[rnd(L.length)]; b = L[rnd(L.length)]; if (a.id === b.id) continue;
      ki = rnd(4);
      call(nb, 'setNpcBond', ctx, a.id, b.id, K[ki]);
      if (ki === 1 || ki === 2) news(v, nm(a.n) + ' và ' + nm(b.n) + ' ' + T[ki] + '.', slotOf(a.n), a.id);
    }
  }
  function stepWar(ctx, r, v) {
    if (Math.random() > 0.12) return;
    var sw = mod('world/sect_war'), a = rnd(TOTAL_SLOTS), b = rnd(TOTAL_SLOTS), res;
    if (a === b) return;
    res = call(sw, 'startSiege', ctx, a, b);
    if (res !== undefined && res !== false) news(v, 'Thế lực #' + a + ' vây núi tranh đoạt sản nghiệp của thế lực #' + b + '.', b);
  }
  function stepSect(ctx, r, v) {
    var s = v.sect, i, h, gain, it, ids;
    if (!s.founded) return;
    s.power = 50 * s.tier + 10 * v.members.length + Math.floor(s.fame / 10);
    s.def = 30 * s.tier + 5 * v.members.length;
    s.treasury += s.tier * 20 + v.members.length * 3;
    for (i = v.hunts.length - 1; i >= 0; i--) {
      h = v.hunts[i]; h.left--;
      if (h.left > 0) continue;
      v.hunts.splice(i, 1);
      gain = (h.kind === 'dau' ? 600 : 400) * (1 + rnd(3));
      s.treasury += gain;
      if (Math.random() < 0.35) { it = ITEM_POOL[rnd(ITEM_POOL.length)]; vaultAdd(v, it.id, 1, it.eq, it.val); }
      news(v, 'Đệ tử ' + (h.kind === 'dau' ? 'đấu giá săn đồ' : 'lịch luyện') + ' trở về, nộp ' + fmt(gain) + ' vào ngân khố.');
    }
    ids = v.reg.pre;
    var gt = mod('progress/grand_tournament');
    if (gt && call(gt, 'openTerm', ctx)) {
      BANDS.forEach(function (b) { if (ids[b.k] && ids[b.k].length) registerBand(ctx, r, v, b.k, ids[b.k], true); });
    }
  }
  function onTick(ctx, h) {
    var r = getRun(ctx); if (!r) return;
    var v = V(r); v.n++;
    [stepAwaken, stepSync, stepBonds, stepWar, stepSect].forEach(function (f) { try { f(ctx, r, v); } catch (e) {} });
  }
  function btBonus(ctx) { var r = getRun(ctx); return r && r[NS] ? num(r[NS].buff) : 0; }

  /* ---------- Vạn Tông Đại Hội ---------- */
  function registerBand(ctx, r, v, cg, ids, auto) {
    var gt = mod('progress/grand_tournament'), idx = call(gt, 'grandTermIndex', ctx), key, ce, arr, added = 0;
    if (idx == null) idx = 0;
    var doneKey = cg + ':' + idx;
    if (v.reg.done[doneKey]) return 0;
    key = call(gt, 'entryKey', ctx, cg, idx) || ('vptm.' + cg + '.' + idx);
    ce = r.contestEntries = r.contestEntries || {};
    arr = ce[key] = ce[key] || [];
    ids.slice(0, 3).forEach(function (id) {
      var n = npcById(r, id); if (!n || !memberOk(v, id)) return;
      if (Array.isArray(arr)) { if (arr.indexOf(id) < 0) arr.push(id); } else if (typeof arr === 'object') arr[id] = true;
      r.flags = r.flags || {}; r.flags['grand.how.' + cg + '.' + id] = 'cu';
      var eq = v.vault.filter(function (x) { return x.eq && x.qty > 0; })[0];
      if (eq) { eq.qty--; n.trangBi = n.trangBi || []; n.trangBi.push(eq.id); }
      added++;
    });
    v.vault = v.vault.filter(function (x) { return x.qty > 0; });
    if (added) {
      v.reg.done[doneKey] = 1; v.sect.fame += 20 * added;
      news(v, (auto ? 'Cử trước: ' : '') + 'Tông ' + v.sect.name + ' ghi danh ' + added + ' đệ tử bảng ' + (BANDS.filter(function (b) { return b.k === cg; })[0] || { n: cg }).n + '.');
      if (auto) v.reg.pre[cg] = [];
    }
    return added;
  }
  function watchFight(ctx, r, v) {
    var L = npcList(r), pf = mod('combat/pupilFight'), a, b, f, res, out;
    if (L.length < 2) return 'Chưa đủ nhân vật để quan chiến.';
    a = L[rnd(L.length)]; b = L[rnd(L.length)];
    if (a.id === b.id) return 'Chưa chọn được cặp đấu, thử lại.';
    f = call(pf, 'buildPupilFight', ctx, a.id, b.id);
    res = call(pf, 'runPupilFight', ctx, f);
    out = call(pf, 'fightOutcome', res !== undefined ? res : f);
    return nm(a.n) + ' đấu ' + nm(b.n) + ' → ' + (out == null ? 'không rõ kết quả' : (typeof out === 'object' ? JSON.stringify(out).slice(0, 80) : String(out)));
  }

  /* ---------- Cổng giao dịch thống nhất ---------- */
  function onAction(ctx, args, h) {
    var r = getRun(ctx); if (!r) return;
    var v = V(r), s = v.sect, op = args.op, msg = '', amt, n, i;
    try {
      switch (op) {
        case 'scan': {
          var af = mod('admin/found'), lst = call(af, 'listFoundable', ctx) || call(af, 'scanSites', ctx) || call(af, 'nearbySites', ctx), out = [];
          if (Array.isArray(lst)) lst.forEach(function (x, i) { out.push({ route: x.route != null ? x.route : (x.slot != null ? x.slot : i), name: x.name || x.ten || ('Linh sơn #' + i) }); });
          else if (r.factionLive) Object.keys(r.factionLive).forEach(function (k) {
            var f = r.factionLive[k], kind = String((f && (f.kind || f.loai || f.type)) || '');
            if (f && !f.owner && !f.chu && /linh|mach|son/i.test(kind) && out.length < 12) out.push({ route: +k, name: (f.name || f.ten || 'Linh sơn') + ' #' + k });
          });
          v.scan = out; msg = out.length ? 'Tìm thấy ' + out.length + ' linh sơn/linh mạch vô chủ.' : 'Không tìm thấy nơi vô chủ quanh đây.';
          break;
        }
        case 'found': {
          if (s.founded) { msg = 'Đã có tông môn.'; break; }
          var nameF = String(args.name || '').trim().slice(0, 16) || 'Vạn Pháp Tông';
          var rs = call(mod('admin/found'), 'foundPlayerSect', ctx, args.route, { name: nameF, school: args.school || 'van_phap' });
          if (rs === false) { msg = 'Không thể lập phái tại đây.'; break; }
          s.founded = true; s.name = nameF; s.route = args.route; news(v, 'Tông môn ' + nameF + ' khai sơn lập phái!');
          msg = 'Lập phái thành công: ' + nameF; break;
        }
        case 'rename': { var nn2 = String(args.name || '').trim().slice(0, 16); if (s.founded && nn2) { s.name = nn2; msg = 'Đã đổi tên tông môn.'; } break; }
        case 'deposit': amt = Math.floor(num(args.amt)); if (amt > 0 && addStones(r, -amt)) { s.treasury += amt; msg = 'Nạp ' + fmt(amt) + ' vào ngân khố.'; } else msg = 'Không đủ linh thạch.'; break;
        case 'withdraw': amt = Math.floor(num(args.amt)); if (amt > 0 && s.treasury >= amt && addStones(r, amt)) { s.treasury -= amt; msg = 'Rút ' + fmt(amt) + ' từ ngân khố.'; } else msg = 'Ngân khố không đủ.'; break;
        case 'upgrade':
          if (s.tier >= 5) { msg = 'Đã đạt 5★.'; break; }
          if (s.treasury < tierCost(v)) { msg = 'Cần ' + fmt(tierCost(v)) + ' ngân khố.'; break; }
          s.treasury -= tierCost(v); s.tier++; news(v, 'Tông ' + s.name + ' thăng lên ' + s.tier + '★.'); msg = 'Thăng phẩm ' + s.tier + '★!'; break;
        case 'claim': {
          var q = CHAP[v.quest.ch - 1];
          if (!q) { msg = 'Đã hoàn tất mọi chương.'; break; }
          if (!questOk(v)) { msg = 'Chưa đạt điều kiện chương này.'; break; }
          addStones(r, q.stone); addExp(r, q.exp); v.buff += q.bt; v.quest.ch++;
          msg = 'Nhận thưởng ' + fmt(q.stone) + ' linh thạch, ' + fmt(q.exp) + ' tu vi, +' + (q.bt * 100) + '% đột phá.'; break;
        }
        case 'scout': {
          var inS = {}; v.members.forEach(function (id) { inS[id] = 1; });
          v.scouts = npcList(r).filter(function (x) { return !inS[x.id] && !x.n.vptmSect; })
            .sort(function (a, b) { return pcScore(b.n) - pcScore(a.n); }).slice(0, 8)
            .map(function (x) { return { id: x.id, name: nm(x.n), realm: realmOf(x.n), pc: pcScore(x.n) }; });
          msg = 'Đã quét ' + v.scouts.length + ' thiên kiêu.'; break;
        }
        case 'recruit': {
          n = npcById(r, args.id); if (!s.founded || !n) { msg = 'Cần có tông môn và mục tiêu hợp lệ.'; break; }
          if (s.treasury < 500) { msg = 'Cần 500 ngân khố để du thuyết.'; break; }
          s.treasury -= 500;
          if (Math.random() < Math.min(0.9, 0.35 + s.tier * 0.1 + s.fame / 2000)) {
            v.members.push(args.id); n.vptmSect = true; news(v, nm(n) + ' gia nhập tông ' + s.name + '.', slotOf(n), args.id); msg = nm(n) + ' đã gia nhập!';
          } else msg = nm(n) + ' từ chối lời mời.';
          v.scouts = v.scouts.filter(function (x) { return x.id !== args.id; }); break;
        }
        case 'teach': {
          n = npcById(r, args.id);
          if (!n || !memberOk(v, args.id)) break;
          if (s.treasury < 1000) { msg = 'Cần 1.000 ngân khố truyền công.'; break; }
          s.treasury -= 1000; n.vptmBoost = num(n.vptmBoost) + 0.05;
          if (typeof n.tuVi === 'number') n.tuVi = Math.floor(n.tuVi * 1.1);
          call(mod('character/npc_life'), 'syncNpc', ctx, args.id); msg = nm(n) + ' được truyền công, tu vi tăng.'; break;
        }
        case 'kick': v.members = v.members.filter(function (x) { return x !== args.id; }); unstaff(v, args.id); n = npcById(r, args.id); if (n) n.vptmSect = false; msg = 'Đã trục xuất.'; break;
        case 'appoint': {
          if (!memberOk(v, args.id)) { msg = 'Chỉ bổ nhiệm đệ tử trong tông.'; break; }
          unstaff(v, args.id);
          if (args.role === 'truongLao') { if (v.staff.truongLao.length >= 3) { msg = 'Tối đa 3 Trưởng Lão.'; break; } v.staff.truongLao.push(args.id); }
          else if (args.role === 'daiDe') v.staff.daiDe = args.id;
          else if (args.role === 'chapSu') v.staff.chapSu[args.line] = args.id;
          msg = 'Đã bổ nhiệm.'; break;
        }
        case 'bi': case 'bicanh': {
          var cost = op === 'bi' ? 800 : 1500;
          if (!v.members.length) { msg = 'Chưa có đệ tử.'; break; }
          if (s.treasury < cost) { msg = 'Cần ' + fmt(cost) + ' ngân khố.'; break; }
          s.treasury -= cost; var luckyId = v.members[rnd(v.members.length)], ln = npcById(r, luckyId);
          if (ln) ln.vptmBoost = num(ln.vptmBoost) + (op === 'bi' ? 0.03 : 0.08);
          s.fame += op === 'bi' ? 30 : 60;
          if (op === 'bicanh' && Math.random() < 0.5) { var it = ITEM_POOL[rnd(ITEM_POOL.length)]; vaultAdd(v, it.id, 1, it.eq, it.val); }
          msg = (op === 'bi' ? 'Đại Bỉ Tông Môn' : 'Bí Cảnh') + ' kết thúc, ' + nm(ln) + ' đạt nhiều thu hoạch.'; break;
        }
        case 'put': {
          amt = Math.max(1, Math.floor(num(args.qty, 1)));
          if (takeFromBag(ctx, r, args.id, amt)) { vaultAdd(v, args.id, amt, EQ_RE.test(String(args.id)), 50); msg = 'Đã gửi vào bảo khố.'; } else msg = 'Không lấy được vật phẩm từ túi.'; break;
        }
        case 'take': {
          for (i = 0; i < v.vault.length; i++) if (v.vault[i].id === args.id && v.vault[i].qty > 0) {
            var ok = call(mod('character/tui_do'), 'nhanVaoTui', ctx, args.id, 1, 'mod');
            if (ok === false) { msg = 'Túi không nhận được vật phẩm.'; break; }
            v.vault[i].qty--; msg = 'Đã rút 1 vật phẩm về túi.'; break;
          }
          v.vault = v.vault.filter(function (x) { return x.qty > 0; }); break;
        }
        case 'sell': {
          for (i = 0; i < v.vault.length; i++) if (v.vault[i].id === args.id && v.vault[i].qty > 0) {
            s.treasury += Math.floor(v.vault[i].val * 0.8); v.vault[i].qty--; msg = 'Thanh lý qua Vạn Bảo Các, +' + Math.floor(v.vault[i].val * 0.8) + ' ngân khố.'; break;
          }
          v.vault = v.vault.filter(function (x) { return x.qty > 0; }); break;
        }
        case 'hunt':
          if (!v.members.length) { msg = 'Chưa có đệ tử để sai đi.'; break; }
          if (v.hunts.length >= 5) { msg = 'Tối đa 5 lệnh Tầm Bảo.'; break; }
          if (s.treasury < 300) { msg = 'Cần 300 ngân khố lộ phí.'; break; }
          s.treasury -= 300; v.hunts.push({ kind: args.kind === 'dau' ? 'dau' : 'luyen', left: 6 + rnd(5) }); msg = 'Đã ban lệnh Tầm Bảo.'; break;
        case 'regnow': {
          var c1 = registerBand(ctx, r, v, args.band, args.ids || [], false);
          msg = c1 ? 'Đã ghi danh ' + c1 + ' đệ tử.' : 'Không ghi danh được (chưa mở kỳ, đã ghi danh, hoặc chưa chọn người).'; break;
        }
        case 'regpre': v.reg.pre[args.band] = (args.ids || []).slice(0, 3); msg = 'Đã đặt lịch cử trước cho kỳ sau.'; break;
        case 'watch': msg = watchFight(ctx, r, v); break;
        case 'bay': break;
      }
    } catch (e) { msg = 'Lỗi: ' + (e && e.message); }
    v.msg = msg;
  }
  function unstaff(v, id) {
    v.staff.truongLao = v.staff.truongLao.filter(function (x) { return x !== id; });
    if (v.staff.daiDe === id) v.staff.daiDe = null;
    Object.keys(v.staff.chapSu).forEach(function (k) { if (v.staff.chapSu[k] === id) delete v.staff.chapSu[k]; });
  }
  function questOk(v) {
    var s = v.sect;
    switch (v.quest.ch) {
      case 1: return s.founded;
      case 2: return v.members.length >= 3;
      case 3: return s.treasury >= 5000;
      case 4: return v.staff.truongLao.length >= 1 && !!v.staff.daiDe;
      case 5: return s.tier >= 3;
      case 6: return Object.keys(v.reg.done).length >= 1;
    }
    return false;
  }

  /* ---------- Giao diện (4 tab, thủy mặc) ---------- */
  var U = { open: false, tab: 0, rank: 'cl', band: 'truc_co', sel: {}, raf: 0 };
  var root = null, btn = null, body = null, tabsEl = null, styleEl = null;
  var BG = '#fdf6e7', RED = '#7a1f1a', AMB = '#b45309';

  function el(tag, props, kids) {
    var e = document.createElement(tag), k;
    props = props || {};
    for (k in props) {
      if (k === 'text') e.textContent = props[k];
      else if (k === 'cls') e.className = props[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), props[k]);
      else e.setAttribute(k, props[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function act(args) {
    var f = TT && (TT.act || TT.action || TT.dispatch || TT.runAction);
    try {
      if (f) f.call(TT, 'vptm_act', args);
      else if (TT && TT.actions && TT.actions.vptm_act) TT.actions.vptm_act(args);
    } catch (e) {}
    schedule();
  }
  function schedule() { if (U.raf || !U.open) return; U.raf = G.requestAnimationFrame(function () { U.raf = 0; render(); }); }
  function mk(label, args, extra) {
    return el('button', { cls: 'vp-b' + (extra ? ' ' + extra : ''), text: label, onclick: function () { act(args); } });
  }
  function row(a, b) { return el('div', { cls: 'vp-row' }, [el('span', { text: a }), el('b', { text: b })]); }
  function card(title, kids) { return el('div', { cls: 'vp-card' }, [title ? el('h4', { text: title }) : null].concat(kids || [])); }
  function inputEl(id, ph, val, type) { var i = el('input', { cls: 'vp-in', id: id, placeholder: ph, type: type || 'text' }); if (val) i.value = val; return i; }
  function val(id) { var e = document.getElementById(id); return e ? e.value : ''; }
  function nameOf(r, id) { var n = npcById(r, id); return n ? nm(n) : '—'; }

  function tabSect(r, v) {
    var s = v.sect, k = [];
    if (!s.founded) {
      k.push(card('Lập phái 1 chạm', [
        el('p', { text: 'Quét linh sơn/linh mạch vô chủ quanh bạn rồi lập phái.' }),
        inputEl('vp-found-name', 'Tên tông môn'), mk('🔍 Quét linh sơn', { op: 'scan' })
      ]));
      v.scan.forEach(function (x) {
        k.push(el('div', { cls: 'vp-row' }, [el('span', { text: x.name }),
          el('button', { cls: 'vp-b', text: 'Lập phái', onclick: function () { act({ op: 'found', route: x.route, name: val('vp-found-name') }); } })]));
      });
    } else {
      k.push(card('⛩️ ' + s.name + ' · ' + s.tier + '★', [
        row('Thế lực', fmt(s.power)), row('Phòng thủ', fmt(s.def)), row('Uy danh', fmt(s.fame)), row('Ngân khố', fmt(s.treasury)),
        row('Đột phá cộng thêm', '+' + (v.buff * 100).toFixed(0) + '%')
      ]));
      k.push(card('Quản lý', [
        inputEl('vp-rn', 'Tên mới'), el('button', { cls: 'vp-b', text: 'Đổi tên', onclick: function () { act({ op: 'rename', name: val('vp-rn') }); } }),
        inputEl('vp-amt', 'Số linh thạch', '', 'number'),
        el('div', { cls: 'vp-flex' }, [
          el('button', { cls: 'vp-b', text: 'Nạp ngân khố', onclick: function () { act({ op: 'deposit', amt: val('vp-amt') }); } }),
          el('button', { cls: 'vp-b', text: 'Rút ngân khố', onclick: function () { act({ op: 'withdraw', amt: val('vp-amt') }); } })]),
        s.tier < 5 ? mk('Thăng ' + (s.tier + 1) + '★ (' + fmt(tierCost(v)) + ')', { op: 'upgrade' }, 'amb') : el('p', { text: 'Đã đạt phẩm tối đa 5★.' })
      ]));
      var q = CHAP[v.quest.ch - 1];
      k.push(card('📜 Nhiệm Vụ Tông Chủ', q ? [
        el('p', { text: q.t }), el('p', { text: q.d + (questOk(v) ? ' ✅' : '') }),
        el('p', { text: 'Thưởng: ' + fmt(q.stone) + ' linh thạch, ' + fmt(q.exp) + ' tu vi, +' + (q.bt * 100) + '% đột phá' }),
        mk('Nhận thưởng', { op: 'claim' }, questOk(v) ? 'amb' : '')
      ] : [el('p', { text: 'Đã hoàn tất cả 6 chương.' })]));
    }
    return k;
  }
  function tabStaff(r, v) {
    var k = [], s = v.sect;
    if (!s.founded) return [card('', [el('p', { text: 'Hãy lập phái ở tab Tông Môn trước.' })])];
    var opts = v.members.map(function (id) { return el('option', { value: String(id), text: nameOf(r, id) }); });
    function roleBox(label, role, line, cur) {
      var sel = el('select', { cls: 'vp-in' }, opts.map(function (o) { return o.cloneNode(true); }));
      return el('div', { cls: 'vp-row' }, [el('span', { text: label + ': ' + (cur || '—') }), sel,
        el('button', { cls: 'vp-b', text: 'Bổ nhiệm', onclick: function () {
          var id = sel.value; var m = v.members.filter(function (x) { return String(x) === id; })[0];
          act({ op: 'appoint', role: role, line: line, id: m });
        } })]);
    }
    var st = v.staff, kids = [];
    kids.push(roleBox('Trưởng Lão (' + st.truongLao.length + '/3)', 'truongLao', '', st.truongLao.map(function (i) { return nameOf(r, i); }).join(', ')));
    kids.push(roleBox('Đại Đệ Tử', 'daiDe', '', st.daiDe != null ? nameOf(r, st.daiDe) : ''));
    LINES.forEach(function (l) { kids.push(roleBox('Chấp Sự ' + l[1], 'chapSu', l[0], st.chapSu[l[0]] != null ? nameOf(r, st.chapSu[l[0]]) : '')); });
    k.push(card('Bổ nhiệm chức vụ', v.members.length ? kids : [el('p', { text: 'Chưa có đệ tử.' })]));
    k.push(card('Đệ tử (' + v.members.length + ')', v.members.map(function (id) {
      var n = npcById(r, id);
      return el('div', { cls: 'vp-row' }, [el('span', { text: nm(n) + ' · ' + realmOf(n) }),
        mk('Truyền công', { op: 'teach', id: id }), mk('Trục xuất', { op: 'kick', id: id })]);
    })));
    k.push(card('Chiêu mộ thiên kiêu', [mk('🔍 Quét thiên kiêu toàn lục', { op: 'scout' })].concat(v.scouts.map(function (x) {
      return el('div', { cls: 'vp-row' }, [el('span', { text: x.name + ' · ' + x.realm + ' · phẩm ' + x.pc }), mk('Du thuyết', { op: 'recruit', id: x.id })]);
    }))));
    k.push(card('Hoạt động', [el('div', { cls: 'vp-flex' }, [mk('Đại Bỉ Tông Môn (800)', { op: 'bi' }), mk('Bí Cảnh (1.500)', { op: 'bicanh' })])]));
    return k;
  }
  function tabVault(r, v) {
    var k = [];
    if (!v.sect.founded) return [card('', [el('p', { text: 'Hãy lập phái ở tab Tông Môn trước.' })])];
    k.push(card('Ngân khố chung', [row('Ngân khố', fmt(v.sect.treasury)), row('Linh thạch trong người', fmt(stones(r)))]));
    k.push(card('Kho vật phẩm', v.vault.length ? v.vault.map(function (it) {
      return el('div', { cls: 'vp-row' }, [el('span', { text: it.id + ' ×' + it.qty + (it.eq ? ' ⚔️' : '') }),
        mk('Rút', { op: 'take', id: it.id }), mk('Bán', { op: 'sell', id: it.id })]);
    }) : [el('p', { text: 'Kho trống.' })]));
    var bag = bagList(r).slice(0, 20);
    k.push(card('Gửi từ túi đồ', bag.length ? bag.map(function (it) {
      return el('div', { cls: 'vp-row' }, [el('span', { text: it.id + ' ×' + it.qty }), mk('Gửi 1', { op: 'put', id: it.id, qty: 1 })]);
    }) : [el('p', { text: 'Không đọc được túi đồ.' })]));
    k.push(card('Lệnh Tầm Bảo (' + v.hunts.length + '/5)', [
      el('div', { cls: 'vp-flex' }, [mk('Lịch luyện (300)', { op: 'hunt', kind: 'luyen' }), mk('Đấu giá săn đồ (300)', { op: 'hunt', kind: 'dau' })])
    ].concat(v.hunts.map(function (h) { return el('p', { text: (h.kind === 'dau' ? 'Đấu giá' : 'Lịch luyện') + ' — còn ' + h.left + ' nhịp' }); }))));
    return k;
  }
  function flyBtn(x) {
    if (x.slot == null && x.nid == null) return null;
    return el('button', { cls: 'vp-b sm', text: '✈ Bay tới', onclick: function () {
      try { TT.hud.setState({ bayToi: { slot: x.slot, n: x.nid } }); } catch (e) {}
      U.open = false; render();
    } });
  }
  function ranking(r, v) {
    var L = npcList(r).map(function (x) {
      var cl = powerOf(x.n), tp = pcScore(x.n), ch = num(x.n.congHien != null ? x.n.congHien : x.n.ch);
      return { n: x.n, id: x.id, s: U.rank === 'cl' ? cl : (U.rank === 'tp' ? tp : ch) };
    }).sort(function (a, b) { return b.s - a.s; }).slice(0, 10);
    return L.map(function (x, i) {
      return el('div', { cls: 'vp-row' }, [el('span', { text: (i + 1) + '. ' + nm(x.n) + ' · ' + realmOf(x.n) }), el('b', { text: fmt(x.s) }), flyBtn({ slot: slotOf(x.n), nid: x.id })]);
    });
  }
  function tabWorld(r, v) {
    var k = [], gt = mod('progress/grand_tournament'), open = call(gt, 'openTerm', { run: r });
    var band = BANDS.map(function (b) {
      return el('button', { cls: 'vp-b' + (U.band === b.k ? ' amb' : ''), text: b.n, onclick: function () { U.band = b.k; U.sel = {}; render(); } });
    });
    var pick = v.members.map(function (id) {
      var cb = el('input', { type: 'checkbox' }); cb.checked = !!U.sel[id];
      cb.onchange = function () {
        if (cb.checked && Object.keys(U.sel).filter(function (x) { return U.sel[x]; }).length >= 3) { cb.checked = false; return; }
        U.sel[id] = cb.checked;
      };
      return el('label', { cls: 'vp-row' }, [el('span', { text: nameOf(r, id) + ' · ' + realmOf(npcById(r, id)) }), cb]);
    });
    function chosen() { return v.members.filter(function (id) { return U.sel[id]; }); }
    k.push(card('🏆 Vạn Tông Đại Hội', v.sect.founded ? [
      el('div', { cls: 'vp-flex' }, band)
    ].concat(pick, [
      el('div', { cls: 'vp-flex' }, [
        el('button', { cls: 'vp-b amb', text: 'Ghi danh trực tiếp', onclick: function () { act({ op: 'regnow', band: U.band, ids: chosen() }); } }),
        el('button', { cls: 'vp-b', text: 'Đặt lịch cử trước', onclick: function () { act({ op: 'regpre', band: U.band, ids: chosen() }); } }),
        mk('👁 Quan chiến', { op: 'watch' })]),
      el('p', { text: open ? 'Đại hội đang mở ghi danh.' : 'Chưa tới kỳ — có thể đặt lịch cử trước.' }),
      el('p', { text: 'Cử trước hiện tại: ' + BANDS.map(function (b) { return b.n + ' ' + ((v.reg.pre[b.k] || []).length) + '/3'; }).join(' · ') })
    ]) : [el('p', { text: 'Cần có tông môn để ghi danh.' })]));
    k.push(card('📰 Tin Đồn Đại Lục', v.news.length ? v.news.slice(0, 20).map(function (x) {
      return el('div', { cls: 'vp-row' }, [el('span', { text: x.txt }), flyBtn(x)]);
    }) : [el('p', { text: 'Chưa có tin tức. Thiên Cơ Bảng sẽ tự cập nhật theo nhịp.' })]));
    var tabs = [['cl', 'Chiến Lực'], ['tp', 'Thiên Phú'], ['ch', 'Cống Hiến']].map(function (t) {
      return el('button', { cls: 'vp-b' + (U.rank === t[0] ? ' amb' : ''), text: t[1], onclick: function () { U.rank = t[0]; render(); } });
    });
    k.push(card('🏅 Bảng Xếp Hạng Thiên Hạ', [el('div', { cls: 'vp-flex' }, tabs)].concat(ranking(r, v))));
    return k;
  }
  function render() {
    if (!root) return;
    root.style.display = U.open ? 'flex' : 'none';
    if (!U.open) return;
    var r = readRun(), names = ['⛩️ Tông Môn', '👥 Nhân Sự', '📦 Bảo Khố', '🌍 Thiên Cơ'], kids;
    tabsEl.innerHTML = '';
    names.forEach(function (t, i) {
      tabsEl.appendChild(el('button', { cls: 'vp-tab' + (U.tab === i ? ' on' : ''), text: t, onclick: function () { U.tab = i; render(); } }));
    });
    var st = body.scrollTop; body.innerHTML = '';
    if (!r) { body.appendChild(el('p', { text: 'Chưa có dữ liệu ván chơi.' })); return; }
    var v = V(r, true);
    if (v.msg) body.appendChild(el('div', { cls: 'vp-msg', text: v.msg }));
    kids = [tabSect, tabStaff, tabVault, tabWorld][U.tab](r, v);
    kids.forEach(function (c) { if (c) body.appendChild(c); });
    body.scrollTop = st;
  }
  function css() {
    return '#vp-btn{position:fixed;z-index:99998;padding:8px 12px;border-radius:20px;background:' + RED + ';color:' + BG + ';border:2px solid ' + AMB + ';font:bold 13px sans-serif;touch-action:none;user-select:none}' +
      '#vp-root{position:fixed;inset:0;z-index:99999;display:none;flex-direction:column;background:' + BG + ';color:#2b1d12;font:14px sans-serif}' +
      '#vp-top{display:flex;align-items:center;background:' + RED + ';color:' + BG + ';padding:8px 10px;gap:6px}#vp-top b{flex:1}' +
      '#vp-tabs{display:flex;border-bottom:2px solid ' + AMB + '}.vp-tab{flex:1;padding:9px 2px;border:0;background:transparent;color:' + RED + ';font-size:12px;font-weight:bold}.vp-tab.on{background:' + RED + ';color:' + BG + '}' +
      '#vp-body{flex:1;overflow-y:auto;padding:8px;-webkit-overflow-scrolling:touch}' +
      '.vp-card{border:1px solid ' + AMB + ';border-radius:8px;padding:8px;margin-bottom:8px;background:#fffaf0}.vp-card h4{margin:0 0 6px;color:' + RED + '}.vp-card p{margin:4px 0}' +
      '.vp-row{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:4px 0;border-bottom:1px dashed #d9c9a8}.vp-row span{flex:1}' +
      '.vp-flex{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}.vp-b{padding:7px 10px;border:1px solid ' + RED + ';border-radius:6px;background:#fff;color:' + RED + ';font-size:13px}.vp-b.amb{background:' + AMB + ';color:#fff;border-color:' + AMB + '}.vp-b.sm{padding:3px 7px;font-size:11px}' +
      '.vp-in{width:100%;box-sizing:border-box;padding:7px;margin:4px 0;border:1px solid ' + AMB + ';border-radius:6px;background:#fff}.vp-row .vp-in{width:auto;max-width:42%}' +
      '.vp-msg{background:#fde8c8;border-left:4px solid ' + AMB + ';padding:6px 8px;margin-bottom:8px;border-radius:4px}';
  }
  function placeBtn(x, y) { btn.style.left = Math.max(0, Math.min(G.innerWidth - 90, x)) + 'px'; btn.style.top = Math.max(0, Math.min(G.innerHeight - 40, y)) + 'px'; }
  function buildUI() {
    if (root) return;
    styleEl = el('style', { text: css() }); document.head.appendChild(styleEl);
    btn = el('div', { id: 'vp-btn', text: '⛩️ VẠN PHÁP' }); document.body.appendChild(btn);
    var pos = null; try { pos = JSON.parse(G.localStorage.getItem('vptm_btn')); } catch (e) {}
    placeBtn(pos ? pos.x : 10, pos ? pos.y : 120);
    var sx, sy, ox, oy, moved = false, down = false;
    btn.addEventListener('pointerdown', function (e) { down = true; moved = false; sx = e.clientX; sy = e.clientY; ox = btn.offsetLeft; oy = btn.offsetTop; try { btn.setPointerCapture(e.pointerId); } catch (x) {} });
    btn.addEventListener('pointermove', function (e) {
      if (!down) return;
      if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 6) moved = true;
      if (moved) placeBtn(ox + e.clientX - sx, oy + e.clientY - sy);
    });
    btn.addEventListener('pointerup', function () {
      down = false;
      if (moved) { try { G.localStorage.setItem('vptm_btn', JSON.stringify({ x: btn.offsetLeft, y: btn.offsetTop })); } catch (e) {} return; }
      U.open = true; render();
    });
    tabsEl = el('div', { id: 'vp-tabs' }); body = el('div', { id: 'vp-body' });
    root = el('div', { id: 'vp-root' }, [
      el('div', { id: 'vp-top' }, [el('b', { text: 'Vạn Pháp Tông Môn v' + VER }), el('button', { cls: 'vp-b', text: '✕', onclick: function () { U.open = false; render(); } })]),
      tabsEl, body]);
    document.body.appendChild(root);
  }

  /* ---------- Khởi tạo / hủy ---------- */
  function init(tt) {
    TT = tt || TT;
    if (!TT) return;
    if (document.body) buildUI(); else document.addEventListener('DOMContentLoaded', buildUI);
    if (!UNSUB && TT.subscribe) { try { UNSUB = TT.subscribe(function () { schedule(); }); } catch (e) {} } // chỉ vẽ lại, không ghi state
  }
  function destroy() {
    try { if (typeof UNSUB === 'function') UNSUB(); } catch (e) {}
    [root, btn, styleEl].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
    root = btn = styleEl = null; UNSUB = null;
  }

  G.__VPTM_CORE = { version: VER, init: init, destroy: destroy, onTick: onTick, onAction: onAction, btBonus: btBonus };
})(typeof globalThis !== 'undefined' ? globalThis : window);
