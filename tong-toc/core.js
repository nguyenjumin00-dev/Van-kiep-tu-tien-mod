(function () {
  'use strict';
  if (window.__TD_TONG_TOC_CORE_LOADED) return;
  window.__TD_TONG_TOC_CORE_LOADED = true;

      var TT = null, MOD = null, WIN = null, FAB = null;
  var lastValidRunSnapshot = null, lastSnapshotNam = -1;
  var MOD_ID = 'thien_dao_tong_toc';
  var MOD_VER = '0.6.0';
    var GH_USER = 'nguyenjumin00-dev', GH_REPO = 'Van-kiep-tu-tien-mod';
  var GH_BASE = 'https://raw.githubusercontent.com/' + GH_USER + '/' + GH_REPO + '/main/tong-toc/';
  var LS_KEY = 'mod:' + MOD_ID + ':cfg';
  var TEN_CG = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần', 'Luyện Hư'];
  var TEN_TCG = ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đại viên mãn'];
    var BAD_DP = ['ke_thu', 'tu_thu', 'phan_boi', 'doi_thu', 'hiem_khich'];
    var SECT_TIERS = [
    { key: 'mon_phai', lv: 1, ten: 'Nhất Phẩm · Môn Phái ★', loai: 'mon_phai', bk: 22, p: 35, g: 0, maxElders: 3, maxCore: 6 },
    { key: 'tong_mon', lv: 2, ten: 'Nhị Phẩm · Tông Môn ★★', loai: 'tong_mon', bk: 45, p: 75, g: 5000, maxElders: 5, maxCore: 10 },
    { key: 'dai_tong_mon', lv: 3, ten: 'Tam Phẩm · Đại Tông Môn ★★★', loai: 'dai_tong', bk: 70, p: 130, g: 20000, maxElders: 7, maxCore: 14 },
    { key: 'ho_quoc_tong', lv: 4, ten: 'Tứ Phẩm · Hộ Quốc Tiên Tông ★★★★', loai: 'dai_tong', bk: 95, p: 200, g: 50000, maxElders: 9, maxCore: 18 },
    { key: 'tien_tong', lv: 5, ten: 'Ngũ Phẩm · Vô Thượng Thánh Địa ★★★★★', loai: 'dai_tong', bk: 120, p: 300, g: 150000, maxElders: 9, maxCore: 18 }
  ];
  var CLAN_TIERS = [
    { key: 'hao_toc', lv: 1, ten: 'Nhất Phẩm · Hào Tộc ★', loai: 'phuong_thi', bk: 18, p: 30, g: 0, maxElders: 3, maxCore: 6 },
    { key: 'tieu_gia_toc', lv: 2, ten: 'Nhị Phẩm · Tiểu Gia Tộc ★★', loai: 'tran', bk: 30, p: 65, g: 5000, maxElders: 5, maxCore: 10 },
    { key: 'gia_toc', lv: 3, ten: 'Tam Phẩm · Thế Gia ★★★', loai: 'thanh', bk: 50, p: 115, g: 20000, maxElders: 7, maxCore: 14 },
    { key: 'the_gia', lv: 4, ten: 'Tứ Phẩm · Cổ Tộc ★★★★', loai: 'kinh_do', bk: 80, p: 180, g: 50000, maxElders: 9, maxCore: 18 },
    { key: 'hoang_toc', lv: 5, ten: 'Ngũ Phẩm · Đế Tộc ★★★★★', loai: 'kinh_do', bk: 110, p: 280, g: 150000, maxElders: 9, maxCore: 18 }
  ];
  var selUngVien = '', selDaoLuCt = '', selThanNhan = '', selDeTu = '', selDoDeTm = '';

  function num(n) { return Math.floor(Number(n) || 0).toLocaleString('vi-VN'); }
  function tenCanhGioi(cg, tcg) {
    var c = Math.max(0, Math.min(TEN_CG.length - 1, Math.floor(Number(cg) || 0)));
    return c === 0 ? 'Phàm Nhân' : (TEN_CG[c] + ' ' + (TEN_TCG[Math.max(0, Math.min(3, Math.floor(Number(tcg) || 0)))] || 'Sơ kỳ'));
  }
  function getTierList(kind) { return kind === 'clan' ? CLAN_TIERS : SECT_TIERS; }
  function getTierInfo(adm, live) {
    var list = getTierList(adm && adm.kind), raw = (live && (live.tier || live.tang)) || (adm && adm.tier) || list[0].key;
    return list.find(function (t) { return t.key === raw || t.lv === Number(raw); }) || list[0];
  }
  function getMyFaction(run) {
    var adms = (run && run.admin) || {}, keys = Object.keys(adms);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i], a = adms[k];
      if (a && (a.kind === 'sect' || a.kind === 'clan') && (a.role === 'head' || a.role === 'ancestor' || a.isPlayer)) {
        return { id: k, adm: a, live: (run.factionLive && run.factionLive[k]) || {}, seats: (run.factionSeats && run.factionSeats[k]) || {} };
      }
    }
    return null;
  }
    function dongBoTenTongMonBanDo(r) {
    if (!r) return;
    var curSeed = String(r.seed || ''), fl = r.factionLive || {}, fo = r.factionOverlay || {}, adms = r.admin || {};
    if (r.noiChon) {
      Object.keys(r.noiChon).forEach(function (k) {
        var nc = r.noiChon[k];
        if (nc && nc.tenMoi && nc.tenSeed && nc.tenSeed !== curSeed) { delete nc.tenMoi; delete nc.tenSeed; }
      });
    }
    Object.keys(fl).forEach(function (fid) {
      var f = fl[fid]; if (!f || !f.slot) return;
      var ten = f.ten || f.name, adm = adms[fid] || {}, cfgIc = getTierInfo(adm, f);
      f.tier = cfgIc.key; f.tang = cfgIc.key; f.p = Math.max(Number(f.p) || 0, cfgIc.p);
      if (ten) { f.ten = ten; f.name = ten; }
      if (fo[fid]) { if (ten) { fo[fid].ten = ten; fo[fid].name = ten; } fo[fid].tier = cfgIc.key; fo[fid].p = f.p; }
      if (r.tongMon && (r.tongMon.id === fid || r.tongMon.slot === f.slot)) { if (ten) r.tongMon.ten = ten; r.tongMon.tang = cfgIc.key; }
      if (r.noiChon) {
        if (!r.noiChon[f.slot]) r.noiChon[f.slot] = {};
        r.noiChon[f.slot].loai = cfgIc.loai; r.noiChon[f.slot].tang = cfgIc.key; r.noiChon[f.slot].lanh_dia_ban_kinh = cfgIc.bk;
        if (ten) { r.noiChon[f.slot].tenMoi = ten; r.noiChon[f.slot].tenSeed = curSeed; }
      }
    });
  }
  function syncTongMon(run, fac, deltaLt, deltaUd) {
    if (!fac || !fac.adm) return;
    var a = fac.adm, l = fac.live;
    if (deltaLt) {
      var nextLt = Math.max(0, Number(a.treasury != null ? a.treasury : (a.nganKho || 0)) + Number(deltaLt));
      a.treasury = nextLt; a.nganKho = nextLt; if (l) { l.treasury = nextLt; l.nganKho = nextLt; }
    }
    if (deltaUd) {
      var nextUd = Math.min(100, Math.max(0, Number(a.prestige != null ? a.prestige : (a.uyDanh || 0)) + Number(deltaUd)));
      a.prestige = nextUd; a.uyDanh = nextUd; if (l) { l.prestige = nextUd; l.uyDanh = nextUd; }
    }
    dongBoTenTongMonBanDo(run);
    if (TT && TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(run); });
  }
  var CFG = Object.assign({ mainTab: 'gia_toc', tmSub: 'dd', gtSub: 'nm', nmFilter: 'tat_ca', tienDuyenTuDo: false, tyLeCauTu: 100, fabPos: null }, (function () {

    try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}'); } catch (_) { return {}; }
  })());
  function saveCfg() { try { localStorage.setItem(LS_KEY, JSON.stringify(CFG)); } catch (_) {} }
  function safe(fn, fb) { try { return fn(); } catch (_) { return fb; } }
  function el(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  window.__TD_TT_TAP = 0;
  function btn(text, onClick, primary, disabled) {
    var b = el('button', 'padding:6px 8px;border:1px solid #7a1f1a;border-radius:5px;cursor:pointer;font-size:11.5px;font-weight:700;white-space:nowrap;touch-action:manipulation;-webkit-tap-highlight-color:transparent;' +
      (primary ? 'background:#7a1f1a;color:#f3ead6;' : 'background:#fff8ec;color:#7a1f1a;') +
      (disabled ? 'opacity:0.45;cursor:not-allowed;' : ''), text);
    b.type = 'button'; b.disabled = Boolean(disabled);
    if (!disabled) b.onclick = function (e) {
      e.preventDefault(); e.stopPropagation();
      var now = Date.now(); if (now - window.__TD_TT_TAP < 360) return; window.__TD_TT_TAP = now;
      safe(onClick);
    };
    return b;
  }
  function toast(msg) {
    safe(function () {
      if (!document.body) { TT && TT.ui && TT.ui.toast(msg); return; }
      var box = document.getElementById('td-tt-toast');
      if (!box) {
        box = el('div', 'position:fixed;top:max(12px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:2147483647;display:grid;gap:6px;width:min(88vw,400px);pointer-events:none;');
        box.id = 'td-tt-toast'; document.body.appendChild(box);
      }
      var it = el('div', 'padding:7px 12px;border-radius:6px;background:rgba(48,21,16,0.96);color:#f9eed7;border:1px solid #d4af37;font-family:"Noto Serif",Georgia,serif;font-size:12.5px;font-weight:600;text-align:center;transition:opacity .25s;', '❖ ' + String(msg || ''));
      box.appendChild(it);
      while (box.children.length > 2) box.removeChild(box.firstChild);
      setTimeout(function () { it.style.opacity = '0'; setTimeout(function () { it.remove(); }, 260); }, 2800);
    });
  }

  function getData(run) {
    var r = run || safe(function () { return TT.state().run; }, null);
    if (!r) return {};
    if (!r.modData) r.modData = {};
    if (!r.modData[MOD_ID]) r.modData[MOD_ID] = { baoKho: { lt: 0, items: {}, congHien: {}, maxSlots: 100, logs: [] }, suKien: [], guards: {}, disciples: [] };
    return r.modData[MOD_ID];
  }

    function tenDiaDanh(run, slotId) {
    if (!slotId) return 'Du phương vô định';
    var nc = run && run.noiChon && run.noiChon[slotId];
    if (nc && nc.tenMoi) return nc.tenMoi;
    var wTen = safe(function () { return TT.game.readCtx().world.info(slotId).ten; }, null);
    return wTen || (nc && nc.ten) || String(slotId);
  }

  function layDanhSachNPC(run, boLoc) {
    var list = [], npcs = (run && run.npc) || {}, nv = run && run.nhanVat;
    var gioiTim = (nv && nv.gioiTinh === 'nu') ? 'nam' : 'nu', tuDo = Boolean(CFG.tienDuyenTuDo);
    var members = (run && run.family && Array.isArray(run.family.members)) ? run.family.members : [];
    Object.keys(npcs).forEach(function (id) {
      var n = npcs[id];
      if (!n || n.song === false || n.daChet || n.chet) return;
      var laConChau = (n.danhPhan === 'con' || n.danhPhan === 'con_cai' || n.danhPhan === 'chau' || n.danhPhan === 'hau_due');
      var laGiaDinh = (laConChau || n.danhPhan === 'cha_me' || n.danhPhan === 'truong_boi' || members.indexOf(id) !== -1);
      var laDaoLu = (n.danhPhan === 'dao_lu');
      var laDoDe = (n.danhPhan === 'do_de' || n.danhPhan === 'de_tu');
      if (boLoc === 'ung_vien' && ((!tuDo && n.gioiTinh !== gioiTim) || laGiaDinh || laDaoLu || BAD_DP.indexOf(n.danhPhan) !== -1)) return;
      if (boLoc === 'dao_lu' && !laDaoLu) return;
      if (boLoc === 'con_chau' && !laConChau) return;
      if (boLoc === 'do_de' && !laDoDe) return;
      if (boLoc === 'gia_toc' && !laDaoLu && !laConChau && !laDoDe && !laGiaDinh) return;
      list.push({ key: id, npc: n, laConChau: laConChau, laDaoLu: laDaoLu, laDoDe: laDoDe, laGiaDinh: laGiaDinh });
    });
    return list;
  }
  function taiTaoKinhMach(run, nv) {
    safe(function () {
      var km = TT.core['character/kinh_mach'], rngMod = TT.core['kernel/rng'], ct = TT.content;
      var tcDef = ct.theChat.get(nv.theChat) || ct.theChat.get('the_chat.pham_the');
      var lcDef = ct.linhCan.get('linh_can.' + (nv.linhCan && nv.linhCan.pham)) || ct.linhCan.get('linh_can.song');
      var kmMoi = km.taoKinhMach(tcDef, nv.linhCan, rngMod.Rng.fromSeed(String(run.seed || '') + ':kt:' + Math.floor(run.nam || 1000)), lcDef);
      kmMoi.trangThai = km.docKhuon(tcDef).vung.map(function (v, i) { return v < 0 ? 'an' : (v <= nv.canhGioi ? 'thong' : kmMoi.trangThai[i]); });
      kmMoi.cho = { mo: 0, doiMau: 0 }; kmMoi.mastery = {}; kmMoi.wornYears = {}; nv.kinhMach = kmMoi;
    });
  }

  function thucHienKeThua(runNguon, conId, khiChet) {
    var runMoi = JSON.parse(JSON.stringify(runNguon)), con = runMoi.npc && runMoi.npc[conId], nv = runMoi.nhanVat;
    if (!con || !nv) return toast('Không tìm thấy hậu duệ hợp lệ!');
    var nam = Math.floor(Number(runMoi.nam || 1000)), ps = Array.isArray(con.parents) ? con.parents : [con.cha, con.me].filter(Boolean);
    var chaTen = '', meTen = '';
    ps.forEach(function (pid) {
      var gt = pid === 'player' ? nv.gioiTinh : (runMoi.npc[pid] && runMoi.npc[pid].gioiTinh), tenP = pid === 'player' ? (nv.ten || 'Lão Tổ') : ((runMoi.npc[pid] && runMoi.npc[pid].ten) || '');
      if (gt === 'nu' && !meTen) meTen = tenP; else if (!chaTen) chaTen = tenP; else if (!meTen) meTen = tenP;
    });
    delete runMoi.ketThuc; delete runMoi.tran; delete runMoi.active; runMoi.kiep = (Number(runMoi.kiep) || 1) + 1;
    if (!runMoi.giaPhaMod) runMoi.giaPhaMod = { doiHienTai: 1, lichSuToTien: [] };
    var gp = runMoi.giaPhaMod;
    gp.lichSuToTien.push({ doi: gp.doiHienTai, ten: nv.ten || 'Tiên Tổ', canhGioi: tenCanhGioi(nv.canhGioi, nv.tieuCanhGioi), chaTen: chaTen || nv.ten || 'Tiên Tổ', meTen: meTen || 'Chưa rõ' });
    gp.doiHienTai += 1;
    if (con.ten) nv.ten = con.ten; if (con.gioiTinh) nv.gioiTinh = con.gioiTinh;
    nv.tuoi = con.namSinh ? Math.max(12, nam - con.namSinh) : (Number(con.tuoi) || 16);
    nv.canhGioi = Number(con.canhGioi) || 0; nv.tieuCanhGioi = Number(con.tieuCanhGioi) || 0; nv.tuVi = Number(con.tuVi) || 0;
    var lcCon = con.spiritRoot || con.linhCan; if (lcCon && lcCon.pham) nv.linhCan = JSON.parse(JSON.stringify(lcCon));
    if (con.constitution || con.theChat) nv.theChat = con.constitution || con.theChat;
    var pcOk = ['phe', 'pham', 'thuong', 'kha', 'tot', 'thien_tai', 'thien_kieu'], pcGoc = Array.isArray(con.phamChat) ? con.phamChat[0] : con.phamChat;
    nv.phamChat = Array(12).fill(pcOk.indexOf(pcGoc) !== -1 ? pcGoc : 'kha');
    taiTaoKinhMach(runMoi, nv); nv.daoLu = []; nv.nhanMach = []; nv.thuongThe = 0; nv.lifespanLost = 0; if (nv.chiSo) nv.chiSo.tam_ma = 0;
    delete runMoi.npc[conId]; delete runMoi.mainConsort;
    Object.keys(runMoi.npc).forEach(function (nid) {
      var n = runMoi.npc[nid]; if (!n || n.song === false || n.daChet) return;
      if (n.danhPhan === 'dao_lu') { n.danhPhan = 'truong_boi'; n._laChaMe = true; }
      else if (['con', 'con_cai', 'hau_due'].indexOf(n.danhPhan) !== -1) { n.danhPhan = 'ket_nghia'; n._huynhDe = true; }
    });
    if (TT.game && TT.game.store) TT.game.store.setState(function (p) { var nx = Object.assign({}, p, { run: runMoi }); if (khiChet) { nx.summary = null; nx.screen = 'game'; } return nx; });
    toast('👑 Kế thừa thành công! Tiếp quản ' + nv.ten + ' (Đời ' + gp.doiHienTai + ')');
  }
  	
    function quetXungDot() {
    var list = [], ds = (Array.isArray(TT && TT.mods) ? TT.mods : []).concat(Array.isArray(window.tuTienMods) ? window.tuTienMods : []);
    ds.forEach(function (m) {
      if (!m || !m.id || m.id.indexOf(MOD_ID) === 0) return;
      if (m.id.indexOf('thien_dao_van_phap_quy_tong') === 0) list.push('• [' + (m.name || m.id) + '] (Bản cũ tổng hợp, dễ trùng dữ liệu)');
    });
    return list;
  }

  function checkUpdate(manual) {
    fetch(GH_BASE + 'ky.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (ky) {
        if (!ky || !ky.ver) { if (manual) toast('Không đọc được ky.json trên GitHub.'); return; }
        if (ky.ver !== MOD_VER) toast('🔔 Có bản mới v' + ky.ver + '! Hãy tải lại trang (F5) để tự cập nhật.');
        else if (manual) toast('✔ Đang dùng bản mới nhất v' + MOD_VER);
      }).catch(function () { if (manual) toast('Lỗi kết nối GitHub.'); });
  }
    function registerTongMonActions(mod) {
        mod.addAction('tm_quan_tri', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, fac = getMyFaction(run);
      if (!nv || !fac) { toast('Đạo hữu chưa nắm quyền Tông Chủ / Gia Chủ!'); return 'khong_tick'; }
      var a = fac.adm, curLt = Number(a.treasury != null ? a.treasury : (a.nganKho || 0)), tier = getTierInfo(a, fac.live);
      if (p.act === 'doi_ten' && p.tenMoi) {
        var tm = String(p.tenMoi).trim().slice(0, 40); if (!tm) return 'khong_tick';
        a.ten = tm; a.name = tm; if (fac.live) { fac.live.ten = tm; fac.live.name = tm; }
        syncTongMon(run, fac, 0, 0); toast('✨ Đã đổi danh hiệu thành: ' + tm);
      } else if (p.act === 'nap_kho') {
        var so = Math.max(0, Math.floor(Number(p.soLt) || 0));
        if (!so || (nv.linhThach || 0) < so) { toast('Linh thạch trên người không đủ!'); return 'khong_tick'; }
        nv.linhThach -= so; syncTongMon(run, fac, so, Math.max(1, Math.floor(so / 10000)));
        toast('💰 Đã cống hiến ' + num(so) + ' LT (+' + Math.max(1, Math.floor(so / 10000)) + ' Uy danh)!');
      } else if (p.act === 'rut_kho') {
        var rut = Math.max(0, Math.floor(Number(p.soLt) || 0));
        if (!rut || curLt < rut) { toast('Ngân khố hiện không đủ linh thạch!'); return 'khong_tick'; }
        nv.linhThach = (nv.linhThach || 0) + rut; syncTongMon(run, fac, -rut, 0);
        toast('📦 Đã thu hồi ' + num(rut) + ' LT từ ngân khố về túi!');
      } else if (p.act === 'thang_pham') {
        var list = getTierList(a.kind), nxt = list[tier.lv];
        if (!nxt) { toast('👑 Thế lực đã đạt đỉnh phong Ngũ Phẩm!'); return 'khong_tick'; }
        a.tier = nxt.key; if (fac.live) { fac.live.tier = nxt.key; fac.live.tang = nxt.key; }
        var udGain = Math.max(0, (40 + nxt.lv * 15) - Number(a.uyDanh || a.prestige || 0));
        syncTongMon(run, fac, nxt.g, udGain); toast('🏛 Thăng phẩm [' + nxt.ten + ']! Icon bản đồ đã nâng cấp!');
      }
      return 'khong_tick';
    });
    mod.addAction('tm_nhan_su', function (ctx, p) {
      var run = ctx.run, d = getData(run), fac = getMyFaction(run), npc = p.npcKey && run.npc && run.npc[p.npcKey];
      if (!fac) { toast('Chưa nắm quyền Tông Chủ / Gia Chủ!'); return 'khong_tick'; }
      var seats = run.factionSeats[fac.id] = run.factionSeats[fac.id] || {}, tier = getTierInfo(fac.adm, fac.live);
      if (p.act === 'bo_nhiem' && npc) {
        Object.keys(seats).forEach(function (k) { if (seats[k] === p.npcKey) delete seats[k]; });
        var pref = p.chuc === 'truong_lao' ? 'elder' : (p.chuc === 'dai_de_tu' ? 'core_disciple' : ''), maxG = p.chuc === 'truong_lao' ? tier.maxElders : tier.maxCore;
        if (pref) {
          var i = 0; while (seats[pref + '.' + i]) i++;
          if (i >= maxG) { toast('Đã đủ ' + maxG + ' ghế ở phẩm hiện tại!'); return 'khong_tick'; }
          seats[pref + '.' + i] = p.npcKey; npc.factionRank = pref; npc.seat = pref + '.' + i; npc._namGiuGhe = Math.floor(run.nam || 1000);
          toast((pref === 'elder' ? '👑 Phong Trưởng Lão: ' : '⚔ Phong Đại Đệ Tử: ') + npc.ten + '!');
        } else { delete npc.factionRank; delete npc.seat; toast('Đã bãi nhiệm chức vụ của ' + npc.ten + '.'); }
      } else if (p.act === 'tam_quyen') {
        d.tamQuyenId = p.npcKey || null; var tq = d.tamQuyenId && run.npc && run.npc[d.tamQuyenId];
        toast(tq ? ('🔏 Đã giao Ấn Tạm Quyền cho ' + tq.ten + '!') : 'Đã thu hồi Ấn Tạm Quyền.');
      }
      return 'khong_tick';
    });

    mod.addAction('tm_su_kien', function (ctx, p) {
      var run = ctx.run, d = getData(run), fac = getMyFaction(run);
      if (!fac) { toast('Chưa nắm quyền Tông Chủ / Gia Chủ!'); return 'khong_tick'; }
      var a = fac.adm, namNow = Math.floor(Number(run.nam || 1000)), curLt = Number(a.treasury != null ? a.treasury : (a.nganKho || 0));

            if (p.act === 'tuyen_do') {
        if (a.kind !== 'sect') { toast('Chỉ tông môn tu tiên mới tổ chức Đại Hội Tuyển Đồ!'); return 'khong_tick'; }
        if (d.lastTuyenDo && namNow - d.lastTuyenDo < 10) { toast('⏳ Đại Hội Tuyển Đồ 10 năm mở 1 lần (còn ' + (10 - (namNow - d.lastTuyenDo)) + ' năm)!'); return 'khong_tick'; }
        if (curLt < 1000) { toast('Ngân khố cần tối thiểu 1.000 LT khai mở Đại Hội!'); return 'khong_tick'; }
        syncTongMon(run, fac, -1000, 0);
        var uy = Number(a.uyDanh != null ? a.uyDanh : (a.prestige || 0)), bk = uy >= 85 ? 99999 : (uy >= 60 ? 650 : (uy >= 30 ? 350 : 160));
        var wSlots = (TT.map && ((TT.map.data && TT.map.data.slots) || TT.map.slots)) || {}, sSlot = (fac.live && fac.live.slot) || a.slot || run.viTri;
        var getXY = function (sid) { return Array.isArray(wSlots) ? (wSlots.find(function (x) { return x && x.id === sid; }) || { x: 0, y: 0 }) : (wSlots[sid] || { x: 0, y: 0 }); };
        var sPos = getXY(sSlot), uv = Object.keys(run.npc || {}).filter(function (nid) {
          var n = run.npc[nid]; if (!n || n.song === false || n.daChet || (Number(n.canhGioi) || 0) >= 2 || n.theLuc || BAD_DP.indexOf(n.danhPhan) !== -1) return false;
          var nPos = getXY(n.oHienTai || n.noiGap || sSlot); return Math.hypot((nPos.x || 0) - (sPos.x || 0), (nPos.y || 0) - (sPos.y || 0)) <= bk;
        }).sort(function () { return Math.random() - 0.5; }).slice(0, 12);
        d.daiHoi = { sectId: fac.id, step: uv.length ? 0 : 3, candidates: uv, virtualCount: Math.floor(15 + Math.random() * 20 + uy / 4), menialCount: Math.floor(10 + Math.random() * 15 + uy / 5), log: [uv.length ? ('🏮 Trống lệnh vang vọng! Thu hút ' + uv.length + ' tu sĩ dưới Trúc Cơ tụ hội dưới chân núi!') : '🍂 Năm nay ảm đạm, không có tu sĩ nào đủ tư cách dự khảo hạch nội môn!'] };
      } else if (p.act === 'vong_dh' && d.daiHoi) {
        var dh = d.daiHoi, nv = run.nhanVat; run.nam = (Number(run.nam) || 1000) + (1 / 12); if (nv && typeof nv.tuoi === 'number') nv.tuoi += (1 / 12);
        dh.step = (dh.step || 0) + 1;
        if (dh.step === 1) { dh.virtualCount = Math.max(6, Math.round(dh.virtualCount * 0.72)); dh.candidates = dh.candidates.filter(function (nid) { return run.npc[nid] && run.npc[nid].tamTinh !== 'tieu_cuc'; }).slice(0, 8); dh.log.push('⛰ Vòng 1 · Vấn Tâm Lộ: ' + dh.candidates.length + ' thiếu niên kiên định vượt ải!'); }
        else if (dh.step === 2) { dh.virtualCount = Math.max(5, Math.round(dh.virtualCount * 0.68)); dh.candidates = dh.candidates.slice(0, Math.min(6, Math.max(1, dh.candidates.length))); dh.log.push('🔮 Vòng 2 · Trắc Linh Bi: ' + dh.candidates.length + ' hạt giống xuất sắc tiến vào Diễn Võ Đài!'); }
        else {
          var facMod = TT.core && TT.core['world/faction'], sSl = (fac.live && fac.live.slot) || a.slot || run.viTri;
          dh.candidates.forEach(function (nid) { var n = run.npc[nid]; if (!n) return; if (facMod && facMod.placeInFaction) safe(function () { facMod.placeInFaction(ctx, nid, dh.sectId, 'inner_disciple'); }); n.theLuc = dh.sectId; n.danhPhan = 'de_tu'; n.haoCam = Math.max(85, n.haoCam || 0); if (sSl) { n.noiO = sSl; n.oHienTai = sSl; } });
          dh.log.push('⚔ Vòng 3 · Diễn Võ Đài: ' + dh.candidates.length + ' đệ tử chính thức bái nhập nội môn!');
        }
        return 'tick';
      } else if (p.act === 'be_mac_dh' && d.daiHoi) {
        var dhEnd = d.daiHoi, soN = dhEnd.candidates.length, soAo = dhEnd.virtualCount || 0, soTap = dhEnd.menialCount || 0;
        a.outerCount = (Number(a.outerCount) || 0) + soAo; a.menialCount = (Number(a.menialCount) || 0) + soTap;
        d.lastTuyenDo = namNow; syncTongMon(run, fac, 0, soN > 0 ? (6 + soN * 2) : 1);
        var loiKet = '🏮 Bế mạc Đại Hội Tuyển Đồ! Thu nạp ' + soN + ' nội môn, ' + soAo + ' ngoại môn & ' + soTap + ' tạp dịch.';
        d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: namNow, loai: 'tuyen_do', text: loiKet });
        d.daiHoi = null; toast(loiKet);
            } else if (p.act === 'dai_bi') {
        if (d.lastDaiBi && namNow - d.lastDaiBi < 10) { toast('⏳ Đại Bỉ 10 năm mở 1 lần (còn ' + (10 - (namNow - d.lastDaiBi)) + ' năm)!'); return 'khong_tick'; }
        var seats = (run.factionSeats && run.factionSeats[fac.id]) || {}, sSet = new Set(Object.values(seats).filter(function (v) { return typeof v === 'string'; }));
        var pool = Object.keys(run.npc || {}).filter(function (k) { var n = run.npc[k]; return n && n.song !== false && !n.daChet && (sSet.has(k) || n.theLuc === fac.id || n.danhPhan === 'do_de' || n.danhPhan === 'de_tu'); });
        if (pool.length < 2) { toast('Cần tối thiểu 2 đệ tử tại vị để khai mở Đại Bỉ!'); return 'khong_tick'; }
        var cl = function (n) { return ((Number(n.canhGioi) || 0) * 4 + (Number(n.tieuCanhGioi) || 0) + 1) * 180 + (Number(n.tuVi) || 0) * 0.05; };
        pool.sort(function (x, y) { return cl(run.npc[y]) - cl(run.npc[x]); });
        var top3 = pool.slice(0, 3), bk = d.baoKho || { items: {} }, kho = Object.keys(bk.items || {}).filter(function (k) { return (bk.items[k] || 0) > 0; }), quaLog = [];
        top3.forEach(function (nid, idx) {
          var n = run.npc[nid], qua = '';
          if (kho.length) { var wid = kho.shift(), df = TT.content && TT.content.items && TT.content.items.get(wid); bk.items[wid]--; if (bk.items[wid] <= 0) delete bk.items[wid]; if (Array.isArray(n.stash)) n.stash.push(wid); qua = 'thưởng [' + ((df && df.ten) || wid) + '] từ Bảo Khố'; }
          else { var lt = (3 - idx) * 500; n.linhThach = (n.linhThach || 0) + lt; qua = 'thưởng ' + lt + ' LT'; }
          n.tuVi = (Number(n.tuVi) || 0) + (3 - idx) * 250; quaLog.push(['Khôi Thủ', 'Á Quân', 'Quý Quân'][idx] + ' ' + n.ten + ' (' + qua + ')');
        });
        d.lastDaiBi = namNow; d.biCanhTop3 = top3.slice(); syncTongMon(run, fac, 0, 45);
        var loiDb = '⚔ Đại Bỉ hạ màn! ' + quaLog.join('; ') + ' & đoạt lệnh bài Bí Cảnh!';
        d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: namNow, loai: 'dai_bi', text: loiDb }); toast(loiDb);
      } else if (p.act === 'bi_canh') {
        var topVao = Array.isArray(d.biCanhTop3) ? d.biCanhTop3 : [];
        if (!topVao.length) { toast('🔒 Bí Cảnh chỉ mở khóa sau khi Đại Bỉ Tông Môn hạ màn!'); return 'khong_tick'; }
        delete d.biCanhTop3; if (!run.tongMon) run.tongMon = {}; run.tongMon.realm = { open: true, openUntil: namNow + 10, explorers: topVao.slice() };
        var bkBc = d.baoKho || { items: {}, congHien: {} }, allIt = (TT.content && TT.content.items) ? Array.from(TT.content.items.values()).filter(function (it) { return it && it.loai !== 'lenh_bai' && (it.pham_cap || 1) >= 2 && (it.pham_cap || 1) <= 6; }) : [];
        var tenDs = [], vatNop = [];
        topVao.forEach(function (nid) {
          var n = run.npc[nid]; if (!n) return; tenDs.push(n.ten); n.tuVi = (Number(n.tuVi) || 0) + 600 * ((Number(n.canhGioi) || 0) + 1);
          if (allIt.length) { var pk = allIt[Math.floor(Math.random() * allIt.length)]; bkBc.items[pk.id] = (bkBc.items[pk.id] || 0) + 1; bkBc.congHien[nid] = (bkBc.congHien[nid] || 0) + (pk.pham_cap || 1) * 50; vatNop.push('[' + pk.ten + ']'); }
        });
        var loiBc = '🌌 Bí Cảnh mở 10 năm! Top 3 (' + tenDs.join(', ') + ') vào tu luyện & nộp ' + (vatNop.length ? vatNop.join(', ') : 'kỳ trân') + ' vào Bảo Khố!';
        d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: namNow, loai: 'bi_canh', text: loiBc }); toast(loiBc);
      }
      return 'khong_tick';
    });
  }

  function registerGiaTocActions(mod) {

    mod.addAction('gt_hau_cung', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(run); if (!nv || !run.npc) return 'khong_tick';
      if (p.act === 'buff_hc') {
        var dem = 0; Object.keys(run.npc).forEach(function (id) { var n = run.npc[id]; if (n && n.song !== false && !n.daChet && BAD_DP.indexOf(n.danhPhan) === -1 && (n.haoCam || 0) < 100) { n.haoCam = 100; dem++; } });
        toast('♥ Đã tăng +100 Hảo cảm cho ' + dem + ' người!');
      } else if (p.act === 'lap_dl' && run.npc[p.npcKey]) {
        var npc = run.npc[p.npcKey], laChinh = p.vai === 'chinh_that';
        npc.danhPhan = 'dao_lu'; npc._vaiVeHauCung = laChinh ? 'chinh_that' : 'the_thiep'; npc.haoCam = Math.max(85, npc.haoCam || 0);
        if (laChinh) { Object.keys(run.npc).forEach(function (k) { if (k !== p.npcKey && run.npc[k] && run.npc[k]._vaiVeHauCung === 'chinh_that') run.npc[k]._vaiVeHauCung = 'the_thiep'; }); run.mainConsort = p.npcKey; }
        toast((laChinh ? '👑 Đã lập ' : '🌸 Đã nạp ') + npc.ten + ' vào hậu cung!');
      } else if (p.act === 'tam_su' && run.npc[p.npcKey]) {
        var dl = run.npc[p.npcKey]; dl.haoCam = Math.min(100, (dl.haoCam || 0) + 5); nv.tuVi = (Number(nv.tuVi) || 0) + 1;
        run.nam = (Number(run.nam) || 1000) + (1 / 12); if (typeof nv.tuoi === 'number') nv.tuoi += (1 / 12);
        toast('💬 ' + dl.ten + ': Đối ẩm luận đạo (+5 ♥, +1 Tu vi · Qua 1 tháng)');
      } else if (p.act === 'ho_phap') {
        d.guardianPartner = p.npcKey || null; var gNpc = p.npcKey && run.npc[p.npcKey];
        toast(gNpc ? ('🛡 ' + gNpc.ten + ' nhận lệnh hộ đạo (+10% đột phá)!') : 'Đã thu hồi lệnh hộ đạo.');
      }
      return 'khong_tick';
    });

    mod.addAction('gt_cau_tu', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(run); if (!nv) return 'khong_tick';
      if (p.act === 'duong_thai' && d.thaiKy) {
        var tk = d.thaiKy; run.nam = (Number(run.nam) || 1000) + (1 / 12); if (typeof nv.tuoi === 'number') nv.tuoi += (1 / 12); tk.thang = (tk.thang || 0) + 1;
        if (tk.thang === 5) { nv.linhThach = (nv.linhThach || 0) + 1500; toast('🎁 Tháng thứ 5: Đạo lữ thăm nom tặng +1.500 Linh Thạch!'); }
        else if (tk.thang >= 10) { delete d.thaiKy; safe(function () { TT.core['character/family'].birthsDue(ctx); }); toast('🎉 Thập nguyệt hoài thai viên mãn! Hậu duệ đã giáng thế!'); }
        else toast('🤰 Tĩnh dưỡng an thai: Đã qua ' + tk.thang + '/10 tháng.');
        return 'tick';
      }
      var dl = run.npc && run.npc[p.daoLuKey]; if (!dl) return 'khong_tick';
      if (Math.random() * 100 >= (Number(CFG.tyLeCauTu) || 100)) { toast('🌸 Song tu hòa hợp nhưng duyên con cái chưa tới, hãy thử lại!'); return 'khong_tick'; }
      if (!run.family) run.family = { members: [], pending: [] };
      if (nv.gioiTinh === 'nu' || dl.gioiTinh === nv.gioiTinh) {
        if (d.thaiKy) { toast('🤰 Đạo hữu đang trong thai kỳ, hãy tĩnh dưỡng trước!'); return 'khong_tick'; }
        d.thaiKy = { chaId: p.daoLuKey, tenCha: dl.ten || 'Đạo lữ', thang: 1 };
        run.family.pending.push({ partner: p.daoLuKey, due: Number(run.nam || 1000) + (9.5 / 12) });
        toast('🤰 Tin vui! Đã hoài thai (1/10 tháng)!');
      } else { run.family.pending.push({ partner: p.daoLuKey, due: Number(run.nam || 1000) + (9.5 / 12) }); toast('🤰 Tin vui! Đạo lữ ' + dl.ten + ' đã đậu thai!'); }
      return 'khong_tick';
    });
        mod.addAction('gt_gia_pha', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(run); if (!nv) return 'khong_tick';
      if (p.act === 'toggle_auto') { d.tuDongSinh = !d.tuDongSinh; toast(d.tuDongSinh ? '✔ Đã bật Tự Sinh Hậu Duệ' : '✖ Đã tắt Tự Sinh Hậu Duệ'); }
      else if (p.act === 'sum_hop') {
        var dem = 0; Object.keys(run.npc || {}).forEach(function (id) { var n = run.npc[id]; if (n && n.song !== false && !n.daChet && ['dao_lu', 'con', 'con_cai', 'chau'].indexOf(n.danhPhan) !== -1) { n.noiO = run.viTri; n.haoCam = Math.min(100, (n.haoCam || 50) + 5); dem++; } });
        toast('🏮 Đã triệu tập ' + dem + ' người thân về sum họp!');
      } else if (p.act === 'thue_ho_dao' && run.npc[p.npcKey]) {
        var npc = run.npc[p.npcKey], cg = Math.min(5, Math.max(1, (npc.canhGioi || 1) + 1)), phi = [0, 80, 260, 850, 2800, 9000][cg] || 500;
        if ((nv.linhThach || 0) < phi) { toast('Cần ' + phi + ' LT thuê Hộ Đạo Giả!'); return 'khong_tick'; }
        nv.linhThach -= phi; d.guards[p.npcKey] = { canhGioi: cg, namHetHan: Math.floor(run.nam || 1000) + 50 };
        toast('🛡 Đã phái Hộ Đạo Giả bảo vệ ' + npc.ten + ' trong 50 năm!');
      } else if (p.act === 'khai_chi') {
        var namNow = Math.floor(run.nam || 1000); if (d.lastKhaiChiYear === namNow) { toast('⏳ Năm nay đã thúc giục rồi, đợi năm sau!'); return 'khong_tick'; }
        var dlId = Object.keys(run.npc || {}).find(function (id) { return run.npc[id] && run.npc[id].danhPhan === 'dao_lu' && run.npc[id].song !== false; });
        if (!dlId) { toast('Chưa có Đạo lữ để khai chi tán diệp!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 500) { toast('Cần 500 LT chuẩn bị linh dược!'); return 'khong_tick'; }
        nv.linhThach -= 500; d.lastKhaiChiYear = namNow;
        if (Math.random() >= 0.45) { toast('🍵 Cơ duyên huyết mạch năm nay chưa tới (45%).'); return 'khong_tick'; }
        safe(function () { TT.core['character/family'].createChild(ctx, dlId); });
        toast('👶 Gia tộc vừa đón thêm huyết mạch đời mới!');
      }
      return 'khong_tick';
    });

    mod.addAction('gt_su_do', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(run), npc = run && run.npc && run.npc[p.npcKey];
      if (!nv || !npc) return 'khong_tick';
      var cg = Number(npc.canhGioi) || 0, tcg = Number(npc.tieuCanhGioi) || 0, namNow = Math.floor(run.nam || 1000);
      if (p.act === 'than_truyen') {
        var soTt = (d.disciples || []).filter(function (id) { var x = run.npc[id]; return x && x.song !== false && !x.daChet; }).length;
        if (d.disciples.indexOf(p.npcKey) === -1 && soTt >= 3) { toast('📜 Tối đa chỉ nhận 3 Đệ Tử Thân Truyền!'); return 'khong_tick'; }
        npc.danhPhan = 'do_de'; npc._thanTruyen = true; npc.haoCam = Math.max(90, npc.haoCam || 0);
        if (d.disciples.indexOf(p.npcKey) === -1) d.disciples.push(p.npcKey);
        toast('🎓 Đã sắc phong ' + npc.ten + ' làm Đệ Tử Thân Truyền!');
      } else if (p.act === 'giang_phap') {
        if (npc._lastGp === namNow) { toast('⏳ Năm nay đã giảng pháp cho ' + npc.ten + ' rồi!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 300) { toast('Cần 300 LT bày đàn giảng pháp!'); return 'khong_tick'; }
        nv.linhThach -= 300; npc._lastGp = namNow; npc.tuVi = (npc.tuVi || 0) + 350 * (cg + 1);
        toast('📖 Đã giảng pháp (-300 LT), tu vi của ' + npc.ten + ' tinh tiến!');
            } else if (p.act === 'kim_dan') {
        if (cg < 2 || (cg === 2 && tcg < 3)) { toast('🔮 Cần Trúc Cơ Đại viên mãn mới ngưng được Kim Đan!'); return 'khong_tick'; }
        if (cg >= 3) { toast('Đệ tử đã kết thành Kim Đan rồi!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 2000 || (nv.tuVi || 0) < 400) { toast('Cần 2.000 LT & 400 Tu vi sư phụ!'); return 'khong_tick'; }
        nv.linhThach -= 2000; nv.tuVi -= 400; npc.canhGioi = 3; npc.tieuCanhGioi = 0; toast('🔮 ' + npc.ten + ' đã ngưng kết Kim Đan!');
      } else if (p.act === 'hoa_than') {
        if ((Number(nv.canhGioi) || 0) < 4) { toast('Sư phụ phải đạt tối thiểu Nguyên Anh mới truyền công được!'); return 'khong_tick'; }
        if (cg < 4 || (cg === 4 && tcg < 3)) { toast('⚡ Cần Nguyên Anh Đại viên mãn mới chịu nổi truyền công!'); return 'khong_tick'; }
        if (cg >= 5) { toast('Đệ tử đã bước vào Hóa Thần rồi!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 15000 || (nv.tuVi || 0) < 800) { toast('Cần 15.000 LT & 800 Tu vi sư phụ!'); return 'khong_tick'; }
        nv.linhThach -= 15000; nv.tuVi -= 800;
        if (Math.random() >= 0.95) {
          npc.thuongThe = Math.min(100, (Number(npc.thuongThe) || 0) + 35);
          toast('💥 Truyền công gặp biến cố (5%)! ' + npc.ten + ' bị phản phệ trọng thương!');
          return 'khong_tick';
        }
        npc.canhGioi = 5; npc.tieuCanhGioi = 0; toast('⚡ Quán đảnh thành công! ' + npc.ten + ' bước vào Hóa Thần!');
      }
      return 'khong_tick';
    });
  }
  function moBangChonKeThua(run, listCon, khiChet) {
    if (document.getElementById('td-tt-modal-kt')) return;
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483645;background:rgba(15,10,6,.88);display:flex;align-items:center;justify-content:center;padding:14px;');
    ov.id = 'td-tt-modal-kt';
    var box = el('div', 'width:min(92vw,380px);background:#fdf6e7;border:2px solid #b45309;border-radius:10px;padding:14px;display:grid;gap:8px;color:#2b241d;');
    box.append(el('div', 'font-weight:700;text-align:center;color:#7a1f1a;font-size:14px;', '👑 CHỌN HẬU DUỆ KẾ THỪA'));
    listCon.forEach(function (it) {
      box.append(btn('✦ ' + it.npc.ten + ' (' + tenCanhGioi(it.npc.canhGioi, it.npc.tieuCanhGioi) + ')', function () { ov.remove(); thucHienKeThua(run, it.key, khiChet); }, true));
    });
    box.append(btn('✕ Đóng Lại', function () { ov.remove(); }, false));
    ov.append(box); document.body.appendChild(ov);
  }

  function renderGiaTocTab(body, run, redraw) {
    var nv = run.nhanVat, d = getData(run), boDau = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
    var subBar = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;');
    [['nm', 'Nhân Mạch'], ['hc', 'Hậu Cung'], ['ct', 'Cầu Tự'], ['gp', 'Gia Phả']].forEach(function (s) {
      var sb = btn(s[1], function () { CFG.gtSub = s[0]; saveCfg(); redraw(); }, CFG.gtSub === s[0]);
      sb.style.padding = '5px 2px'; sb.style.fontSize = '11px'; subBar.append(sb);
    });
    body.append(subBar);
    if (CFG.gtSub === 'nm') {
      var rF = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;');
      [['tat_ca', 'Tất cả'], ['dao_lu', 'Đạo lữ'], ['con_chau', 'Con cháu'], ['do_de', 'Đồ đệ']].forEach(function (f) {
        var bf = btn(f[1], function () { CFG.nmFilter = f[0]; saveCfg(); redraw(); }, CFG.nmFilter === f[0]); bf.style.padding = '4px 2px'; bf.style.fontSize = '10.5px'; rF.append(bf);
      });
      body.append(rF);
      var ds = layDanhSachNPC(run, CFG.nmFilter === 'tat_ca' ? 'gia_toc' : CFG.nmFilter);
      if (!ds.length) body.append(el('div', 'text-align:center;color:#6b6558;padding:10px;', 'Chưa có nhân mạch nào trong mục này.'));
      ds.forEach(function (it) {
        var n = it.npc, slot = n.oHienTai || (n.seen && n.seen.slot) || n.noiGap || n.que || run.viTri;
        var card = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;font-size:11px;');
        var info = el('div', 'flex:1;min-width:0;');
        info.append(el('div', 'font-weight:700;font-size:12px;', n.ten + ' · ♥ ' + Math.round(n.haoCam || 0)), el('div', 'color:#4a3f32;', tenCanhGioi(n.canhGioi, n.tieuCanhGioi) + ' · 📍 ' + tenDiaDanh(run, slot)));
        card.append(info, btn('⚡ Tới', function () { if (WIN) { WIN.remove(); WIN = null; } safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: slot, label: n.ten } }; }); }); }, false));
        body.append(card);
      });
    } else if (CFG.gtSub === 'hc') {
      body.append(btn('☯ Tiên Duyên Tự Do: ' + (CFG.tienDuyenTuDo ? 'BẬT' : 'TẮT'), function () { CFG.tienDuyenTuDo = !CFG.tienDuyenTuDo; saveCfg(); redraw(); }, CFG.tienDuyenTuDo), btn('♥ +100 Hảo Cảm Toàn Nhân Mạch', function () { TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'buff_hc' }); redraw(); }));
      var uv = layDanhSachNPC(run, 'ung_vien'), inp = el('input', 'width:100%;padding:6px;border:1px solid #8c6239;border-radius:5px;background:#fffaf0;box-sizing:border-box;'); inp.placeholder = '🔍 Nhập tên không dấu tìm ứng viên (' + uv.length + ')...';
      var sug = el('div', 'max-height:95px;overflow-y:auto;border:1px solid #8c6239;background:#fffaf0;display:none;');
      inp.oninput = function () { sug.innerHTML = ''; var kw = boDau(inp.value).trim(), loc = uv.filter(function (u) { return !kw || boDau(u.npc.ten).indexOf(kw) !== -1; }).slice(0, 8); sug.style.display = loc.length ? 'block' : 'none'; loc.forEach(function (u) { var r = el('div', 'padding:5px 8px;border-bottom:1px solid #e6d5bc;font-size:11px;cursor:pointer;', u.npc.ten + ' (' + tenCanhGioi(u.npc.canhGioi, u.npc.tieuCanhGioi) + ')'); r.onclick = function () { selUngVien = u.key; inp.value = u.npc.ten; sug.style.display = 'none'; }; sug.append(r); }); };
      var rB = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;'); rB.append(btn('👑 Lập Chính Thất', function () { if (!selUngVien) return toast('Chọn ứng viên trước!'); TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'lap_dl', npcKey: selUngVien, vai: 'chinh_that' }); selUngVien = ''; redraw(); }, true), btn('🌸 Nạp Làm Thiếp', function () { if (!selUngVien) return toast('Chọn ứng viên trước!'); TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'lap_dl', npcKey: selUngVien, vai: 'the_thiep' }); selUngVien = ''; redraw(); }));
      body.append(inp, sug, rB);
      layDanhSachNPC(run, 'dao_lu').forEach(function (it) { var isHp = d.guardianPartner === it.key, r = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:4px;padding:6px;background:#efe6d2;border-radius:6px;font-size:11px;'); r.append(el('span', 'font-weight:700;', (it.npc._vaiVeHauCung === 'chinh_that' ? '👑 ' : '🌸 ') + it.npc.ten + ' (' + (it.npc.haoCam || 0) + '♥)'), el('div', 'display:flex;gap:3px;', btn('💬 Tâm sự', function () { TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'tam_su', npcKey: it.key }); redraw(); }), btn(isHp ? '🛡 Đang hộ đạo' : '🛡 Hộ đạo', function () { TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'ho_phap', npcKey: isHp ? null : it.key }); redraw(); }, isHp))); body.append(r); });
        }
    boSungGiaoDienGiaToc(body, run, redraw, d, boDau);
  }

  function toggleWindow() {
    if (WIN) { WIN.remove(); WIN = null; return; }
    var isMob = window.innerWidth <= 768;
    WIN = el('div', isMob
      ? 'position:fixed;inset:0;width:100vw;height:100dvh;z-index:2147482300;background:#f3ead6;color:#2b241d;display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;padding-top:env(safe-area-inset-top);'
      : 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,720px);height:min(86vh,700px);z-index:2147482300;background:#f3ead6;color:#2b241d;border:2px solid #7a1f1a;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.45);display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
    var head = el('div', 'display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid #cbbd9f;background:#efe6d2;flex-shrink:0;');
    head.append(el('span', 'font-size:17px;', '☯'), el('span', 'flex:1;font-weight:700;font-size:13.5px;color:#7a1f1a;', 'Thiên Đạo : Tông Môn & Gia Tộc v' + MOD_VER), btn('🔄', function () { checkUpdate(true); }, false), btn('✕', function () { WIN.remove(); WIN = null; }, false));
    var tabBar = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:6px 8px;border-bottom:1px solid #cbbd9f;background:#e8dcc0;flex-shrink:0;');
    var body = el('div', 'flex:1;overflow-y:auto;padding:10px;display:grid;align-content:start;gap:8px;font-size:12px;-webkit-overflow-scrolling:touch;');
        function redraw() {
      tabBar.innerHTML = ''; body.innerHTML = '';
      var st = safe(function () { return TT.state(); }, null), run = st && st.run;
      if (!run || !run.nhanVat || run.ketThuc) { body.append(el('div', 'text-align:center;color:#6b6558;padding:14px;', 'Hãy vào kiếp tu luyện rồi mở lại.')); return; }
      [['tong_mon', '🏛 Tông Môn'], ['gia_toc', '🌳 Gia Tộc'], ['bao_kho', '📦 Bảo Khố & Địa Mạch']].forEach(function (t) {
        tabBar.append(btn(t[1], function () { CFG.mainTab = t[0]; saveCfg(); redraw(); }, CFG.mainTab === t[0]));
      });
      var xd = quetXungDot();
      if (xd.length) body.append(el('div', 'padding:7px;background:#fef2f2;border:1px solid #dc2626;border-radius:6px;color:#991b1b;font-size:11px;', '🚨 Cảnh báo xung đột:\n' + xd.join('\n')));
      var card = el('div', 'padding:10px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;display:grid;gap:6px;');
            if (CFG.mainTab === 'gia_toc') { renderGiaTocTab(body, run, redraw); return; }
            if (CFG.mainTab === 'tong_mon') { renderTongMonTab(body, run, redraw); return; }
      card.append(el('div', 'font-weight:700;color:#7a1f1a;', '📦 Bảo Khố & Địa Mạch (Sẵn sàng Giai đoạn 4)'), el('div', '', '• Quỹ kho hiện tại: ' + num(getData(run).baoKho.lt || 0) + ' LT.'));
      body.append(card);
    }
    WIN.append(head, tabBar, body); document.body.appendChild(WIN); redraw();
  }

      function moQuanChienNpc(n1, n2, tieuDe, onXong) {
    if (!n1 || !n2 || document.getElementById('td-tt-quan-chien')) return;
    var SK = { kim: ['Canh Kim Kiếm Khí', 'Vạn Kiếm Quy Tông'], moc: ['Thanh Đằng Nhiễu', 'Vạn Mộc Hồi Xuân'], thuy: ['Huyền Thủy Ba Đào', 'Thương Hải Nhất Kích'], hoa: ['Xích Viêm Phần Thiên', 'Liệt Hỏa Liêu Nguyên'], tho: ['Hậu Thổ Trấn Nhạc', 'Thái Sơn Áp Đỉnh'], bang: ['Hàn Băng Tuyệt Trận', 'Băng Phong Vạn Lý'], loi: ['Cửu Tiêu Thần Lôi', 'Tử Điện Cuồng Long'], phong: ['Thanh Phong Phá Lãng', 'Cửu Thiên Cuồng Phong'], am: ['Cửu U Đoạt Hồn', 'Hắc Ám Phệ Linh'], vo_sac: ['Vô Cực Kiếm Ý', 'Hỗn Nguyên Nhất Khí'] };
    var makeF = function (n) {
      var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0, hp = Math.round(110 + (cg * 4 + tcg) * 95), hes = (n.linhCan && Array.isArray(n.linhCan.he) && n.linhCan.he.length) ? n.linhCan.he : ['vo_sac'];
      return { ten: n.ten || 'Đệ tử', cg: tenCanhGioi(cg, tcg), he: hes[0], hp: hp, maxHp: hp, mp: 4, maxMp: 10 + cg * 2, atk: Math.round(16 + (cg * 4 + tcg) * 14) };
    };
    var f1 = makeF(n1), f2 = makeF(n2), hiep = 1, paused = false, speed = 1, done = false, timer = null;
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483640;background:rgba(18,12,8,.88);display:flex;align-items:center;justify-content:center;padding:10px;font-family:"Noto Serif",Georgia,serif;'); ov.id = 'td-tt-quan-chien';
    var box = el('div', 'width:min(95vw,450px);background:#f3ead6;border:2px solid #7a1f1a;border-radius:10px;padding:10px;display:grid;gap:7px;color:#2b241d;');
    var lblHiep = el('div', 'text-align:center;font-weight:700;color:#7a1f1a;font-size:13px;', '⚔ ' + (tieuDe || 'ĐẤU TRƯỜNG QUAN CHIẾN') + ' · Hiệp 1');
    var mkCard = function (f, tag) {
      var c = el('div', 'padding:7px 9px;background:#efe6d2;border:1px solid #cbbd9f;border-left:4px solid ' + (tag === 1 ? '#b91c1c' : '#1d4ed8') + ';border-radius:6px;display:grid;gap:2px;');
      var hpTxt = el('div', 'font-size:10.5px;', 'Khí huyết: ' + f.hp + '/' + f.maxHp), hpBar = el('div', 'height:6px;background:#d6cbb5;border-radius:4px;overflow:hidden;'), hpFill = el('div', 'height:100%;width:100%;background:#b91c1c;transition:width .25s;');
      hpBar.append(hpFill); c.append(el('div', 'font-size:10.5px;color:#6b5a45;', f.cg + (tag === 1 ? ' · Đài Đông' : ' · Đài Tây')), el('div', 'font-weight:700;font-size:12.5px;', f.ten), hpTxt, hpBar);
      return { el: c, hpTxt: hpTxt, hpFill: hpFill };
    };
    var u2 = mkCard(f2, 2), u1 = mkCard(f1, 1), logBox = el('div', 'height:125px;overflow-y:auto;padding:7px;background:#fffaf0;border:1px solid #cbbd9f;border-radius:6px;font-size:11px;display:grid;align-content:start;gap:4px;');
    var addLog = function (s, clr) { logBox.append(el('div', 'color:' + (clr || '#2b241d') + ';', s)); logBox.scrollTop = logBox.scrollHeight; };
    addLog('❖ Trống diễn võ vang dội, ' + f1.ten + ' cùng ' + f2.ten + ' thi lễ khai chiến!', '#7a1f1a');
    var ctrl = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:5px;');
    var bP = btn('⏸ Tạm dừng', function () { paused = !paused; bP.textContent = paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'; if (!paused && !done) step(); }, false);
    var bS = btn('⏩ Tốc độ x1', function () { speed = speed === 1 ? 2 : 1; bS.textContent = '⏩ Tốc độ x' + speed; }, false);
    var bC = btn('✕ Đóng Đài', function () { done = true; clearTimeout(timer); ov.remove(); if (onXong) onXong(f1.hp >= f2.hp ? n1 : n2); }, true);
    ctrl.append(bP, bS, bC); box.append(lblHiep, u2.el, logBox, u1.el, ctrl); ov.append(box); document.body.appendChild(ov);
    var atk = function (a, d, dUi) {
      if (a.hp <= 0 || d.hp <= 0) return;
      a.mp = Math.min(a.maxMp, +(a.mp + 2.5).toFixed(1)); var big = a.mp >= 4 && Math.random() < 0.65, pool = SK[a.he] || SK.vo_sac;
      if (big) a.mp = +(a.mp - 4).toFixed(1);
      var dmg = Math.max(5, Math.round(a.atk * (big ? 1.55 : 0.95) * (0.85 + Math.random() * 0.35))); d.hp = Math.max(0, d.hp - dmg);
      dUi.hpTxt.textContent = 'Khí huyết: ' + d.hp + '/' + d.maxHp; dUi.hpFill.style.width = Math.round((d.hp / d.maxHp) * 100) + '%';
      addLog('• Hiệp ' + hiep + ': ' + a.ten + ' thi triển [' + (big ? pool[1] : pool[0]) + '] gây ' + dmg + ' sát thương' + (big ? ' (Bạo kích)!' : '!'));
    };
    var step = function () {
      if (paused || done) return;
      lblHiep.textContent = '⚔ ' + (tieuDe || 'ĐẤU TRƯỜNG QUAN CHIẾN') + ' · Hiệp ' + hiep;
      atk(f1, f2, u2); atk(f2, f1, u1);
      if (f1.hp <= 0 || f2.hp <= 0 || hiep >= 18) { done = true; addLog('🏆 ' + (f1.hp >= f2.hp ? f1.ten : f2.ten) + ' giành chiến thắng thuyết phục!', '#15803d'); return; }
      hiep++; timer = setTimeout(step, 900 / speed);
    };
    timer = setTimeout(step, 900);
  }
    function renderBangXepHang(body, run, d, redraw) {
    var npcs = (run && run.npc) || {}, nam = Math.floor((run && run.nam) || 1000), mode = CFG.bxhMode || 'cong_hien';
    var rTab = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
    [['cong_hien', '🏆 Cống Hiến'], ['chien_luc', '⚔ Chiến Lực'], ['thien_phu', '🌟 Thiên Phú (<500t)']].forEach(function (m) {
      var b = btn(m[1], function () { CFG.bxhMode = m[0]; saveCfg(); redraw(); }, mode === m[0]); b.style.padding = '5px 2px'; b.style.fontSize = '10.5px'; rTab.append(b);
    });
    body.append(rTab);
    var pMap = { vo: 5, phe: 10, tap: 20, ngu_hanh: 30, tam: 45, song: 65, bien_di: 85, thien: 110, hon_don: 140 };
    var pcMap = { phe: 5, pham: 15, thuong: 25, kha: 45, tot: 65, thien_tai: 95, thien_kieu: 130 };
    var list = [];
    if (mode === 'cong_hien') {
      var ch = (d.baoKho && d.baoKho.congHien) || {};
      Object.keys(ch).forEach(function (nid) { var n = npcs[nid]; if (n && n.song !== false && !n.daChet && (ch[nid] || 0) > 0) list.push({ n: n, val: Math.floor(ch[nid]), unit: ' điểm CH' }); });
    } else {
      Object.keys(npcs).forEach(function (nid) {
        var n = npcs[nid]; if (!n || n.song === false || n.daChet || n.chet) return;
        var tuoi = typeof n.namSinh === 'number' ? (nam - n.namSinh) : Number(n.tuoi || 16);
        if (mode === 'thien_phu' && tuoi >= 500) return;
        var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0, pLc = pMap[(n.linhCan && n.linhCan.pham) || 'tap'] || 20, pPc = pcMap[n.phamChat] || 20, pTc = (n.theChat && n.theChat !== 'the_chat.pham_the') ? 75 : 10;
        var val = mode === 'chien_luc' ? Math.round((cg * 4 + tcg + 1) * 180 + pLc * 2.5 + pPc * 2 + pTc * 3 + (Number(n.tuVi) || 0) * 0.05) : Math.round(pLc * 3 + pPc * 3 + pTc * 4 + cg * 80 + tcg * 20);
        list.push({ n: n, tuoi: Math.max(0, Math.floor(tuoi)), val: val, unit: mode === 'chien_luc' ? ' chiến lực' : ' thiên phú' });
      });
    }
    list.sort(function (a, b) { return b.val - a.val; });
    if (!list.length) { body.append(el('div', 'padding:10px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11.5px;', 'Bảng vàng hiện chưa có danh tính nào được ghi nhận.')); return; }
    list.slice(0, 20).forEach(function (it, idx) {
      var med = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : ('#' + (idx + 1))));
      var row = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:' + (idx < 3 ? '#fdf3ea' : '#efe6d2') + ';border:1px solid #cbbd9f;border-left:4px solid ' + (idx === 0 ? '#b91c1c' : (idx < 3 ? '#d97706' : '#6b5a45')) + ';border-radius:5px;font-size:11.5px;');
      row.append(el('span', 'font-weight:700;color:#2b241d;', med + ' ' + it.n.ten + (it.tuoi !== undefined ? (' (' + it.tuoi + 't)') : '') + ' · ' + tenCanhGioi(it.n.canhGioi, it.n.tieuCanhGioi)), el('span', 'font-weight:700;color:#7a1f1a;', num(it.val) + it.unit));
      body.append(row);
    });
  }
  function renderTongMonTab(body, run, redraw) {

    var fac = getMyFaction(run), d = getData(run);
    if (!fac) { body.append(el('div', 'padding:12px;text-align:center;color:#6b6558;', 'Đạo hữu chưa sáng lập Tông Môn / Gia Tộc. Hãy lập thế lực tại mục Chính Sự trước!')); return; }
    var a = fac.adm, tInfo = getTierInfo(a, fac.live), nxt = getTierList(a.kind)[tInfo.lv];
    var curLt = Number(a.treasury != null ? a.treasury : (a.nganKho || 0)), curUd = Number(a.prestige != null ? a.prestige : (a.uyDanh || 0));
        var subBar = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
    [['dd', 'Điện Đường'], ['ns', 'Nhân Sự'], ['sk', 'Biên Niên'], ['bxh', 'Xếp Hạng']].forEach(function (s) {
      var sb = btn(s[1], function () { CFG.tmSub = s[0]; saveCfg(); redraw(); }, CFG.tmSub === s[0]); sb.style.padding = '5px 2px'; sb.style.fontSize = '10.5px'; subBar.append(sb);
    });
    body.append(subBar);
    if (CFG.tmSub === 'dd') {
      var box = el('div', 'padding:8px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;display:grid;gap:5px;');
      box.append(el('div', 'font-weight:700;color:#7a1f1a;font-size:13px;', '🏯 ' + (a.ten || a.name || 'Thế Lực Vô Danh') + ' · ' + tInfo.ten), el('div', '', '💰 Ngân khố: ' + num(curLt) + ' LT · 🌟 Uy danh: ' + num(curUd)));
      var inpTen = el('input', 'width:100%;padding:5px;border:1px solid #8c6239;border-radius:4px;background:#fffaf0;box-sizing:border-box;'); inpTen.placeholder = 'Nhập danh hiệu mới...';
      var rLt = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
      rLt.append(btn('+1.000 LT', function () { TT.game.modAction(MOD_ID, 'tm_quan_tri', { act: 'nap_kho', soLt: 1000 }); redraw(); }, false), btn('+10.000 LT', function () { TT.game.modAction(MOD_ID, 'tm_quan_tri', { act: 'nap_kho', soLt: 10000 }); redraw(); }, true), btn('Rút 5.000 LT', function () { TT.game.modAction(MOD_ID, 'tm_quan_tri', { act: 'rut_kho', soLt: 5000 }); redraw(); }, false));
      box.append(inpTen, btn('📜 Đổi Danh Hiệu Thế Lực', function () { TT.game.modAction(MOD_ID, 'tm_quan_tri', { act: 'doi_ten', tenMoi: inpTen.value }); redraw(); }, false), rLt, btn(nxt ? ('⬆ Thăng Phẩm (' + nxt.ten.split(' · ')[1] + ')') : '👑 Đã Đạt Ngũ Phẩm', function () { TT.game.modAction(MOD_ID, 'tm_quan_tri', { act: 'thang_pham' }); redraw(); }, Boolean(nxt), !nxt));
      if (d.tauChuongKhan) {
        var bTc = el('div', 'padding:7px;background:#fef2f2;border:1.5px solid #dc2626;border-radius:6px;display:grid;gap:4px;');
        bTc.append(el('div', 'font-weight:700;color:#b91c1c;', '🚨 TẤU CHƯƠNG KHẨN (Năm ' + d.tauChuongKhan.nam + ')'), el('div', 'font-size:11px;', d.tauChuongKhan.tieuDe),
          btn('⚔ Cường Ngạnh Bảo Vệ (-8 UD · +3.000 LT)', function () { TT.game.modAction(MOD_ID, 'tm_tau_khan', { chon: 'bao_ve' }); redraw(); }, true),
          btn('⚖ Đại Nghĩa Trục Xuất (+10 UD)', function () { TT.game.modAction(MOD_ID, 'tm_tau_khan', { chon: 'truc_xuat' }); redraw(); }, false),
          btn('💰 Chi 2.000 LT Hòa Giải (+3 UD)', function () { if (curLt < 2000) return toast('Ngân khố không đủ 2.000 LT!'); TT.game.modAction(MOD_ID, 'tm_tau_khan', { chon: 'hoa_giai' }); redraw(); }, false));
        box.append(bTc);
      }
      body.append(box);
    } else if (CFG.tmSub === 'ns') {
      var seats = (run.factionSeats && run.factionSeats[fac.id]) || {}, soEld = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && seats[k]; }).length, soCore = Object.keys(seats).filter(function (k) { return k.indexOf('core_disciple.') === 0 && seats[k]; }).length;
      var sel = el('select', 'width:100%;padding:5px;border:1px solid #6b5a45;background:#fffaf0;'); sel.append(el('option', '', '-- Chọn thành viên thế lực --'));
      layDanhSachNPC(run, 'gia_toc').forEach(function (it) { var o = el('option', '', it.npc.ten + ' (' + tenCanhGioi(it.npc.canhGioi, it.npc.tieuCanhGioi) + ')'); o.value = it.key; sel.append(o); });
      sel.value = selDoDeTm; sel.onchange = function () { selDoDeTm = sel.value; };
      var rNs = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rNs.append(btn('👑 Trưởng Lão (' + soEld + '/' + tInfo.maxElders + ')', function () { if (!selDoDeTm) return toast('Chọn thành viên!'); TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'bo_nhiem', npcKey: selDoDeTm, chuc: 'truong_lao' }); redraw(); }, true),
        btn('⚔ Đại Đệ Tử (' + soCore + '/' + tInfo.maxCore + ')', function () { if (!selDoDeTm) return toast('Chọn thành viên!'); TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'bo_nhiem', npcKey: selDoDeTm, chuc: 'dai_de_tu' }); redraw(); }, false),
        btn('🔏 Giao Ấn Tạm Quyền', function () { if (!selDoDeTm) return toast('Chọn thành viên!'); TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'tam_quyen', npcKey: selDoDeTm }); redraw(); }, false),
        btn('✖ Bãi Nhiệm Chức Vụ', function () { if (!selDoDeTm) return toast('Chọn thành viên!'); TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'bo_nhiem', npcKey: selDoDeTm, chuc: '' }); redraw(); }, false));
      body.append(el('div', 'font-size:11px;color:#5c4b37;', '🔏 Đang giữ Ấn Tạm Quyền: ' + (d.tamQuyenId && run.npc[d.tamQuyenId] ? run.npc[d.tamQuyenId].ten : 'Chưa giao')), sel, rNs);
    } else if (CFG.tmSub === 'sk') {
      var coBc = Array.isArray(d.biCanhTop3) && d.biCanhTop3.length > 0;
      body.append(btn('🏮 Đại Hội Tuyển Đồ (1.000 LT · 10 năm)', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'tuyen_do' }); redraw(); }, true, Boolean(d.daiHoi)),
        btn('⚔ Đại Bỉ Tông Môn (Top 3 · 10 năm)', function () { var stS = (run.factionSeats && run.factionSeats[fac.id]) || {}, sS = new Set(Object.values(stS).filter(function (v) { return typeof v === 'string'; })), ds = Object.keys(run.npc || {}).filter(function (k) { var n = run.npc[k]; return n && n.song !== false && !n.daChet && (sS.has(k) || n.theLuc === fac.id || n.danhPhan === 'do_de' || n.danhPhan === 'de_tu'); }); if (ds.length >= 2) { ds.sort(function () { return Math.random() - 0.5; }); moQuanChienNpc(run.npc[ds[0]], run.npc[ds[1]], 'CHUNG KẾT ĐẠI BỈ', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'dai_bi' }); redraw(); }); } else { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'dai_bi' }); redraw(); } }, false),
        btn(coBc ? '🌌 Khai Mở Bí Cảnh (Sẵn Sàng)' : '🔒 Bí Cảnh (Mở Sau Đại Bỉ)', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'bi_canh' }); redraw(); }, coBc, !coBc));
      if (d.daiHoi && d.daiHoi.sectId === fac.id) { var dh = d.daiHoi, bDh = el('div', 'padding:7px;background:#fdf3ea;border:1.5px solid #b91c1c;border-radius:6px;display:grid;gap:4px;'); (dh.log || []).forEach(function (l) { bDh.append(el('div', 'font-size:11px;', l)); }); bDh.append(dh.step < 3 ? btn(dh.step === 0 ? '⛰ Vòng 1: Vấn Tâm Lộ' : (dh.step === 1 ? '🔮 Vòng 2: Trắc Linh Bi' : '⚔ Vòng 3: Diễn Võ Đài'), function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'vong_dh' }); redraw(); }, true) : btn('🔔 Bế Mạc Đại Hội', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'be_mac_dh' }); redraw(); }, true)); if (dh.step === 2 && dh.candidates.length >= 2) bDh.append(btn('👁 Quan Chiến Vòng 3', function () { moQuanChienNpc(run.npc[dh.candidates[0]], run.npc[dh.candidates[1]], 'DIỄN VÕ ĐÀI VÒNG 3'); }, false)); body.append(bDh); }
      (d.suKien || []).slice(0, 15).forEach(function (ev) { var c = el('div', 'padding:6px 8px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:5px;font-size:11px;'); c.append(el('div', 'font-weight:700;color:#7a1f1a;', '✦ Năm ' + (ev.nam || '')), el('div', '', ev.text || ev.moTa || '')); body.append(c); });
    } else { renderBangXepHang(body, run, d, redraw); }
  }

  function boSungGiaoDienGiaToc(body, run, redraw, d, boDau) {
    if (CFG.gtSub === 'ct') {
      if (d.thaiKy) body.append(el('div', 'padding:8px;background:#fef2f2;border:1px solid #fecaca;border-radius:6px;', '🤰 Đang hoài thai (' + (d.thaiKy.thang || 1) + '/10 tháng) cùng ' + d.thaiKy.tenCha), btn('🤰 Dưỡng Thai (+1 Tháng)', function () { TT.game.modAction(MOD_ID, 'gt_cau_tu', { act: 'duong_thai' }); redraw(); }, true));
      var rR = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;'); [100, 75, 50, 25].forEach(function (pct) { rR.append(btn('Tỷ lệ ' + pct + '%', function () { CFG.tyLeCauTu = pct; saveCfg(); redraw(); }, (Number(CFG.tyLeCauTu) || 100) === pct)); });
      var dsDl = layDanhSachNPC(run, 'dao_lu'), inpCt = el('input', 'width:100%;padding:6px;border:1px solid #8c6239;border-radius:5px;background:#fffaf0;box-sizing:border-box;'); inpCt.placeholder = '🔍 Nhập tên đạo lữ tìm kiếm (' + dsDl.length + ')...';
      var sugCt = el('div', 'max-height:90px;overflow-y:auto;border:1px solid #8c6239;background:#fffaf0;display:none;');
      inpCt.oninput = function () { sugCt.innerHTML = ''; var kw = boDau(inpCt.value).trim(), loc = dsDl.filter(function (u) { return !kw || boDau(u.npc.ten).indexOf(kw) !== -1; }).slice(0, 8); sugCt.style.display = loc.length ? 'block' : 'none'; loc.forEach(function (u) { var r = el('div', 'padding:5px 8px;border-bottom:1px solid #e6d5bc;font-size:11px;cursor:pointer;', u.npc.ten); r.onclick = function () { selDaoLuCt = u.key; inpCt.value = u.npc.ten; sugCt.style.display = 'none'; }; sugCt.append(r); }); };
      body.append(rR, inpCt, sugCt, btn('✨ Song Tu Cầu Tự (' + (CFG.tyLeCauTu || 100) + '%)', function () { if (!selDaoLuCt) return toast('Chọn đạo lữ trước!'); TT.game.modAction(MOD_ID, 'gt_cau_tu', { daoLuKey: selDaoLuCt }); redraw(); }, true));
    } else if (CFG.gtSub === 'gp') {
      var dsCon = layDanhSachNPC(run, 'con_chau'), gpMod = run.giaPhaMod || { doiHienTai: 1, lichSuToTien: [] };
      body.append(btn('👑 Truyền Ngôi Kế Thừa (Đời Tiếp Theo)', function () { if (!dsCon.length) return toast('Chưa có hậu duệ nối dõi!'); moBangChonKeThua(run, dsCon, false); }, true));
      var rGp = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;'); rGp.append(btn(d.tuDongSinh ? '✔ Tự Sinh: BẬT' : '✖ Tự Sinh: TẮT', function () { TT.game.modAction(MOD_ID, 'gt_gia_pha', { act: 'toggle_auto' }); redraw(); }, d.tuDongSinh), btn('🍵 Thúc Giục Khai Chi', function () { TT.game.modAction(MOD_ID, 'gt_gia_pha', { act: 'khai_chi' }); redraw(); }, false));
      var selT = el('select', 'width:100%;padding:5px;border:1px solid #6b5a45;background:#fffaf0;'); selT.append(el('option', '', '-- Chọn người thân thuê Hộ Đạo Giả --'));
      layDanhSachNPC(run, 'gia_toc').forEach(function (it) { var o = el('option', '', it.npc.ten + (d.guards[it.key] ? ' [🛡]' : '')); o.value = it.key; selT.append(o); }); selT.onchange = function () { selThanNhan = selT.value; };
      var rHd = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;'); rHd.append(btn('🛡 Thuê Hộ Đạo', function () { if (!selThanNhan) return toast('Chọn người thân!'); TT.game.modAction(MOD_ID, 'gt_gia_pha', { act: 'thue_ho_dao', npcKey: selThanNhan }); redraw(); }, true), btn('🏮 Sum Họp', function () { TT.game.modAction(MOD_ID, 'gt_gia_pha', { act: 'sum_hop' }); redraw(); }));
      var selD = el('select', 'width:100%;padding:5px;border:1px solid #6b5a45;background:#fffaf0;'); selD.append(el('option', '', '-- Chọn đồ đệ bồi dưỡng --'));
      layDanhSachNPC(run, 'do_de').forEach(function (it) { var o = el('option', '', it.npc.ten + ' (CG ' + (it.npc.canhGioi || 0) + ')'); o.value = it.key; selD.append(o); }); selD.onchange = function () { selDeTu = selD.value; };
            var rSd = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rSd.append(
        btn('📜 Thân Truyền', function () { if (!selDeTu) return toast('Chọn đồ đệ!'); TT.game.modAction(MOD_ID, 'gt_su_do', { act: 'than_truyen', npcKey: selDeTu }); redraw(); }, true),
        btn('📖 Giảng Pháp', function () { if (!selDeTu) return toast('Chọn đồ đệ!'); TT.game.modAction(MOD_ID, 'gt_su_do', { act: 'giang_phap', npcKey: selDeTu }); redraw(); }),
        btn('🔮 Kim Đan', function () { if (!selDeTu) return toast('Chọn đồ đệ!'); TT.game.modAction(MOD_ID, 'gt_su_do', { act: 'kim_dan', npcKey: selDeTu }); redraw(); }),
        btn('⚡ Hóa Thần', function () { if (!selDeTu) return toast('Chọn đồ đệ!'); TT.game.modAction(MOD_ID, 'gt_su_do', { act: 'hoa_than', npcKey: selDeTu }); redraw(); }, true)
      );
      var treeBox = el('div', 'padding:8px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;display:grid;gap:5px;font-size:11px;');
      treeBox.append(el('div', 'font-weight:700;color:#7a1f1a;', '🌳 Phả Hệ Đa Đời (Đương Nhiệm: Đời ' + gpMod.doiHienTai + ')'));
      (gpMod.lichSuToTien || []).forEach(function (lt, i) {
        var dSo = lt.doi || (i + 1);
        treeBox.append(el('div', 'padding:4px 7px;background:#fffaf0;border:1px solid #cbbd9f;border-radius:5px;', '👑 Đời ' + dSo + ': ' + lt.ten + ' (' + (lt.canhGioi || 'Phàm Nhân') + ')'));
      });
      var nvCur = run.nhanVat || {}, huynhDe = Object.values(run.npc || {}).filter(function (x) { return x && x._huynhDe && x.song !== false; });
      var hdTxt = huynhDe.length ? (' · Huynh đệ: ' + huynhDe.map(function (x) { return x.ten; }).join(', ')) : '';
      treeBox.append(el('div', 'padding:5px 7px;background:#fdf6e7;border:1.5px solid #7a1f1a;border-radius:5px;font-weight:700;color:#7a1f1a;', '★ Đời ' + gpMod.doiHienTai + ' (Gia Chủ): ' + (nvCur.ten || 'Đạo Hữu') + ' · ' + tenCanhGioi(nvCur.canhGioi, nvCur.tieuCanhGioi) + hdTxt));
      var conList = dsCon.filter(function (it) { return it.npc.danhPhan !== 'chau'; });
      var chauList = dsCon.filter(function (it) { return it.npc.danhPhan === 'chau'; });
      if (conList.length) treeBox.append(el('div', 'padding:4px 7px;background:#fffaf0;border-left:3px solid #15803d;border-radius:4px;', '🌿 Đời ' + (gpMod.doiHienTai + 1) + ' (Con): ' + conList.map(function (c) { return c.npc.ten + ' (' + tenCanhGioi(c.npc.canhGioi, c.npc.tieuCanhGioi) + ')'; }).join(', ')));
      if (chauList.length) treeBox.append(el('div', 'padding:4px 7px;background:#fffaf0;border-left:3px solid #1d4ed8;border-radius:4px;', '🌱 Đời ' + (gpMod.doiHienTai + 2) + ' (Cháu): ' + chauList.map(function (c) { return c.npc.ten; }).join(', ')));
      body.append(rGp, selT, rHd, selD, rSd, treeBox);
    }
  }

  function mountFab() {
    if (FAB || !document.body) return;
    var b = el('button', 'position:fixed;z-index:2147482180;width:46px;height:46px;border-radius:50%;border:2px solid #f3ead6;background:#7a1f1a;color:#f3ead6;font-size:20px;display:grid;place-items:center;box-shadow:0 3px 10px rgba(0,0,0,.45);touch-action:none;user-select:none;', '☯');
    var clamp = function (x, y) { return { x: Math.min(Math.max(4, x), window.innerWidth - 50), y: Math.min(Math.max(4, y), window.innerHeight - 50) }; };
    var pos = clamp(CFG.fabPos ? CFG.fabPos.x : window.innerWidth - 58, CFG.fabPos ? CFG.fabPos.y : Math.round(window.innerHeight * 0.22)), drag = null;
    var apply = function () { b.style.left = pos.x + 'px'; b.style.top = pos.y + 'px'; }; apply();
    b.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false }; safe(function () { b.setPointerCapture(e.pointerId); }); });
    b.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 6) drag.moved = true; if (drag.moved) { pos = clamp(drag.px + dx, drag.py + dy); apply(); } });
    b.addEventListener('pointerup', function (e) { if (!drag) return; e.preventDefault(); var m = drag.moved; drag = null; if (m) { CFG.fabPos = pos; saveCfg(); } else toggleWindow(); });
    window.addEventListener('resize', function () { pos = clamp(pos.x, pos.y); apply(); });
    document.body.appendChild(b); FAB = b;
  }

  (window.tuTienMods = window.tuTienMods || []).push({
    id: MOD_ID, name: 'Thiên Đạo : Tông Môn & Gia Tộc', version: MOD_VER, author: 'Thiên Đạo', apiVersion: 1,
                boot: function (tt, mod) {
      TT = tt; MOD = mod; registerTongMonActions(mod); registerGiaTocActions(mod);
      mod.setBalance({ 'admin.FOUND_REALM': 0, 'factionLife.TIER_HEAD_FLOOR.mon_phai': 0, 'admin.MANOR_REALM': 0, 'factionLife.TIER_HEAD_FLOOR.hao_toc': 0, 'admin.AUTO_GAIN': 0, 'admin.VOTE_FRIEND_AFFINITY': -100, 'admin.NEW_HEAD_AFFINITY': 100, 'sect.NPC_VERDICT_CHANCE': 0 });
      mod.modify('breakthroughChance', function (inp) {
        var val = (inp && typeof inp === 'object') ? Number(inp.value || 0) : Number(inp || 0);
        var r = safe(function () { return TT.state().run; }, null), d = r ? getData(r) : {};
        return Math.min(1, Math.max(0, val + (d.guardianPartner ? 0.10 : 0)));
      });
      tt.on('timePass', function () {
        var r = safe(function () { return TT.state().run; }, null); if (!r || r.ketThuc || !r.nhanVat) return;
        dongBoTenTongMonBanDo(r); var namNay = Math.floor(Number(r.nam || 1000)), d = getData(r), fac = getMyFaction(r);
        if (layDanhSachNPC(r, 'con_chau').length > 0 && (namNay !== lastSnapshotNam || !lastValidRunSnapshot)) { lastValidRunSnapshot = JSON.parse(JSON.stringify(r)); lastSnapshotNam = namNay; }
        if (d._lastGtYear === namNay) return; d._lastGtYear = namNay;
        Object.keys(d.guards || {}).forEach(function (k) { if (d.guards[k] && d.guards[k].namHetHan <= namNay) delete d.guards[k]; });
        if (d.tuDongSinh && Math.random() < 0.25) {
          var dlId = Object.keys(r.npc || {}).find(function (id) { return r.npc[id] && r.npc[id].danhPhan === 'dao_lu' && r.npc[id].song !== false; });
          if (dlId && TT.core && TT.core['character/family']) safe(function () { TT.core['character/family'].createChild(TT.game.readCtx(), dlId); });
        }
        if (fac && fac.adm.kind === 'sect' && r.factionSeats && r.factionSeats[fac.id]) {
          var seats = r.factionSeats[fac.id], npcs = r.npc || {}, nextS = function (pf, mx) { var i = 0; while (seats[pf + '.' + i]) i++; return i < mx ? (pf + '.' + i) : ''; };
          Object.keys(seats).forEach(function (sk) {
            var nid = seats[sk], n = npcs[nid]; if (!n || n.song === false || n.daChet) return;
            var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0; if (!n._namGiuGhe) n._namGiuGhe = namNay;
            var isEld = sk.indexOf('elder.') === 0, isCore = sk.indexOf('core_disciple.') === 0, soEld = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && seats[k]; }).length;
            if ((isEld && (cg >= 5 || (cg === 4 && namNay - n._namGiuGhe >= 30))) || (isCore && soEld >= 9 && (cg >= 4 || (cg === 3 && namNay - n._namGiuGhe >= 25)))) {
              delete seats[sk]; delete n.seat; n.factionRank = 'xuat_son'; n.danhPhan = 'xuat_son'; toast('🏔️ ' + n.ten + ' bái biệt sơn môn xuất sơn hành tẩu!'); return;
            }
                        var tg = (sk.indexOf('inner_disciple.') === 0 && (cg > 2 || (cg === 2 && tcg >= 2))) ? 'core_disciple' : ((isCore && (cg > 3 || (cg === 3 && tcg >= 2))) ? 'elder' : '');
            var nSk = tg ? nextS(tg, tg === 'elder' ? 9 : 18) : '';
            if (nSk) { delete seats[sk]; seats[nSk] = nid; n.factionRank = tg; n.seat = nSk; n._namGiuGhe = namNay; toast('🎊 ' + n.ten + ' đột phá, thăng làm ' + (tg === 'elder' ? 'Trưởng lão' : 'Đại đệ tử') + '!'); }
            if (Math.random() < 0.22) {
              var wSl = (TT.map && ((TT.map.data && TT.map.data.slots) || TT.map.slots)) || {}, sKs = Array.isArray(wSl) ? wSl.map(function (x) { return x && x.id; }).filter(Boolean) : Object.keys(wSl);
              var des = sKs.length ? sKs[Math.floor(Math.random() * sKs.length)] : '', vung = tenDiaDanh(r, des), ttinh = n.tamTinh || 'trong_nghia', rl = Math.random(), msgSk = '';
              if (des) { n.noiGap = des; n.oHienTai = des; }
              if (rl < 0.60) {
                if (ttinh === 'hiem') { var cuop = (cg + 1) * 500; syncTongMon(r, fac, cuop, -2); msgSk = '⚖ [Chấp Pháp] ' + n.ten + ' cướp đoạt +' + num(cuop) + ' LT tại ' + vung + ', bị phạt roi (UD -2).'; }
                else if (ttinh === 'trong_loi') { var loi = (cg + 1) * 600; syncTongMon(r, fac, loi, 0); msgSk = '⚖ [Chấp Pháp] ' + n.ten + ' giao thương tại ' + vung + ', nộp lợi tức +' + num(loi) + ' LT.'; }
                else { syncTongMon(r, fac, 0, 2); n.tuVi = (Number(n.tuVi) || 0) + 120 * (cg + 1); msgSk = '⚖ [Chấp Pháp] ' + n.ten + ' hành hiệp diệt yêu tại ' + vung + ' (UD +2).'; }
              } else if (rl < 0.90) {
                var elds = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && seats[k]; }).map(function (k) { return seats[k]; }), pN = 0, pL = 0;
                elds.forEach(function (eid) { var e = npcs[eid]; if (e && e.tamTinh === 'trong_nghia') pN++; else pL++; });
                if (pN >= pL) { syncTongMon(r, fac, -500, 4); msgSk = '🗳 [Hội Đồng] Trưởng lão bỏ phiếu (' + pN + '-' + pL + ') chi 500 LT bồi thường cho ' + n.ten + ' tại ' + vung + ' (UD +4)!'; }
                else { syncTongMon(r, fac, 1500, -4); msgSk = '🗳 [Hội Đồng] Trưởng lão bỏ phiếu (' + pL + '-' + pN + ') bao che ' + n.ten + ' đoạt linh mạch nhỏ tại ' + vung + ' (+1.500 LT, UD -4)!'; }
              } else if (!d.tauChuongKhan) {
                d.tauChuongKhan = { nam: namNay, npcId: nid, npcTen: n.ten, tieuDe: n.ten + ' đoạt dị bảo Thượng Cổ tại ' + vung + ', các thế lực đang vây ép đòi giao người!' };
                msgSk = '🚨 [Tấu Chương Khẩn] ' + d.tauChuongKhan.tieuDe; toast(msgSk);
              }
              if (msgSk) { d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: namNay, loai: 'tong_mon', text: msgSk }); if (d.suKien.length > 45) d.suKien.length = 45; }
            }
          });
        }
        if (r.tongMon && r.tongMon.realm && r.tongMon.realm.open && namNay < r.tongMon.realm.openUntil) {
          (r.tongMon.realm.explorers || []).forEach(function (nid) { var n = r.npc && r.npc[nid]; if (n && n.song !== false) n.tuVi = (Number(n.tuVi) || 0) + 180 * ((Number(n.canhGioi) || 0) + 1); });
        }
      });
      mod.addAction('tm_tau_khan', function (ctx, p) {
        var r = ctx.run, d = getData(r), fac = getMyFaction(r), tc = d.tauChuongKhan; if (!fac || !tc) return 'khong_tick';
        var nam = Math.floor(Number(r.nam || 1000)), loi = '';
        if (p.chon === 'bao_ve') { syncTongMon(r, fac, 3000, -8); loi = '⚔ Chưởng môn hạ lệnh hộ tống ' + tc.npcTen + ' cùng dị bảo về núi (UD -8, Ngân khố +3.000 LT)!'; }
        else if (p.chon === 'truc_xuat') { syncTongMon(r, fac, 0, 10); if (r.npc && r.npc[tc.npcId]) { delete r.npc[tc.npcId].theLuc; r.npc[tc.npcId].danhPhan = 'tan_tu'; } loi = '⚖ Chưởng môn công chính nghiêm minh, trục xuất ' + tc.npcTen + ' giữ thanh danh (UD +10)!'; }
        else { syncTongMon(r, fac, -2000, 3); loi = '💰 Chưởng môn xuất 2.000 LT hòa giải êm đẹp phong ba cho ' + tc.npcTen + ' (UD +3)!'; }
        delete d.tauChuongKhan; d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: nam, loai: 'tong_mon', text: loi }); toast(loi);
        return 'khong_tick';
      });
      window.__TD_TT_API = { el: el, btn: btn, toast: toast, safe: safe, getData: getData, layDanhSachNPC: layDanhSachNPC };
    },
    ready: function (tt) {
      TT = tt; mountFab();
      safe(function () {
        var fac = tt.core && tt.core['world/faction'];
        if (fac && typeof fac.computeScale === 'function' && !fac._tdScalePatched) {
          fac._tdScalePatched = true; var origScale = fac.computeScale;
          fac.computeScale = function (e, n) {
            var res = origScale.apply(this, arguments), r = e && e.run, adms = (r && r.admin) || {}, fl = (r && r.factionLive) || {};
            var sid = Object.keys(adms).find(function (k) { var a = adms[k]; return a && (a.role === 'head' || a.role === 'ancestor') && (k === n || a.slot === n || (fl[k] && fl[k].slot === n)); });
            if (!res || !sid) return res;
            var seats = (r.factionSeats && r.factionSeats[sid]) || {}, curIn = Object.keys(seats).filter(function (k) { return k.indexOf('inner_disciple.') === 0 && seats[k]; }).length;
            return Object.assign({}, res, { elder: Math.max(Number(res.elder) || 0, 9), coreDisciple: Math.max(Number(res.coreDisciple) || 0, 18), inner: Math.max(Number(res.inner) || 0, curIn + 8) });
          };
        }
      });

      if (document.body && !window.__TD_TT_DEATH_OBS) {
        window.__TD_TT_DEATH_OBS = true;
        new MutationObserver(function () {
          if (!lastValidRunSnapshot || document.getElementById('td-tt-btn-dauthai')) return;
          var btnLh = Array.from(document.querySelectorAll('button')).find(function (b) { return b.textContent && b.textContent.trim() === 'Luân hồi'; });
          var dsCon = btnLh ? layDanhSachNPC(lastValidRunSnapshot, 'con_chau') : [];
          if (btnLh && btnLh.parentElement && dsCon.length) {
            var bDt = el('button', btnLh.style.cssText + ';margin-left:8px;background:#8b1e1e;color:#fff;border-color:#ffd27d;', '👑 Đầu Thai Làm Con');
            bDt.id = 'td-tt-btn-dauthai'; bDt.onclick = function () { moBangChonKeThua(lastValidRunSnapshot, dsCon, true); };
            btnLh.parentElement.appendChild(bDt);
          }
        }).observe(document.body, { childList: true, subtree: true });
      }
      setTimeout(function () { checkUpdate(false); }, 3000);
    }
  });
})();
