/* Vạn Pháp Tông Môn (vptm) v1.0.0 — core.js */
(function (G) {
  'use strict';
  if (G.__VPTM_CORE && typeof G.__VPTM_CORE.destroy === 'function') {
    try { G.__VPTM_CORE.destroy(); } catch (_) {}
  }
        var VER = '2.6.0', MOD_ID = 'vptm', TT = null, UNSUB = null;
    var TEN_CG = new Array('Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần');
    var TIEU_CG = new Array('Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đại viên mãn');
  function cgTen(cg, tcg) {
    var i = Math.max(0, Number(cg) || 0), kr = mod('kernel/realms');
    var base = (kr && Array.isArray(kr.CANH_GIOI) && kr.CANH_GIOI[i] && kr.CANH_GIOI[i].ten) || TEN_CG[Math.min(i, TEN_CG.length - 1)] || 'Phàm Nhân';
    if (i >= 1 && tcg !== undefined && tcg !== null) {
      var arrT = (kr && Array.isArray(kr.TIEU_CANH_GIOI)) ? kr.TIEU_CANH_GIOI : TIEU_CG;
      var t = arrT[Math.max(0, Math.min(arrT.length - 1, Number(tcg) || 0))];
      if (t) return base + ' ' + t;
    }
    return base;
  }
  function advanceNpcCult(wCtx, r, v, id, rnd) {
    var n = r && r.npc && r.npc[id]; if (!alive(n)) return;
    var nl = mod('character/npc_life'), rng = rnd || Math.random;
    for (var step = 0; step < 6; step++) {
      var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0, req = nguongTv(cg, tcg);
      if ((Number(n.tuVi) || 0) < req || cg >= 5) break;
      if (cg === 0) {
        if (n.phamChat === 'vo' || (n.spiritRoot && n.spiritRoot.pham === 'vo')) break;
        n.tuVi -= req; n.canhGioi = 1; n.tieuCanhGioi = 0;
        news(v, '✨ Phàm nhân [' + nm(n) + '] dẫn khí nhập thể thành công, bước vào Luyện Khí Sơ kỳ!', n.oHienTai || '', id);
      } else if (tcg < 3) {
        n.tuVi -= req; n.tieuCanhGioi = tcg + 1;
      } else {
        if (nl && typeof nl.attemptBreak === 'function') {
          var kq = call(nl, 'attemptBreak', wCtx, id, n, Number(r.nam) || 1000, { chance: function (p) { return rng() < p; } }, true, { bonus: 0.05 });
          if (kq === 'up') news(v, '⚡ Đệ tử [' + nm(n) + '] xung kích bình cảnh thành công, tấn thăng ' + cgTen(n.canhGioi, 0) + '!', n.oHienTai || '', id);
          else if (kq === 'dead') { news(v, '💀 Đệ tử [' + nm(n) + '] độ kiếp thất bại, thân tử đạo tiêu!', n.oHienTai || '', id); break; }
          else { news(v, '💥 Đệ tử [' + nm(n) + '] đột phá ' + cgTen(cg + 1, 0) + ' thất bại, tu vi hao tổn.', n.oHienTai || '', id); break; }
        } else { n.tuVi -= req; n.canhGioi = cg + 1; n.tieuCanhGioi = 0; }
      }
    }
  }
  var WORK_IDS = new Array('main_hall', 'gather_array', 'library', 'ward_array', 'site', 'teleport_array');
  var OFFICE_IDS = new Array('law', 'alchemy', 'forge', 'outer_affairs', 'teaching', 'defense');
    function addTreasury(r, v, ms, delta) {
    var d = Math.round(Number(delta) || 0);
    if (!d) return;
    v.sect.treasury = Math.max(0, (Number(v.sect.treasury) || 0) + d);
    if (ms && ms.adm) ms.adm.treasury = Math.max(0, (Number(ms.adm.treasury) || 0) + d);
  }
  function addPrestige(r, v, ms, delta) {
    var d = Number(delta) || 0;
    if (!d) return;
    if (ms && ms.adm) {
      ms.adm.prestige = Math.min(100, Math.max(0, (Number(ms.adm.prestige) || 0) + d));
      v.sect.fame = ms.adm.prestige;
    } else v.sect.fame = Math.min(100, Math.max(0, (Number(v.sect.fame) || 0) + d));
  }
  var FAB_SVG = '<svg viewBox="0 0 64 64" width="38" height="38" style="pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.7));"><defs><linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="none" stroke="url(#gGold)" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="rgba(69,10,10,.65)" stroke="url(#gGold)" stroke-width="2"/><path d="M16 26 L32 15 L48 26 L44 26 L32 18 L20 26 Z" fill="url(#gGold)"/><path d="M21 31 L43 31 L41 34 L23 34 Z" fill="url(#gGold)"/><path d="M32 12 L34 22 L33 48 L32 53 L31 48 L30 22 Z" fill="#fef9c3"/><path d="M26 24 L38 24 L36 26 L28 26 Z" fill="#f59e0b"/><text x="32" y="45" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fde68a" letter-spacing="0.5">VẠN PHÁP</text></svg>';
  function getAlerts(r, v, ms) {
    if (!r || !v || !v.sect.founded) return 0;
    var cnt = v.reqs.filter(function (x) { return x && x.chuaXem; }).length;
    if (CHAP[v.quest.ch - 1] && questOk(v)) cnt++;
    if (ms) { var cv = call(mod('admin/council'), 'councilView', TT.game.readCtx(), ms.key); if (Array.isArray(cv)) cnt += cv.length; }
    var lv = call(mod('progress/sect_law'), 'sectLawView', TT.game.readCtx());
    if (lv && lv.trial) cnt++;
    return cnt;
  }
  var WAR_LV = {
    1: { ten: 'Tranh Chấp Nhỏ', dead: 0, crip: 0, inj: 0.2, loot: 0.1, stat: 8, pool: 'low' },
    2: { ten: 'Khiêu Chiến Đoạt Sản', dead: 0.18, crip: 0.1, inj: 0.35, loot: 0.22, stat: 18, pool: 'mid' },
    3: { ten: 'Chiến Tranh Toàn Diện', dead: 0.38, crip: 0.22, inj: 0.4, loot: 0.38, stat: 35, pool: 'high' },
    4: { ten: 'Huyết Thù Diệt Tông', dead: 0.65, crip: 0.25, inj: 0.3, loot: 0.7, stat: 60, pool: 'all' }
  };
  var QUOC_5 = new Array('ung', 'thinh', 'luong', 'viem', 'minh');
  var TEN_QUOC = { ung: 'Đại Ung', thinh: 'Thịnh Quốc', luong: 'Lương Quốc', viem: 'Viêm Quốc', minh: 'Bắc Minh' };
  var BAC_EXP = new Array(0, 40, 120, 300, 600);
  var BAC_TEN = {
    alchemy: new Array('Đan đồ', 'Đan sư', 'Đại đan sư', 'Đan tông', 'Đan thánh'),
    forge: new Array('Khí đồ', 'Khí sư', 'Đại khí sư', 'Khí tông', 'Khí thánh')
  };
  var TEN_PC = { phe: 'Phế', vo: 'Vô', kem: 'Kém', pham: 'Phàm', thuong: 'Thường', kha: 'Khá', tot: 'Tốt', thien_tai: 'Thiên Tài', thien_kieu: 'Thiên Kiêu', ha: 'Hạ', trung: 'Trung', hoan_my: 'Hoàn Mỹ' };
  function pcText(pc) { var k = Array.isArray(pc) ? pc[0] : (typeof pc === 'object' && pc ? (pc.id || Object.values(pc)[0]) : pc); return TEN_PC[k] || 'Thường'; }
    function nguongTv(cg, tcg) {
    var c = Math.max(0, Number(cg) || 0), t = Math.max(0, Number(tcg) || 0), kr = mod('kernel/realms');
    if (kr && typeof kr.tuViCan === 'function') { var tv = Number(kr.tuViCan(c, t)); if (tv > 0) return Math.round(tv); }
    var b = new Array(20, 40, 130, 800, 2000, 4000)[Math.min(c, 5)] || 4000;
    return Math.round(b * (1 + 0.35 * t));
  }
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
    try {
      var c = TT && TT.game && TT.game.readCtx && TT.game.readCtx();
      var inf = c && c.world && typeof c.world.info === 'function' ? c.world.info(sid) : null;
      if (inf && inf.ten) return inf.ten;
    } catch (_) {}
    var ct = TT && TT.content && TT.content.noiChon && TT.content.noiChon.get(sid);
    return (ct && ct.ten) || sid;
  }
  var BANDS = new Array({ cg: 2, n: 'Trúc Cơ' }, { cg: 3, n: 'Kết Đan' }, { cg: 4, n: 'Nguyên Anh' });
    var CHAP = new Array(
    { t: 'Chương 1 · Khai Sơn Lập Phái', d: 'Lập tông môn tự quản.', stone: 1000, exp: 15, bt: 0.01 },
    { t: 'Chương 2 · Chiêu Binh Mãi Mã', d: 'Có ít nhất 3 đệ tử trong tông.', stone: 2000, exp: 35, bt: 0.01 },
    { t: 'Chương 3 · Ngân Khố Dồi Dào', d: 'Ngân khố đạt 5.000 LT.', stone: 4000, exp: 80, bt: 0.01 },
    { t: 'Chương 4 · Phân Chức Định Vị', d: 'Bổ nhiệm Trưởng Lão và Đại Đệ Tử.', stone: 6000, exp: 150, bt: 0.02 },
    { t: 'Chương 5 · Danh Chấn Nhất Phương', d: 'Thăng tông môn lên 3★.', stone: 10000, exp: 250, bt: 0.02 },
    { t: 'Chương 6 · Tranh Phong Đại Hội', d: 'Ghi danh Vạn Tông Đại Hội 1 lần.', stone: 20000, exp: 350, bt: 0.03 }
  );
    var HALL_DEF = {
    law: '⚖ Chấp Pháp Đường', alchemy: '⚗️ Đan Đường', forge: '🔨 Khí Đường',
    outer_affairs: '🌐 Ngoại Vụ Đường', teaching: '📖 Truyền Công Đường', defense: '🛡 Hộ Pháp Đường'
  };
    var ITEM_POOL = new Array(
    { id: 'item.hoi_xuan_dan', eq: false, val: 120 },
    { id: 'item.tu_linh_dan', eq: false, val: 300 },
    { id: 'item.thiet_kiem', eq: true, val: 400 }
  );
  function pickLootByRealm(cg, rnd) {
    var c = Math.max(0, Number(cg) || 0);
    var minP = c <= 1 ? 1 : (c === 2 ? 2 : (c === 3 ? 3 : 4));
    var maxP = c <= 1 ? 2 : (c === 2 ? 3 : (c === 3 ? 4 : 6));
    var itMap = TT && TT.content && TT.content.items;
    if (itMap && typeof itMap.values === 'function') {
      var okLoai = new Array('dan_duoc', 'linh_thao', 'khoang_thach', 'yeu_dan', 'phap_khi', 'cong_phap', 'don_phuong', 'dung_cu');
      var pool = Array.from(itMap.values()).filter(function (d) {
        var ph = Number((d && d.pham_cap) || 1);
        return d && d.id && ph >= minP && ph <= maxP && okLoai.indexOf(d.loai) !== -1;
      });
      if (pool.length) {
        var pick = pool[Math.floor(rnd() * pool.length)];
        return { id: pick.id, ten: pick.ten || tenVat(pick.id), eq: pick.loai === 'phap_khi', val: Number(pick.gia) || (minP * 150) };
      }
    }
    var fb = ITEM_POOL[Math.floor(rnd() * ITEM_POOL.length)];
    return { id: fb.id, ten: tenVat(fb.id), eq: fb.eq, val: fb.val };
  }
  function mySect(r) {
    var adms = (r && r.admin) || {};
    var k = Object.keys(adms).find(function (x) {
      var a = adms[x];
      return a && a.kind === 'sect' && (a.role === 'head' || a.role === 'ancestor' || a.isPlayer);
    });
    return k ? { key: k, adm: adms[k], live: (r.factionLive && r.factionLive[k]) || {}, seats: (r.factionSeats && r.factionSeats[k]) || {} } : null;
  }
  function mod(p) { try { return (TT && TT.core && TT.core[p]) || null; } catch (_) { return null; } }
  function call(m, fn) {
    try { if (m && typeof m[fn] === 'function') return m[fn].apply(m, Array.prototype.slice.call(arguments, 2)); } catch (_) {}
    return undefined;
  }
  function num(x, d) { var n = Number(x); return Number.isFinite(n) ? n : (d || 0); }
  function fmt(n) { return Math.floor(num(n)).toLocaleString('vi-VN'); }
    function alive(n) { return Boolean(n && typeof n === 'object' && n.song !== false && !n.daChet && !n.chet); }
  function nm(n) { return (n && (n.ten || n.name)) || 'Ẩn sĩ'; }
  function laNpcChinhGoc(id, n) {
    if (!n) return false;
    var gid = n.goc || id || '', g = gid && TT && TT.content && TT.content.npc && TT.content.npc.get(gid);
    if (g) return g.loai !== 'qua_duong' || Boolean(g.ten);
    return String(id || '').indexOf('npc.') === 0 && !n.goc;
  }
  var TAG_HIEM = new Array('di_bao', 'dao_bao', 'than_thu', 'di_thu', 'ca_hiem', 'bi_phuong_ca', 'chi_khai_bao', 'rieng_bi_canh', 'chi_luyen');
  var LOAI_HIEM = new Array('don_phuong', 'di_hoa', 'trung_thu', 'cong_phap', 'phap_khi', 'tran_ban');
  function laDoHiemHoacDoPho(it) {
    if (!it || it.loai === 'lenh_bai') return false;
    if (LOAI_HIEM.indexOf(it.loai) !== -1 || (Number(it.pham_cap || it.pham) || 1) >= 4) return true;
    var tgs = Array.isArray(it.tag) ? it.tag : (it.tag ? new Array(it.tag) : new Array());
    return tgs.some(function (t) { return TAG_HIEM.indexOf(t) !== -1; });
  }
  function quetThienTaiXuatThe(r, v, ms) {
    var npcs = (r && r.npc) || {}, out = new Array();
    Object.keys(npcs).forEach(function (nid) {
      var n = npcs[nid];
      if (!alive(n) || laNpcChinhGoc(nid, n) || v.members.indexOf(nid) !== -1) return;
      if (n.theLuc || (ms && n.theLuc === ms.key)) return;
      var pc = Array.isArray(n.phamChat) ? n.phamChat[0] : (typeof n.phamChat === 'string' ? n.phamChat : (n.phamChat && (n.phamChat.id || n.phamChat.ten)) || '');
      var lc = (n.spiritRoot && n.spiritRoot.pham) ? n.spiritRoot : (n.linhCan || {});
      var bac = (pc === 'thien_kieu' || lc.pham === 'hon_don') ? 3 : ((pc === 'thien_tai' || lc.pham === 'thien' || lc.pham === 'bien_di') ? 2 : (pc === 'tot' ? 1 : 0));
      if (bac > 0) out.push({ id: nid, ten: nm(n), cg: Number(n.canhGioi) || 0, pc: pc || 'tot', bac: bac, tamTinh: n.tamTinh || 'trong_nghia', haoCam: Number(n.haoCam) || 0 });
    });
    return out.sort(function (a, b) { return (b.bac - a.bac) || (b.cg - a.cg); }).slice(0, 12);
  }
    function V(r) {
    if (!r.modData) r.modData = {};
    var def = {
      sect: { founded: false, name: '', power: 0, def: 0, fame: 0, treasury: 0, tier: 1, slot: '' },
      staff: { truongLao: new Array(), daiDe: '', chapSu: {} },
      members: new Array(), vault: new Array(), hunts: new Array(), news: new Array(),
      quest: { ch: 1 }, buff: 0, cur: { f: 0, n: 0 }, reg: { pre: {}, done: {} },
      snap: {}, scan: new Array(), scouts: new Array(), msg: '', n: 0,
      autoBuild: true, autoLaw: true, targetId: '', targetTen: '',
      reqs: new Array(), craftNghe: {}, clans: new Array(), lawLogs: new Array()
    };
    var v = Object.assign(def, r.modData[MOD_ID] || {});
        if (Array.isArray(v.scan) && v.scan.length && v.scan[0] && v.scan[0].cost === undefined) v.scan = new Array();
    if (!Array.isArray(v.reqs)) v.reqs = new Array();
    if (!Array.isArray(v.clans)) v.clans = new Array();
    if (!Array.isArray(v.lawLogs)) v.lawLogs = new Array();
        if (!v.craftNghe) v.craftNghe = {};
        if (!Array.isArray(v.vaultLogs)) v.vaultLogs = new Array();
            if (!Array.isArray(v.warLogs)) v.warLogs = new Array();
    if (!v.fMap || typeof v.fMap !== 'object') v.fMap = {};
    if (!v.hallWorkers || typeof v.hallWorkers !== 'object') v.hallWorkers = {};
    OFFICE_IDS.forEach(function (oid) {
      if (!v.hallWorkers[oid]) v.hallWorkers[oid] = { ngoai: 0, tap: 0 };
    });
    r.modData[MOD_ID] = v; return v;
  }
  function workerStats(ms, v) {
    var totN = (ms && Number(ms.adm.outerCount)) || 0, totT = (ms && Number(ms.adm.menialCount)) || 0;
    var usedN = 0, usedT = 0;
    OFFICE_IDS.forEach(function (oid) {
      var hw = v.hallWorkers[oid] || (v.hallWorkers[oid] = { ngoai: 0, tap: 0 });
      hw.ngoai = Math.max(0, Math.min(Number(hw.ngoai) || 0, Math.max(0, totN - usedN)));
      hw.tap = Math.max(0, Math.min(Number(hw.tap) || 0, Math.max(0, totT - usedT)));
      usedN += hw.ngoai; usedT += hw.tap;
    });
    return { totN: totN, totT: totT, usedN: usedN, usedT: usedT, freeN: Math.max(0, totN - usedN), freeT: Math.max(0, totT - usedT) };
  }
  function syncFactionMap(wCtx, r, v) {
    if (!wCtx || !wCtx.world || !r || !v) return;
    var wf = mod('world/faction'), fl = r.factionLive || {}, ov = r.factionOverlay || {};
    var allK = Object.keys(fl).concat(Object.keys(ov));
    allK.forEach(function (fid) {
      if (!fid || fid.indexOf('royal:') === 0) return;
      var info = wf && wf.sectInfo ? call(wf, 'sectInfo', wCtx, fid) : null;
      var sl = (info && info.home && String(info.home).indexOf('slot.') === 0) ? info.home : ((ov[fid] && ov[fid].slot) || (fl[fid] && fl[fid].slot) || (fid.indexOf('slot.') === 0 ? fid : ''));
      var t = (ov[fid] && (ov[fid].name || ov[fid].ten)) || (fl[fid] && (fl[fid].ten || fl[fid].name)) || (info && info.place && (info.place.ten || info.place.name)) || (sl ? tenDat(r, sl) : '');
      if (t && t !== sl && t !== fid) v.fMap[fid] = { ten: t, slot: sl || '' };
      else if (sl) v.fMap[fid] = { ten: (v.fMap[fid] && v.fMap[fid].ten) || tenDat(r, sl), slot: sl };
    });
  }
  function fTen(r, v, fid) {
    if (!fid) return 'Vô định';
    var ms = mySect(r); if (ms && fid === ms.key) return v.sect.name;
    var ov = r && r.factionOverlay && r.factionOverlay[fid], fl = r && r.factionLive && r.factionLive[fid], m = v && v.fMap && v.fMap[fid];
    var t = (ov && (ov.name || ov.ten)) || (fl && (fl.ten || fl.name)) || (m && m.ten) || '';
    if (t) return t;
    return fid.indexOf('slot.') === 0 ? tenDat(r, fid) : fid;
  }
  function fSlot(r, v, fid) {
    if (!fid) return '';
    if (String(fid).indexOf('slot.') === 0) return fid;
    var ov = r && r.factionOverlay && r.factionOverlay[fid], fl = r && r.factionLive && r.factionLive[fid], m = v && v.fMap && v.fMap[fid];
    var s = (m && m.slot) || (ov && ov.slot) || (fl && fl.slot) || '';
    return String(s).indexOf('slot.') === 0 ? s : '';
  }
  function logVault(r, v, txt) {
    var yr = Math.floor(Number((r && r.nam) || 1000));
    v.vaultLogs.unshift('Năm ' + yr + ': ' + txt);
    if (v.vaultLogs.length > 30) v.vaultLogs.length = 30;
  }
  function news(v, txt, slot, nid) { v.news.unshift({ t: v.n, txt: txt, slot: slot || '', nid: nid || '' }); if (v.news.length > 60) v.news.length = 60; }
    function syncSectCore(r, v) {
    var ms = mySect(r), s = v.sect;
    if (!ms) return null;
    s.founded = true; s.slot = ms.live.slot || ms.adm.slot || s.slot || r.viTri;
    var tenGoc = ms.live.ten || ms.live.name || ms.adm.ten || ms.adm.name;
    if (!tenGoc && Array.isArray(ms.live.annals)) {
      var fAn = ms.live.annals.find(function (a) { return Array.isArray(a) && a[1] === 'founded' && a[2]; });
      if (fAn) tenGoc = String(fAn[2]) + ' Tông';
    }
    if (tenGoc) s.name = tenGoc;
    if (!s.name) s.name = (s.slot ? tenDat(r, s.slot) : 'Vạn Pháp Tông');
    ms.adm.ten = s.name; ms.adm.name = s.name; ms.live.ten = s.name; ms.live.name = s.name;
        s.treasury = Math.max(0, Number(ms.adm.treasury != null ? ms.adm.treasury : s.treasury) || 0);
    s.power = Number(ms.adm.power != null ? ms.adm.power : (ms.live.p || 0)) || 0;
    s.def = Number(ms.adm.defense) || 0;
    s.fame = Number(ms.adm.prestige) || 0;
    var npcs = r.npc || {}, seats = ms.seats || {};
    v.members = v.members.filter(function (id) { return alive(npcs[id]); });
    Object.values(seats).forEach(function (id) { if (typeof id === 'string' && id !== 'player' && alive(npcs[id]) && v.members.indexOf(id) === -1) v.members.push(id); });
    Object.keys(npcs).forEach(function (id) { var n = npcs[id]; if (alive(n) && (n.theLuc === ms.key || n.theLuc === s.slot) && v.members.indexOf(id) === -1) v.members.push(id); });
    v.staff.truongLao = Object.keys(seats).filter(function (sk) { return sk.indexOf('elder.') === 0 && alive(npcs[seats[sk]]); }).map(function (sk) { return seats[sk]; });
    if (seats['core_disciple.0'] && alive(npcs[seats['core_disciple.0']])) v.staff.daiDe = seats['core_disciple.0'];
    else if (!alive(npcs[v.staff.daiDe])) v.staff.daiDe = '';
        v.staff.chapSu = Object.assign({}, ms.adm.offices || {});
    var away = new Set(v.hunts.map(function (x) { return x.nid; }));
    v.members.forEach(function (id) {
      var n = npcs[id]; if (!alive(n) || away.has(id) || n._lapGiaToc) return;
      if (n.chuaGap) delete n.chuaGap;
      n.haoCam = Math.max(20, Number(n.haoCam) || 0);
            if (s.slot) { n.oHienTai = s.slot; n.noiGap = s.slot; n.noiO = s.slot; n.que = s.slot; }
    });
    return ms;
  }
    function pushReq(v, nam, npcTen, ngheTen, lyDo, goiYId, qty) {
    var key = npcTen + '|' + lyDo;
    var old = v.reqs.find(function (x) { return x && x.key === key; });
    if (old) { old.nam = nam; return; }
    var itMap = TT && TT.content && TT.content.items, df = (goiYId && itMap) ? itMap.get(goiYId) : null;
    v.reqs.unshift({ key: key, nam: nam, npcTen: npcTen, ngheTen: ngheTen, lyDo: lyDo, itemId: df ? df.id : '', qty: Math.max(1, Number(qty) || 1), chuaXem: true });
    if (v.reqs.length > 8) v.reqs.length = 8;
    news(v, '📢 [' + ngheTen + '] ' + npcTen + ' báo thiếu: ' + lyDo + ' (Đã giao Ngoại Vụ / đệ tử rảnh thu mua).');
  }
    function stepAwaken(wCtx, r, v) {
    var fw = mod('world/faction'), ft = mod('world/faction_town'), fKeys = Object.keys(r.factionLive || {}).filter(function (k) { return k.indexOf('royal:') !== 0; });
    if (!fKeys.length) return;
    for (var i = 0; i < 8; i++) {
      var fk = fKeys[(v.cur.f + i) % fKeys.length], fl = r.factionLive[fk] || {}, sl = fl.slot || (fk.indexOf('slot.') === 0 ? fk : '');
      if (sl) { call(fw, 'realizeFaction', wCtx, sl); call(ft, 'awakenTown', wCtx, sl); }
            var tenTl = fTen(r, v, fk), slGo = fSlot(r, v, fk) || sl, tier = fl.tier || fl.tang || '', seats = (r.factionSeats && (r.factionSeats[fk] || r.factionSeats[sl])) || {}, hd = seats['leader.0'] || fl.head || '', s = v.snap[fk];
      if (s) {
        if (tier && s.tier && tier !== s.tier) news(v, '🏯 Thế lực [' + tenTl + '] biến động tầng: ' + s.tier + ' → ' + tier + '.', slGo);
        if (hd && s.hd && hd !== s.hd && r.npc && r.npc[hd]) news(v, '👑 [' + nm(r.npc[hd]) + '] đoạt ngôi chưởng môn [' + tenTl + ']!', slGo, hd);
      }
      v.snap[fk] = { tier: tier, hd: hd };
    }
    v.cur.f = (v.cur.f + 8) % fKeys.length;
  }
        function stepSync(wCtx, r, v) {
    var npcs = r.npc || {}, ns = mod('character/npc_life'), kr = mod('kernel/realms'), ms = mySect(r);
    var seats = (ms && r.factionSeats && r.factionSeats[ms.key]) || {}, offs = (ms && ms.adm && ms.adm.offices) || {};
    var yr = Number(r.nam) || 1000;
    v.members.slice().forEach(function (id) {
      var n = npcs[id]; if (!alive(n)) return;
      var tuoi = yr - (Number(n.namSinh) || 1000);
      var tho = ((kr && kr.CANH_GIOI && kr.CANH_GIOI[n.canhGioi] && kr.CANH_GIOI[n.canhGioi].thoNguyen) || 70) + (Number(n.thoThem) || 0);
      if (n.namSinh && tuoi >= tho) {
        Object.keys(seats).forEach(function (sk) { if (seats[sk] === id) delete seats[sk]; });
        Object.keys(offs).forEach(function (ok) { if (offs[ok] === id) delete offs[ok]; });
        delete n.seat; n.song = false; n.daChet = true;
        call(ns, 'die', wCtx, id, n, 'het_tho', yr, v.sect.slot || '', { news: true });
        news(v, '🕯️ Đệ tử [' + nm(n) + '] hưởng thọ ' + Math.floor(tuoi) + ' tuổi, thọ nguyên đã tận, tọa hóa tại sơn môn.', v.sect.slot || '', id);
        return;
      }
      var resM = call(ns, 'syncNpc', wCtx, id);
      if (resM === 'het_tho' || !alive(npcs[id])) news(v, '🕯️ Đệ tử [' + nm(npcs[id]) + '] thọ nguyên đã tận, tọa hóa tại sơn môn.');
      else advanceNpcCult(wCtx, r, v, id, Math.random);
    });
    var ids = Object.keys(npcs).filter(function (k) { return alive(npcs[k]) && v.members.indexOf(k) === -1; });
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
      var ki = Math.floor(rnd() * 3), slA = npcs[a].oHienTai && String(npcs[a].oHienTai).indexOf('slot.') === 0 ? npcs[a].oHienTai : '';
      if (call(nb, 'setNpcBond', wCtx, a, b, KINDS[ki], yr) && ki >= 1) news(v, '💫 [' + nm(npcs[a]) + '] cùng [' + nm(npcs[b]) + '] ' + LBL[ki] + (slA ? (' tại ' + tenDat(r, slA)) : '') + '!', slA, a);
    }
  }
    function stepAutoWorks(wCtx, r, v, ms) {
    if (!v.autoBuild || !ms) return;
    var aw = mod('admin/works');
    if (!aw || typeof aw.startBuild !== 'function') return;
    call(aw, 'completeWorks', wCtx, ms.key, ms.adm);
    WORK_IDS.forEach(function (wid) {
      if (call(aw, 'buildBlock', wCtx, ms.key, ms.adm, wid)) return;
      var lv = (ms.adm.works && ms.adm.works[wid] && ms.adm.works[wid].level) || 0;
      if (lv >= 5) return;
      var cost = Number(call(aw, 'workCost', wCtx, ms.key, ms.adm, wid, lv + 1)) || 0;
      if (cost > 0 && (ms.adm.treasury || 0) >= cost) {
        call(aw, 'startBuild', wCtx, ms.key, ms.adm, wid);
        call(aw, 'completeWorks', wCtx, ms.key, ms.adm);
        var wTen = (aw.WORK_NAME && aw.WORK_NAME[wid]) || wid;
        news(v, '🏛 [Auto Kiến Thiết] Xuất ' + fmt(cost) + ' LT nâng cấp [' + wTen + '] lên Cấp ' + (lv + 1) + '!');
      }
    });
  }
  function stepLawHall(wCtx, r, v, ms) {
    if (!v.autoLaw || !ms) return;
    var sl = mod('progress/sect_law'), nam = Math.floor(Number(r.nam) || 1000);
    if (!sl || typeof sl.sectLawView !== 'function') return;
    var lv = call(sl, 'sectLawView', wCtx);
    if (lv && lv.trial && typeof sl.applyVerdict === 'function') {
      var lawId = (ms.adm.offices && ms.adm.offices.law) || '', lawNpc = lawId && r.npc && r.npc[lawId];
      var muc = (lawNpc && lawNpc.tamTinh === 'hiem') ? 1 : Math.min(6, Math.max(1, Number(lv.trial.muc) || 2));
      call(sl, 'applyVerdict', wCtx, muc);
      var sTen = (sl.SENTENCE_NAME && sl.SENTENCE_NAME[muc - 1]) || ('Mức ' + muc);
      var msgL = '⚖ [Chấp Pháp Đường] ' + (lawNpc ? ('Đường chủ ' + nm(lawNpc)) : 'Hội đồng') + ' tuyên án [' + sTen + '] với đệ tử vi phạm!';
      v.lawLogs.unshift({ nam: nam, txt: msgL }); if (v.lawLogs.length > 25) v.lawLogs.length = 25; news(v, msgL);
    }
  }
    function stepWarAndSect(wCtx, r, v, rnd) {
    var namNow = Math.floor(Number(r.nam) || 1000), ms = syncSectCore(r, v);
    var fKeys = Object.keys(r.factionLive || {}).filter(function (k) { return k.indexOf('royal:') !== 0; });
        if (ms && Array.isArray(v.revengeQueue) && v.revengeQueue.length) {
      var rvIdx = v.revengeQueue.findIndex(function (x) { return x && namNow - (x.nam || 0) >= 2 && r.factionLive && r.factionLive[x.foe]; });
      if (rvIdx !== -1 && rnd() < 0.55) {
        var rv = v.revengeQueue.splice(rvIdx, 1)[0], whR = mod('world/holdings');
        if (whR && call(whR, 'holdingOwner', wCtx, rv.slot) === ms.key) {
          var kqRv = runSectWarBo5(wCtx, r, v, rv.foe, ms.key, 2, rnd, { targetSlot: rv.slot, label: 'Báo Thù Đoạt Lại Địa Bàn' });
          news(v, '🔥 [Báo Thù] [' + fTen(r, v, rv.foe) + '] kéo quân phản công đòi lại [' + tenDat(r, rv.slot) + ']! ' + kqRv, rv.slot);
        }
      }
    }
    if (rnd() < 0.35 && fKeys.length >= 2) {
      var fa = fKeys[Math.floor(rnd() * fKeys.length)], fb = fKeys[Math.floor(rnd() * fKeys.length)];
      if (fa !== fb && (!ms || (fa !== ms.key && fb !== ms.key))) {
        var lvNpc = rnd() < 0.15 ? 4 : (rnd() < 0.35 ? 3 : (rnd() < 0.65 ? 2 : 1));
        runSectWarBo5(wCtx, r, v, fa, fb, lvNpc, rnd);
      }
    }
    stepWorldAndProtector(wCtx, r, v, ms, namNow, rnd);
    var s = v.sect; if (!s.founded) return;
    stepAutoWorks(wCtx, r, v, ms);
    stepAutoRankAndRoam(wCtx, r, v, ms, namNow, rnd);
    stepLawHall(wCtx, r, v, ms);
        stepCraftHalls(r, v, ms, namNow);
    stepNpcEquipAndLibrary(r, v, ms, namNow);
    stepDiscipleClans(wCtx, r, v, ms, namNow, rnd);
        var wsY = workerStats(ms, v), thuCong = wsY.usedN * 8 + wsY.usedT * 4;
    var thu = s.tier * 25 + v.members.length * 5 + thuCong;
    s.power = Math.max(s.power, 50 * s.tier + 10 * v.members.length + Math.floor(s.fame / 10));
    s.def = Math.max(s.def, 30 * s.tier + 5 * v.members.length);
    addTreasury(r, v, ms, thu);
    if (namNow % 3 === 0 && ms) {
      var hwOut = v.hallWorkers.outer_affairs || {}, hwDef = v.hallWorkers.defense || {};
      if ((hwOut.ngoai || 0) + (hwOut.tap || 0) >= 2) addPrestige(r, v, ms, 1);
      if ((hwDef.ngoai || 0) + (hwDef.tap || 0) >= 2) ms.adm.defense = (Number(ms.adm.defense) || 0) + 1;
    }
    var itMapQ = TT && TT.content && TT.content.items;
    if (itMapQ && v.reqs.length) {
      v.reqs = v.reqs.filter(function (rq) {
        if (!rq || !rq.itemId) return Boolean(rq);
        var curV = v.vault.find(function (x) { return x.id === rq.itemId; });
        return !curV || curV.qty < (rq.qty || 1);
      });
      var req0 = v.reqs.find(function (rq) { return rq && rq.itemId && itMapQ.get(rq.itemId); });
      var hwOut = v.hallWorkers.outer_affairs || {}, coNgoaiVu = Boolean((ms && ms.adm.offices && ms.adm.offices.outer_affairs) || (hwOut.ngoai || 0) + (hwOut.tap || 0) > 0);
      if (req0 && coNgoaiVu) {
        var dfQ = itMapQ.get(req0.itemId), giaQ = Math.max(30, Math.round((Number(dfQ.gia) || 40) * 1.15)) * (req0.qty || 1);
        if (s.treasury >= giaQ) {
          addTreasury(r, v, ms, -giaQ);
          vaultAdd(v, dfQ.id, req0.qty || 1, dfQ.loai === 'phap_khi', dfQ.gia || 40);
          v.reqs = v.reqs.filter(function (x) { return x !== req0; });
          logVault(r, v, '🌐 [Ngoại Vụ Đường] Đã thu mua ' + (req0.qty || 1) + 'x [' + dfQ.ten + '] (-' + fmt(giaQ) + ' LT) theo yêu cầu.');
        }
      }
    }
    if (v.members.length && v.hunts.length < Math.min(4, v.members.length) && (v.reqs.length || rnd() < 0.45)) {
      var busy = new Set(v.hunts.map(function (x) { return x.nid; }));
      var idle = v.members.find(function (id) { return alive(r.npc && r.npc[id]) && !busy.has(id) && !r.npc[id]._lapGiaToc; });
      if (idle) {
        var reqH = v.reqs.find(function (rq) { return rq && rq.itemId && !v.hunts.some(function (h) { return h.reqItemId === rq.itemId; }); });
        var kAuto = reqH ? 'mua' : ((v.targetId && rnd() < 0.5) ? 'dau' : 'luyen');
        v.hunts.push({ kind: kAuto, left: reqH ? 1 : 2, nid: idle, reqItemId: reqH ? reqH.itemId : '', reqQty: reqH ? (reqH.qty || 1) : 1, auto: true });
        logVault(r, v, '🌀 [Tự động] ' + nm(r.npc[idle]) + ' xuất sơn ' + (reqH ? ('đi chợ mua [' + tenVat(reqH.itemId) + ']') : (kAuto === 'dau' ? 'tìm bảo đấu giá' : 'lịch luyện')) + '.');
      }
    }
        var wSlots = (wCtx.world && Array.isArray(wCtx.world.slots)) ? wCtx.world.slots : new Array();
    for (var i = v.hunts.length - 1; i >= 0; i--) {
      if (--v.hunts[i].left > 0) continue;
      var h = v.hunts.splice(i, 1)[0], dNpc = h.nid && r.npc && r.npc[h.nid], dTen = dNpc ? nm(dNpc) : 'Đệ tử';
      var dCg = dNpc ? (Number(dNpc.canhGioi) || 0) : 1, slObj = wSlots.length ? wSlots[Math.floor(rnd() * wSlots.length)] : null;
      var diaDanh = tenDat(r, (slObj && slObj.id) || s.slot), loiV = '';
      if (dNpc) { dNpc.tuVi = (Number(dNpc.tuVi) || 0) + Math.max(3, Math.round(nguongTv(dCg, dNpc.tieuCanhGioi) * 0.18)); advanceNpcCult(wCtx, r, v, h.nid, rnd); }
            var itMap = TT && TT.content && TT.content.items, tbDf = v.targetId && itMap && itMap.get(v.targetId), reqDf = h.reqItemId && itMap && itMap.get(h.reqItemId);
      if (reqDf && h.kind === 'mua') {
        var soM = Math.max(1, Number(h.reqQty) || 1), giaM = Math.max(30, Math.round((Number(reqDf.gia) || 40) * 1.2)) * soM;
        if (s.treasury >= giaM) {
          addTreasury(r, v, ms, -giaM); vaultAdd(v, reqDf.id, soM, reqDf.loai === 'phap_khi', reqDf.gia || 40);
          v.reqs = v.reqs.filter(function (x) { return x && x.itemId !== reqDf.id; });
          loiV = '🛒 [' + dTen + '] tới phường thị ' + diaDanh + ' mua ' + soM + 'x [' + reqDf.ten + '] (-' + fmt(giaM) + ' LT) giao cho đường khẩu!';
        } else loiV = '🍃 [' + dTen + '] tìm thấy [' + reqDf.ten + '] tại ' + diaDanh + ' nhưng ngân khố thiếu ' + fmt(giaM) + ' LT.';
      } else if (tbDf && h.kind === 'dau' && s.treasury >= (tbDf.gia || 150)) {
        var gia = Math.max(100, Math.round((tbDf.gia || 150) * 1.2)); addTreasury(r, v, ms, -gia);
        vaultAdd(v, tbDf.id, 1, tbDf.loai === 'phap_khi', tbDf.gia || 150);
        loiV = '🔨 [' + dTen + '] dự đấu giá tại ' + diaDanh + ', đoạt mục tiêu Tầm Bảo [' + tbDf.ten + '] (-' + fmt(gia) + ' LT)!';
      } else if (rnd() < 0.2) {
        var lyDoTr = new Array('gặp yêu thú hung hãn phải bỏ chạy', 'bí cảnh tại ' + diaDanh + ' đã bị kẻ khác vét sạch', 'gặp tán tu phục kích nên tay trắng trở về')[Math.floor(rnd() * 3)];
        if (dNpc && rnd() < 0.4) dNpc._trongThuong = namNow + 1;
        loiV = '🍃 [' + dTen + '] lịch luyện tại ' + diaDanh + ' ' + lyDoTr + ', tay trắng về tông.';
      } else {
        var gain = (dCg + 1) * (250 + Math.floor(rnd() * 250)); addTreasury(r, v, ms, gain);
        var actTxt = h.kind === 'dau' ? ('giao dịch tại phường thị ' + diaDanh) : (new Array('trảm yêu tại ' + diaDanh, 'thám hiểm cổ động phủ gần ' + diaDanh, 'luận đạo đoạt cơ duyên tại ' + diaDanh)[Math.floor(rnd() * 3)]);
        if (rnd() < 0.72) {
          var loot = pickLootByRealm(dCg, rnd); vaultAdd(v, loot.id, 1, loot.eq, loot.val);
          loiV = '🎁 [' + dTen + '] ' + actTxt + ', mang về +' + fmt(gain) + ' LT & [' + loot.ten + ']!';
        } else loiV = '💰 [' + dTen + '] ' + actTxt + ', thu hoạch +' + fmt(gain) + ' LT nộp vào kho!';
      }
      news(v, loiV, (slObj && slObj.id) || '', h.nid || ''); logVault(r, v, loiV);
    }
    if (v.biCanh && v.biCanh.open && namNow < v.biCanh.until) {
      var itBc = TT && TT.content && TT.content.items ? Array.from(TT.content.items.values()).filter(function (x) { return x && x.loai !== 'lenh_bai' && (x.pham_cap || 1) >= 2 && (x.pham_cap || 1) <= 6; }) : new Array();
      (v.biCanh.ids || new Array()).forEach(function (nid) {
        var nBc = r.npc && r.npc[nid]; if (!alive(nBc)) return;
        nBc.tuVi = (Number(nBc.tuVi) || 0) + 180 * ((Number(nBc.canhGioi) || 0) + 1);
        advanceNpcCult(wCtx, r, v, nid, rnd);
        if (itBc.length && rnd() < 0.45) {
          var pkBc = itBc[Math.floor(rnd() * itBc.length)];
          vaultAdd(v, pkBc.id, 1, pkBc.loai === 'phap_khi', pkBc.gia || 200);
          logVault(r, v, '🌌 [Bí Cảnh] ' + nm(nBc) + ' thu hoạch [' + (pkBc.ten || tenVat(pkBc.id)) + '] nộp Bảo Khố.');
        }
      });
    } else if (v.biCanh && v.biCanh.open) v.biCanh.open = false;
    if (ms && v.members.length && rnd() < 0.28) {
      var candSk = v.members.find(function (id) { return alive(r.npc && r.npc[id]) && !laNpcChinhGoc(id, r.npc[id]); });
      var dSk = candSk && r.npc[candSk];
      if (dSk && rnd() < 0.72) {
        var pN = 0, pL = 0;
        v.staff.truongLao.forEach(function (eid) { var e = r.npc && r.npc[eid]; if (e && e.tamTinh === 'trong_nghia') pN++; else pL++; });
        if (pN >= pL && s.treasury >= 500) {
          addTreasury(r, v, ms, -500); addPrestige(r, v, ms, 4);
          news(v, '🗳 [Hội Đồng] Trưởng lão bỏ phiếu (' + pN + '-' + pL + ') chi 500 LT bồi thường giúp [' + nm(dSk) + '] hóa giải tranh chấp (+4 Uy danh)!');
        } else {
          addTreasury(r, v, ms, 1200); addPrestige(r, v, ms, -3);
          news(v, '🗳 [Hội Đồng] Trưởng lão bỏ phiếu (' + pL + '-' + pN + ') bao che [' + nm(dSk) + '] đoạt linh mạch nhỏ (+1.200 LT, -3 Uy danh)!');
        }
      } else if (dSk && !v.tauKhan) {
        v.tauKhan = { nam: namNow, npcId: candSk, npcTen: nm(dSk), tieuDe: nm(dSk) + ' đoạt dị bảo Thượng Cổ khi lịch luyện, các thế lực đang vây ép đòi giao người!' };
        news(v, '🚨 [Tấu Chương Khẩn] ' + v.tauKhan.tieuDe, s.slot, candSk);
      }
    }
    var gt = mod('progress/grand_tournament'); BANDS.forEach(function (b) { if (gt && typeof call(gt, 'openTerm', wCtx, b.cg) === 'number' && v.reg.pre[b.cg] && v.reg.pre[b.cg].length) registerBand(wCtx, r, v, b.cg, v.reg.pre[b.cg], true); });
  }
      function stepNpcEquipAndLibrary(r, v, ms, nam) {
    var itMap = TT && TT.content && TT.content.items;
    if (!itMap || !v.vault.length || !v.members.length) return;
    var libLv = (ms && ms.adm.works && ms.adm.works.library && ms.adm.works.library.level) || 0;
    var maxPham = Math.min(6, Math.max(2, 2 + libLv));
        var chamDiem = function (df, heNpc, cgNpc) {
      var pm = Number(df.pham_cap || df.pham) || 1, pmChuan = Math.min(6, Math.max(1, cgNpc + 1));
      var heIt = Array.isArray(df.he) ? df.he : String(df.he || 'vo_sac').split('|');
      var khop = heIt.some(function (h) { return heNpc.indexOf(h) !== -1; });
      var hopCg = pm === pmChuan ? 40 : (pm === pmChuan + 1 ? 25 : 0);
      return pm * 16 + hopCg + (khop ? 45 : 0) + (heIt.indexOf('vo_sac') !== -1 ? 15 : 0);
    };
    v.members.forEach(function (nid) {
      var n = r.npc && r.npc[nid]; if (!alive(n) || Math.random() > 0.65) return;
      var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0;
      var sr = (n.spiritRoot && n.spiritRoot.he) ? n.spiritRoot : (n.linhCan || {});
      var heNpc = Array.isArray(sr.he) ? sr.he : new Array();
      var cpCur = Array.isArray(n.congPhap) ? n.congPhap.slice() : new Array();
      var bagKeys = Object.keys(n.bag || {}).filter(function (k) { return (n.bag[k] || 0) > 0; });
      var pkCur = bagKeys.filter(function (k) { var x = itMap.get(k); return x && x.loai === 'phap_khi'; });
      var daCo = new Set(cpCur.concat(bagKeys, Array.isArray(n.stash) ? n.stash.map(function (x) { return x && x.id; }) : new Array()));
      var minCp = cpCur.map(function (k) { var x = itMap.get(k); return x ? { id: k, sc: chamDiem(x, heNpc, cg) } : null; }).filter(Boolean).sort(function (a, b) { return a.sc - b.sc; })[0];
      var minPk = pkCur.map(function (k) { var x = itMap.get(k); return x ? { id: k, sc: chamDiem(x, heNpc, cg) } : null; }).filter(Boolean).sort(function (a, b) { return a.sc - b.sc; })[0];
      var pick = '', best = 0, repId = '';
      v.vault.forEach(function (slot) {
        if (!slot || slot.qty <= 0) return;
        var df = itMap.get(slot.id); if (!df) return;
        var pm = Number(df.pham_cap || df.pham) || 1;
        if (pm > cg + 2 || (df.loai === 'cong_phap' && pm > maxPham)) return;
        if (new Array('cong_phap', 'phap_khi', 'dan_duoc').indexOf(df.loai) === -1) return;
        if ((df.loai === 'cong_phap' || df.loai === 'phap_khi') && daCo.has(slot.id)) return;
        var sc = chamDiem(df, heNpc), rep = '';
        if (df.loai === 'cong_phap') { if (cpCur.length >= 4 && (!minCp || sc <= minCp.sc + 10)) return; if (cpCur.length >= 4 && minCp) rep = minCp.id; sc += 30; }
        else if (df.loai === 'phap_khi') { if (pkCur.length >= 2 && (!minPk || sc <= minPk.sc + 10)) return; if (pkCur.length >= 2 && minPk) rep = minPk.id; sc += 25; }
        else { var dp = df.dot_pha || {}; if (tcg >= 2 && (dp.ti_le || dp.pham)) sc += 95; else if ((Number(n.thuongThe) || 0) > 0) sc += 110; else sc += 55; }
        if (sc > best) { best = sc; pick = slot.id; repId = rep; }
      });
      if (!pick) return;
      var slObj = v.vault.find(function (x) { return x.id === pick && x.qty > 0; }); if (!slObj) return;
      slObj.qty--; v.vault = v.vault.filter(function (x) { return x.qty > 0; });
      if (repId) { if (Array.isArray(n.congPhap)) n.congPhap = n.congPhap.filter(function (x) { return x !== repId; }); if (n.bag && n.bag[repId]) { n.bag[repId]--; if (n.bag[repId] <= 0) delete n.bag[repId]; } vaultAdd(v, repId, 1, itMap.get(repId) && itMap.get(repId).loai === 'phap_khi', 50); }
      var dfP = itMap.get(pick), pmP = Number(dfP.pham_cap || dfP.pham) || 1;
      if (dfP.loai === 'dan_duoc') { n.thuongThe = 0; n.tuVi = (Number(n.tuVi) || 0) + pmP * 90 * (cg + 1); logVault(r, v, '💊 ' + nm(n) + ' lĩnh đan [' + dfP.ten + '] từ Bảo Khố bồi bổ tu vi.'); }
      else { if (!n.bag) n.bag = {}; n.bag[pick] = (n.bag[pick] || 0) + 1; if (!Array.isArray(n.stash)) n.stash = new Array(); n.stash.push({ id: pick }); if (dfP.loai === 'cong_phap') { if (!Array.isArray(n.congPhap)) n.congPhap = new Array(); if (n.congPhap.indexOf(pick) === -1) n.congPhap.push(pick); } n.tuVi = (Number(n.tuVi) || 0) + pmP * 140; logVault(r, v, '📖 [' + (libLv ? ('Tàng Kinh Các C' + libLv) : 'Bảo Khố') + '] ' + nm(n) + ' đổi trang bị [' + dfP.ten + ']' + (repId ? (' (hoàn trả [' + tenVat(repId) + '])') : '') + '.'); }
    });
  }
    function stepCraftHalls(r, v, ms, nam) {
    var itMap = TT && TT.content && TT.content.items, dpMap = TT && TT.content.donPhuong;
    if (!itMap || !dpMap) return;
    var allIt = Array.from(itMap.values()), allDp = Array.from(dpMap.values());
    new Array(new Array('alchemy', 'luyen_dan', 'Đan Đường', /dan_lo|đan lô/i), new Array('forge', 'luyen_bao', 'Khí Đường', /khi_lo|khi_dinh|khí đỉnh/i)).forEach(function (cfg) {
      var nid = (ms && ms.adm.offices && ms.adm.offices[cfg[0]]) || v.staff.chapSu[cfg[0]], n = nid && r.npc && r.npc[nid];
      if (!alive(n)) return;
      var lo = v.vault.map(function (x) { return x.qty > 0 && itMap.get(x.id); }).filter(function (d) { return d && d.loai === 'dung_cu' && cfg[3].test((d.id || '') + ' ' + (d.ten || '')); }).sort(function (a, b) { return (b.pham_cap || 1) - (a.pham_cap || 1); })[0];
      if (!lo) {
        var dcGoiY = allIt.find(function (d) { return d && d.loai === 'dung_cu' && cfg[3].test((d.id || '') + ' ' + (d.ten || '')); });
        pushReq(v, nam, nm(n), cfg[2], 'Công cụ ' + cfg[2], dcGoiY ? dcGoiY.id : ''); return;
      }
      var capL = lo.pham_cap || 1, cands = allDp.filter(function (dp) { var ra = dp && itMap.get(dp.ra); return dp && dp.nghe === cfg[1] && ra && (ra.pham_cap || 1) <= capL + 1; });
      if (!cands.length) return;
      var duDp = cands.find(function (dp) { return (dp.chu || new Array()).every(function (c) { var it = v.vault.find(function (x) { return x.id === (c.id || c.item); }); return it && it.qty >= c.so; }); });
            if (!duDp) {
        var thieuC = (cands[0].chu || new Array()).find(function (c) { var it = v.vault.find(function (x) { return x.id === (c.id || c.item); }); return !it || it.qty < c.so; });
        var tid = thieuC ? (thieuC.id || thieuC.item) : '', dfT = tid && itMap.get(tid), soThieu = Math.max(1, Number(thieuC && thieuC.so) || 1);
        if (dfT) pushReq(v, nam, nm(n), cfg[2], dfT.ten + ' ×' + soThieu, tid, soThieu);
        return;
      }
            (duDp.chu || new Array()).forEach(function (c) { var it = v.vault.find(function (x) { return x.id === (c.id || c.item); }); if (it) it.qty -= c.so; });
      v.vault = v.vault.filter(function (x) { return x.qty > 0; });
            var hwC = v.hallWorkers[cfg[0]] || { ngoai: 0, tap: 0 }, bonusC = (hwC.ngoai || 0) * 2 + (hwC.tap || 0);
      var raDf = itMap.get(duDp.ra), pham = Number(raDf.pham_cap) || 1, expGain = Math.max(4, pham * 6) + bonusC;
      if (!v.craftNghe[nid]) v.craftNghe[nid] = {};
      var ng = v.craftNghe[nid][cfg[0]] || (v.craftNghe[nid][cfg[0]] = { bac: Math.min(2, Math.max(1, Number(n.canhGioi) || 0)), exp: 0 });
      ng.exp += expGain;
      var nxtE = BAC_EXP[ng.bac + 1], upTxt = '';
      if (nxtE && ng.exp >= nxtE && ng.bac < 4) { ng.exp -= nxtE; ng.bac++; upTxt = ' · 🎖 Thăng bậc [' + BAC_TEN[cfg[0]][ng.bac] + ']!'; }
      vaultAdd(v, duDp.ra, 1, raDf.loai === 'phap_khi', raDf.gia || 150);
      var msgC = '⚗️ [' + cfg[2] + '] ' + nm(n) + ' luyện thành 1x [' + raDf.ten + '] (+' + expGain + ' EXP)' + upTxt;
      news(v, msgC); logVault(r, v, msgC);
    });
  }
    function stepAutoRankAndRoam(wCtx, r, v, ms, nam, rnd) {
    if (!ms) return;
    var seats = r.factionSeats[ms.key] || (r.factionSeats[ms.key] = {}), npcs = r.npc || {};
    var nextSeat = function (pf, max) { var i = 0; while (seats[pf + '.' + i]) i++; return i < max ? (pf + '.' + i) : ''; };
    var roamers = new Array();
    v.members.forEach(function (id) {
      var n = npcs[id]; if (!alive(n) || n._lapGiaToc) return;
      if (!n._namGiaNhap) n._namGiaNhap = nam;
      var thamNien = nam - n._namGiaNhap, cg = Number(n.canhGioi) || 0, sk = n.seat || '';
      if (!sk || sk.indexOf('inner_disciple.') === 0) {
        if (cg >= 2 && thamNien >= 5) {
          var sCore = nextSeat('core_disciple', 18);
          if (sCore) { if (sk) delete seats[sk]; seats[sCore] = id; n.seat = sCore; n.factionRank = 'core_disciple'; news(v, '🎊 [' + nm(n) + '] tu luyện ' + thamNien + ' năm đạt Trúc Cơ, tấn thăng Đại Đệ Tử!'); return; }
          else roamers.push(id);
        }
      } else if (sk.indexOf('core_disciple.') === 0 && cg >= 3 && thamNien >= 12) {
        var sEld = nextSeat('elder', 9);
        if (sEld) { delete seats[sk]; seats[sEld] = id; n.seat = sEld; n.factionRank = 'elder'; news(v, '👑 Đại đệ tử [' + nm(n) + '] nhập môn ' + thamNien + ' năm kết thành Kim Đan, tấn thăng Trưởng Lão!'); return; }
        else roamers.push(id);
      } else if (sk.indexOf('elder.') === 0 && cg >= 4 && thamNien >= 25) {
        delete seats[sk]; delete n.seat; n.factionRank = 'xuat_son'; roamers.push(id);
      }
    });
    var slots = (wCtx.world && Array.isArray(wCtx.world.slots)) ? wCtx.world.slots : new Array();
    roamers.forEach(function (id) {
      var n = npcs[id]; if (!alive(n) || rnd() >= 0.45) return;
      var sl = slots.length ? slots[Math.floor(rnd() * slots.length)] : null;
      if (sl && sl.id) { n.oHienTai = sl.id; n.noiGap = sl.id; }
      var gain = (Number(n.canhGioi) || 1) * 280; v.sect.treasury += gain; ms.adm.treasury = (ms.adm.treasury || 0) + gain; v.sect.fame += 2;
      news(v, '🏔️ [' + v.sect.name + '] Đệ tử xuất sơn [' + nm(n) + '] hành tẩu tại ' + tenDat(r, sl && sl.id) + ', chấn nhiếp quần hùng & gửi +' + fmt(gain) + ' LT về tông!', sl && sl.id, id);
      if ((Number(n.canhGioi) || 0) >= 3 && rnd() < 0.35) {
        var nFid = call(mod('world/faction_disciple'), 'discipleFounds', wCtx, id);
        if (nFid) {
          n._lapGiaToc = nFid; call(mod('admin/vassal'), 'addVassal', wCtx, ms.key, ms.adm, nFid, 90, 1);
          var tGt = (r.factionLive && r.factionLive[nFid] && (r.factionLive[nFid].ten || r.factionLive[nFid].name)) || (nm(n) + ' Gia Tộc');
          v.clans.push({ fid: nFid, ten: tGt, headId: id, power: 50, nam: nam });
          news(v, '🏯 Đệ tử xuất sơn [' + nm(n) + '] mang danh nghĩa [' + v.sect.name + '] khai tông lập thế lực [' + tGt + ']!');
        }
      }
    });
  }
  function stepDiscipleClans(wCtx, r, v, ms, nam, rnd) {
    var fd = mod('world/faction_disciple'), vas = mod('admin/vassal');
    if (ms && rnd() < 0.25) {
      var cand = v.members.find(function (id) { var n = r.npc && r.npc[id]; return alive(n) && (n.canhGioi || 0) >= 3 && !n._lapGiaToc && (!fd || !fd.canFound || call(fd, 'canFound', wCtx, id)); });
      if (cand && fd && typeof fd.discipleFounds === 'function') {
        var newFid = call(fd, 'discipleFounds', wCtx, cand);
        if (newFid) {
          r.npc[cand]._lapGiaToc = newFid;
          if (vas && typeof vas.addVassal === 'function') call(vas, 'addVassal', wCtx, ms.key, ms.adm, newFid, 90, 1);
          var tenGt = (r.factionLive && r.factionLive[newFid] && (r.factionLive[newFid].ten || r.factionLive[newFid].name)) || (nm(r.npc[cand]) + ' Gia Tộc');
          v.clans.push({ fid: newFid, ten: tenGt, headId: cand, power: 45, nam: nam });
          news(v, '🏯 Đệ tử [' + nm(r.npc[cand]) + '] xuất sơn khai chi lập gia tộc [' + tenGt + '], củng vệ Chủ Tông!');
        }
      }
    }
    v.clans.forEach(function (cl) {
      cl.power = (cl.power || 40) + 3;
      if (nam % 5 === 0) {
        var cong = cl.power * 15; v.sect.treasury += cong; if (ms) ms.adm.treasury = (ms.adm.treasury || 0) + cong;
        news(v, '🎁 Thế lực phụ thuộc [' + cl.ten + '] dâng lễ triều cống +' + fmt(cong) + ' LT về Chủ Tông!');
      }
    });
  }
    function getProtector(r, q) {
    var rid = 'royal:' + q, rels = (r && r.factionRel) || {};
    var rk = Object.keys(rels).find(function (k) { return k.indexOf(rid) !== -1 && rels[k] && rels[k].kind === 'protector'; });
    return rk ? (rels[rk].lord || rk.split('|').find(function (x) { return x && x !== rid; }) || '') : '';
  }
  function setProtector(r, q, fid) {
    var rid = 'royal:' + q, rels = r.factionRel || (r.factionRel = {});
    Object.keys(rels).forEach(function (k) { if (k.indexOf(rid) !== -1 && rels[k] && rels[k].kind === 'protector') delete rels[k]; });
    rels[rid + '|' + fid] = { kind: 'protector', lord: fid };
  }
  function stepWorldAndProtector(wCtx, r, v, ms, nam, rnd) {
    var fl = r.factionLive || {}, npcs = r.npc || {}, myId = ms ? ms.key : '';
    var sects = Object.keys(fl).filter(function (k) { return k !== myId && k.indexOf('royal:') !== 0 && fl[k] && fl[k].kind !== 'clan' && !fl[k].clan; });
    if (sects.length) {
      var idx = 0;
      Object.keys(npcs).forEach(function (id) {
        var n = npcs[id]; if (!alive(n) || n.theLuc || n.danhPhan) return;
        var pc = Array.isArray(n.phamChat) ? n.phamChat[0] : n.phamChat, lc = (n.spiritRoot && n.spiritRoot.pham) || '';
        if (pc === 'thien_kieu' || pc === 'thien_tai' || lc === 'thien' || lc === 'hon_don' || lc === 'bien_di') {
          var sid = sects[idx++ % sects.length]; n.theLuc = sid; if (fl[sid] && fl[sid].slot) { n.oHienTai = fl[sid].slot; n.noiGap = fl[sid].slot; }
        }
      });
    }
    QUOC_5.forEach(function (q) {
      var curHq = getProtector(r, q);
      if (curHq === myId && ms && nam % 5 === 0) {
        v.sect.treasury += 2500; ms.adm.treasury = (ms.adm.treasury || 0) + 2500;
        news(v, '👑 Triều đình [' + TEN_QUOC[q] + '] dâng cống phẩm Hộ Quốc Tông Môn +2.500 LT!');
      }
      if (nam % 6 === 0 && sects.length && rnd() < 0.35) {
        var w = wCtx.world, cand = sects.find(function (fid) {
          var f = fl[fid], sl = f && (f.slot || fid), inf = sl && call(w, 'info', sl);
          return fid !== curHq && (Number(f.p) || 0) >= 85 && inf && inf.quocGia === q;
        });
        if (cand && (!curHq || (Number(fl[cand].p) || 0) > (Number(fl[curHq] && fl[curHq].p) || 75))) {
          setProtector(r, q, cand);
          var tNew = (fl[cand].ten || fl[cand].name || tenDat(r, fl[cand].slot || cand)), tOld = curHq ? ((fl[curHq] && (fl[curHq].ten || fl[curHq].name)) || tenDat(r, curHq)) : 'triều đình';
          news(v, '⚔ [Tranh Đoạt Hộ Quốc] [' + tNew + '] đánh bại [' + tOld + '], đoạt ngôi Hộ Quốc Tông Môn của [' + TEN_QUOC[q] + ']!', fl[cand].slot || '');
        }
      }
    });
  }
    function onTick(ctx, years, h) {
    var r = ctx && ctx.run; if (!r || r.ketThuc) return;
    var wCtx = Object.assign({}, ctx, { readOnly: false }), v = V(r), rnd = (h && h.random) ? h.random : Math.random;
    v.n++; try { syncFactionMap(wCtx, r, v); } catch (_) {} try { stepAwaken(wCtx, r, v); } catch (_) {} try { stepSync(wCtx, r, v); } catch (_) {} try { stepBonds(wCtx, r, v, rnd); } catch (_) {} try { stepWarAndSect(wCtx, r, v, rnd); } catch (_) {}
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
        if (added) { v.reg.done[doneKey] = 1; addPrestige(r, v, mySect(r), 5 * added); news(v, '🏆 ' + (auto ? '[Tự động] ' : '') + v.sect.name + ' cử ' + added + ' đệ tử dự Vạn Tông Đại Hội (CG ' + cg + ')!'); if (auto) v.reg.pre[cg] = new Array(); }
    return added;
  }
    function pickWarSquad(r, fid, lv, ms, rnd) {
    var npcs = r.npc || {}, nam = Math.floor(Number(r.nam) || 1000), seats = (r.factionSeats && r.factionSeats[fid]) || {};
    var pool = Object.keys(npcs).filter(function (id) { var n = npcs[id]; return alive(n) && (n.theLuc === fid || Object.values(seats).indexOf(id) !== -1) && (!n._trongThuong || n._trongThuong <= nam); });
    pool.sort(function (a, b) { return ((npcs[b].canhGioi || 0) * 1000 + (npcs[b].tuVi || 0)) - ((npcs[a].canhGioi || 0) * 1000 + (npcs[a].tuVi || 0)); });
    if (lv === 1) pool = pool.slice(Math.floor(pool.length * 0.4));
    else if (lv === 2) pool = pool.slice(Math.floor(pool.length * 0.2));
    var out = new Array();
    while (pool.length && out.length < 5) out.push(pool.splice(Math.floor(rnd() * Math.min(pool.length, lv >= 3 ? 6 : pool.length)), 1)[0]);
    return out;
  }
    function ghiThuDich(ctx, r, atkId, defId, reason) {
    if (!r.factionRel) r.factionRel = {};
    r.factionRel[atkId + '|' + defId] = { kind: 'enemy', reason: reason || 'seized' };
    r.factionRel[defId + '|' + atkId] = { kind: 'enemy', reason: reason || 'seized' };
    var to = mod('combat/thu_oan'), fa = mod('world/faction_annals'), ms = mySect(r);
    var foeId = ms && atkId === ms.key ? defId : (ms && defId === ms.key ? atkId : '');
    if (foeId) {
      var flF = r.factionLive && r.factionLive[foeId], pId = (flF && flF.id) || foeId;
      if (to && typeof to.recordHostility === 'function') call(to, 'recordHostility', ctx, pId, 3);
    }
    if (fa && typeof fa.noteFactionAnnal === 'function') {
      var yr = Math.floor(Number(r.nam) || 1000);
      call(fa, 'noteFactionAnnal', r, atkId, 'war_start', defId, yr);
      call(fa, 'noteFactionAnnal', r, defId, 'war_defend', atkId, yr);
    }
  }
  function applyLoss(ctx, r, v, fid, losers, cfg, killerId, rnd, slotBattle) {
    var wf = mod('world/faction'), nl = mod('character/npc_life'), nam = Math.floor(Number(r.nam) || 1000), res = new Array();
    losers.forEach(function (id) {
      var n = r.npc && r.npc[id]; if (!alive(n)) return;
      var roll = rnd();
      if (roll < cfg.dead) {
        if (nl && typeof nl.dieAt === 'function') call(nl, 'dieAt', ctx, id, 'tu_tran', slotBattle || r.viTri);
        else { n.song = false; n.daChet = true; n.namMat = nam; }
        call(wf, 'afterMemberKilled', ctx, id, killerId || '');
        if (r.factionSeats && r.factionSeats[fid]) Object.keys(r.factionSeats[fid]).forEach(function (sk) { if (r.factionSeats[fid][sk] === id) delete r.factionSeats[fid][sk]; });
        res.push('💀 ' + nm(n) + ' tử trận');
      } else if (roll < cfg.dead + cfg.crip) {
        call(wf, 'crippleNpc', ctx, id); res.push('💔 ' + nm(n) + ' phế tu vi');
      } else if (roll < cfg.dead + cfg.crip + cfg.inj) {
        n._trongThuong = nam + 3; res.push('🩸 ' + nm(n) + ' trọng thương (nghỉ 3n)');
      }
    });
    return res;
  }
    function runSectWarBo5(ctx, r, v, atkId, defId, lv, rnd, opt) {
    var cfg = WAR_LV[lv] || WAR_LV[2], pf = mod('combat/pupilFight'), wh = mod('world/holdings'), fl = r.factionLive || {}, ms = mySect(r);
    var sqA = pickWarSquad(r, atkId, lv, ms, rnd), sqB = pickWarSquad(r, defId, lv, ms, rnd), o = opt || {};
    if (o.leadId && alive(r.npc && r.npc[o.leadId])) sqA = new Array(o.leadId).concat(sqA.filter(function (x) { return x !== o.leadId; })).slice(0, 5);
    var ngoaiMang = Math.max(0, Number(o.outer) || 0), bonusNgoai = Math.floor(ngoaiMang / 10);
    syncFactionMap(ctx, r, v); var tA = fTen(r, v, atkId), tB = fTen(r, v, defId);
    var wA = 0, wB = 0, loseA = new Array(), loseB = new Array(), lines = new Array(), lastWin = '', slTran = o.targetSlot || fSlot(r, v, defId);
    for (var i = 0; i < 5 && wA < 3 && wB < 3; i++) {
      var a = sqA[i], b = sqB[i], nA = a && r.npc[a], nB = b && r.npc[b];
      if (!nA && !nB) { wA++; lines.push('Hiệp ' + (i + 1) + ': Vắng mặt → ' + tA + ' thắng'); continue; }
      if (!nA) { wB++; lines.push('Hiệp ' + (i + 1) + ': Khuyết người → ' + nm(nB) + ' thắng'); continue; }
      if (!nB) { wA++; lines.push('Hiệp ' + (i + 1) + ': Khuyết người → ' + nm(nA) + ' thắng'); continue; }
      var tr = call(pf, 'buildPupilFight', ctx, a, { npcId: b, muc: lv >= 2 ? 'sinh_tu' : 'thuong' }, 'war_' + Date.now() + '_' + i), wonA = false;
      if (tr) { call(pf, 'runPupilFight', TT.content, tr); var oc = call(pf, 'fightOutcome', tr); wonA = Boolean(oc && oc.won); }
      else wonA = ((nA.canhGioi || 0) * 1000 + (nA.tuVi || 0) + bonusNgoai * 250) >= ((nB.canhGioi || 0) * 1000 + (nB.tuVi || 0));
      if (wonA) { wA++; loseB.push(b); lastWin = a; lines.push('Hiệp ' + (i + 1) + ': ' + nm(nA) + ' (' + cgTen(nA.canhGioi) + ') hạ ' + nm(nB)); }
      else { wB++; loseA.push(a); lastWin = b; lines.push('Hiệp ' + (i + 1) + ': ' + nm(nB) + ' (' + cgTen(nB.canhGioi) + ') hạ ' + nm(nA)); }
    }
    var atkWin = wA >= wB, winId = atkWin ? atkId : defId, loseId = atkWin ? defId : atkId, tWin = atkWin ? tA : tB, tLose = atkWin ? tB : tA;
    var lossTxt = applyLoss(ctx, r, v, loseId, atkWin ? loseB : loseA, cfg, lastWin, rnd, slTran);
    var lossWinTxt = applyLoss(ctx, r, v, winId, (atkWin ? loseA : loseB).slice(0, 1), { dead: cfg.dead * 0.35, crip: 0, inj: cfg.inj * 0.5 }, '', rnd, slTran);
    var isMeWin = ms && winId === ms.key, isMeLose = ms && loseId === ms.key, wAdm = r.admin && r.admin[winId], lAdm = r.admin && r.admin[loseId];
    if (ngoaiMang > 0 && ms) { var chetNm = Math.min(ngoaiMang, Math.round(ngoaiMang * (atkWin ? 0.15 : 0.45))); ms.adm.outerCount = Math.max(0, (Number(ms.adm.outerCount) || 0) - chetNm); if (chetNm) lossWinTxt.push('👥 ' + chetNm + ' ngoại môn tử trận'); }
    var loot = Math.max(300, Math.round(((lAdm && lAdm.treasury) || (isMeLose ? v.sect.treasury : 2000)) * cfg.loot));
    if (isMeLose) { addTreasury(r, v, ms, -loot); v.sect.power = Math.max(10, v.sect.power - cfg.stat); v.sect.def = Math.max(5, v.sect.def - Math.round(cfg.stat * 0.6)); v.sect.fame = Math.max(0, v.sect.fame - cfg.stat); }
    else if (lAdm) lAdm.treasury = Math.max(0, (lAdm.treasury || 0) - loot);
    if (isMeWin) { addTreasury(r, v, ms, loot); v.sect.power += Math.round(cfg.stat * 0.8); v.sect.fame += cfg.stat; }
    else if (wAdm) wAdm.treasury = (wAdm.treasury || 0) + loot;
    if (fl[loseId]) fl[loseId].p = Math.max(5, (Number(fl[loseId].p) || 50) - cfg.stat);
    if (fl[winId]) fl[winId].p = (Number(fl[winId].p) || 50) + Math.round(cfg.stat * 0.6);
    var snMsg = '', snSlot = o.targetSlot || (wh && call(wh, 'holdingsOf', ctx, loseId)[0]) || '';
    if (lv >= 2 && snSlot && wh && call(wh, 'setHoldingOwner', ctx, snSlot, winId, 'seized')) {
      snMsg = ' · 🗺 Đoạt địa bàn [' + tenDat(r, snSlot) + ']';
      if (!Array.isArray(v.revengeQueue)) v.revengeQueue = new Array();
      if (isMeWin) v.revengeQueue.push({ foe: loseId, slot: snSlot, nam: Math.floor(Number(r.nam) || 1000) });
    }
    if (lv >= 2) ghiThuDich(ctx, r, atkId, defId, 'seized');
    var sum = '⚔ [' + (o.label || cfg.ten) + '] ' + tA + ' (' + wA + '-' + wB + ') ' + tB + ' → ' + tWin + ' thắng! Đoạt ' + fmt(loot) + ' LT' + snMsg + (lossTxt.length ? (' | Tổn thất ' + tLose + ': ' + lossTxt.join(', ')) : '') + (lossWinTxt.length ? (' | ' + tWin + ': ' + lossWinTxt.join(', ')) : '');
    v.warLogs.unshift({ nam: Math.floor(Number(r.nam) || 1000), tit: sum, detail: lines.join('\n') });
    if (v.warLogs.length > 20) v.warLogs.length = 20; news(v, sum, snSlot || fSlot(r, v, loseId)); return sum;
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
      var w = ctx.world, sls = (w && Array.isArray(w.slots)) ? w.slots : new Array(), s0 = call(w, 'slot', r.viTri) || { x: 0, y: 0 };
      var FD = mod('admin/found'), SQ = mod('world/spirit_qi'), TR = mod('world/travel'), rad = (FD && FD.FOUND_RADIUS) || 35;
      var K_LBL = { vein: 'Linh mạch', mine: 'Khoáng mạch', ore: 'Mỏ quặng', garden: 'Dược viên', field: 'Linh điền', market: 'Phường thị', town: 'Thôn trấn' };
      var testBase = Object.assign({}, r, { flags: Object.assign({}, r.flags || {}, { mon_phai: void 0 }) });
      v.scan = sls.map(function (sl) {
        if (!sl || !sl.id) return null;
        var inf = call(w, 'info', sl.id); if (!inf || !inf.diaDanh) return null;
        var nc = r.noiChon && r.noiChon[sl.id];
        var rt = (nc && nc.chuNhan === 'nguoi_choi' && nc.dongPhu) ? 'cave' : ((FD && FD.ruinAt && call(FD, 'ruinAt', ctx, sl.id)) ? 'ruin' : 'wild');
                var tCtx = Object.assign({}, ctx, { readCache: new Map(), run: Object.assign({}, testBase, { viTri: sl.id }) });
        if (FD && typeof FD.foundBlock === 'function' && call(FD, 'foundBlock', tCtx, rt, true)) return null;
        var costF = Number(FD && call(FD, 'foundTotal', tCtx, rt)) || 0;
        var qi = Math.round((Number(call(SQ, 'spiritQi', ctx, sl.id)) || Number(inf.diaDanh.cap_nen) || 0) * 10) / 10;
        var plan = (FD && call(FD, 'holdingPlan', ctx, sl.id, rad)) || new Array(), snList = new Array(), inc = 0;
        (Array.isArray(plan) ? plan : new Array()).forEach(function (it) {
          var pS = typeof it === 'string' ? it : (it && (it.slot || it.id)); if (!pS) return;
          var pI = call(w, 'info', pS), kTen = (it && it.kind && K_LBL[it.kind]) || (pI && pI.ten) || pS;
          inc += Number((it && it.income) || 0); snList.push(kTen + (it && it.income ? (' +' + it.income) : ''));
        });
        var dist = sl.id === r.viTri ? 0 : Math.round(Number(call(TR, 'travelDistance', ctx, sl.id)) || Math.hypot((sl.x || 0) - (s0.x || 0), (sl.y || 0) - (s0.y || 0)));
        var yr = sl.id === r.viTri ? 0 : Number(call(TR, 'travelYears', ctx, sl.id));
        var isTd = (snList.length >= 1 && qi >= 1.2) || snList.length >= 2 || qi >= 2.2;
        return { slot: sl.id, ten: inf.ten || sl.id, rt: rt, cost: costF, qi: qi, sn: snList, inc: inc, dist: dist, yr: Number.isFinite(yr) ? yr : dist / 50, isTd: isTd, score: snList.length * 40 + inc + qi * 10 };
      }).filter(Boolean);
      v.msg = 'Soi toàn lục: ' + v.scan.length + ' linh sơn đủ chuẩn khai phái (' + v.scan.filter(function (x) { return x.isTd; }).length + ' Thánh Địa).';
    }
            else if (op === 'found') {
      if (syncSectCore(r, v)) { v.msg = '⛩️ Bạn đã lập tông môn rồi!'; return 'khong_tick'; }
      if (args.slot && r.viTri !== args.slot) {
        r.viTri = args.slot; call(mod('world/suong'), 'moSuongQuanh', r, args.slot, 25);
        v.msg = 'Đã tới ' + tenDat(r, args.slot) + ', bấm Khai Phái lần nữa!'; return 'khong_tick';
      }
      var tenT = String(args.name || '').trim().slice(0, 18) || 'Vạn Pháp Tông', ncF = r.noiChon && r.noiChon[r.viTri], fdF = mod('admin/found');
      var rtF = (ncF && ncF.chuNhan === 'nguoi_choi' && ncF.dongPhu) ? 'cave' : ((fdF && call(fdF, 'ruinAt', ctx, r.viTri)) ? 'ruin' : 'wild');
      var res = call(fdF, 'foundPlayerSect', ctx, rtF, { name: tenT });
      if (res && res.why) { v.msg = '🔒 ' + res.why; return 'khong_tick'; }
      s.founded = true; s.name = tenT; s.slot = r.viTri; syncSectCore(r, v);
      news(v, '⛩️ [' + tenT + '] chính thức khai sơn lập phái tại ' + tenDat(r, r.viTri) + '!', r.viTri); v.msg = 'Khai sơn lập phái thành công!';
    }
    else if (op === 'rename' && s.founded && args.name) {
      var tenMoi = String(args.name).trim().slice(0, 18);
      if (tenMoi) {
        s.name = tenMoi;
        var msRn = mySect(r);
        if (msRn) { msRn.adm.ten = tenMoi; msRn.adm.name = tenMoi; msRn.live.ten = tenMoi; msRn.live.name = tenMoi; }
        v.msg = '✏️ Đã đổi tên tông môn thành ' + tenMoi;
      }
    }
        else if (op === 'deposit' && amt > 0 && (nv.linhThach || 0) >= amt) {
      var msD = syncSectCore(r, v); nv.linhThach -= amt; s.treasury += amt; if (msD) msD.adm.treasury = (msD.adm.treasury || 0) + amt; v.msg = 'Đã nạp ' + fmt(amt) + ' LT.';
    } else if (op === 'withdraw' && amt > 0 && s.treasury >= amt) {
      var msW = syncSectCore(r, v); s.treasury -= amt; nv.linhThach = (nv.linhThach || 0) + amt; if (msW) msW.adm.treasury = Math.max(0, (msW.adm.treasury || 0) - amt); v.msg = 'Đã rút ' + fmt(amt) + ' LT.';
        } else if (op === 'upgrade') {
      var msU = syncSectCore(r, v), rqU = tierReq(s.tier);
      if (!rqU) { v.msg = '👑 Tông môn đã đạt cảnh giới đỉnh phong 5★!'; return 'khong_tick'; }
      if (s.treasury < rqU.lt || Math.round(s.power) < rqU.pw || Math.round(s.fame) < rqU.fm || v.members.length < rqU.mb || v.staff.truongLao.length < rqU.el) {
        v.msg = '🔒 Chưa đủ điều kiện lên ' + (s.tier + 1) + '★ (' + rqU.ten + '): Cần ' + fmt(rqU.lt) + ' LT, Thế lực ≥ ' + rqU.pw + ', Uy danh ≥ ' + rqU.fm + ', ≥ ' + rqU.mb + ' đệ tử, ≥ ' + rqU.el + ' Trưởng Lão.';
        return 'khong_tick';
      }
      addTreasury(r, v, msU, -rqU.lt); s.tier++; v.buff += 0.01;
      if (msU) {
        if (rqU.gTier) msU.live.tier = rqU.gTier;
        msU.adm.power = (Number(msU.adm.power) || 0) + 15;
        msU.adm.defense = (Number(msU.adm.defense) || 0) + 10;
        addPrestige(r, v, msU, 8);
      }
      v.members.forEach(function (mid) { if (alive(r.npc && r.npc[mid])) { r.npc[mid].tuVi = (Number(r.npc[mid].tuVi) || 0) + 15 * s.tier; advanceNpcCult(Object.assign({}, ctx, { readOnly: false }), r, v, mid, Math.random); } });
      syncSectCore(r, v);
      var mUp = '🏯 CHẤN ĐỘNG TÔNG MÔN! [' + s.name + '] tấn thăng ' + s.tier + '★ [' + rqU.ten + '] (+15 Thế lực, +10 Phòng thủ, +8 Uy danh, +1% Đột phá)!';
      news(v, mUp, s.slot); v.msg = mUp;
      if (typeof playFx === 'function') playFx('🏯 TẤN THĂNG ' + s.tier + '★ · ' + rqU.ten.toUpperCase(), s.name + ' uy chấn tứ phương!');
    } else if (op === 'toggle_auto') {
      if (args.k === 'build') v.autoBuild = !v.autoBuild; else if (args.k === 'law') v.autoLaw = !v.autoLaw;
      v.msg = 'Đã cập nhật thiết lập tự động.';
    } else if (op === 'build_work' && args.wid) {
      var msB = syncSectCore(r, v), aw = mod('admin/works');
      if (msB && aw) {
        var errB = call(aw, 'startBuild', ctx, msB.key, msB.adm, args.wid);
        if (errB) v.msg = '🔒 ' + errB; else { call(aw, 'completeWorks', ctx, msB.key, msB.adm); syncSectCore(r, v); v.msg = '🏛 Đã nâng cấp công trình!'; }
      }
    } else if (op === 'matter' && typeof args.idx === 'number') {
      var msM = syncSectCore(r, v), aco = mod('admin/council');
      if (msM && aco) { var errM = call(aco, 'chooseMatter', ctx, msM.key, args.idx, Number(args.ci) || 0); v.msg = errM ? ('🔒 ' + errM) : '📜 Đã phê duyệt tông vụ tại Nghị Sự Đường!'; }
    } else if (op === 'claim') {
      var q = CHAP[v.quest.ch - 1];
      if (q && questOk(v)) { nv.linhThach = (nv.linhThach || 0) + q.stone; nv.tuVi = (nv.tuVi || 0) + q.exp; v.buff += q.bt; v.quest.ch++; v.msg = 'Lĩnh thưởng ' + q.t + ' thành công!'; }
      else v.msg = 'Chưa đạt điều kiện chương hiện tại.';
                } else if (op === 'yen_tiec') {
      var msYt = syncSectCore(r, v), yrYt = Math.floor(Number(r.nam) || 1000);
      if (v.lastYt === yrYt) { v.msg = '⏳ Năm nay tông môn đã mở yến tiệc luận đạo rồi!'; return 'khong_tick'; }
      if (s.treasury < 500) { v.msg = '🔒 Ngân khố cần 500 LT chuẩn bị yến tiệc toàn tông!'; return 'khong_tick'; }
      addTreasury(r, v, msYt, -500); v.lastYt = yrYt; var demYt = 0;
      v.members.forEach(function (mid) { var m = r.npc && r.npc[mid]; if (alive(m) && (Number(m.haoCam) || 0) < 100) { m.haoCam = Math.min(100, (Number(m.haoCam) || 0) + 15); demYt++; } });
      v.msg = '🎉 Mở Yến Tiệc Tông Môn (-500 LT): +15♥ hảo cảm cho ' + demYt + ' đệ tử trong phái!';
    } else if (op === 'tang_le' && alive(n)) {
      var msTl = syncSectCore(r, v); if (s.treasury < 200) { v.msg = '🔒 Ngân khố cần 200 LT ban lễ vật!'; return 'khong_tick'; }
      addTreasury(r, v, msTl, -200); n.haoCam = Math.min(100, (Number(n.haoCam) || 0) + 15);
      v.msg = '🎁 Đã ban lễ vật (-200 LT) cho ' + nm(n) + ', hảo cảm tăng lên ' + Math.round(n.haoCam) + '♥!';
    } else if (op === 'scout') {
      var msS = syncSectCore(r, v); v.scouts = quetThienTaiXuatThe(r, v, msS);
      v.msg = 'Quét được ' + v.scouts.length + ' thiên tài tự do toàn lục (đã lọc NPC chính gốc).';
    } else if (op === 'recruit' && alive(n)) {
      var msR = syncSectCore(r, v);
      if (laNpcChinhGoc(args.id, n)) { v.msg = '🔒 Đây là nhân vật cốt truyện đặc biệt, không thể chiêu mộ!'; return 'khong_tick'; }
      var isMain = !args.suGia || args.suGia === 'player', sg = isMain ? nv : (r.npc && r.npc[args.suGia]);
      var phiGoc = (new Array(0, 1000, 3000, 8000))[Number(args.bac) || 1] || 1000, phi = isMain ? phiGoc : Math.round(phiGoc * 0.5);
      if (s.treasury < phi) { v.msg = '🔒 Ngân khố cần ' + fmt(phi) + ' LT lễ vật bái thiếp!'; return 'khong_tick'; }
      addTreasury(r, v, msR, -phi);
      var tyLe = Math.min(92, Math.max(15, 45 + (isMain ? 15 : 0) + Math.round(s.fame * 0.25) + ((Number(sg && sg.canhGioi) || 0) - (Number(n.canhGioi) || 0)) * 10 - (n.tamTinh === 'hiem' ? 20 : 0)));
      if ((h && h.random ? h.random() * 100 : Math.random() * 100) < tyLe) {
        if (msR) { call(mod('world/faction'), 'placeInFaction', ctx, args.id, msR.key, 'inner_disciple'); n.theLuc = msR.key; } else n.theLuc = s.slot || 'vptm';
        n.haoCam = Math.max(85, Number(n.haoCam) || 0); if (s.slot) { n.oHienTai = s.slot; n.noiGap = s.slot; }
        syncSectCore(r, v); addPrestige(r, v, msR, 3);
        news(v, '🌟 [' + nm(sg) + '] du thuyết thành công! Thiên tài [' + nm(n) + '] bái nhập [' + s.name + ']!', s.slot, args.id);
        v.msg = '🌟 ' + nm(sg) + ' thuyết phục thành công! ' + nm(n) + ' đã bái nhập nội môn!';
      } else {
        n.haoCam = Math.min(100, (Number(n.haoCam) || 0) + 12);
        v.msg = '🍃 ' + nm(n) + ' tạm từ chối (Tỷ lệ ' + tyLe + '%), nhưng cảm kích thành ý (+12♥)!';
      }
      v.scouts = v.scouts.filter(function (x) { return x.id !== args.id; });
        } else if (op === 'teach' && alive(n)) {
      var msT = syncSectCore(r, v), yrT = Math.floor(Number(r.nam) || 1000), phiT = 200 * ((Number(n.canhGioi) || 0) + 1);
      if (n._lastTeach === yrT) { v.msg = '⏳ Năm nay đã truyền công cho ' + nm(n) + ' rồi!'; return 'khong_tick'; }
      if (s.treasury < phiT) { v.msg = '🔒 Ngân khố cần ' + fmt(phiT) + ' LT linh dược hộ pháp!'; return 'khong_tick'; }
      var congTv = Math.max(6, Math.round(nguongTv(n.canhGioi, n.tieuCanhGioi) * 0.35));
      s.treasury -= phiT; if (msT) msT.adm.treasury = Math.max(0, (msT.adm.treasury || 0) - phiT);
            n._lastTeach = yrT; n.tuVi = (Number(n.tuVi) || 0) + congTv;
      var wCtxT = Object.assign({}, ctx, { readOnly: false });
      call(mod('character/npc_life'), 'syncNpc', wCtxT, args.id);
      advanceNpcCult(wCtxT, r, v, args.id, Math.random);
      v.msg = '⚡ Truyền công cho ' + nm(n) + ' (-' + fmt(phiT) + ' LT, +' + congTv + ' Tu vi → ' + cgTen(n.canhGioi, n.tieuCanhGioi) + ')!';
        } else if (op === 'appoint' && args.id && alive(n)) {
      var msAp = syncSectCore(r, v), stAp = msAp ? (r.factionSeats[msAp.key] || (r.factionSeats[msAp.key] = {})) : null;
      if (args.role === 'truongLao') {
        if (v.staff.truongLao.length >= 9) { v.msg = '🔒 Đã đủ 9 vị trí Trưởng Lão!'; return 'khong_tick'; }
        if (stAp) {
          Object.keys(stAp).forEach(function (sk) { if (stAp[sk] === args.id) delete stAp[sk]; });
          var iE = 0; while (stAp['elder.' + iE] && iE < 9) iE++;
          if (iE < 9) { stAp['elder.' + iE] = args.id; n.factionRank = 'elder'; n.seat = 'elder.' + iE; }
        }
        syncSectCore(r, v); v.msg = '👑 Đã phong Trưởng Lão cho ' + nm(n) + '!';
      } else if (args.role === 'daiDe') {
        if (stAp) {
          Object.keys(stAp).forEach(function (sk) { if (stAp[sk] === args.id) delete stAp[sk]; });
          stAp['core_disciple.0'] = args.id; n.factionRank = 'core_disciple'; n.seat = 'core_disciple.0';
        }
        v.staff.daiDe = args.id; syncSectCore(r, v); v.msg = '⚔ Đã phong Đại Đệ Tử cho ' + nm(n) + '!';
      }
    }
     else if (op === 'put' && args.id && nv.tuiDo && nv.tuiDo[args.id] > 0) { nv.tuiDo[args.id]--; if (nv.tuiDo[args.id] <= 0) delete nv.tuiDo[args.id]; vaultAdd(v, args.id, 1, /kiem|giap|bao/i.test(args.id), 60); logVault(r, v, '🎁 Cất 1x [' + tenVat(args.id) + '] vào Bảo Khố.'); v.msg = 'Đã cất vào Bảo Khố.'; }
    else if (op === 'take' && args.id) { var itT = v.vault.find(function (x) { return x.id === args.id && x.qty > 0; }); if (itT) { itT.qty--; call(mod('character/tui_do'), 'nhanVaoTui', ctx, args.id, 1, 'mod'); v.vault = v.vault.filter(function (x) { return x.qty > 0; }); logVault(r, v, '📦 Rút 1x [' + tenVat(args.id) + '] về hành trang.'); v.msg = 'Đã rút 1 món về túi.'; } }
        else if (op === 'hunt') {
      var msH = syncSectCore(r, v), yrH = Math.floor(Number(r.nam) || 1000);
      var busyH = new Set(v.hunts.map(function (x) { return x.nid; }));
      var ranh = v.members.filter(function (id) {
        var o = r.npc && r.npc[id];
        return alive(o) && !busyH.has(id) && !o._lapGiaToc && (!o._trongThuong || o._trongThuong <= yrH);
      });
      if (!ranh.length) { v.msg = '🔒 Hiện không có đệ tử nào rảnh rỗi để xuất sơn!'; return 'khong_tick'; }
      var maxNguoi = Math.min(ranh.length, Math.floor(s.treasury / 150));
      if (maxNguoi < 1) { v.msg = '🔒 Ngân khố cần tối thiểu 150 LT/người làm lộ phí xuất hành!'; return 'khong_tick'; }
      var doan = ranh.slice(0, maxNguoi), tongPhi = doan.length * 150;
      addTreasury(r, v, msH, -tongPhi);
      doan.forEach(function (id) { v.hunts.push({ kind: args.kind || 'luyen', left: 2, nid: id }); });
      var tenDoan = doan.map(function (id) { return nm(r.npc[id]); }).join(', ');
      var mH = '🌀 Phái toàn bộ ' + doan.length + ' đệ tử rảnh rỗi (' + tenDoan + ') xuất sơn ' + (args.kind === 'dau' ? 'đấu giá' : 'lịch luyện') + ' (-' + fmt(tongPhi) + ' LT, 2 năm về)!';
      logVault(r, v, mH); v.msg = mH;
    }
    else if (op === 'regnow') { var c1 = registerBand(ctx, r, v, Number(args.cg), args.ids || new Array(), false); v.msg = c1 ? ('Đã ghi danh ' + c1 + ' đệ tử!') : 'Bảng chưa mở hoặc sai cảnh giới.'; }
    else if (op === 'regpre') { v.reg.pre[Number(args.cg)] = (args.ids || new Array()).slice(0, 3); v.msg = 'Đã lưu danh sách cử trước.'; }
            else if (op === 'office' && args.off) {
      var msO = syncSectCore(r, v), aof = mod('admin/office');
      if (msO && aof) {
        var errO = call(aof, 'assignOffice', ctx, msO.key, msO.adm, args.off, args.id || void 0);
        syncSectCore(r, v);
        v.msg = errO ? ('🔒 ' + errO) : '🏯 Đã bổ nhiệm Đường Chủ!';
      }
    } else if (op === 'auto_office') {
      var msAo = syncSectCore(r, v), aof2 = mod('admin/office');
      if (msAo && aof2 && typeof aof2.autoAssignOffices === 'function') {
        var cntO = Number(call(aof2, 'autoAssignOffices', ctx, msAo.key, msAo.adm)) || 0;
        syncSectCore(r, v);
        v.msg = cntO ? ('⚡ Đã tự động bổ nhiệm ' + cntO + ' Đường Chủ!') : '🔒 Chưa có đệ tử Trúc Cơ (Đại Đệ Tử/Trưởng Lão) nhàn rỗi để nhận chức!';
      }
    }
        else if (op === 'verdict') {
      var sl = mod('progress/sect_law'), muc = Math.min(6, Math.max(1, Number(args.muc) || 1));
      if (sl && typeof sl.applyVerdict === 'function') { call(sl, 'applyVerdict', ctx, muc); v.msg = '⚖ Đã tuyên án mức ' + muc + ' tại Chấp Pháp Đường!'; }
    } else if (op === 'bi_canh') {
      if (!Array.isArray(v.biCanhTop3) || !v.biCanhTop3.length) { v.msg = '🔒 Bí Cảnh chỉ mở khóa sau khi Đại Bỉ Tông Môn hạ màn!'; return 'khong_tick'; }
      var yrBc = Math.floor(Number(r.nam) || 1000); v.biCanh = { open: true, until: yrBc + 10, ids: v.biCanhTop3.slice() }; delete v.biCanhTop3;
      var mBc = '🌌 Khai mở Bí Cảnh Tông Môn 10 năm cho Top 3 Đại Bỉ (' + v.biCanh.ids.map(function (id) { return nm(r.npc && r.npc[id]); }).join(', ') + ')!';
      news(v, mBc); logVault(r, v, mBc); v.msg = mBc;
    } else if (op === 'tau_khan' && v.tauKhan) {
      var msTk = syncSectCore(r, v), tc = v.tauKhan; delete v.tauKhan;
      if (args.chon === 'bao_ve') { addTreasury(r, v, msTk, 3000); addPrestige(r, v, msTk, -8); v.msg = '⚔ Hộ tống ' + tc.npcTen + ' cùng dị bảo về núi (+3.000 LT, -8 Uy danh)!'; }
      else if (args.chon === 'truc_xuat') { addPrestige(r, v, msTk, 10); if (r.npc && r.npc[tc.npcId]) { delete r.npc[tc.npcId].theLuc; delete r.npc[tc.npcId].seat; } syncSectCore(r, v); v.msg = '⚖ Trục xuất ' + tc.npcTen + ' giữ thanh danh (+10 Uy danh)!'; }
      else if (args.chon === 'hoa_giai') { if (s.treasury < 2000) { v.tauKhan = tc; v.msg = '🔒 Ngân khố thiếu 2.000 LT hòa giải!'; return 'khong_tick'; } addTreasury(r, v, msTk, -2000); addPrestige(r, v, msTk, 3); v.msg = '💰 Xuất 2.000 LT hòa giải êm đẹp cho ' + tc.npcTen + ' (+3 Uy danh)!'; }
      else v.msg = '🍃 Đã gác lại tấu chương khẩn.';
        } else if (op === 'found_branch_sect' && alive(n)) {
      var msBs = syncSectCore(r, v), fnBs = mod('world/faction_new'), vasBs = mod('admin/vassal');
      if (!msBs || s.treasury < 3000) { v.msg = '🔒 Ngân khố cần 3.000 LT cấp vốn lập Phân Tông!'; return 'khong_tick'; }
      if (laNpcChinhGoc(args.id, n) || (Number(n.canhGioi) || 0) < 2) { v.msg = '🔒 Cần cử đệ tử từ Trúc Cơ (CG 2+) trở lên!'; return 'khong_tick'; }
      var tenPt = String(args.name || '').trim().slice(0, 18) || void 0;
      var wCtxBs = Object.assign({}, ctx, { readOnly: false });
      var bFid = fnBs ? call(fnBs, 'foundFaction', wCtxBs, { kind: 'sect', origin: 'offshoot', founder: args.id, from: msBs.key, patron: 'player', name: tenPt, hidden: false }) : '';
      if (!bFid) { v.msg = '🔒 Không tìm thấy linh sơn hoang phù hợp gần quê quán đệ tử để lập tông!'; return 'khong_tick'; }
      addTreasury(r, v, msBs, -3000); n._lapGiaToc = bFid;
      if (vasBs) call(vasBs, 'addVassal', wCtxBs, msBs.key, msBs.adm, bFid, 95, 1);
      var ovBs = r.factionOverlay && r.factionOverlay[bFid], tPt = (ovBs && ovBs.name) || (nm(n) + ' Phân Tông');
      v.clans.push({ fid: bFid, ten: tPt, headId: args.id, power: 60, nam: Math.floor(Number(r.nam) || 1000), isSect: true, slot: (ovBs && ovBs.slot) || '' });
      syncSectCore(r, v); addPrestige(r, v, msBs, 6);
      var mBs = '⛩️ Đệ tử [' + nm(n) + '] xuất sơn khai lập Phân Tông [' + tPt + '] trên bản đồ (-3.000 LT, +1 trần sản nghiệp)!';
      news(v, mBs, (ovBs && ovBs.slot) || ''); v.msg = mBs;
    } else if (op === 'found_clan' && alive(n)) {
      var msC = syncSectCore(r, v), fd = mod('world/faction_disciple'), vas = mod('admin/vassal');
      var nFid = fd ? call(fd, 'discipleFounds', ctx, args.id) : '';
      if (!nFid) { v.msg = '🔒 Đệ tử chưa đủ điều kiện hoặc hết thành trống!'; return 'khong_tick'; }
      n._lapGiaToc = nFid; if (msC && vas) call(vas, 'addVassal', ctx, msC.key, msC.adm, nFid, 90, 1);
      var tGt = (r.factionLive && r.factionLive[nFid] && (r.factionLive[nFid].ten || r.factionLive[nFid].name)) || (nm(n) + ' Gia Tộc');
      v.clans.push({ fid: nFid, ten: tGt, headId: args.id, power: 45, nam: Math.floor(Number(r.nam) || 1000) });
      v.msg = '🏯 Đã cử ' + nm(n) + ' khai chi lập [' + tGt + ']!';
    } else if (op === 'claim_hold' && args.slot) {
      var actH = mod('admin/actions'), errH = actH ? call(actH, 'doClaimHolding', ctx, args.slot, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errH ? ('🔒 ' + errH) : ('🗺 Đã phái người khai hoang địa bàn [' + tenDat(r, args.slot) + ']!');
    } else if (op === 'visit_hold' && args.slot) {
      var msVh = syncSectCore(r, v), actVh = mod('admin/actions');
      var errVh = (msVh && actVh) ? (args.sub === 'draw' ? call(actVh, 'doOwnerDraw', ctx, msVh.key, args.slot) : call(actVh, 'doInspectHolding', ctx, msVh.key, args.slot)) : 'Lỗi';
      syncSectCore(r, v); v.msg = errVh ? ('🔒 ' + errVh) : (args.sub === 'draw' ? '💰 Đã rút lộc chủ sở hữu tại địa bàn!' : '🔍 Đã thị sát địa bàn thành công!');
    } else if (op === 'seize_hold' && args.fid && args.slot) {
      var msSz = syncSectCore(r, v), whSz = mod('world/holdings'), ngoaiCan = Math.max(0, Math.min(50, Number(args.outer) || 0));
      if (!msSz || !v.members.length) { v.msg = '🔒 Cần lập tông môn và có đệ tử để xuất chiến!'; return 'khong_tick'; }
      var curHolds = whSz ? (call(whSz, 'holdingsOf', ctx, msSz.key) || new Array()).length : 0, maxHolds = sectHoldCap(s.tier, v);
      if (curHolds >= maxHolds) { v.msg = '🔒 Đã đạt trần ' + curHolds + '/' + maxHolds + ' sản nghiệp của ' + s.tier + '★! Hãy thăng sao tông môn hoặc lập Phân Tông để mở rộng thêm.'; return 'khong_tick'; }
      if ((Number(msSz.adm.outerCount) || 0) < ngoaiCan) { v.msg = '🔒 Không đủ đệ tử ngoại môn (cần ' + ngoaiCan + ' người)!'; return 'khong_tick'; }
      var wCtxSz = Object.assign({}, ctx, { readOnly: false });
      v.msg = runSectWarBo5(wCtxSz, r, v, msSz.key, args.fid, 2, (h && h.random) ? h.random : Math.random, { leadId: args.leadId, outer: ngoaiCan, targetSlot: args.slot, label: 'Đoạt Địa Bàn' });
      syncSectCore(r, v);
    } else if (op === 'sect_war' && args.fid) {
      var msW5 = syncSectCore(r, v), lvW = Math.min(4, Math.max(1, Number(args.lv) || 2));
      if (!msW5 || !v.members.length) { v.msg = '🔒 Cần lập tông môn và có đệ tử mới có thể xuất chiến!'; return 'khong_tick'; }
      if (lvW === 4) {
        var actDw = mod('admin/actions'), errDw = actDw ? call(actDw, 'doDeclareWar', ctx, args.fid, false) : 'Lỗi';
        if (!errDw && args.rally) call(actDw, 'doRally', ctx, args.fid);
        syncSectCore(r, v); v.msg = errDw ? ('🔒 ' + errDw) : ('🔥 Đã phát động Huyết Thù Tử Chiến dài hạn với [' + fTen(r, v, args.fid) + ']!');
      } else {
        var wCtx5 = Object.assign({}, ctx, { readOnly: false });
        v.msg = runSectWarBo5(wCtx5, r, v, msW5.key, args.fid, lvW, (h && h.random) ? h.random : Math.random, { leadId: args.leadId, outer: Number(args.outer) || 0 });
        syncSectCore(r, v);
      }
    } else if (op === 'war_spoils') {
      var actWs = mod('admin/actions'), errWs = actWs ? (args.sub === 'loot' ? call(actWs, 'doTakeWarLoot', ctx, args.val) : call(actWs, 'doWarSpoils', ctx, args.val)) : 'Lỗi';
      syncSectCore(r, v); v.msg = errWs ? ('🔒 ' + errWs) : '🏆 Đã thu hoạch chiến lợi phẩm tử chiến!';
    } else if (op === 'tranh_ho_quoc' && args.q) {
      var msHq = syncSectCore(r, v), qId = args.q;
      if (!msHq || s.tier < 2 || s.power < 80) { v.msg = '🔒 Tông môn cần đạt tối thiểu 2★ & Thế lực ≥ 80 mới đủ tư cách tranh ngôi Hộ Quốc!'; return 'khong_tick'; }
      var curHq = getProtector(r, qId);
      if (curHq === msHq.key) { v.msg = '👑 Bản tông đã là Hộ Quốc Tông Môn của ' + TEN_QUOC[qId] + ' rồi!'; return 'khong_tick'; }
      var oldF = curHq && r.factionLive && r.factionLive[curHq], pDich = (oldF && Number(oldF.p)) || 75;
      if (s.power + s.fame * 0.5 < pDich) { v.msg = '🔒 Thực lực bản tông chưa vượt qua Hộ Quốc đương nhiệm (' + Math.round(pDich) + ' điểm)!'; return 'khong_tick'; }
      setProtector(r, qId, msHq.key); s.fame += 25; msHq.adm.prestige = Math.min(100, (msHq.adm.prestige || 0) + 25);
      if (oldF) oldF.p = Math.max(20, pDich - 20);
      var mHq = '👑 CHẤN ĐỘNG NGŨ QUỐC! [' + s.name + '] đánh bại Hộ Quốc cũ, đăng quang Hộ Quốc Tông Môn của [' + TEN_QUOC[qId] + '] (+25 Uy danh, thu thuế 5 năm/lần)!';
      news(v, mHq); v.msg = mHq;
        } else if (op === 'hire_worker') {
      var msHw = syncSectCore(r, v);
      if (!msHw || s.treasury < 200) { v.msg = '🔒 Ngân khố cần 200 LT chiêu mộ nhân công!'; return 'khong_tick'; }
      addTreasury(r, v, msHw, -200);
      msHw.adm.outerCount = (Number(msHw.adm.outerCount) || 0) + 3;
      msHw.adm.menialCount = (Number(msHw.adm.menialCount) || 0) + 5;
      v.msg = '👥 Chiêu mộ thành công +3 Ngoại môn & +5 Tạp dịch (-200 LT)!';
    } else if (op === 'set_worker' && args.off && args.kind) {
      var msSw = syncSectCore(r, v), stW = workerStats(msSw, v);
      var hwS = v.hallWorkers[args.off] || (v.hallWorkers[args.off] = { ngoai: 0, tap: 0 });
      var dW = Number(args.delta) || 0;
      if (args.kind === 'ngoai') {
        if (dW > 0 && stW.freeN <= 0) { v.msg = '🔒 Đã hết Ngoại môn nhàn rỗi!'; return 'khong_tick'; }
        hwS.ngoai = Math.max(0, hwS.ngoai + dW);
      } else if (args.kind === 'tap') {
        if (dW > 0 && stW.freeT <= 0) { v.msg = '🔒 Đã hết Tạp dịch nhàn rỗi!'; return 'khong_tick'; }
        hwS.tap = Math.max(0, hwS.tap + dW);
      }
      v.msg = '🏯 Đã điều động nhân công tại ' + (HALL_DEF[args.off] || args.off) + '!';
        } else if (op === 'set_policy' && args.k) {
      var actP = mod('admin/actions'), errP = actP ? call(actP, 'doSetPolicy', ctx, args.k, Number(args.lv) || 0, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errP ? ('🔒 ' + errP) : '📜 Đã ban hành Chính Sách Tông Môn!';
    } else if (op === 'set_focus' && args.wid && args.fk) {
      var actF = mod('admin/actions'), errF = actF ? call(actF, 'doSetFocus', ctx, args.wid, args.fk, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errF ? ('🔒 ' + errF) : '🧭 Đã chuyển Định Hướng Công Trình!';
    } else if (op === 'endow' && args.id) {
      var actE = mod('admin/actions'), errE = actE ? call(actE, 'doEndow', ctx, args.id, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errE ? ('🔒 ' + errE) : '🗡 Đã cúng dường Trấn Tông Chi Bảo!';
    } else if (op === 'set_sig' && args.id) {
      var actS = mod('admin/actions'), errS = actS ? call(actS, 'doSetSignature', ctx, args.id, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errS ? ('🔒 ' + errS) : '👑 Đã sắc phong Trấn Phái Chí Bảo!';
    } else if (op === 'send_envoy' && args.fid && args.aim && args.nid) {
      var actEn = mod('admin/actions'), errEn = actEn ? call(actEn, 'doSendEnvoy', ctx, args.fid, args.aim, args.nid, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errEn ? ('🔒 ' + errEn) : '🕊 Đã phái Sứ Giả lên đường ngoại giao!';
    } else if (op === 'invite_guest' && args.id) {
      if (laNpcChinhGoc(args.id, n)) { v.msg = '🔒 Đây là nhân vật cốt truyện đặc biệt, không thể mời!'; return 'khong_tick'; }
      var actG = mod('admin/actions'), errG = actG ? call(actG, 'doInviteGuest', ctx, args.id, Number(args.pay) || 1, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errG ? ('🔒 ' + errG) : '🧙 Đã gửi thiệp mời Khách Khanh tọa trấn!';
    } else if (op === 'dismiss_guest' && args.id) {
      var actDg = mod('admin/actions'), errDg = actDg ? call(actDg, 'doDismissGuest', ctx, args.id, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errDg ? ('🔒 ' + errDg) : '🍃 Đã lễ tạ tiễn Khách Khanh rời sơn môn.';
    } else if (op === 'demand_sub' && args.fid) {
      var actDs = mod('admin/actions'), errDs = actDs ? call(actDs, 'doDemandSubmission', ctx, args.fid, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errDs ? ('🔒 ' + errDs) : '⚔ Đã phát chiếu thư chiêu hàng chư hầu!';
    } else if (op === 'vassal_act' && args.fid) {
      var actV = mod('admin/actions'), errV = actV ? (args.sub === 'gift' ? call(actV, 'doGiftVassal', ctx, args.fid, false) : call(actV, 'doSetTribute', ctx, args.fid, Number(args.lv) || 1, false)) : 'Lỗi';
      syncSectCore(r, v); v.msg = errV ? ('🔒 ' + errV) : '🏯 Đã cập nhật chính sách Chư Hầu!';
    } else if (op === 'expel' && args.id) {
      var actEx = mod('admin/actions'), errEx = actEx ? call(actEx, 'doExpel', ctx, args.id, false) : 'Lỗi';
      syncSectCore(r, v); v.msg = errEx ? ('🔒 ' + errEx) : '⚖ Đã trục xuất khỏi sơn môn!';
    } else if (op === 'set_tb') {
      var kwTb = String(args.kw || '').trim().toLowerCase();
      if (!kwTb) { v.targetId = ''; v.targetTen = ''; v.msg = '✖ Đã hủy mục tiêu Tầm Bảo.'; return 'khong_tick'; }
      var itTb = TT && TT.content && TT.content.items ? Array.from(TT.content.items.values()).find(function (x) {
        return x && x.loai !== 'lenh_bai' && ((x.ten && x.ten.toLowerCase().indexOf(kwTb) !== -1) || (x.id && x.id.toLowerCase().indexOf(kwTb) !== -1));
      }) : null;
      if (!itTb) { v.msg = '🔒 Không tìm thấy vật phẩm khớp từ khóa "' + args.kw + '"!'; return 'khong_tick'; }
      v.targetId = itTb.id; v.targetTen = itTb.ten || tenVat(itTb.id);
      v.msg = '🎯 Đã đặt mục tiêu Tầm Bảo: [' + v.targetTen + ']!';
    } else if (op === 'tuyen_do') {
      var msTd = syncSectCore(r, v), yrTd = Math.floor(Number(r.nam) || 1000);
      if (!msTd) { v.msg = '🔒 Cần lập tông môn trước!'; return 'khong_tick'; }
      if (v.lastTd && yrTd - v.lastTd < 10) { v.msg = '⏳ Còn ' + (10 - (yrTd - v.lastTd)) + ' năm nữa mới mở lại đại hội Tuyển Đồ!'; return 'khong_tick'; }
      if (s.treasury < 1000) { v.msg = '🔒 Ngân khố cần 1.000 LT tổ chức Tuyển Đồ!'; return 'khong_tick'; }
      addTreasury(r, v, msTd, -1000); v.lastTd = yrTd;
      var poolTd = quetThienTaiXuatThe(r, v, msTd), soTuyen = Math.min(3, poolTd.length), tenTuyen = new Array();
      for (var ti = 0; ti < soTuyen; ti++) {
        var cTd = poolTd[ti], npcTd = r.npc && r.npc[cTd.id];
        if (!alive(npcTd)) continue;
        call(mod('world/faction'), 'placeInFaction', ctx, cTd.id, msTd.key, 'inner_disciple');
        npcTd.theLuc = msTd.key; npcTd.haoCam = Math.max(80, Number(npcTd.haoCam) || 0);
        if (s.slot) { npcTd.oHienTai = s.slot; npcTd.noiGap = s.slot; }
        tenTuyen.push(nm(npcTd));
      }
      syncSectCore(r, v); addPrestige(r, v, msTd, 2 * tenTuyen.length);
      var mTd = tenTuyen.length ? ('🏮 Khai mở Sơn Môn Tuyển Đồ (-1.000 LT): Thu nhận ' + tenTuyen.length + ' đệ tử mới (' + tenTuyen.join(', ') + ')!') : '🏮 Khai mở Sơn Môn Tuyển Đồ (-1.000 LT) nhưng chưa gặp thiên tài phù hợp.';
      news(v, mTd, s.slot); v.msg = mTd;
    } else if (op === 'dai_bi') {
      var msDb = syncSectCore(r, v), yrDb = Math.floor(Number(r.nam) || 1000);
      if (!msDb || v.members.length < 2) { v.msg = '🔒 Cần ít nhất 2 đệ tử trong tông để mở Đại Bỉ!'; return 'khong_tick'; }
      if (v.lastDb && yrDb - v.lastDb < 10) { v.msg = '⏳ Còn ' + (10 - (yrDb - v.lastDb)) + ' năm nữa mới tới kỳ Đại Bỉ tiếp theo!'; return 'khong_tick'; }
      if (s.treasury < 1500) { v.msg = '🔒 Ngân khố cần 1.500 LT làm phần thưởng Đại Bỉ!'; return 'khong_tick'; }
      addTreasury(r, v, msDb, -1500); v.lastDb = yrDb;
      var top3 = v.members.filter(function (id) { return alive(r.npc && r.npc[id]); }).sort(function (a, b) {
        var na = r.npc[a], nb = r.npc[b];
        return ((nb.canhGioi || 0) * 1000 + (nb.tuVi || 0)) - ((na.canhGioi || 0) * 1000 + (na.tuVi || 0));
      }).slice(0, 3);
      top3.forEach(function (id, idx) {
        var nTop = r.npc[id];
        nTop.tuVi = (Number(nTop.tuVi) || 0) + (3 - idx) * 60;
        nTop.haoCam = Math.min(100, (Number(nTop.haoCam) || 0) + 10);
        advanceNpcCult(Object.assign({}, ctx, { readOnly: false }), r, v, id, Math.random);
      });
      v.biCanhTop3 = top3.slice(); addPrestige(r, v, msDb, 5);
      var mDb = '⚔ Đại Bỉ Tông Môn hạ màn (-1.500 LT)! Top 3: ' + top3.map(function (id) { return nm(r.npc[id]); }).join(', ') + ' — Đã mở khóa Bí Cảnh Tông Môn!';
      news(v, mDb, s.slot); v.msg = mDb;
    } else if (op === 'watch') { v.msg = watchFight(ctx, r); }
    return 'khong_tick';
  }
          var U = { open: false, tab: 0, cg: 2, sel: {}, mini: false }, root = null, fab = null, miniBar = null, body = null, tabsEl = null, statEl = null;
    function sectHoldCap(tier, v) {
    var base = (new Array(0, 2, 4, 7, 11, 16))[Math.min(5, Math.max(1, Number(tier) || 1))] || 2;
    var subCnt = (v && Array.isArray(v.clans)) ? v.clans.filter(function (c) { return c && c.isSect; }).length : 0;
    return base + subCnt;
  }
  function tierReq(t) {
    var map = {
      1: { ten: 'Tông Môn', gTier: 'tong_mon', lt: 5000, pw: 50, fm: 30, mb: 5, el: 1 },
      2: { ten: 'Đại Tông Môn', gTier: 'dai_tong_mon', lt: 15000, pw: 100, fm: 55, mb: 8, el: 2 },
      3: { ten: 'Thánh Địa', gTier: 'dai_tong_mon', lt: 35000, pw: 180, fm: 75, mb: 12, el: 4 },
      4: { ten: 'Vô Thượng Tiên Tông', gTier: 'dai_tong_mon', lt: 70000, pw: 300, fm: 90, mb: 16, el: 6 }
    };
    return map[t] || null;
  }
  function ensureFxStyle() {
    if (document.getElementById('vptm-fx-css')) return;
    var st = document.createElement('style'); st.id = 'vptm-fx-css';
    st.textContent = '@keyframes vptmSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}@keyframes vptmPulse{0%,100%{box-shadow:0 0 12px rgba(251,191,36,.45),0 6px 16px rgba(0,0,0,.75)}50%{box-shadow:0 0 24px rgba(251,191,36,.9),0 6px 20px rgba(180,83,9,.85)}}@keyframes vptmBurst{0%{opacity:0;transform:scale(.72)}18%{opacity:1;transform:scale(1.03)}82%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.06)}}@keyframes vptmMote{0%{transform:translateY(24px) scale(.6);opacity:0}40%{opacity:1}100%{transform:translateY(-65px) scale(1.2);opacity:0}}';
    document.head.appendChild(st);
  }
  function playFx(tit, sub) {
    if (!document.body) return; ensureFxStyle();
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483600;pointer-events:none;display:grid;place-items:center;background:radial-gradient(circle,rgba(251,191,36,.24),rgba(69,10,10,.45) 70%,transparent);animation:vptmBurst 2.4s ease-out forwards;', '');
    var box = el('div', 'position:relative;padding:16px 22px;border-radius:14px;border:2px solid #fde047;background:linear-gradient(180deg,rgba(127,29,29,.95),rgba(41,6,6,.96));box-shadow:0 0 36px rgba(251,191,36,.85),inset 0 0 16px rgba(253,224,71,.35);text-align:center;color:#fef9c3;max-width:86vw;', '');
    box.append(el('div', 'font-size:15px;font-weight:900;letter-spacing:.6px;color:#fde047;text-shadow:0 2px 8px rgba(0,0,0,.8);', tit), el('div', 'font-size:11.5px;margin-top:4px;color:#fef3c7;', sub || ''));
    for (var i = 0; i < 14; i++) {
      var m = el('span', 'position:absolute;width:6px;height:6px;border-radius:50%;background:#fde047;box-shadow:0 0 8px #fbbf24;left:' + (8 + i * 6) + '%;bottom:10px;animation:vptmMote ' + (1.2 + (i % 5) * 0.25) + 's ease-out ' + ((i % 4) * 0.12) + 's forwards;', '');
      box.appendChild(m);
    }
    ov.appendChild(box); document.body.appendChild(ov);
    setTimeout(function () { if (ov && ov.parentNode) ov.remove(); }, 2500);
  }
  function el(t, css, txt) { var e = document.createElement(t); if (css) e.style.cssText = css; if (txt !== undefined) e.textContent = txt; return e; }
  function b(txt, fn, pri) { var bt = el('button', 'padding:6px 8px;border:1px solid ' + (pri ? '#d4af37' : '#8c6239') + ';border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;touch-action:manipulation;box-shadow:0 1px 3px rgba(0,0,0,.15);background:' + (pri ? 'linear-gradient(180deg,#8a2b1d,#5c160e);color:#fef3c7;' : 'rgba(255,250,240,.92);color:#5c160e;'), txt); bt.onclick = function () { fn(); }; return bt; }
  function card(tit, sub, actEl) {
    var c = el('div', 'padding:8px 9px;background:rgba(247,238,220,.88);border:1px solid #cbbd9f;border-left:3.5px solid #7a1f1a;border-radius:7px;display:flex;justify-content:space-between;align-items:center;gap:6px;box-shadow:0 2px 6px rgba(43,29,18,.08);', '');
    var inf = el('div', 'flex:1;min-width:0;display:grid;gap:2px;', '');
    inf.append(el('div', 'font-weight:700;color:#4a1c15;font-size:11.5px;', tit));
    if (sub) inf.append(el('div', 'color:#5c4b37;font-size:10.5px;line-height:1.35;', sub));
    c.append(inf); if (actEl) c.append(actEl); return c;
  }
  function updateHudBadges() {
    var r = TT && TT.state && TT.state().run; if (!r || !r.nhanVat) return;
    var v = V(r), ms = mySect(r), al = getAlerts(r, v, ms);
    if (fab) fab.innerHTML = FAB_SVG + (al ? ('<span style="position:absolute;top:-4px;right:-4px;min-width:16px;height:16px;padding:0 4px;border-radius:99px;background:#dc2626;color:#fff;font-size:10px;font-weight:800;border:1.5px solid #fef3c7;display:grid;place-items:center;">' + al + '</span>') : '');
    if (miniBar) {
      miniBar.style.display = (U.mini && v.sect.founded) ? 'flex' : 'none';
      if (U.mini && v.sect.founded) miniBar.innerHTML = '<span style="font-weight:700;color:#fde68a;">⛩️ ' + v.sect.name + ' (' + '★'.repeat(v.sect.tier) + ')</span><span>💰 ' + fmt(v.sect.treasury) + '</span><span>⚔ ' + fmt(v.sect.power) + '</span>' + (al ? ('<span style="color:#fca5a5;font-weight:700;">🔔 ' + al + '</span>') : '');
    }
  }
  function act(args) { if (TT && TT.game && TT.game.modAction) TT.game.modAction(MOD_ID, 'vptm_act', args); render(); }
  function render() {
    if (!root) return; updateHudBadges(); root.style.display = U.open ? 'flex' : 'none'; if (!U.open) return;
    tabsEl.innerHTML = ''; statEl.innerHTML = ''; body.innerHTML = '';
        var r = TT && TT.state && TT.state().run; if (!r || !r.nhanVat) { body.appendChild(el('div', 'text-align:center;padding:12px;color:#5c4b37;', 'Hãy vào kiếp tu luyện trước.')); return; }
    var v = V(r), ms = syncSectCore(r, v), s = v.sect, nv = r.nhanVat, soYc = v.reqs.filter(function (x) { return x && x.chuaXem; }).length;
    new Array('🏛 Nghị Sự', soYc ? ('🏯 Đường (' + soYc + ')') : '🏯 Đường Khẩu', '⚖ Chấp Pháp', '📦 Bảo Khố', '🌍 Thế Lực').forEach(function (t, i) {
      var tb = b(t, function () { if (i === 1 && soYc) v.reqs.forEach(function (x) { x.chuaXem = false; }); U.tab = i; render(); }, U.tab === i); tb.style.flex = '1'; tb.style.padding = '5px 1px'; tb.style.fontSize = '9.8px'; tabsEl.appendChild(tb);
    });
    new Array(new Array('💰 Hành Trang', fmt(nv.linhThach || 0) + ' LT'), new Array('🏛 Ngân Khố', s.founded ? (fmt(s.treasury) + ' LT') : 'Chưa lập'), new Array('⚡ Đột Phá / Đệ Tử', '+' + Math.round(v.buff * 100) + '% · ' + v.members.length + ' người')).forEach(function (st) {
      var bx = el('div', 'padding:3px 4px;background:rgba(255,255,255,.08);border:1px solid rgba(212,175,55,.35);border-radius:5px;text-align:center;', '');
      bx.append(el('div', 'font-size:9px;color:#fcd34d;', st[0]), el('div', 'font-weight:700;font-size:10.5px;color:#fff;', st[1])); statEl.appendChild(bx);
    });
    if (v.msg) body.appendChild(el('div', 'padding:6px 8px;background:rgba(254,243,199,.95);border:1px solid #d97706;border-left:4px solid #b45309;border-radius:5px;font-size:11px;color:#78350f;', '❖ ' + v.msg));
    if (U.tab === 0) {
      if (!s.founded) {
                var inp = el('input', 'padding:7px;border:1px solid #b45309;border-radius:6px;width:100%;box-sizing:border-box;background:rgba(255,255,255,.92);font-size:12px;'); inp.placeholder = 'Nhập danh hiệu Tông Môn của bạn...';
        var rSc = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;', '');
        rSc.append(b('🔍 Quét Toàn Bản Đồ', function () { act({ op: 'scan' }); }, true), b(U.sortRich ? '👑 Đang xếp: Giàu Nhất' : '📍 Đang xếp: Gần → Xa', function () { U.sortRich = !U.sortRich; render(); }, false));
        body.append(card('🏮 Khai Sơn Lập Phái', 'Vị trí: ' + tenDat(r, r.viTri) + '. Quét toàn bản đồ & xếp từ gần đến xa.', null), inp, rSc);
        var fmtYr = function (y) { if (!y) return 'Tại chỗ'; if (y < 1) return Math.max(1, Math.round(y * 12)) + ' tháng'; var a = Math.floor(y), m = Math.round((y - a) * 12); return a + ' năm' + (m ? (' ' + m + 'th') : ''); };
        v.scan.slice().sort(function (a, b) { return U.sortRich ? (b.score - a.score) : ((a.dist - b.dist) || (b.score - a.score)); }).slice(0, 30).forEach(function (x, i) {
          var bg = el('div', 'display:flex;gap:4px;', '');
          bg.append(b('📍 Tới', function () { U.open = false; render(); if (TT && TT.hud && TT.hud.setState) TT.hud.setState(function (st) { return { bayToi: { slot: x.slot, n: ((st && st.bayToi && st.bayToi.n) || 0) + 1 }, guide: { slot: x.slot, label: x.ten } }; }); }), b('Khai Phái', function () { act({ op: 'found', slot: x.slot, name: inp.value }); }, true));
                    var rtLbl = x.rt === 'cave' ? 'Động phủ' : (x.rt === 'ruin' ? 'Phế tích' : 'Đất hoang');
          var sub = '📏 ' + fmt(x.dist) + ' dặm (' + fmtYr(x.yr) + ') · 🌬 Linh khí: ' + x.qi + ' · 💰 Phí: ' + fmt(x.cost || 0) + ' LT (' + rtLbl + ')' + ((x.sn && x.sn.length) ? ('\n💎 Sản nghiệp (+' + x.inc + ' LT/năm): ' + x.sn.join(', ')) : '');
          body.appendChild(card('#' + (i + 1) + (x.isTd ? ' 👑 ' : ' ⛰ ') + x.ten, sub, bg));
        });
      } else {
        var q = CHAP[v.quest.ch - 1];
                var hqQuoc = QUOC_5.filter(function (q) { return ms && getProtector(r, q) === ms.key; }).map(function (q) { return TEN_QUOC[q]; });
                var subT = 'Thế lực: ' + fmt(Math.round(s.power)) + ' · Phòng thủ: ' + fmt(Math.round(s.def)) + ' · Uy danh: ' + fmt(Math.round(s.fame)) + (hqQuoc.length ? (' · 👑 Hộ Quốc: ' + hqQuoc.join(', ')) : '');
                var rTop = el('div', 'display:flex;flex-direction:column;gap:4px;', '');
        rTop.append(b(U.mini ? '📊 Mini HUD: BẬT' : '📊 Mini HUD: TẮT', function () { U.mini = !U.mini; render(); }, U.mini), b('✏️ Đổi Tên', function () { var t = prompt('Nhập tên mới cho Tông Môn:', s.name); if (t && t.trim()) act({ op: 'rename', name: t.trim() }); }));
        body.appendChild(card('⛩️ ' + s.name + ' (' + '★'.repeat(s.tier) + ')', subT, rTop));
                var rqNext = tierReq(s.tier), okUp = rqNext && s.treasury >= rqNext.lt && Math.round(s.power) >= rqNext.pw && Math.round(s.fame) >= rqNext.fm && v.members.length >= rqNext.mb && v.staff.truongLao.length >= rqNext.el;
        var rAct = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
        rAct.append(b('💰 Nạp 1k LT', function () { act({ op: 'deposit', amt: 1000 }); }), b('📦 Rút 1k LT', function () { act({ op: 'withdraw', amt: 1000 }); }), b(rqNext ? ('⬆ Lên ' + (s.tier + 1) + '★') : '👑 Đỉnh Phong', function () { act({ op: 'upgrade' }); }, Boolean(okUp)));
        body.append(rAct);
        if (rqNext) body.appendChild(card('🏯 Điều Kiện Thăng Phẩm ' + (s.tier + 1) + '★ · ' + rqNext.ten, 'Ngân khố: ' + fmt(rqNext.lt) + ' LT · Thế lực ≥ ' + rqNext.pw + ' · Uy danh ≥ ' + rqNext.fm + ' · Đệ tử ≥ ' + rqNext.mb + ' · Trưởng Lão ≥ ' + rqNext.el + '\n✨ Hiệu ứng: Mở khóa trần công trình, +15 Thế lực, +10 Phòng thủ, +8 Uy danh, +1% Đột phá.', null));
                if (v.tauKhan) {
          var rTk = el('div', 'display:grid;grid-template-columns:repeat(2,1fr);gap:4px;', '');
          rTk.append(b('⚔ Bảo Vệ (-8 UD · +3k)', function () { act({ op: 'tau_khan', chon: 'bao_ve' }); }, true), b('⚖ Trục Xuất (+10 UD)', function () { act({ op: 'tau_khan', chon: 'truc_xuat' }); }), b('💰 Hòa Giải (-2k · +3 UD)', function () { act({ op: 'tau_khan', chon: 'hoa_giai' }); }), b('✖ Bỏ Qua', function () { act({ op: 'tau_khan', chon: 'bo_qua' }); }));
          body.append(card('🚨 TẤU CHƯƠNG KHẨN', v.tauKhan.tieuDe, null), rTk);
        }
        var yrYtUi = Math.floor(Number(r.nam) || 1000), daYt = v.lastYt === yrYtUi;
        body.append(card('🎉 Yến Tiệc Luận Đạo Toàn Tông', daYt ? 'Năm nay đã mở tiệc gắn kết đồng môn rồi.' : 'Chi 500 LT mở tiệc, cộng +15♥ hảo cảm cho toàn bộ thành viên trong tông.', b(daYt ? '✓ Đã Mở Năm Nay' : '🎉 Mở Tiệc (500 LT)', function () { if (!daYt) act({ op: 'yen_tiec' }); }, !daYt)));
        if (q) body.appendChild(card('📜 ' + q.t, q.d + ' (Thưởng: ' + fmt(q.stone) + ' LT, ' + fmt(q.exp) + ' Tu vi)', b(questOk(v) ? '⚡ Lĩnh Thưởng' : '🔒 Chưa Đạt', function () { act({ op: 'claim' }); }, questOk(v))));
        if (ms) {
          var aco = mod('admin/council'), cv = aco ? call(aco, 'councilView', TT.game.readCtx(), ms.key) : null;
          if (Array.isArray(cv) && cv.length) cv.forEach(function (m, mIdx) {
            var chRow = el('div', 'display:flex;gap:4px;flex-wrap:wrap;', '');
            (m.choices || new Array()).forEach(function (ch, ci) { chRow.append(b(ch.label || ('Phương án ' + (ci + 1)), function () { act({ op: 'matter', idx: m.index != null ? m.index : mIdx, ci: ci }); }, ci === 0)); });
            body.appendChild(card('📜 [Tông Vụ Gốc] ' + (m.title || 'Sự vụ nghị sự'), m.text || '', chRow));
          });
                    var vwP = mod('admin/view'), polList = vwP ? call(vwP, 'policyViews', ms.adm) : null;
          if (Array.isArray(polList) && polList.length) {
            body.append(card('📜 Chính Sách Tông Môn', 'Điều chỉnh bổng lộc, tuyển đồ, tông quy, tàng kinh các & vật tư.', null));
            polList.forEach(function (pl) {
              var rPl = el('div', 'display:flex;gap:3px;flex-wrap:wrap;', '');
              (pl.levels || new Array()).forEach(function (lvO, idx) {
                rPl.append(b(lvO.label || ('Mức ' + idx), function () { act({ op: 'set_policy', k: pl.id, lv: idx }); }, pl.level === idx));
              });
              body.append(card('• ' + (pl.name || pl.id), pl.note || '', rPl));
            });
          }
          var endM = mod('admin/endow'), eView = endM ? call(endM, 'endowView', TT.game.readCtx(), ms.key, ms.adm) : null;
          var ePick = vwP ? call(vwP, 'endowPicker', TT.game.readCtx(), false) : new Array();
          if (eView || (Array.isArray(ePick) && ePick.length)) {
            var rEnd = el('div', 'display:flex;gap:4px;align-items:center;', '');
            if (Array.isArray(ePick) && ePick.length) {
              var selE = el('select', 'padding:4px;border:1px solid #8c6239;border-radius:4px;font-size:10.5px;background:#fffaf0;max-width:130px;');
              ePick.forEach(function (itE) { var idE = typeof itE === 'string' ? itE : itE.id; var o = el('option', '', tenVat(idE)); o.value = idE; selE.append(o); });
              rEnd.append(selE, b('🗡 Cúng', function () { if (selE.value) act({ op: 'endow', id: selE.value }); }, true));
            }
            var curEnd = (eView && Array.isArray(eView.items)) ? eView.items : new Array();
            body.append(card('🗡 Trấn Tông Chi Bảo (' + curEnd.length + ')', curEnd.length ? curEnd.map(function (x) { return (x.name || tenVat(x.id)) + (x.signature ? ' [Chí Bảo]' : ''); }).join(', ') : 'Cúng công pháp/pháp khí hiếm làm bảo vật trấn phái.', rEnd));
            curEnd.forEach(function (x) {
              body.append(card('✨ ' + (x.name || tenVat(x.id)), x.signature ? '👑 Đang làm Trấn Phái Chí Bảo' : 'Bảo vật tàng trữ trong Tông Môn', b(x.signature ? 'Gỡ Chí Bảo' : '👑 Phong Chí Bảo', function () { act({ op: 'set_sig', id: x.id }); }, !x.signature)));
            });
          }
          body.append(b(v.autoBuild ? '🏛 Auto Nâng Cấp Công Trình: BẬT' : '🏛 Auto Nâng Cấp Công Trình: TẮT', function () { act({ op: 'toggle_auto', k: 'build' }); }, v.autoBuild));
          var aw = mod('admin/works');
                    var focM = mod('admin/focus');
          WORK_IDS.forEach(function (wid) {
            var lvW = (ms.adm.works && ms.adm.works[wid] && ms.adm.works[wid].level) || 0, wNm = (aw && aw.WORK_NAME && aw.WORK_NAME[wid]) || wid;
            var blkW = aw ? call(aw, 'buildBlock', TT.game.readCtx(), ms.key, ms.adm, wid) : null;
            var isMax = blkW === 'Đã đủ cấp' || lvW >= 5, wCost = aw ? Number(call(aw, 'workCost', TT.game.readCtx(), ms.key, ms.adm, wid, lvW + 1)) || 0 : 0;
            var fTbl = (lvW >= 2 && focM) ? (call(focM, 'focusTable', ms.adm, wid) || {}) : {}, fKeys = Object.keys(fTbl);
            var curF = focM ? call(focM, 'activeFocus', ms.adm, wid) : '', colW = el('div', 'display:flex;flex-direction:column;gap:3px;align-items:flex-end;', '');
            if (!isMax) colW.append(b('⬆ Nâng', function () { act({ op: 'build_work', wid: wid }); }, s.treasury >= wCost));
            if (fKeys.length) {
              var selF = el('select', 'padding:3px;border:1px solid #8c6239;border-radius:4px;font-size:10px;background:#fffaf0;');
              selF.append(el('option', '', curF ? ('🧭 ' + call(focM, 'focusName', ms.adm, curF)) : '-- Định hướng --'));
              fKeys.forEach(function (fk) { var o = el('option', '', call(focM, 'focusName', ms.adm, fk)); o.value = fk; selF.append(o); });
              selF.onchange = function () { if (selF.value) act({ op: 'set_focus', wid: wid, fk: selF.value }); };
              colW.append(selF);
            }
            var subW = (isMax ? '✅ Đã đạt cấp tối đa hiện tại' : ('Chi phí nâng cấp: ' + fmt(wCost) + ' LT')) + (curF ? (' · 🧭 Hướng: ' + call(focM, 'focusName', ms.adm, curF)) : '');
            body.appendChild(card('🏗 ' + wNm + ' (Cấp ' + lvW + ')', subW, colW.children.length ? colW : null));
          });
        }
      }
    }
            else if (U.tab === 1) {
            var sub1 = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;', '');
      sub1.append(b('🏛 Lục Đường Khẩu', function () { U.s1 = 0; render(); }, !U.s1), b('👥 Đệ Tử & Tuyển Đồ (' + v.members.length + ')', function () { U.s1 = 1; render(); }, U.s1 === 1));
      body.append(sub1);
            if (!U.s1) {
        var wsUi = workerStats(ms, v);
        var rTop1 = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;', '');
        rTop1.append(b('⚡ Auto Đường Chủ', function () { act({ op: 'auto_office' }); }, true), b('➕ Chiêu Nhân Công (200)', function () { act({ op: 'hire_worker' }); }));
        body.append(rTop1, card('👥 Quỹ Nhân Lực Tông Môn', 'Ngoại môn rảnh: ' + wsUi.freeN + '/' + wsUi.totN + ' · Tạp dịch rảnh: ' + wsUi.freeT + '/' + wsUi.totT + ' · Sản lượng: +' + (wsUi.usedN * 8 + wsUi.usedT * 4) + ' LT/năm', null));
                if (v.reqs.length) {
          var subReq = v.reqs.slice(0, 4).map(function (rq) { return '• [' + rq.ngheTen + '] ' + rq.npcTen + ' cần: ' + rq.lyDo; }).join('\n') + (v.reqs.length > 4 ? ('\n...và ' + (v.reqs.length - 4) + ' yêu cầu khác') : '');
          body.appendChild(card('📢 Yêu Cầu Thu Mua (' + v.reqs.length + ' · Tự động giao đệ tử đi mua)', subReq, b('✖ Xóa', function () { v.reqs = new Array(); render(); })));
        }
        var aofUi = mod('admin/office');
        OFFICE_IDS.forEach(function (oid) {
          var holderId = (ms && ms.adm.offices && ms.adm.offices[oid]) || '', hNpc = holderId && r.npc && r.npc[holderId];
          var cands = (ms && aofUi && aofUi.officeCandidates) ? (call(aofUi, 'officeCandidates', TT.game.readCtx(), ms.key, oid) || new Array()) : new Array();
          var hw = v.hallWorkers[oid] || { ngoai: 0, tap: 0 };
          var colR = el('div', 'display:flex;flex-direction:column;gap:4px;align-items:flex-end;', '');
          var selD = el('select', 'padding:4px;border:1px solid #8c6239;border-radius:4px;font-size:10.5px;background:#fffaf0;');
          selD.append(el('option', '', hNpc ? ('Đường Chủ: ' + nm(hNpc)) : (cands.length ? '-- Chọn Đường Chủ --' : '-- Cần Trúc Cơ --')));
          cands.forEach(function (mid) { if (r.npc && r.npc[mid]) { var o = el('option', '', nm(r.npc[mid]) + ' (' + cgTen(r.npc[mid].canhGioi) + ')'); o.value = mid; selD.append(o); } });
          selD.onchange = function () { if (selD.value) act({ op: 'office', off: oid, id: selD.value }); };
          var rW = el('div', 'display:flex;gap:3px;', '');
          rW.append(b('-N', function () { act({ op: 'set_worker', off: oid, kind: 'ngoai', delta: -1 }); }), b('+Ngoại', function () { act({ op: 'set_worker', off: oid, kind: 'ngoai', delta: 1 }); }, wsUi.freeN > 0), b('-T', function () { act({ op: 'set_worker', off: oid, kind: 'tap', delta: -1 }); }), b('+Tạp', function () { act({ op: 'set_worker', off: oid, kind: 'tap', delta: 1 }); }, wsUi.freeT > 0));
          colR.append(selD, rW);
          var ngInfo = (hNpc && BAC_TEN[oid]) ? (v.craftNghe[holderId] && v.craftNghe[holderId][oid]) : null;
          var ngTxt = ngInfo ? (' · 🎖 ' + BAC_TEN[oid][ngInfo.bac] + ' (EXP ' + ngInfo.exp + ')') : '';
          var subH = (hNpc ? ('Đường chủ: ' + nm(hNpc) + ' (' + cgTen(hNpc.canhGioi) + ')' + ngTxt) : 'Đang khuyết Đường Chủ') + '\n👷 Nhân công: ' + hw.ngoai + ' Ngoại môn · ' + hw.tap + ' Tạp dịch (+' + (hw.ngoai * 8 + hw.tap * 4) + ' LT/năm)';
          body.appendChild(card(HALL_DEF[oid], subH, colR));
        });
      }
         else {
        var yrUi = Math.floor(Number(r.nam) || 1000), cTd = v.lastTd ? Math.max(0, 10 - (yrUi - v.lastTd)) : 0, cDb = v.lastDb ? Math.max(0, 10 - (yrUi - v.lastDb)) : 0;
        var rDh = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
        rDh.append(b('🔍 Tìm Thiên Tài', function () { act({ op: 'scout' }); }, true), b(cTd ? ('⏳ Tuyển (' + cTd + 'n)') : '🏮 Tuyển Đồ', function () { act({ op: 'tuyen_do' }); }, !cTd), b(cDb ? ('⏳ Đại Bỉ (' + cDb + 'n)') : '⚔ Đại Bỉ', function () { act({ op: 'dai_bi' }); }, !cDb));
        body.append(rDh);
                if (Array.isArray(v.biCanhTop3) && v.biCanhTop3.length) body.append(card('🌌 Bí Cảnh Tông Môn Sẵn Sàng', 'Top 3 Đại Bỉ đã nhận lệnh bài vào Bí Cảnh tu luyện 10 năm.', b('🌌 Khai Mở', function () { act({ op: 'bi_canh' }); }, true)));
        else if (v.biCanh && v.biCanh.open) body.append(card('🌌 Bí Cảnh Đang Mở (Tới năm ' + v.biCanh.until + ')', 'Đệ tử đang bế quan tăng Tu vi & tìm kỳ trân.', null));
        v.scouts.filter(function (x) { var o = r.npc && r.npc[x.id]; return alive(o) && !laNpcChinhGoc(x.id, o) && v.members.indexOf(x.id) === -1 && !o.theLuc; }).forEach(function (x) {
          var o = r.npc[x.id], bac = Number(x.bac) || 1, phiC = (new Array(0, 1000, 3000, 8000))[bac] || 1000, phiE = Math.round(phiC * 0.5);
          var gDu = el('div', 'display:flex;flex-direction:column;gap:3px;', '');
          gDu.append(b('👑 Tự Thuyết (' + fmt(phiC) + ')', function () { act({ op: 'recruit', id: x.id, bac: bac, suGia: 'player' }); }, true));
          if (v.staff.truongLao.length) gDu.append(b('🧙 Phái TL (' + fmt(phiE) + ')', function () { act({ op: 'recruit', id: x.id, bac: bac, suGia: v.staff.truongLao[0] }); }));
          body.appendChild(card('🌟 ' + nm(o) + ' (♥ ' + Math.round(o.haoCam || 0) + ')', cgTen(o.canhGioi, o.tieuCanhGioi) + ' · Tư chất: ' + pcText(o.phamChat), gDu));
        });
                var petM = mod('admin/petition'), acoP = mod('admin/council'), cvP = (ms && acoP) ? call(acoP, 'councilView', TT.game.readCtx(), ms.key) : null;
        var pList = (Array.isArray(cvP) && petM) ? cvP.filter(function (m) { return call(petM, 'isPetition', m); }) : new Array();
        if (pList.length) {
          body.append(card('🙏 Đơn Thỉnh Nguyện Đệ Tử (' + pList.length + ')', 'Đệ tử dâng sớ xin ban đan dược, pháp khí hoặc kết duyên.', null));
          pList.forEach(function (pm, pIdx) {
            var rPm = el('div', 'display:flex;gap:3px;flex-wrap:wrap;', '');
            (pm.choices || new Array()).forEach(function (ch, ci) { rPm.append(b(ch.label || ('Duyệt #' + (ci + 1)), function () { act({ op: 'matter', idx: pm.index != null ? pm.index : pIdx, ci: ci }); }, ci === 0)); });
            body.appendChild(card('📜 ' + (pm.title || 'Thỉnh nguyện'), pm.text || '', rPm));
          });
        }
        var expM = mod('admin/expel'), expList = (ms && expM) ? (call(expM, 'expelCandidates', TT.game.readCtx(), ms.key) || new Array()) : new Array();
        var expIds = new Set(expList.map(function (x) { return typeof x === 'string' ? x : x.id; }));
        v.members.forEach(function (id) {
          var n = r.npc && r.npc[id]; if (!n) return;
          var phiT = 200 * ((Number(n.canhGioi) || 0) + 1), isEld = n.factionRank === 'elder', bg = el('div', 'display:flex;flex-wrap:wrap;gap:3px;justify-content:flex-end;', '');
          if (!isEld) bg.append(b('Trưởng Lão', function () { act({ op: 'appoint', id: id, role: 'truongLao' }); }));
          bg.append(b('+♥ Lễ (200)', function () { act({ op: 'tang_le', id: id }); }), b('⚡ Truyền (' + phiT + ')', function () { act({ op: 'teach', id: id }); }, true));
          if (expIds.has(id)) bg.append(b('⚖ Trục Xuất', function () { act({ op: 'expel', id: id }); }));
          var grLbl = petM ? call(petM, 'grievanceLabel', TT.game.readCtx(), id) : '';
          var voLc = (Number(n.canhGioi) || 0) === 0 && (n.phamChat === 'vo' || (n.spiritRoot && n.spiritRoot.pham === 'vo')) ? ' [Vô Linh Căn]' : '';
          body.appendChild(card(nm(n) + (isEld ? ' [Trưởng Lão]' : '') + ' · ♥ ' + Math.round(n.haoCam || 0) + (grLbl ? (' · ⚠ ' + grLbl) : ''), cgTen(n.canhGioi, n.tieuCanhGioi) + voLc + ' · Tu vi: ' + fmt(n.tuVi || 0) + '/' + nguongTv(n.canhGioi, n.tieuCanhGioi), bg));
        });
      }
    } else if (U.tab === 2) {
      var sl = mod('progress/sect_law'), lv = sl ? call(sl, 'sectLawView', TT.game.readCtx()) : null;
      body.appendChild(b(v.autoLaw ? '⚖ Chấp Pháp Tự Động Xét Án: BẬT' : '⚖ Chấp Pháp Tự Động Xét Án: TẮT', function () { act({ op: 'toggle_auto', k: 'law' }); }, v.autoLaw));
      if (lv && lv.trial) {
        var rAn = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
        ((sl && sl.SENTENCE_NAME) || new Array('Phạt', 'Thụ hình', 'Diện bích', 'Giáng bậc', 'Trục xuất', 'Truy nã')).forEach(function (sn, idx) { rAn.append(b(sn, function () { act({ op: 'verdict', muc: idx + 1 }); }, idx === 0)); });
        body.appendChild(card('🚨 Án Kiện Chờ Chấp Pháp Đường Xét Xử', 'Tội mức ' + (lv.trial.muc || 1) + ' — Chọn hình phạt tuyên án:', null), rAn);
      } else body.appendChild(card('⚖ Chấp Pháp Đường Trang Nghiêm', 'Tông quy giới luật: Nghiêm cấm hại đồng môn, trộm của tông, thông đồng với địch.', null));
      v.lawLogs.slice(0, 12).forEach(function (lg) { body.appendChild(card('📜 Hồ Sơ Chấp Pháp · Năm ' + lg.nam, lg.txt, null)); });
    } else if (U.tab === 3) {
      var rTb = el('div', 'display:grid;grid-template-columns:1fr auto auto;gap:4px;', ''), inpTb = el('input', 'padding:5px;border:1px solid #8c6239;border-radius:5px;font-size:11px;');
      inpTb.placeholder = v.targetTen ? ('Đang Tầm Bảo: ' + v.targetTen) : 'Nhập tên vật liệu cần Tầm Bảo...';
      rTb.append(inpTb, b('🎯 Đặt', function () { act({ op: 'set_tb', kw: inpTb.value }); }, true), b('✖', function () { act({ op: 'set_tb', kw: '' }); }));
      var rH = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;', '');
      rH.append(b('🔍 Phái Lịch Luyện (150 LT/người)', function () { act({ op: 'hunt', kind: 'luyen' }); }, true), b('🔨 Phái Đấu Giá (150 LT/người)', function () { act({ op: 'hunt', kind: 'dau' }); }));
      body.append(rTb, rH);
      if (v.hunts.length) body.appendChild(card('🌀 Đang Xuất Hành (' + v.hunts.length + ')', v.hunts.map(function (h) { return nm(r.npc && r.npc[h.nid]) + ' (' + h.left + 'n)'; }).join(', '), null));
            var mkGrid = function (list, isV) {
        var g = el('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(50px,1fr));gap:4px;padding:6px;background:rgba(232,220,192,.75);border:1px solid #cbbd9f;border-radius:7px;', '');
        var P_CLR = new Array('#8b8b8b', '#8b8b8b', '#2e7d32', '#1565c0', '#6a1b9a', '#ef6c00', '#c62828');
        list.forEach(function (it) {
          var df = TT && TT.content && TT.content.items && TT.content.items.get(it.id), ph = (df && df.pham_cap) || 1, sel = (isV ? U.vSel : U.bSel) === it.id;
          var cell = el('div', 'position:relative;height:50px;border:2px solid ' + (sel ? '#fbbf24' : (P_CLR[ph] || '#8b8b8b')) + ';border-radius:6px;background:#fffbf0;display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;', '');
          var img = el('img', 'width:80%;height:80%;object-fit:contain;pointer-events:none;', ''); img.src = itemImg(it.id);
          img.onerror = function () { this.remove(); cell.append(el('span', 'font-size:8.5px;font-weight:700;text-align:center;color:#4a2511;padding:2px;', tenVat(it.id).slice(0, 7))); };
          cell.append(img, el('span', 'position:absolute;right:2px;bottom:1px;font-size:8.5px;font-weight:700;color:#fff;background:rgba(0,0,0,.72);padding:0 3px;border-radius:3px;', '×' + it.qty));
          cell.onclick = function () { if (isV) U.vSel = it.id; else U.bSel = it.id; render(); }; g.appendChild(cell);
        });
        return g;
      };
      if (!v.vault.length) body.appendChild(card('📦 Bảo Khố Trống', 'Cất bảo vật từ hành trang hoặc đợi Đan/Khí Đường luyện chế.', null));
      else { if (!v.vault.some(function (x) { return x.id === U.vSel; })) U.vSel = v.vault[0].id; var cV = v.vault.find(function (x) { return x.id === U.vSel; }); body.append(mkGrid(v.vault, true), card(tenVat(cV.id) + ' (×' + cV.qty + ')', 'Bảo Khố Tông Môn', b('📦 Rút 1', function () { act({ op: 'take', id: cV.id }); }, true))); }
      var bag = Object.keys(nv.tuiDo || {}).filter(function (k) { return (nv.tuiDo[k] || 0) > 0; }).map(function (k) { return { id: k, qty: nv.tuiDo[k] }; });
      if (bag.length) { if (!bag.some(function (x) { return x.id === U.bSel; })) U.bSel = bag[0].id; var cB = bag.find(function (x) { return x.id === U.bSel; }); body.append(mkGrid(bag, false), card(tenVat(cB.id) + ' (×' + cB.qty + ')', 'Hành trang cá nhân', b('🎁 Cất 1', function () { act({ op: 'put', id: cB.id }); }))); }
      if (v.vaultLogs.length) body.appendChild(card('📜 Nhật Ký Bảo Khố & Nghề Nghiệp (' + v.vaultLogs.length + ')', v.vaultLogs.slice(0, 10).join('\n'), null));
    } else {
               var sub4 = el('div', 'display:grid;grid-template-columns:repeat(6,1fr);gap:2px;', '');
      sub4.append(b('🗺 Địa Bàn', function () { U.s4 = 5; render(); }, U.s4 === 5), b('🏯 Khai Tộc', function () { U.s4 = 0; render(); }, !U.s4), b('🕊 Ngoại Giao', function () { U.s4 = 4; render(); }, U.s4 === 4), b('⚔ Chiến', function () { U.s4 = 3; render(); }, U.s4 === 3), b('🏆 Đại Hội', function () { U.s4 = 1; render(); }, U.s4 === 1), b('📰 Thiên Cơ', function () { U.s4 = 2; render(); }, U.s4 === 2));
      body.append(sub4);
            if (U.s4 === 4 && ms) {
        var ctxNg = TT.game.readCtx(), envM = mod('admin/envoy'), gstM = mod('admin/guest'), vasM = mod('admin/vassal');
        var suGiaId = v.staff.truongLao[0] || v.staff.daiDe || v.members[0] || '';
        body.append(card('🕊 Ngoại Giao Sứ Giả', suGiaId ? ('Sứ giả phụ trách: ' + nm(r.npc && r.npc[suGiaId])) : 'Cần có ít nhất 1 đệ tử để phái đi sứ.', null));
        var flNg = r.factionLive || {}, myK2 = ms.key;
        Object.keys(flNg).filter(function (k) { return k !== myK2 && k.indexOf('royal:') !== 0 && flNg[k] && !flNg[k].clan; }).slice(0, 6).forEach(function (fid) {
          var isVas = vasM && call(vasM, 'isMyVassal', ctxNg, myK2, fid);
          var gNg = el('div', 'display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end;', '');
          if (isVas) {
            gNg.append(b('🎁 Thưởng', function () { act({ op: 'vassal_act', fid: fid, sub: 'gift' }); }), b('Cống Nhẹ', function () { act({ op: 'vassal_act', fid: fid, lv: 0 }); }), b('Cống Vừa', function () { act({ op: 'vassal_act', fid: fid, lv: 1 }); }), b('Cống Nặng', function () { act({ op: 'vassal_act', fid: fid, lv: 2 }); }));
          } else {
            if (suGiaId) gNg.append(b('🤝 Kết Minh', function () { act({ op: 'send_envoy', fid: fid, aim: 'ally', nid: suGiaId }); }, true), b('🕊 Cầu Hòa', function () { act({ op: 'send_envoy', fid: fid, aim: 'peace', nid: suGiaId }); }));
            gNg.append(b('⚔ Chiêu Hàng', function () { act({ op: 'demand_sub', fid: fid }); }));
          }
          body.appendChild(card((isVas ? '👑 [Chư Hầu] ' : '⛩️ ') + fTen(r, v, fid), 'Thực lực: ' + Math.round(Number(flNg[fid].p) || 50), gNg));
        });
        var curG = gstM ? (call(gstM, 'guestsOf', ctxNg, myK2) || new Array()) : new Array();
        var candG = gstM ? (call(gstM, 'guestCandidates', ctxNg, myK2, ms.adm) || new Array()).filter(function (id) { return !laNpcChinhGoc(id, r.npc && r.npc[id]); }).slice(0, 5) : new Array();
        body.append(card('🧙 Khách Khanh Hộ Sơn (' + curG.length + ')', 'Chiêu mộ tán tu cảnh giới cao tọa trấn sơn môn.', null));
        curG.forEach(function (gid) { var gn = r.npc && r.npc[gid]; if (gn) body.appendChild(card('🧙 [Khách Khanh] ' + nm(gn), cgTen(gn.canhGioi), b('🍃 Tiễn Khách', function () { act({ op: 'dismiss_guest', id: gid }); }))); });
        candG.forEach(function (cid) { var cn = r.npc && r.npc[cid]; if (cn) body.appendChild(card('🌟 ' + nm(cn) + ' (♥ ' + Math.round(cn.haoCam || 0) + ')', cgTen(cn.canhGioi), b('📜 Mời Khách', function () { act({ op: 'invite_guest', id: cid, pay: 1 }); }, true))); });
            } else if (U.s4 === 5 && ms) {
        var ctxDb = TT.game.readCtx(), whDb = mod('world/holdings'), ahDb = mod('admin/holding'), hvDb = mod('admin/holding_visit');
                var myHolds = whDb ? (call(whDb, 'holdingsOf', ctxDb, ms.key) || new Array()) : new Array(), capH = sectHoldCap(s.tier, v);
        var yields = ahDb ? (call(ahDb, 'holdingYields', ctxDb, ms.key, ms.adm) || new Array()) : new Array();
        var sLead = el('select', 'padding:4px;border:1px solid #8c6239;border-radius:4px;font-size:10.5px;background:#fffaf0;');
        v.members.forEach(function (mid) { var m = r.npc && r.npc[mid]; if (alive(m)) { var o = el('option', '', 'Tướng: ' + nm(m) + ' (' + cgTen(m.canhGioi) + ')'); o.value = mid; sLead.append(o); } });
        var sOut = el('select', 'padding:4px;border:1px solid #8c6239;border-radius:4px;font-size:10.5px;background:#fffaf0;');
        new Array(0, 10, 20, 30, 50).forEach(function (q) { var o = el('option', '', q + ' Ngoại môn'); o.value = String(q); sOut.append(o); });
        var rSq = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;', ''); rSq.append(sLead, sOut);
        body.append(card('🗺 Lãnh Địa & Sản Nghiệp (' + myHolds.length + '/' + capH + ')', 'Chọn Chủ Tướng + Ngoại môn dẫn theo để chiếm địa bàn của tông khác.', null), rSq);
        myHolds.forEach(function (sl) {
          var yObj = yields.find(function (y) { return y.slot === sl; }), here = r.viTri === sl, gH = el('div', 'display:flex;gap:3px;', '');
          gH.append(b('📍 Tới', function () { U.open = false; render(); if (TT && TT.hud && TT.hud.setState) TT.hud.setState(function (st) { return { bayToi: { slot: sl, n: ((st && st.bayToi && st.bayToi.n) || 0) + 1 } }; }); }));
                    var tenSn = (whDb && call(whDb, 'holdingName', ctxDb, sl)) || tenDat(r, sl);
          body.appendChild(card('💎 ' + tenSn, 'Sản lượng: +' + fmt((yObj && yObj.amount) || 0) + ' LT/năm', gH));
        });
        var freeH = whDb ? (call(whDb, 'claimTargets', ctxDb, ms.key) || new Array()) : new Array();
        freeH.slice(0, 5).forEach(function (sl) { var tFr = (whDb && call(whDb, 'holdingName', ctxDb, sl)) || tenDat(r, sl); body.appendChild(card('⛰ [Vô Chủ] ' + tFr, 'Chi phí khai hoang: ' + fmt(call(ahDb, 'claimCost', ctxDb, ms.key) || 500) + ' LT', b('🚩 Khai Hoang', function () { act({ op: 'claim_hold', slot: sl }); }, true))); });
        Object.keys(r.factionLive || {}).filter(function (k) { return k !== ms.key && k.indexOf('royal:') !== 0; }).slice(0, 8).forEach(function (fid) {
          (whDb ? (call(whDb, 'holdingsOf', ctxDb, fid) || new Array()) : new Array()).slice(0, 2).forEach(function (sl) {
            var tCm = (whDb && call(whDb, 'holdingName', ctxDb, sl)) || tenDat(r, sl);
            body.appendChild(card('⚔ [Cướp Mỏ] ' + tCm, 'Chủ nhân: ' + fTen(r, v, fid) + ' (Cướp xong sẽ kích hoạt thù địch)', b('⚔ Đánh Chiếm (BO5)', function () { act({ op: 'seize_hold', fid: fid, slot: sl, leadId: sLead.value, outer: Number(sOut.value) || 0 }); }, true)));
          });
        });
      } else if (U.s4 === 3) {
        U.wLv = U.wLv || 2; var cfgUi = WAR_LV[U.wLv], rLv = el('div', 'display:grid;grid-template-columns:repeat(2,1fr);gap:4px;', '');
        new Array(1, 2, 3, 4).forEach(function (k) { rLv.append(b('Cấp ' + k + ': ' + WAR_LV[k].ten, function () { U.wLv = k; render(); }, U.wLv === k)); });
        body.append(card('⚔ Chiến Tranh Tông Môn', 'Cấp 1–3: Đấu nhanh BO5 (có tử trận NPC). Cấp 4: Huyết Thù Tử Chiến dài hạn chuẩn gốc!', null), rLv);
        var weM = mod('admin/war_end'), wlM = mod('admin/war_loot'), spV = (ms && weM) ? call(weM, 'spoilsView', TT.game.readCtx(), ms.key) : null, ltV = (ms && wlM) ? call(wlM, 'warLootView', TT.game.readCtx(), ms.adm) : null;
        if (spV && Array.isArray(spV.options)) spV.options.forEach(function (opS, idx) { body.appendChild(card('🏆 Chiến Lợi Phẩm Tử Chiến', opS.label || ('Chiếm ' + tenDat(r, opS.slot)), b('⚡ Thu Hoạch', function () { act({ op: 'war_spoils', val: opS.id != null ? opS.id : idx }); }, true))); });
        if (ltV && Array.isArray(ltV.items)) ltV.items.forEach(function (iid) { body.appendChild(card('📜 Tàng Kinh Các Địch (' + ltV.foe + ')', tenVat(iid), b('🎁 Đoạt Bảo', function () { act({ op: 'war_spoils', sub: 'loot', val: iid }); }, true))); });
        var flW = r.factionLive || {}, myK = ms ? ms.key : '';
        Object.keys(flW).filter(function (k) { return k !== myK && k.indexOf('royal:') !== 0 && flW[k] && !flW[k].clan; }).slice(0, 10).forEach(function (fid) {
          body.appendChild(card('⛩️ ' + fTen(r, v, fid), 'Thực lực: ' + Math.round(Number(flW[fid].p) || 50), b(U.wLv === 4 ? '🔥 Tử Chiến Dài Hạn' : '⚔ Khai Chiến BO5', function () { act({ op: 'sect_war', fid: fid, lv: U.wLv }); }, true)));
        });
        v.warLogs.slice(0, 8).forEach(function (wl) { body.appendChild(card('📜 Chiến Báo Năm ' + wl.nam, wl.tit + '\n' + wl.detail, null)); });
      }
            else if (!U.s4) {
        var inpPt = el('input', 'padding:5px;border:1px solid #8c6239;border-radius:5px;font-size:11px;width:100%;box-sizing:border-box;');
        inpPt.placeholder = 'Tên Phân Tông mới (bỏ trống để tự đặt tên)...';
        body.append(card('⛩️ Khai Lập Phân Tông & Gia Tộc Phụ Thuộc', 'Cử đệ tử Trúc Cơ (CG2+) xuất sơn tìm linh sơn trống lập Phân Tông mới hiện trên bản đồ (-3.000 LT, +1 trần sản nghiệp, rời tông chính & triều cống 5 năm/lần).', null), inpPt);
        v.members.filter(function (id) { var n = r.npc && r.npc[id]; return alive(n) && !laNpcChinhGoc(id, n) && (n.canhGioi || 0) >= 2 && !n._lapGiaToc; }).forEach(function (id) {
          var nPt = r.npc[id], gPt = el('div', 'display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end;', '');
          gPt.append(b('⛩️ Lập Phân Tông (3k)', function () { act({ op: 'found_branch_sect', id: id, name: inpPt.value }); }, true));
          if ((nPt.canhGioi || 0) >= 3) gPt.append(b('🏯 Lập Gia Tộc', function () { act({ op: 'found_clan', id: id }); }));
          body.appendChild(card('🌟 ' + nm(nPt), cgTen(nPt.canhGioi) + ' · Đủ tư cách xuất sơn khai phái', gPt));
        });
        if (!v.clans.length) body.appendChild(card('📜 Chưa Có Phân Tông / Chư Hầu', 'Khi đệ tử đạt Trúc Cơ (CG2+) sẽ có thể cử xuất sơn lập Phân Tông.', null));
        v.clans.forEach(function (cl) {
          var goCl = fSlot(r, v, cl.fid) || cl.slot;
          body.appendChild(card((cl.isSect ? '⛩️ ' : '🏯 ') + cl.ten + (cl.isSect ? ' [Phân Tông]' : ' [Chư Hầu]'), 'Thế lực: ' + fmt(cl.power) + ' · Lập năm ' + cl.nam + ' · Triều cống 5 năm/lần', goCl ? b('📍 Tới', function () { U.open = false; render(); if (TT && TT.hud && TT.hud.setState) TT.hud.setState(function (st) { return { bayToi: { slot: goCl, n: ((st && st.bayToi && st.bayToi.n) || 0) + 1 } }; }); }) : null));
        });
        body.appendChild(card('👑 Ngũ Quốc Hộ Quốc Tông Môn', 'Đạt ≥ 2★ & Thế lực ≥ 80 có thể tranh đoạt ngôi Hộ Quốc Tông Môn (hưởng thuế +2.500 LT mỗi 5 năm).', null));
        QUOC_5.forEach(function (q) {
          var hqId = getProtector(r, q), isMe = ms && hqId === ms.key;
          var hqTen = isMe ? (s.name + ' (Bản Tông)') : (hqId ? fTen(r, v, hqId) : 'Đang bỏ trống');
          body.appendChild(card((isMe ? '👑 ' : '🏛 ') + TEN_QUOC[q], 'Hộ Quốc Tông: ' + hqTen, isMe ? null : b('⚔ Tranh Đoạt', function () { act({ op: 'tranh_ho_quoc', q: q }); }, true)));
        });
      } else if (U.s4 === 1) {
        var rCg = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
        BANDS.forEach(function (bd) { rCg.appendChild(b(bd.n, function () { U.cg = bd.cg; U.sel = {}; render(); }, U.cg === bd.cg)); });
        var rVt = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;', '');
        rVt.append(b('🏆 Ghi Danh Ngay', function () { act({ op: 'regnow', cg: U.cg, ids: Object.keys(U.sel).filter(function (k) { return U.sel[k]; }) }); }, true), b('📜 Đặt Cử Trước', function () { act({ op: 'regpre', cg: U.cg, ids: Object.keys(U.sel).filter(function (k) { return U.sel[k]; }) }); }), b('👁 Quan Chiến', function () { act({ op: 'watch' }); }));
        body.append(card('🏆 Vạn Tông Đại Hội', 'Chọn tối đa 3 đệ tử đúng cảnh giới để cử đi tranh hùng.', null), rCg);
        v.members.filter(function (id) { var n = r.npc && r.npc[id]; return alive(n) && Number(n.canhGioi || 0) === U.cg; }).forEach(function (id) { var n = r.npc[id]; var ck = el('input', 'width:16px;height:16px;accent-color:#7a1f1a;', ''); ck.type = 'checkbox'; ck.checked = Boolean(U.sel[id]); ck.onchange = function () { U.sel[id] = ck.checked; }; body.appendChild(card(nm(n), cgTen(n.canhGioi), ck)); });
        body.append(rVt);
      } else {
        if (!v.news.length) body.appendChild(card('📰 Thiên Cơ Bảng Yên Tĩnh', 'Qua năm các tin tức toàn đại lục sẽ tự động truyền về đây.', null));
        v.news.slice(0, 15).forEach(function (nw) {
          var goSl = fSlot(r, v, nw.slot);
          body.appendChild(card('📰 Thiên Cơ Bảng', nw.txt, goSl ? b('🌀 Tới', function () { U.open = false; render(); if (TT && TT.hud && TT.hud.setState) TT.hud.setState(function (st) { return { bayToi: { slot: goSl, n: ((st && st.bayToi && st.bayToi.n) || 0) + 1 } }; }); }, true) : null));
        });
      }
    }
  }
    function mountFab() {
    if (!document.body) return;
    if (fab && !document.body.contains(fab)) fab = null;
    if (miniBar && !document.body.contains(miniBar)) miniBar = null;
    if (fab) return;
    fab = el('button', 'position:fixed;z-index:2147482200;width:50px;height:50px;padding:0;border-radius:50%;border:2px solid #fbbf24;background:radial-gradient(circle at 30% 30%,#991b1b,#290606);color:#fde68a;display:grid;place-items:center;box-shadow:0 0 14px rgba(251,191,36,.45),0 6px 16px rgba(0,0,0,.75),inset 0 0 0 1.5px #d4af37;touch-action:none;user-select:none;cursor:pointer;', '');
    fab.innerHTML = FAB_SVG;
    if (!miniBar) {
      miniBar = el('div', 'position:fixed;z-index:2147482190;left:50%;transform:translateX(-50%);top:max(6px,env(safe-area-inset-top));padding:4px 10px;border-radius:99px;border:1.5px solid #d4af37;background:rgba(41,29,22,0.88);backdrop-filter:blur(6px);color:#fef3c7;font-size:10.5px;display:none;align-items:center;gap:8px;box-shadow:0 3px 10px rgba(0,0,0,.45);cursor:pointer;', '');
      miniBar.onclick = function () { U.open = true; render(); }; document.body.appendChild(miniBar);
    }
    updateHudBadges();
    var saved = null; try { saved = JSON.parse(localStorage.getItem('mod:vptm:fab')); } catch (_) {}
    var pos = saved || { x: window.innerWidth - 56, y: Math.round(window.innerHeight * 0.24) }, drag = null;
    var apply = function () { fab.style.left = Math.min(Math.max(4, pos.x), window.innerWidth - 50) + 'px'; fab.style.top = Math.min(Math.max(4, pos.y), window.innerHeight - 50) + 'px'; };
    apply();
    fab.addEventListener('pointerdown', function (e) { e.stopPropagation(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false }; try { fab.setPointerCapture(e.pointerId); } catch (_) {} });
    fab.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 8) drag.moved = true; if (drag.moved) { pos = { x: drag.px + dx, y: drag.py + dy }; apply(); } });
    fab.addEventListener('pointerup', function (e) { if (!drag || e.pointerId !== drag.id) return; var m = drag.moved; drag = null; if (m) { try { localStorage.setItem('mod:vptm:fab', JSON.stringify(pos)); } catch (_) {} } else { U.open = !U.open; render(); } });
    document.body.appendChild(fab);
  }
  var _scalePatched = false;
  function init(tt) {
    TT = tt || TT || G.__VPTM_TT; if (!TT || !document.body) return;
    G.__VPTM_TT = TT;
        var ovB = mod('balance/override');
    if (ovB && typeof ovB.applyBalance === 'function') {
      try { ovB.applyBalance({ 'admin.FOUND_REALM': 0, 'factionLife.TIER_HEAD_FLOOR.mon_phai': 0 }); } catch (_) {}
    }
    var wf = mod('world/faction');
    if (wf && typeof wf.computeScale === 'function' && !_scalePatched) {
      _scalePatched = true;
      try {
        var origSc = wf.computeScale;
        wf.computeScale = function (e, n) {
          var res = origSc.apply(this, arguments), rS = e && e.run, mS = mySect(rS);
          if (!res || !mS || (n !== mS.key && n !== mS.adm.slot)) return res;
          return Object.assign({}, res, { elder: Math.max(Number(res.elder) || 0, 9), coreDisciple: Math.max(Number(res.coreDisciple) || 0, 18), inner: Math.max(Number(res.inner) || 0, 16) });
        };
      } catch (_) {}
    }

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
        if (!UNSUB && TT.subscribe) UNSUB = TT.subscribe(function () { updateHudBadges(); if (U.open) render(); });
  }
  function destroy() { if (UNSUB) UNSUB(); if (fab) fab.remove(); if (miniBar) miniBar.remove(); if (root) root.remove(); fab = miniBar = root = UNSUB = null; }
    G.__VPTM_CORE = { version: VER, init: init, destroy: destroy, onTick: onTick, onAction: onAction, btBonus: btBonus };
    var autoBoot = function () {
    if (document.body && !fab) mountFab();
    var t = G.tuTien || G.TT || G.tt || G.__VPTM_TT;
    if (t && document.body) init(t); else setTimeout(autoBoot, 200);
  };
  autoBoot();
})(typeof globalThis !== 'undefined' ? globalThis : window);
