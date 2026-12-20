/* Vạn Pháp Tông Môn (vptm) v1.0.0 — core.js */
(function (G) {
  'use strict';
  if (G.__VPTM_CORE && typeof G.__VPTM_CORE.destroy === 'function') {
    try { G.__VPTM_CORE.destroy(); } catch (_) {}
  }

  var VER = '1.0.0', MOD_ID = 'vptm', TT = null, UNSUB = null;
  var BANDS = new Array({ cg: 2, n: 'Trúc Cơ' }, { cg: 3, n: 'Kết Đan' }, { cg: 4, n: 'Nguyên Anh' });
  var CHAP = new Array(
    { t: 'Chương 1 · Khai Sơn Lập Phái', d: 'Lập tông môn tự quản.', stone: 1000, exp: 500, bt: 0.01 },
    { t: 'Chương 2 · Chiêu Binh Mãi Mã', d: 'Có ít nhất 3 đệ tử trong tông.', stone: 2000, exp: 1500, bt: 0.01 },
    { t: 'Chương 3 · Ngân Khố Dồi Dào', d: 'Ngân khố đạt 5.000 LT.', stone: 4000, exp: 3000, bt: 0.01 },
    { t: 'Chương 4 · Phân Chức Định Vị', d: 'Bổ nhiệm Trưởng Lão và Đại Đệ Tử.', stone: 6000, exp: 6000, bt: 0.02 },
    { t: 'Chương 5 · Danh Chấn Nhất Phương', d: 'Thăng tông môn lên 3★.', stone: 10000, exp: 12000, bt: 0.02 },
    { t: 'Chương 6 · Tranh Phong Đại Hội', d: 'Ghi danh Vạn Tông Đại Hội 1 lần.', stone: 20000, exp: 30000, bt: 0.03 }
  );
  var LINES = new Array(new Array('chien', 'Chiến Đường'), new Array('dan', 'Đan Đường'), new Array('khi', 'Khí Đường'), new Array('ngoai', 'Ngoại Vụ Đường'));
  var ITEM_POOL = new Array(
    { id: 'item.hoi_xuan_dan', eq: false, val: 120 },
    { id: 'item.tu_linh_dan', eq: false, val: 300 },
    { id: 'item.thiet_kiem', eq: true, val: 400 }
  );

  function mod(p) { try { return (TT && TT.core && TT.core[p]) || null; } catch (_) { return null; } }
  function call(m, fn) {
    try { if (m && typeof m[fn] === 'function') return m[fn].apply(m, Array.prototype.slice.call(arguments, 2)); } catch (_) {}
    return undefined;
  }
  function num(x, d) { var n = Number(x); return Number.isFinite(n) ? n : (d || 0); }
  function fmt(n) { return Math.floor(num(n)).toLocaleString('vi-VN'); }
  function alive(n) { return Boolean(n && typeof n === 'object' && n.song !== false && !n.daChet && !n.chet); }
  function nm(n) { return (n && (n.ten || n.name)) || 'Ẩn sĩ'; }
  function V(r) {
    if (!r.modData) r.modData = {};
    var def = { sect: { founded: false, name: '', power: 0, def: 0, fame: 0, treasury: 0, tier: 1, slot: '' }, staff: { truongLao: new Array(), daiDe: '', chapSu: {} }, members: new Array(), vault: new Array(), hunts: new Array(), news: new Array(), quest: { ch: 1 }, buff: 0, cur: { f: 0, n: 0 }, reg: { pre: {}, done: {} }, snap: {}, scan: new Array(), scouts: new Array(), msg: '', n: 0 };
    var v = Object.assign(def, r.modData[MOD_ID] || {});
    r.modData[MOD_ID] = v; return v;
  }
  function news(v, txt, slot, nid) { v.news.unshift({ t: v.n, txt: txt, slot: slot || '', nid: nid || '' }); if (v.news.length > 60) v.news.length = 60; }
  function stepAwaken(ctx, r, v, rnd) {
    var fw = mod('world/faction'), ft = mod('world/faction_town');
    var fKeys = Object.keys(r.factionLive || {}).filter(function (k) { return k.indexOf('royal:') !== 0; });
    if (!fKeys.length) return;
    for (var i = 0; i < 5; i++) {
      var fk = fKeys[(v.cur.f + i) % fKeys.length], fl = r.factionLive[fk] || {};
      var sl = fl.slot || (fk.indexOf('slot.') === 0 ? fk : '');
      if (sl) { call(fw, 'realizeFaction', ctx, sl); call(ft, 'awakenTown', ctx, sl); }
      var tier = fl.tier || fl.tang || '', seats = (r.factionSeats && (r.factionSeats[fk] || r.factionSeats[sl])) || {};
      var hd = seats['leader.0'] || fl.head || '', s = v.snap[fk];
      if (s) {
        if (tier && s.tier && tier !== s.tier) news(v, '🏯 Thế lực [' + (fl.ten || fl.name || fk) + '] biến động tầng: ' + s.tier + ' → ' + tier + '.', sl);
        if (hd && s.hd && hd !== s.hd && r.npc && r.npc[hd]) news(v, '👑 [' + nm(r.npc[hd]) + '] đoạt ngôi chưởng môn [' + (fl.ten || fk) + ']!', sl, hd);
      }
      v.snap[fk] = { tier: tier, hd: hd };
    }
    v.cur.f = (v.cur.f + 5) % fKeys.length;
  }

  function stepSync(ctx, r, v) {
    var npcs = r.npc || {}, ids = Object.keys(npcs).filter(function (k) { return alive(npcs[k]); }), ns = mod('character/npc_life');
    if (!ids.length) return;
    for (var i = 0; i < 35 && i < ids.length; i++) {
      var id = ids[(v.cur.n + i) % ids.length];
      call(ns, 'syncNpc', ctx, id);
    }
    v.cur.n = (v.cur.n + 35) % ids.length;
  }

  function stepBonds(ctx, r, v, rnd) {
    var npcs = r.npc || {}, ids = Object.keys(npcs).filter(function (k) { return alive(npcs[k]); }), nb = mod('character/npc_bonds');
    if (ids.length < 2) return;
    var KINDS = new Array('friend', 'consort', 'foe'), LBL = new Array('kết giao đạo hữu', 'kết làm đạo lữ', 'kết thành tử thù');
    for (var i = 0; i < 4; i++) {
      var a = ids[Math.floor(rnd() * ids.length)], b = ids[Math.floor(rnd() * ids.length)];
      if (a === b) continue;
      var ki = Math.floor(rnd() * 3);
      call(nb, 'setNpcBond', ctx, a, b, KINDS[ki]);
      if (ki >= 1) news(v, '💫 [' + nm(npcs[a]) + '] cùng [' + nm(npcs[b]) + '] ' + LBL[ki] + '!', npcs[a].oHienTai || '', a);
    }
  }
  function stepWarAndSect(ctx, r, v, rnd) {
    var fKeys = Object.keys(r.factionLive || {}).filter(function (k) { return k.indexOf('royal:') !== 0; });
    if (rnd() < 0.25 && fKeys.length >= 2) {
      var fa = fKeys[Math.floor(rnd() * fKeys.length)], fb = fKeys[Math.floor(rnd() * fKeys.length)];
      if (fa !== fb && call(mod('world/sect_war'), 'startSiege', ctx, fa, fb)) {
        news(v, '⚔ [' + (r.factionLive[fa].ten || fa) + '] phát động vây núi tranh đoạt sản nghiệp của [' + (r.factionLive[fb].ten || fb) + ']!', r.factionLive[fb].slot || '');
      }
    }
    var s = v.sect;
    if (!s.founded) return;
    s.power = 50 * s.tier + 10 * v.members.length + Math.floor(s.fame / 10);
    s.def = 30 * s.tier + 5 * v.members.length;
    s.treasury += s.tier * 25 + v.members.length * 5;
    for (var i = v.hunts.length - 1; i >= 0; i--) {
      if (--v.hunts[i].left > 0) continue;
      var h = v.hunts.splice(i, 1)[0], gain = (h.kind === 'dau' ? 600 : 400) * (1 + Math.floor(rnd() * 3));
      s.treasury += gain;
      if (rnd() < 0.4) { var it = ITEM_POOL[Math.floor(rnd() * ITEM_POOL.length)]; vaultAdd(v, it.id, 1, it.eq, it.val); }
      news(v, '🎁 Đệ tử ' + (h.kind === 'dau' ? 'đấu giá' : 'lịch luyện') + ' về tông, nộp +' + fmt(gain) + ' LT!');
    }
    var gt = mod('progress/grand_tournament');
    BANDS.forEach(function (b) {
      if (gt && typeof call(gt, 'openTerm', ctx, b.cg) === 'number' && v.reg.pre[b.cg] && v.reg.pre[b.cg].length) {
        registerBand(ctx, r, v, b.cg, v.reg.pre[b.cg], true);
      }
    });
  }

  function onTick(ctx, years, h) {
    var r = ctx && ctx.run; if (!r || r.ketThuc) return;
    var v = V(r), rnd = (h && h.random) ? h.random : Math.random;
    v.n++;
    try { stepAwaken(ctx, r, v, rnd); } catch (_) {}
    try { stepSync(ctx, r, v); } catch (_) {}
    try { stepBonds(ctx, r, v, rnd); } catch (_) {}
    try { stepWarAndSect(ctx, r, v, rnd); } catch (_) {}
  }

  function btBonus(r) { return (r && r.modData && r.modData[MOD_ID]) ? num(r.modData[MOD_ID].buff) : 0; }
  function vaultAdd(v, id, qty, eq, val) {
    for (var i = 0; i < v.vault.length; i++) if (v.vault[i].id === id) { v.vault[i].qty += qty; return; }
    v.vault.push({ id: id, qty: qty, eq: Boolean(eq), val: val || 50 });
  }
  function questOk(v) {
    var s = v.sect;
    if (v.quest.ch === 1) return s.founded;
    if (v.quest.ch === 2) return v.members.length >= 3;
    if (v.quest.ch === 3) return s.treasury >= 5000;
    if (v.quest.ch === 4) return v.staff.truongLao.length >= 1 && Boolean(v.staff.daiDe);
    if (v.quest.ch === 5) return s.tier >= 3;
    if (v.quest.ch === 6) return Object.keys(v.reg.done).length >= 1;
    return false;
  }
  function registerBand(ctx, r, v, cg, ids, auto) {
    var gt = mod('progress/grand_tournament'), term = call(gt, 'openTerm', ctx, cg);
    if (typeof term !== 'number') term = call(gt, 'grandTermIndex', ctx, cg);
    if (typeof term !== 'number') return 0;
    var doneKey = cg + ':' + term;
    if (v.reg.done[doneKey]) return 0;
    var key = call(gt, 'entryKey', cg, term) || (cg + '|' + term), ce = r.contestEntries || (r.contestEntries = {}), arr = ce[key] || (ce[key] = new Array()), added = 0;
    ids.slice(0, 3).forEach(function (id) {
      var n = r.npc && r.npc[id];
      if (!alive(n) || Number(n.canhGioi) !== cg || arr.indexOf(id) !== -1) return;
      arr.push(id); (r.flags || (r.flags = {}))['grand.how.' + cg + '.' + id] = 'cu';
      var eq = v.vault.find(function (x) { return x.eq && x.qty > 0; });
      if (eq) { eq.qty--; (n.stash || (n.stash = new Array())).push({ id: eq.id }); }
      added++;
    });
    v.vault = v.vault.filter(function (x) { return x.qty > 0; });
    if (added) { v.reg.done[doneKey] = 1; v.sect.fame += 20 * added; news(v, '🏆 ' + (auto ? '[Tự động] ' : '') + v.sect.name + ' cử ' + added + ' đệ tử dự Vạn Tông Đại Hội (CG ' + cg + ')!'); if (auto) v.reg.pre[cg] = new Array(); }
    return added;
  }
  function watchFight(ctx, r) {
    var ids = Object.keys(r.npc || {}).filter(function (k) { return alive(r.npc[k]); }), pf = mod('combat/pupilFight');
    if (ids.length < 2) return 'Chưa đủ tu sĩ để quan chiến.';
    var a = ids[Math.floor(Math.random() * ids.length)], b = ids.find(function (x) { return x !== a; });
    var tr = call(pf, 'buildPupilFight', ctx, a, { npcId: b, muc: 'thuong' }, 'vptm_' + Date.now());
    if (!tr) return nm(r.npc[a]) + ' luận đạo cùng ' + nm(r.npc[b]) + ' bất phân thắng bại.';
    call(pf, 'runPupilFight', TT.content, tr);
    var out = call(pf, 'fightOutcome', tr);
    return '⚔ ' + nm(r.npc[a]) + ' đấu ' + nm(r.npc[b]) + ' → ' + ((out && out.won) ? nm(r.npc[a]) : nm(r.npc[b])) + ' thắng!';
  }
    function onAction(ctx, args, h) {
    var r = ctx && ctx.run; if (!r || !r.nhanVat) return 'khong_tick';
    var v = V(r), s = v.sect, nv = r.nhanVat, op = args.op, amt = Math.max(0, Math.floor(num(args.amt))), n = args.id && r.npc && r.npc[args.id];
    if (op === 'scan') {
      var w = ctx.world, sls = (w && Array.isArray(w.slots)) ? w.slots : new Array();
      v.scan = sls.filter(function (sl) { var inf = sl && call(w, 'info', sl.id); return inf && inf.diaDanh && new Array('nui', 'linh_mach', 'coc', 'dinh').indexOf(inf.diaDanh.loai) !== -1 && !(r.noiChon && r.noiChon[sl.id] && r.noiChon[sl.id].chuNhan); }).slice(0, 10).map(function (sl) { return { slot: sl.id, ten: call(w, 'info', sl.id).ten || sl.id }; });
      v.msg = 'Tìm thấy ' + v.scan.length + ' linh sơn vô chủ.';
    } else if (op === 'found') {
      if (args.slot && r.viTri !== args.slot) { r.viTri = args.slot; v.msg = 'Đã di chuyển tới ' + args.slot + ', bấm Lập Phái lần nữa.'; return 'khong_tick'; }
      var tenT = String(args.name || '').trim().slice(0, 18) || 'Vạn Pháp Tông';
      var res = call(mod('admin/found'), 'foundPlayerSect', ctx, 'wild', { name: tenT });
      if (res && res.why) { v.msg = '🔒 ' + res.why; return 'khong_tick'; }
      s.founded = true; s.name = tenT; s.slot = r.viTri; news(v, '⛩️ [' + tenT + '] chính thức khai sơn lập phái tại ' + r.viTri + '!', r.viTri); v.msg = 'Khai sơn lập phái thành công!';
    } else if (op === 'rename' && s.founded && args.name) { s.name = String(args.name).trim().slice(0, 18); v.msg = 'Đã đổi tên thành ' + s.name; }
    else if (op === 'deposit' && amt > 0 && (nv.linhThach || 0) >= amt) { nv.linhThach -= amt; s.treasury += amt; v.msg = 'Đã nạp ' + fmt(amt) + ' LT.'; }
    else if (op === 'withdraw' && amt > 0 && s.treasury >= amt) { s.treasury -= amt; nv.linhThach = (nv.linhThach || 0) + amt; v.msg = 'Đã rút ' + fmt(amt) + ' LT.'; }
    else if (op === 'upgrade' && s.tier < 5 && s.treasury >= s.tier * 5000) { s.treasury -= s.tier * 5000; s.tier++; news(v, '🏯 [' + s.name + '] tấn thăng ' + s.tier + '★!'); v.msg = 'Thăng phẩm ' + s.tier + '★ thành công!'; }
    else if (op === 'claim') {
      var q = CHAP[v.quest.ch - 1];
      if (q && questOk(v)) { nv.linhThach = (nv.linhThach || 0) + q.stone; nv.tuVi = (nv.tuVi || 0) + q.exp; v.buff += q.bt; v.quest.ch++; v.msg = 'Lĩnh thưởng ' + q.t + ' thành công!'; }
      else v.msg = 'Chưa đạt điều kiện chương hiện tại.';
    } else if (op === 'scout') {
      v.scouts = Object.keys(r.npc || {}).filter(function (k) { return alive(r.npc[k]) && v.members.indexOf(k) === -1 && !r.npc[k].theLuc; }).slice(0, 8).map(function (k) { return { id: k, ten: nm(r.npc[k]), cg: r.npc[k].canhGioi || 0 }; });
      v.msg = 'Quét được ' + v.scouts.length + ' thiên kiêu tán tu.';
    } else if (op === 'recruit' && alive(n) && s.treasury >= 500) {
      s.treasury -= 500;
      if ((h && h.random ? h.random() : Math.random()) < 0.65) { v.members.push(args.id); n.theLuc = s.slot || 'vptm'; n.haoCam = Math.max(80, n.haoCam || 0); news(v, '🌟 [' + nm(n) + '] bái nhập [' + s.name + ']!', s.slot, args.id); v.msg = nm(n) + ' đã nhập môn!'; }
      else v.msg = nm(n) + ' tạm từ chối.';
      v.scouts = v.scouts.filter(function (x) { return x.id !== args.id; });
    } else if (op === 'teach' && alive(n) && s.treasury >= 1000) { s.treasury -= 1000; n.tuVi = (n.tuVi || 0) + 500 * ((n.canhGioi || 0) + 1); call(mod('character/npc_life'), 'syncNpc', ctx, args.id); v.msg = 'Đã truyền công cho ' + nm(n); }
    else if (op === 'appoint' && args.id) {
      v.staff.truongLao = v.staff.truongLao.filter(function (x) { return x !== args.id; }); if (v.staff.daiDe === args.id) v.staff.daiDe = '';
      if (args.role === 'truongLao' && v.staff.truongLao.length < 3) v.staff.truongLao.push(args.id);
      else if (args.role === 'daiDe') v.staff.daiDe = args.id;
      else if (args.role === 'chapSu' && args.line) v.staff.chapSu[args.line] = args.id;
      v.msg = 'Đã bổ nhiệm chức vụ.';
    } else if (op === 'put' && args.id && nv.tuiDo && nv.tuiDo[args.id] > 0) { nv.tuiDo[args.id]--; if (nv.tuiDo[args.id] <= 0) delete nv.tuiDo[args.id]; vaultAdd(v, args.id, 1, /kiem|giap|bao/i.test(args.id), 60); v.msg = 'Đã cất vào Bảo Khố.'; }
    else if (op === 'take' && args.id) { var itT = v.vault.find(function (x) { return x.id === args.id && x.qty > 0; }); if (itT) { itT.qty--; call(mod('character/tui_do'), 'nhanVaoTui', ctx, args.id, 1, 'mod'); v.vault = v.vault.filter(function (x) { return x.qty > 0; }); v.msg = 'Đã rút 1 món về túi.'; } }
    else if (op === 'hunt' && v.members.length && v.hunts.length < 5 && s.treasury >= 300) { s.treasury -= 300; v.hunts.push({ kind: args.kind || 'luyen', left: 2 }); v.msg = 'Đã phái đệ tử xuất hành!'; }
    else if (op === 'regnow') { var c1 = registerBand(ctx, r, v, Number(args.cg), args.ids || new Array(), false); v.msg = c1 ? ('Đã ghi danh ' + c1 + ' đệ tử!') : 'Bảng chưa mở hoặc sai cảnh giới.'; }
    else if (op === 'regpre') { v.reg.pre[Number(args.cg)] = (args.ids || new Array()).slice(0, 3); v.msg = 'Đã lưu danh sách cử trước.'; }
    else if (op === 'watch') { v.msg = watchFight(ctx, r); }
    return 'khong_tick';
  }
  var U = { open: false, tab: 0, cg: 2, sel: {} }, root = null, fab = null, body = null, tabsEl = null;
  function el(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }
  function b(txt, fn, pri) { var bt = el('button', 'padding:6px 8px;border:1px solid #7a1f1a;border-radius:5px;font-size:11.5px;font-weight:700;cursor:pointer;background:' + (pri ? '#7a1f1a;color:#fdf6e7;' : '#fffaf0;color:#7a1f1a;'), txt); bt.onclick = function () { fn(); }; return bt; }
  function act(args) { if (TT && TT.game && TT.game.modAction) TT.game.modAction(MOD_ID, 'vptm_act', args); render(); }
  function render() {
    if (!root) return; root.style.display = U.open ? 'flex' : 'none'; if (!U.open) return;
    tabsEl.innerHTML = ''; body.innerHTML = '';
    new Array('⛩️ Tông Môn', '👥 Nhân Sự', '📦 Bảo Khố', '🌍 Thiên Cơ').forEach(function (t, i) {
      var tb = b(t, function () { U.tab = i; render(); }, U.tab === i); tb.style.flex = '1'; tb.style.fontSize = '10.5px'; tabsEl.appendChild(tb);
    });
    var r = TT && TT.state && TT.state().run; if (!r || !r.nhanVat) { body.appendChild(el('div', '', 'Hãy vào kiếp tu luyện trước.')); return; }
    var v = V(r), s = v.sect;
    if (v.msg) body.appendChild(el('div', 'padding:6px;background:#fef3c7;border-left:4px solid #b45309;border-radius:4px;font-size:11px;', '❖ ' + v.msg));
    if (U.tab === 0) {
      if (!s.founded) {
        var inp = el('input', 'padding:6px;border:1px solid #b45309;border-radius:5px;width:100%;box-sizing:border-box;'); inp.placeholder = 'Tên tông môn...';
        body.appendChild(inp); body.appendChild(b('🔍 Quét Linh Sơn Vô Chủ', function () { act({ op: 'scan' }); }, true));
        v.scan.forEach(function (x) { var row = el('div', 'display:flex;justify-content:space-between;padding:5px;background:#efe6d2;border-radius:5px;', ''); row.append(el('span', '', x.ten), b('Lập Phái', function () { act({ op: 'found', slot: x.slot, name: inp.value }); }, true)); body.appendChild(row); });
      } else {
        var q = CHAP[v.quest.ch - 1];
        body.appendChild(el('div', 'padding:8px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;', '⛩️ ' + s.name + ' (' + s.tier + '★) · Thế lực: ' + fmt(s.power) + ' · Phòng thủ: ' + fmt(s.def) + ' · Uy danh: ' + fmt(s.fame) + ' · Ngân khố: ' + fmt(s.treasury) + ' LT · Đột phá: +' + Math.round(v.buff * 100) + '%'));
        var rAct = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
        rAct.append(b('Nạp 1k LT', function () { act({ op: 'deposit', amt: 1000 }); }), b('Rút 1k LT', function () { act({ op: 'withdraw', amt: 1000 }); }), b('⬆ Thăng Phẩm', function () { act({ op: 'upgrade' }); }, true));
        body.appendChild(rAct);
        if (q) body.appendChild(el('div', 'padding:8px;background:#fffbeb;border:1px solid #d97706;border-radius:6px;', '📜 ' + q.t + ': ' + q.d + (questOk(v) ? ' ✅' : ' 🔒')), b('⚡ Lĩnh Thưởng Chương', function () { act({ op: 'claim' }); }, questOk(v)));
      }
    } else if (U.tab === 1) {
      body.appendChild(b('🔍 Quét Thiên Kiêu Toàn Lục', function () { act({ op: 'scout' }); }, true));
      v.scouts.forEach(function (x) { var r1 = el('div', 'display:flex;justify-content:space-between;padding:5px;background:#efe6d2;border-radius:5px;', ''); r1.append(el('span', '', '🌟 ' + x.ten + ' (CG ' + x.cg + ')'), b('Du Thuyết (500 LT)', function () { act({ op: 'recruit', id: x.id }); }, true)); body.appendChild(r1); });
      v.members.forEach(function (id) { var n = r.npc && r.npc[id]; if (!n) return; var r2 = el('div', 'display:flex;justify-content:space-between;gap:4px;padding:5px;background:#fffaf0;border:1px solid #cbbd9f;border-radius:5px;', ''); r2.append(el('span', 'flex:1;', nm(n) + ' (CG ' + (n.canhGioi || 0) + ')'), b('Trưởng Lão', function () { act({ op: 'appoint', id: id, role: 'truongLao' }); }), b('Đại Đệ Tử', function () { act({ op: 'appoint', id: id, role: 'daiDe' }); }), b('Truyền Công', function () { act({ op: 'teach', id: id }); }, true)); body.appendChild(r2); });
    } else if (U.tab === 2) {
      var rH = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;', '');
      rH.append(b('🔍 Phái Lịch Luyện (300)', function () { act({ op: 'hunt', kind: 'luyen' }); }, true), b('🔨 Phái Đấu Giá (300)', function () { act({ op: 'hunt', kind: 'dau' }); }));
      body.appendChild(rH);
      v.vault.forEach(function (it) { var rV = el('div', 'display:flex;justify-content:space-between;padding:5px;background:#efe6d2;border-radius:5px;', ''); rV.append(el('span', '', it.id + ' ×' + it.qty), b('Rút 1', function () { act({ op: 'take', id: it.id }); }, true)); body.appendChild(rV); });
      Object.keys(r.nhanVat.tuiDo || {}).slice(0, 12).forEach(function (id) { if ((r.nhanVat.tuiDo[id] || 0) <= 0) return; var rB = el('div', 'display:flex;justify-content:space-between;padding:5px;background:#fffaf0;border-radius:5px;', ''); rB.append(el('span', '', id + ' (×' + r.nhanVat.tuiDo[id] + ')'), b('Cất Kho', function () { act({ op: 'put', id: id }); })); body.appendChild(rB); });
    } else {
      var rCg = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
      BANDS.forEach(function (bd) { rCg.appendChild(b(bd.n, function () { U.cg = bd.cg; U.sel = {}; render(); }, U.cg === bd.cg)); });
      var rVt = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
      rVt.append(b('Ghi Danh Ngay', function () { act({ op: 'regnow', cg: U.cg, ids: Object.keys(U.sel).filter(function (k) { return U.sel[k]; }) }); }, true), b('Đặt Cử Trước', function () { act({ op: 'regpre', cg: U.cg, ids: Object.keys(U.sel).filter(function (k) { return U.sel[k]; }) }); }), b('👁 Quan Chiến', function () { act({ op: 'watch' }); }));
      body.appendChild(rCg);
      v.members.forEach(function (id) { var n = r.npc && r.npc[id]; if (!n) return; var ck = el('input', '', ''); ck.type = 'checkbox'; ck.checked = Boolean(U.sel[id]); ck.onchange = function () { U.sel[id] = ck.checked; }; var rw = el('div', 'display:flex;justify-content:space-between;padding:4px;', ''); rw.append(el('span', '', nm(n) + ' (CG ' + (n.canhGioi || 0) + ')'), ck); body.appendChild(rw); });
      body.appendChild(rVt);
      v.news.slice(0, 15).forEach(function (nw) { var rN = el('div', 'display:flex;justify-content:space-between;gap:4px;padding:5px;background:#fffaf0;border-left:3px solid #b45309;border-radius:4px;font-size:11px;', ''); rN.append(el('span', 'flex:1;', nw.txt)); if (nw.slot) rN.appendChild(b('🌀 Tới', function () { U.open = false; render(); if (TT && TT.hud && TT.hud.setState) TT.hud.setState(function (st) { return { bayToi: { slot: nw.slot, n: ((st && st.bayToi && st.bayToi.n) || 0) + 1 } }; }); })); body.appendChild(rN); });
    }
  }
  function init(tt) {
    TT = tt || TT; if (!TT || !document.body) return;
    if (!fab) { fab = el('button', 'position:fixed;right:12px;top:140px;z-index:2147482200;padding:8px 12px;border-radius:18px;background:#7a1f1a;color:#fdf6e7;border:2px solid #b45309;font-weight:700;font-size:12px;', '⛩️ VẠN PHÁP'); fab.onclick = function () { U.open = true; render(); }; document.body.appendChild(fab); }
    if (!root) {
      root = el('div', 'position:fixed;inset:8px;max-width:640px;max-height:88vh;margin:auto;z-index:2147482300;background:#fdf6e7;color:#2b1d12;border:2px solid #b45309;border-radius:10px;display:none;flex-direction:column;font-family:sans-serif;overflow:hidden;', '');
      var hd = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#7a1f1a;color:#fdf6e7;font-weight:700;', '');
      hd.append(el('span', '', '⛩️ Vạn Pháp Tông Môn v' + VER), b('✕', function () { U.open = false; render(); }));
      tabsEl = el('div', 'display:flex;gap:4px;padding:6px;background:#efe6d2;border-bottom:1px solid #cbbd9f;', '');
      body = el('div', 'flex:1;overflow-y:auto;padding:8px;display:grid;align-content:start;gap:6px;font-size:12px;', '');
      root.append(hd, tabsEl, body); document.body.appendChild(root);
    }
    if (!UNSUB && TT.subscribe) UNSUB = TT.subscribe(function () { if (U.open) render(); });
  }
  function destroy() { if (UNSUB) UNSUB(); if (fab) fab.remove(); if (root) root.remove(); fab = root = UNSUB = null; }
  G.__VPTM_CORE = { version: VER, init: init, destroy: destroy, onTick: onTick, onAction: onAction, btBonus: btBonus };
})(typeof globalThis !== 'undefined' ? globalThis : window);

