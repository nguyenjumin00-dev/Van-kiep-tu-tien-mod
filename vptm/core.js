/* Vạn Pháp Tông Môn (vptm) v1.0.0 — core.js */
(function (G) {
  'use strict';
  if (G.__VPTM_CORE && typeof G.__VPTM_CORE.destroy === 'function') {
    try { G.__VPTM_CORE.destroy(); } catch (_) {}
  }
        var VER = '1.2.0', MOD_ID = 'vptm', TT = null, UNSUB = null;
  function itemImg(id) {
    var df = TT && TT.content && TT.content.items && TT.content.items.get(id);
    var slug = String(id || '').replace(/^item\./, ''), loai = (df && df.loai) || 'khac', ph = Number((df && df.pham_cap) || 1);
    if (loai === 'cong_phap' || loai === 'don_phuong') return '/img/vat/cong_phap/' + (ph >= 5 ? 'nen.cuon_mo.webp' : (ph >= 3 ? 'nen.sach_van_go.webp' : 'nen.goi_vai.webp'));
    return '/img/vat/' + loai + '/' + slug + '.webp';
  }
  function tenVat(id) {
    var df = TT && TT.content && TT.content.items && TT.content.items.get(id);
    return (df && df.ten) || String(id || '').replace(/^item\./, '');
  }
  function tenDat(r, sid) {
    if (!sid) return 'Vô định';
    var nc = r && r.noiChon && r.noiChon[sid];
    if (nc && (nc.tenMoi || nc.ten)) return nc.tenMoi || nc.ten;
    var ct = TT && TT.content && TT.content.noiChon && TT.content.noiChon.get(sid);
    return (ct && ct.ten) || sid;
  }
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
    function stepAwaken(wCtx, r, v) {
    var fw = mod('world/faction'), ft = mod('world/faction_town'), fKeys = Object.keys(r.factionLive || {}).filter(function (k) { return k.indexOf('royal:') !== 0; });
    if (!fKeys.length) return;
    for (var i = 0; i < 8; i++) {
      var fk = fKeys[(v.cur.f + i) % fKeys.length], fl = r.factionLive[fk] || {}, sl = fl.slot || (fk.indexOf('slot.') === 0 ? fk : '');
      if (sl) { call(fw, 'realizeFaction', wCtx, sl); call(ft, 'awakenTown', wCtx, sl); }
      var tenTl = fl.ten || fl.name || tenDat(r, sl || fk), tier = fl.tier || fl.tang || '', seats = (r.factionSeats && (r.factionSeats[fk] || r.factionSeats[sl])) || {}, hd = seats['leader.0'] || fl.head || '', s = v.snap[fk];
      if (s) {
        if (tier && s.tier && tier !== s.tier) news(v, '🏯 Thế lực [' + tenTl + '] biến động tầng: ' + s.tier + ' → ' + tier + '.', sl);
        if (hd && s.hd && hd !== s.hd && r.npc && r.npc[hd]) news(v, '👑 [' + nm(r.npc[hd]) + '] đoạt ngôi chưởng môn [' + tenTl + ']!', sl, hd);
      }
      v.snap[fk] = { tier: tier, hd: hd };
    }
    v.cur.f = (v.cur.f + 8) % fKeys.length;
  }
  function stepSync(wCtx, r, v) {
    var npcs = r.npc || {}, ids = Object.keys(npcs).filter(function (k) { return alive(npcs[k]); }), ns = mod('character/npc_life');
    if (!ids.length) return;
    for (var i = 0; i < 40 && i < ids.length; i++) {
      var id = ids[(v.cur.n + i) % ids.length], cg0 = npcs[id].canhGioi || 0;
      call(ns, 'syncNpc', wCtx, id);
      if ((npcs[id].canhGioi || 0) > cg0 && (npcs[id].canhGioi || 0) >= 2) news(v, '⚡ Tu sĩ [' + nm(npcs[id]) + '] độ kiếp thành công tại ' + tenDat(r, npcs[id].oHienTai) + ', đột phá cảnh giới!', npcs[id].oHienTai || '', id);
    }
    v.cur.n = (v.cur.n + 40) % ids.length;
  }
  function stepBonds(wCtx, r, v, rnd) {
    var npcs = r.npc || {}, ids = Object.keys(npcs).filter(function (k) { return alive(npcs[k]); }), nb = mod('character/npc_bonds'), yr = Math.floor(Number(r.nam) || 1000);
    if (ids.length < 2) return;
    var KINDS = new Array('friend', 'consort', 'foe'), LBL = new Array('kết giao đạo hữu', 'kết làm đạo lữ', 'kết thành tử thù');
    for (var i = 0; i < 6; i++) {
      var a = ids[Math.floor(rnd() * ids.length)], b = ids[Math.floor(rnd() * ids.length)];
      if (a === b) continue;
      var ki = Math.floor(rnd() * 3);
      if (call(nb, 'setNpcBond', wCtx, a, b, KINDS[ki], yr) && ki >= 1) news(v, '💫 [' + nm(npcs[a]) + '] cùng [' + nm(npcs[b]) + '] ' + LBL[ki] + ' tại ' + tenDat(r, npcs[a].oHienTai) + '!', npcs[a].oHienTai || '', a);
    }
  }
  function stepWarAndSect(wCtx, r, v, rnd) {
    var fKeys = Object.keys(r.factionLive || {}).filter(function (k) { return k.indexOf('royal:') !== 0; });
    if (rnd() < 0.35 && fKeys.length >= 2) {
      var fa = fKeys[Math.floor(rnd() * fKeys.length)], fb = fKeys[Math.floor(rnd() * fKeys.length)];
      if (fa !== fb && call(mod('world/sect_war'), 'startSiege', wCtx, fa, fb)) news(v, '⚔ [' + tenDat(r, fa) + '] phát động vây núi tranh đoạt sản nghiệp của [' + tenDat(r, fb) + ']!', fb);
    }
    var s = v.sect; if (!s.founded) return;
    s.power = 50 * s.tier + 10 * v.members.length + Math.floor(s.fame / 10); s.def = 30 * s.tier + 5 * v.members.length; s.treasury += s.tier * 25 + v.members.length * 5;
    for (var i = v.hunts.length - 1; i >= 0; i--) { if (--v.hunts[i].left > 0) continue; var h = v.hunts.splice(i, 1)[0], gain = (h.kind === 'dau' ? 600 : 400) * (1 + Math.floor(rnd() * 3)); s.treasury += gain; if (rnd() < 0.4) { var it = ITEM_POOL[Math.floor(rnd() * ITEM_POOL.length)]; vaultAdd(v, it.id, 1, it.eq, it.val); } news(v, '🎁 Đệ tử ' + (h.kind === 'dau' ? 'đấu giá' : 'lịch luyện') + ' về tông, nộp +' + fmt(gain) + ' LT!'); }
    var gt = mod('progress/grand_tournament'); BANDS.forEach(function (b) { if (gt && typeof call(gt, 'openTerm', wCtx, b.cg) === 'number' && v.reg.pre[b.cg] && v.reg.pre[b.cg].length) registerBand(wCtx, r, v, b.cg, v.reg.pre[b.cg], true); });
  }
  function onTick(ctx, years, h) {
    var r = ctx && ctx.run; if (!r || r.ketThuc) return;
    var wCtx = Object.assign({}, ctx, { readOnly: false }), v = V(r), rnd = (h && h.random) ? h.random : Math.random;
    v.n++; try { stepAwaken(wCtx, r, v); } catch (_) {} try { stepSync(wCtx, r, v); } catch (_) {} try { stepBonds(wCtx, r, v, rnd); } catch (_) {} try { stepWarAndSect(wCtx, r, v, rnd); } catch (_) {}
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
      var FD = mod('admin/found'), SQ = mod('world/spirit_qi'), cam = new Array('thon', 'tran', 'thanh', 'kinh_do', 'phuong_thi', 'tong_mon', 'quan_ai');
      v.scan = sls.map(function (sl) {
        var inf = sl && call(w, 'info', sl.id);
        if (!inf || !inf.diaDanh || cam.indexOf(inf.diaDanh.loai) !== -1 || (r.noiChon && r.noiChon[sl.id] && r.noiChon[sl.id].chuNhan)) return null;
        var qi = Math.round((Number(call(SQ, 'spiritQi', ctx, sl.id)) || Number(inf.diaDanh.cap_nen) || 0) * 10) / 10;
        var plan = call(FD, 'holdingPlan', ctx, sl.id, 35) || new Array(), snList = new Array();
        if (new Array('linh_mach', 'khoang_mach').indexOf(inf.diaDanh.loai) !== -1) snList.push((inf.ten || sl.id) + ' (Tại chỗ)');
        (Array.isArray(plan) ? plan : new Array()).forEach(function (it) {
          var pS = typeof it === 'string' ? it : (it && (it.slot || it.id));
          if (!pS || pS === sl.id || (it && it.owner) || (r.noiChon && r.noiChon[pS] && r.noiChon[pS].chuNhan)) return;
          var pI = call(w, 'info', pS), pl = pI && pI.diaDanh && pI.diaDanh.loai;
          if (new Array('linh_mach', 'khoang_mach', 'phuong_thi').indexOf(pl) !== -1) snList.push((pI && pI.ten) || pS);
        });
        var isTd = (snList.length >= 1 && qi >= 1.2) || snList.length >= 2 || qi >= 2.2;
        return { slot: sl.id, ten: inf.ten || sl.id, qi: qi, sn: snList, isTd: isTd, score: snList.length * 40 + qi * 10 };
      }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 18);
      v.msg = 'Quét toàn lục: ' + v.scan.filter(function (x) { return x.isTd; }).length + ' Thánh Địa & ' + v.scan.length + ' linh sơn.';
    }
    else if (op === 'found') {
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
    var U = { open: false, tab: 0, cg: 2, sel: {} }, root = null, fab = null, body = null, tabsEl = null, statEl = null;
  var TEN_CG = new Array('Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần', 'Luyện Hư');
  function el(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }
  function b(txt, fn, pri) { var bt = el('button', 'padding:6px 8px;border:1px solid ' + (pri ? '#d4af37' : '#8c6239') + ';border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;touch-action:manipulation;box-shadow:0 1px 3px rgba(0,0,0,.15);background:' + (pri ? 'linear-gradient(180deg,#8a2b1d,#5c160e);color:#fef3c7;' : 'rgba(255,250,240,.92);color:#5c160e;'), txt); bt.onclick = function () { fn(); }; return bt; }
  function card(tit, sub, actEl) {
    var c = el('div', 'padding:8px 9px;background:rgba(247,238,220,.88);border:1px solid #cbbd9f;border-left:3.5px solid #7a1f1a;border-radius:7px;display:flex;justify-content:space-between;align-items:center;gap:6px;box-shadow:0 2px 6px rgba(43,29,18,.08);', '');
    var inf = el('div', 'flex:1;min-width:0;display:grid;gap:2px;', '');
    inf.append(el('div', 'font-weight:700;color:#4a1c15;font-size:11.5px;', tit));
    if (sub) inf.append(el('div', 'color:#5c4b37;font-size:10.5px;line-height:1.35;', sub));
    c.append(inf); if (actEl) c.append(actEl); return c;
  }
  function act(args) { if (TT && TT.game && TT.game.modAction) TT.game.modAction(MOD_ID, 'vptm_act', args); render(); }
  function render() {
    if (!root) return; root.style.display = U.open ? 'flex' : 'none'; if (!U.open) return;
    tabsEl.innerHTML = ''; statEl.innerHTML = ''; body.innerHTML = '';
    new Array('⛩️ Tông Môn', '👥 Nhân Sự', '📦 Bảo Khố', '🌍 Thiên Cơ').forEach(function (t, i) {
      var tb = b(t, function () { U.tab = i; render(); }, U.tab === i); tb.style.flex = '1'; tb.style.padding = '5px 2px'; tb.style.fontSize = '10.5px'; tabsEl.appendChild(tb);
    });
    var r = TT && TT.state && TT.state().run; if (!r || !r.nhanVat) { body.appendChild(el('div', 'text-align:center;padding:12px;color:#5c4b37;', 'Hãy vào kiếp tu luyện trước.')); return; }
    var v = V(r), s = v.sect, nv = r.nhanVat;
    new Array(new Array('💰 Hành Trang', fmt(nv.linhThach || 0) + ' LT'), new Array('🏛 Ngân Khố', s.founded ? (fmt(s.treasury) + ' LT') : 'Chưa lập'), new Array('⚡ Đột Phá / Đệ Tử', '+' + Math.round(v.buff * 100) + '% · ' + v.members.length + ' người')).forEach(function (st) {
      var bx = el('div', 'padding:3px 4px;background:rgba(255,255,255,.08);border:1px solid rgba(212,175,55,.35);border-radius:5px;text-align:center;', '');
      bx.append(el('div', 'font-size:9px;color:#fcd34d;', st[0]), el('div', 'font-weight:700;font-size:10.5px;color:#fff;', st[1])); statEl.appendChild(bx);
    });
    if (v.msg) body.appendChild(el('div', 'padding:6px 8px;background:rgba(254,243,199,.95);border:1px solid #d97706;border-left:4px solid #b45309;border-radius:5px;font-size:11px;color:#78350f;', '❖ ' + v.msg));
    if (U.tab === 0) {
      if (!s.founded) {
        var inp = el('input', 'padding:7px;border:1px solid #b45309;border-radius:6px;width:100%;box-sizing:border-box;background:rgba(255,255,255,.92);font-size:12px;'); inp.placeholder = 'Nhập danh hiệu Tông Môn của bạn...';
        body.append(card('🏮 Khai Sơn Lập Phái', 'Vị trí hiện tại: ' + tenDat(r, r.viTri) + '. Quét linh sơn vô chủ để dựng sơn môn.', null), inp, b('🔍 Quét Linh Sơn Quanh Đây', function () { act({ op: 'scan' }); }, true));
                v.scan.forEach(function (x) {
          var subTxt = '🌬 Linh khí: ' + x.qi + ' · ' + ((x.sn && x.sn.length) ? ('💎 Sản nghiệp (' + x.sn.length + '): ' + x.sn.slice(0, 3).join(', ')) : 'Đất hoang yên tĩnh');
          var bg = el('div', 'display:flex;gap:4px;', '');
          bg.append(
            b('📍 Tới', function () { U.open = false; render(); if (TT && TT.hud && TT.hud.setState) TT.hud.setState(function (st) { return { bayToi: { slot: x.slot, n: ((st && st.bayToi && st.bayToi.n) || 0) + 1 }, guide: { slot: x.slot, label: x.ten } }; }); }),
            b('Khai Phái', function () { act({ op: 'found', slot: x.slot, name: inp.value }); }, true)
          );
          var c = card((x.isTd ? '👑 THÁNH ĐỊA · ' : '⛰ ') + x.ten, subTxt, bg);
          if (x.isTd) c.style.borderLeftColor = '#d97706';
          body.appendChild(c);
        });
      } else {
        var q = CHAP[v.quest.ch - 1];
        body.appendChild(card('⛩️ ' + s.name + ' (' + '★'.repeat(s.tier) + ')', 'Thế lực: ' + fmt(s.power) + ' · Phòng thủ: ' + fmt(s.def) + ' · Uy danh: ' + fmt(s.fame) + ' · Tọa lạc: ' + tenDat(r, s.slot), null));
        var rAct = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
        rAct.append(b('💰 Nạp 1k LT', function () { act({ op: 'deposit', amt: 1000 }); }), b('📦 Rút 1k LT', function () { act({ op: 'withdraw', amt: 1000 }); }), b('⬆ Thăng Phẩm', function () { act({ op: 'upgrade' }); }, true));
        body.appendChild(rAct);
        if (q) body.appendChild(card('📜 ' + q.t, q.d + ' (Thưởng: ' + fmt(q.stone) + ' LT, ' + fmt(q.exp) + ' Tu vi, +' + Math.round(q.bt * 100) + '% Đột phá)', b(questOk(v) ? '⚡ Lĩnh Thưởng' : '🔒 Chưa Đạt', function () { act({ op: 'claim' }); }, questOk(v))));
      }
    }
        else if (U.tab === 1) {
      body.appendChild(b('🔍 Quét Thiên Kiêu Toàn Lục', function () { act({ op: 'scout' }); }, true));
      if (!v.scouts.length && !v.members.length) body.appendChild(card('🏯 Sơn Môn Đang Tuyển Hiền', 'Bấm nút phía trên để thần thức quét tìm thiên kiêu tán tu khắp đại lục chiêu mộ nhập môn.', null));
      v.scouts.forEach(function (x) { body.appendChild(card('🌟 ' + x.ten, 'Cảnh giới: ' + (TEN_CG[x.cg] || 'Phàm Nhân') + ' · Tán tu tự do', b('📜 Du Thuyết (500 LT)', function () { act({ op: 'recruit', id: x.id }); }, true))); });
      v.members.forEach(function (id) {
        var n = r.npc && r.npc[id]; if (!n) return;
        var roleTag = v.staff.truongLao.indexOf(id) !== -1 ? ' [Trưởng Lão]' : (v.staff.daiDe === id ? ' [Đại Đệ Tử]' : '');
        var bg = el('div', 'display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end;', '');
        bg.append(b('Trưởng Lão', function () { act({ op: 'appoint', id: id, role: 'truongLao' }); }), b('Đại Đệ Tử', function () { act({ op: 'appoint', id: id, role: 'daiDe' }); }), b('⚡ Truyền Công', function () { act({ op: 'teach', id: id }); }, true));
        body.appendChild(card(nm(n) + roleTag, (TEN_CG[n.canhGioi || 0] || 'Phàm Nhân') + ' · Tu vi: ' + fmt(n.tuVi || 0), bg));
      });
        } else if (U.tab === 2) {
      var rH = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;', '');
      rH.append(b('🔍 Phái Lịch Luyện (300 LT)', function () { act({ op: 'hunt', kind: 'luyen' }); }, true), b('🔨 Phái Đấu Giá (300 LT)', function () { act({ op: 'hunt', kind: 'dau' }); }));
      body.appendChild(rH);
      var mkGrid = function (list, isVault) {
        var g = el('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:5px;padding:6px;background:rgba(232,220,192,.75);border:1px solid #cbbd9f;border-radius:7px;', '');
        var P_CLR = new Array('#8b8b8b', '#8b8b8b', '#2e7d32', '#1565c0', '#6a1b9a', '#ef6c00', '#c62828');
        list.forEach(function (it) {
          var df = TT && TT.content && TT.content.items && TT.content.items.get(it.id), ph = (df && df.pham_cap) || 1;
          var sel = (isVault ? U.vSel : U.bSel) === it.id;
          var cell = el('div', 'position:relative;height:52px;border:2px solid ' + (sel ? '#fbbf24' : (P_CLR[ph] || '#8b8b8b')) + ';border-radius:6px;background:#fffbf0;display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;', '');
          var img = el('img', 'width:82%;height:82%;object-fit:contain;pointer-events:none;', ''); img.src = itemImg(it.id);
          img.onerror = function () { this.remove(); cell.append(el('span', 'font-size:9px;font-weight:700;text-align:center;color:#4a2511;padding:2px;', tenVat(it.id).slice(0, 7))); };
          cell.append(img, el('span', 'position:absolute;right:2px;bottom:1px;font-size:9px;font-weight:700;color:#fff;background:rgba(0,0,0,.72);padding:0 3px;border-radius:3px;', '×' + it.qty));
          cell.onclick = function () { if (isVault) U.vSel = it.id; else U.bSel = it.id; render(); };
          g.appendChild(cell);
        });
        return g;
      };
      body.appendChild(el('div', 'font-weight:700;color:#7a1f1a;font-size:11px;', '🏛 Kho Tông Môn (' + v.vault.length + ' loại):'));
      if (!v.vault.length) body.appendChild(card('📦 Bảo Khố Trống', 'Hãy cất bảo vật từ hành trang bên dưới hoặc phái đệ tử đi lịch luyện.', null));
      else {
        if (!v.vault.some(function (x) { return x.id === U.vSel; })) U.vSel = v.vault[0].id;
        var curV = v.vault.find(function (x) { return x.id === U.vSel; });
        body.append(mkGrid(v.vault, true), card(tenVat(curV.id) + ' (×' + curV.qty + ')', 'Vật phẩm lưu trữ trong Bảo Khố Tông Môn', b('📦 Rút 1 Về Túi', function () { act({ op: 'take', id: curV.id }); }, true)));
      }
      var bagArr = Object.keys(nv.tuiDo || {}).filter(function (k) { return (nv.tuiDo[k] || 0) > 0; }).map(function (k) { return { id: k, qty: nv.tuiDo[k] }; });
      if (bagArr.length) {
        if (!bagArr.some(function (x) { return x.id === U.bSel; })) U.bSel = bagArr[0].id;
        var curB = bagArr.find(function (x) { return x.id === U.bSel; });
        body.append(el('div', 'font-weight:700;color:#15803d;font-size:11px;', '🎒 Hành Trang Cá Nhân (' + bagArr.length + ' loại):'), mkGrid(bagArr, false), card(tenVat(curB.id) + ' (×' + curB.qty + ')', 'Chọn ô bên trên rồi bấm Cất Kho', b('🎁 Cất 1 Vào Kho', function () { act({ op: 'put', id: curB.id }); })));
      }
    }
          else {
      var rCg = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
      BANDS.forEach(function (bd) { rCg.appendChild(b(bd.n, function () { U.cg = bd.cg; U.sel = {}; render(); }, U.cg === bd.cg)); });
      var rVt = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
      rVt.append(b('🏆 Ghi Danh Ngay', function () { act({ op: 'regnow', cg: U.cg, ids: Object.keys(U.sel).filter(function (k) { return U.sel[k]; }) }); }, true), b('📜 Đặt Cử Trước', function () { act({ op: 'regpre', cg: U.cg, ids: Object.keys(U.sel).filter(function (k) { return U.sel[k]; }) }); }), b('👁 Quan Chiến', function () { act({ op: 'watch' }); }));
      body.appendChild(card('🏆 Vạn Tông Đại Hội', 'Chọn tối đa 3 đệ tử theo bảng cảnh giới để cử đi tranh hùng.', null));
      body.appendChild(rCg);
      v.members.forEach(function (id) { var n = r.npc && r.npc[id]; if (!n) return; var ck = el('input', 'width:16px;height:16px;accent-color:#7a1f1a;', ''); ck.type = 'checkbox'; ck.checked = Boolean(U.sel[id]); ck.onchange = function () { U.sel[id] = ck.checked; }; body.appendChild(card(nm(n), TEN_CG[n.canhGioi || 0] || 'Phàm Nhân', ck)); });
      body.appendChild(rVt);
      if (!v.news.length) body.appendChild(card('📰 Thiên Cơ Bảng Yên Tĩnh', 'Qua năm các thế lực toàn lục sẽ tự tranh quyền, vây núi, kết duyên & truyền tin về đây.', null));
      v.news.slice(0, 15).forEach(function (nw) { body.appendChild(card('📰 Tin Đồn Đại Lục', nw.txt, nw.slot ? b('🌀 Tới', function () { U.open = false; render(); if (TT && TT.hud && TT.hud.setState) TT.hud.setState(function (st) { return { bayToi: { slot: nw.slot, n: ((st && st.bayToi && st.bayToi.n) || 0) + 1 } }; }); }, true) : null)); });
    }
  }
  function mountFab() {
    if (!document.body || fab) return;
    fab = el('button', 'position:fixed;z-index:2147482200;width:46px;height:46px;padding:0;border-radius:14px;border:2px solid #fbbf24;background:linear-gradient(145deg,#8a2b1d,#450a0a);color:#fde68a;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.6),inset 0 0 0 1.5px #d4af37;touch-action:none;user-select:none;cursor:pointer;', '');
    fab.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;line-height:1;pointer-events:none;"><span style="font-size:17px;">⛩️</span><span style="font-size:7.5px;font-weight:800;margin-top:2px;">VẠN PHÁP</span></div>';
    var saved = null; try { saved = JSON.parse(localStorage.getItem('mod:vptm:fab')); } catch (_) {}
    var pos = saved || { x: window.innerWidth - 56, y: Math.round(window.innerHeight * 0.24) }, drag = null;
    var apply = function () { fab.style.left = Math.min(Math.max(4, pos.x), window.innerWidth - 50) + 'px'; fab.style.top = Math.min(Math.max(4, pos.y), window.innerHeight - 50) + 'px'; };
    apply();
    fab.addEventListener('pointerdown', function (e) { e.stopPropagation(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false }; try { fab.setPointerCapture(e.pointerId); } catch (_) {} });
    fab.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 8) drag.moved = true; if (drag.moved) { pos = { x: drag.px + dx, y: drag.py + dy }; apply(); } });
    fab.addEventListener('pointerup', function (e) { if (!drag || e.pointerId !== drag.id) return; var m = drag.moved; drag = null; if (m) { try { localStorage.setItem('mod:vptm:fab', JSON.stringify(pos)); } catch (_) {} } else { U.open = !U.open; render(); } });
    document.body.appendChild(fab);
  }
  function init(tt) {
    TT = tt || TT; if (!TT || !document.body) return;
    mountFab();
    if (!root) {
      root = el('div', 'position:fixed;left:8px;right:8px;top:max(54px,env(safe-area-inset-top));bottom:62px;max-width:640px;margin:auto;z-index:2147482300;background:rgba(253,246,231,0.88);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#2b1d12;border:2px solid #b45309;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.55),inset 0 0 0 1.5px #d4af37;display:none;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;', '');
      var hd = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:linear-gradient(90deg,#451a03,#8a2b1d);color:#fef3c7;border-bottom:1.5px solid #d4af37;font-weight:700;font-size:13px;', '');
      hd.append(el('span', '', '⛩️ Vạn Pháp Tông Môn · v' + VER), b('✕', function () { U.open = false; render(); }));
      statEl = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:5px 8px;background:rgba(41,29,22,0.92);border-bottom:1px solid #b45309;', '');
      tabsEl = el('div', 'display:flex;gap:4px;padding:6px;background:rgba(239,230,210,0.85);border-bottom:1px solid #cbbd9f;', '');
      body = el('div', 'flex:1;overflow-y:auto;padding:8px;display:grid;align-content:start;gap:6px;font-size:12px;-webkit-overflow-scrolling:touch;', '');
      root.append(hd, statEl, tabsEl, body); document.body.appendChild(root);
    }
    if (!UNSUB && TT.subscribe) UNSUB = TT.subscribe(function () { if (U.open) render(); });
  }
  function destroy() { if (UNSUB) UNSUB(); if (fab) fab.remove(); if (root) root.remove(); fab = root = UNSUB = null; }
  G.__VPTM_CORE = { version: VER, init: init, destroy: destroy, onTick: onTick, onAction: onAction, btBonus: btBonus };
})(typeof globalThis !== 'undefined' ? globalThis : window);
