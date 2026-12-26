(function () {
  'use strict';
  var _tdExt = {}; // [Sửa] chia sẻ hàm giữa các phạm vi (trước đây bị ReferenceError)
    if (window.__TD_TONG_TOC_CORE_LOADED) {
    var oldW = document.getElementById('td-tt-win'), oldF = document.getElementById('td-tt-fab');
    if (oldW) oldW.remove(); if (oldF) oldF.remove();
  }
  window.__TD_TONG_TOC_CORE_LOADED = true;
  var TT = null, MOD = null, WIN = null, FAB = null;
  var lastValidRunSnapshot = null, lastSnapshotNam = -1;
      var MOD_ID = 'thien_dao_tong_toc';
  var MOD_VER = '5.5';
  function layTatCaLinhDienGoc(run) {
    var out = new Array(), seen = new Set();
    Object.keys((run && run.noiChon) || {}).forEach(function (sl) {
      var nc = run.noiChon[sl];
      if (nc && nc.chuNhan === 'nguoi_choi' && nc.dongPhu) { seen.add(sl); out.push({ slot: sl, dp: nc.dongPhu, isClan: false }); }
    });
    Object.keys((run && run.admin) || {}).forEach(function (ak) {
      var ad = run.admin[ak];
      if (ad && ad.seatCave && ad.seatSlot && !seen.has(ad.seatSlot)) { seen.add(ad.seatSlot); out.push({ slot: ad.seatSlot, dp: ad.seatCave, isClan: true }); }
    });
    return out;
  }
  function laNpcDacBietGoc(n) {
    if (!n || !n.goc) return false;
    var g = TT && TT.content && TT.content.npc && TT.content.npc.get(n.goc);
    return Boolean(g && ((g.loai && g.loai !== 'qua_duong') || g.ten));
  }
  var TAG_HIEM = new Array('di_bao', 'dao_bao', 'than_thu', 'di_thu', 'ca_hiem', 'bi_phuong_ca', 'chi_khai_bao', 'rieng_bi_canh', 'chi_luyen');
  var LOAI_HIEM = new Array('don_phuong', 'di_hoa', 'trung_thu', 'cong_phap', 'phap_khi', 'tran_ban');
  function laDoHiemHoacDoPho(it) {
    if (!it || it.loai === 'lenh_bai') return false;
    if (LOAI_HIEM.indexOf(it.loai) !== -1 || (Number(it.pham_cap || it.pham) || 1) >= 4) return true;
    var tgs = Array.isArray(it.tag) ? it.tag : (it.tag ? new Array(it.tag) : new Array());
    return tgs.some(function (t) { return TAG_HIEM.indexOf(t) !== -1; });
  }
  var DOCK_OPEN = false, DOCK_DIM_TM = null;
  var DOCK_IDS = new Array('td-tt-fab', 'td-dh-fab', 'td-lh-fab', 'td-kd-fab', 'td-dev-fab');
  function syncModDock() {
    var dock = document.getElementById('td-mod-dock');
    if (!dock) return;
    var r = dock.getBoundingClientRect(), list = new Array();
    DOCK_IDS.forEach(function (id) { var n = document.getElementById(id); if (n) list.push(n); });
    var goUp = r.top > window.innerHeight * 0.58;
    list.forEach(function (n, i) {
      if (!DOCK_OPEN) { n.style.display = 'none'; return; }
      n.style.display = n.id === 'td-dev-fab' ? 'block' : 'grid';
      n.style.left = Math.max(4, Math.min(window.innerWidth - 54, Math.round(r.left))) + 'px';
      var step = (i + 1) * 54;
      n.style.top = (goUp ? Math.max(6, Math.round(r.top - step)) : Math.min(window.innerHeight - 54, Math.round(r.top + step))) + 'px';
    });
    dock.style.opacity = DOCK_OPEN ? '1' : '0.45';
  }
  function initModDock() {
    if (!document.body || document.getElementById('td-mod-dock')) return;
    var d = el('button', 'position:fixed;z-index:2147482195;width:44px;height:44px;border-radius:12px;border:2px solid #fbbf24;background:linear-gradient(145deg,#3b0764,#1e1b4b);color:#fef08a;font-weight:800;font-size:10.5px;box-shadow:0 4px 12px rgba(0,0,0,.65);touch-action:none;user-select:none;cursor:pointer;transition:opacity .25s;', '❖MOD');
    d.id = 'td-mod-dock'; d.type = 'button';
    var pos = safe(function () { return JSON.parse(localStorage.getItem('mod:td_dock:pos')); }, null) || { x: window.innerWidth - 48, y: Math.round(window.innerHeight * 0.36) };
    var clamp = function (x, y) { return { x: Math.min(Math.max(4, x), window.innerWidth - 48), y: Math.min(Math.max(6, y), window.innerHeight - 50) }; };
    pos = clamp(pos.x, pos.y);
    var apply = function () { d.style.left = pos.x + 'px'; d.style.top = pos.y + 'px'; syncModDock(); };
    var wake = function () { d.style.opacity = '1'; clearTimeout(DOCK_DIM_TM); if (!DOCK_OPEN) DOCK_DIM_TM = setTimeout(function () { d.style.opacity = '0.45'; }, 3000); };
    var drag = null;
    d.addEventListener('pointerdown', function (e) { e.stopPropagation(); wake(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false }; safe(function () { d.setPointerCapture(e.pointerId); }); });
    d.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 8) drag.moved = true; if (drag.moved) { pos = clamp(drag.px + dx, drag.py + dy); apply(); } });
    d.addEventListener('pointerup', function (e) { if (!drag || e.pointerId !== drag.id) return; e.preventDefault(); e.stopPropagation(); var m = drag.moved; drag = null; if (m) safe(function () { localStorage.setItem('mod:td_dock:pos', JSON.stringify(pos)); }); else { DOCK_OPEN = !DOCK_OPEN; syncModDock(); wake(); } });
    document.addEventListener('pointerdown', function (e) { if (DOCK_OPEN && e.target !== d && DOCK_IDS.indexOf(e.target && e.target.id) === -1) { DOCK_OPEN = false; syncModDock(); } }, true);
    window.addEventListener('resize', function () { pos = clamp(pos.x, pos.y); apply(); });
    document.body.appendChild(d); apply(); wake();
  }
  function chayChuKyNamGlobal() {
    if (typeof _tdExt.chayChuKyNam === 'function') _tdExt.chayChuKyNam();
  }
  window.__TD_TT_TICK_FN = chayChuKyNamGlobal;
    var TU_CHAT_VAN = {
      thien_kieu: ['[Thiên Kiêu]', 'Tử khí ngàn dặm cuộn trào, rồng phượng giáng thế, thiên địa cộng minh — bậc tuyệt thế Thiên Kiêu vạn năm khó gặp!'],
      thien_tai: ['[Thiên Tài]', 'Linh quang xung tiêu, tinh tú hội tụ — mầm non Thiên Tài đủ sức gánh vác hưng thịnh tông tộc!'],
      tot: ['[Tư Chất Tốt]', 'Cốt cách thanh kỳ, linh mạch thông suốt — bậc lương tài tu đạo rất đáng kỳ vọng.'],
      kha: ['[Tư Chất Khá]', 'Tư chất sáng sủa, căn cơ vững vàng — chăm chỉ khổ luyện tất thành đại khí.'],
      thuong: ['[Tư Chất Thường]', 'Bình an giáng thế, nối dõi hương hỏa gia tộc, cần lấy cần cù bù thông minh.'],
      pham: ['[Phàm Tư]', 'Bình an giáng thế, nối dõi hương hỏa gia tộc, cần lấy cần cù bù thông minh.'],
      kem: ['[Tư Chất Kém]', 'Tiên duyên mỏng manh như sương sớm, nhưng huyết mạch bản gia vẫn được tổ đường chở che.'],
      vo: ['[Vô Tư Chất]', 'Tiên duyên mỏng manh như sương sớm, nhưng huyết mạch bản gia vẫn được tổ đường chở che.'],
      phe: ['[Tư Chất Phế]', 'Tiên duyên mỏng manh như sương sớm, nhưng huyết mạch bản gia vẫn được tổ đường chở che.']
    };
function tinhDiemPhanToc(run, pt) {
  var npcs = (run && run.npc) || {}, isP = pt && pt.tocTruongId === 'player';
  var ttN = isP ? (run && run.nhanVat) : (pt && pt.tocTruongId && npcs[pt.tocTruongId]);
  var cg = (ttN && ttN.song !== false) ? (Number(ttN.canhGioi) || 0) : 0;
  return Math.round((Number(pt.cap) || 1) * 500 + (Number(pt.uyDanh) || 15) * 12 + (Number(pt.sanNghiep) || 1) * 250 + Math.floor((Number(pt.quy) || 0) / 50) + (Number(pt.nhanDinh) || 5) * 40 + (cg + 1) * 300);
}
function taoThePhanToc(run, pt, idx, redraw) {
  var npcs = (run && run.npc) || {}, ttN = pt.tocTruongId && npcs[pt.tocTruongId], cmN = pt.chaMeChoChon && npcs[pt.chaMeChoChon];
  var tenTt = pt.tocTruongId === 'player' ? ((run.nhanVat && run.nhanVat.ten) + ' (Kiêm nhiệm)') : (ttN ? ttN.ten : 'Khuyết (Cửa hàng đóng)');
  var tObj = CLAN_TIERS[(pt.cap || 1) - 1] || CLAN_TIERS[0], diem = tinhDiemPhanToc(run, pt);
  var med = idx === 0 ? '#1 🥇 ' : (idx === 1 ? '#2 🥈 ' : (idx === 2 ? '#3 🥉 ' : ('#' + (idx + 1) + ' ')));
  var cPt = el('div', 'padding:7px;background:' + (idx < 3 ? '#fdf6e7' : '#efe6d2') + ';border:1px solid #cbbd9f;border-left:4px solid ' + (idx === 0 ? '#b45309' : '#15803d') + ';border-radius:6px;display:grid;gap:4px;font-size:11px;');
  cPt.append(
    el('div', 'font-weight:700;color:' + (idx === 0 ? '#b45309' : '#15803d') + ';', med + pt.ten + ' · ' + num(diem) + ' điểm thế lực'),
    el('div', 'font-weight:700;color:#2b241d;', tObj.ten + ' · 📍 ' + tenDiaDanh(run, pt.slot) + ' · Tộc trưởng: ' + tenTt),
    el('div', '', 'Uy danh: ' + (pt.uyDanh || 15) + ' · Sản nghiệp: ' + (pt.sanNghiep || 1) + ' · Nhân đinh: ' + (pt.nhanDinh || 6) + ' · Quỹ: ' + num(pt.quy || 0) + ' LT (Cống 5 năm)')
  );
  if (!ttN || ttN.song === false) {
    var dsUng = layDanhSachNPC(run, 'gia_toc').filter(function (x) { return !x.npc._phanTocId && (Number(x.npc.canhGioi) || 0) >= 1; });
    var rBo = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
    var sBo = el('select', 'width:100%;padding:4px;border:1px solid #8c6239;border-radius:4px;background:#fffaf0;color:#2b241d;font-weight:600;font-size:10.5px;');
    dsUng.forEach(function (x) { var o = el('option', '', x.npc.ten + ' (CG' + (x.npc.canhGioi || 0) + ')'); o.value = x.key; sBo.append(o); });
    rBo.append(sBo, btn('👑 Cử Tộc Trưởng', function () { if (!sBo.value) return toast('Chưa có người phù hợp!'); TT.game.modAction(MOD_ID, 'gt_phan_toc', { act: 'bo_nhiem_tt', ptId: pt.id, npcKey: sBo.value }); redraw(); }, true));
    cPt.append(rBo);
  }
  if (cmN) {
    cPt.append(el('div', 'color:#b91c1c;font-weight:700;', '⚠ ' + cmN.ten + ' (Cha/Mẹ) cần chọn hướng đi:'));
    var rCm = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
    rCm.append(btn('🏛 Ở Lại Bản Gia', function () { TT.game.modAction(MOD_ID, 'gt_phan_toc', { act: 'huong_cha_me', ptId: pt.id, chon: 'o_lai' }); redraw(); }, false), btn('🚶 Đi Theo Phân Tộc', function () { TT.game.modAction(MOD_ID, 'gt_phan_toc', { act: 'huong_cha_me', ptId: pt.id, chon: 'di_theo' }); redraw(); }, true));
    cPt.append(rCm);
  }
  var rRename = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
  var inpRn = el('input', 'width:100%;padding:4px 6px;border:1px solid #8c6239;border-radius:4px;background:#fffaf0;color:#2b241d;font-size:10.5px;box-sizing:border-box;');
  inpRn.placeholder = 'Đổi tên Phủ & Cửa Hàng...';
  rRename.append(inpRn, btn('✏ Đổi Tên', function () { if (!inpRn.value.trim()) return; TT.game.modAction(MOD_ID, 'gt_phan_toc', { act: 'doi_ten', ptId: pt.id, tenMoi: inpRn.value }); redraw(); }, false));
  var rBtPt = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
  rBtPt.append(
    btn('🎁 Thưởng 1.000 LT (+UD & SN)', function () { TT.game.modAction(MOD_ID, 'gt_phan_toc', { act: 'ban_thuong', ptId: pt.id }); redraw(); }, false),
    btn('📍 Đi Tới', function () {
      if (!pt.slot || String(pt.slot).indexOf('slot.') !== 0) return toast('Chưa rõ tọa độ phân tộc!');
      if (WIN) { WIN.remove(); WIN = null; }
      safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: pt.slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: pt.slot, label: '🏯 ' + pt.ten } }; }); });
    }, true)
  );
  cPt.append(rRename, rBtPt);
  return cPt;
}
    function tipBox(txt) { return el('div', 'padding:6px 8px;background:#fffaf0;border:1px dashed #b45309;border-left:3.5px solid #b45309;border-radius:5px;font-size:10.5px;line-height:1.4;color:#5c4b37;', '💡 ' + txt); }
    
    function tinhTuoiNpc(run, n) {
    if (!n) return 0;
    var nam = Number((run && run.nam) || 1000);
    return typeof n.namSinh === 'number' ? Math.max(0, Math.floor(nam - n.namSinh)) : Math.max(0, Math.floor(Number(n.tuoi) || 0));
  }
  function laNu(g) { return ['nu', 'nữ', 'female', 'f'].indexOf(String(g == null ? '' : g).toLowerCase().trim()) !== -1; }
  function xepChaMe(ds, tenMinh) {
    var cha = '', me = '', du = [];
    ds.forEach(function (o) { if (!o || !o.ten || o.ten === tenMinh) return; if (o.nu && !me) me = o.ten; else if (!o.nu && !cha) cha = o.ten; else du.push(o.ten); });
    du.forEach(function (t) { if (t !== cha && t !== me) { if (!cha) cha = t; else if (!me) me = t; } });
    return { cha: cha, me: me };
  }
    function vaLichSuToTien(gp, tenCur) {
    var ls = (gp && Array.isArray(gp.lichSuToTien)) ? gp.lichSuToTien : [];
    ls.forEach(function (r, i) {
      if (!r || typeof r !== 'object') return;
      var ke = (ls[i + 1] && ls[i + 1].ten) || tenCur || '';
      var cha = r.chaTen === 'Chưa rõ' ? '' : String(r.chaTen || '').trim();
      var me = r.meTen === 'Chưa rõ' ? '' : String(r.meTen || '').trim();
      if (cha === r.ten) cha = ''; if (me === r.ten) me = '';
      if (r.ten && r.gioiTinh != null) {
        var nu = laNu(r.gioiTinh), mine = nu ? me : cha, other = nu ? cha : me;
        if (other === r.ten && mine && mine !== r.ten) { var tmp = mine; mine = other; other = tmp; }
        cha = nu ? other : mine; me = nu ? mine : other;
      }
      if (cha === ke) cha = ''; if (me === ke) me = '';
      if (cha && cha === me) me = '';
      r.ten = r.ten || 'Chưa rõ';
      r.chaTen = cha || 'Chưa rõ';
      r.meTen = me || 'Chưa rõ';
    });
  }
    function xoaDuLieuKeThuaCu(d) {
    if (d && d.giaPhaMod) delete d.giaPhaMod;
  }
  var GH_USER = 'nguyenjumin00-dev', GH_REPO = 'Van-kiep-tu-tien-mod';
  var GH_BASE = 'https://raw.githubusercontent.com/' + GH_USER + '/' + GH_REPO + '/main/tong-toc/';
  var LS_KEY = 'mod:' + MOD_ID + ':cfg';
  var TEN_CG = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần', 'Luyện Hư'];
    var BAC_NGHE_CFG = new Array({ bac: 0, cg: 0, exp: 0 }, { bac: 1, cg: 1, exp: 40 }, { bac: 2, cg: 2, exp: 120 }, { bac: 3, cg: 3, exp: 300 }, { bac: 4, cg: 4, exp: 600 });
    var TEN_BAC_NGHE = { luyen_dan: new Array('Đan đồ', 'Đan sư', 'Đại đan sư', 'Đan tông', 'Đan thánh'), luyen_bao: new Array('Khí đồ', 'Khí sư', 'Đại khí sư', 'Khí tông', 'Khí thánh'), che_phu: new Array('Phù đồ', 'Phù sư', 'Đại phù sư', 'Phù tông', 'Phù thánh'), tran_phap: new Array('Trận đồ', 'Trận sư', 'Đại trận sư', 'Trận tông', 'Trận thánh') };
  var BACH_NGHE_MAP = { dan_phong: 'luyen_dan', khi_cac: 'luyen_bao', phu_duong: 'che_phu', tran_cac: 'tran_phap' };
  function capNhatHuyHieuYeuCau(d) {
    var ds = (d && Array.isArray(d.yeuCauNghe)) ? d.yeuCauNghe : new Array();
    var chua = ds.filter(function (x) { return x && x.chuaXem; }).length;
    var fab = document.getElementById('td-tt-fab');
    if (fab) {
      var bg = document.getElementById('td-tt-fab-badge');
      if (chua > 0) {
        if (!bg) { bg = el('span', 'position:absolute;top:-5px;right:-5px;min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#dc2626;color:#fff;border:1.5px solid #fef08a;font-size:10px;font-weight:700;display:grid;place-items:center;pointer-events:none;box-shadow:0 2px 6px rgba(0,0,0,.5);', ''); bg.id = 'td-tt-fab-badge'; fab.appendChild(bg); }
        bg.textContent = chua > 9 ? '9+' : String(chua);
      } else if (bg) bg.remove();
    }
    return chua;
  }
      function ghiYeuCauVaTuTamBao(d, bk, itMap, nam, npcTen, ngheTen, thieuList, itemIdGoiY) {
    if (!d || !Array.isArray(thieuList) || !thieuList.length) return;
    if (!Array.isArray(d.yeuCauNghe)) d.yeuCauNghe = new Array();
    var lyDo = thieuList.join(', '), key = npcTen + '|' + lyDo;
    if (d.yeuCauNghe.some(function (x) { return x && x.key === key && (nam - (x.nam || 0)) < 3; })) return;
    var idMon = itemIdGoiY || '', f = (idMon && itMap) ? itMap.get(idMon) : null, tuDat = false;
    if (f && laDoHiemHoacDoPho(f) && (bk.items[f.id] || 0) < 10 && ((!bk.targetId && !bk.targetTen) || (bk.targetId && (bk.items[bk.targetId] || 0) >= 5))) { bk.targetId = f.id; bk.targetTen = f.ten; tuDat = true; }
    d.yeuCauNghe.unshift({ key: key, nam: nam, npcTen: npcTen, ngheTen: ngheTen, lyDo: lyDo, tuTamBao: tuDat ? bk.targetTen : '', chuaXem: true });
    if (d.yeuCauNghe.length > 25) d.yeuCauNghe.length = 25;
    capNhatHuyHieuYeuCau(d);
    toast('📢 [Yêu Cầu ' + ngheTen + '] ' + npcTen + ' cần: ' + lyDo + (tuDat ? (' → 🎯 Tự đặt Tầm Bảo: ' + bk.targetTen) : ''));
  }
  function layNgheGocNpc(n) {
    var ds = new Array(), goc = n && n.goc && TT && TT.content && TT.content.npc && TT.content.npc.get(n.goc);
    if (goc && goc.nghe) ds.push(goc.nghe);
    if (n && Array.isArray(n.ngheThem)) n.ngheThem.forEach(function (x) { if (x && ds.indexOf(x) === -1) ds.push(x); });
    if (typeof (n && n.nghe) === 'string' && ds.indexOf(n.nghe) === -1) ds.push(n.nghe);
    return ds;
  }
    function kiemTraYeuCauDonPhuong(bk, itMap, dp, capLo) {
    var raIt = itMap.get(dp.ra), phamRa = (raIt && (raIt.pham_cap || raIt.pham)) || 1, thieu = new Array(), idThieu = '';
    var timDcGoiY = function (pMin) { var all = Array.from(itMap.values()); var dc = all.find(function (x) { return laDungCuNghe(x, dp.nghe) && (x.pham_cap || x.pham || 1) >= pMin; }); return dc ? dc.id : ''; };
    if (!capLo) { thieu.push('Công cụ (' + dp.nghe + ')'); idThieu = timDcGoiY(1); }
    else if (raIt && raIt.loai === 'dung_cu' && phamRa > capLo) { thieu.push('Công cụ phẩm ' + phamRa); idThieu = timDcGoiY(phamRa); }
    else if (phamRa > capLo + 1) { thieu.push('Công cụ phẩm ≥' + (phamRa - 1)); idThieu = timDcGoiY(phamRa - 1); }
    var phiLt = Number(dp.linh_thach) || 0;
    if ((bk.lt || 0) < phiLt) thieu.push(num(phiLt - (bk.lt || 0)) + ' LT');
    (dp.chu || new Array()).forEach(function (c) { var cid = c.id || c.item, co = bk.items[cid] || 0; if (co < c.so) { var dfC = itMap.get(cid); thieu.push(((dfC && dfC.ten) || cid) + ' (' + co + '/' + c.so + ')'); if (!idThieu) idThieu = cid; } });
    var phuChon = new Array(), tamDung = Object.assign({}, bk.items);
    (dp.chu || new Array()).forEach(function (c) { var cid = c.id || c.item; tamDung[cid] = Math.max(0, (tamDung[cid] || 0) - c.so); });
    (dp.phu || new Array()).forEach(function (pReq, idx) {
      var canSo = Number(pReq.so) || 1, timId = Object.keys(tamDung).find(function (iid) {
        if ((tamDung[iid] || 0) < canSo) return false;
        var dfP = itMap.get(iid); if (!dfP) return false;
        if (pReq.id && iid !== pReq.id) return false;
        if (pReq.loai && dfP.loai !== pReq.loai) return false;
        if (pReq.he && dfP.he && String(dfP.he).indexOf(pReq.he) === -1) return false;
        if (pReq.pham && ((dfP.pham_cap || dfP.pham || 1) < pReq.pham)) return false;
        return true;
      });
      if (timId) { tamDung[timId] -= canSo; phuChon.push({ id: timId, so: canSo }); }
      else { thieu.push('Phụ liệu #' + (idx + 1) + (pReq.loai ? (' (' + pReq.loai + ')') : '') + ' ×' + canSo); if (!idThieu) { var goiP = Array.from(itMap.values()).find(function (x) { return x && (!pReq.loai || x.loai === pReq.loai) && (x.pham_cap || 1) <= phamRa; }); if (goiP) idThieu = goiP.id; } }
    });
    return { du: thieu.length === 0, thieu: thieu, idThieu: idThieu, phuChon: phuChon, phamRa: phamRa, phiLt: phiLt, raIt: raIt };
  }
  var TEN_HE_LC = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', bang: 'Băng', loi: 'Lôi', phong: 'Phong', am: 'Ám', vo_sac: 'Vô sắc' };
  var TEN_PHAM_LC = { vo: 'Vô', phe: 'Phế', tap: 'Tạp', ngu_hanh: 'Ngũ Hành', tam: 'Tam', song: 'Song', thien: 'Thiên', bien_di: 'Biến Dị', hon_don: 'Hỗn Độn' };
  var PC_MAP = { phe: 'tư chất phế', pham: 'tư chất bình thường', thuong: 'tư chất thường', kha: 'tư chất khá', tot: 'tư chất tốt', thien_tai: 'tư chất thiên tài', thien_kieu: 'tư chất thiên kiêu' };
  function getItemImgUrls(def, id) {
    var custom = TT && TT.assets && typeof TT.assets.get === 'function' ? TT.assets.get('item', id) : '';
    var slug = String(id || '').replace(/^item\./, '');
    var loai = (def && def.loai) || 'khac', pham = Number((def && def.pham_cap) || 1);
    if (loai === 'cong_phap' || loai === 'don_phuong') {
      var sach = pham >= 5 ? 'nen.cuon_mo.webp' : (pham >= 3 ? 'nen.sach_van_go.webp' : 'nen.goi_vai.webp');
      return ['/img/vat/cong_phap/' + sach, '/img/vat/khac/linh_thach.webp'];
    }
    var list = [];
    if (custom) list.push(custom);
    list.push('/img/vat/' + loai + '/' + slug + '.webp', '/img/vat/khac/' + slug + '.webp', '/img/vat/' + slug + '.webp', '/img/vat/khac/linh_thach.webp');
    return list;
  }
   function initSanNghiep(d) {
    if (!d.sanNghiep) d.sanNghiep = { coSo: { linh_dien: 1, dan_phong: 1, khi_cac: 1, tuu_quan: 1 }, phanCong: {}, daHoc: [], ngheNpc: {}, mucTieuChe: {}, logs: [] };
    var sn = d.sanNghiep;
    if (!sn.coSo) sn.coSo = { linh_dien: 1, dan_phong: 1, khi_cac: 1, tuu_quan: 1 };
    if (!sn.phanCong) sn.phanCong = {};
    if (!Array.isArray(sn.daHoc)) sn.daHoc = [];
    if (!sn.ngheNpc) sn.ngheNpc = {};
    if (!sn.mucTieuChe) sn.mucTieuChe = {};
    if (!Array.isArray(sn.logs)) sn.logs = [];
    return sn;
  }
  var TEN_TCG = ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đại viên mãn'];
    var BAD_DP = ['ke_thu', 'tu_thu', 'phan_boi', 'doi_thu', 'hiem_khich'];
        var SECT_TIERS = [
    { key: 'mon_phai', coreKey: 'mon_phai', lv: 1, ten: 'Nhất Phẩm · Môn Phái ★', loai: 'mon_phai', bk: 22, p: 35, reqLt: 0, reqUd: 0, reqPow: 0, reqDef: 0, reqCg: 0, maxElders: 3, maxCore: 6 },
    { key: 'tong_mon', coreKey: 'tong_mon', lv: 2, ten: 'Nhị Phẩm · Tông Môn ★★', loai: 'tong_mon', bk: 45, p: 75, reqLt: 5000, reqUd: 25, reqPow: 45, reqDef: 25, reqCg: 1, maxElders: 5, maxCore: 10 },
    { key: 'dai_tong_mon', coreKey: 'dai_tong_mon', lv: 3, ten: 'Tam Phẩm · Đại Tông Môn ★★★', loai: 'dai_tong_mon', bk: 70, p: 130, reqLt: 20000, reqUd: 45, reqPow: 80, reqDef: 50, reqCg: 2, maxElders: 7, maxCore: 14 },
    { key: 'ho_quoc_tong', coreKey: 'dai_tong_mon', lv: 4, ten: 'Tứ Phẩm · Hộ Quốc Tiên Tông ★★★★', loai: 'dai_tong_mon', bk: 95, p: 200, reqLt: 50000, reqUd: 65, reqPow: 130, reqDef: 85, reqCg: 3, maxElders: 9, maxCore: 18 },
    { key: 'tien_tong', coreKey: 'dai_tong_mon', lv: 5, ten: 'Ngũ Phẩm · Vô Thượng Thánh Địa ★★★★★', loai: 'dai_tong_mon', bk: 120, p: 300, reqLt: 150000, reqUd: 85, reqPow: 200, reqDef: 130, reqCg: 4, maxElders: 9, maxCore: 18 }
  ];
    var CLAN_TIERS = [
    { key: 'hao_toc', coreKey: 'hao_toc', lv: 1, ten: 'Nhất Phẩm · Hào Tộc ★', loai: 'phuong_thi', bk: 18, p: 30, reqLt: 0, reqUd: 0, reqPow: 0, reqDef: 0, reqCg: 0, maxElders: 3, maxCore: 6 },
    { key: 'tieu_gia_toc', coreKey: 'tieu_gia_toc', lv: 2, ten: 'Nhị Phẩm · Tiểu Gia Tộc ★★', loai: 'tran', bk: 30, p: 65, reqLt: 5000, reqUd: 25, reqPow: 40, reqDef: 20, reqCg: 1, maxElders: 5, maxCore: 10 },
    { key: 'gia_toc', coreKey: 'gia_toc', lv: 3, ten: 'Tam Phẩm · Thế Gia ★★★', loai: 'thanh', bk: 50, p: 115, reqLt: 20000, reqUd: 45, reqPow: 75, reqDef: 45, reqCg: 2, maxElders: 7, maxCore: 14 },
    { key: 'the_gia', coreKey: 'the_gia', lv: 4, ten: 'Tứ Phẩm · Đại Thế Gia ★★★★', loai: 'kinh_do', bk: 80, p: 180, reqLt: 50000, reqUd: 65, reqPow: 120, reqDef: 80, reqCg: 3, maxElders: 9, maxCore: 18 },
    { key: 'co_toc', coreKey: 'the_gia', lv: 5, ten: 'Ngũ Phẩm · Cổ Tộc ★★★★★', loai: 'kinh_do', bk: 110, p: 280, reqLt: 150000, reqUd: 85, reqPow: 180, reqDef: 120, reqCg: 4, maxElders: 9, maxCore: 18 }
  ];
  var selUngVien = '', selDaoLuCt = '', selThanNhan = '', selDeTu = '', selDoDeTm = '';
  function num(n) { return Math.floor(Number(n) || 0).toLocaleString('vi-VN'); }
  function tenCanhGioi(cg, tcg) { var c = Math.max(0, Math.min(TEN_CG.length - 1, Math.floor(Number(cg) || 0))); return c === 0 ? 'Phàm Nhân' : (TEN_CG[c] + ' ' + (TEN_TCG[Math.max(0, Math.min(3, Math.floor(Number(tcg) || 0)))] || 'Sơ kỳ')); }
  function getTierList(kind) { return kind === 'clan' ? CLAN_TIERS : SECT_TIERS; }
  function getTierInfo(adm, live) { var list = getTierList(adm && adm.kind), mLv = Number((adm && adm._modLv) || (live && live._modLv)); if (mLv >= 1 && mLv <= 5) return list[mLv - 1]; var raw = (live && (live.tier || live.tang)) || (adm && adm.tier) || list[0].key; return list.find(function (t) { return t.key === raw || t.lv === Number(raw); }) || list[0]; }
      function getFactionByKind(run, kind) {
    var adms = (run && run.admin) || {}, list = Object.keys(adms).map(function (k) {
      var a = adms[k];
      if (!a || (kind ? a.kind !== kind : (a.kind !== 'sect' && a.kind !== 'clan')) || (a.role !== 'head' && a.role !== 'ancestor' && !a.isPlayer)) return null;
      var live = (run.factionLive && run.factionLive[k]) || {}, ov = (run.factionOverlay && run.factionOverlay[k]) || {};
      return { id: k, adm: a, live: live, ov: ov, seats: (run.factionSeats && run.factionSeats[k]) || {}, lv: getTierInfo(a, live).lv || 1 };
    }).filter(Boolean);
    list.sort(function (x, y) { return y.lv - x.lv; });
    return list[0] || null;
  }
  function getMySect(run) { return getFactionByKind(run, 'sect'); }
  function getMyClan(run) { return getFactionByKind(run, 'clan'); }
  function getMyFaction(run, kind) { return kind ? getFactionByKind(run, kind) : (getMySect(run) || getMyClan(run)); }
    function dongBoTenTongMonBanDo(r) {
    if (!r) return;
    var curSeed = String(r.seed || ''), fl = r.factionLive || (r.factionLive = {}), fo = r.factionOverlay || {}, adms = r.admin || {};
    if (r.noiChon) Object.keys(r.noiChon).forEach(function (k) { var nc = r.noiChon[k]; if (nc && nc.tenMoi && nc.tenSeed && nc.tenSeed !== curSeed) { delete nc.tenMoi; delete nc.tenSeed; } });
        var ids = Array.from(new Set(Object.keys(fl).concat(Object.keys(adms))));
    ids.forEach(function (fid) {
      if (String(fid).indexOf('royal:') === 0) return;
      var adm = adms[fid] || {}, f = fl[fid], isMe = adm && (adm.role === 'head' || adm.role === 'ancestor' || adm.isPlayer);
      var sl = (f && f.slot) || adm.slot || (isMe && ((r.tongMon && r.tongMon.slot) || r.viTri)) || '';
      if (!sl) return;
      if (!f && isMe) f = fl[fid] = { id: fid, slot: sl, kind: adm.kind || 'sect' };
      if (!f) return;
      var rawTen = adm.ten || adm.name || f.name || f.ten || (fo[fid] && fo[fid].name) || '';
            var ten = String(rawTen).replace(/^[⛩️🏯🏛️🐉👑\s]+/, '').trim(), cfgIc = getTierInfo(adm, f), cKey = cfgIc.coreKey || cfgIc.key;
      f.slot = sl; f.tier = cKey; f.tang = cKey; f._modLv = cfgIc.lv; f.p = Math.max(Number(f.p) || 0, Number(adm.power) || 0, cfgIc.p);
      if (adm.kind) { adm.power = f.p; adm.tier = cKey; adm._modLv = cfgIc.lv; }
      if (ten) { f.ten = ten; f.name = ten; if (adm.kind) { adm.ten = ten; adm.name = ten; } }
      if (fo[fid]) { if (ten) { fo[fid].ten = ten; fo[fid].name = ten; } fo[fid].tier = cKey; fo[fid].p = f.p; }
            if (r.noiChon) {
        if (!r.noiChon[sl]) r.noiChon[sl] = {};
        var isKd = r.noiChon[sl].loai === 'kinh_do';
        if (!isKd) r.noiChon[sl].loai = cfgIc.loai;
        r.noiChon[sl].tang = cKey; r.noiChon[sl].lanh_dia_ban_kinh = cfgIc.bk;
        if (ten && !isKd) { r.noiChon[sl].tenMoi = ten; r.noiChon[sl].tenSeed = curSeed; }
      }
    });
    if (TT && TT.hud && typeof TT.hud.setState === 'function') safe(function () { TT.hud.setState(function (s) { return (s && s.guide && s.guide.isMySect) ? { guide: null } : {}; }); });
    if (TT && TT.game && TT.game.store) safe(function () { if (typeof TT.game.store.set === 'function') TT.game.store.set('run', r); TT.game.store.setState(function (p) { return Object.assign({}, p, { run: r }); }); });
  }
    function syncTongMon(run, fac, deltaLt, deltaUd, deltaPow, deltaDef) {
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
    if (deltaPow) { var np = Math.max(1, Number(a.power || (l && l.p) || 10) + Number(deltaPow)); a.power = np; if (l) l.p = np; }
    if (deltaDef) a.defense = Math.max(0, Number(a.defense || 0) + Number(deltaDef));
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
      var now = Date.now(); if (now - window.__TD_TT_TAP < 180) return; window.__TD_TT_TAP = now;
      safe(onClick);
    };
    return b;
  }
    function toast(msg) {
    safe(function () {
      var s = String(msg || '');
      if (!document.body) { TT && TT.ui && TT.ui.toast(s); return; }
            if (/^(🏛|🏮|⚔ Đại Bỉ|🌌 Bí Cảnh|🚨|🏪 Vạn Bảo|👑 Kế thừa|🏯|🏆 Trống lệnh|🔏 Chưởng môn|🔮 \[Ấn Ký\])/.test(s) && typeof moNgocGianTruyenAm === 'function') {
        var oldNg = document.getElementById('td-tt-ngoc-gian'); if (oldNg) oldNg.remove();
        moNgocGianTruyenAm('THIÊN CƠ TRUYỀN ÂM', ['• ' + s], false);
        setTimeout(function () { var g = document.getElementById('td-tt-ngoc-gian'); if (g) g.remove(); }, 6500);
        return;
      }
      var box = document.getElementById('td-tt-toast');
      if (!box) {
        box = el('div', 'position:fixed;top:max(12px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:2147483647;display:grid;gap:6px;width:min(88vw,400px);pointer-events:none;');
        box.id = 'td-tt-toast'; document.body.appendChild(box);
      }
      var it = el('div', 'padding:7px 12px;border-radius:6px;background:rgba(48,21,16,0.96);color:#f9eed7;border:1px solid #d4af37;font-family:"Noto Serif",Georgia,serif;font-size:12.5px;font-weight:600;text-align:center;transition:opacity .25s;', '❖ ' + s);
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
  var sid = typeof slotId === 'object' ? (slotId.id || slotId.slot || '') : String(slotId);
  if (!sid || sid === 'root') return 'Du phương vô định';
  var fl = run && run.factionLive;
  if (fl) { var fk = Object.keys(fl).find(function (k) { return fl[k] && fl[k].slot === sid && (fl[k].ten || fl[k].name); }); if (fk) return fl[fk].ten || fl[fk].name; }
  var nc = run && run.noiChon && run.noiChon[sid];
  if (nc && (nc.tenMoi || nc.ten) && nc.ten !== sid) return nc.tenMoi || nc.ten;
  var inf = safe(function () { return TT.game.readCtx().world.info(sid); }, null);
  var wTen = (inf && (inf.ten || (inf.diaDanh && inf.diaDanh.ten))) || '';
  if (wTen && wTen !== sid && wTen.indexOf('slot.') !== 0) return wTen;
  var ct = TT && TT.content && TT.content.noiChon && TT.content.noiChon.get(sid);
  if (ct && ct.ten && ct.ten !== sid) return ct.ten;
  var wSl = TT && TT.map && ((TT.map.data && TT.map.data.slots) || TT.map.slots);
  var sl = Array.isArray(wSl) ? wSl.find(function (x) { return x && x.id === sid; }) : (wSl && wSl[sid]);
  if (sl && (sl.ten || sl.name) && (sl.ten || sl.name) !== sid) return sl.ten || sl.name;
  var h = 0; for (var i = 0; i < sid.length; i++) h = (h * 31 + sid.charCodeAt(i)) >>> 0;
  var T1 = ['Thanh', 'Huyền', 'Tử', 'Bích', 'Vân', 'Linh', 'Hàn', 'Xích', 'Thương', 'Ngọc', 'Lạc', 'Thiên', 'Cổ', 'Thái', 'Đan', 'Bạch'];
  var T2 = ['Vân', 'Thủy', 'Sơn', 'Hà', 'Tiêu', 'Phong', 'Nguyệt', 'Lâm', 'Dương', 'Trạch', 'Lăng', 'Khê', 'Hải', 'Thạch', 'Yên', 'Cảnh'];
  var DUOI = { kinh_do: 'Kinh Đô', thanh: 'Thành', tran: 'Trấn', thon: 'Thôn', phuong_thi: 'Phường Thị', linh_mach: 'Linh Mạch', khoang_mach: 'Khoáng Mạch', nui: 'Sơn', rung: 'Lâm', coc: 'Cốc', dong: 'Động', dam: 'Trạch', thac: 'Bộc', dinh: 'Phong' };
  var lo = (inf && inf.diaDanh && inf.diaDanh.loai) || (nc && nc.loai) || (sl && sl.loai) || '';
  return T1[h % 16] + ' ' + T2[(h >>> 4) % 16] + ' ' + (DUOI[lo] || 'Trấn');
}

        function layDanhSachNPC(run, boLoc) {
    var list = new Array(), npcs = (run && run.npc) || {}, nv = run && run.nhanVat;
    var gioiTim = (nv && nv.gioiTinh === 'nu') ? 'nam' : 'nu', tuDo = Boolean(CFG.tienDuyenTuDo);
    var members = (run && run.family && Array.isArray(run.family.members)) ? run.family.members : new Array();
    var fk = TT && TT.core && TT.core['character/family_kin'];
    var myTmId = (run && run.tongMon && run.tongMon.id) || '';
    Object.keys(npcs).forEach(function (id) {
      var n = npcs[id];
      if (!n || n.song === false || n.daChet || n.chet) return;
      var laConChau = (n.danhPhan === 'con' || n.danhPhan === 'con_cai' || n.danhPhan === 'chau' || n.danhPhan === 'hau_due' || (fk && fk.isPlayerDescendant && fk.isPlayerDescendant(run, id)));
      var laXuatThan = (new Array('cha_me', 'truong_boi', 'father', 'mother', 'sibling').indexOf(n.danhPhan) !== -1 || (fk && fk.isBirthKin && fk.isBirthKin(run, id)));
      var laGiaDinh = (laConChau || laXuatThan || members.indexOf(id) !== -1 || (fk && fk.isKinOfPlayer && fk.isKinOfPlayer(run, id)));
      var laDaoLu = (n.danhPhan === 'dao_lu' || n.danhPhan === 'concubine' || (fk && fk.isPlayerConsort && fk.isPlayerConsort(n)));
      var laDoDe = (n.danhPhan === 'do_de' || n.danhPhan === 'de_tu');
      var laDongMonThan = Boolean(myTmId && n.theLuc === myTmId && (Number(n.haoCam) || 0) >= 60);
      if (boLoc === 'ung_vien' && ((!tuDo && n.gioiTinh !== gioiTim) || laGiaDinh || laDaoLu || BAD_DP.indexOf(n.danhPhan) !== -1)) return;
      if (boLoc === 'dao_lu' && !laDaoLu) return;
      if (boLoc === 'con_chau' && !laConChau) return;
      if (boLoc === 'do_de' && !laDoDe) return;
      if (boLoc === 'gia_toc' && (n._phanTocId || (!laDaoLu && !laConChau && !laDoDe && !laGiaDinh && !laDongMonThan))) return;
      list.push({ key: id, npc: n, laConChau: laConChau, laDaoLu: laDaoLu, laDoDe: laDoDe, laGiaDinh: laGiaDinh });
    });
    return list;
  }
    function phanLoaiNhanMach(run) {
    var npcs = (run && run.npc) || {}, fk = TT && TT.core && TT.core['character/family_kin'];
    var sec = getMySect(run), cln = getMyClan(run), myIds = new Set();
    new Array(sec, cln).forEach(function (f) { if (f) { myIds.add(f.id); if (f.ov && f.ov.id) myIds.add(f.ov.id); } });
        var nhom = { dao_lu: new Array(), con_chau: new Array(), gia_dinh: new Array(), do_de: new Array(), bang_huu: new Array(), nguoi_quen: new Array() };
    Object.keys(npcs).forEach(function (id) {
      var n = npcs[id]; if (!n || n.song === false || n.daChet || n.chet) return;
      var dp = String(n.danhPhan || ''), laDl = dp === 'dao_lu' || dp === 'concubine' || (fk && fk.isPlayerConsort && fk.isPlayerConsort(n));
      var laCc = new Array('con', 'con_cai', 'chau', 'hau_due').indexOf(dp) !== -1 || (fk && fk.isPlayerDescendant && fk.isPlayerDescendant(run, id));
      var laGd = !laCc && ((fk && ((fk.isKinOfPlayer && fk.isKinOfPlayer(run, id)) || (fk.isBirthKin && fk.isBirthKin(run, id)))) || new Array('cha_me', 'truong_boi', 'father', 'mother', 'sibling').indexOf(dp) !== -1);
      var laSd = new Array('do_de', 'de_tu', 'su_phu', 'dong_mon').indexOf(dp) !== -1 || (n.theLuc && myIds.has(n.theLuc));
      var laBh = new Array('bang_huu', 'tri_ky', 'ket_nghia').indexOf(dp) !== -1;
      var laQuen = dp === 'quen_biet' && n.chuaGap === false;
      var it = { key: id, npc: n, dp: dp };
      if (laDl) nhom.dao_lu.push(it);
      else if (laCc) nhom.con_chau.push(it);
      else if (laGd) nhom.gia_dinh.push(it);
      else if (laSd) nhom.do_de.push(it);
            else if (laBh) nhom.bang_huu.push(it);
      else if (laQuen) nhom.nguoi_quen.push(it);
    });
    return nhom;
  }
      function layQuanHeThanNhan(run, id, n) {
    var fk = TT && TT.core && TT.core['character/family_kin'], dp = String((n && n.danhPhan) || '');
    var sec = getMySect(run), cln = getMyClan(run), myIds = new Set();
    new Array(sec, cln).forEach(function (f) { if (f) { myIds.add(f.id); if (f.ov && f.ov.id) myIds.add(f.ov.id); } });
    if (dp === 'dao_lu' || dp === 'concubine' || (fk && fk.isPlayerConsort && fk.isPlayerConsort(n))) return 'Đạo lữ';
    if (new Array('con', 'con_cai', 'chau', 'hau_due').indexOf(dp) !== -1 || (fk && fk.isPlayerDescendant && fk.isPlayerDescendant(run, id))) return 'Con cháu';
    if ((fk && ((fk.isKinOfPlayer && fk.isKinOfPlayer(run, id)) || (fk.isBirthKin && fk.isBirthKin(run, id)))) || new Array('cha_me', 'truong_boi', 'father', 'mother', 'sibling').indexOf(dp) !== -1) return 'Gia đình';
    if (new Array('do_de', 'de_tu', 'su_phu', 'dong_mon').indexOf(dp) !== -1 || (n && n.theLuc && String(n.theLuc).indexOf('royal:') !== 0 && myIds.has(n.theLuc))) return 'Đồng môn/Đồ đệ';
    if (new Array('bang_huu', 'tri_ky', 'ket_nghia').indexOf(dp) !== -1) return 'Bằng hữu';
    return '';
  }
  function quetThuNhanGietNguoiThan(run) {
    var npcs = (run && run.npc) || {}, d = getData(run), out = new Array(), seen = new Set((d && Array.isArray(d.boQuaHuyetThu)) ? d.boQuaHuyetThu : new Array());
    var laNguoiNha = function (kid) { var q = kid && npcs[kid] ? layQuanHeThanNhan(run, kid, npcs[kid]) : ''; return q === 'Đạo lữ' || q === 'Con cháu' || q === 'Gia đình'; };
    ((d && Array.isArray(d.huyetThuList)) ? d.huyetThuList : new Array()).forEach(function (rec) {
      if (!rec || !rec.victimId || seen.has(rec.victimId)) return;
      var kId = rec.killerId || (npcs[rec.victimId] && npcs[rec.victimId].killedBy) || '';
      if (kId && laNguoiNha(kId)) return;
      seen.add(rec.victimId);
      var vObj = npcs[rec.victimId] || { ten: rec.victimTen || 'Người thân' };
      var kObj = (kId && npcs[kId]) || (rec.killerTen ? { ten: rec.killerTen, song: false } : null);
      out.push({ victimId: rec.victimId, victim: vObj, quanHe: rec.quanHe || 'Người thân', killerId: kId, killer: kObj, namMat: Math.floor(Number(rec.namMat) || 0) });
    });
    Object.keys(npcs).forEach(function (id) {
      if (seen.has(id)) return;
      var n = npcs[id];
      if (!n || (n.song !== false && !n.daChet && !n.chet) || (!n.killedBy && n.deathCause !== 'npc')) return;
      var kId = n.killedBy || '';
      if (kId && laNguoiNha(kId)) return;
      var qh = layQuanHeThanNhan(run, id, n); if (!qh) return;
      seen.add(id);
      out.push({ victimId: id, victim: n, quanHe: qh, killerId: kId, killer: (kId && npcs[kId]) || null, namMat: Math.floor(Number(n.namMat) || 0) });
    });
    return out.sort(function (a, b) { return b.namMat - a.namMat; });
  }
  function ghiGiaTocKySu(run, nam, loai, vanBan) {
    var d = getData(run);
    if (!Array.isArray(d.giaTocKySu)) d.giaTocKySu = [];
    d.giaTocKySu.unshift({ nam: Math.floor(Number(nam || (run && run.nam) || 1000)), loai: loai || 'gia_toc', text: vanBan });
    if (d.giaTocKySu.length > 60) d.giaTocKySu.length = 60;
  }
          function layQuocGiaGiaTocChinh(run) {
    var clan = getMyClan(run);
    if (!clan) return '';
    var sl = (clan.live && clan.live.slot) || (clan.adm && clan.adm.slot) || '';
    if (!sl || String(sl).indexOf('slot.') !== 0) return '';
    var w = safe(function () { return TT.game.readCtx().world; }, null);
    var inf = w && typeof w.info === 'function' ? safe(function () { return w.info(sl); }, null) : null;
    return (inf && inf.quocGia) || '';
  }
      function timThanhThiTrongPhanToc(run, d) {
    var clan = getMyClan(run), qChinh = layQuocGiaGiaTocChinh(run);
    if (!clan) return new Array();
    var cSl = (clan.live && clan.live.slot) || (clan.adm && clan.adm.slot) || '';
    var used = new Set((d.phanTocList || new Array()).map(function (x) { return x.slot; }).concat(((clan.adm && clan.adm.branches) || new Array()).map(function (b) { return b && b.slot; })).filter(Boolean));
    if (cSl) used.add(cSl);
    var ctx = safe(function () { return TT.game.readCtx(); }, null), world = ctx && ctx.world;
    var fnM = TT && TT.core && TT.core['world/faction_new'], wSl = (world && Array.isArray(world.slots)) ? world.slots : new Array();
    return wSl.filter(function (s) {
      if (!s || !s.id || String(s.id).indexOf('slot.') !== 0 || used.has(s.id) || s.co_dinh || !s.dia_danh) return false;
      var inf = world && typeof world.info === 'function' ? safe(function () { return world.info(s.id); }, null) : null;
      return Boolean(inf && inf.diaDanh && new Array('kinh_do', 'thanh', 'tran', 'phuong_thi', 'thon').indexOf(inf.diaDanh.loai) !== -1);
    }).sort(function (a, b) {
      var ia = safe(function () { return world.info(a.id); }, null), ib = safe(function () { return world.info(b.id); }, null);
      var rA = (fnM && fnM.townHasRoom && safe(function () { return Boolean(fnM.townHasRoom(ctx, a.id)); }, false)) ? 0 : 1;
      var rB = (fnM && fnM.townHasRoom && safe(function () { return Boolean(fnM.townHasRoom(ctx, b.id)); }, false)) ? 0 : 1;
      return (((ia && ia.quocGia === qChinh) ? 0 : 2) + rA) - (((ib && ib.quocGia === qChinh) ? 0 : 2) + rB);
    });
  }
  function dongBoPhanTocBanDo(run, d) {
    var clanMain = getMyClan(run), brM = TT && TT.core && TT.core['admin/branch'], vasM = TT && TT.core && TT.core['admin/vassal'];
    if (!run || !d || !clanMain || !brM) return;
    if (!Array.isArray(d.phanTocList)) d.phanTocList = new Array();
    if (!Array.isArray(clanMain.adm.branches)) clanMain.adm.branches = new Array();
    var ctx = safe(function () { return TT.game.readCtx(); }, null), hoMain = String((run.nhanVat && run.nhanVat.ten) || 'Tần').trim().split(/\s+/)[0];
    d.phanTocList.forEach(function (pt) {
      if (!pt) return;
      var br = clanMain.adm.branches.find(function (b) { return b && ((pt.tocTruongId && b.keeper === pt.tocTruongId) || b.key === pt.id || b.slot === pt.slot); });
      if (!br) { var slM = pt.slot || (timThanhThiTrongPhanToc(run, d)[0] && timThanhThiTrongPhanToc(run, d)[0].id); if (!slM) return; br = { key: '', slot: slM, keeper: pt.tocTruongId || '' }; clanMain.adm.branches.push(br); }
      if (!br.key && brM.materialize) safe(function () { brM.materialize(ctx, clanMain.id, br); });
      delete br.doneYear; if (br.key) pt.id = br.key; if (br.slot) pt.slot = br.slot;
      if (pt.tocTruongId && run.npc && run.npc[pt.tocTruongId]) { br.keeper = pt.tocTruongId; var tr = run.npc[pt.tocTruongId]; tr._phanTocId = pt.id; tr.noiO = pt.slot; tr.oHienTai = pt.slot; tr.home = pt.slot; }
      else if (br.keeper) pt.tocTruongId = br.keeper;
      var tObj = CLAN_TIERS[(pt.cap || 1) - 1] || CLAN_TIERS[0];
      if (vasM && vasM.addVassal && pt.id && (!clanMain.adm.vassals || !clanMain.adm.vassals[pt.id])) safe(function () { vasM.addVassal(ctx, clanMain.id, clanMain.adm, pt.id, 95, 1); });
      if (pt.id && run.factionLive && run.factionLive[pt.id]) { run.factionLive[pt.id].ten = pt.ten; run.factionLive[pt.id].name = pt.ten; run.factionLive[pt.id].tier = tObj.coreKey; run.factionLive[pt.id].tang = tObj.coreKey; run.factionLive[pt.id].p = Math.max(tObj.p, Number(run.factionLive[pt.id].p) || 0); }
      if (pt.id && run.factionOverlay && run.factionOverlay[pt.id]) { run.factionOverlay[pt.id].name = pt.ten; run.factionOverlay[pt.id].ten = pt.ten; }
    });
    clanMain.adm.branches.forEach(function (br) {
      if (!br || !br.slot) return;
      if (!br.key && brM.materialize) safe(function () { brM.materialize(ctx, clanMain.id, br); });
      if (br.key && !d.phanTocList.some(function (x) { return x && (x.id === br.key || x.slot === br.slot); })) {
        d.phanTocList.push({ id: br.key, ten: hoMain + ' Gia ' + tenDiaDanh(run, br.slot), slot: br.slot, tocTruongId: br.keeper || '', cap: 1, uyDanh: 20, sanNghiep: 1, quy: 1500, nhanDinh: 6, namLap: Math.floor(Number(run.nam || 1000)), chaMeChoChon: '' });
      }
    });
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

    function donDepTrangThaiNam(run) {
    var d = getData(run);
    if (d && typeof d._lastGtYear === 'number' && d._lastGtYear > Math.floor(Number((run && run.nam) || 1000))) delete d._lastGtYear;
  }
  function layChuoiHuyetThong(run, npcId) {
    var chain = [], cur = npcId, npcs = (run && run.npc) || {}, guard = 0;
    while (cur && cur !== 'player' && npcs[cur] && guard < 15) {
      chain.push(cur);
      var n = npcs[cur], ps = Array.isArray(n.parents) ? n.parents : [n.cha, n.me].filter(Boolean);
      cur = ps.find(function (pid) { return pid && pid !== 'player' && npcs[pid]; }) || '';
      guard++;
    }
    return chain;
  }
    function kiemTraDieuKienPhanToc(run, npcId) {
    var n = run && run.npc && run.npc[npcId];
    if (!n || n.song === false || n.daChet) return 'Nhân vật không tồn tại!';
    if (tinhTuoiNpc(run, n) <= 40) return n.ten + ' phải trên 40 tuổi mới đủ lịch duyệt lập Phân Tộc!';
    if ((Number(n.canhGioi) || 0) < 1) return n.ten + ' phải đạt tối thiểu Luyện Khí (CG1) mới được lập Phân Tộc!';
    if (n._phanTocId || n._daPhanNhanh) return n.ten + ' thuộc chi nhánh đã phân gia (mỗi chi chỉ tách 1 lần)!';
    var chain = layChuoiHuyetThong(run, npcId);
    if (chain.some(function (id) { return run.npc[id] && (run.npc[id]._phanTocId || run.npc[id]._daPhanNhanh); })) {
      return 'Đường huyết thống này đã phân nhánh rồi, không thể tách thêm phân tộc!';
    }
                if (n.gioiTinh === 'nu') {
      var coBondDl = Array.isArray(n.bonds) && n.bonds.some(function (b) {
        return b && b.kind === 'consort' && run.npc[b.id] && run.npc[b.id].song !== false;
      });
      var coDl = coBondDl || Boolean(n._banDoiId && run.npc[n._banDoiId] && run.npc[n._banDoiId].song !== false) ||
        Object.keys(run.npc || {}).some(function (k) { var o = run.npc[k]; return o && o.song !== false && (o._banDoiId === npcId || (o.danhPhan === 'dao_lu' && o.tinhY === npcId)); });
      if (!coDl) return 'Nữ tu bắt buộc phải có Đạo Lữ mới được xuất giá lập Phân Tộc!';
    }
    return '';
  }
  function chuyenHoaPhanGiaGoc(run, d, fac) {
    if (!run || !fac) return;
    if (!Array.isArray(d.phanTocList)) d.phanTocList = [];
    var fo = run.factionOverlay || {}, vasMod = TT && TT.core && TT.core['admin/vassal'];
    Object.keys(fo).forEach(function (bid) {
      var b = fo[bid];
      if (!b || b.from !== fac.id || (b.origin !== 'split' && b.origin !== 'branch')) return;
      if (run.factionRel) {
        Object.keys(run.factionRel).forEach(function (rk) {
          if (rk.indexOf(bid) !== -1 && rk.indexOf(fac.id) !== -1) run.factionRel[rk] = { kind: 'vassal', lord: fac.id };
        });
      }
      if (vasMod && typeof vasMod.addVassal === 'function' && (!fac.adm.vassals || !fac.adm.vassals[bid])) {
        safe(function () { vasMod.addVassal(TT.game.readCtx(), fac.id, fac.adm, bid, 90, 1); });
      }
      var fdr = b.founder && run.npc && run.npc[b.founder];
      if (fdr) {
        if (BAD_DP.indexOf(fdr.danhPhan) !== -1) fdr.danhPhan = 'con';
        fdr.haoCam = Math.max(85, Number(fdr.haoCam) || 0); fdr._phanTocId = bid;
        layChuoiHuyetThong(run, b.founder).forEach(function (aid) { if (run.npc[aid]) run.npc[aid]._daPhanNhanh = true; });
      }
            if (!d.phanTocList.some(function (x) { return x.id === bid; })) {
        var sl = b.slot || (timThanhThiTrongPhanToc(run, d)[0] && timThanhThiTrongPhanToc(run, d)[0].id) || run.viTri;
        d.phanTocList.push({ id: bid, ten: b.name || ((fdr ? fdr.ten : 'Chi Thứ') + ' Phân Tộc'), slot: sl, tocTruongId: b.founder || '', cap: 1, uyDanh: 15, sanNghiep: 1, quy: 1000, nhanDinh: 6, namLap: Math.floor(run.nam || 1000), chaMeChoChon: '' });
      }
    });
  }
  function xuLyPhanTocChuKy(run, namNay, d, bk, fac) {
    if (!Array.isArray(d.phanTocList) || !d.phanTocList.length) return;
    var npcs = run.npc || {}, its = TT && TT.content && TT.content.items;
    var poolVat = its ? Array.from(its.values()).filter(function (it) { return it && ['linh_duoc', 'nguyen_lieu', 'yeu_tai'].indexOf(it.loai) !== -1 && (it.pham_cap || 1) <= 4; }) : [];
    d.phanTocList.forEach(function (pt) {
      var ttNpc = pt.tocTruongId && npcs[pt.tocTruongId], cg = (ttNpc && ttNpc.song !== false) ? (Number(ttNpc.canhGioi) || 0) : 0;
      pt.nhanDinh = (Number(pt.nhanDinh) || 5) + 1; pt.uyDanh = Math.min(100, (Number(pt.uyDanh) || 10) + 2 + cg);
      if (Math.random() < 0.35 && (pt.sanNghiep || 1) < (pt.cap || 1) * 2) pt.sanNghiep = (pt.sanNghiep || 1) + 1;
      var nxtTier = CLAN_TIERS[pt.cap || 1];
      if (nxtTier && pt.uyDanh >= nxtTier.reqUd && cg >= nxtTier.reqCg && (pt.quy || 0) >= nxtTier.reqLt * 0.4) {
        pt.cap = nxtTier.lv;
        if (run.factionLive && run.factionLive[pt.id]) { run.factionLive[pt.id].tier = nxtTier.key; run.factionLive[pt.id].p = nxtTier.p; }
        ghiGiaTocKySu(run, namNay, 'thang_cap', '🏯 Phân tộc [' + pt.ten + '] tích lũy uy danh vang dội một phương, chính thức tấn thăng lên ' + nxtTier.ten.split(' · ')[1] + '!');
      }
      pt.quy = (Number(pt.quy) || 500) + ((pt.sanNghiep || 1) * 180 + (pt.cap || 1) * 140) * (cg + 1);
      if (namNay % 5 === 0) {
        var congLt = Math.round(((pt.sanNghiep || 1) * 350 + (pt.cap || 1) * 500) * (1 + cg * 0.25));
        pt.quy = Math.max(200, pt.quy - Math.round(congLt * 0.5)); bk.lt += congLt;
        var vatTxt = '';
        if (poolVat.length) { var pk = poolVat[Math.floor(Math.random() * poolVat.length)]; bk.items[pk.id] = (bk.items[pk.id] || 0) + 1; vatTxt = ' & 1x [' + pk.ten + ']'; }
        if (fac) syncTongMon(run, fac, Math.round(congLt * 0.4), 1, 1, 0);
                var loiCn = '🏯 Chi thứ [' + pt.ten + '] (' + CLAN_TIERS[(pt.cap || 1) - 1].ten.split(' · ')[1] + ' · ' + (pt.sanNghiep || 1) + ' sản nghiệp) sai sứ dâng lễ cống nạp +' + num(congLt) + ' LT' + vatTxt + ' về Bảo Khố Bản Gia.';
        bk.logs.unshift('Năm ' + namNay + ': ' + loiCn); ghiGiaTocKySu(run, namNay, 'cong_nap', loiCn);
      }
    });
  }
  function timNuiTrongPhanDa(run, d, fac) {
    var ctx = safe(function () { return TT.game.readCtx(); }, null), w = ctx && ctx.world;
    if (!w || !fac || !Array.isArray(w.slots)) return [];
    var sSl = (fac.live && fac.live.slot) || fac.adm.slot || run.viTri, p0 = w.slot ? w.slot(sSl) : null;
    if (!p0) return [];
    var used = new Set((d.phanDaList || []).map(function (x) { return x.slot; }).concat(Object.keys(run.factionLive || {}).map(function (k) { return run.factionLive[k].slot; })));
    var FD = TT.core && TT.core['admin/found'];
    return w.slots.filter(function (s) {
      if (!s || !s.id || used.has(s.id) || (run.noiChon && run.noiChon[s.id] && run.noiChon[s.id].chuNhan)) return false;
      var dist = Math.hypot((s.x || 0) - (p0.x || 0), (s.y || 0) - (p0.y || 0));
      if (dist < 60 || dist > 450) return false;
      if ((d.phanDaList || []).some(function (pd) { var p1 = w.slot(pd.slot); return p1 && Math.hypot((s.x || 0) - (p1.x || 0), (s.y || 0) - (p1.y || 0)) < 50; })) return false;
      if (FD && typeof FD.isOpenGround === 'function' && !safe(function () { return FD.isOpenGround(ctx, s.id); }, false)) return false;
      var inf = safe(function () { return w.info(s.id); }, null);
      return inf && inf.diaDanh && ['nui', 'linh_mach', 'coc', 'dinh'].indexOf(inf.diaDanh.loai) !== -1;
    });
  }
  function xuLyPhanDaChuKy(run, namNay, d, bk, fac) {
    if (!fac || fac.adm.kind !== 'sect') return;
    if (!Array.isArray(d.phanDaList)) d.phanDaList = [];
    var maxPd = [0, 0, 1, 2, 3, 5][getTierInfo(fac.adm, fac.live).lv || 1] || 0, npcs = run.npc || {};
    if (d.phanDaList.length < maxPd) {
      var nuiTr = timNuiTrongPhanDa(run, d, fac);
      Object.keys(npcs).forEach(function (nid) {
        var n = npcs[nid];
        if (!nuiTr.length || d.phanDaList.length >= maxPd || !n || n.song === false || n.daChet || n._phanDaId) return;
        if ((n.danhPhan !== 'xuat_son' && n.factionRank !== 'xuat_son') || (Number(n.canhGioi) || 0) < 3 || n.tamTinh === 'hiem' || (Number(n.haoCam) || 0) < 75) return;
        if (Math.random() >= 0.12) return;
        var sl = nuiTr.shift(), pdId = 'pd_' + namNay + '_' + nid, tenPd = (n.ten.split(' ').pop() || 'Thanh Vân') + ' Phân Đà';
        n._phanDaId = pdId; n.oHienTai = sl.id; n.noiGap = sl.id;
        if (run.noiChon) { if (!run.noiChon[sl.id]) run.noiChon[sl.id] = {}; run.noiChon[sl.id].tenMoi = tenPd; run.noiChon[sl.id].tenSeed = String(run.seed || ''); }
        d.phanDaList.push({ id: pdId, ten: tenPd, slot: sl.id, daChuId: nid, cap: 1, uyDanh: 20, deTu: 8, quy: 1000, namLap: namNay });
        var msgPd = '⛩️ Trưởng lão xuất sơn [' + n.ten + '] cảm niệm ân sư, khai sơn lập [' + tenPd + '] tại ' + tenDiaDanh(run, sl.id) + ' làm phiên dậu cho Chủ Tông!';
        d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: namNay, loai: 'phan_da', text: msgPd }); toast(msgPd);
      });
    }
    var its = TT.content && TT.content.items, poolLd = its ? Array.from(its.values()).filter(function (x) { return x && ['linh_duoc', 'nguyen_lieu'].indexOf(x.loai) !== -1 && (x.pham_cap || 1) <= 3; }) : [];
    d.phanDaList.forEach(function (pd) {
      var dc = pd.daChuId && npcs[pd.daChuId], cg = (dc && dc.song !== false) ? (Number(dc.canhGioi) || 3) : 3;
      pd.deTu = (Number(pd.deTu) || 8) + 1; pd.uyDanh = Math.min(100, (Number(pd.uyDanh) || 15) + 2);
      if (pd.cap < 3 && pd.uyDanh >= pd.cap * 35 && cg >= pd.cap + 2) pd.cap++;
      if (namNay % 5 === 0) {
        var ltCn = pd.cap * 300 + (cg - 2) * 150, vatTxt = ''; bk.lt += ltCn;
        if (poolLd.length) { var pk = poolLd[Math.floor(Math.random() * poolLd.length)]; bk.items[pk.id] = (bk.items[pk.id] || 0) + 1; vatTxt = ' & 1x [' + pk.ten + ']'; }
        syncTongMon(run, fac, Math.round(ltCn * 0.5), 1, 1, 0);
        var loiCn = '⛩️ [' + pd.ten + '] (' + pd.cap + '★) sai đệ tử dâng lễ cống nạp +' + num(ltCn) + ' LT' + vatTxt + ' về Bảo Khố Chủ Tông.';
        bk.logs.unshift('Năm ' + namNay + ': ' + loiCn); d.suKien.unshift({ nam: namNay, loai: 'phan_da', text: loiCn });
      }
    });
  }
  	
            var QUOC_GIA_5 = new Array('ung', 'thinh', 'luong', 'viem', 'minh');
  var QUOC_TEN_GOC = { ung: 'Đại Ung', thinh: 'Thịnh Quốc', luong: 'Lương Quốc', viem: 'Viêm Quốc', minh: 'Bắc Minh' };
        function ghiThienHaSu(d, nam, loai, txt, slot, label) {
    if (!Array.isArray(d.thienHaSu)) d.thienHaSu = new Array();
    var yr = Math.floor(Number(nam) || 1000), sl = slot || '';
    d.thienHaSu.unshift({ nam: yr, loai: loai || 'the_cuc', text: txt, slot: sl, label: label || '' });
    if (d.thienHaSu.length > 60) d.thienHaSu.length = 60;
    var r = safe(function () { return TT.state().run; }, null);
    if (r) {
      if (!Array.isArray(r.log)) r.log = new Array();
      var sach = String(txt || '').replace(/^[^\w\u00C0-\u1EF9\[]+\s*/, '');
      var daCo = r.log.slice(0, 8).some(function (x) { return x && x.text === sach; });
      if (!daCo && sach) {
        r.log.unshift({ nam: Number(r.nam || yr), group: 'thien_ha', slot: sl || r.viTri, text: sach });
        if (r.log.length > 120) r.log.length = 120;
      }
    }
  }
  function layDaiThanhTriNuoc(run, q) {
    var w = safe(function () { return TT.game.readCtx().world; }, null);
    if (!w || !Array.isArray(w.slots)) return new Array();
    var kd = new Array(), thanh = new Array();
    w.slots.forEach(function (s) {
      var inf = s && w.info(s.id);
      if (!inf || inf.quocGia !== q || !inf.diaDanh) return;
      var lo = inf.diaDanh.loai;
      if (lo === 'kinh_do') kd.push({ id: s.id, ten: inf.ten || s.id, loai: lo, x: s.x || 0, y: s.y || 0 });
      else if (lo === 'thanh') thanh.push({ id: s.id, ten: inf.ten || s.id, loai: lo, x: s.x || 0, y: s.y || 0 });
    });
    return kd.concat(thanh.slice(0, 5));
  }
  function tinhThangHanhQuan(run, fromSlot, toSlot) {
    var w = safe(function () { return TT.game.readCtx().world; }, null);
    var p1 = w && w.slot && fromSlot ? w.slot(fromSlot) : null, p2 = w && w.slot && toSlot ? w.slot(toSlot) : null;
    if (!p1 || !p2) return 4;
    var dist = Math.hypot((p2.x || 0) - (p1.x || 0), (p2.y || 0) - (p1.y || 0));
    return Math.max(2, Math.min(15, Math.round(dist / 65)));
  }
    function xuLyNuoiBinhVaHanhQuan(run, namNay, d, fac) {
    var td = initTrieuDinh5Nuoc(run, d), nv = run.nhanVat || {}, bk = initBaoKho(d);
    QUOC_GIA_5.forEach(function (q) {
      var nc = td[q]; if (!nc || !nc.laMainDe) return;
      if (typeof nc.binhSo !== 'number') nc.binhSo = 2000;
      if (typeof nc.siKhi !== 'number') nc.siKhi = 80;
      if (typeof nc.capQuan !== 'number') nc.capQuan = 1;
      var luong = Math.max(1500, Math.round(nc.binhSo * 0.8) + 1500);
      if ((nv.linhThach || 0) >= luong) { nv.linhThach -= luong; nc.siKhi = Math.min(100, nc.siKhi + 3); }
      else if ((bk.lt || 0) >= luong) { bk.lt -= luong; nc.siKhi = Math.min(100, nc.siKhi + 3); }
      else { nc.siKhi = Math.max(20, nc.siKhi - 15); nc.binhSo = Math.max(200, Math.round(nc.binhSo * 0.85)); toast('⚠ Thiếu ' + num(luong) + ' LT quân lương tại [' + nc.quocHieu + '], sĩ khí giảm & binh sĩ đào ngũ!'); }
    });
    if (!Array.isArray(d.chienDichList)) d.chienDichList = new Array();
    d.chienDichList.forEach(function (cd) {
      if (cd && !cd.daToi && Number(run.nam || 1000) >= cd.namToi) {
        cd.daToi = true;
        var msg = '🚩 Đại quân của [' + cd.tuongTen + '] đã hành quân tới dưới chân thành [' + cd.thanhTen + ']! Vào [🌍 Thiên Hạ] để khai chiến công thành!';
        ghiThienHaSu(d, namNay, 'chien_tranh', msg, cd.slotDich, cd.thanhTen); toast(msg);
      }
    });
  }
          function initTrieuDinh5Nuoc(run, d) {
    if (!d.trieuDinh) d.trieuDinh = {};
    var fl = (run && run.factionLive) || {}, fo = (run && run.factionOverlay) || {}, rels = (run && run.factionRel) || {};
    var w = safe(function () { return TT.game.readCtx().world; }, null), slotByQuoc = {};
    if (w && Array.isArray(w.slots) && typeof w.info === 'function') {
      var scanList = (Array.isArray(w.majorCities) && w.majorCities.length) ? w.majorCities : w.slots;
      scanList.forEach(function (it) {
        var sid = typeof it === 'string' ? it : (it && (it.slot || it.id));
        if (!sid || String(sid).indexOf('slot.') !== 0) return;
        var inf = safe(function () { return w.info(sid); }, null);
        if (inf && inf.quocGia && inf.diaDanh && inf.diaDanh.loai === 'kinh_do' && !slotByQuoc[inf.quocGia]) {
          slotByQuoc[inf.quocGia] = { slot: sid, ten: inf.ten || inf.diaDanh.ten };
        }
      });
    }
                var ryMod = TT && TT.core && TT.core['world/royal'], ctxR = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content });
    if (!d.seenRoyalEvents) d.seenRoyalEvents = {};
    var facMig = getMyFaction(run), sKeyMig = facMig && ((ryMod && typeof ryMod.ownSectKey === 'function' ? safe(function () { return ryMod.ownSectKey(ctxR); }, '') : '') || (facMig.ov && facMig.ov.id) || (facMig.live && facMig.live.slot) || facMig.id);
    if (sKeyMig && Array.isArray(d.thienHaSu) && !d._daVaHoQuocCu) {
      d._daVaHoQuocCu = true;
      d.thienHaSu.forEach(function (ev) {
        var qM = ev && QUOC_GIA_5.find(function (x) { return ev.slot ? (d.trieuDinh[x] && d.trieuDinh[x].slot === ev.slot) : (ev.text && ev.text.indexOf(QUOC_TEN_GOC[x]) !== -1 || (d.trieuDinh[x] && ev.text.indexOf(d.trieuDinh[x].quocHieu) !== -1)); });
        if (qM && ev.text && (ev.text.indexOf('sắc phong Hộ Quốc Tông Môn') !== -1 || ev.text.indexOf('đảo chính lập nên') !== -1)) {
          if ((getTierInfo(facMig.adm, facMig.live).lv || 1) < 3) { facMig.adm.tier = 'dai_tong_mon'; facMig.adm._modLv = 3; if (facMig.live) { facMig.live.tier = 'dai_tong_mon'; facMig.live.tang = 'dai_tong_mon'; facMig.live._modLv = 3; } }
          var relM = run.factionRel || (run.factionRel = {});
          Object.keys(relM).forEach(function (rk) { if (rk.indexOf('royal:' + qM) !== -1 && relM[rk] && relM[rk].kind === 'protector') delete relM[rk]; });
          relM['royal:' + qM + '|' + sKeyMig] = { kind: 'protector', lord: sKeyMig }; relM[sKeyMig + '|royal:' + qM] = { kind: 'protector', lord: sKeyMig };
        }
      });
    }
    QUOC_GIA_5.forEach(function (q) {
      var rid = 'royal:' + q, rf = fl[rid], ov = fo[rid], dyn = rf && rf.dynasty;
      var sl = (ov && ov.slot) || (rf && rf.slot) || (slotByQuoc[q] && slotByQuoc[q].slot) || '';
      var tenKinh = (slotByQuoc[q] && slotByQuoc[q].ten) || (sl && w && w.info ? safe(function () { return w.info(sl).ten; }, '') : '');
      var seats = (run.factionSeats && run.factionSeats[rid]) || {}, hdId = seats['leader.0'] || (rf && rf.head) || '';
      var hdNpc = hdId && hdId !== 'player' && run.npc && run.npc[hdId], cur = d.trieuDinh[q];
      var hqId = (ryMod && typeof ryMod.protectorOf === 'function') ? safe(function () { return ryMod.protectorOf(run, rid); }, '') : '';
      var rSum = (ryMod && typeof ryMod.royalSummary === 'function') ? safe(function () { return ryMod.royalSummary(ctxR, rid); }, null) : null;
      var hqTen = (rSum && rSum.protector && rSum.protector.name) || (hqId ? tenTheLucNpc(run, hqId) : '') || 'Chưa có';
      if (rSum && rSum.protector && rSum.protector.levelName) hqTen += ' (' + rSum.protector.levelName + ')';
      var qHieu = (dyn && dyn.name) || (ov && ov.name) || QUOC_TEN_GOC[q];
      var vuaTen = hdId === 'player' ? ((run.nhanVat && run.nhanVat.ten) || 'Bản Tôn') : ((hdNpc && hdNpc.ten) || ('Quốc Chủ ' + QUOC_TEN_GOC[q]));
      if (hqId && cur && cur.hoQuocId && cur.hoQuocId !== hqId && !d.seenRoyalEvents['hq_' + q + '_' + hqId]) {
        d.seenRoyalEvents['hq_' + q + '_' + hqId] = true;
        ghiThienHaSu(d, Math.floor(run.nam || 1000), 'hoang_trieu', '🛡 Triều đình [' + qHieu + '] sắc phong [' + tenTheLucNpc(run, hqId) + '] làm Hộ Quốc Tông Môn!', sl, qHieu);
      }
      ((rf && Array.isArray(rf.annals)) ? rf.annals : new Array()).forEach(function (an) {
        if (!Array.isArray(an) || an[0] <= 900) return;
        var aKey = q + '_' + an[0] + '_' + an[1] + '_' + an[2];
        if (d.seenRoyalEvents[aKey]) return;
        d.seenRoyalEvents[aKey] = true;
        var vA = an[2] && run.npc && run.npc[an[2]], tA = vA ? vA.ten : vuaTen;
        if (an[1] === 'dynasty') ghiThienHaSu(d, an[0], 'hoang_trieu', '👑 Biến cố triều đình [' + QUOC_TEN_GOC[q] + ']: Lập triều đại mới [' + qHieu + ']!', sl, qHieu);
        else if (an[1] === 'head') ghiThienHaSu(d, an[0], 'hoang_trieu', '👑 Tân đế [' + tA + '] chính thức đăng cơ tại [' + qHieu + ']!', sl, qHieu);
      });
      if (cur && cur.laMainDe) {
        cur.royalFid = rid; cur.slot = sl || cur.slot; if (tenKinh) cur.kinhDo = tenKinh;
        if (typeof apDungMainDeVaoGame === 'function') apDungMainDeVaoGame(run, cur, getMyFaction(run));
        return;
      }
      d.trieuDinh[q] = { nuoc: q, royalFid: rid, slot: sl, kinhDo: tenKinh || QUOC_TEN_GOC[q], quocHieu: qHieu, hoangDe: vuaTen, thoCon: (cur && cur.thoCon) || 32, hoQuocId: hqId || '', hoQuocTen: hqTen, laMainDe: hdId === 'player' };
    });
    return d.trieuDinh;
  }
                      function dongBoHoangTocCuaMain(run, rid) {
    if (!run || !rid) return;
    var seats = (run.factionSeats || (run.factionSeats = {}))[rid] = (run.factionSeats[rid] || {});
    var npcs = run.npc || {}, fk = TT && TT.core && TT.core['character/family_kin'];
    var clan = getMyClan(run), heirId = clan && clan.adm && clan.adm.heir;
    Object.keys(seats).forEach(function (sk) {
      var nid = seats[sk], n = npcs[nid]; if (nid === 'player') return;
      if (!n || n.song === false || n.daChet || !n._tuocViHoangGia) delete seats[sk];
    });
    Object.keys(npcs).forEach(function (nid) {
      var n = npcs[nid]; if (!n) return;
      var inSeat = Object.keys(seats).some(function (sk) { return seats[sk] === nid; });
      if ((n.theLuc === rid || n.faction === rid) && !inSeat) {
        delete n.theLuc; delete n.faction; delete n.seat; delete n.factionRank; delete n._tuocViHoangGia;
        if (String(nid).indexOf('npc.thanh_vien') === 0 || String(nid).indexOf('v:') === 0) delete npcs[nid];
      }
    });
    delete seats['ancestor.0']; seats['leader.0'] = 'player';
    var datGhe = function (sk, rk, nid, tv) {
      var n = npcs[nid]; if (!n || n._phanTocId) return;
      Object.keys(seats).forEach(function (k) { if (seats[k] === nid) delete seats[k]; });
      seats[sk] = nid; n.theLuc = rid; n.faction = rid; n.seat = sk; n.factionRank = rk; n._tuocViHoangGia = tv;
    };
    var dls = layDanhSachNPC(run, 'dao_lu').sort(function (a, b) {
      var ca = (a.key === run.mainConsort || a.npc._vaiVeHauCung === 'chinh_that' || a.npc.danhPhan === 'dao_lu') ? 0 : 1;
      var cb = (b.key === run.mainConsort || b.npc._vaiVeHauCung === 'chinh_that' || b.npc.danhPhan === 'dao_lu') ? 0 : 1;
      return ca - cb;
    });
    dls.slice(0, 8).forEach(function (dl, i) {
      var tv = i === 0 ? (laNu(dl.npc.gioiTinh) ? 'Hoàng Hậu' : 'Hoàng Phu') : (laNu(dl.npc.gioiTinh) ? (i === 1 ? 'Hoàng Quý Phi' : 'Phi Tần') : 'Trắc Phu');
      datGhe('elder.' + i, 'elder', dl.key, tv);
    });
    var cons = layDanhSachNPC(run, 'con_chau').map(function (x) { return x.key; }).filter(function (id) { return !npcs[id]._phanTocId; });
    cons.sort(function (a, b) { return (a === heirId ? -9999 : 0) - (b === heirId ? -9999 : 0) || ((Number(npcs[a].namSinh) || 9999) - (Number(npcs[b].namSinh) || 9999)); });
    if (cons[0]) datGhe('vice_leader.0', 'vice_leader', cons[0], 'Thái Tử');
    var coreIdx = 0; while (seats['core_disciple.' + coreIdx] && coreIdx < 16) coreIdx++;
    cons.slice(1).forEach(function (cid) { if (coreIdx < 16) datGhe('core_disciple.' + (coreIdx++), 'core_disciple', cid, laNu(npcs[cid].gioiTinh) ? 'Công Chúa' : 'Hoàng Tử'); });
    var pPar = (fk && fk.playerParents) ? fk.playerParents(run) : new Array();
    Object.keys(npcs).forEach(function (id) {
      var n = npcs[id]; if (coreIdx >= 16 || !n || n.song === false || n.daChet || n.seat || n._phanTocId || pPar.indexOf(id) !== -1) return;
      var ps = Array.isArray(n.parents) ? n.parents : new Array(n.cha, n.me).filter(Boolean);
      var laAe = n.danhPhan === 'sibling' || n._huynhDe || (pPar.length && ps.some(function (p) { return pPar.indexOf(p) !== -1; }));
      if (laAe) datGhe('core_disciple.' + (coreIdx++), 'core_disciple', id, laNu(n.gioiTinh) ? 'Quận Chúa' : 'Vương Gia');
    });
  }
  function boNhiemGheHoangTri(run, rid, nhom, npcKey) {
    var seats = (run.factionSeats || (run.factionSeats = {}))[rid] = (run.factionSeats[rid] || {});
    var n = run.npc && run.npc[npcKey]; if (!n) return '';
    Object.keys(seats).forEach(function (sk) { if (seats[sk] === npcKey) delete seats[sk]; });
    var sk = '', rank = '';
    if (nhom === 'thai_tu') { sk = 'vice_leader.0'; rank = 'vice_leader'; n._tuocViHoangGia = 'Thái Tử'; }
    else if (nhom === 'quoc_su') { sk = 'guardian.0'; rank = 'guardian'; n._tuocViHoangGia = 'Hộ Quốc Quốc Sư'; }
    else if (nhom === 'hau_phi') {
      var i = 0; while (seats['elder.' + i] && i < 8) i++;
      if (i >= 8) return 'Đã đủ 8 ghế Hoàng Hậu / Phi Tần!';
      sk = 'elder.' + i; rank = 'elder'; n._tuocViHoangGia = laNu(n.gioiTinh) ? (i === 0 ? 'Hoàng Hậu' : 'Hoàng Quý Phi') : 'Nội Các Đại Thần';
    } else {
      var j = 0; while (seats['core_disciple.' + j] && j < 16) j++;
      if (j >= 16) return 'Đã đủ 16 ghế Hoàng Thân / Tướng Lĩnh!';
      sk = 'core_disciple.' + j; rank = 'core_disciple';
      var laCon = n.danhPhan === 'con' || n.danhPhan === 'con_cai';
      n._tuocViHoangGia = laCon ? (laNu(n.gioiTinh) ? 'Công Chúa' : 'Hoàng Tử') : (laNu(n.gioiTinh) ? 'Quận Chúa' : 'Vương Gia');
    }
    seats[sk] = npcKey; n.theLuc = rid; n.faction = rid; n.seat = sk; n.factionRank = rank;
    return '';
  }
  function apDungMainDeVaoGame(run, nc, fac) {
    if (!run || !nc || !nc.laMainDe) return;
    var nv = run.nhanVat || {}, nam = Math.floor(Number(run.nam || 1000)), hoMain = String(nv.ten || 'Thiên').trim().split(/\s+/)[0];
        var rid = 'royal:' + nc.nuoc; nc.royalFid = rid;
    var fl = run.factionLive || (run.factionLive = {}), fo = run.factionOverlay || (run.factionOverlay = {}), adms = run.admin || (run.admin = {});
    var ry = TT && TT.core && TT.core['world/royal'], namLap = nc.namLapTrieu || (nc.namLapTrieu = nam);
    if (ry && typeof ry.changeDynasty === 'function' && !nc._daChangeDynasty) {
      nc._daChangeDynasty = true;
      var keepIds = Object.keys(run.npc || {}).filter(function (k) { return run.npc[k] && run.npc[k]._tuocViHoangGia; });
      safe(function () { ry.changeDynasty(TT.game.readCtx(), rid, { emperor: 'player', surname: hoMain, keep: keepIds }); });
    }
            var rf = fl[rid] || (fl[rid] = { id: rid, slot: nc.slot, p: 90, tier: 'the_gia' });
    delete rf.manorEvent; delete rf.story;
    rf.name = nc.quocHieu; rf.ten = nc.quocHieu; rf.head = 'player'; rf.tier = 'the_gia'; rf.tang = 'the_gia'; rf.p = Math.max(85, Number(rf.p) || 85);
    rf.dynasty = { surname: hoMain, since: namLap, name: nc.quocHieu };
    rf.annals = new Array(new Array(namLap, 'dynasty', ':' + hoMain));
    fo[rid] = Object.assign({}, fo[rid] || {}, { kind: 'royal', name: nc.quocHieu, ten: nc.quocHieu, surname: hoMain, slot: nc.slot || rf.slot || '', origin: 'royal', year: namLap });
                delete fo[rid].tier;
    if (adms[rid]) delete adms[rid];
    delete run.royalBirth;
    if (!run.clanJoin || String(run.clanJoin.key || '').indexOf('royal:') === 0) run.clanJoin = { key: rid, via: 'player', since: namLap, kind: 'blood' };
    dongBoHoangTocCuaMain(run, rid);
    nc.hoangDe = 'Thánh Đế ' + (nv.ten || 'Bản Tôn');
        if (adms['new:clan_royal']) { delete adms['new:clan_royal']; delete fl['new:clan_royal']; delete fo['new:clan_royal']; if (run.factionSeats) delete run.factionSeats['new:clan_royal']; }
            var cln = getMyClan(run);
    if (cln && cln.id) {
      var relC = run.factionRel || (run.factionRel = {});
      relC[rid + '|' + cln.id] = { kind: 'ally' };
      relC[cln.id + '|' + rid] = { kind: 'ally' };
    }
    if (fac) {
      var rels = run.factionRel || (run.factionRel = {});
      Object.keys(rels).forEach(function (rk) { if (rk.indexOf(rid) !== -1) delete rels[rk]; });
      rels[rid + '|' + fac.id] = { kind: 'protector', lord: fac.id };
      rels[fac.id + '|' + rid] = { kind: 'protector', lord: fac.id };
      nc.hoQuocId = fac.id; nc.hoQuocTen = (fac.live && (fac.live.name || fac.live.ten)) || fac.adm.name || fac.adm.ten || 'Thiên Đạo Tông';
    }
    if (TT && TT.game && TT.game.store && typeof TT.game.store.setState === 'function') safe(function () { TT.game.store.setState(function (st) { return Object.assign({}, st, { run: run }); }); });
    if (TT && TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(run); });
  }
          function sinhQuanHungTheGioi(run, namNay, d) {
    var npcs = run.npc || (run.npc = {}), slots = layDanhSachSlotHopLe();
    var songList = Object.keys(npcs).filter(function (k) { var n = npcs[k]; return n && n.song !== false && !n.daChet && !n.chet; });
    if (songList.length >= 125 || !slots.length) return;
    var npcMod = TT.core && TT.core['character/npc'], ctx = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content });
    var tplTk = TT.content && TT.content.npc && TT.content.npc.get('npc.thien_kieu');
    var tplDd = TT.content && TT.content.npc && (TT.content.npc.get('npc.du_dang_tong_mon') || TT.content.npc.get('npc.thu_sinh_linh_can'));
    var flIds = Object.keys(run.factionLive || {}).filter(function (k) { return k.indexOf('royal:') !== 0; });
    for (var i = 0; i < 6; i++) {
      var isTk = Math.random() < 0.2, tpl = (isTk && tplTk) ? tplTk : tplDd;
      if (!npcMod || typeof npcMod.taoNpc !== 'function' || !tpl) break;
      var sl = slots[Math.floor(Math.random() * slots.length)], cg = isTk ? (1 + Math.floor(Math.random() * 3)) : Math.floor(Math.random() * 3);
      var fid = (flIds.length && Math.random() < 0.45) ? flIds[Math.floor(Math.random() * flIds.length)] : '';
      var nid = safe(function () { return npcMod.taoNpc(ctx, tpl, null, { quiet: true, canhGioi: cg, theLuc: fid || void 0 }); }, '');
      var n = nid && npcs[nid];
      if (n) {
        n.oHienTai = sl; n.noiGap = sl; n.que = sl;
        if (n.phamChat === 'thien_kieu') ghiThienHaSu(d, namNay, 'tu_si', '🌟 Thiên Kiêu [' + n.ten + '] (' + tenCanhGioi(cg, 0) + ') xuất thế hành tẩu tại [' + tenDiaDanh(run, sl) + ']!', sl, n.ten);
      }
    }
  }
      function xuLyTheGioiSong(run, namNay, d, fac) {
    var td = initTrieuDinh5Nuoc(run, d), npcs = run.npc || {}, bk = initBaoKho(d), slots = layDanhSachSlotHopLe();
    var bondsM = TT && TT.core && TT.core['character/npc_bonds'], ctxW = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content });
    if (namNay % 4 === 0) sinhQuanHungTheGioi(run, namNay, d);
    var ids = Object.keys(npcs).filter(function (k) { var n = npcs[k]; return n && n.song !== false && !n.daChet && !laNpcDacBietGoc(n); });
    var start = (namNay * 24) % Math.max(1, ids.length), batch = ids.slice(start, start + 24);
    var flIds = Object.keys(run.factionLive || {}).filter(function (k) { return k.indexOf('royal:') !== 0 && run.factionLive[k] && run.factionLive[k].kind !== 'clan'; });
    batch.forEach(function (nid, bIdx) {
      var n = npcs[nid], cg = Number(n.canhGioi) || 0, ranhRoi = !n.trip && !n.theLuc && !n.danhPhan;
      if (typeof n._seenCg !== 'number') n._seenCg = cg;
      if (cg > n._seenCg) {
        n._seenCg = cg;
        var slDp = n.oHienTai || n.noiGap || run.viTri;
        if (cg >= 3) ghiThienHaSu(d, namNay, 'tu_si', '⚡ Cường giả [' + n.ten + '] độ kiếp thành công tại [' + tenDiaDanh(run, slDp) + '], tấn thăng ' + tenCanhGioi(cg, 0) + '!', slDp, n.ten);
      }
      if (ranhRoi && slots.length && Math.random() < 0.18) {
        var des = slots[Math.floor(Math.random() * slots.length)]; n.oHienTai = des; n.noiGap = des;
      }
      if (ranhRoi && flIds.length && Math.random() < 0.05) {
        var fidJoin = flIds[Math.floor(Math.random() * flIds.length)]; n.theLuc = fidJoin;
        if (run.factionLive[fidJoin] && run.factionLive[fidJoin].slot) { n.oHienTai = run.factionLive[fidJoin].slot; n.noiGap = n.oHienTai; }
      }
      var daCoDl = (bondsM && bondsM.hasConsort) ? safe(function () { return bondsM.hasConsort(ctxW, nid); }, false) : Boolean(n._banDoiId);
      if (ranhRoi && !daCoDl && bIdx + 1 < batch.length && Math.random() < 0.02) {
        var mId = batch[bIdx + 1], m = npcs[mId];
        var hopCuoi = (m && !m.trip && !m.danhPhan) && ((bondsM && bondsM.canMarry) ? safe(function () { return bondsM.canMarry(ctxW, nid, n, mId, m); }, false) : (!m._banDoiId && m.gioiTinh !== n.gioiTinh && Math.abs((Number(m.canhGioi) || 0) - cg) <= 1));
        if (hopCuoi) {
          var okWed = (bondsM && bondsM.wedNpcs) ? safe(function () { return bondsM.wedNpcs(ctxW, nid, mId); }, false) : false;
          if (!okWed) { n._banDoiId = mId; m._banDoiId = nid; }
          var slKg = n.oHienTai || run.viTri;
          ghiThienHaSu(d, namNay, 'tu_si', '💞 Tu sĩ [' + n.ten + '] cùng [' + m.ten + '] kết làm đạo lữ tại [' + tenDiaDanh(run, slKg) + '].', slKg, n.ten + ' & ' + m.ten);
        }
      }
    });
       var soDe = 0;
    QUOC_GIA_5.forEach(function (q) {
      var nc = td[q];
      if (!nc) return;
      if (nc.laMainDe) {
        soDe++;
        if (fac) syncTongMon(run, fac, 150, 1, 0, 0);
        return;
      }
      nc.thoCon = Math.max(0, (Number(nc.thoCon) || 30) - 1);
      if (nc.thoCon <= 0) {
        var cuHd = nc.hoangDe || ('Quốc Chủ ' + QUOC_TEN_GOC[q]);
        nc.thoCon = 32;
        if (!d.doatDichPending) {
          d.doatDichPending = { nuoc: q, quocHieu: nc.quocHieu, cuHoangDe: cuHd, nam: namNay };
          ghiThienHaSu(d, namNay, 'hoang_trieu', '👑 [' + cuHd + '] tại [' + nc.quocHieu + '] băng hà, triều đình nổ ra biến cố Đoạt Đích!', nc.slot || '', nc.quocHieu);
          toast('👑 Biến cố triều đình: [' + cuHd + '] tại [' + nc.quocHieu + '] băng hà! Vào [Tông Môn → Thiên Hạ] để can thiệp!');
        } else {
          nc.hoangDe = 'Tân Vương ' + nc.quocHieu;
          ghiThienHaSu(d, namNay, 'hoang_trieu', '👑 [' + cuHd + '] tại [' + nc.quocHieu + '] băng hà, tân vương kế vị.', nc.slot || '', nc.quocHieu);
        }
      }
    });
    if (soDe > 0 && namNay % 5 === 0) {
      bk.lt += soDe * 500;
      ghiThienHaSu(d, namNay, 'hoang_trieu', '👑 Triều đình ' + soDe + ' nước dâng thuế hoàng gia +' + num(soDe * 500) + ' LT vào Bảo Khố.');
    }
  }
      function tenTheLucNpc(r, fid) {
    if (!fid) return 'Tán Tu';
    var facMe = getMyFaction(r);
    if (facMe && facMe.id === fid) return (facMe.live && (facMe.live.name || facMe.live.ten)) || facMe.adm.ten || 'Bản Tông';
    var fl = (r && r.factionLive && r.factionLive[fid]) || {}, fo = (r && r.factionOverlay && r.factionOverlay[fid]) || {};
    var fnMod = TT && TT.core && TT.core['world/faction_name'];
    var disp = (fo && fo.kind && fnMod && typeof fnMod.factionDisplayName === 'function') ? safe(function () { return fnMod.factionDisplayName(fo); }, '') : '';
    var ddObj = TT && TT.content && TT.content.diaDanh && TT.content.diaDanh.get(fid);
    var nm = fl.ten || fl.name || disp || fo.name || fo.ten || (ddObj && ddObj.ten) || '';
    if (nm) return nm;
    var sl = fl.slot || fo.slot || (String(fid).indexOf('slot.') === 0 ? fid : '');
    return sl ? tenDiaDanh(r, sl) : 'Ẩn Thế Tông Môn';
  }
  function xuLyTranhBaTongMonNpc(r, namNay, d) {
    var fl = r.factionLive || {}, facMe = getMyFaction(r), myId = facMe ? facMe.id : '', td = initTrieuDinh5Nuoc(r, d);
    var sects = Object.keys(fl).filter(function (fid) { var f = fl[fid]; return f && fid !== myId && fid.indexOf('royal:') !== 0 && f.kind !== 'clan' && !f.clan; });
    sects.forEach(function (fid) {
      var f = fl[fid], tenS = tenTheLucNpc(r, fid), slS = f.slot || (fid.indexOf('slot.') === 0 ? fid : '');
      f.p = (Number(f.p) || 35) + 2;
      if (f.tier === 'mon_phai' && f.p >= 75) { f.tier = 'tong_mon'; f.tang = 'tong_mon'; ghiThienHaSu(d, namNay, 'tong_mon', '🏯 [' + tenS + '] tích lũy nội tình, tấn thăng Nhị Phẩm Tông Môn!', slS, tenS); }
      else if (f.tier === 'tong_mon' && f.p >= 135) { f.tier = 'dai_tong_mon'; f.tang = 'dai_tong_mon'; ghiThienHaSu(d, namNay, 'tong_mon', '🏛 [' + tenS + '] uy chấn châu lục, tấn thăng Tam Phẩm Đại Tông Môn!', slS, tenS); }
    });
        if (namNay % 4 === 0 && sects.length >= 2) {
      var swM = TT && TT.core && TT.core['world/sect_war'], faM = TT && TT.core && TT.core['world/faction_annals'];
      var rngM = TT && TT.core && TT.core['kernel/rng'], ctxW = safe(function () { return TT.game.readCtx(); }, { run: r, content: TT.content });
      var rngObj = rngM ? rngM.Rng.fromSeed(String(r.seed || '') + '|sw|' + namNay) : { next: Math.random, int: function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); } };
      if (swM && typeof swM.borderClash === 'function') safe(function () { swM.borderClash(ctxW, rngObj); });
      if (swM && typeof swM.startGrandWar === 'function' && namNay % 20 === 0) safe(function () { swM.startGrandWar(ctxW, 'beat', false); });
      var aId = sects[Math.floor(Math.random() * sects.length)], bId = sects.find(function (x) { return x !== aId; });
      if (bId && fl[aId] && fl[bId]) {
        var winA = ((Number(fl[aId].p) || 40) + Math.random() * 25) >= ((Number(fl[bId].p) || 40) + Math.random() * 25);
        var wId = winA ? aId : bId, lId = winA ? bId : aId, wF = fl[wId], lF = fl[lId];
        var tenW = tenTheLucNpc(r, wId), tenL = tenTheLucNpc(r, lId), slWar = lF.slot || (lId.indexOf('slot.') === 0 ? lId : '') || wF.slot || (wId.indexOf('slot.') === 0 ? wId : '') || r.viTri;
        wF.p = (Number(wF.p) || 40) + 12; lF.p = Math.max(10, (Number(lF.p) || 40) - 14);
        if (!r.factionRel) r.factionRel = {};
        r.factionRel[wId + '|' + lId] = { kind: 'enemy' }; r.factionRel[lId + '|' + wId] = { kind: 'enemy' };
        if (faM && typeof faM.noteFactionAnnal === 'function') {
          safe(function () { faM.noteFactionAnnal(r, wId, 'war_start', lId, namNay); faM.noteFactionAnnal(r, lId, 'war_defend', wId, namNay); });
        }
        ghiThienHaSu(d, namNay, 'chien_tranh', '⚔ [Tông Môn Tranh Bá] [' + tenW + '] khai chiến đánh bại [' + tenL + '] tại [' + tenDiaDanh(r, slWar) + '], kết oán thù truyền kiếp!', slWar, tenW + ' vs ' + tenL);
      }
    }
      }
    function quetXungDot() {
    var list = [], ds = (Array.isArray(TT && TT.mods) ? TT.mods : []).concat(Array.isArray(window.tuTienMods) ? window.tuTienMods : []);
    ds.forEach(function (m) {
      if (!m || !m.id || m.id.indexOf(MOD_ID) === 0) return;
      if (m.id.indexOf('thien_dao_van_phap_quy_tong') === 0) list.push('• [' + (m.name || m.id) + '] (Bản cũ tổng hợp, dễ trùng dữ liệu)');
    });
    return list;
  }

      function fxTrongDai(loai, tieuDe, phuDe) {
    if (!document.body) return;
    var old = document.getElementById('td-tt-fx-overlay'); if (old) old.remove();
    if (!document.getElementById('td-tt-fx-style')) {
      var st = el('style', '', '@keyframes tdSpin{to{transform:rotate(360deg)}}@keyframes tdSpinRev{to{transform:rotate(-360deg)}}@keyframes tdHairL{0%,100%{transform:rotate(0)}50%{transform:rotate(4deg) skewX(3deg)}}@keyframes tdHairR{0%,100%{transform:rotate(0)}50%{transform:rotate(-4deg) skewX(-3deg)}}@keyframes tdEmpFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes tdLotus{0%,100%{transform:scale(.96)}50%{transform:scale(1.05)}}');
      st.id = 'td-tt-fx-style'; document.head.appendChild(st);
    }
    safe(function () {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ac = new AC(), now = ac.currentTime;
      [130.8, 196, 261.6, 392].forEach(function (f, idx) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = idx === 0 ? 'sawtooth' : 'triangle'; o.frequency.setValueAtTime(f, now + idx * 0.05); o.frequency.exponentialRampToValueAtTime(f * 1.3, now + 1);
        g.gain.setValueAtTime(0.08, now + idx * 0.05); g.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
        o.connect(g); g.connect(ac.destination); o.start(now + idx * 0.05); o.stop(now + 1.65);
      });
    });
    var PAL = {
      xung_de: { c1: '#fbbf24', bg: 'rgba(58,18,6,.96)', tag: 'THIÊN MỆNH QUY NHẤT' },
      ke_thua: { c1: '#facc15', bg: 'rgba(48,18,6,.96)', tag: 'HUYẾT MẠCH TRƯỜNG TỒN' },
      lap_gia: { c1: '#f59e0b', bg: 'rgba(48,18,8,.96)', tag: 'KHAI TÔNG LẬP PHỦ' },
      thang_pham: { c1: '#c084fc', bg: 'rgba(36,12,58,.96)', tag: 'THẾ LỰC THĂNG HOA' },
      thien_kieu: { c1: '#38bdf8', bg: 'rgba(12,28,62,.96)', tag: 'LIÊN HOA KIẾM Ý · TỬ KHÍ ĐÔNG LAI' },
      truyen_cong: { c1: '#34d399', bg: 'rgba(6,44,32,.96)', tag: 'ĐẠI ĐẠO QUÁN ĐẢNH' }
    };
    var cfg = PAL[loai] || PAL.xung_de;
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:radial-gradient(circle at 50% 42%,' + cfg.bg + ',#040202);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;text-align:center;font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
    ov.id = 'td-tt-fx-overlay';
    var cvs = el('canvas', 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;');
    var W = cvs.width = Math.min(window.innerWidth, 480), H = cvs.height = Math.min(window.innerHeight, 760);
    var stage = el('div', 'position:relative;width:300px;height:260px;display:grid;place-items:center;z-index:2;');
    var cvsF = el('canvas', 'position:absolute;width:300px;height:280px;pointer-events:none;z-index:4;'); cvsF.width = 300; cvsF.height = 280;
    var art = el('div', 'position:relative;width:220px;height:220px;z-index:3;display:grid;place-items:center;animation:tdEmpFloat 2.8s ease-in-out infinite;filter:drop-shadow(0 0 22px ' + cfg.c1 + ');');
    if (loai === 'xung_de' || loai === 'ke_thua') {
      art.innerHTML = '<svg width="190" height="220" viewBox="0 0 200 230"><defs><linearGradient id="gRobe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></linearGradient><linearGradient id="gTrim" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#991b1b"/><stop offset="100%" stop-color="#450a0a"/></linearGradient></defs><path d="M66,52 Q30,110 22,196 Q48,176 62,135 Q56,178 48,208 Q74,175 82,120 Z" fill="#0f172a" style="transform-origin:72px 55px;animation:tdHairL 2.6s infinite"/><path d="M134,52 Q170,110 178,196 Q152,176 138,135 Q144,178 152,208 Q126,175 118,120 Z" fill="#0f172a" style="transform-origin:128px 55px;animation:tdHairR 2.8s infinite"/><path d="M64,96 Q20,118 14,172 Q46,168 68,142 Z" fill="url(#gRobe)" stroke="#7f1d1d" stroke-width="2.5"/><path d="M136,96 Q180,118 186,172 Q154,168 132,142 Z" fill="url(#gRobe)" stroke="#7f1d1d" stroke-width="2.5"/><path d="M64,94 L136,94 L152,222 L48,222 Z" fill="url(#gRobe)" stroke="#7f1d1d" stroke-width="2.5"/><path d="M74,94 L100,136 L126,94 L117,94 L100,121 L83,94 Z" fill="url(#gTrim)" stroke="#fef08a" stroke-width="1.5"/><rect x="66" y="138" width="68" height="11" rx="3" fill="url(#gTrim)" stroke="#fef08a" stroke-width="1.4"/><circle cx="100" cy="143.5" r="4.5" fill="#fde047"/><path d="M94,149 L90,192 L100,200 L110,192 L106,149 Z" fill="#991b1b" stroke="#fde047" stroke-width="1.5"/><rect x="92" y="78" width="16" height="18" fill="#fbd38d"/><path d="M81,52 Q81,78 100,84 Q119,78 119,52 Q119,35 100,35 Q81,35 81,52 Z" fill="#fde68a" stroke="#d97706" stroke-width="1"/><path d="M79,54 Q79,31 100,31 Q121,31 121,54 Q116,42 100,45 Q84,42 79,54 Z" fill="#0f172a"/><path d="M87,35 Q100,12 113,35 Z" fill="#0f172a"/><polygon points="66,32 134,32 126,21 74,21" fill="#f59e0b" stroke="#78350f" stroke-width="1.4"/><path d="M85,52 L96,55 M115,52 L104,55" stroke="#0f172a" stroke-width="2"/><circle cx="91" cy="57" r="2" fill="#0f172a"/><circle cx="109" cy="57" r="2" fill="#0f172a"/><line x1="138" y1="128" x2="164" y2="210" stroke="#7f1d1d" stroke-width="4.5"/></svg>';
    } else if (loai === 'lap_gia') {
      art.innerHTML = '<svg width="210" height="200" viewBox="0 0 200 190"><polygon points="16,74 100,22 184,74" fill="#7a1f1a" stroke="#fbbf24" stroke-width="2.5"/><polygon points="34,74 100,34 166,74" fill="#991b1b" stroke="#fde047" stroke-width="1.5"/><rect x="74" y="52" width="52" height="18" rx="3" fill="#451a03" stroke="#fbbf24" stroke-width="1.5"/><text x="100" y="65" text-anchor="middle" fill="#fde047" font-size="11" font-weight="900">仙府</text><rect x="38" y="74" width="124" height="82" fill="#451a03" stroke="#d97706" stroke-width="2"/><rect x="78" y="102" width="44" height="54" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><rect x="24" y="156" width="152" height="12" rx="2" fill="#78350f" stroke="#fbbf24" stroke-width="1.5"/></svg>';
      var seal = el('div', 'position:absolute;right:10px;bottom:16px;padding:6px 12px;background:rgba(185,28,28,.96);border:2.5px solid #fde047;border-radius:8px;color:#fef08a;font-size:18px;font-weight:900;box-shadow:0 0 26px #ef4444;transform:scale(2.8);opacity:0;transition:all .45s cubic-bezier(.2,1.5,.4,1);', '立族印');
      art.appendChild(seal); setTimeout(function () { seal.style.transform = 'scale(1)'; seal.style.opacity = '1'; }, 80);
    }
        else if (loai === 'thang_pham') {
      art.innerHTML = '<svg width="210" height="210" viewBox="0 0 200 200"><defs><linearGradient id="gBeam" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#a855f7" stop-opacity=".1"/><stop offset="50%" stop-color="#c084fc" stop-opacity=".85"/><stop offset="100%" stop-color="#fef08a" stop-opacity="1"/></linearGradient></defs><rect x="74" y="10" width="52" height="180" fill="url(#gBeam)" opacity=".45"/><polygon points="100,18 142,84 118,84 118,162 82,162 82,84 58,84" fill="url(#gBeam)" stroke="#fef08a" stroke-width="2.5"/><text x="100" y="186" text-anchor="middle" fill="#fde047" font-size="20" font-weight="900" letter-spacing="3">★★★★★</text></svg>';
    } else if (loai === 'thien_kieu') {
      var sw = '', pt = '';
      for (var i = 0; i < 12; i++) sw += '<g transform="rotate(' + (i * 30) + ' 110 110)"><polygon points="110,8 114,34 110,40 106,34" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2"/><line x1="103" y1="34" x2="117" y2="34" stroke="#fde047" stroke-width="2"/><line x1="110" y1="34" x2="110" y2="45" stroke="#f59e0b" stroke-width="2.2"/></g>';
      for (var j = 0; j < 8; j++) pt += '<path d="M110,110 C94,82 96,58 110,44 C124,58 126,82 110,110 Z" fill="rgba(56,189,248,.42)" stroke="#7dd3fc" stroke-width="1.5" transform="rotate(' + (j * 45) + ' 110 110)"/><path d="M110,110 C98,88 100,70 110,58 C120,70 122,88 110,110 Z" fill="rgba(232,121,249,.55)" stroke="#f0abfc" stroke-width="1.4" transform="rotate(' + (j * 45 + 22.5) + ' 110 110)"/>';
      art.innerHTML = '<svg width="230" height="230" viewBox="0 0 220 220"><g style="transform-origin:110px 110px;animation:tdSpin 10s linear infinite"><circle cx="110" cy="110" r="98" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="8 5" opacity=".7"/>' + sw + '</g><g style="transform-origin:110px 110px;animation:tdSpinRev 18s linear infinite,tdLotus 2.4s infinite">' + pt + '</g><circle cx="110" cy="110" r="22" fill="#fde047" stroke="#fff" stroke-width="2"/><text x="110" y="116" text-anchor="middle" fill="#3b0764" font-size="16" font-weight="900">剑意</text></svg>';
    } else {
      art.innerHTML = '<svg width="230" height="230" viewBox="0 0 200 210"><defs><linearGradient id="gDao" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#064e3b"/></linearGradient></defs><polygon points="84,0 116,0 132,155 68,155" fill="rgba(254,240,138,.25)"/><ellipse cx="100" cy="184" rx="68" ry="14" fill="#78350f" stroke="#fbbf24" stroke-width="2"/><path d="M76,68 Q46,115 42,174 Q64,162 76,125 Z" fill="#0f172a"/><path d="M124,68 Q154,115 158,174 Q136,162 124,125 Z" fill="#0f172a"/><path d="M36,176 Q38,152 72,152 L128,152 Q162,152 164,176 Q130,188 100,188 Q70,188 36,176 Z" fill="url(#gDao)" stroke="#fde047" stroke-width="2"/><path d="M68,96 L132,96 L144,158 L56,158 Z" fill="url(#gDao)" stroke="#a7f3d0" stroke-width="1.8"/><path d="M68,98 Q46,122 64,144 L88,140 L84,124 L72,122 Z" fill="#059669" stroke="#fde047" stroke-width="1.5"/><path d="M132,98 Q154,122 136,144 L112,140 L116,124 L128,122 Z" fill="#059669" stroke="#fde047" stroke-width="1.5"/><ellipse cx="100" cy="138" rx="13" ry="7" fill="#fde68a"/><circle cx="100" cy="136" r="14" fill="rgba(254,240,138,.35)" stroke="#fde047" stroke-width="1.8"/><circle cx="100" cy="136" r="6" fill="#fef08a"/><rect x="93" y="82" width="14" height="15" fill="#fbd38d"/><path d="M84,58 Q84,82 100,87 Q116,82 116,58 Q116,42 100,42 Q84,42 84,58 Z" fill="#fde68a" stroke="#d97706" stroke-width="1"/><path d="M83,60 Q83,39 100,39 Q117,39 117,60 Q112,49 100,51 Q88,49 83,60 Z" fill="#0f172a"/><path d="M90,41 Q100,22 110,41 Z" fill="#0f172a"/><line x1="82" y1="33" x2="118" y2="33" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/><path d="M89,64 Q93,66 96,64 M104,64 Q107,66 111,64" fill="none" stroke="#78350f" stroke-width="1.5"/></svg>';
    }
    stage.append(art, cvsF);
    ov.append(cvs, el('div', 'z-index:3;color:' + cfg.c1 + ';font-size:11px;font-weight:700;letter-spacing:2.2px;margin-bottom:2px;', '✦ ' + cfg.tag + ' ✦'), stage,
      el('div', 'z-index:3;margin-top:4px;font-size:18px;font-weight:900;color:#fef08a;text-shadow:0 0 18px ' + cfg.c1 + ';', tieuDe),
      el('div', 'z-index:3;margin-top:5px;max-width:350px;font-size:12px;color:#f3ead6;line-height:1.45;', phuDe),
      el('div', 'z-index:3;margin-top:10px;font-size:10px;color:#cbbd9f;', '(Chạm bất kỳ để đóng)'));
    document.body.appendChild(ov);
          var ctx = cvs.getContext('2d'), ctxF = cvsF.getContext('2d'), run = true, t0 = performance.now();
    var parts = Array.from({ length: 32 }, function () { return { x: Math.random() * W, y: Math.random() * H, vy: -3 - Math.random() * 5, len: 20 + Math.random() * 28, c: Math.random() < 0.5 ? cfg.c1 : '#fde047' }; });
    function loop(now) {
      if (!run) return; var dt = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H); ctxF.clearRect(0, 0, 300, 280);
      var waveR = (dt * 240) % 320; ctx.beginPath(); ctx.arc(W / 2, H * 0.43, waveR, 0, Math.PI * 2);
      ctx.strokeStyle = cfg.c1; ctx.globalAlpha = Math.max(0, 1 - waveR / 320) * 0.55; ctx.lineWidth = 3; ctx.stroke(); ctx.globalAlpha = 1;
      parts.forEach(function (pt) {
        pt.y += pt.vy; if (pt.y < -30) { pt.x = Math.random() * W; pt.y = H + 15; }
        ctx.beginPath(); if (loai === 'thien_kieu') { ctx.moveTo(pt.x, pt.y); ctx.lineTo(pt.x, pt.y + pt.len); ctx.strokeStyle = pt.c; ctx.lineWidth = 2; ctx.stroke(); }
        else { ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2); ctx.fillStyle = pt.c; ctx.fill(); }
      });
      if (loai === 'truyen_cong' && Math.random() < 0.32) {
        ctx.beginPath(); var lx = W / 2 + (Math.random() - 0.5) * 140, ly = 0; ctx.moveTo(lx, ly);
        while (ly < H * 0.45) { ly += 22 + Math.random() * 24; lx += (Math.random() - 0.5) * 40; ctx.lineTo(lx, ly); }
        ctx.strokeStyle = '#fef08a'; ctx.shadowColor = '#34d399'; ctx.shadowBlur = 14; ctx.lineWidth = 2.4; ctx.stroke(); ctx.shadowBlur = 0;
      }
      if (loai === 'xung_de' || loai === 'ke_thua') {
        var pts = []; for (var i = 0; i <= 40; i++) { var ang = dt * 3.0 - i * 0.09; pts.push({ x: 150 + Math.cos(ang) * 118, y: 145 + Math.sin(ang) * 44 + Math.sin(ang * 2 + dt * 4) * 10, fr: Math.sin(ang) > -0.1 }); }
        for (var k = pts.length - 1; k >= 1; k--) {
          var p1 = pts[k], p0 = pts[k - 1]; if (p0.fr !== p1.fr) continue;
          var c = p0.fr ? ctxF : ctx, w = Math.max(2, (1 - k / pts.length) * 15);
          c.strokeStyle = k % 2 === 0 ? '#fbbf24' : '#f59e0b'; c.lineWidth = w; c.lineCap = 'round'; c.shadowColor = '#f59e0b'; c.shadowBlur = 10;
          c.beginPath(); c.moveTo(p1.fr ? p1.x : (W / 2 - 150 + p1.x), p1.fr ? p1.y : (H * 0.43 - 145 + p1.y)); c.lineTo(p0.fr ? p0.x : (W / 2 - 150 + p0.x), p0.fr ? p0.y : (H * 0.43 - 145 + p0.y)); c.stroke();
        }
        var h0 = pts[0], h1 = pts[1], hc = h0.fr ? ctxF : ctx, hx = h0.fr ? h0.x : (W / 2 - 150 + h0.x), hy = h0.fr ? h0.y : (H * 0.43 - 145 + h0.y);
        hc.save(); hc.translate(hx, hy); hc.rotate(Math.atan2(h0.y - h1.y, h0.x - h1.x));
        hc.strokeStyle = '#fef08a'; hc.lineWidth = 2.4; hc.beginPath(); hc.moveTo(-6, -6); hc.lineTo(-24, -18); hc.moveTo(-6, 6); hc.lineTo(-24, 18); hc.stroke();
        hc.fillStyle = '#fbbf24'; hc.beginPath(); hc.moveTo(-10, -9); hc.lineTo(18, -2); hc.lineTo(-10, 8); hc.closePath(); hc.fill();
        hc.fillStyle = '#ef4444'; hc.beginPath(); hc.arc(2, -2, 2.8, 0, Math.PI * 2); hc.fill(); hc.restore();
        ctx.shadowBlur = 0; ctxF.shadowBlur = 0;
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
    var close = function () { run = false; if (ov.parentNode) ov.remove(); }; ov.onclick = close; setTimeout(close, 5000);
  }
    function moNgocGianTruyenAm(tieuDe, noiDung, coReload) {

    if (!document.body || document.getElementById('td-tt-ngoc-gian')) return;
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483646;background:rgba(15,10,6,.68);display:flex;align-items:center;justify-content:center;padding:14px;transition:opacity .35s;'); ov.id = 'td-tt-ngoc-gian';
    var box = el('div', 'width:min(92vw,410px);background:linear-gradient(180deg,#fdf6e7,#efe2c4);border:2px solid #b45309;border-radius:10px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.55);color:#2b241d;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;');
    box.append(el('div', 'text-align:center;font-weight:700;font-size:14px;color:#7a1f1a;border-bottom:1px solid #cbbd9f;padding-bottom:6px;', '📜 NGỌC GIẢN TRUYỀN ÂM · ' + tieuDe));
    noiDung.forEach(function (d) { box.append(el('div', 'font-size:12px;line-height:1.45;color:#3f3222;', d)); });
    var sec = 10, dead = false, bOk = btn('✦ Đã Lĩnh Hội (10s)', function () { dead = true; ov.style.opacity = '0'; setTimeout(function () { ov.remove(); }, 350); }, true);
    var rBtn = el('div', 'display:grid;grid-template-columns:' + (coReload ? '1fr 1fr' : '1fr') + ';gap:6px;margin-top:2px;');
    if (coReload) rBtn.append(btn('🔄 Tải Lại Nhận Bản Mới', function () { location.reload(); }, true));
    rBtn.append(bOk); box.append(rBtn); ov.append(box); document.body.appendChild(ov);
        var tick = function () { if (dead) return; sec--; if (sec <= 0) { bOk.click(); return; } bOk.textContent = '✦ Đã Lĩnh Hội (' + sec + 's)'; setTimeout(tick, 1000); };
    setTimeout(tick, 1000);
  }
  function moNgocGianAnKy(run, info) {
    if (!document.body || !info || document.getElementById('td-tt-anky-modal')) return;
    var nv = (run && run.nhanVat) || {}, cg = Math.max(0, Number(info.cg) || 0);
    var phiLt = (cg + 1) * 1500, phiTv = Math.max(200, Math.floor((Number(nv.tuVi) || 0) * 0.35));
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,6,.78);display:flex;align-items:center;justify-content:center;padding:14px;');
    ov.id = 'td-tt-anky-modal';
    var box = el('div', 'width:min(94vw,420px);background:linear-gradient(180deg,#fdf6e7,#efe2c4);border:2px solid #b91c1c;border-radius:10px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.6);color:#2b241d;font-family:"Noto Serif",Georgia,serif;display:grid;gap:7px;');
    box.append(
      el('div', 'text-align:center;font-weight:700;font-size:14px;color:#991b1b;border-bottom:1px solid #cbbd9f;padding-bottom:6px;', '🔮 NGỌC GIẢN TRUYỀN ÂM · ẤN KÝ CẢM ỨNG'),
      el('div', 'font-size:12px;line-height:1.45;color:#2b241d;', '• Ấn ký trên người [' + info.npcTen + '] tại [' + info.vungTen + '] đột ngột phát nóng! Một luồng sát khí quỷ dị đang khóa chặt khí tức của họ, không thể dò ra tu vi đối phương.'),
      el('div', 'font-size:11px;color:#7a1f1a;font-weight:700;', 'Chọn pháp môn ứng cứu (Hành trang hiện có: ' + num(nv.linhThach || 0) + ' LT · ' + num(nv.tuVi || 0) + ' Tu vi):')
    );
    var chon = function (loai) { ov.remove(); TT.game.modAction(MOD_ID, 'gt_an_ky_ung_cuu', { loai: loai }); };
    var b1 = btn('🔮 Phóng Niệm Thần Thức (-' + num(phiLt) + ' LT · Tỷ lệ 25%)', function () { chon('than_thuc'); }, false, (nv.linhThach || 0) < phiLt);
    var b2 = btn('⚡ Thần Thông Vạn Lý (-' + num(phiTv) + ' Tu vi · Tỷ lệ 55%)', function () { chon('than_thong'); }, false, (nv.tuVi || 0) < 200);
    var b3 = btn('🌌 Vạn Lý Thần Hành · Giáng Lâm (-15 Thọ & Tổn Căn Cơ)', function () { chon('than_hanh'); }, true, false);
    var b4 = btn('🍂 Thu Liễm Tâm Thần (Mặc kệ sinh tử)', function () { chon('bo_mac'); }, false, false);
        [b1, b2, b3, b4].forEach(function (b) { b.style.whiteSpace = 'normal'; b.style.textAlign = 'left'; b.style.lineHeight = '1.35'; box.append(b); });
    ov.append(box); document.body.appendChild(ov);
  }
  function quetThienTaiXuatThe(run) {
    var theCuc = [], npcs = (run && run.npc) || {}, nam = Math.floor(Number((run && run.nam) || 1000));
    var dangDien = (run && run.theGioi && Array.isArray(run.theGioi.dangDien)) ? run.theGioi.dangDien : [];
    dangDien.forEach(function (tc) {
      if (!tc || tc.denNam <= nam) return;
      var def = TT.content && TT.content.theCuc && TT.content.theCuc.get(tc.id), ten = (def && def.ten) || tc.id;
      if (/thien_kieu|thien_tai|nhan_tai|linh_dong|dao_thai|thien_co/i.test(tc.id + ' ' + ten)) {
        theCuc.push({ id: tc.id, ten: ten, slot: tc.slot, denNam: Math.floor(tc.denNam) });
      }
    });
    var nhanTai = [];
    Object.keys(npcs).forEach(function (nid) {
      var n = npcs[nid];
      if (!n || n.song === false || n.daChet || n.chet || n.theLuc || BAD_DP.indexOf(n.danhPhan) !== -1) return;
      var pc = Array.isArray(n.phamChat) ? n.phamChat[0] : (typeof n.phamChat === 'string' ? n.phamChat : (n.phamChat && (n.phamChat.id || n.phamChat.ten)) || '');
      var lc = (n.spiritRoot && n.spiritRoot.pham) ? n.spiritRoot : (n.linhCan || {});
      var bac = (pc === 'thien_kieu' || lc.pham === 'hon_don') ? 3 : ((pc === 'thien_tai' || lc.pham === 'thien' || lc.pham === 'bien_di') ? 2 : ((pc === 'tot') ? 1 : 0));
      if (bac > 0) nhanTai.push({ key: nid, npc: n, bac: bac, pc: pc, lc: lc, slot: n.oHienTai || n.noiGap || run.viTri });
    });
    nhanTai.sort(function (a, b) { return (b.bac - a.bac) || ((Number(b.npc.canhGioi) || 0) - (Number(a.npc.canhGioi) || 0)); });
    return { theCuc: theCuc, nhanTai: nhanTai.slice(0, 12) };
  }
  function moHopThoaiChieuDu(run, it, redraw) {
    if (!document.body || document.getElementById('td-tt-chieu-du')) return;
    var fac = getMyFaction(run), nv = (run && run.nhanVat) || {}, n = it.npc, phiGoc = [0, 1000, 3000, 8000][it.bac] || 1000;
    var seats = (fac && run.factionSeats && run.factionSeats[fac.id]) || {};
    var elds = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && seats[k] && run.npc[seats[k]] && run.npc[seats[k]].song !== false; }).map(function (k) { return { key: seats[k], npc: run.npc[seats[k]] }; });
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,6,.82);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Noto Serif",Georgia,serif;'); ov.id = 'td-tt-chieu-du';
    var box = el('div', 'width:min(94vw,430px);background:linear-gradient(180deg,#fdf6e7,#efe2c4);border:2px solid #b45309;border-radius:10px;padding:13px;display:grid;gap:7px;color:#2b241d;box-shadow:0 10px 30px rgba(0,0,0,.6);');
    var loiNpc = n.tamTinh === 'hiem' ? '«Tiên lộ tranh phong, ta quen tự do tự tại, há dễ cúi đầu dưới trướng kẻ khác?»' : (n.tamTinh === 'trong_loi' ? '«Đạo hữu muốn mời ta nhập môn, không biết quý tông có thể ban cho bao nhiêu tài nguyên tu luyện?»' : '«Nghe danh quý tông uy chấn một phương, tại hạ cũng đang tìm minh sư chỉ điểm đại đạo!»');
    box.append(el('div', 'text-align:center;font-weight:700;font-size:13.5px;color:#7a1f1a;border-bottom:1px solid #cbbd9f;padding-bottom:5px;', '📜 NGỌC GIẢN DU THUYẾT · CHIÊU HIỀN NẠP SĨ'),
      el('div', 'font-size:11.5px;color:#2b241d;', '• Mục tiêu: <b>' + n.ten + '</b> (' + tenCanhGioi(n.canhGioi, n.tieuCanhGioi) + ' · ♥ ' + Math.round(n.haoCam || 0) + ')'),
      el('div', 'padding:6px 8px;background:#fffaf0;border-left:3.5px solid #b45309;border-radius:4px;font-size:11px;font-style:italic;color:#4a3f32;', n.ten + ' chắp tay đáp: ' + loiNpc));
    var selTl = el('select', 'width:100%;padding:5px;border:1px solid #8c6239;border-radius:4px;background:#fffaf0;font-size:11px;');
    elds.forEach(function (e) { var o = el('option', '', '🧙 Trưởng lão ' + e.npc.ten + ' (' + tenCanhGioi(e.npc.canhGioi, e.npc.tieuCanhGioi) + ')'); o.value = e.key; selTl.append(o); });
    box.append(btn('👑 Chưởng Môn Tự Thân Du Thuyết (Lễ ' + num(phiGoc) + ' LT · +15% Uy Áp)', function () { ov.remove(); TT.game.modAction(MOD_ID, 'tm_chieu_du_thien_tai', { npcKey: it.key, bac: it.bac, suGia: 'player' }); redraw(); }, true));
    if (elds.length) box.append(selTl, btn('🧙 Phái Trưởng Lão Đi Thuyết Phục (Lễ ' + num(Math.round(phiGoc * 0.5)) + ' LT)', function () { ov.remove(); TT.game.modAction(MOD_ID, 'tm_chieu_du_thien_tai', { npcKey: it.key, bac: it.bac, suGia: selTl.value }); redraw(); }, false));
    box.append(btn('✕ Thu Hồi Thần Niệm', function () { ov.remove(); }, false));
    ov.append(box); document.body.appendChild(ov);
  }
                                        function checkUpdate(manual) {
    fetch(GH_BASE + 'ky.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (ky) {
        var note = (ky && ky.note) || 'Đại cập nhật v5.0: Khai chi đa đời, đồng bộ chiến báo gốc, Bảo Khố & Vạn Bảo Các chọn lọc, Phân Tộc hiển thị thật trên bản đồ.';
        if (ky && ky.ver && ky.ver !== MOD_VER) {
          moNgocGianTruyenAm('TÂN PHIÊN BẢN v' + ky.ver, new Array('• Bản mới v' + ky.ver + ' đã giáng lâm: ' + note, '• Bấm tải lại trang để cập nhật ngay.'), true);
        } else if (CFG.seenVer !== MOD_VER) {
          CFG.seenVer = MOD_VER; saveCfg();
          moNgocGianTruyenAm('ĐẠI CẬP NHẬT · PHIÊN BẢN v' + MOD_VER, new Array(
            '👶 Khai Chi Tán Diệp & Thông Gia: Mở khóa truyền thừa đa đời, kết duyên chuẩn gốc & cây gia phả phân tầng.',
            '⚔ Đồng Bộ Tin & Chiến Báo: Kích hoạt chiến tranh thế lực thật, gộp sử ký thiên hạ & truy sát huyết thù.',
            '🏛 Bảo Khố, Vạn Bảo Các & Phân Tộc Map: Lọc loại vật phẩm, khóa đồ Kinh Mạch, thu mua tùy chọn & lập Phân Tộc hiển thị thật trên bản đồ.'
          ), false);
        }
      })
      .catch(function () { if (manual) toast('Lỗi kết nối GitHub.'); });
  }
  var VCTCT_CHUONG = [
    {
      id: 'c1', ten: 'Chương 1: Khai Sơn Lập Phái',
      moTa: 'Thức tỉnh Vạn Cổ Tối Cường Hệ Thống! Nhiệm vụ đầu tiên: Dựng nên tông môn hoặc gia tộc của riêng mình.',
      dkTxt: 'Đã lập Tông Môn / Gia Tộc tự quản',
      check: function (r, fac) { return Boolean(fac); },
      thuongTxt: '+3.000 LT Ngân Khố · +10 Uy Danh · Mở khóa Tâm Pháp Hệ Thống',
      reward: function (r, fac) {
        if (fac) syncTongMon(r, fac, 3000, 10, 5, 5);
        if (r.nhanVat) r.nhanVat.tuVi = (Number(r.nhanVat.tuVi) || 0) + 300;
      }
    },
        {
      id: 'c2', ten: 'Chương 2: Chiêu Hiền Nạp Sĩ',
      moTa: 'Sơn môn bước đầu thành hình, nhưng nhân tài còn thưa thớt. Hãy chiêu mộ tối thiểu 2 thành viên (Đệ tử, Đạo lữ hoặc Con cháu) vào thế lực.',
      dkTxt: 'Có ít nhất 2 thành viên sống trong thế lực',
      check: function (r, fac) { return fac && layDanhSachNPC(r, 'gia_toc').length >= 2; },
      thuongTxt: '+5.000 LT · +15 Uy Danh · Kích hoạt Hào Quang Bồi Dưỡng (+8 đến +28 Tu vi/năm theo cảnh giới)',
      reward: function (r, fac) {
        if (fac) syncTongMon(r, fac, 5000, 15, 10, 5);
      }
    },
    {
      id: 'c3', ten: 'Chương 3: Tàng Kinh Các Khai Mở',
      moTa: 'Tích lũy nội tình tông môn: nâng ngân khố đạt 10.000 LT và nâng cấp ít nhất 1 cơ sở Sản Nghiệp lên Cấp 2.',
      dkTxt: 'Ngân khố ≥ 10.000 LT & Có cơ sở Sản Nghiệp ≥ Cấp 2',
      check: function (r, fac, d) {
        if (!fac) return false;
        var lt = Number(fac.adm.treasury != null ? fac.adm.treasury : (fac.adm.nganKho || 0));
        var cs = (d.sanNghiep && d.sanNghiep.coSo) || {};
        var coCap2 = Object.keys(cs).some(function (k) { return (cs[k] || 1) >= 2; });
        return lt >= 10000 && coCap2;
      },
      thuongTxt: '+15 Uy Danh · Truyền Thừa Cổ Bia (+8% tỷ lệ đột phá vĩnh viễn cho Chưởng môn)',
      reward: function (r, fac) {
        if (fac) syncTongMon(r, fac, 0, 15, 15, 10);
      }
    },
    {
      id: 'c4', ten: 'Chương 4: Danh Chấn Nhất Phương',
      moTa: 'Thăng phẩm thế lực lên Nhị Phẩm (2★) trở lên và đạt mốc Uy Danh tối thiểu 50 để vang danh một cõi.',
      dkTxt: 'Thế lực đạt ≥ Nhị Phẩm (2★) & Uy danh ≥ 50',
      check: function (r, fac) {
        if (!fac) return false;
        var lv = getTierInfo(fac.adm, fac.live).lv || 1;
        var ud = Number(fac.adm.prestige != null ? fac.adm.prestige : (fac.adm.uyDanh || 0));
        return lv >= 2 && ud >= 50;
      },
      thuongTxt: '+20.000 LT · +25 Thế Lực · +1.500 Tu vi Chưởng môn',
      reward: function (r, fac) {
        if (fac) syncTongMon(r, fac, 20000, 10, 25, 15);
        if (r.nhanVat) r.nhanVat.tuVi = (Number(r.nhanVat.tuVi) || 0) + 1500;
      }
    },
    {
      id: 'c5', ten: 'Chương 5: Vạn Cổ Tối Cường Tông',
      moTa: 'Đưa thế lực đạt Tam Phẩm (3★) trở lên, quy tụ ít nhất 5 nhân tài cốt cán để chính thức đăng đỉnh Vạn Cổ Tối Cường Tông!',
      dkTxt: 'Thế lực đạt ≥ Tam Phẩm (3★) & Có ít nhất 5 thành viên',
      check: function (r, fac) {
        if (!fac) return false;
        var lv = getTierInfo(fac.adm, fac.live).lv || 1;
        return lv >= 3 && layDanhSachNPC(r, 'gia_toc').length >= 5;
      },
      thuongTxt: '+50.000 LT · Uy Danh Tối Đa 100 · Danh Hiệu Đệ Nhất Chưởng Môn Vạn Cổ',
      reward: function (r, fac) {
        if (fac) syncTongMon(r, fac, 50000, 100, 50, 40);
        if (r.nhanVat) r.nhanVat.tuVi = (Number(r.nhanVat.tuVi) || 0) + 5000;
      }
    }
  ];

  function getVctctState(d) {
    if (!d.vctct || typeof d.vctct !== 'object') d.vctct = { done: {}, notifs: {} };
    if (!d.vctct.done) d.vctct.done = {};
    if (!d.vctct.notifs) d.vctct.notifs = {};
    return d.vctct;
  }

  function renderHeThongCoTruyenBox(body, run, redraw) {
    var d = getData(run), st = getVctctState(d), fac = getMyFaction(run);
    var cur = VCTCT_CHUONG.find(function (c) { return !st.done[c.id]; });
    var box = el('div', 'padding:8px;background:linear-gradient(180deg,#fffbeb,#fef3c7);border:1.5px solid #d97706;border-left:4px solid #b45309;border-radius:7px;display:grid;gap:5px;font-size:11px;');
        if (!cur) {
      box.append(
        el('div', 'font-weight:700;color:#92400e;font-size:12px;', '👑 VẠN CỔ TỐI CƯỜNG HỆ THỐNG · ĐÃ VIÊN MÃN (5/5 CHƯƠNG)'),
        el('div', 'color:#4a3f32;', '• Toàn phái đang hưởng vĩnh viễn: +8 đến +28 Tu vi/năm cho đệ tử (theo cảnh giới), +8% tỷ lệ đột phá cho Chưởng môn & tăng trưởng sơn môn.')
      );
      body.append(box);
      return;
    }
    var ok = cur.check(run, fac, d);
    box.append(
      el('div', 'font-weight:700;color:#92400e;font-size:12px;', '⚡ VẠN CỔ HỆ THỐNG · ' + cur.ten),
      el('div', 'color:#2b241d;line-height:1.4;', cur.moTa),
      el('div', 'font-weight:700;color:' + (ok ? '#15803d' : '#b91c1c') + ';', (ok ? '✅ Điều kiện đạt: ' : '🔒 Điều kiện: ') + cur.dkTxt),
      el('div', 'color:#78350f;font-size:10.5px;', '🎁 Phần thưởng: ' + cur.thuongTxt),
      btn(ok ? '⚡ Lĩnh Thưởng Nhiệm Vụ Hệ Thống' : '⏳ Chưa Đạt Điều Kiện Hoàn Thành', function () {
        TT.game.modAction(MOD_ID, 'vctct_nhan_thuong', { chapId: cur.id });
        redraw();
      }, ok, !ok)
    );
    body.append(box);
  }

    function registerTongMonActions(mod) {
                mod.addAction('tm_quan_tri', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, fac = getMyFaction(run, p && p.kind);
      if (!nv || !fac) { toast('Đạo hữu chưa lập thế lực này!'); return 'khong_tick'; }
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
      } else if (p.act === 'thue_ho_ve' && a.kind === 'clan') {
        var dHv = getData(run), bkHv = initBaoKho(dHv), maxHv = (tier.lv || 1) * 4;
        dHv.hoVeGiaToc = Math.max(0, Number(dHv.hoVeGiaToc) || 0);
        if (dHv.hoVeGiaToc >= maxHv) { toast('🔒 Phẩm cấp Gia Tộc hiện tại chỉ nuôi tối đa ' + maxHv + ' đạo hộ vệ!'); return 'khong_tick'; }
        if ((bkHv.lt || 0) >= 1000) bkHv.lt -= 1000;
        else if (curLt >= 1000) syncTongMon(run, fac, -1000, 0, 0, 0);
        else { toast('🔒 Cần 1.000 LT phí tuyển mộ (Quỹ Bảo Khố hoặc Ngân Khố Gia Tộc)!'); return 'khong_tick'; }
        dHv.hoVeGiaToc++; syncTongMon(run, fac, 0, 0, 5, 10);
        toast('🛡 Đã thuê thêm 1 đạo Hộ Vệ (+10 Phòng hộ, +5 Nhân đinh · Lương 800 LT/năm)!');
      } else if (p.act === 'giai_tan_ho_ve' && a.kind === 'clan') {
        var dGt = getData(run); dGt.hoVeGiaToc = Math.max(0, Number(dGt.hoVeGiaToc) || 0);
        if (dGt.hoVeGiaToc <= 0) { toast('Gia tộc hiện không thuê đạo hộ vệ nào!'); return 'khong_tick'; }
        dGt.hoVeGiaToc--; syncTongMon(run, fac, 0, 0, -5, -10);
        toast('🍃 Đã giải tán 1 đạo Hộ Vệ (-10 Phòng hộ, -5 Nhân đinh, giảm 800 LT/năm lương).');
      } else if (p.act === 'thang_pham') {
        var list = getTierList(a.kind), nxt = list[tier.lv];
        if (!nxt) { toast('👑 Thế lực đã đạt đỉnh phong Ngũ Phẩm!'); return 'khong_tick'; }
        var curUd = Number(a.prestige != null ? a.prestige : (a.uyDanh || 0));
        var curPow = Math.max(Number(a.power) || 0, Number((fac.live && fac.live.p) || 0));
        var curDef = Number(a.defense) || 0, curCg = Number(nv.canhGioi) || 0;
        var thieu = [];
        if (curLt < nxt.reqLt) thieu.push('Ngân khố ' + num(nxt.reqLt) + ' LT');
        if (curUd < nxt.reqUd) thieu.push('Uy danh ' + nxt.reqUd);
        if (curPow < nxt.reqPow) thieu.push('Thế lực ' + nxt.reqPow);
        if (curDef < nxt.reqDef) thieu.push('Phòng thủ ' + nxt.reqDef);
        if (curCg < nxt.reqCg) thieu.push('Chưởng môn ' + TEN_CG[nxt.reqCg]);
            if (thieu.length) { toast('🔒 Chưa đủ điều kiện thăng phẩm! Thiếu: ' + thieu.join(', ') + '.'); return 'khong_tick'; }
        var nCore = nxt.coreKey || nxt.key;
        a.tier = nCore; a._modLv = nxt.lv; if (fac.live) { fac.live.tier = nCore; fac.live.tang = nCore; fac.live._modLv = nxt.lv; }
                syncTongMon(run, fac, -nxt.reqLt, 5);
        fxTrongDai('thang_pham', 'THẾ LỰC THĂNG PHẨM · ' + nxt.ten.toUpperCase(), 'Thần quang chiếu rọi sơn hà, uy chấn tứ phương!');
        toast('🏛 Thăng phẩm [' + nxt.ten + '] thành công (-' + num(nxt.reqLt) + ' LT)! Icon bản đồ đã nâng cấp!');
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
        var loiTq = tq ? ('🔏 Chưởng môn giao Ấn Tạm Quyền cho ' + tq.ten + ' thay mặt xử lý tông vụ khi bế quan!') : '🔏 Chưởng môn thu hồi Ấn Tạm Quyền.';
        ghiGiaTocKySu(run, run.nam, 'tam_quyen', loiTq);
        toast(loiTq);
                        } else if (p.act === 'chieu_mo_nguoi_than') {
        var wfM = TT && TT.core && TT.core['world/faction'], vInfM = (wfM && wfM.sectInfo) ? safe(function () { return wfM.sectInfo(ctx, fac.id); }, null) : null;
        var dem = 0, sSl = (vInfM && vInfM.home) || (fac.live && fac.live.slot) || fac.adm.slot || run.viTri;
        var pIdM = (vInfM && vInfM.place && vInfM.place.id) || (fac.ov && fac.ov.id) || fac.id;
        Object.keys(run.npc || new Object()).forEach(function (id) {
          var n = run.npc[id];
          if (n && n.song !== false && !n.daChet && new Array('dao_lu', 'con', 'con_cai', 'chau', 'hau_due').indexOf(n.danhPhan) !== -1 && n.theLuc !== pIdM) {
            n.theLuc = pIdM; if (sSl && String(sSl).indexOf('slot.') === 0) { n.home = sSl; n.que = sSl; n.noiO = sSl; n.oHienTai = sSl; n.noiGap = sSl; n.chuaGap = false; delete n.trip; } dem++;
          }
        });
        if (wfM && typeof wfM.assignUnseated === 'function') safe(function () { wfM.assignUnseated(ctx, fac.id); });
        toast(dem ? ('👶 Đã đưa ' + dem + ' con cháu & đạo lữ gia nhập bản môn!') : 'Tất cả người thân đều đã ở trong bản môn.');
      } else if (p.act === 'trieu_hoi_de_tu') {
        var wf = TT && TT.core && TT.core['world/faction'], vInfo = (wf && wf.sectInfo) ? safe(function () { return wf.sectInfo(ctx, fac.id); }, null) : null;
        var sHome = (vInfo && vInfo.home) || (fac.live && fac.live.slot) || fac.adm.slot || run.viTri;
        if (!sHome || String(sHome).indexOf('slot.') !== 0) sHome = run.viTri;
        var pId = (vInfo && vInfo.place && vInfo.place.id) || (fac.ov && fac.ov.id) || fac.id;
        var stAll = Object.assign(new Object(), (run.factionSeats && run.factionSeats[fac.id]) || new Object(), (run.factionSeats && run.factionSeats[sHome]) || new Object());
        var seatIds = new Set(Object.values(stAll).filter(function (v) { return typeof v === 'string' && v !== 'player'; }));
        var demDt = 0;
          Object.keys(run.npc || new Object()).forEach(function (id) {
          var n = run.npc[id];
          if (!n || n.song === false || n.daChet || n._phanDaId) return;
          if (!seatIds.has(id) && n.theLuc !== pId && n.theLuc !== fac.id) return;
          var dbGoc = laNpcDacBietGoc(n);
          if (n.theLuc !== pId || n.home !== sHome || n.noiGap !== sHome || n.oHienTai !== sHome || (!dbGoc && !n.danhPhan) || (!dbGoc && n.trip)) {
            n.theLuc = pId; n.home = sHome; n.que = sHome; n.noiGap = sHome; n.oHienTai = sHome; n.noiO = sHome;
            if (!dbGoc) { if (!n.danhPhan) n.danhPhan = 'dong_mon'; delete n.trip; }
            n.chuaGap = false; n._trieuHoiAt = Number(run.nam || 1000); demDt++;
          }
        });
        if (wf && typeof wf.assignUnseated === 'function') safe(function () { wf.assignUnseated(ctx, fac.id); });
        if (ctx && ctx.readCache && typeof ctx.readCache.clear === 'function') ctx.readCache.clear();
        if (TT && TT.game && TT.game.store) safe(function () { TT.game.store.setState(function (p) { return Object.assign(new Object(), p, { run: run }); }); });
        if (TT && TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(run); });
        toast(demDt ? ('🏯 Đã triệu hồi ' + demDt + ' đệ tử bản môn quy tụ về sơn môn!') : '🏯 Toàn bộ đệ tử bản môn đều đang có mặt tại sơn môn!');
      }
      return 'khong_tick';
    });
    mod.addAction('gt_an_ky', function (ctx, p) {
      var r = ctx.run, d = getData(r), n = p.npcKey && r && r.npc && r.npc[p.npcKey]; if (!n) return 'khong_tick';
      d.anKy = Array.isArray(d.anKy) ? d.anKy.filter(function (id) { return r.npc[id] && r.npc[id].song !== false && !r.npc[id].daChet; }) : [];
      var idx = d.anKy.indexOf(p.npcKey);
      if (idx !== -1) { d.anKy.splice(idx, 1); toast('🔮 Đã thu hồi Linh Hồn Ấn Ký của ' + n.ten + '.'); return 'khong_tick'; }
            if (d.anKy.length >= 5) { toast('🔮 Đã đạt giới hạn tối đa 5 Linh Hồn Ấn Ký!'); return 'khong_tick'; }
      d.anKy.push(p.npcKey); toast('🔮 Đã khắc Linh Hồn Ấn Ký lên ' + n.ten + ' (' + d.anKy.length + '/5)!'); return 'khong_tick';
    });
    mod.addAction('gt_an_ky_ung_cuu', function (ctx, p) {
      var r = ctx.run, d = getData(r), nv = r && r.nhanVat, ak = d.anKyGapNan; delete d.anKyGapNan;
      if (!nv || !ak) return 'khong_tick';
      var npc = r.npc && r.npc[ak.npcId], cg = Math.max(0, Number(ak.cg) || 0), loai = p.loai;
      var ghiSu = function (msg) { d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: Math.floor(r.nam || 1000), loai: 'an_ky', text: msg }); toast(msg); };
      if (loai === 'than_thuc') {
        var phiLt = (cg + 1) * 1500;
        if ((nv.linhThach || 0) < phiLt) { toast('Linh thạch không đủ!'); return 'khong_tick'; }
        nv.linhThach -= phiLt;
        if (Math.random() < 0.25) ghiSu('🔮 Phóng Niệm Thần Thức thành công! Thần niệm vượt ngàn dặm đánh tan sát khí, giải cứu ' + ak.npcTen + ' tại ' + ak.vungTen + '!');
        else { if (npc) npc.thuongThe = Math.min(3, (Number(npc.thuongThe) || 0) + 2); ghiSu('💥 Phóng Niệm Thần Thức thất bại (25%)! Sát khí quá mạnh, ' + ak.npcTen + ' bị trọng thương tháo chạy khỏi ' + ak.vungTen + '!'); }
      } else if (loai === 'than_thong') {
        var phiTv = Math.max(200, Math.floor((Number(nv.tuVi) || 0) * 0.35));
        if ((nv.tuVi || 0) < 200) { toast('Tu vi bản nguyên không đủ!'); return 'khong_tick'; }
        nv.tuVi = Math.max(0, (Number(nv.tuVi) || 0) - phiTv);
        if (Math.random() < 0.55) ghiSu('⚡ Thần Thông Vạn Lý hiển uy! Kiếm quang xé rách hư không đẩy lui cường địch, cứu nguy cho ' + ak.npcTen + ' tại ' + ak.vungTen + '!');
                else { if (npc) npc.thuongThe = Math.min(3, (Number(npc.thuongThe) || 0) + 1); ghiSu('💥 Thần Thông Vạn Lý bị chặn đứng (55%)! ' + ak.npcTen + ' mang thương tích phá vòng vây thoát khỏi ' + ak.vungTen + '!'); }
            } else if (loai === 'than_hanh') {
        nv.lifespanLost = (Number(nv.lifespanLost) || 0) + 15;
        if (nv.chiSo) nv.chiSo.can_cot = Math.max(0, (Number(nv.chiSo.can_cot) || 0) - 3);
        nv.thuongThe = Math.max(Number(nv.thuongThe) || 0, 2);
        if (!r.flags) r.flags = {}; r.flags.can_co_ton = Number(r.flags.can_co_ton || 0) + 1;
        safe(function () { var km = TT.core['character/kinh_mach'], rng = TT.core['kernel/rng'].Rng.fromSeed(String(r.seed || '') + ':aky:' + Math.floor(r.nam || 1000)); km.tonHai(nv, TT.content, 1, 'ton', rng); });
        var dsSl = layDanhSachSlotHopLe(), slDich = (ak.slot && ak.slot !== 'root' && dsSl.indexOf(ak.slot) !== -1) ? ak.slot : (dsSl[0] || '');
        if (slDich) {
          if (npc) { npc.oHienTai = slDich; npc.noiGap = slDich; }
          r.viTri = slDich; safe(function () { TT.core['world/suong'].moSuongQuanh(r, slDich, 25); });
        }
        ghiSu('🌌 Thi triển Vạn Lý Thần Hành (-15 năm thọ, tổn căn cơ & 1 ô kinh mạch), đích thân giáng lâm ' + tenDiaDanh(r, slDich || r.viTri) + ' hộ vệ ' + ak.npcTen + '!');
                safe(function () {
          var cb = TT.core['combat/combat'], es = TT.content && TT.content.enemies ? Array.from(TT.content.enemies.values()) : [];
          var tgCg = Math.min(5, Math.max(1, cg + (Math.random() < 0.4 ? 1 : 0)));
          var pool = es.filter(function (e) { return e && Number(e.canh_gioi) === tgCg; });
          var pk = (pool.length ? pool : es)[Math.floor(Math.random() * (pool.length || es.length))];
          if (cb && pk) {
            var req = cb.taoRequest(ctx, pk.id, { ten: 'Kẻ Tập Kích Bí Ẩn', bat_buoc: true });
            if (req && typeof cb.autoResolve === 'function' && typeof cb.finishCombat === 'function') {
              var kq = cb.autoResolve(ctx, req);
              if (kq) cb.finishCombat(ctx, req, kq);
            }
          }
        });
      } else {
        if (npc && Math.random() < 0.45) { npc.song = false; npc.daChet = true; ghiSu('🕯 Không có ứng cứu, ' + ak.npcTen + ' đã tử nạn dưới tay cường địch bí ẩn tại ' + ak.vungTen + '!'); }
        else { if (npc) npc.thuongThe = 3; ghiSu('🍂 ' + ak.npcTen + ' liều chết phá vây thoát khỏi ' + ak.vungTen + ', trọng thương thoi thóp!'); }
      }
      return 'khong_tick';
    });

    mod.addAction('tm_su_kien', function (ctx, p) {
      var run = ctx.run, d = getData(run), fac = getMyFaction(run);
      if (!fac) { toast('Chưa nắm quyền Tông Chủ / Gia Chủ!'); return 'khong_tick'; }
      var a = fac.adm, namNow = Math.floor(Number(run.nam || 1000)), curLt = Number(a.treasury != null ? a.treasury : (a.nganKho || 0));

      var timTheLuc = function (k) { var ad = (run && run.admin) || {}, ids = Object.keys(ad).filter(function (x) { var v = ad[x]; return v && v.kind === k && (v.role === 'head' || v.role === 'ancestor' || v.isPlayer); }), id = ids.find(function (x) { var v = ad[x]; return Number(v.treasury != null ? v.treasury : (v.nganKho || 0)) >= 1000; }) || ids[0]; return id ? { id: id, adm: ad[id], live: (run.factionLive && run.factionLive[id]) || {}, ov: (run.factionOverlay && run.factionOverlay[id]) || {} } : null; };
if (p.act === 'tuyen_do' || p.act === 'chieu_hien') {
  var isCh = p.act === 'chieu_hien', fDh = timTheLuc(isCh ? 'clan' : 'sect') || fac, lastKey = isCh ? 'lastChieuHien' : 'lastTuyenDo', tenDh = isCh ? 'Đại Hội Chiêu Hiền' : 'Đại Hội Tuyển Đồ';
  if (d[lastKey] && namNow - d[lastKey] < 10) { toast('⏳ ' + tenDh + ' 10 năm mở 1 lần (còn ' + (10 - (namNow - d[lastKey])) + ' năm)!'); return 'khong_tick'; }
  var khoDh = Number(fDh.adm.treasury != null ? fDh.adm.treasury : (fDh.adm.nganKho || 0));
  if (khoDh < 1000) { toast('Ngân khố ' + (isCh ? 'gia tộc' : 'tông môn') + ' cần tối thiểu 1.000 LT khai mở!'); return 'khong_tick'; }
  syncTongMon(run, fDh, -1000, 0);
  var uy = Number(fDh.adm.uyDanh != null ? fDh.adm.uyDanh : (fDh.adm.prestige || 0)), bk = uy >= 85 ? 99999 : (uy >= 60 ? 650 : (uy >= 30 ? 350 : 160));
  var wSlots = (TT.map && ((TT.map.data && TT.map.data.slots) || TT.map.slots)) || {}, sSlot = (fDh.live && fDh.live.slot) || fDh.adm.slot || run.viTri;
  var getXY = function (sid) { return Array.isArray(wSlots) ? (wSlots.find(function (x) { return x && x.id === sid; }) || { x: 0, y: 0 }) : (wSlots[sid] || { x: 0, y: 0 }); };
  var sPos = getXY(sSlot), uv = Object.keys(run.npc || {}).filter(function (nid) {
    var n = run.npc[nid]; if (!n || n.song === false || n.daChet || (!isCh && (Number(n.canhGioi) || 0) >= 2) || n.theLuc || BAD_DP.indexOf(n.danhPhan) !== -1) return false;
    var nPos = getXY(n.oHienTai || n.noiGap || sSlot); return Math.hypot((nPos.x || 0) - (sPos.x || 0), (nPos.y || 0) - (sPos.y || 0)) <= bk;
  }).sort(function () { return Math.random() - 0.5; }).slice(0, 12);
  d.daiHoi = { kind: isCh ? 'chieu_hien' : 'tuyen_do', sectId: fDh.id, step: uv.length ? 0 : 3, candidates: uv, virtualCount: Math.floor(15 + Math.random() * 20 + uy / 4), menialCount: Math.floor(10 + Math.random() * 15 + uy / 5), log: new Array(uv.length ? (isCh ? ('🏮 Bảng vàng yết thị! Thu hút ' + uv.length + ' tán tu giang hồ tụ hội về phủ ứng tuyển Môn Khách!') : ('🏮 Trống lệnh vang vọng! Thu hút ' + uv.length + ' tu sĩ dưới Trúc Cơ tụ hội dưới chân núi!')) : (isCh ? '🍂 Năm nay ảm đạm, chưa có hào kiệt nào tới đầu quân Môn Khách!' : '🍂 Năm nay ảm đạm, không có tu sĩ nào đủ tư cách dự khảo hạch nội môn!')) };
  } else if (p.act === 'vong_dh' && d.daiHoi) {
    var dh = d.daiHoi, isChV = dh.kind === 'chieu_hien', nv = run.nhanVat; run.nam = (Number(run.nam) || 1000) + (1 / 12); if (nv && typeof nv.tuoi === 'number') nv.tuoi += (1 / 12);
    dh.step = (dh.step || 0) + 1;
    if (dh.step === 1) { dh.virtualCount = Math.max(6, Math.round(dh.virtualCount * 0.72)); dh.candidates = dh.candidates.filter(function (nid) { return run.npc[nid] && run.npc[nid].tamTinh !== 'tieu_cuc'; }).slice(0, 8); dh.log.push(isChV ? ('📜 Vòng 1 · Xét Lai Lịch: ' + dh.candidates.length + ' tán tu tâm tính đoan chính vượt ải!') : ('⛰ Vòng 1 · Vấn Tâm Lộ: ' + dh.candidates.length + ' thiếu niên kiên định vượt ải!')); }
    else if (dh.step === 2) { dh.virtualCount = Math.max(5, Math.round(dh.virtualCount * 0.68)); dh.candidates = dh.candidates.slice(0, Math.min(6, Math.max(1, dh.candidates.length))); dh.log.push(isChV ? ('🍶 Vòng 2 · Luận Đạo Thử Tài: ' + dh.candidates.length + ' cao thủ xuất sắc tiến vào Yến Tiệc Kết Giao!') : ('🔮 Vòng 2 · Trắc Linh Bi: ' + dh.candidates.length + ' hạt giống xuất sắc tiến vào Diễn Võ Đài!')); }
    else {
      var fV = timTheLuc(isChV ? 'clan' : 'sect') || fac, facMod = TT.core && TT.core['world/faction'], sSl = (fV.live && fV.live.slot) || fV.adm.slot || run.viTri;
      var placeId = (fV.ov && fV.ov.id) || (run.noiChon && run.noiChon[sSl] && run.noiChon[sSl].id) || dh.sectId;
            dh.candidates.forEach(function (nid) {
        var n = run.npc[nid]; if (!n) return;
        if (!isChV && facMod && facMod.placeInFaction) safe(function () { facMod.placeInFaction(ctx, nid, dh.sectId, 'inner_disciple'); });
        if (!n.theLuc) n.theLuc = placeId;
        if (isChV && !n.danhPhan && !laNpcDacBietGoc(n)) n.danhPhan = 'dong_mon';
        n.haoCam = Math.max(80, n.haoCam || 0); if (sSl) { n.noiO = sSl; n.oHienTai = sSl; }
      });
      dh.recruited = dh.candidates.slice(); dh.pickedDisciples = new Array();
            dh.log.push(isChV ? ('🤝 Vòng 3 · Yến Tiệc Kết Giao: ' + dh.candidates.length + ' Môn Khách chính thức đầu quân Gia Tộc! Gia chủ có thể tùy ý nhận làm đồ đệ hoặc bỏ qua.') : ('⚔ Vòng 3 · Diễn Võ Đài: ' + dh.candidates.length + ' đệ tử chính thức bái nhập nội môn! Chưởng môn có thể tùy ý chọn nhận đệ tử thân truyền hoặc bỏ qua.'));
    }
    return 'khong_tick';
  } else if (p.act === 'nhan_do_de' && d.daiHoi && p.npcKey && run.npc[p.npcKey]) {
    var nd = run.npc[p.npcKey], dhPick = d.daiHoi;
    if (!Array.isArray(dhPick.pickedDisciples)) dhPick.pickedDisciples = new Array();
    if (dhPick.pickedDisciples.indexOf(p.npcKey) === -1) {
      dhPick.pickedDisciples.push(p.npcKey); nd.danhPhan = 'do_de'; nd.haoCam = Math.max(95, nd.haoCam || 0);
      toast('🎓 ' + nd.ten + ' hành lễ bái sư, trở thành đồ đệ của Gia Chủ / Chưởng Môn!');
    }
  } else if (p.act === 'be_mac_dh' && d.daiHoi) {
    var dhEnd = d.daiHoi, isChE = dhEnd.kind === 'chieu_hien', fEnd = timTheLuc(isChE ? 'clan' : 'sect') || fac, soN = dhEnd.candidates.length, soAo = dhEnd.virtualCount || 0, soTap = dhEnd.menialCount || 0;
    if (!isChE) { fEnd.adm.outerCount = (Number(fEnd.adm.outerCount) || 0) + soAo; fEnd.adm.menialCount = (Number(fEnd.adm.menialCount) || 0) + soTap; }
    d[isChE ? 'lastChieuHien' : 'lastTuyenDo'] = namNow; syncTongMon(run, fEnd, 0, soN > 0 ? (6 + soN * 2) : 1, soN * 2 + Math.floor(soAo / 5), soN + Math.floor(soAo / 8));
    var dsTen = dhEnd.candidates.map(function (id) { return (run.npc[id] && run.npc[id].ten) || ''; }).filter(Boolean).join(', ');
    var loiKet = isChE ? (soN > 0 ? ('🏮 Tiệc rượu hạ màn bế mạc Đại Hội Chiêu Hiền! Thu nạp ' + soN + ' Môn Khách tinh anh (' + dsTen + ') & ' + (soAo + soTap) + ' gia đinh hộ vệ vào Bản Gia.') : ('🍂 Đại Hội Chiêu Hiền khép lại: năm nay chưa có cao thủ đầu quân, chỉ tuyển thêm ' + (soAo + soTap) + ' gia đinh giữ gìn phủ đệ.')) : (soN > 0 ? ('🏮 Chuông tiên ngân vang bế mạc Đại Hội Tuyển Đồ! Thu nạp ' + soN + ' mầm non nội môn (' + dsTen + '), ' + soAo + ' ngoại môn & ' + soTap + ' tạp dịch nhập sơn môn.') : ('🍂 Chuông đồng khép lại Đại Hội Tuyển Đồ: năm nay chưa có hạt giống nội môn, chỉ thu nhận ' + soAo + ' ngoại môn & ' + soTap + ' tạp dịch giữ gìn hương hỏa.'));
    d.suKien = Array.isArray(d.suKien) ? d.suKien : new Array(); d.suKien.unshift({ nam: namNow, loai: isChE ? 'chieu_hien' : 'tuyen_do', text: loiKet });
    d.daiHoi = null; toast(loiKet);

                   } else if (p.act === 'dai_bi') {
        if (d.lastDaiBi && namNow - d.lastDaiBi < 10) { toast('⏳ Đại Bỉ 10 năm mở 1 lần (còn ' + (10 - (namNow - d.lastDaiBi)) + ' năm)!'); return 'khong_tick'; }
        var seats = (run.factionSeats && run.factionSeats[fac.id]) || {}, sSet = new Set(Object.values(seats).filter(function (v) { return typeof v === 'string'; }));
        var pool = Object.keys(run.npc || {}).filter(function (k) { var n = run.npc[k]; return n && n.song !== false && !n.daChet && (sSet.has(k) || n.theLuc === fac.id || n.danhPhan === 'do_de' || n.danhPhan === 'de_tu'); });
        var pdIds = [];
        if (Array.isArray(d.phanDaList) && d.phanDaList.length) {
          var T_HO = ['Lý', 'Trần', 'Lê', 'Vũ', 'Diệp', 'Lâm', 'Tô', 'Hàn'], T_TEN = ['Thanh Phong', 'Mộ Tuyết', 'Tử Hiên', 'Lăng Tiêu', 'Vân Khê', 'Huyền Minh'], TT_P = ['trong_nghia', 'cau_dao', 'trong_loi', 'tieu_cuc', 'hiem'];
          var pkPd = d.phanDaList[Math.floor(Math.random() * d.phanDaList.length)], maxCg = pool.reduce(function (m, k) { return Math.max(m, Number(run.npc[k].canhGioi) || 1); }, 1);
          var dtId = 'npc_pd_' + namNow + '_' + Math.floor(Math.random() * 999), cgDt = Math.max(1, Math.min(4, maxCg - (Math.random() < 0.5 ? 0 : 1)));
          run.npc[dtId] = { id: dtId, ten: T_HO[Math.floor(Math.random() * 8)] + ' ' + T_TEN[Math.floor(Math.random() * 6)], gioiTinh: Math.random() < 0.5 ? 'nam' : 'nu', canhGioi: cgDt, tieuCanhGioi: Math.floor(Math.random() * 4), tuVi: cgDt * 180, haoCam: 75, tamTinh: TT_P[Math.floor(Math.random() * 5)], song: true, oHienTai: pkPd.slot, noiGap: pkPd.slot, _fromPhanDa: pkPd.ten, spiritRoot: { pham: Math.random() < 0.35 ? 'thien' : 'song', he: ['kiem'] } };
          pool.push(dtId); pdIds.push(dtId);
        }
        if (pool.length < 2) { toast('Cần tối thiểu 2 đệ tử tại vị để khai mở Đại Bỉ!'); return 'khong_tick'; }
        var cl = function (n) { return ((Number(n.canhGioi) || 0) * 4 + (Number(n.tieuCanhGioi) || 0) + 1) * 180 + (Number(n.tuVi) || 0) * 0.05; };
        pool.sort(function (x, y) { return cl(run.npc[y]) - cl(run.npc[x]); });
                var top3 = pool.slice(0, 3), bk = d.baoKho || { items: {} }, kho = Object.keys(bk.items || {}).filter(function (k) { return (bk.items[k] || 0) > 0; }), quaLog = [], quyetDinhTxt = '';
        top3.forEach(function (nid, idx) {
          var n = run.npc[nid], qua = '', tagPd = n._fromPhanDa ? (' [' + n._fromPhanDa + ']') : '';
          if (kho.length) {
            var wid = kho.shift(), df = TT.content && TT.content.items && TT.content.items.get(wid);
            bk.items[wid]--; if (bk.items[wid] <= 0) delete bk.items[wid];
            if (!Array.isArray(n.stash)) n.stash = []; n.stash.push({ id: wid });
            if (!n.bag || typeof n.bag !== 'object') n.bag = {}; n.bag[wid] = (n.bag[wid] || 0) + 1;
            qua = 'thưởng [' + ((df && df.ten) || wid) + '] từ Bảo Khố';
          } else { var lt = (3 - idx) * 500; n.linhThach = (n.linhThach || 0) + lt; qua = 'thưởng ' + lt + ' LT'; }
          n.tuVi = (Number(n.tuVi) || 0) + (3 - idx) * 250; quaLog.push(['Khôi Thủ', 'Á Quân', 'Quý Quân'][idx] + ' ' + n.ten + tagPd + ' (' + qua + ')');
          if (idx === 0 && n._fromPhanDa) {
            var rate = (n.tamTinh === 'hiem' || n.tamTinh === 'tieu_cuc') ? 0.20 : (n.tamTinh === 'trong_loi' ? 0.50 : 0.85);
                        if (Math.random() < rate) { n.theLuc = (fac.ov && fac.ov.id) || fac.id; n.danhPhan = 'dong_mon'; n.haoCam = 90; delete n._fromPhanDa; quyetDinhTxt = ' 🌟 Khôi Thủ ' + n.ten + ' (tâm tính ' + n.tamTinh + ') cảm kích ân điển, xin bái nhập Nội Môn Chủ Tông!'; }
            else quyetDinhTxt = ' 🍃 Khôi Thủ ' + n.ten + ' (tâm tính ' + n.tamTinh + ') bái tạ Chưởng Môn, xin trở về tiếp tục trấn thủ phân đà.';
          }
        });
        pdIds.forEach(function (id) { if (run.npc[id] && run.npc[id]._fromPhanDa && top3.indexOf(id) === -1) delete run.npc[id]; });
        d.lastDaiBi = namNow; d.biCanhTop3 = top3.slice(); syncTongMon(run, fac, 0, 45);
        var loiDb = '⚔ Đại Bỉ hạ màn! ' + quaLog.join('; ') + ' & đoạt lệnh bài Bí Cảnh!' + quyetDinhTxt;
        d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: namNow, loai: 'dai_bi', text: loiDb }); toast(loiDb);
      } else if (p.act === 'bi_canh') {
        var topVao = Array.isArray(d.biCanhTop3) ? d.biCanhTop3 : [];
        if (!topVao.length) { toast('🔒 Bí Cảnh chỉ mở khóa sau khi Đại Bỉ Tông Môn hạ màn!'); return 'khong_tick'; }
         delete d.biCanhTop3; d.biCanhRealm = { open: true, openUntil: namNow + 10, explorers: topVao.slice() };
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

  function initBaoKho(d) {
    if (!d.baoKho) d.baoKho = { lt: 0, items: {}, itemYears: {}, congHien: {}, targetId: '', targetTen: '', logs: [], maxSlots: 100 };
    if (!Number.isFinite(Number(d.baoKho.lt))) d.baoKho.lt = 0;
    if (!d.baoKho.items) d.baoKho.items = {};
    if (!d.baoKho.itemYears) d.baoKho.itemYears = {};
    if (!d.baoKho.congHien) d.baoKho.congHien = {};
    if (!Array.isArray(d.baoKho.logs)) d.baoKho.logs = [];
    if (typeof d.baoKho.maxSlots !== 'number' || d.baoKho.maxSlots < 100) d.baoKho.maxSlots = 100;
    return d.baoKho;
  }
      var isLinhCoc = function (df) { return df && (df.tag === 'linh_coc' || String(df.tag || '').indexOf('linh_coc') !== -1 || (Array.isArray(df.tags) && df.tags.indexOf('linh_coc') !== -1)); };
    function dongBoLinhDienHopNhat(run, nam, d, bk, sn, ldList) {
    var itMap = TT.content && TT.content.items, dpMod = TT.core && TT.core['progress/dong_phu'], ctx = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content });
    if (!itMap) return;
    if (!Array.isArray(sn.luongGiaToc)) sn.luongGiaToc = new Array();
    var nowVal = Number(run.nam || nam), capLd = Math.max(1, Math.min(5, Number(sn.coSo.linh_dien) || 1)), heSoTg = 1 - capLd * 0.1;
    var dsDp = layTatCaLinhDienGoc(run), thu = 0, tenThu = {};
    var rutNganLuong = function (o, sl) {
      if (!o || Number(o._tdBoostCap) >= capLd) return;
      var oldCap = Number(o._tdBoostCap) || 0, con = Math.max(0, o.chinNam - nowVal);
      if (con > 0) o.chinNam = nowVal + con * ((1 - capLd * 0.1) / (1 - oldCap * 0.1));
      o._tdBoostCap = capLd;
    };
    dsDp.forEach(function (entry) {
      var dp = entry.dp; if (!Array.isArray(dp.linhDien)) dp.linhDien = new Array();
      if (entry.isClan) dp.tended = true;
      dp.linhDien.forEach(function (o) { rutNganLuong(o, entry.slot); });
      dp.linhDien = dp.linhDien.filter(function (o) {
        if (!o || o.chinNam > nowVal) return true;
        bk.items[o.item] = (bk.items[o.item] || 0) + 3; if (!bk.itemYears[o.item]) bk.itemYears[o.item] = nam;
        if (dpMod && typeof dpMod.noteEstateYield === 'function') safe(function () { dpMod.noteEstateYield(dp, nowVal, 'herbs', 3); });
        thu += 3; tenThu[o.item] = (tenThu[o.item] || 0) + 3; return false;
      });
    });
    sn.luongGiaToc.forEach(function (o) { rutNganLuong(o, ''); });
    sn.luongGiaToc = sn.luongGiaToc.filter(function (o) {
      if (!o || o.chinNam > nowVal) return true;
      bk.items[o.item] = (bk.items[o.item] || 0) + 3; if (!bk.itemYears[o.item]) bk.itemYears[o.item] = nam;
      thu += 3; tenThu[o.item] = (tenThu[o.item] || 0) + 3; return false;
    });
    if (thu > 0) {
      var dsT = Object.keys(tenThu).map(function (k) { var df = itMap.get(k); return tenThu[k] + 'x [' + ((df && df.ten) || k) + ']'; }).join(', ');
      sn.logs.unshift('Năm ' + nam + ': 🌱 Thu hoạch Linh Điền (giảm ' + (capLd * 10) + '% TG chín) được ' + dsT + ' nhập Bảo Khố.');
      ldList.forEach(function (nid) { bk.congHien[nid] = (bk.congHien[nid] || 0) + 25 * capLd; });
    }
        var dpMapLd = TT.content && TT.content.donPhuong, duocDanCan = new Set();
    if (dpMapLd) {
      Object.keys(sn.phanCong).forEach(function (nid) {
        if (sn.phanCong[nid] !== 'dan_phong') return;
        var hoc = (sn.ngheNpc[nid] && sn.ngheNpc[nid].luyen_dan && sn.ngheNpc[nid].luyen_dan.daHoc) || sn.daHoc || new Array();
        hoc.forEach(function (dpId) {
          var dp = dpMapLd.get(dpId);
          if (!dp || dp.nghe !== 'luyen_dan') return;
          (dp.chu || new Array()).forEach(function (c) { var cid = c.id || c.item, dfC = itMap.get(cid); if (dfC && dfC.loai === 'linh_duoc') duocDanCan.add(cid); });
          (dp.phu || new Array()).forEach(function (p) { if (p.id && itMap.get(p.id) && itMap.get(p.id).loai === 'linh_duoc') duocDanCan.add(p.id); });
        });
      });
    }
    var hopGiong = function (df) { return df && (dpMod && dpMod.canSow ? dpMod.canSow(df) : df.loai === 'linh_duoc') && (df.pham_cap || df.pham || 1) <= capLd + 2; };
    var diemGiong = function (iid) {
      var df = itMap.get(iid), pm = (df && (df.pham_cap || df.pham)) || 1;
      return (duocDanCan.has(iid) ? 1000 : 0) + pm * 50 - (isLinhCoc(df) ? 20 : 0);
    };
    var daMuaGiong = 0;
    var chonGiong = function () {
      var ks = Object.keys(bk.items).filter(function (iid) { return (bk.items[iid] || 0) > 0 && hopGiong(itMap.get(iid)); });
      if (ks.length) return ks.sort(function (a, b) { return diemGiong(b) - diemGiong(a); })[0];
      var dsMua = Array.from(itMap.values()).filter(function (df) { return hopGiong(df) && !laDoHiemHoacDoPho(df); }).sort(function (a, b) { return diemGiong(b.id) - diemGiong(a.id); });
      var pickM = dsMua[0], giaM = pickM ? Math.max(25, Math.round((Number(pickM.gia) || 20) * 1.4)) : 0;
      if (pickM && (bk.lt || 0) >= giaM) {
        bk.lt -= giaM; bk.items[pickM.id] = 1; daMuaGiong++;
        sn.logs.unshift('Năm ' + nam + ': 🌱 Linh Điền trích ' + num(giaM) + ' LT thu mua giống [' + pickM.ten + ' · P' + (pickM.pham_cap || 1) + '] để gieo trồng.');
        return pickM.id;
      }
      return '';
    };
    var luotGieo = ldList.length;
    dsDp.forEach(function (entry) {
      var dp = entry.dp, sl = entry.slot, maxB = (dpMod && typeof dpMod.fieldBeds === 'function') ? dpMod.fieldBeds(dp) : (3 + (dp.fieldLevel || 0));
      while (luotGieo > 0 && dp.linhDien.length >= maxB && dpMod && typeof dpMod.upgradeCost === 'function') {
        var up = dpMod.upgradeCost('field', dp);
        if (!up || (run.nhanVat && (run.nhanVat.canhGioi || 0) < up.realm) || (bk.lt || 0) < up.cost) break;
        bk.lt -= up.cost; dp.fieldLevel = (dp.fieldLevel || 0) + 1; maxB = dpMod.fieldBeds(dp);
        sn.logs.unshift('Năm ' + nam + ': ⛏ NPC Linh Điền trích ' + num(up.cost) + ' LT khai thêm luống tại ' + tenDiaDanh(run, sl) + ' (' + maxB + ' luống).');
      }
      while (luotGieo > 0 && dp.linhDien.length < maxB) {
        var gid = chonGiong(); if (!gid) break;
        bk.items[gid]--; if (bk.items[gid] <= 0) delete bk.items[gid];
        var yrGoc = (dpMod && typeof dpMod.sowYearsAt === 'function') ? safe(function () { return dpMod.sowYearsAt(ctx, sl, gid); }, 3) : 3;
        dp.linhDien.push({ item: gid, chinNam: nowVal + yrGoc * heSoTg, arrayGrowth: true, sownAt: nowVal, _tdBoostCap: capLd }); luotGieo--;
      }
    });
    while (luotGieo > 0 && sn.luongGiaToc.length < capLd) {
      var gid2 = chonGiong(); if (!gid2) break;
      bk.items[gid2]--; if (bk.items[gid2] <= 0) delete bk.items[gid2];
      var yrGoc2 = (dpMod && typeof dpMod.namChin === 'function') ? safe(function () { return dpMod.namChin(ctx, gid2); }, 3) : 3;
      sn.luongGiaToc.push({ item: gid2, chinNam: nowVal + yrGoc2 * heSoTg, arrayGrowth: true, sownAt: nowVal, _tdBoostCap: capLd }); luotGieo--;
    }
  }
        function dongBoSonTrangTuuQuan(run, nam, bk, capTq) {
    var esMod = TT.core && TT.core['progress/estate'], dpMod = TT.core && TT.core['progress/dong_phu'], itMap = TT.content && TT.content.items, brMap = TT.content && TT.content.brewRecipes;
    var ctx = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content }), outTxt = new Array();
    if (!esMod || !itMap) return outTxt;
    var nowVal = Number(run.nam || nam), cgNv = (run.nhanVat && Number(run.nhanVat.canhGioi)) || 0, heSoU = Math.max(0.6, 1 - (capTq - 1) * 0.1);
    layTatCaLinhDienGoc(run).forEach(function (entry) {
      var dp = entry.dp;
      new Array('pond', 'coop', 'brew').forEach(function (z) {
        if (!dp[z] && esMod.estateZoneCost && esMod.emptySlots) {
          var zc = safe(function () { return esMod.estateZoneCost(z); }, null);
          if (zc && cgNv >= zc.realm && (bk.lt || 0) >= zc.cost) { bk.lt -= zc.cost; dp[z] = esMod.emptySlots(z); outTxt.push('Khai ' + esMod.estateZoneName(z)); }
        }
      });
      new Array('pond', 'coop').forEach(function (pk) {
        if (!Array.isArray(dp[pk])) return;
        dp[pk].forEach(function (pen, idx) {
          if (pen) {
            if (esMod.advancePen) safe(function () { esMod.advancePen(pen, nowVal); });
            if ((pen.nest || 0) > 0 && esMod.penProduct) {
              var prId = safe(function () { return esMod.penProduct(ctx, pk, pen.item); }, '');
              if (prId && itMap.has(prId)) { var cnt = pen.nest; pen.nest = 0; bk.items[prId] = (bk.items[prId] || 0) + cnt; if (!bk.itemYears[prId]) bk.itemYears[prId] = nam; if (dpMod && dpMod.noteEstateYield) safe(function () { dpMod.noteEstateYield(dp, nowVal, 'animals', cnt); }); outTxt.push((pk === 'pond' ? '🐟+' : '🐓+') + cnt + ' ' + itMap.get(prId).ten); }
            }
          } else {
            var giong = Object.keys(bk.items).find(function (iid) { return (bk.items[iid] || 0) > 0 && esMod.canStock && esMod.canStock(pk, itMap.get(iid)); });
            if (giong) { bk.items[giong]--; if (bk.items[giong] <= 0) delete bk.items[giong]; var ev = esMod.penEveryFor ? safe(function () { return esMod.penEveryFor(itMap.get(giong)); }, 1) : 1; dp[pk][idx] = { item: giong, since: nowVal, nest: 0, nextAt: nowVal + Math.max(1, ev || 1), every: ev || 1 }; }
          }
        });
      });
      if (Array.isArray(dp.brew) && brMap) {
        dp.brew.forEach(function (sl, idx) {
          if (sl && esMod.brewReady && esMod.brewReady(sl, nowVal)) {
            var rcDone = brMap.get(sl.recipe), oDone = rcDone && rcDone.output;
            if (oDone && itMap.has(oDone.item)) { bk.items[oDone.item] = (bk.items[oDone.item] || 0) + oDone.count; if (!bk.itemYears[oDone.item]) bk.itemYears[oDone.item] = nam; if (dpMod && dpMod.noteEstateYield) safe(function () { dpMod.noteEstateYield(dp, nowVal, 'brews', 1); }); outTxt.push((idx === 2 ? '🍵+' : '🍶+') + oDone.count + ' ' + itMap.get(oDone.item).ten); }
            dp.brew[idx] = sl = null;
          }
          if (!sl) {
            var ves = esMod.brewVesselAt ? esMod.brewVesselAt(idx) : (idx < 2 ? 'jar' : 'pan');
            Array.from(brMap.values()).some(function (rc) {
              if (!rc || rc.vessel !== ves || !Array.isArray(rc.inputs)) return false;
              var take = new Array(), sim = Object.assign({}, bk.items);
              var ok = rc.inputs.every(function (inp) {
                var need = inp.count || 1, ks = Object.keys(sim).filter(function (iid) { return sim[iid] > 0 && esMod.matchBrewInput && esMod.matchBrewInput(inp, itMap.get(iid)); }).sort(function (a, b) { return ((itMap.get(a).gia || 0) - (itMap.get(b).gia || 0)); });
                ks.forEach(function (iid) { if (need > 0) { var u = Math.min(sim[iid], need); sim[iid] -= u; need -= u; take.push(new Array(iid, u)); } });
                return need <= 0;
              });
              if (!ok) return false;
              take.forEach(function (t) { bk.items[t[0]] -= t[1]; if (bk.items[t[0]] <= 0) delete bk.items[t[0]]; });
              dp.brew[idx] = { recipe: rc.id, readyAt: nowVal + (rc.brew_years || 1) * heSoU }; return true;
            });
          }
        });
      }
    });
    return outTxt;
  }
  function xuLyLinhDienVaTuuQuan(run, nam, d, bk, sn, fac) {
    if (!sn.coSo.tuu_quan) sn.coSo.tuu_quan = 1;
    if (!Number.isFinite(Number(bk.lt))) bk.lt = 0;
    var npcs = (run && run.npc) || {}, itMap = TT.content && TT.content.items;
    var ldList = Object.keys(sn.phanCong).filter(function (k) { return sn.phanCong[k] === 'linh_dien' && npcs[k] && npcs[k].song !== false && !npcs[k].daChet; });
    if (ldList.length) dongBoLinhDienHopNhat(run, nam, d, bk, sn, ldList);
            var tqList = Object.keys(sn.phanCong).filter(function (k) { return sn.phanCong[k] === 'tuu_quan' && npcs[k] && npcs[k].song !== false && !npcs[k].daChet; });
    if (tqList.length) {
      var capTq = Math.max(1, Number(sn.coSo.tuu_quan) || 1), stLogs = dongBoSonTrangTuuQuan(run, nam, bk, capTq);
      var uy = fac ? (Number(fac.adm.uyDanh != null ? fac.adm.uyDanh : fac.adm.prestige) || 10) : 10, lai = 0, dsBan = new Array();
      tqList.forEach(function (nid) {
        var n = npcs[nid], cg = Math.max(0, Number(n.canhGioi) || 0), banThem = 0;
        if (itMap) {
          var mon = Object.keys(bk.items).find(function (iid) { var df = itMap.get(iid); return (bk.items[iid] || 0) > 1 && df && (df.loai === 'linh_ngu' || df.loai === 'dac_san' || df.loai === 'linh_tuu' || df.loai === 'linh_tra' || isLinhCoc(df)); });
          if (mon) { var dfM = itMap.get(mon); bk.items[mon]--; if (bk.items[mon] <= 0) { delete bk.items[mon]; delete bk.itemYears[mon]; } banThem = Math.max(60, Math.round((Number(dfM.gia) || 25) * 2.5)); dsBan.push(dfM.ten || mon); }
        }
        var thuNq = (220 + capTq * 130) * (cg + 1) + Math.round(uy * 3) + banThem;
        lai += thuNq; bk.congHien[nid] = (Number(bk.congHien[nid]) || 0) + Math.max(15, Math.round(thuNq / 10));
      });
      bk.lt = Math.max(0, (Number(bk.lt) || 0) + lai);
      var extTxt = (stLogs.length ? (' · ' + stLogs.join(' · ')) : '') + (dsBan.length ? (' · Bán ' + dsBan.join(', ')) : '');
      var msgTq = 'Năm ' + nam + ': 🏮 Tửu Quán lãi +' + num(lai) + ' LT' + extTxt + '.';
      sn.logs.unshift(msgTq); toast(msgTq);
    }
  }
          var RX_DUNG_CU = { luyen_dan: /dan_lo|đan lô|luyện đan/i, luyen_bao: /khi_lo|khi_dinh|khí đỉnh|khí lô|rèn/i, che_phu: /phu_but|hao_but|phù bút|hào bút|bút/i, tran_phap: /tran_but|trận bút|bút trận/i };
  function laDungCuNghe(x, ngheKey) {
    if (!x || x.loai !== 'dung_cu') return false;
    var str = (x.id || '') + ' ' + (x.ten || '');
    if (ngheKey === 'che_phu' && RX_DUNG_CU.tran_phap.test(str)) return false;
    return x.dung_cu === ngheKey || x.nghe === ngheKey || Boolean(RX_DUNG_CU[ngheKey] && RX_DUNG_CU[ngheKey].test(str));
  }
  function timDungCuKho(bk, itMap, ngheKey) {
    if (!bk || !bk.items || !itMap) return null;
    return Object.keys(bk.items).filter(function (iid) { return (bk.items[iid] || 0) > 0; }).map(function (iid) { return itMap.get(iid); })
      .filter(function (x) { return laDungCuNghe(x, ngheKey); })
      .sort(function (a, b) { return (b.pham_cap || b.pham || 1) - (a.pham_cap || a.pham || 1); }).shift() || null;
  }
  function timDonPhuongTuSach(itMap, dpMap, iid, dfS) {
    if (!dpMap || !dfS) return null;
    var dpId = dfS.don_phuong || dfS.dp || dfS.recipe || String(iid || '').replace(/^item\./, 'dp.');
    var hit = dpMap.get(dpId) || dpMap.get(iid);
    if (hit) return hit;
    var tenGoc = String(dfS.ten || '').replace(/\s*(đan phương|khí phổ|phù lục phổ|trận đồ|đồ phổ|bí phương)\s*$/i, '').trim().toLowerCase();
    return Array.from(dpMap.values()).find(function (x) {
      if (!x) return false;
      if (x.sach === iid || x.item === iid || x.id === dpId) return true;
      var ra = itMap && itMap.get(x.ra);
      return tenGoc && ((x.ten && String(x.ten).toLowerCase().indexOf(tenGoc) !== -1) || (ra && ra.ten && String(ra.ten).toLowerCase() === tenGoc));
    }) || null;
  }
  function xuLyLuyenCheCoSo(run, nam, bk, sn, loaiCoSo) {
    if (!sn.coSo.phu_duong) sn.coSo.phu_duong = 1;
    if (!sn.coSo.tran_cac) sn.coSo.tran_cac = 1;
    var npcs = (run && run.npc) || {}, itMap = TT.content && TT.content.items, dpMap = TT.content && TT.content.donPhuong, dMod = getData(run);
    var ds = Object.keys(sn.phanCong).filter(function (k) { return sn.phanCong[k] === loaiCoSo && npcs[k] && npcs[k].song !== false && !npcs[k].daChet; });
    if (!ds.length || !itMap) return;
    var ngheKey = BACH_NGHE_MAP[loaiCoSo] || 'luyen_dan', capCs = sn.coSo[loaiCoSo] || 1;
    var TEN_NGHE_UI = { luyen_dan: 'Luyện Đan', luyen_bao: 'Luyện Khí', che_phu: 'Chế Phù', tran_phap: 'Trận Pháp' };
    var SO_RA = { luyen_dan: new Array(1, 2, 3, 4), che_phu: new Array(2, 3, 5, 6), luyen_bao: new Array(1, 1, 1, 1), tran_phap: new Array(1, 1, 2, 2) };
    var facL = getMyFaction(run), loSonMon = (facL && facL.adm.kind === 'sect' && (ngheKey === 'luyen_dan' || ngheKey === 'luyen_bao')) ? ((getTierInfo(facL.adm, facL.live).lv || 1) >= 3 ? 4 : 3) : 0;
    var loMax = timDungCuKho(bk, itMap, ngheKey), capLoKho = loMax ? (loMax.pham_cap || loMax.pham || 1) : 0;
    var capLo = Math.max(capLoKho, loSonMon), diemLo = (capLo > 0 ? (capLo * 15) : 8) + (capCs - 1) * 8;
    ds.forEach(function (nid, idxTho) {
      var n = npcs[nid]; if (!sn.ngheNpc[nid]) sn.ngheNpc[nid] = {};
      if (idxTho === 0 && facL && facL.adm && (ngheKey === 'luyen_dan' || ngheKey === 'luyen_bao')) {
        if (!facL.adm.offices) facL.adm.offices = {};
        facL.adm.offices[ngheKey === 'luyen_dan' ? 'alchemy' : 'forge'] = nid;
      }
      var cgNpc = Math.max(0, Number(n.canhGioi) || 0);
      if (!sn.ngheNpc[nid][ngheKey]) {
        var coNghe = layNgheGocNpc(n).indexOf(ngheKey) !== -1;
        var bacInit = coNghe ? Math.min(2, Math.max(1, cgNpc)) : (cgNpc >= 2 ? 1 : 0);
        sn.ngheNpc[nid][ngheKey] = { bac: bacInit, kinhNghiem: 0, insights: new Array(), daHoc: new Array() };
      }
      var stN = sn.ngheNpc[nid][ngheKey];
      if (!Array.isArray(stN.insights)) stN.insights = new Array();
      if (stN.exp !== undefined && stN.kinhNghiem === undefined) { stN.kinhNghiem = stN.exp; delete stN.exp; }
      if (stN.bac === 0 && cgNpc >= 2) stN.bac = 1;
      if (stN.bac > 4) stN.bac = 4; if (!Array.isArray(stN.daHoc)) stN.daHoc = new Array();
      if (dpMap && !stN.daHoc.length) {
        Array.from(dpMap.values()).filter(function (x) {
          var ra = x && itMap.get(x.ra), pm = (ra && (ra.pham_cap || ra.pham)) || 1;
          return x && x.nghe === ngheKey && pm <= Math.min(2, stN.bac + 1);
        }).slice(0, 2).forEach(function (x) { stN.daHoc.push(x.id); });
      }
      if (dpMap) Object.keys(bk.items).forEach(function (iid) {
        if ((bk.items[iid] || 0) <= 0) return;
        var dfS = itMap.get(iid); if (!dfS || (dfS.loai !== 'don_phuong' && !/phuong|pho|đan phương|đồ phổ/i.test((iid || '') + ' ' + (dfS.ten || '')))) return;
        var dpObj = timDonPhuongTuSach(itMap, dpMap, iid, dfS);
        if (!dpObj || dpObj.nghe !== ngheKey) return;
        var raObj = itMap.get(dpObj.ra), phamDp = (raObj && (raObj.pham_cap || raObj.pham)) || (dfS.pham_cap || 1);
        if (phamDp <= stN.bac + 2 && phamDp <= capCs + 1 && stN.daHoc.indexOf(dpObj.id) === -1) { stN.daHoc.push(dpObj.id); if (sn.daHoc.indexOf(dpObj.id) === -1) sn.daHoc.push(dpObj.id); if (Array.isArray(dMod.yeuCauNghe)) dMod.yeuCauNghe = dMod.yeuCauNghe.filter(function (y) { return y.npcTen !== n.ten || y.lyDo.indexOf('Đồ phổ') === -1; }); sn.logs.unshift('Năm ' + nam + ': 📜 ' + n.ten + ' lĩnh ngộ bí phương [' + ((raObj && raObj.ten) || dfS.ten) + '] từ Bảo Khố!'); }
      });
            var tuMuaPhoThong = function (dfM, soCan) {
        if (!dfM || laDoHiemHoacDoPho(dfM)) return false;
        var gia = Math.max(30, Math.round((Number(dfM.gia) || 25) * 1.5)) * soCan;
        if ((bk.lt || 0) < gia) return false;
        bk.lt -= gia; bk.items[dfM.id] = (bk.items[dfM.id] || 0) + soCan;
        sn.logs.unshift('Năm ' + nam + ': 💰 Trích ' + num(gia) + ' LT Bảo Khố mua ' + soCan + 'x [' + dfM.ten + '] cho ' + n.ten + '.');
        return true;
      };
      var nxtCfg = BAC_NGHE_CFG[stN.bac + 1];
      if (nxtCfg && (stN.kinhNghiem || 0) >= nxtCfg.exp && cgNpc >= nxtCfg.cg) {
        var loaiKh = ngheKey === 'luyen_dan' ? new Array('linh_duoc') : (ngheKey === 'che_phu' ? new Array('nguyen_lieu', 'linh_duoc') : new Array('nguyen_lieu', 'yeu_tai'));
        var nlKh = Object.keys(bk.items).find(function (k) { var d = itMap.get(k); return bk.items[k] >= 2 && d && loaiKh.indexOf(d.loai) !== -1 && (d.pham_cap || 1) >= stN.bac + 1; });
        if (!nlKh) { var mKh = Array.from(itMap.values()).find(function (d) { return d && loaiKh.indexOf(d.loai) !== -1 && (d.pham_cap || 1) === stN.bac + 1 && !laDoHiemHoacDoPho(d); }); if (mKh && tuMuaPhoThong(mKh, 2)) nlKh = mKh.id; }
                if (nlKh) {
          bk.items[nlKh] -= 2; if (bk.items[nlKh] <= 0) delete bk.items[nlKh]; stN.kinhNghiem = Math.max(0, (stN.kinhNghiem || 0) - nxtCfg.exp); stN.bac++;
          var tdList = new Array('refine', 'steady', 'thrift', 'overreach'), tdMoi = tdList.find(function (k) { return stN.insights.indexOf(k) === -1; });
          if (tdMoi) stN.insights.push(tdMoi);
          sn.logs.unshift('Năm ' + nam + ': 🎖 ' + n.ten + ' tấn thăng [' + TEN_BAC_NGHE[ngheKey][stN.bac] + ']' + (tdMoi ? (' & ngộ ra tâm đắc [' + tdMoi + ']') : '') + '!'); return;
        }
        ghiYeuCauVaTuTamBao(dMod, bk, itMap, nam, n.ten, TEN_NGHE_UI[ngheKey], new Array('2x nguyên liệu phẩm ' + (stN.bac + 1) + ' để khảo hạch thăng cấp'), '');
      }
      if (!dpMap || !stN.daHoc.length) { ghiYeuCauVaTuTamBao(dMod, bk, itMap, nam, n.ten, TEN_NGHE_UI[ngheKey], new Array('Đồ phổ / Bí phương ' + TEN_NGHE_UI[ngheKey] + ' (P1–P' + (stN.bac + 2) + ')'), ''); return; }
      var chiDinh = sn.mucTieuChe && sn.mucTieuChe[nid], dsHocLoc = (chiDinh && stN.daHoc.indexOf(chiDinh) !== -1) ? new Array(chiDinh) : stN.daHoc;
      var dsCheck = dsHocLoc.map(function (dpId) { var dp = dpMap.get(dpId); if (!dp || dp.nghe !== ngheKey) return null; return { dp: dp, ck: kiemTraYeuCauDonPhuong(bk, itMap, dp, capLo) }; }).filter(Boolean);
      var dsThieu = dsCheck.filter(function (x) { return !x.ck.du; });
      if (dsThieu.length) {
        var td0 = dsThieu[0], idM = td0.ck.idThieu, dfM = idM && itMap.get(idM);
        if (dfM && tuMuaPhoThong(dfM, 1)) { loMax = timDungCuKho(bk, itMap, ngheKey); capLoKho = loMax ? (loMax.pham_cap || loMax.pham || 1) : 0; capLo = Math.max(capLoKho, loSonMon); diemLo = (capLo > 0 ? (capLo * 15) : 8) + (capCs - 1) * 8; dsCheck = dsHocLoc.map(function (dpId) { var dp = dpMap.get(dpId); if (!dp || dp.nghe !== ngheKey) return null; return { dp: dp, ck: kiemTraYeuCauDonPhuong(bk, itMap, dp, capLo) }; }).filter(Boolean); }
        else ghiYeuCauVaTuTamBao(dMod, bk, itMap, nam, n.ten, TEN_NGHE_UI[ngheKey], td0.ck.thieu, td0.ck.idThieu);
      }
      var hop = dsCheck.filter(function (x) { return x.ck.du; }).sort(function (a, b) { return b.ck.phamRa - a.ck.phamRa; }).shift();
      if (!hop) return;
      var dp = hop.dp, ck = hop.ck, coSteady = stN.insights.indexOf('steady') !== -1, coRefine = stN.insights.indexOf('refine') !== -1, coThrift = stN.insights.indexOf('thrift') !== -1;
      (dp.chu || new Array()).forEach(function (c) { bk.items[c.id] -= c.so; if (bk.items[c.id] <= 0) delete bk.items[c.id]; });
      ck.phuChon.forEach(function (p) { bk.items[p.id] -= p.so; if (bk.items[p.id] <= 0) delete bk.items[p.id]; });
      if (ck.phiLt > 0) bk.lt -= ck.phiLt;
      var nd = (stN.bac + 1) * 22 + diemLo + (coRefine ? 10 : 0) + Math.floor(Math.random() * 20), dc = ck.phamRa * 24, expCong = Math.max(1, ck.phamRa * 3);
      var kq = nd < dc * (coSteady ? 0.45 : 0.6) ? (coSteady ? 'hong' : 'hong_nang') : (nd < dc * (coSteady ? 0.72 : 0.85) ? 'hong' : (nd >= dc * Math.max(1.35, 1.85 - (capCs - 1) * 0.08) ? 'cuc' : (nd >= dc * Math.max(1.15, 1.45 - (capCs - 1) * 0.06) ? 'thuong' : (nd >= dc * 1.05 ? 'trung' : 'ha'))));
      if (kq === 'hong_nang') { n.thuongThe = Math.min(3, (Number(n.thuongThe) || 0) + 1); stN.kinhNghiem = (stN.kinhNghiem || 0) + 1; sn.logs.unshift('Năm ' + nam + ': 💥 ' + n.ten + ' luyện [' + ck.raIt.ten + '] nổ lò hỏng nặng, mất sạch liệu & bị thương!'); }
      else if (kq === 'hong') { (dp.chu || new Array()).forEach(function (c) { var hoan = Math.floor(c.so / 2); if (hoan > 0) bk.items[c.id] = (bk.items[c.id] || 0) + hoan; }); stN.kinhNghiem = (stN.kinhNghiem || 0) + Math.ceil(expCong * 0.5); sn.logs.unshift('Năm ' + nam + ': 💨 ' + n.ten + ' luyện [' + ck.raIt.ten + '] thất bại, thu hồi một nửa chủ liệu.'); }
      else {
        if (coThrift && Math.random() < 0.25) (dp.chu || new Array()).forEach(function (c) { bk.items[c.id] = (bk.items[c.id] || 0) + c.so; });
        var slRa = (SO_RA[ngheKey] || new Array(1, 1, 1, 1))[new Array('ha', 'trung', 'thuong', 'cuc').indexOf(kq)] || 1, idRa = (kq === 'cuc' && dp.ra_cuc) ? dp.ra_cuc : dp.ra;
        bk.items[idRa] = (bk.items[idRa] || 0) + slRa; stN.kinhNghiem = (stN.kinhNghiem || 0) + expCong * (kq === 'cuc' ? 1.5 : 1); bk.congHien[nid] = (bk.congHien[nid] || 0) + slRa * ck.phamRa * 20;
        sn.logs.unshift('Năm ' + nam + ': ✦ ' + n.ten + ' chế thành ' + slRa + 'x [' + ck.raIt.ten + '] (hạng ' + kq + ', +' + expCong + ' EXP).');
      }
    });
  }
    function thucHienThuHoach(run, isAuto) {
      var d = getData(run), bk = initBaoKho(d), snThu = initSanNghiep(d), npcs = (run && run.npc) || {}, nam = Math.floor((run && run.nam) || 1000);
      if (!isAuto && bk.lastManualYear === nam) { toast('⏳ Thành viên đã xuất hành năm ' + nam + ', đợi năm sau!'); return; }
      var dsTv = layDanhSachNPC(run, 'gia_toc').filter(function (it) {
        if (snThu.phanCong && snThu.phanCong[it.key]) return false;
        var tuoi = typeof it.npc.namSinh === 'number' ? (nam - it.npc.namSinh) : Number(it.npc.tuoi || 16);
        return tuoi >= 8;
      }).map(function (it) { return it.key; });
      if (!dsTv.length) { if (!isAuto) toast('Chưa có thành viên rảnh rỗi đủ 8 tuổi để lịch luyện!'); return; }
      if (!isAuto) { var phi = dsTv.length * 100, nv = run && run.nhanVat; if ((bk.lt || 0) >= phi) bk.lt -= phi; else if (nv && (nv.linhThach || 0) >= phi) nv.linhThach -= phi; else { toast('Cần ' + num(phi) + ' LT lộ phí xuất hành!'); return; } bk.lastManualYear = nam; }
          var allIt = (TT.content && TT.content.items) ? Array.from(TT.content.items.values()).filter(function (it) { return it && it.loai !== 'lenh_bai'; }) : [];
            var world = safe(function () { return TT.game.readCtx().world; }, null), sArr = (world && Array.isArray(world.slots)) ? world.slots : [];
      var thiTran = sArr.filter(function (s) {
        if (!s || !s.id || String(s.id).indexOf('slot.') !== 0) return false;
        var inf = world && typeof world.info === 'function' ? safe(function () { return world.info(s.id); }, null) : null;
        var nc = run.noiChon && run.noiChon[s.id], lo = (inf && inf.diaDanh && inf.diaDanh.loai) || (nc && nc.loai) || s.loai || '';
        return ['kinh_do', 'thanh', 'tran', 'phuong_thi'].indexOf(lo) !== -1;
      });
      var timChoGan = function (sid) { var p = sArr.find(function (x) { return x && x.id === sid; }); if (!p) return null; return thiTran.find(function (t) { return Math.hypot((t.x || 0) - (p.x || 0), (t.y || 0) - (p.y || 0)) <= 45; }) || null; };
      var coLenh = Boolean(bk.targetId || bk.targetTen), tongLt = 0, soVat = 0;
      dsTv.forEach(function (id) {
        if (isAuto && Math.random() > (coLenh ? 0.85 : 0.45)) return;
        var n = npcs[id], cg = Math.max(1, Number(n.canhGioi || 1)); if (Math.random() < 0.40) return;
        var lt = Math.floor((60 + Math.random() * 140) * cg); bk.lt += lt; tongLt += lt; bk.congHien[id] = (bk.congHien[id] || 0) + Math.max(10, Math.round(lt / 10));
        var cho = timChoGan(n.oHienTai || n.noiGap || run.viTri), lenhVat = coLenh ? (bk.targetId ? TT.content.items.get(bk.targetId) : allIt.find(function (it) { return String(it.ten || '').toLowerCase().indexOf(bk.targetTen.toLowerCase()) !== -1; })) : null;
        if (cho && lenhVat && Math.random() < 0.65) {
          var tenCho = tenDiaDanh(run, cho.id), gia = Math.max(100, Math.round((lenhVat.gia || 50) * (1.2 + Math.random() * 0.4)));
          if ((bk.lt || 0) >= gia) {
            bk.lt -= gia; bk.items[lenhVat.id] = (bk.items[lenhVat.id] || 0) + 1; if (!bk.itemYears[lenhVat.id]) bk.itemYears[lenhVat.id] = nam; soVat++;
            var ch = (lenhVat.pham_cap || 1) * 45; bk.congHien[id] = (bk.congHien[id] || 0) + ch;
            bk.logs.unshift('Năm ' + nam + ': Tại bảo các ' + tenCho + ', ' + n.ten + ' vung ' + num(gia) + ' linh thạch từ quỹ tộc, áp đảo quần hùng, thu về [' + lenhVat.ten + '] (+' + ch + ' CH).');
            toast('🔨 Đấu giá thành công! ' + n.ten + ' tại ' + tenCho + ' xuất ' + num(gia) + ' LT đoạt được [' + lenhVat.ten + ']!');
          } else {
            bk.logs.unshift('Năm ' + nam + ': ' + n.ten + ' bắt gặp [' + lenhVat.ten + '] tại hội đấu giá ' + tenCho + ', ngặt nỗi giá chốt lên tới ' + num(gia) + ' LT, quỹ kho cạn kiệt đành ngậm ngùi nhìn bảo vật rơi vào tay kẻ khác.');
            toast('🍂 Đấu giá thất bại! ' + n.ten + ' gặp [' + lenhVat.ten + '] tại ' + tenCho + ' (' + num(gia) + ' LT) nhưng Quỹ Bảo Khố không đủ!');
          }
          return;
        }
                if (cho && !lenhVat && Math.random() < 0.45) {
          var tenCho2 = tenDiaDanh(run, cho.id), dsDuocCao = allIt.filter(function (it) { return it.loai === 'linh_duoc' && (it.pham_cap || 1) >= 2 && (it.pham_cap || 1) <= cg + 2 && (bk.items[it.id] || 0) < 5; }).sort(function (a, b) { return (b.pham_cap || 1) - (a.pham_cap || 1); });
          var dcMua = dsDuocCao[0], giaDc = dcMua ? Math.max(80, Math.round((dcMua.gia || 40) * 1.3)) : 0;
          if (dcMua && (bk.lt || 0) >= giaDc) {
            bk.lt -= giaDc; bk.items[dcMua.id] = (bk.items[dcMua.id] || 0) + 1; if (!bk.itemYears[dcMua.id]) bk.itemYears[dcMua.id] = nam; soVat++;
            bk.congHien[id] = (bk.congHien[id] || 0) + (dcMua.pham_cap || 1) * 30;
            bk.logs.unshift('Năm ' + nam + ': 🛒 ' + n.ten + ' ghé phường thị ' + tenCho2 + ', trích ' + num(giaDc) + ' LT thu mua linh dược [' + dcMua.ten + ' · P' + (dcMua.pham_cap || 1) + '] gửi về Đan Các & Linh Điền.');
            return;
          }
        }
        if (Math.random() < 0.72 && allIt.length) {
          var pl = allIt.filter(function (it) { return (it.pham_cap || 1) <= Math.min(7, cg + 1); }), pick = (pl.length ? pl : allIt)[Math.floor(Math.random() * (pl.length || allIt.length))];
          if (pick) { bk.items[pick.id] = (bk.items[pick.id] || 0) + 1; if (!bk.itemYears[pick.id]) bk.itemYears[pick.id] = nam; soVat++; bk.congHien[id] = (bk.congHien[id] || 0) + (pick.pham_cap || 1) * 35; bk.logs.unshift('Năm ' + nam + ': ' + n.ten + ' vân du lịch luyện, cơ duyên đưa đẩy thu được [' + pick.ten + '] cùng ' + num(lt) + ' linh thạch nộp về bảo khố.'); }
        }
      });
                        if (bk.logs.length > 30) bk.logs.length = 30;
      if (!isAuto) toast(tongLt > 0 ? ('🔍 Thu hoạch: +' + num(tongLt) + ' LT' + (soVat ? (' & ' + soVat + ' vật phẩm') : '') + '!') : '🔍 Xuất hành năm nay chưa gặp kỳ ngộ!');
    }
        function thucHienNpcDoiDo(run) {
      var d = getData(run), bk = initBaoKho(d), npcs = (run && run.npc) || {}, nam = Math.floor((run && run.nam) || 1000);
      var itM = TT.content && TT.content.items, tcM = TT.content && TT.content.theChat;
      var ids = Object.keys(bk.items).filter(function (k) { return bk.items[k] > 0; }); if (!ids.length || !itM) return;
      var dsDoi = layDanhSachNPC(run, 'gia_toc').concat(Object.keys(npcs).filter(function (id) { var n = npcs[id]; return n && n.song !== false && !n.daChet && n._phanTocId && n._mienCongHienUntil >= nam; }).map(function (id) { return { key: id, npc: npcs[id] }; }));
      dsDoi.forEach(function (it) {
        if (Math.random() > 0.72) return;
        var n = it.npc, cg = Math.max(0, Number(n.canhGioi || 0)), tcg = Number(n.tieuCanhGioi || 0);
                var THO_M = (new Array(88, 145, 260, 520, 1000, 2000, 4000, 8000))[Math.min(7, cg)] || 88;
        var tuoiN = tinhTuoiNpc(run, n), maxThoN = Number(n.thoNguyen) || THO_M, canTho = tuoiN >= maxThoN * 0.75;
        var canChua = (Number(n.thuongThe) || 0) > 0, canTam = (Number(n.tamMa) || 0) >= 3, canDp = tcg >= 2 && cg < 6;
        var heNpc = (n.spiritRoot && n.spiritRoot.he) || (n.linhCan && n.linhCan.he) || new Array();
        var tcObj = (n.constitution || n.theChat) && tcM ? tcM.get(n.constitution || n.theChat) : null;
        var heTc = (tcObj && tcObj.huyet_mach && tcObj.huyet_mach.uy_luc_he) ? Object.keys(tcObj.huyet_mach.uy_luc_he) : new Array();
        var soTr = (tcObj && tcObj.huyet_mach && tcObj.huyet_mach.so_truong) || {};
        var chamDo = function (df) {
          var pm = Number(df.pham_cap || df.pham) || 1, heIt = Array.isArray(df.he) ? df.he : String(df.he || 'vo_sac').split('|');
          var khopLc = heIt.some(function (h) { return heNpc.indexOf(h) !== -1; }), khopTc = heIt.some(function (h) { return heTc.indexOf(h) !== -1; });
          var sc = pm * 14 + (khopLc ? 45 : 0) + (khopTc ? 35 : 0) + (heIt.indexOf('vo_sac') !== -1 ? 15 : 0);
          if (soTr.power && df.loai === 'phap_khi') sc += 15; if (soTr.spirit && df.loai === 'cong_phap') sc += 15; return sc;
        };
        var cpCur = Array.isArray(n.congPhap) ? n.congPhap.slice() : new Array(), bagKeys = Object.keys(n.bag || {}).filter(function (k) { return (n.bag[k] || 0) > 0; });
        var pkCur = bagKeys.filter(function (k) { var x = itM.get(k); return x && x.loai === 'phap_khi'; });
        var daCo = new Set(cpCur.concat(bagKeys, Array.isArray(n.stash) ? n.stash.map(function (x) { return x && x.id; }) : new Array()));
        var minCp = cpCur.map(function (k) { var x = itM.get(k); return x ? { id: k, sc: chamDo(x) } : null; }).filter(Boolean).sort(function (a, b) { return a.sc - b.sc; })[0];
        var minPk = pkCur.map(function (k) { var x = itM.get(k); return x ? { id: k, sc: chamDo(x) } : null; }).filter(Boolean).sort(function (a, b) { return a.sc - b.sc; })[0];
        var pick = '', best = 0, replaceId = '';
        ids.forEach(function (iid) {
          var df = itM.get(iid);
          if (!df || bk.items[iid] <= 0 || (df.pham_cap || 1) > cg + 2 || new Array('dan_duoc', 'cong_phap', 'phap_khi', 'linh_duoc').indexOf(df.loai) === -1) return;
          if ((df.loai === 'cong_phap' || df.loai === 'phap_khi') && daCo.has(iid)) return;
          var dung = Array.isArray(df.dung) ? df.dung : new Array(), dp = df.dot_pha || {}, sc = chamDo(df), rep = '';
          if (df.loai === 'cong_phap') { if (cpCur.length >= 4 && (!minCp || sc <= minCp.sc + 10)) return; if (cpCur.length >= 4 && minCp) rep = minCp.id; sc += 30; }
          else if (df.loai === 'phap_khi') { if (pkCur.length >= 2 && (!minPk || sc <= minPk.sc + 10)) return; if (pkCur.length >= 2 && minPk) rep = minPk.id; sc += 25; }
          else {
            var coHeal = dung.some(function (x) { return x && (x.heal || x.heal_breakthrough_scar); }), coTam = dung.some(function (x) { return x && Number(x.tam_ma) < 0; }), coTho = dung.some(function (x) { return x && Number(x.tho_nguyen) > 0; });
            var coDp = (dp.canh_gioi === cg + 1 || (!dp.canh_gioi && (dp.ti_le || dp.pham) && (!dp.canh_gioi_toi_da || cg + 1 <= dp.canh_gioi_toi_da)) || dung.some(function (x) { return x && x.pha_binh_canh && Number(x.pha_binh_canh.canh_gioi) === cg; }));
            var coTv = dung.some(function (x) { return x && (Number(x.tu_vi) > 0 || (x.tu_luyen && x.tu_luyen.he_so) || x.stat || x.unlock_cell || x.recolor_cell || x.heal_cell || x.duong_pham); });
            if (canChua && coHeal) sc += 150; else if (canTho && coTho) sc += 140; else if (canTam && coTam) sc += 125; else if (canDp && coDp) sc += 115; else if (!canDp && coTv) sc += 80; else return;
          }
          if (sc > best) { best = sc; pick = iid; replaceId = rep; }
        });
        if (!pick) return;
        var df = itM.get(pick), phiCh = (df.pham_cap || 1) * 35, phiLt = df.gia || 50, lyDo = '';
        if (n._mienCongHienUntil && nam <= n._mienCongHienUntil) lyDo = 'dùng đặc quyền Top Đại Hội miễn phí đổi';
        else if ((bk.congHien[it.key] || 0) >= phiCh) { bk.congHien[it.key] -= phiCh; lyDo = 'dùng ' + phiCh + ' CH đổi'; }
        else if ((n.linhThach || 0) >= phiLt) { n.linhThach -= phiLt; bk.lt += phiLt; lyDo = 'nộp ' + phiLt + ' LT đổi'; } else return;
        bk.items[pick]--; if (bk.items[pick] <= 0) { delete bk.items[pick]; delete bk.itemYears[pick]; }
        if (replaceId) { if (Array.isArray(n.congPhap)) n.congPhap = n.congPhap.filter(function (x) { return x !== replaceId; }); if (Array.isArray(n.stash)) n.stash = n.stash.filter(function (x) { return !x || x.id !== replaceId; }); if (n.bag && n.bag[replaceId]) { n.bag[replaceId]--; if (n.bag[replaceId] <= 0) delete n.bag[replaceId]; } bk.items[replaceId] = (bk.items[replaceId] || 0) + 1; }
        var dungP = Array.isArray(df.dung) ? df.dung : new Array(), dpP = df.dot_pha || {}, pmP = Number(df.pham_cap || df.pham) || 1;
        if (df.loai === 'dan_duoc' || (df.loai === 'linh_duoc' && dungP.length)) {
          var tvAdd = 0, dotPhaOk = false, tacDung = new Array();
          dungP.forEach(function (ef) {
            if (!ef) return;
            if (ef.heal || ef.heal_breakthrough_scar) { n.thuongThe = Math.max(0, (Number(n.thuongThe) || 0) - (Number(ef.heal) || 1)); tacDung.push('chữa thương'); }
            if (typeof ef.tam_ma === 'number') { n.tamMa = Math.max(0, (Number(n.tamMa) || 0) + ef.tam_ma * 2); if (ef.tam_ma < 0) tacDung.push('trừ tâm ma'); }
            if (typeof ef.tho_nguyen === 'number' && ef.tho_nguyen > 0) { n.thoNguyen = maxThoN + ef.tho_nguyen; tacDung.push('+' + ef.tho_nguyen + ' năm thọ'); }
            if (typeof ef.tu_vi === 'number' && ef.tu_vi > 0) tvAdd += ef.tu_vi * 50 * (cg + 1);
            if (ef.tu_luyen && ef.tu_luyen.he_so) tvAdd += Math.round(70 * pmP * Number(ef.tu_luyen.he_so));
            if (ef.stat && ef.stat.can_cot) { if (!n.chiSo) n.chiSo = {}; n.chiSo.can_cot = (Number(n.chiSo.can_cot) || 10) + Number(ef.stat.can_cot); tacDung.push('tẩy tủy +' + ef.stat.can_cot + ' căn cốt'); }
            if (ef.unlock_cell || ef.recolor_cell || ef.heal_cell || ef.duong_pham) tacDung.push('ôn dưỡng kinh mạch');
            if (ef.pha_binh_canh && tcg >= 2 && Math.random() < Math.min(0.85, 0.35 + Number(ef.pha_binh_canh.phan || 0.3))) dotPhaOk = true;
          });
          if (!dotPhaOk && tcg >= 2 && (dpP.ti_le || dpP.pham) && Math.random() < Math.min(0.85, 0.4 + Number(dpP.ti_le || 0.1))) dotPhaOk = true;
          if (dotPhaOk) { n.canhGioi = cg + 1; n.tieuCanhGioi = 0; tacDung.push('ĐỘT PHÁ ' + tenCanhGioi(n.canhGioi, 0)); }
          if (tvAdd > 0) { n.tuVi = (Number(n.tuVi) || 0) + tvAdd; tacDung.unshift('+' + num(tvAdd) + ' Tu vi'); }
          bk.logs.unshift('Năm ' + nam + ': 💊 ' + n.ten + ' ' + lyDo + ' & uống [' + df.ten + '] (' + (tacDung.join(', ') || 'bồi bổ') + ').');
        } else {
          if (!Array.isArray(n.stash)) n.stash = new Array();
          n.stash.push({ id: pick });
          if (!n.bag || typeof n.bag !== 'object') n.bag = {};
          n.bag[pick] = (n.bag[pick] || 0) + 1;
          if (df.loai === 'cong_phap') { if (!Array.isArray(n.congPhap)) n.congPhap = new Array(); if (n.congPhap.indexOf(pick) === -1) n.congPhap.push(pick); }
          n.tuVi = (Number(n.tuVi) || 0) + pmP * 160;
          var oldDf2 = replaceId && itM.get(replaceId);
          bk.logs.unshift('Năm ' + nam + ': ⚔ ' + n.ten + ' ' + lyDo + ' trang bị [' + df.ten + ']' + (oldDf2 ? (' (hoàn trả [' + oldDf2.ten + '] cũ về kho)') : '') + '.');
        }
      });
    }
        function moModalVanBaoCac(run, redraw) {
      if (!document.body || document.getElementById('td-tt-vbc-modal')) return;
      var bk = initBaoKho(getData(run)), itM = TT.content && TT.content.items, nam = Math.floor((run && run.nam) || 1000);
      var selP = { 1: true, 2: false, 3: false, 4: false }, selL = { dan_duoc: true, cong_phap: true, phap_khi: true, linh_duoc: true, nguyen_lieu: true, khac: true };
      var banIds = new Set(), ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,6,.78);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Noto Serif",Georgia,serif;'); ov.id = 'td-tt-vbc-modal';
      var box = el('div', 'width:min(94vw,440px);max-height:86vh;background:#fdf6e7;border:2px solid #b45309;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:7px;color:#2b241d;box-shadow:0 10px 30px rgba(0,0,0,.6);');
      var rP = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;'), rL = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
      var listEl = el('div', 'flex:1;min-height:110px;max-height:240px;overflow-y:auto;display:grid;gap:4px;padding:4px;background:#efe6d2;border:1px solid #cbbd9f;border-radius:6px;'), footEl = el('div', 'display:grid;gap:5px;');
      var getLoaiGrp = function (lo) { return new Array('dan_duoc', 'cong_phap', 'phap_khi', 'linh_duoc', 'nguyen_lieu').indexOf(lo) !== -1 ? lo : 'khac'; };
      var syncFilter = function () {
        banIds.clear();
        Object.keys(bk.items || {}).forEach(function (iid) {
          var sl = bk.items[iid] || 0; if (sl <= 0 || iid === bk.targetId) return;
          var df = itM && itM.get(iid), pm = Math.min(4, Math.max(1, Number(df && (df.pham_cap || df.pham)) || 1)), lg = getLoaiGrp(df && df.loai);
          if (selP[pm] && selL[lg]) banIds.add(iid);
        });
      };
      var ve = function () {
        rP.innerHTML = ''; rL.innerHTML = ''; listEl.innerHTML = ''; footEl.innerHTML = '';
        new Array(1, 2, 3, 4).forEach(function (p) {
          var b = btn((selP[p] ? '✔ ' : '') + 'Phẩm ' + p, function () { selP[p] = !selP[p]; syncFilter(); ve(); }, selP[p]); b.style.padding = '4px'; b.style.fontSize = '10.5px'; rP.append(b);
        });
        new Array(new Array('dan_duoc', '💊 Đan'), new Array('cong_phap', '📜 Công Pháp'), new Array('phap_khi', '⚔ Pháp Khí'), new Array('linh_duoc', '🌿 Linh Dược'), new Array('nguyen_lieu', '🪨 Liệu'), new Array('khac', '📦 Khác')).forEach(function (x) {
          var b = btn((selL[x[0]] ? '✔ ' : '') + x[1], function () { selL[x[0]] = !selL[x[0]]; syncFilter(); ve(); }, selL[x[0]]); b.style.padding = '4px'; b.style.fontSize = '10.5px'; rL.append(b);
        });
        var tongLt = 0, tongMon = 0;
        Object.keys(bk.items || {}).forEach(function (iid) {
          var sl = bk.items[iid] || 0; if (sl <= 0 || iid === bk.targetId) return;
          var df = itM && itM.get(iid), pm = (df && (df.pham_cap || df.pham)) || 1, donGia = Math.max(12 * pm, Math.round(((df && df.gia) || 30) * 0.75)), chk = banIds.has(iid);
          if (chk) { tongLt += donGia * sl; tongMon += sl; }
          var row = el('div', 'display:flex;align-items:center;gap:6px;padding:4px 6px;background:' + (chk ? '#fef3c7' : '#fffaf0') + ';border-radius:4px;font-size:11px;cursor:pointer;');
          var cb = el('input', 'width:15px;height:15px;accent-color:#7a1f1a;'); cb.type = 'checkbox'; cb.checked = chk;
          row.onclick = function () { if (banIds.has(iid)) banIds.delete(iid); else banIds.add(iid); ve(); };
          row.append(cb, el('span', 'flex:1;font-weight:700;', ((df && df.ten) || iid) + ' [P' + pm + '] ×' + sl), el('span', 'color:#15803d;font-weight:700;', '+' + num(donGia * sl) + ' LT'));
          listEl.append(row);
        });
        if (!listEl.children.length) listEl.append(el('div', 'padding:10px;text-align:center;color:#6b6558;font-size:11px;', 'Bảo khố không có vật phẩm nào để thu mua.'));
        var rAct = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px;');
        rAct.append(btn('✕ Đóng', function () { ov.remove(); }, false), btn('💰 Bán ' + tongMon + ' Món (+' + num(tongLt) + ' LT)', function () {
          if (!tongMon) return toast('Chưa chọn vật phẩm nào!');
          var tenBan = new Array();
          banIds.forEach(function (iid) { var sl = bk.items[iid] || 0, df = itM && itM.get(iid); if (sl > 0) { tenBan.push(sl + 'x ' + ((df && df.ten) || iid)); delete bk.items[iid]; delete bk.itemYears[iid]; } });
          bk.lt += tongLt; bk.lastVbcYear = nam;
          var msg = '🏪 Vạn Bảo Các thu mua ' + tongMon + ' món (' + tenBan.slice(0, 3).join(', ') + (tenBan.length > 3 ? '...' : '') + ') được +' + num(tongLt) + ' LT vào Quỹ Kho!';
          bk.logs.unshift('Năm ' + nam + ': ' + msg); if (bk.logs.length > 30) bk.logs.length = 30;
          ov.remove(); toast(msg); if (redraw) redraw();
        }, tongMon > 0, tongMon <= 0));
        footEl.append(rAct);
      };
      syncFilter(); ve();
      box.append(el('div', 'text-align:center;font-weight:700;font-size:13.5px;color:#7a1f1a;border-bottom:1px solid #cbbd9f;padding-bottom:5px;', '🏪 VẠN BẢO CÁC · CHỌN LỌC THU MUA'),
        el('div', 'font-size:10.5px;color:#5c4b37;font-weight:700;', '1. Lọc nhanh theo Phẩm cấp:'), rP,
        el('div', 'font-size:10.5px;color:#5c4b37;font-weight:700;', '2. Lọc nhanh theo Loại vật phẩm:'), rL,
        listEl, footEl);
      ov.onclick = function (e) { if (e.target === ov) ov.remove(); }; ov.append(box); document.body.appendChild(ov);
    }
    function thucHienVanBaoCac(run, isAuto) {
      if (!isAuto) { moModalVanBaoCac(run, window.__TD_TT_REDRAW); return; }
      var bk = initBaoKho(getData(run)), nam = Math.floor((run && run.nam) || 1000), tongLt = 0, soMon = 0, tenBan = new Array();
      Object.keys(bk.items).forEach(function (iid) {
        var sl = bk.items[iid] || 0; if (sl <= 0 || iid === bk.targetId) return;
        var df = TT.content && TT.content.items && TT.content.items.get(iid), pham = (df && (df.pham_cap || df.pham)) || 1, loai = (df && df.loai) || '';
        if (pham >= 4 || loai === 'don_phuong' || (df && (df.day || df.khuon))) return;
        var namNhap = bk.itemYears[iid] || (nam - 10);
        if (pham === 1 || (nam - namNhap >= 10 && pham <= 3)) {
          var donGia = Math.max(12 * pham, Math.round(((df && df.gia) || 30) * 0.75));
          tongLt += donGia * sl; soMon += sl; tenBan.push(sl + 'x ' + ((df && df.ten) || iid));
          delete bk.items[iid]; delete bk.itemYears[iid];
        }
      });
      bk.lastVbcYear = nam; if (!soMon) return;
      bk.lt += tongLt;
      var msg = '🏪 Vạn Bảo Các thu mua ' + soMon + ' món đồ tồn (' + tenBan.slice(0, 3).join(', ') + (tenBan.length > 3 ? '...' : '') + ') được +' + num(tongLt) + ' LT vào Quỹ Kho!';
      bk.logs.unshift('Năm ' + nam + ': ' + msg); if (bk.logs.length > 30) bk.logs.length = 30; toast(msg);
    }
        function registerBaoKhoActions(mod) {
      mod.addAction('bk_nang_pham_npc', function (ctx, p) {
        var r = ctx.run, d = getData(r), sn = initSanNghiep(d), bk = initBaoKho(d);
        var upMod = TT.core && TT.core['progress/item_upgrade'], itM = TT.content && TT.content.items;
        var npc = p && p.npcKey && r && r.npc && r.npc[p.npcKey];
        if (!upMod || !itM || !npc || !p.itemId || !laPhapKhiGocNangPham(itM.get(p.itemId))) { toast('🔒 Vật phẩm hoặc thợ Khí Các không hợp lệ!'); return 'khong_tick'; }
        if (!sn.ngheNpc[p.npcKey]) sn.ngheNpc[p.npcKey] = {};
        if (!sn.ngheNpc[p.npcKey].khi_cac) sn.ngheNpc[p.npcKey].khi_cac = { bac: (npc.canhGioi >= 2) ? 1 : 0, kinhNghiem: 0, insights: new Array(), daHoc: new Array() };
        var stN = sn.ngheNpc[p.npcKey].khi_cac, capKc = sn.coSo.khi_cac || 1;
        var venue = { ten: 'Khí Các Gia Tộc', diem: 15 + capKc * 10, lo: Math.min(6, capKc + 1), congHien: 0, nghe: new Array('luyen_bao'), sheltered: true };
        var ctxNpc = taoCtxGiaLapNpcKhi(ctx, npc, stN), namSave = r.nam, tuoiSave = r.nhanVat && r.nhanVat.tuoi;
        var res = safe(function () { return upMod.runUpgrade(ctxNpc, { item: p.itemId, way: 'self', put: p.put || {} }, venue); }, null);
        r.nam = namSave; if (r.nhanVat && typeof tuoiSave === 'number') r.nhanVat.tuoi = tuoiSave;
        if (!res) { toast('🔒 Chưa đủ điều kiện nâng phẩm!'); return 'khong_tick'; }
        var dfCu = itM.get(p.itemId), expCong = Math.max(4, ((dfCu && dfCu.pham_cap) || 1) * 5);
        stN.kinhNghiem = (Number(stN.kinhNghiem) || 0) + (res.success ? expCong : Math.ceil(expCong * 0.5));
        bk.congHien[p.npcKey] = (Number(bk.congHien[p.npcKey]) || 0) + (res.success ? 45 : 15);
        var namNow = Math.floor(Number(r.nam || 1000)), tenMon = (dfCu && dfCu.ten) || p.itemId;
        if (res.success) {
          sn.logs.unshift('Năm ' + namNow + ': 🔨 Thợ Khí Các ' + npc.ten + ' nâng phẩm thành công [' + tenMon + '] (+' + expCong + ' EXP)!');
          toast('✨ ' + npc.ten + ' nâng phẩm [' + tenMon + '] thành công!');
        } else {
          sn.logs.unshift('Năm ' + namNow + ': 💨 Thợ Khí Các ' + npc.ten + ' nâng phẩm [' + tenMon + '] thất bại, hao tổn nguyên liệu.');
          toast('💨 ' + npc.ten + ' nâng phẩm thất bại, nguyên liệu đã tiêu hao!');
        }
        if (TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(r); });
        return 'khong_tick';
      });
      mod.addAction('bk_mo_rong', function (ctx) {
        var nv = ctx.run && ctx.run.nhanVat, bk = initBaoKho(getData(ctx.run)); if (!nv) return 'khong_tick';
        if ((nv.linhThach || 0) < 2000) { toast('Cần 2.000 LT để mở rộng Bảo Khố!'); return 'khong_tick'; }
        nv.linhThach -= 2000; bk.maxSlots += 50; toast('🏛 Đã mở rộng Bảo Khố lên ' + bk.maxSlots + ' ô!'); return 'khong_tick';
      });
            mod.addAction('bk_tam_bao', function (ctx, p) {
        var bk = initBaoKho(getData(ctx.run)), kw = String((p && p.keyword) || '').trim().toLowerCase();
        if (!kw) { bk.targetId = ''; bk.targetTen = ''; toast('Đã hủy lệnh Tầm Bảo.'); return 'khong_tick'; }
        var all = (TT.content && TT.content.items) ? Array.from(TT.content.items.values()).filter(laDoHiemHoacDoPho) : new Array();
        var f = all.find(function (it) { return String(it.ten || '').toLowerCase() === kw; }) || all.find(function (it) { return String(it.ten || '').toLowerCase().indexOf(kw) !== -1; });
        if (!f) { toast('🔒 Lệnh Tầm Bảo chỉ săn Đồ Hiếm (P4+) hoặc Đồ Phổ! Đồ phổ thông xưởng tự mua.'); return 'khong_tick'; }
        bk.targetId = f.id; bk.targetTen = f.ten;
        toast('🎯 Ban lệnh Tầm Bảo: [' + bk.targetTen + ']!'); return 'khong_tick';
      });
      mod.addAction('bk_thu_hoach', function (ctx, p) { thucHienThuHoach(ctx.run, Boolean(p && p.auto)); return 'khong_tick'; });
      mod.addAction('bk_npc_doi_do', function (ctx) { thucHienNpcDoiDo(ctx.run); return 'khong_tick'; });
      mod.addAction('bk_van_bao_cac', function (ctx, p) { thucHienVanBaoCac(ctx.run, Boolean(p && p.auto)); return 'khong_tick'; });
        mod.addAction('bk_rut', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, bk = initBaoKho(getData(run)); if (!nv) return 'khong_tick';
      if (!nv.tuiDo || typeof nv.tuiDo !== 'object') nv.tuiDo = {};
      if (p.loai === 'lt') { if ((bk.lt || 0) <= 0) return 'khong_tick'; var s = bk.lt; nv.linhThach = (nv.linhThach || 0) + s; bk.lt = 0; toast('💰 Đã rút ' + num(s) + ' LT từ Bảo Khố!'); }
      else if (p.itemId && (bk.items[p.itemId] || 0) > 0) { var q = Math.min(bk.items[p.itemId], Math.max(1, Math.floor(Number(p.qty) || 1))), bm = TT.core && TT.core['character/tui_do']; if (bm && bm.nhanVaoTui) bm.nhanVaoTui(ctx, p.itemId, q, 'mod'); else nv.tuiDo[p.itemId] = (nv.tuiDo[p.itemId] || 0) + q; bk.items[p.itemId] -= q; if (bk.items[p.itemId] <= 0) { delete bk.items[p.itemId]; delete bk.itemYears[p.itemId]; } toast('📦 Đã lấy ' + q + 'x vật phẩm vào hành trang!'); }
      return 'khong_tick';
    });
        function laDoDangDeoHoacKinhMach(nv, itemId) {
      if (!nv || !itemId) return false;
      var baseId = String(itemId).split('~')[0];
      var manh = (nv.kinhMach && Array.isArray(nv.kinhMach.manh)) ? nv.kinhMach.manh : new Array();
      var soTrenKm = manh.filter(function (m) { return m && (m.item === itemId || String(m.item || '').split('~')[0] === baseId); }).length;
      if (soTrenKm > 0 && ((nv.tuiDo && nv.tuiDo[itemId]) || 0) <= soTrenKm) return true;
      var tdM = TT && TT.core && TT.core['character/tui_do'];
      if (tdM && typeof tdM.dangDeo === 'function' && safe(function () { return tdM.dangDeo(nv, itemId); }, false)) return true;
      return Boolean(nv.lockedItems && nv.lockedItems[itemId]);
    }
    mod.addAction('bk_gui', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, bk = initBaoKho(getData(run)), slCo = (nv && nv.tuiDo && p.itemId) ? (nv.tuiDo[p.itemId] || 0) : 0;
      if (laDoDangDeoHoacKinhMach(nv, p.itemId)) { toast('🔮 Vật phẩm này đang gắn trên Kinh Mạch / Trang Bị, hãy tháo ra trước khi gửi!'); return 'khong_tick'; }
      var q = Math.min(slCo, Math.max(1, Math.floor(Number(p.qty) || 1))); if (q <= 0) return 'khong_tick';
      var soO = Object.keys(bk.items).filter(function (k) { return bk.items[k] > 0; }).length; if (!bk.items[p.itemId] && soO >= bk.maxSlots) { toast('🏛 Bảo Khố đã đầy (' + soO + '/' + bk.maxSlots + ' ô)!'); return 'khong_tick'; }
      nv.tuiDo[p.itemId] -= q; if (nv.tuiDo[p.itemId] <= 0) delete nv.tuiDo[p.itemId]; bk.items[p.itemId] = (bk.items[p.itemId] || 0) + q; if (!bk.itemYears[p.itemId]) bk.itemYears[p.itemId] = Math.floor(run.nam || 1000);
      if (TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(run); });
      toast('🎁 Đã gửi ' + q + 'x vật phẩm vào Bảo Khố!'); return 'khong_tick';
    });
  }
      function taoLoiThoaiSongTu(dl, loai) {
    var ten = (dl && dl.ten) || 'Đạo lữ', tt = (dl && dl.tamTinh) || 'trong_nghia';
    var KHO = {
      trong_nghia: {
        tam_su: new Array(
          '• Dưới ánh nến hồng chập chờn giữa đêm khuya, lớp xiêm y mỏng manh khẽ buông lơi bên vai ngọc. Bạn ôm ' + ten + ' vào lòng, hơi thở ấm nóng quấn quýt, hai luồng linh lực giao thoa khiến cả hai cùng khẽ run lên trong niềm hạnh phúc.',
          '• Hương trầm lan tỏa khắp tẩm điện tĩnh mịch, ' + ten + ' kề sát bên bạn, làn da ngọc ngà ửng hồng dưới ánh trăng. Từng nhịp thở gấp gáp hòa quyện cùng thiên địa linh khí, tình ý sâu nặng chẳng thể tách rời.'
        ),
        cau_tu: new Array(
          '• Giữa đêm thanh vắng, màn trướng khép kín giấu đi đôi uyên ương quấn quýt. Khi lớp lụa mỏng rơi xuống, da thịt ấm nóng chạm nhau, âm dương nhị khí cuồn cuộn giao hòa trong từng tiếng thở dồn dập.',
          '• Ánh nến lung linh soi rõ nét mặt say đắm của ' + ten + '. Từng nhịp hô hấp hòa quyện làm một với linh khí thiên địa, bản nguyên chân khí tuôn trào viên mãn giữa cõi mộng tiên.'
        )
      },
      cau_dao: {
        tam_su: new Array(
          '• Đêm khuya thanh vắng, ' + ten + ' trút bỏ vẻ thanh lãnh thường ngày, bờ vai ngọc ngà khẽ tựa vào lồng ngực bạn. Hơi thở nóng hổi phả nhẹ bên tai, linh lực hai người cộng minh rực rỡ.',
          '• Giữa tĩnh thất mờ ảo, lớp y phục đạo bào khẽ nới lỏng, làn da trắng ngần như ngọc Bích khẽ ửng hồng. Bạn và ' + ten + ' thần thức quấn quýt, từng nhịp thở nhẹ nhàng hòa vào mạch đập của thiên địa.'
        ),
        cau_tu: new Array(
          '• Băng cơ ngọc cốt dưới ánh trăng mờ càng thêm mê hoặc. ' + ten + ' khép hờ đôi mi, đón nhận luồng chân khí nóng bỏng của bạn, từng tiếng thở khe khẽ hòa quyện cùng linh khí cuộn trào khắp động phủ.',
          '• Khi hai thân ảnh hòa làm một giữa màn sương linh khí, vẻ thoát tục của ' + ten + ' hoàn toàn tan chảy trong sự mê đắm. Âm dương giao thoa kịch liệt, thần hồn thăng hoa chạm tới đại đạo.'
        )
      }
    };
        KHO.trong_loi = {
      tam_su: new Array(
        '• Khóe môi ' + ten + ' cong lên nụ cười mị hoặc, khẽ buông lơi vạt áo lụa để lộ bờ vai trần trắng nõn nà. Đối phương kề sát bên bạn, hơi thở thơm ngát như lan như xạ khiến tâm thần xao xuyến.',
        '• Dưới ánh đèn hoa đăng mờ ảo, ' + ten + ' chủ động ngả vào vòng tay bạn, từng nhịp thở nóng rực quấn lấy cổ, linh lực đôi bên giao cảm mãnh liệt không ngừng.'
      ),
      cau_tu: new Array(
        '• Giữa đêm khuya tĩnh mịch, trút bỏ hết xiêm y vướng bận, ' + ten + ' quấn chặt lấy bạn như dây tơ hồng. Da thịt kề cận nóng bỏng, từng tiếng thở hổn hển hòa quyện vào linh khí thiên địa đang cuộn xoáy.',
        '• Hương thơm ngào ngạt quyện cùng hơi thở dồn dập của đôi uyên ương. ' + ten + ' say đắm trong vòng tay bạn, âm dương nhị khí giao hòa tột đỉnh, cùng nhau tận hưởng đêm xuân vô tận.'
      )
    };
    KHO.hiem = {
      tam_su: new Array(
        '• ' + ten + ' ánh mắt rực lửa đầy chiếm hữu, kéo sát bạn vào lòng khiến lớp xiêm y xộc xệch. Hơi thở gấp gáp chạm vào nhau, luồng chân nguyên bá đạo mà ấm áp bao bọc lấy cả hai.',
        '• Dưới ánh trăng lạnh, ' + ten + ' khẽ cắn nhẹ lên vành tai bạn đầy khiêu khích, làn da trắng mịn ửng đỏ vì linh lực cuộn trào, từng nhịp thở dồn dập vang vọng giữa đêm thâu.'
      ),
      cau_tu: new Array(
        '• Màn trướng rung lên theo từng đợt linh khí bùng phát. Giữa đêm khuya, cả hai trút bỏ mọi phòng bị, da thịt nóng rực quấn lấy nhau, từng tiếng thở hổn hển hòa quyện vào linh khí đất trời.',
        '• Vẻ kiêu ngạo thường ngày của ' + ten + ' tan biến hoàn toàn trong cơn sóng tình mãnh liệt. Hai luồng bản nguyên chân khí va chạm rồi dung hợp làm một, chấn động cả linh mạch xung quanh.'
      )
    };
    KHO.tieu_cuc = {
      tam_su: new Array(
        '• ' + ten + ' khẽ run lên e thẹn khi lớp áo ngoài nhẹ nhàng trượt xuống, để lộ bờ vai trắng ngần mịn màng. Bạn dịu dàng ôm lấy đối phương, hơi thở ấm áp xua tan mọi lạnh lẽo đêm khuya.',
        '• Trong vòng tay ấm áp của bạn, ' + ten + ' khẽ khép đôi mắt ướt át, từng nhịp thở nhẹ nhàng mà dồn dập hòa quyện cùng luồng linh lực dịu dàng đang lan tỏa khắp cơ thể.'
      ),
      cau_tu: new Array(
        '• Ánh nến lay lắt soi rõ làn da trắng nõn nà ửng hồng của ' + ten + '. Giữa đêm khuya thanh vắng, cả hai trút bỏ xiêm y, từng tiếng thở khe khẽ đầy mê đắm hòa quyện vào linh khí thiên địa.',
        '• Tựa như cánh hoa rung rinh trong cơn mưa xuân, ' + ten + ' dịu dàng hòa nhịp cùng bạn. Âm dương giao hòa viên mãn, hơi thở quyện chặt vào nhau suốt canh thâu.'
      )
    };
    var nhom = KHO[tt] || KHO.trong_nghia;
    var ds = nhom[loai] || nhom.tam_su;
    return ds[Math.floor(Math.random() * ds.length)];
  }
    function registerGiaTocActions(mod) {
        mod.addAction('gt_phu_de', function (ctx, p) {
      var r = ctx.run, mn = TT.core && TT.core['admin/manor'], mv = TT.core && TT.core['admin/move_manor'];
      var hr = TT.core && TT.core['admin/heir'], hl = TT.core && TT.core['character/heirloom'], clan = getMyClan(r);
      if (!r || !r.nhanVat) return 'khong_tick';
      if (p.act === 'mua_phu' && mn && mn.foundPlayerClan) {
        var res = mn.foundPlayerClan(ctx, { name: String(p.tenMoi || '').trim() || void 0 });
        if (res && res.why) { toast('🔒 ' + res.why); return 'khong_tick'; }
                dongBoTenTongMonBanDo(r); fxTrongDai('lap_gia', 'KHAI PHỦ LẬP GIA TỘC', 'Dựng nên cơ nghiệp tại ' + tenDiaDanh(r, r.viTri) + ', hương hỏa vạn đời!'); toast('🏯 Đã mua phủ lập Gia Tộc thành công!');
      } else if (p.act === 'doi_phu' && mv && mv.moveManor) {
        var err = mv.moveManor(ctx, p.nguon || 'pocket', r.viTri);
        if (err) { toast('🔒 ' + err); return 'khong_tick'; }
        dongBoTenTongMonBanDo(r); toast('🚚 Đã dời Phủ Đệ về ' + tenDiaDanh(r, r.viTri) + '!');
      } else if (p.act === 'lap_tru' && clan && hr && hr.setHeir) {
        var errH = hr.setHeir(ctx, clan.adm, p.npcKey || void 0);
        if (errH) { toast('🔒 ' + errH); return 'khong_tick'; }
        var tenH = p.npcKey && r.npc[p.npcKey] ? r.npc[p.npcKey].ten : '';
        toast(tenH ? ('👑 Đã sắc phong ' + tenH + ' làm Trữ Quân Gia Tộc!') : 'Đã bãi bỏ ngôi Trữ Quân.');
      } else if (p.act === 'nhan_toc_bao' && clan && hl) {
        if (hl.claimHouseHeirlooms) hl.claimHouseHeirlooms(ctx, clan.id);
        if (hl.redeemHeirlooms) hl.redeemHeirlooms(ctx, clan.id);
        toast('🗡 Đã thỉnh Tộc Bảo Gia Truyền từ Từ Đường về hành trang!');
      }
      return 'khong_tick';
    });
    mod.addAction('gt_hau_cung', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(run); if (!nv || !run.npc) return 'khong_tick';
            if (p.act === 'buff_hc') {
        var namTiec = Math.floor(Number(run.nam || 1000));
        if (d.lastTiecYear === namTiec) { toast('⏳ Năm nay đã mở tiệc gia tộc rồi, đợi năm sau!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 500) { toast('Cần 500 LT chuẩn bị yến tiệc gia tộc!'); return 'khong_tick'; }
        nv.linhThach -= 500; d.lastTiecYear = namTiec;
        var dem = 0; layDanhSachNPC(run, 'gia_toc').forEach(function (it) { if ((it.npc.haoCam || 0) < 100) { it.npc.haoCam = Math.min(100, (it.npc.haoCam || 0) + 15); dem++; } });
        toast('🎉 Mở Tiệc Gia Tộc (-500 LT): +15♥ gắn kết cho ' + dem + ' người thân!');
            } else if (p.act === 'lap_dl' && run.npc[p.npcKey]) {
        var npc = run.npc[p.npcKey], laChinh = p.vai === 'chinh_that';
        npc.danhPhan = laChinh ? 'dao_lu' : 'concubine'; npc._vaiVeHauCung = laChinh ? 'chinh_that' : 'the_thiep'; npc.haoCam = Math.max(85, npc.haoCam || 0);
        if (laChinh) { Object.keys(run.npc).forEach(function (k) { if (k !== p.npcKey && run.npc[k] && run.npc[k]._vaiVeHauCung === 'chinh_that') { run.npc[k]._vaiVeHauCung = 'the_thiep'; run.npc[k].danhPhan = 'concubine'; } }); run.mainConsort = p.npcKey; }
        toast((laChinh ? '👑 Đã lập ' : '🌸 Đã nạp ') + npc.ten + ' vào hậu cung!');
            } else if (p.act === 'tam_su' && run.npc[p.npcKey]) {
        var dl = run.npc[p.npcKey]; dl.haoCam = Math.min(100, (dl.haoCam || 0) + 5); nv.tuVi = (Number(nv.tuVi) || 0) + 1;
        run.nam = (Number(run.nam) || 1000) + (1 / 12); if (typeof nv.tuoi === 'number') nv.tuoi += (1 / 12);
        var cauTs = taoLoiThoaiSongTu(dl, 'tam_su');
        moNgocGianTruyenAm('ĐỐI ẨM LUẬN ĐẠO · TÌNH Ý TRIỀN MIÊN', new Array(cauTs, '✦ Kết quả: Thiện cảm cùng ' + dl.ten + ' tăng +5 ♥, Tu vi +1 (Thời gian trôi qua 1 tháng).'), false);
      } else if (p.act === 'ho_phap') {
        d.guardianPartner = p.npcKey || null; var gNpc = p.npcKey && run.npc[p.npcKey];
        toast(gNpc ? ('🛡 ' + gNpc.ten + ' nhận lệnh hộ đạo (+10% đột phá)!') : 'Đã thu hồi lệnh hộ đạo.');
      }
      return 'khong_tick';
    });

                var tangQuaThaiKy = function (ctx, run, cha, gd) {
      var nv = run.nhanVat, cg = Math.max(0, Math.min(5, Number((cha && cha.canhGioi) || nv.canhGioi) || 0));
      var lt = cg === 0 ? (gd === 'dau' ? 300 : 200) : ((gd === 'dau' ? 750 : 400) * cg), bm = TT.core && TT.core['character/tui_do'], its = TT.content && TT.content.items;
      nv.linhThach = (Number(nv.linhThach) || 0) + lt; var out = '+' + num(lt) + ' LT';
      if (its) {
        var dsD = Array.from(its.values()).filter(function (x) { return x && x.loai === 'dan_duoc' && (x.pham_cap || 1) <= cg + 1; });
        var pkD = dsD.length && dsD[Math.floor(Math.random() * dsD.length)];
        if (pkD) { if (bm && bm.nhanVaoTui) bm.nhanVaoTui(ctx, pkD.id, 1, 'mod'); else nv.tuiDo[pkD.id] = (nv.tuiDo[pkD.id] || 0) + 1; out += ', 1x ' + pkD.ten; }
        if (gd === 'dau' && cg >= 1) {
          var dsK = Array.from(its.values()).filter(function (x) { return x && x.loai === 'phap_khi' && (x.pham_cap || 1) <= cg + 1; });
          var pkK = dsK.length && dsK[Math.floor(Math.random() * dsK.length)];
          if (pkK) { if (bm && bm.nhanVaoTui) bm.nhanVaoTui(ctx, pkK.id, 1, 'mod'); else nv.tuiDo[pkK.id] = (nv.tuiDo[pkK.id] || 0) + 1; out += ', 1x ' + pkK.ten; }
        }
      }
      if (Array.isArray(run.log)) run.log.unshift({ nam: Math.floor(run.nam || 1000), text: '🤰 ' + ((cha && cha.ten) || 'Đạo lữ') + ' chăm sóc thai kỳ, tặng ' + out + '.' });
      return out;
    };
    mod.addAction('gt_cau_tu', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(run); if (!nv) return 'khong_tick';
      if (p.act === 'duong_thai' && d.thaiKy) {
        var tk = d.thaiKy, namDt = Math.floor(Number(run.nam || 1000));
        if (tk.namDt !== namDt) { tk.namDt = namDt; tk.lanNam = 0; }
        if ((tk.lanNam || 0) >= 3) { toast('⏳ Mỗi năm chỉ tịnh dưỡng an thai tối đa 3 lần, hãy tu luyện để thời gian tự trôi!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 100) { toast('Cần 100 LT bốc thuốc an thai!'); return 'khong_tick'; }
        nv.linhThach -= 100; tk.lanNam = (tk.lanNam || 0) + 1;
        run.nam = (Number(run.nam) || 1000) + (1 / 12); if (typeof nv.tuoi === 'number') nv.tuoi += (1 / 12); tk.thang = (tk.thang || 0) + 1;
        if (tk.thang === 5) toast('🎁 Tháng thứ 5: Đạo lữ thăm nom tặng ' + tangQuaThaiKy(ctx, run, run.npc[tk.chaId], 'giua') + '!');
        else if (tk.thang >= 10) { delete d.thaiKy; safe(function () { TT.core['character/family'].birthsDue(ctx); }); toast('🎉 Thập nguyệt hoài thai viên mãn! Hậu duệ đã giáng thế!'); }
        else toast('🤰 Tĩnh dưỡng an thai (-100 LT · ' + tk.lanNam + '/3 lần năm nay): Đã qua ' + tk.thang + '/10 tháng.');
        return 'tick';
      }
            var dl = run.npc && run.npc[p.daoLuKey]; if (!dl) return 'khong_tick';
      var namNow = Math.floor(Number(run.nam || 1000));
      if (!d.lastCauTuYear || typeof d.lastCauTuYear !== 'object') d.lastCauTuYear = {};
      if (!run.family) run.family = { members: [], pending: [] };
      var dangChua = Array.isArray(run.family.pending) && run.family.pending.some(function (x) { return x && x.partner === p.daoLuKey; });
      if (dangChua) { toast('🤰 Đạo lữ ' + dl.ten + ' đang hoài thai, chưa thể cầu tự thêm!'); return 'khong_tick'; }
      if (d.lastCauTuYear[p.daoLuKey] === namNow) { toast('⏳ Năm nay đã song tu cầu tự cùng ' + dl.ten + ' rồi (1 lần/năm)!'); return 'khong_tick'; }
            d.lastCauTuYear[p.daoLuKey] = namNow;
      var loiMoDau = taoLoiThoaiSongTu(dl, 'cau_tu');
      if (Math.random() * 100 >= (Number(CFG.tyLeCauTu) || 100)) {
        moNgocGianTruyenAm('SONG TU CẦU TỰ · ÂM DƯƠNG GIAO HÒA', new Array(loiMoDau, '🌸 Dư âm: Đêm xuân triền miên, linh lực đôi bên đều tinh tiến, nhưng duyên con cái năm nay vẫn chưa tới, hãy đợi sang năm.'), false);
        return 'khong_tick';
      }
      var dongGioi = dl.gioiTinh === nv.gioiTinh;
      if (nv.gioiTinh === 'nu' || dongGioi) {
        if (d.thaiKy) { toast('🤰 Đạo hữu đang trong thai kỳ, hãy tĩnh dưỡng trước!'); return 'khong_tick'; }
        var qua = tangQuaThaiKy(ctx, run, dl, 'dau');
        d.thaiKy = { chaId: p.daoLuKey, tenCha: dl.ten || 'Đạo lữ', thang: 1, laDaoThai: dongGioi };
        run.family.pending.push({ partner: p.daoLuKey, due: Number(run.nam || 1000) + (9.5 / 12) });
        var loiThai = dongGioi ? (nv.gioiTinh === 'nu' ? '✨ Tạo Liên Thai viên mãn! Đã kết thai (1/10 tháng)' : '✨ Ngưng Tụ Đạo Thai thành công! Đã kết thai (1/10 tháng)') : '🤰 Tin vui! Đã hoài thai (1/10 tháng)';
        moNgocGianTruyenAm('SONG TU VIÊN MÃN · KẾT TỤ HUYẾT MẠCH', new Array(loiMoDau, '✦ ' + loiThai + ' cùng ' + dl.ten + ' · Nhận lễ vật dưỡng thai: ' + qua + '!'), false);
      } else {
        run.family.pending.push({ partner: p.daoLuKey, due: Number(run.nam || 1000) + (9.5 / 12) });
        moNgocGianTruyenAm('SONG TU VIÊN MÃN · TIN VUI GIÁNG THẾ', new Array(loiMoDau, '🤰 Tin vui! Sau đêm âm dương giao hòa, đạo lữ ' + dl.ten + ' đã mang trong mình giọt máu của bạn!'), false);
      }
      return 'khong_tick';
    });
            mod.addAction('gt_gia_pha', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(run); if (!nv) return 'khong_tick';
      if (p.act === 'toggle_auto') { d.tuDongSinh = !d.tuDongSinh; toast(d.tuDongSinh ? '✔ Đã bật Tự Sinh Hậu Duệ' : '✖ Đã tắt Tự Sinh Hậu Duệ'); }
            else if (p.act === 'khai_chi') {
        var namNow = Math.floor(run.nam || 1000), npcsK = run.npc || {};
        if (d.lastKhaiChiYear === namNow) { toast('⏳ Năm nay đã thúc giục rồi, đợi năm sau!'); return 'khong_tick'; }
        var capChau = Object.keys(npcsK).map(function (id) {
          var n = npcsK[id];
          if (!n || n.song === false || n.daChet || new Array('con', 'con_cai', 'chau', 'hau_due').indexOf(n.danhPhan) === -1) return null;
          var b = Array.isArray(n.bonds) && n.bonds.find(function (x) { return x && x.kind === 'consort' && npcsK[x.id] && npcsK[x.id].song !== false; });
          var sp = (b && b.id) || (n._banDoiId && npcsK[n._banDoiId] && npcsK[n._banDoiId].song !== false ? n._banDoiId : '');
          return sp ? { id: id, sp: sp, doi: (Number(n.generation) || 1) + 1 } : null;
        }).filter(Boolean).sort(function (a, b) { return b.doi - a.doi; });
        var dlId = Object.keys(npcsK).find(function (id) { return npcsK[id] && npcsK[id].danhPhan === 'dao_lu' && npcsK[id].song !== false; });
        if (!capChau.length && !dlId) { toast('Chưa có Đạo lữ hoặc cặp vợ chồng con cháu nào để khai chi!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 500) { toast('Cần 500 LT chuẩn bị linh dược!'); return 'khong_tick'; }
        nv.linhThach -= 500; d.lastKhaiChiYear = namNow;
        if (Math.random() >= 0.75) { toast('🍵 Cơ duyên huyết mạch năm nay chưa tới (75%).'); return 'khong_tick'; }
        var cidKc = '', doiSinh = 1;
        if (capChau.length) {
          var pkC = capChau[Math.floor(Math.random() * Math.min(3, capChau.length))], laNuC = laNu(npcsK[pkC.id].gioiTinh);
          doiSinh = pkC.doi;
          cidKc = taoConChuanLoi(ctx, run, laNuC ? pkC.sp : pkC.id, laNuC ? pkC.id : pkC.sp, namNow, doiSinh);
        } else {
          var laNuP = laNu(nv.gioiTinh);
          cidKc = taoConChuanLoi(ctx, run, laNuP ? dlId : 'player', laNuP ? 'player' : dlId, namNow, 1);
        }
        toast(cidKc ? ('👶 Gia tộc vừa đón thêm huyết mạch đời ' + doiSinh + ': ' + ((npcsK[cidKc] && npcsK[cidKc].ten) || 'Hậu duệ') + '!') : '🍵 Cặp đôi đã đạt giới hạn con cái!');
      }
      return 'khong_tick';
    });
    _tdExt.taoConChuanLoi = taoConChuanLoi;
        function dongBoLinhCanNpc(n) {
      if (!n || typeof n !== 'object') return;
      if ((!n.spiritRoot || !n.spiritRoot.pham) && n.linhCan && n.linhCan.pham) n.spiritRoot = { pham: n.linhCan.pham, he: Array.isArray(n.linhCan.he) ? n.linhCan.he.slice() : new Array('kim') };
      if ((!n.linhCan || !n.linhCan.pham) && n.spiritRoot && n.spiritRoot.pham) n.linhCan = { pham: n.spiritRoot.pham, he: Array.isArray(n.spiritRoot.he) ? n.spiritRoot.he.slice() : new Array('kim') };
    }
    function taoConChuanLoi(ctx, r, boId, meId, namSinh, doi) {
      return safe(function () {
        var fam = TT.core && TT.core['character/family'], rngMod = TT.core && TT.core['kernel/rng'];
        if (!fam || typeof fam.createChild !== 'function') return '';
        var bo = boId === 'player' ? r.nhanVat : (r.npc && r.npc[boId]), me = meId === 'player' ? r.nhanVat : (r.npc && r.npc[meId]);
        dongBoLinhCanNpc(bo); dongBoLinhCanNpc(me);
        var rng = rngMod ? rngMod.Rng.fromSeed(String(r.seed || '') + '|kid|' + boId + '|' + meId + '|' + namSinh + '|' + Math.random()) : { pick: function (a) { return a[Math.floor(Math.random() * a.length)]; }, next: Math.random, chance: function (p) { return Math.random() < p; } };
        var cid = fam.createChild(ctx, { father: boId, mother: meId, year: namSinh, generation: doi || 1, rng: rng }) || '';
        var con = cid && r.npc && r.npc[cid];
        if (con && (!con.spiritRoot || con.spiritRoot.pham === 'vo')) {
          var bac = new Array('tap', 'ngu_hanh', 'tam', 'song', 'bien_di', 'thien', 'hon_don');
          var r1 = bo && bo.spiritRoot && bo.spiritRoot.pham !== 'vo' ? bo.spiritRoot : null;
          var r2 = me && me.spiritRoot && me.spiritRoot.pham !== 'vo' ? me.spiritRoot : null;
          var goc = (r1 && r2) ? (bac.indexOf(r1.pham) >= bac.indexOf(r2.pham) ? r1 : r2) : (r1 || r2);
          if (goc && Math.random() < 0.88) {
            var idx = Math.max(0, bac.indexOf(goc.pham)), rl = Math.random() * 100;
            var nIdx = rl < 8 ? Math.max(0, idx - 1) : (rl < 63 ? idx : (rl < 88 ? Math.min(bac.length - 1, idx + 1) : Math.min(bac.length - 1, idx + 2)));
            var heGoc = (Array.isArray(goc.he) && goc.he.length) ? goc.he : new Array('kim');
            con.spiritRoot = { pham: bac[nIdx], he: new Array(heGoc[Math.floor(Math.random() * heGoc.length)]) };
            con.linhCan = { pham: con.spiritRoot.pham, he: con.spiritRoot.he.slice() };
            con.phamChat = nIdx >= 5 ? 'thien_tai' : (nIdx >= 3 ? 'tot' : 'kha');
          }
        }
        if (con) dongBoLinhCanNpc(con);
        return cid;
      }, '');
    }
        mod.addAction('gt_phan_toc', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(run), namNow = Math.floor(Number((run && run.nam) || 1000)), clanMain = getMyClan(run);
      if (!nv || !Array.isArray(d.phanTocList)) d.phanTocList = new Array();
      if (p.act === 'doi_ten' && p.ptId && p.tenMoi) {
        var ptR = d.phanTocList.find(function (x) { return x.id === p.ptId; }), tenM = String(p.tenMoi).trim().slice(0, 32);
        if (!ptR || !tenM) return 'khong_tick';
        ptR.ten = tenM; dongBoPhanTocBanDo(run, d); toast('✨ Đã đổi tên Phân Tộc & Phủ/Cửa hàng thành: ' + tenM); return 'khong_tick';
      } else if (p.act === 'bo_nhiem_tt' && p.ptId && p.npcKey && run.npc[p.npcKey]) {
        var ptB2 = d.phanTocList.find(function (x) { return x.id === p.ptId; }), nB2 = run.npc[p.npcKey];
        if (!ptB2 || !clanMain) return 'khong_tick';
        ptB2.tocTruongId = p.npcKey; dongBoPhanTocBanDo(run, d);
        toast('👑 Đã cử ' + nB2.ten + ' làm Tộc trưởng & Chưởng quỹ [' + ptB2.ten + ']!'); return 'khong_tick';
      }
      if (p.act === 'lap' && p.npcKey && run.npc[p.npcKey]) {
        if (!clanMain) { toast('🔒 Đạo hữu phải lập Gia Tộc chính tại thành thị trước mới có thể lập Phân Tộc!'); return 'khong_tick'; }
        var err = kiemTraDieuKienPhanToc(run, p.npcKey); if (err) { toast('🔒 ' + err); return 'khong_tick'; }
        var n = run.npc[p.npcKey], tenPt = (p.tenMoi && String(p.tenMoi).trim()) || (n.ten + ' Phân Tộc');
        var dsThanhTrong = timThanhThiTrongPhanToc(run, d), chonSlot = p.slot && dsThanhTrong.some(function (s) { return s.id === p.slot; }) ? p.slot : (dsThanhTrong[0] && dsThanhTrong[0].id);
        if (!chonSlot) { toast('🔒 Không còn thành thị trống trên bản đồ!'); return 'khong_tick'; }
        var brM = TT && TT.core && TT.core['admin/branch'];
        if (!Array.isArray(clanMain.adm.branches)) clanMain.adm.branches = new Array();
        var brNew = { key: '', slot: chonSlot, keeper: p.npcKey };
        clanMain.adm.branches.push(brNew);
        if (brM && brM.materialize) safe(function () { brM.materialize(ctx, clanMain.id, brNew); });
        var ptId = brNew.key;
        if (!ptId) { clanMain.adm.branches.pop(); toast('🔒 Không thể dựng chi nhánh tại thành này!'); return 'khong_tick'; }
        var chain = layChuoiHuyetThong(run, p.npcKey), chaMeId = chain[1] && run.npc[chain[1]] && run.npc[chain[1]].song !== false ? chain[1] : '';
        chain.forEach(function (id) { if (run.npc[id]) run.npc[id]._daPhanNhanh = true; });
        if (n._banDoiId && run.npc[n._banDoiId]) { run.npc[n._banDoiId]._phanTocId = ptId; run.npc[n._banDoiId].home = chonSlot; }
        d.phanTocList.push({ id: ptId, ten: tenPt, slot: chonSlot, tocTruongId: p.npcKey, cap: 1, uyDanh: 20, sanNghiep: 1, quy: 1500, nhanDinh: 6, namLap: namNow, chaMeChoChon: chaMeId });
        dongBoPhanTocBanDo(run, d);
        if (TT && TT.game && TT.game.store && TT.game.store.setState) safe(function () { TT.game.store.setState(function (st) { return Object.assign({}, st, { run: run }); }); });
        if (TT && TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(run); });
        var loiLap = '🏯 Năm ' + namNow + ', ' + n.ten + ' khai chi lập phủ & cửa hàng tại ' + tenDiaDanh(run, chonSlot) + ', dựng nên [' + tenPt + ']!';
        ghiGiaTocKySu(run, namNow, 'phan_toc', loiLap); toast(loiLap);
      }
      else if (p.act === 'huong_cha_me') {
        var pt = d.phanTocList.find(function (x) { return x.id === p.ptId; }), cm = pt && pt.chaMeChoChon && run.npc[pt.chaMeChoChon];
        if (!pt || !cm) return 'khong_tick';
        if (p.chon === 'di_theo') { cm._phanTocId = pt.id; pt.nhanDinh += 1; ghiGiaTocKySu(run, namNow, 'phan_toc', '🚶 Trưởng bối ' + cm.ten + ' theo con dời tới ' + tenDiaDanh(run, pt.slot) + ', tọa trấn [' + pt.ten + '].'); toast('🚶 ' + cm.ten + ' đã theo về [' + pt.ten + ']!'); }
        else { delete cm._phanTocId; ghiGiaTocKySu(run, namNow, 'phan_toc', '🏛 Trưởng bối ' + cm.ten + ' lưu lại Bản Gia giữ gìn hương hỏa tổ đường.'); toast('🏛 ' + cm.ten + ' chọn ở lại Bản Gia!'); }
        pt.chaMeChoChon = '';
      } else if (p.act === 'ban_thuong') {
        var ptB = d.phanTocList.find(function (x) { return x.id === p.ptId; }); if (!ptB || (nv.linhThach || 0) < 1000) { toast('Cần 1.000 LT để ban thưởng chi thứ!'); return 'khong_tick'; }
        nv.linhThach -= 1000; ptB.quy += 1500; ptB.uyDanh = Math.min(100, (ptB.uyDanh || 15) + 12); ptB.sanNghiep = Math.min(10, (ptB.sanNghiep || 1) + 1);
        ghiGiaTocKySu(run, namNow, 'ban_thuong', '🎁 Gia chủ Bản Gia ban thưởng 1.000 LT giúp [' + ptB.ten + '] mở mang sản nghiệp & nâng cao uy danh.'); toast('🎁 Đã ban thưởng 1.000 LT cho [' + ptB.ten + ']!');
      } else if (p.act === 'dai_hoi_toc') { chayDaiHoiTongToc(run, d, Boolean(p.auto)); }
      return 'khong_tick';
    });
  }
    function chayDaiHoiTongToc(run, d, isAuto) {
    var namNow = Math.floor(Number((run && run.nam) || 1000)), npcs = (run && run.npc) || {};
    if (typeof d.lastDhToc === 'number' && namNow - d.lastDhToc < 10) {
      if (!isAuto) toast('⏳ Đại Hội Tông Tộc 10 năm mở 1 lần (còn ' + (10 - (namNow - d.lastDhToc)) + ' năm)!');
      return;
    }
    var byGen = {};
    Object.keys(npcs).forEach(function (nid) {
      var n = npcs[nid]; if (!n || n.song === false || n.daChet || tinhTuoiNpc(run, n) < 12) return;
      if (!n._phanTocId && ['con', 'con_cai', 'chau', 'hau_due'].indexOf(n.danhPhan) === -1) return;
      var g = Number(n.generation) || (n.danhPhan === 'chau' ? 2 : 1); (byGen[g] = byGen[g] || []).push(nid);
    });
    var gens = Object.keys(byGen).map(Number).sort(function (a, b) { return b - a; }), pickGen = gens.find(function (g) { return byGen[g].length >= 2; });
    if (!pickGen) { if (!isAuto) toast('⏳ Các đời con cháu đủ 12 tuổi hiện chưa đủ tối thiểu 2 người để mở Đại Hội Tông Tộc!'); return; }
    d.lastDhToc = namNow; var pool = byGen[pickGen], cl = function (n) { return ((Number(n.canhGioi) || 0) * 4 + (Number(n.tieuCanhGioi) || 0) + 1) * 180 + (Number(n.tuVi) || 0) * 0.05; };
    pool.sort(function (a, b) { return cl(npcs[b]) - cl(npcs[a]); });
    var topList = pool.slice(0, Math.min(3, pool.length)), bk = initBaoKho(d), khoIds = Object.keys(bk.items || {}).filter(function (k) { return (bk.items[k] || 0) > 0; });
        var hang = ['Khôi Thủ', 'Á Quân', 'Quý Quân'], quaLog = [];
    topList.forEach(function (nid, idx) {
      var n = npcs[nid]; n._mienCongHienUntil = namNow + 10; n.tuVi = (Number(n.tuVi) || 0) + (3 - idx) * 200;
      var vatTxt = 'đặc quyền đổi đồ Bảo Khố miễn phí cống hiến (10 năm)';
      if (khoIds.length) {
        var wid = khoIds.shift(), df = TT.content && TT.content.items && TT.content.items.get(wid);
        bk.items[wid]--; if (bk.items[wid] <= 0) delete bk.items[wid];
        if (!Array.isArray(n.stash)) n.stash = []; n.stash.push({ id: wid });
        if (!n.bag || typeof n.bag !== 'object') n.bag = {}; n.bag[wid] = (n.bag[wid] || 0) + 1;
        vatTxt = 'bảo vật [' + ((df && df.ten) || wid) + '] từ Bảo Khố & ' + vatTxt;
      }
      quaLog.push(hang[idx] + ' ' + n.ten + ' (nhận ' + vatTxt + ')');
    });
    var loiDh = '🏆 Trống lệnh Tổ Đường vang dội, Đại Hội Tông Tộc đời thứ ' + pickGen + ' khai đàn tỷ thí! Quần anh tranh phong phân định ' + topList.length + ' ngôi đầu: ' + quaLog.join('; ') + '.';
    ghiGiaTocKySu(run, namNow, 'dai_hoi', loiDh);
    if (!isAuto && pool.length >= 2) moQuanChienNpc(npcs[pool[0]], npcs[pool[1]], 'CHUNG KẾT ĐẠI HỘI TÔNG TỘC (ĐỜI ' + pickGen + ')', function () { toast(loiDh); });
    else toast(loiDh);
  }
    function quetVanTongDaiHoi(r) {
    var gt = TT && TT.core && TT.core['progress/grand_tournament'], d = getData(r);
    if (!gt || !r || !d) return new Array();
    var ctx = safe(function () { return TT.game.readCtx(); }, { run: r, content: TT.content });
    var pre = d.vanTongPreReg || (d.vanTongPreReg = {}), ce = r.contestEntries || (r.contestEntries = {}), npcs = r.npc || {};
    var hopLe = function (id, cg) { var n = npcs[id]; return Boolean(n && n.song !== false && !n.daChet && !n.chet && Number(n.canhGioi) === cg); };
    return new Array(2, 3, 4).map(function (cg) {
      var oTerm = gt.openTerm ? safe(function () { return gt.openTerm(ctx, cg); }, void 0) : void 0, isOpen = typeof oTerm === 'number';
      var nextIdx = (gt.grandTermIndex ? safe(function () { return gt.grandTermIndex(ctx, cg); }, -1) : -1) + 1;
      var startYear = isOpen ? oTerm : (gt.grandTermStart ? safe(function () { return gt.grandTermStart(ctx, cg, nextIdx); }, 0) : 0);
      var key = gt.entryKey ? gt.entryKey(cg, startYear) : (cg + '|' + startYear);
      Object.keys(pre).forEach(function (ok) { if (ok.indexOf(cg + '|') === 0 && ok !== key) delete pre[ok]; });
      var liveIds = Array.isArray(ce[key]) ? ce[key].filter(function (id) { return hopLe(id, cg); }).slice(0, 3) : new Array();
      if (Array.isArray(ce[key])) ce[key] = liveIds.slice();
      var preIds = Array.isArray(pre[key]) ? pre[key].filter(function (id) { return hopLe(id, cg) && liveIds.indexOf(id) === -1; }).slice(0, Math.max(0, 3 - liveIds.length)) : new Array();
      if (pre[key]) { if (preIds.length) pre[key] = preIds.slice(); else delete pre[key]; }
      var hostSlot = isOpen && gt.openHost ? safe(function () { return gt.openHost(ctx, cg); }, '') : ((gt.termHost ? safe(function () { return gt.termHost(ctx, cg, startYear); }, '') : '') || (gt.grandHost ? safe(function () { return gt.grandHost(ctx, cg, startYear); }, '') : ''));
      return { cg: cg, tenBang: (gt.realmName ? gt.realmName(cg) : ('CG ' + cg)), term: startYear, isOpen: isOpen, startYear: startYear, hostSlot: hostSlot, key: key, liveIds: liveIds, preIds: preIds };
    });
  }
    function trangBiTuyenThuDaiHoi(r, d, npc, b, namNay) {
    if (!npc || npc._equippedTerm === b.key) return;
    npc._equippedTerm = b.key;
    var bk = initBaoKho(d), itMap = TT.content && TT.content.items;
    if (!itMap || !bk.items) return;
    var heNpc = (npc.spiritRoot && npc.spiritRoot.he) || (npc.linhCan && npc.linhCan.he) || [], tenCap = [];
    ['phap_khi', 'dan_duoc'].forEach(function (loai) {
      var pick = Object.keys(bk.items).filter(function (iid) {
        var df = itMap.get(iid);
        if (!df || bk.items[iid] <= 0 || df.loai !== loai || (df.pham_cap || 1) > b.cg + 1) return false;
        if (loai === 'dan_duoc') return true;
        var h = Array.isArray(df.he) ? df.he : String(df.he || 'vo_sac').split('|');
        return h.indexOf('vo_sac') !== -1 || h.some(function (e) { return heNpc.indexOf(e) !== -1; });
      }).sort(function (x, y) { return ((itMap.get(y).pham_cap || 1) - (itMap.get(x).pham_cap || 1)); })[0];
      if (!pick) return;
      bk.items[pick]--; if (bk.items[pick] <= 0) { delete bk.items[pick]; delete bk.itemYears[pick]; }
      if (!npc.bag || typeof npc.bag !== 'object') npc.bag = {};
      npc.bag[pick] = (npc.bag[pick] || 0) + 1;
      if (Array.isArray(npc.stash)) npc.stash.push({ id: pick });
      tenCap.push('[' + (itMap.get(pick).ten || pick) + ']');
    });
    if (tenCap.length) {
      var msg = '⚔ [Hậu Cần Đại Hội] Xuất Bảo Khố cấp ' + tenCap.join(' & ') + ' cho ' + npc.ten + ' dự Bảng ' + b.tenBang + '!';
      d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: namNay, loai: 'van_tong', text: msg });
    }
  }
        var VT_HANG_THUONG = { 1: { ud: 25, pow: 20, def: 15, lt: 8000, tag: '🥇 Quán Quân' }, 2: { ud: 15, pow: 12, def: 8, lt: 4000, tag: '🥈 Á Quân' }, 3: { ud: 8, pow: 6, def: 4, lt: 2000, tag: '🥉 Quý Quân' } };
  function dongBoKetQuaVanTongGoc(r, d, namNay) {
    var gt = TT && TT.core && TT.core['progress/grand_tournament'], winners = (r && r.grandTournamentWinners) || {}, facMe = getMyFaction(r);
    if (!d.vtSynced) d.vtSynced = {};
    new Array(2, 3, 4).forEach(function (cg) {
      var list = Array.isArray(winners[cg]) ? winners[cg] : new Array(), tenB = (gt && gt.realmName) ? gt.realmName(cg) : ('CG ' + cg);
      list.forEach(function (w) {
        var wk = cg + '|' + w.year;
        if (!w || d.vtSynced[wk]) return;
        d.vtSynced[wk] = true;
        var npcW = w.npcId && r.npc && r.npc[w.npcId], tenTong = npcW && npcW.theLuc ? tenTheLucNpc(r, npcW.theLuc) : 'Tán Tu', noiToChuc = w.host ? (' tại [' + tenDiaDanh(r, w.host) + ']') : '';
        var isTa = Boolean(facMe && npcW && (npcW.theLuc === facMe.id || (facMe.ov && npcW.theLuc === facMe.ov.id)));
        if (isTa) syncTongMon(r, facMe, 8000, 25, 20, 15);
        var tin = '🏆 [Vạn Tông Đại Hội · ' + tenB + '] Kỳ năm ' + w.year + noiToChuc + ' đã hạ màn! 🥇 Quán Quân: ' + (w.name || 'Ẩn sĩ') + ' (' + tenTong + ')' + (isTa ? ' — Chấn động thiên hạ, Bản Tông vinh danh (+25 UD, +8.000 LT)!' : '!');
        ghiThienHaSu(d, namNay, 'van_tong', tin, w.host || '', (w.name || 'Quán Quân') + ' · ' + tenB);
        d.suKien = Array.isArray(d.suKien) ? d.suKien : new Array(); d.suKien.unshift({ nam: namNay, loai: 'van_tong', text: tin });
      });
    });
  }
  function dongBoGhiDanhVanTong(r, namNay) {
    var d = getData(r), ce = r.contestEntries || (r.contestEntries = {});
    if (!d) return;
    dongBoKetQuaVanTongGoc(r, d, namNay);
    quetVanTongDaiHoi(r).forEach(function (b) {
      if (!b.isOpen) return;
      if (!Array.isArray(ce[b.key])) ce[b.key] = new Array();
      (b.preIds || new Array()).forEach(function (nid) {
        var npc = r.npc && r.npc[nid];
        if (npc && npc.song !== false && !npc.daChet && Number(npc.canhGioi) === b.cg && ce[b.key].indexOf(nid) === -1) {
          ce[b.key].push(nid); if (r.flags) r.flags['grand.how.' + b.cg + '.' + nid] = 'cu';
          var loi = '🏆 [Vạn Tông Đại Hội] ' + (npc.ten || nid) + ' đã vào danh sách ứng chiến Bảng ' + b.tenBang + '!';
          d.suKien = Array.isArray(d.suKien) ? d.suKien : new Array(); d.suKien.unshift({ nam: namNay, loai: 'van_tong', text: loi }); toast(loi);
        }
      });
      if (d.vanTongPreReg) delete d.vanTongPreReg[b.key];
      ce[b.key].forEach(function (nid) { trangBiTuyenThuDaiHoi(r, d, r.npc && r.npc[nid], b, namNay); });
    });
  }
    function dauPupilChuanLoi(r, idA, idB, seed) {
    var pf = TT && TT.core && TT.core['combat/pupilFight'], ctx = safe(function () { return TT.game.readCtx(); }, { run: r, content: TT.content });
    var nA = r.npc[idA], nB = r.npc[idB];
    if (pf && pf.buildPupilFight && pf.runPupilFight && nA && nB) {
      var kq = safe(function () {
        var tr = pf.buildPupilFight(ctx, idA, { npcId: idB, muc: 'thuong' }, seed);
        pf.runPupilFight(TT.content, tr);
        var out = pf.fightOutcome ? pf.fightOutcome(tr) : { won: tr.ketThuc === 'thang' };
        var logs = (Array.isArray(tr.nhatKy) ? tr.nhatKy : []).map(function (x) { return typeof x === 'string' ? x : (x && (x.text || x.msg || '')); }).filter(Boolean);
        return { winId: out.won ? idA : idB, loseId: out.won ? idB : idA, logs: logs.slice(-18) };
      }, null);
      if (kq) return kq;
    }
    var cl = function (n) { return ((Number(n.canhGioi) || 0) * 4 + (Number(n.tieuCanhGioi) || 0) + 1) * 180 + (Number(n.tuVi) || 0) * 0.05; };
    var w = cl(nA) >= cl(nB) ? idA : idB;
    return { winId: w, loseId: w === idA ? idB : idA, logs: ['⚔ ' + nA.ten + ' giao phong cùng ' + nB.ten + ' hơn mười hiệp, cuối cùng ' + r.npc[w].ten + ' chiếm thượng phong giành chiến thắng!'] };
  }
  function xuLyNhanhDauVanTong(r, d, b, namNay) {
    if (!d.vanTongBrackets) d.vanTongBrackets = {};
    if (d.vanTongBrackets[b.key]) return;
    var facMe = getMyFaction(r), myId = facMe ? facMe.id : '', fl = r.factionLive || {};
        var tenTong = function (fid) { return tenTheLucNpc(r, fid); };
    var myIds = (b.liveIds || []).filter(function (id) { return r.npc[id] && r.npc[id].song !== false; });
    var npcPool = Object.keys(r.npc || {}).filter(function (id) { var n = r.npc[id]; return n && n.song !== false && !n.daChet && Number(n.canhGioi) === b.cg && myIds.indexOf(id) === -1 && n.theLuc && n.theLuc !== myId; }).slice(0, 8 - myIds.length);
    var seeds = myIds.concat(npcPool);
    if (seeds.length < 4) return;
    while (seeds.length < 8) seeds.push(seeds[seeds.length % Math.max(1, seeds.length)]);
    var br = { key: b.key, cg: b.cg, tenBang: b.tenBang, term: b.term, nam: namNay, round: 0, coTa: myIds.length > 0, myIds: myIds, pairs: [[seeds[0], seeds[7]], [seeds[3], seeds[4]], [seeds[1], seeds[6]], [seeds[2], seeds[5]]], next: [], top8: [], reports: [], settled: false };
    d.vanTongBrackets[b.key] = br;
    if (!br.coTa) {
      while (!br.settled) tienHanhVongVanTong(r, d, br, false);
      toast('🏆 [Vạn Tông Đại Hội · ' + b.tenBang + '] Đã hạ màn! Quán Quân: ' + ((r.npc[br.top8[0]] && r.npc[br.top8[0]].ten) || 'Ẩn sĩ') + ' (' + tenTong(r.npc[br.top8[0]] && r.npc[br.top8[0]].theLuc) + ')!');
    }
  }  function tienHanhVongVanTong(r, d, br, quanChien) {
    if (!br || br.settled || !br.pairs.length) return;
    var VONG = ['Tứ Kết', 'Bán Kết', 'Chung Kết'], vTen = VONG[br.round] || 'Vòng Đấu', fl = r.factionLive || {}, facMe = getMyFaction(r), myId = facMe ? facMe.id : '';
        var tenTong = function (fid) { return tenTheLucNpc(r, fid); };
    var p = br.pairs.shift(), kq = dauPupilChuanLoi(r, p[0], p[1], br.key + '|' + br.round + '|' + p[0]);
    var nW = r.npc[kq.winId], nL = r.npc[kq.loseId], fW = nW && nW.theLuc, fL = nL && nL.theLuc;
    var rp = { vong: vTen, title: '[' + vTen + '] ' + (nW ? nW.ten : p[0]) + ' (' + tenTong(fW) + ') thắng ' + (nL ? nL.ten : p[1]) + ' (' + tenTong(fL) + ')', logs: kq.logs, coTa: br.myIds.indexOf(p[0]) !== -1 || br.myIds.indexOf(p[1]) !== -1 };
    br.reports.unshift(rp); br.next.push(kq.winId);
    if (br.round === 1) br.top8[kq.loseId === br.top8[0] ? 3 : 2] = kq.loseId;
    else if (br.round === 0) br.top8[4 + br.next.length - 1] = kq.loseId;
    else if (br.round === 2) { br.top8[0] = kq.winId; br.top8[1] = kq.loseId; }
    if (!br.pairs.length) {
      if (br.next.length >= 2) {
        br.round++; for (var i = 0; i < br.next.length; i += 2) br.pairs.push([br.next[i], br.next[i + 1]]); br.next = [];
      } else {
                br.settled = true;
        br.top8.forEach(function (nid, idx) {
          var npc = r.npc[nid], fid = npc && npc.theLuc, th = VT_HANG_THUONG[idx + 1];
          if (!npc || !fid || !th) return;
          if (fid === myId && facMe) syncTongMon(r, facMe, th.lt, th.ud, th.pow, th.def);
          else if (fl[fid]) { fl[fid].p = (Number(fl[fid].p) || 35) + th.pow; if (r.admin && r.admin[fid]) r.admin[fid].power = fl[fid].p; }
        });
        var c0 = r.npc[br.top8[0]], c1 = r.npc[br.top8[1]], c2 = r.npc[br.top8[2]];
        var bangVang = '🏆 [Vạn Tông Đại Hội · ' + br.tenBang + '] Kết thúc! ' + new Array(c0, c1, c2).map(function (x, i) { return x && VT_HANG_THUONG[i + 1] ? (VT_HANG_THUONG[i + 1].tag + ': ' + x.ten + ' (' + tenTong(x.theLuc) + ')') : ''; }).filter(Boolean).join(' · ');
        ghiThienHaSu(d, br.nam, 'van_tong', bangVang);
      }
    }
    if (quanChien && rp.coTa && nW && nL) moQuanChienNpc(r.npc[p[0]], r.npc[p[1]], rp.title, function () { toast('⚔ ' + rp.title); });
  }
          function donTinThienHaLoi(d) {
    if (d && Array.isArray(d.thienHaSu)) d.thienHaSu = d.thienHaSu.filter(function (ev) { return ev && !/\[undefined\]|tong_mon:|gen:/.test(String(ev.text || '')); });
  }
        function tuDongNoiDoiDaDoi(r, namNay, d) {
    var npcs = r.npc || {}, ids = Object.keys(npcs), THO_CG = new Array(88, 145, 260, 520, 1000, 2000, 4000, 8000);
    if (d.guards) delete d.guards;
    var soSong = 0, ctxC = safe(function () { return TT.game.readCtx(); }, { run: r, content: TT.content });
    ids.forEach(function (id) {
      var n = npcs[id]; if (!n || n.song === false || n.daChet || n.chet) return;
      if (['con', 'con_cai', 'chau', 'hau_due'].indexOf(n.danhPhan) !== -1) soSong++;
      if (String(id).indexOf('npc_hau_due_') === 0 || ['con', 'con_cai', 'chau', 'hau_due'].indexOf(n.danhPhan) !== -1) {
        var tuoi = typeof n.namSinh === 'number' ? (namNay - n.namSinh) : Number(n.tuoi || 0), cg = Math.max(0, Number(n.canhGioi) || 0);
        var maxTho = Number(n.thoNguyen) || (THO_CG[Math.min(7, cg)] || 88);
        if (tuoi >= maxTho) {
          n.song = false; n.daChet = true; n.chet = true; n.namMat = namNay; if (['con', 'con_cai', 'chau', 'hau_due'].indexOf(n.danhPhan) !== -1) soSong--;
          ghiGiaTocKySu(r, namNay, 'toa_hoa', '🕯 Hậu duệ ' + n.ten + ' (' + tenCanhGioi(cg, n.tieuCanhGioi) + ') thọ nguyên đã tận ở tuổi ' + Math.floor(tuoi) + ', an nhiên tọa hóa.');
        }
      }
    });
                if (!d.tuDongSinh || soSong >= 100) return;
    var bondsH = TT && TT.core && TT.core['character/npc_bonds'];
    var timVoChong = function (nid, npcObj) {
      var b = Array.isArray(npcObj.bonds) && npcObj.bonds.find(function (x) { return x && x.kind === 'consort' && npcs[x.id] && npcs[x.id].song !== false; });
      if (b) return b.id;
      return (npcObj._banDoiId && npcs[npcObj._banDoiId] && npcs[npcObj._banDoiId].song !== false) ? npcObj._banDoiId : '';
    };
    ids.forEach(function (id) {
      var n = npcs[id]; if (soSong >= 100 || !n || n.song === false || n.daChet || new Array('con', 'con_cai', 'chau', 'hau_due').indexOf(n.danhPhan) === -1) return;
      var tuoi = typeof n.namSinh === 'number' ? (namNay - n.namSinh) : Number(n.tuoi || 0), maxThoN = THO_CG[Math.min(7, Math.max(0, Number(n.canhGioi) || 0))] || 88;
      var spCur = timVoChong(id, n);
      if (tuoi >= 18 && !spCur && Math.random() < 0.65) {
                var ungVien = ids.filter(function (oid) {
          var o = npcs[oid];
          if (oid === id || !o || o.song === false || o.daChet || o.gioiTinh === n.gioiTinh || timVoChong(oid, o)) return false;
          if (new Array('dao_lu', 'concubine', 'con', 'con_cai', 'chau', 'hau_due', 'cha_me', 'truong_boi', 'ke_thu').indexOf(o.danhPhan) !== -1) return false;
          return Math.abs((Number(o.canhGioi) || 0) - (Number(n.canhGioi) || 0)) <= 2;
        });
        ungVien.sort(function (a, b) {
          var oA = npcs[a], oB = npcs[b];
          var lcA = ((oA.spiritRoot && oA.spiritRoot.pham) || (oA.linhCan && oA.linhCan.pham) || 'vo') !== 'vo' ? 1 : 0;
          var lcB = ((oB.spiritRoot && oB.spiritRoot.pham) || (oB.linhCan && oB.linhCan.pham) || 'vo') !== 'vo' ? 1 : 0;
          return (lcB - lcA) || ((Number(oB.canhGioi) || 0) - (Number(oA.canhGioi) || 0));
        });
        var spId = ungVien[0] || '';
        if (spId) {
          dongBoLinhCanNpc(npcs[spId]);
          var wedOk = (bondsH && typeof bondsH.wed === 'function') ? safe(function () { return bondsH.wed(ctxC, id, n, spId, npcs[spId]); }, false) : false;
          if (!wedOk) {
            if (!Array.isArray(n.bonds)) n.bonds = new Array();
            if (!Array.isArray(npcs[spId].bonds)) npcs[spId].bonds = new Array();
            if (!n.bonds.some(function (x) { return x && x.id === spId; })) n.bonds.push({ id: spId, kind: 'consort', year: namNay });
            if (!npcs[spId].bonds.some(function (x) { return x && x.id === id; })) npcs[spId].bonds.push({ id: id, kind: 'consort', year: namNay });
            toast('💍 Tin thông gia: Hậu duệ ' + n.ten + ' đã kết làm đạo lữ cùng ' + npcs[spId].ten + '!');
          }
          n._banDoiId = spId; npcs[spId]._banDoiId = id; spCur = spId;
        }
      }
      if (spCur && tuoi >= 20 && tuoi <= maxThoN * 0.75 && Math.random() < 0.35) {
        var laNuN = laNu(n.gioiTinh), boId = laNuN ? spCur : id, meId = laNuN ? id : spCur, doiMoi = (Number(n.generation) || 1) + 1;
        var cid = _tdExt.taoConChuanLoi(ctxC, r, boId, meId, namNay, doiMoi);
        if (cid && npcs[cid]) { npcs[cid].danhPhan = 'chau'; npcs[cid].generation = doiMoi; soSong++; toast('👶 Gia tộc đón thêm huyết mạch đời ' + doiMoi + ': ' + npcs[cid].ten + '!'); }
      }
    });
  }
                  function layDanhSachSlotHopLe() {
    var w = safe(function () { return TT.game.readCtx().world; }, null), r = safe(function () { return TT.state().run; }, null);
    var sMap = w && w.slotById && typeof w.slotById.has === 'function' ? w.slotById : null;
    var arr = sMap ? Array.from(sMap.keys()) : ((w && Array.isArray(w.slots)) ? w.slots : ((TT.map && Array.isArray(TT.map.slots)) ? TT.map.slots : new Array()));
    var out = arr.map(function (x) { return typeof x === 'string' ? x : (x && x.id); }).filter(function (id) { return typeof id === 'string' && id.indexOf('slot.') === 0 && (!sMap || sMap.has(id)); });
    if (!out.length && r && r.noiChon) out = Object.keys(r.noiChon).filter(function (id) { return id.indexOf('slot.') === 0 && (!sMap || sMap.has(id)); });
    var okSl = function (id) { return typeof id === 'string' && id.indexOf('slot.') === 0 && (!sMap || sMap.has(id)); };
    if (r && out.length) {
      if (!okSl(r.viTri)) r.viTri = out[0];
      Object.keys(r.npc || new Object()).forEach(function (k) {
        var n = r.npc[k]; if (!n || n.song === false) return;
        if (!okSl(n.oHienTai)) n.oHienTai = okSl(n.noiGap) ? n.noiGap : (okSl(n.noiO) ? n.noiO : r.viTri);
        if (!okSl(n.noiGap)) n.noiGap = n.oHienTai;
        new Array('noiO', 'que').forEach(function (f) { if (n[f] !== void 0 && !okSl(n[f])) n[f] = n.oHienTai; });
      });
    }
    return out;
  }
  function xuLyLinhHonAnKy(r, namNay, d, fac) {
    var anList = Array.isArray(d.anKy) ? d.anKy : [], npcs = r.npc || {};
    d.anKy = anList.filter(function (id) { return npcs[id] && npcs[id].song !== false && !npcs[id].daChet; });
    if (!d.anKy.length) return;
    var uy = fac ? Number(fac.adm.uyDanh != null ? fac.adm.uyDanh : (fac.adm.prestige || 0)) : 10, sKs = layDanhSachSlotHopLe();
    d.anKy.forEach(function (nid) {
      var n = npcs[nid], cg = Number(n.canhGioi) || 0;
      if (sKs.length && Math.random() < 0.65) {
        var des = sKs[Math.floor(Math.random() * sKs.length)], vung = tenDiaDanh(r, des);
        n.oHienTai = des; n.noiGap = des; n.tuVi = (Number(n.tuVi) || 0) + 90 * (cg + 1);
        var rl = Math.random(), msg = '';
        if (rl < 0.25 && Math.random() * 100 < (35 + uy * 0.6)) msg = '🔮 [Ấn Ký] ' + n.ten + ' du lịch tới ' + vung + ' gặp tranh chấp, tu sĩ trung lập nể uy danh liền chắp tay giảng hòa.';
        else if (rl >= 0.25 && rl < 0.45 && uy >= 40 && Math.random() * 100 < (uy - 25)) msg = '🔮 [Ấn Ký] ' + n.ten + ' gặp kẻ cướp đoạt tại ' + vung + ', thần niệm Ấn Ký bộc phát uy áp dọa lui cường địch!';
        else if (rl >= 0.45 && rl < 0.55 && Math.random() * 100 < (2 + uy * 0.08)) msg = '🔮 [Ấn Ký] Kẻ thù địch định tập kích ' + n.ten + ' tại ' + vung + ', nhưng kinh sợ uy danh Chưởng môn nên từ bỏ ý định!';
                else if (rl >= 0.55 && rl < 0.88) {
          var bkAk = initBaoKho(d), itM = TT.content && TT.content.items;
          var phuNpc = (n.bag && itM) ? Object.keys(n.bag).find(function (k) { var df = itM.get(k); return n.bag[k] > 0 && df && df.loai === 'phu_luc'; }) : '';
          var phuKho = (!phuNpc && bkAk.items && itM) ? Object.keys(bkAk.items).find(function (k) { var df = itM.get(k); return bkAk.items[k] > 0 && df && df.loai === 'phu_luc'; }) : '';
          var phuId = phuNpc || phuKho;
          if (phuId) {
            if (phuNpc) { n.bag[phuNpc]--; if (n.bag[phuNpc] <= 0) delete n.bag[phuNpc]; }
            else { bkAk.items[phuKho]--; if (bkAk.items[phuKho] <= 0) { delete bkAk.items[phuKho]; delete bkAk.itemYears[phuKho]; } }
            var tenPhu = (itM && itM.get(phuId) && itM.get(phuId).ten) || 'Phù Lục Hộ Thân';
            msg = '🧿 [Phù Hộ Thân] ' + n.ten + ' gặp sát khí tại ' + vung + ', [' + tenPhu + '] tự động bốc cháy hóa kim quang đánh lui cường địch an toàn!';
          } else if (!d.anKyGapNan) {
            d.anKyGapNan = { npcId: nid, npcTen: n.ten, cg: cg, slot: des, vungTen: vung, nam: namNay };
            setTimeout(function () { moNgocGianAnKy(r, d.anKyGapNan); }, 200);
          }
        }
        if (msg) { d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: namNay, loai: 'an_ky', text: msg }); toast(msg); }
      }
    });
  }

      function renderGiaTocTab(body, run, redraw) {
    var d = getData(run), clan = getMyClan(run), boDau = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
    if (['gp', 'nm', 'hc', 'pt'].indexOf(CFG.gtSub) === -1) CFG.gtSub = 'gp';
    var subBar = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
    [['gp', 'Phủ & Gia Phả'], ['nm', 'Nhân Mạch'], ['hc', 'Hậu Cung · Tự'], ['pt', 'Phân Tộc · Sử']].forEach(function (s) {
      var sb = btn(s[1], function () { CFG.gtSub = s[0]; saveCfg(); redraw(); }, CFG.gtSub === s[0]); sb.style.padding = '5px 2px'; sb.style.fontSize = '10.5px'; subBar.append(sb);
    });
    body.append(subBar);
    if (CFG.gtSub === 'gp') {
            if (clan) {
        renderTheLucCard(body, run, clan, 'clan', redraw);
                        body.append(btn('🏛 Mở Bảng Nghị Sự · Kho · Nhân Sự Gia Tộc', function () {
          if (WIN) { WIN.remove(); WIN = null; }
          safe(function () { TT.hud.setState({ adminOpen: 'clan', adminTab: 'council' }); });
        }, true));
        var mvM = TT.core && TT.core['admin/move_manor'], ctxM = safe(function () { return TT.game.readCtx(); }, null);
        if (mvM && ctxM && !safe(function () { return mvM.moveBlock(ctxM, run.viTri); }, 'x')) {
          body.append(btn('🚚 Dời Phủ Đệ Về Thành Này (' + tenDiaDanh(run, run.viTri) + ')', function () { TT.game.modAction(MOD_ID, 'gt_phu_de', { act: 'doi_phu', nguon: 'pocket' }); redraw(); }, false));
        }
      } else {
        var mnM = TT.core && TT.core['admin/manor'], ctxC = safe(function () { return TT.game.readCtx(); }, null);
        var blkM = (mnM && ctxC) ? safe(function () { return mnM.manorBlock(ctxC, run.viTri); }, 'Chưa ở thành thị') : 'Chưa ở thành thị';
        var costM = (mnM && ctxC) ? safe(function () { return mnM.manorCost(ctxC, run.viTri); }, 0) : 0;
        body.append(btn(!blkM ? ('🏯 Mua Phủ Lập Gia Tộc Tại Đây (' + num(costM) + ' LT)') : ('🔒 Lập Gia Tại Thành Thị (' + blkM + ')'), function () { TT.game.modAction(MOD_ID, 'gt_phu_de', { act: 'mua_phu' }); redraw(); }, !blkM, Boolean(blkM)));
      }
            if (clan) {
        var hr = TT.core && TT.core['admin/heir'], hl = TT.core && TT.core['character/heirloom'];
        var dsConH = layDanhSachNPC(run, 'con_chau');
        if (hr && dsConH.length) {
          var selTr = el('select', 'width:100%;padding:5px;border:1px solid #8c6239;background:#fffaf0;font-size:11px;');
          selTr.append(el('option', '', '-- Trữ Quân: ' + (clan.adm.heir && run.npc[clan.adm.heir] ? run.npc[clan.adm.heir].ten : 'Chưa lập') + ' --'));
          dsConH.forEach(function (c) { var o = el('option', '', '👑 ' + c.npc.ten + ' (CG' + (c.npc.canhGioi || 0) + ')'); o.value = c.key; selTr.append(o); });
          var rTr = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
          rTr.append(selTr, btn('👑 Lập Trữ Quân', function () { TT.game.modAction(MOD_ID, 'gt_phu_de', { act: 'lap_tru', npcKey: selTr.value }); redraw(); }, true));
          body.append(rTr);
        }
        var tbs = (hl && hl.heirloomsOf) ? safe(function () { return hl.heirloomsOf(TT.game.readCtx(), clan.id); }, []) : [];
        if (tbs && tbs.length) body.append(btn('🗡 Thỉnh Tộc Bảo Gia Truyền (' + tbs.length + ' món)', function () { TT.game.modAction(MOD_ID, 'gt_phu_de', { act: 'nhan_toc_bao' }); redraw(); }, true));
      }
      CFG.gtSub = 'gp'; CFG.gpSub = 'cay'; boSungGiaoDienGiaToc(body, run, redraw, d, boDau);
      CFG.gpSub = 'hd'; boSungGiaoDienGiaToc(body, run, redraw, d, boDau); return;
    }
       if (CFG.gtSub === 'hc') {
      var rH = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rH.append(btn('☯ Tiên Duyên Tự Do: ' + (CFG.tienDuyenTuDo ? 'BẬT' : 'TẮT'), function () { CFG.tienDuyenTuDo = !CFG.tienDuyenTuDo; saveCfg(); redraw(); }, CFG.tienDuyenTuDo),
        btn('🎉 Yến Tiệc (+15♥ · 500 LT)', function () { TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'buff_hc' }); redraw(); }, false));
      var uv = layDanhSachNPC(run, 'ung_vien'), selUv = el('select', 'width:100%;padding:5px;border:1px solid #8c6239;border-radius:5px;background:#fffaf0;font-size:11px;');
      selUv.append(el('option', '', '-- Chọn ứng viên kết duyên (' + uv.length + ') --'));
      uv.slice(0, 80).forEach(function (u) { var o = el('option', '', (u.npc.gioiTinh === 'nu' ? '♀ ' : '♂ ') + u.npc.ten + ' · ' + tenCanhGioi(u.npc.canhGioi, u.npc.tieuCanhGioi) + ' (' + Math.round(u.npc.haoCam || 0) + '♥)'); o.value = u.key; selUv.append(o); });
      var rNap = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rNap.append(btn('👑 Lập Chính Thất', function () { if (!selUv.value) return toast('Chọn ứng viên trước!'); TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'lap_dl', npcKey: selUv.value, vai: 'chinh_that' }); redraw(); }, true),
        btn('🌸 Nạp Làm Thiếp', function () { if (!selUv.value) return toast('Chọn ứng viên trước!'); TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'lap_dl', npcKey: selUv.value, vai: 'the_thiep' }); redraw(); }, false));
      body.append(rH, selUv, rNap);
      CFG.gtSub = 'ct'; boSungGiaoDienGiaToc(body, run, redraw, d, boDau);
      layDanhSachNPC(run, 'dao_lu').forEach(function (it) {
        var isHp = d.guardianPartner === it.key, r = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:5px 7px;background:#efe6d2;border-radius:5px;font-size:11px;');
        var bG = el('div', 'display:flex;gap:3px;');
        bG.append(btn('💬 Tâm sự', function () { TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'tam_su', npcKey: it.key }); redraw(); }, false),
          btn(isHp ? '🛡 Hộ đạo' : '🛡 Hộ', function () { TT.game.modAction(MOD_ID, 'gt_hau_cung', { act: 'ho_phap', npcKey: isHp ? null : it.key }); redraw(); }, isHp));
        r.append(el('span', 'font-weight:700;', (it.npc.danhPhan === 'dao_lu' ? '👑 ' : '🌸 ') + it.npc.ten + ' (' + Math.round(it.npc.haoCam || 0) + '♥)'), bG);
        body.append(r);
      });
      CFG.gtSub = 'hc'; return;
    }
    if (CFG.gtSub === 'pt') {
      CFG.gtSub = 'gp'; CFG.gpSub = 'pt'; boSungGiaoDienGiaToc(body, run, redraw, d, boDau);
      CFG.gtSub = 'ks'; boSungGiaoDienGiaToc(body, run, redraw, d, boDau);
      CFG.gtSub = 'pt'; return;
    }
        var anList = Array.isArray(d.anKy) ? d.anKy.filter(function (id) { return run.npc && run.npc[id] && run.npc[id].song !== false && !run.npc[id].daChet; }) : new Array();
    var nv = run.nhanVat || {}, nm = phanLoaiNhanMach(run), fold = CFG.nmFold || (CFG.nmFold = {});
        var taBox = el('div', 'padding:7px 9px;background:linear-gradient(90deg,#fef3c7,#fde68a);border:1.5px solid #b45309;border-radius:7px;display:flex;align-items:center;gap:8px;font-size:11px;');
    taBox.append(el('span', 'padding:3px 7px;background:#7a1f1a;color:#fef3c7;border-radius:4px;font-weight:700;', 'Ta'),
      el('div', 'flex:1;', '👑 ' + (nv.ten || 'Đạo Hữu') + ' · ' + tenCanhGioi(nv.canhGioi, nv.tieuCanhGioi) + ' · 📍 ' + tenDiaDanh(run, run.viTri)));
    var rToolNm = el('div', 'display:grid;grid-template-columns:1fr auto auto;gap:4px;');
    var inpNm = el('input', 'width:100%;padding:5px 7px;border:1px solid #8c6239;border-radius:5px;background:#fffaf0;font-size:11.5px;box-sizing:border-box;');
    inpNm.placeholder = '🔍 Tìm tên trong nhân mạch...';
    inpNm.value = CFG.nmQuery || '';
    inpNm.oninput = function () { CFG.nmQuery = inpNm.value; redraw(); };
    rToolNm.append(inpNm,
      btn('▼ Mở Hết', function () { CFG.nmFold = {}; saveCfg(); redraw(); }, false),
      btn('▶ Thu Gọn', function () { CFG.nmFold = { huyet_thu: true, dao_lu: true, con_chau: true, gia_dinh: true, do_de: true, bang_huu: true, nguoi_quen: true }; saveCfg(); redraw(); }, false));
    body.append(taBox, rToolNm);
    var kwNm = boDau(CFG.nmQuery || '').trim();
    var thuList = quetThuNhanGietNguoiThan(run).filter(function (ht) {
      return !kwNm || boDau((ht.victim && ht.victim.ten) + ' ' + (ht.killer && ht.killer.ten)).indexOf(kwNm) !== -1;
    });
    if (thuList.length) {
      var boxThu = el('div', 'border:1.5px solid #dc2626;border-radius:7px;background:#fef2f2;');
      var hdrThu = el('div', 'padding:5px 8px;background:#fee2e2;color:#991b1b;font-weight:700;font-size:11.5px;display:flex;justify-content:space-between;cursor:pointer;border-radius:6px 6px 0 0;', (fold.huyet_thu && !kwNm ? '▶ ' : '▼ ') + '🩸 Huyết Thù · Kẻ Sát Hại Người Thân (' + thuList.length + ')');
      hdrThu.onclick = function () { fold.huyet_thu = !fold.huyet_thu; saveCfg(); redraw(); }; boxThu.append(hdrThu);
      if (!fold.huyet_thu || kwNm) {
        var listThu = el('div', 'padding:6px;display:grid;gap:5px;');
        thuList.forEach(function (ht) {
          var v = ht.victim, k = ht.killer, kSong = Boolean(k && k.song !== false && !k.daChet && !k.chet);
          var kSlot = kSong ? (k.oHienTai || k.noiGap || k.que || run.viTri) : '';
          var cT = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;background:#fffaf0;border:1px solid #fecaca;border-left:4px solid #dc2626;border-radius:5px;font-size:11px;');
          var infT = el('div', 'flex:1;min-width:0;display:grid;gap:2px;');
          infT.append(el('div', 'font-weight:700;color:#991b1b;', '🕯 ' + v.ten + ' (' + ht.quanHe + (ht.namMat ? (' · Mất năm ' + ht.namMat) : '') + ')'),
            el('div', 'font-size:10px;color:#2b241d;', k ? ('🗡 Hung thủ: ' + k.ten + ' · ' + tenCanhGioi(k.canhGioi, k.tieuCanhGioi) + (k.theLuc ? (' [' + tenTheLucNpc(run, k.theLuc) + ']') : '')) : '🗡 Hung thủ: Kẻ bí ẩn chưa rõ danh tính'),
            el('div', 'font-size:10px;color:' + (kSong ? '#b91c1c' : '#6b7280') + ';font-weight:700;', kSong ? ('📍 Đang lẩn trốn tại: ' + tenDiaDanh(run, kSlot)) : (k ? '✔ Hung thủ đã tử nạn / đền tội' : '')));
          var bT = el('div', 'display:flex;flex-direction:column;gap:3px;flex-shrink:0;');
                    if (kSong && kSlot) {
            bT.append(btn('📍 Định Vị', function () { if (WIN) { WIN.remove(); WIN = null; } safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: kSlot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: kSlot, label: '🩸 Hung thủ: ' + k.ten } }; }); }); }, true));
            if (k.danhPhan !== 'ke_thu') bT.append(btn('⚔ Khắc Thù', function () { k.danhPhan = 'ke_thu'; k.haoCam = -100; k.namDanhPhan = run.nam; toast('🩸 Đã khắc [' + k.ten + '] vào sổ Huyết Thù!'); redraw(); }, false));
            if (!k._biTruySat) bT.append(btn('🔥 Truy Sát', function () {
              k._biTruySat = true; k.danhPhan = 'ke_thu'; k.haoCam = -100;
              var toM = TT && TT.core && TT.core['combat/thu_oan'];
              if (toM && typeof toM.ghiThu === 'function' && ht.killerId) safe(function () { toM.ghiThu(TT.game.readCtx(), ht.killerId, 3); });
              var msgTs = '🔥 [Lệnh Truy Sát] Bản Tông & Gia Tộc treo thưởng truy nã hung thủ [' + k.ten + '] toàn thiên hạ!';
              ghiThienHaSu(d, Math.floor(run.nam || 1000), 'chien_tranh', msgTs, kSlot, k.ten); toast(msgTs); redraw();
            }, false));
          } else {
            bT.append(btn('🗑️ Xóa sổ', function () {
              if (!Array.isArray(d.boQuaHuyetThu)) d.boQuaHuyetThu = new Array();
              if (ht.victimId && d.boQuaHuyetThu.indexOf(ht.victimId) === -1) d.boQuaHuyetThu.push(ht.victimId);
              if (Array.isArray(d.huyetThuList)) d.huyetThuList = d.huyetThuList.filter(function (x) { return x && x.victimId !== ht.victimId; });
              toast('🗑️ Đã xóa hồ sơ huyết thù của ' + v.ten + '.'); redraw();
            }, false));
          }
          cT.append(infT, bT); listThu.append(cT);
        });
        boxThu.append(listThu);
      }
      body.append(boxThu);
    }
        var NHOM_CFG = new Array(new Array('dao_lu', '💞 Đạo lữ', '#be185d'), new Array('con_chau', '👶 Con cháu & Hậu duệ', '#d97706'), new Array('gia_dinh', '🏯 Gia đình & Trưởng bối', '#b45309'), new Array('do_de', '🎓 Sư đồ & Đồng môn', '#15803d'), new Array('bang_huu', '🤝 Bằng hữu', '#047857'), new Array('nguoi_quen', '👋 Người quen đã gặp', '#6b5a45'));
    var tongNm = 0;
    NHOM_CFG.forEach(function (g) {
      var arr = (nm[g[0]] || new Array()).filter(function (it) {
        return !kwNm || boDau(it.npc && it.npc.ten).indexOf(kwNm) !== -1;
      });
      if (!arr.length) return; tongNm += arr.length;
      var boxG = el('div', 'border:1.5px solid ' + g[2] + ';border-radius:7px;background:#fffaf0;');
      var hdrG = el('div', 'padding:5px 8px;background:#efe6d2;color:' + g[2] + ';font-weight:700;font-size:11.5px;display:flex;justify-content:space-between;cursor:pointer;border-radius:6px 6px 0 0;', (fold[g[0]] && !kwNm ? '▶ ' : '▼ ') + g[1] + ' (' + arr.length + ')');
      hdrG.onclick = function () { fold[g[0]] = !fold[g[0]]; saveCfg(); redraw(); }; boxG.append(hdrG);
      if (!fold[g[0]] || kwNm) {
        var listG = el('div', 'padding:6px;display:grid;gap:5px;');
        arr.forEach(function (it) {
          var n = it.npc, slot = n.oHienTai || n.noiGap || n.que || run.viTri, coAn = anList.indexOf(it.key) !== -1;
          var card = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;background:#f7f1e3;border-left:4px solid ' + (coAn ? '#7e22ce' : g[2]) + ';border-radius:5px;font-size:11px;');
          var inf = el('div', 'flex:1;min-width:0;display:grid;gap:2px;');
          inf.append(el('div', 'font-weight:700;color:#2b241d;', (coAn ? '🔮 ' : '') + n.ten + ' · ' + tenCanhGioi(n.canhGioi, n.tieuCanhGioi)),
            el('div', 'font-size:10px;color:#5c4b37;', '♥ ' + Math.round(n.haoCam || 0) + (n.tinhY ? ' · 💗 Có tình ý' : '') + ' · 📍 ' + tenDiaDanh(run, slot)));
          var bG = el('div', 'display:flex;gap:3px;');
          bG.append(btn(coAn ? '🔮 Ấn' : '🔮 Khắc', function () { TT.game.modAction(MOD_ID, 'gt_an_ky', { npcKey: it.key }); redraw(); }, coAn),
            btn('⚡ Tới', function () { if (WIN) { WIN.remove(); WIN = null; } safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: slot, label: n.ten } }; }); }); }, false));
          card.append(inf, bG); listG.append(card);
        });
        boxG.append(listG);
      }
      body.append(boxG);
    });
    if (!tongNm) body.append(el('div', 'padding:10px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11px;', 'Chưa có nhân mạch quen biết nào ngoài giang hồ.'));
  }
        function renderThienHaTab(body, run, d, redraw) {
    donTinThienHaLoi(d);
    var thSub = CFG.thSub || '5nuoc', subTh = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:3px;');
    new Array(new Array('5nuoc', '👑 Triều Chính'), new Array('tin_tuc', '📰 Tin & Chiến Báo'), new Array('bxh', '🏆 Bảng Vàng')).forEach(function (s) {
      var b = btn(s[1], function () { CFG.thSub = s[0]; saveCfg(); redraw(); }, thSub === s[0]); b.style.padding = '5px 2px'; b.style.fontSize = '10px'; subTh.append(b);
    });
    body.append(subTh);
    if (thSub === 'bxh') { renderBangXepHang(body, run, d, redraw); return; }
        if (thSub === 'tin_tuc') {
      var seenTxt = new Set(), dsTin = new Array();
      (d.thienHaSu || new Array()).forEach(function (ev) {
        if (!ev || !ev.text) return;
        var k = String(ev.text).replace(/^[^\w\u00C0-\u1EF9\[]+\s*/, '');
        seenTxt.add(k); dsTin.push(ev);
      });
            (Array.isArray(run.log) ? run.log : new Array()).forEach(function (lg) {
        if (!lg || !lg.text) return;
        var clean = String(lg.text).replace(/[\u0000-\u001f]/g, '').trim();
        var isWar = /chiến|vây núi|tru ma|diệt|tấn công|đánh|xâm lăng|thất thủ|chiếm/i.test(clean);
        if (lg.group !== 'thien_ha' && !(lg.group === 'nha' && isWar)) return;
        if (!clean || seenTxt.has(clean)) return;
        seenTxt.add(clean);
        dsTin.push({ nam: Math.floor(Number(lg.nam) || 1000), loai: isWar ? 'chien_tranh' : 'the_cuc', text: (isWar ? '⚔ [Chiến Báo] ' : '📜 [Thiên Cơ] ') + clean, slot: lg.slot || '', label: clean.slice(0, 24) });
      });
      dsTin.sort(function (a, b) { return (Number(b.nam) || 0) - (Number(a.nam) || 0); });
      if (!dsTin.length) body.append(el('div', 'padding:10px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11px;', 'Thiên hạ thái bình, chưa có tin tức hay chiến báo mới.'));
      dsTin.slice(0, 35).forEach(function (ev) {
        var rowEv = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;background:#fffaf0;border:1px solid #e6d8bd;border-left:3.5px solid ' + (ev.loai === 'chien_tranh' ? '#dc2626' : (ev.loai === 'hoang_trieu' ? '#d97706' : '#15803d')) + ';border-radius:5px;font-size:10.5px;');
        rowEv.append(el('span', 'flex:1;line-height:1.4;color:#2b241d;', 'Năm ' + ev.nam + ': ' + ev.text));
        if (ev.slot && String(ev.slot).indexOf('slot.') === 0) {
          rowEv.append(btn('🌀 Tới', function () { if (WIN) { WIN.remove(); WIN = null; } safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: ev.slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: ev.slot, label: ev.label || tenDiaDanh(run, ev.slot) } }; }); }); }, false));
        }
        body.append(rowEv);
      });
      return;
    }
        var td = initTrieuDinh5Nuoc(run, d), daXungDe = QUOC_GIA_5.some(function (q) { return td[q] && td[q].laMainDe; });
    if (d.dauGiaThienPham) {
      var dg = d.dauGiaThienPham, boxDg = el('div', 'padding:8px;background:linear-gradient(90deg,#fef3c7,#fde68a);border:1.5px solid #d97706;border-left:4px solid #b45309;border-radius:7px;display:grid;gap:5px;font-size:11px;');
      boxDg.append(el('div', 'font-weight:700;color:#92400e;', '🔨 HỘI ĐẤU GIÁ THIÊN CƠ (Kết thúc năm ' + dg.hetHan + ')'),
        el('div', 'color:#2b241d;', '• Bảo vật: <b>' + dg.ten + ' (Phẩm ' + dg.pham + ')</b> · Giá chốt: <b>' + num(dg.gia) + ' LT</b>'));
      var rDg = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rDg.append(btn('💰 Mua Bằng Túi', function () { TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'dau_gia_tp', nguon: 'tui' }); redraw(); }, true),
        btn('🏛 Trích Quỹ Bảo Khố', function () { TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'dau_gia_tp', nguon: 'kho' }); redraw(); }, false));
      boxDg.append(rDg); body.append(boxDg);
    }
    if (d.doatDichPending) body.append(btn('👑 XỬ LÝ BIẾN CỐ HOÀNG ĐẾ BĂNG HÀ (' + d.doatDichPending.quocHieu + ')', function () { _tdExt.moModalDoatDich(run, d.doatDichPending, redraw); }, true));
    (d.chienDichList || new Array()).forEach(function (cd, idx) {
      var conTh = Math.max(0, Math.ceil((cd.namToi - Number(run.nam || 1000)) * 12));
      var rCd = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;background:#fef2f2;border:1px solid #fecaca;border-left:4px solid #dc2626;border-radius:6px;font-size:10.5px;');
      rCd.append(el('span', 'flex:1;font-weight:700;color:#991b1b;', '🚩 [' + cd.tuongTen + '] (' + num(cd.binhSo) + ' binh) → ' + cd.thanhTen + (conTh > 0 ? (' (Hành quân còn ' + conTh + ' tháng)') : ' [ĐÃ TỚI THÀNH]')),
        conTh <= 0 ? btn('⚔ Công Thành', function () { TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'cong_thanh', cdIdx: idx }); }, true) : btn('⏳ Đang Tiến', function () {}, false, true));
      body.append(rCd);
    });
        QUOC_GIA_5.forEach(function (q) {
      var nc = td[q], c = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:8px 9px;background:' + (nc.laMainDe ? 'linear-gradient(90deg,#fef3c7,#fde68a)' : '#fffaf0') + ';border:1px solid ' + (nc.laMainDe ? '#d97706' : '#d6c7a9') + ';border-left:4px solid ' + (nc.laMainDe ? '#b45309' : '#7a1f1a') + ';border-radius:7px;box-shadow:0 1px 4px rgba(0,0,0,.06);font-size:11px;');
      var inf = el('div', 'flex:1;min-width:0;display:grid;gap:2px;'), dsT = layDaiThanhTriNuoc(run, q), daChiem = dsT.filter(function (x) { return run.noiChon && run.noiChon[x.id] && run.noiChon[x.id].chuNhan === 'nguoi_choi'; }).length;
      inf.append(el('div', 'font-weight:700;color:#7a1f1a;font-size:11.5px;', (nc.laMainDe ? '👑 ' : '🏯 ') + nc.quocHieu + ' · ' + nc.hoangDe),
        el('div', 'font-size:10px;color:#5c4b37;', '📍 Kinh đô: ' + (nc.kinhDo || QUOC_TEN_GOC[q]) + ' · 🛡 Hộ quốc: ' + nc.hoQuocTen),
        el('div', 'font-size:10px;font-weight:700;color:#15803d;', nc.laMainDe ? ('⚔ Quân số: ' + num(nc.binhSo || 2000) + ' · 🔥 Sĩ khí: ' + (nc.siKhi || 80) + '%') : ('🏯 Thành trì thu phục: ' + daChiem + '/' + dsT.length)));
      var bG = el('div', 'display:flex;flex-direction:column;gap:4px;flex-shrink:0;');
      bG.append(btn('🌀 Tới Kinh Đô', function () { if (WIN) { WIN.remove(); WIN = null; } TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'truyen_tong_kd', nuoc: q }); }, false),
        nc.laMainDe ? btn('👑 Thiết Triều', function () { _tdExt.moModalThietTrieu(run, nc, redraw); }, true)
          : btn(daXungDe ? '⚔ Xuất Chinh' : '⚔ Đoạt Ngôi', function () { window.__TD_TT_REDRAW = redraw; if (daXungDe) _tdExt.moModalXuatChinh(run, q, redraw); else TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'khoi_binh', nuoc: q }); }, true));
      c.append(inf, bG); body.append(c);
    });
  }
     function moBangSoLuong(title, maxQty, okLbl, onOk) {
    var max = Math.max(1, Math.floor(Number(maxQty) || 1)), ov = el('div', 'position:fixed;inset:0;z-index:2147483646;background:rgba(20,15,10,.6);display:flex;align-items:center;justify-content:center;padding:12px;');
    var dlg = el('div', 'width:min(92vw,340px);background:#f7f1e3;border:2px solid #8a3b2a;border-radius:8px;padding:13px;display:grid;gap:10px;color:#2b241d;box-shadow:0 8px 24px rgba(0,0,0,.45);');
    dlg.append(el('div', 'font-weight:700;color:#7a1f1a;font-size:13.5px;', title));
    var row = el('div', 'display:flex;align-items:center;gap:5px;'), rng = el('input', 'flex:1;min-width:0;accent-color:#7a1f1a;'), inp = el('input', 'width:50px;height:30px;text-align:center;border:1px solid #8c6239;border-radius:4px;font-weight:700;');
    rng.type = 'range'; rng.min = 1; rng.max = max; rng.value = 1; inp.type = 'number'; inp.min = 1; inp.max = max; inp.value = 1;
    var sync = function (v) { var n = Math.min(max, Math.max(1, Math.floor(Number(v) || 1))); rng.value = n; inp.value = n; };
    var bSub = btn('-', function () { sync(Number(inp.value) - 1); }, false), bAdd = btn('+', function () { sync(Number(inp.value) + 1); }, false);
    bSub.style.padding = '5px 9px'; bAdd.style.padding = '5px 9px';
    rng.oninput = function () { sync(rng.value); }; inp.onchange = function () { sync(inp.value); };
    row.append(bSub, rng, inp, bAdd, btn('Tất cả', function () { sync(max); }, false));
    var act = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px;');
    act.append(btn('Thôi', function () { ov.remove(); }, false), btn(okLbl, function () { var q = Math.min(max, Math.max(1, Math.floor(Number(inp.value) || 1))); ov.remove(); onOk(q); }, true));
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    dlg.append(row, act); ov.append(dlg); document.body.appendChild(ov);
  }
      function laPhapKhiGocNangPham(it) {
    if (!it || it.loai !== 'phap_khi' || !it.gia || it.thuoc) return false;
    var id = String(it.id || '');
    if (/(doc_hanh|thien_dao|td_|dh_|lh_|kd_|mod_)/i.test(id)) return false;
    var tgs = Array.isArray(it.tag) ? it.tag : new Array();
    if (tgs.indexOf('noi_bo') !== -1 || tgs.indexOf('rieng_bi_canh') !== -1) return false;
    return true;
  }
  function taoCtxGiaLapNpcKhi(ctx, npc, stNghe) {
    var nvGoc = ctx.run && ctx.run.nhanVat;
    var bac = Math.max(0, Number(stNghe && stNghe.bac) || 0);
    var ins = (stNghe && Array.isArray(stNghe.insights)) ? stNghe.insights.slice() : new Array();
    var nvAo = Object.assign({}, nvGoc, {
      canhGioi: Math.max(0, Number(npc && npc.canhGioi) || 0),
      thuongThe: 0,
      congHien: 999999,
      nghe: Object.assign({}, (nvGoc && nvGoc.nghe) || {}, {
        luyen_bao: { bac: bac, kinhNghiem: Number(stNghe && stNghe.kinhNghiem) || 0, insights: ins }
      })
    });
    var runAo = Object.assign({}, ctx.run, { nhanVat: nvAo });
    return Object.assign({}, ctx, { run: runAo });
  }
  function renderNangPhamPhapKhiBox(body, run, snN, redraw) {
    var upMod = TT.core && TT.core['progress/item_upgrade'], ctx = safe(function () { return TT.game.readCtx(); }, null), itM = TT.content && TT.content.items;
    if (!upMod || !ctx || !itM || typeof upMod.upgradeTargets !== 'function') return;
    var targets = safe(function () { return upMod.upgradeTargets(ctx); }, new Array()).filter(function (t) {
      return t && t.kind === 'gear' && laPhapKhiGocNangPham(itM.get(t.id));
    });
        var npcs = run.npc || {};
    var dsThoKc = Object.keys(snN.phanCong).filter(function (k) {
      return snN.phanCong[k] === 'khi_cac' && npcs[k] && npcs[k].song !== false && !npcs[k].daChet;
    });
    var box = el('div', 'padding:7px 8px;background:#f5f0ff;border:1.5px solid #7c3aed;border-left:4px solid #5b21b6;border-radius:6px;display:grid;gap:5px;font-size:11px;');
    box.append(el('div', 'font-weight:700;color:#5b21b6;', '🔨 Nâng Phẩm Pháp Khí Gốc (Khí Các · Cấp ' + (snN.coSo.khi_cac || 1) + ' · ' + dsThoKc.length + ' thợ)'));
    if (!targets.length) { box.append(el('div', 'color:#6b5a45;font-size:10.5px;', '• Túi đồ/Trang bị hiện chưa có Pháp Khí gốc nào có thể nâng phẩm (Hạ → Trung → Thượng).')); body.append(box); return; }
    if (!dsThoKc.length) { box.append(el('div', 'color:#b91c1c;font-size:10.5px;', '🔒 Chưa có nhân công đứng ở Khí Các! Hãy vào [🏭 Bách Nghệ] phân công đệ tử vào Khí Các trước.')); body.append(box); return; }
        var selPk = el('select', 'width:100%;padding:5px;border:1px solid #7c3aed;border-radius:4px;background:#fffaf0;color:#2b241d;font-weight:600;font-size:11px;');
    targets.forEach(function (t) {
      var df = itM.get(t.id), stp = upMod.nextStep ? upMod.nextStep(df) : null;
      var hangTxt = stp && stp.to === 'high' ? 'Trung→Thượng' : 'Hạ→Trung';
      var o = el('option', '', '⚔ ' + ((df && df.ten) || t.id) + ' (P' + ((df && df.pham_cap) || 1) + ' · ' + hangTxt + (t.place === 'equip' ? ' · Đang đeo' : '') + ')');
      o.value = t.id; selPk.append(o);
    });
    if (CFG.upPkSel && targets.some(function (t) { return t.id === CFG.upPkSel; })) selPk.value = CFG.upPkSel;
    var selTho = el('select', 'width:100%;padding:5px;border:1px solid #5b21b6;border-radius:4px;background:#fffaf0;color:#2b241d;font-weight:600;font-size:11px;');
    dsThoKc.forEach(function (nid) {
      var n = npcs[nid], stN = (snN.ngheNpc[nid] && snN.ngheNpc[nid].khi_cac) || { bac: 0 };
      var o = el('option', '', '👷 Thợ Khí Các: ' + n.ten + ' (CG' + (n.canhGioi || 0) + ' · Bậc ' + (stN.bac || 0) + ')');
      o.value = nid; selTho.append(o);
    });
    if (CFG.upThoSel && dsThoKc.indexOf(CFG.upThoSel) !== -1) selTho.value = CFG.upThoSel;
    var infoDiv = el('div', 'display:grid;gap:4px;');
    var veUp = function () {
      infoDiv.innerHTML = ''; CFG.upPkSel = selPk.value; CFG.upThoSel = selTho.value; saveCfg();
      var nid = selTho.value, npc = npcs[nid];
      if (!snN.ngheNpc[nid]) snN.ngheNpc[nid] = {};
      if (!snN.ngheNpc[nid].khi_cac) snN.ngheNpc[nid].khi_cac = { bac: (npc && npc.canhGioi >= 2) ? 1 : 0, kinhNghiem: 0, insights: new Array(), daHoc: new Array() };
      var stN = snN.ngheNpc[nid].khi_cac, ctxNpc = taoCtxGiaLapNpcKhi(ctx, npc, stN);
      var capKc = snN.coSo.khi_cac || 1, venue = { ten: 'Khí Các Gia Tộc', diem: 15 + capKc * 10, lo: Math.min(6, capKc + 1), congHien: 0, nghe: new Array('luyen_bao'), sheltered: true };
      var pv0 = safe(function () { return upMod.previewUpgrade(ctxNpc, { item: selPk.value, way: 'self', put: {} }, venue); }, null);
      if (!pv0) { infoDiv.append(el('div', 'color:#dc2626;', '🔒 Món đồ này không tương thích hệ thống nâng phẩm gốc.')); return; }
      var putMap = (typeof upMod.pickMaterials === 'function' ? safe(function () { return upMod.pickMaterials(ctxNpc, selPk.value, pv0.need); }, null) : null) || {};
      var pv = safe(function () { return upMod.previewUpgrade(ctxNpc, { item: selPk.value, way: 'self', put: putMap }, venue); }, pv0);
      var lblTo = pv.to === 'high' ? 'Thượng Phẩm' : 'Trung Phẩm', tyLe = Math.min(100, Math.round((pv.rate || 1) * 100));
      var matList = Object.keys(putMap).map(function (k) { return ((itM.get(k) && itM.get(k).ten) || k) + ' ×' + putMap[k]; });
      var matTxt = matList.length ? matList.join(', ') : ('Thiếu nguyên liệu hợp phẩm (cần trị giá ' + num(pv.need || 0) + ')');
      infoDiv.append(
        el('div', 'color:#2b241d;', '• Mục tiêu: Lên [' + lblTo + '] · Tỷ lệ: ' + tyLe + '% · Phí lò: ' + num(pv.rent || 0) + ' LT'),
        el('div', 'color:#4a3f32;font-size:10.5px;', '• Liệu túi đồ tự chọn: ' + matTxt)
      );
      if (pv.block) infoDiv.append(el('div', 'color:#dc2626;font-weight:700;', '🔒 ' + pv.block.replace(/^Ngươi/, npc.ten)));
      infoDiv.append(btn(pv.block ? '🔒 Chưa Đủ Điều Kiện Gốc' : ('🔨 Giao ' + npc.ten + ' Nâng Phẩm'), function () {
        TT.game.modAction(MOD_ID, 'bk_nang_pham_npc', { itemId: selPk.value, npcKey: nid, put: putMap });
        redraw();
      }, !pv.block, Boolean(pv.block)));
    };
    selPk.onchange = veUp; selTho.onchange = veUp; box.append(selPk, selTho, infoDiv); veUp(); body.append(box);
  }
  function renderSanNghiepSub(body, run, redraw) {
    var d = getData(run), sn = initSanNghiep(d), bkSn = initBaoKho(d), npcs = run.npc || {};
    if (!sn.coSo.phu_duong) sn.coSo.phu_duong = 1;
    if (!sn.coSo.tran_cac) sn.coSo.tran_cac = 1;
    var luuGameSn = function () {
      if (TT.game && TT.game.store && typeof TT.game.store.setState === 'function') safe(function () { TT.game.store.setState(function (p) { return Object.assign({}, p, { run: run }); }); });
      if (TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(run); });
    };
    var CS = new Array(new Array('linh_dien', '🌱 Linh Điền'), new Array('dan_phong', '⚗️ Đan Phòng'), new Array('khi_cac', '🔨 Khí Các'), new Array('phu_duong', '🧿 Phù Đường'), new Array('tran_cac', '💠 Trận Các'), new Array('tuu_quan', '🏮 Tửu Quán'));
    var gridCs = el('div', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:5px;');
    CS.forEach(function (c) {
      var cap = sn.coSo[c[0]] || 1, soNv = Object.keys(sn.phanCong).filter(function (k) { return sn.phanCong[k] === c[0] && npcs[k] && npcs[k].song !== false && !npcs[k].daChet; }).length;
       var bonusTxt = c[0] === 'linh_dien' ? ('Giảm TG chín -' + (cap * 10) + '%') : (c[0] === 'tuu_quan' ? ('Sản lượng +' + ((cap - 1) * 25) + '%') : ('Thành công +' + ((cap - 1) * 8) + '% · Thượng/Cực +' + ((cap - 1) * 6) + '%'));
      var phi = cap * 2000, card = el('div', 'padding:6px 8px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      card.append(el('div', 'font-weight:700;color:#7a1f1a;', c[1] + ' (Cấp ' + cap + '/5)'), el('div', '', 'Nhân công: ' + soNv + '/' + cap + ' · ' + bonusTxt), btn(cap < 5 ? ('⬆ Nâng (' + num(phi) + ' LT)') : '👑 Tối Đa', function () {
        if ((sn.coSo[c[0]] || 1) >= 5) return;
        var nv = run.nhanVat, gia = (sn.coSo[c[0]] || 1) * 2000;
        if ((bkSn.lt || 0) >= gia) bkSn.lt -= gia;
        else if (nv && (nv.linhThach || 0) >= gia) nv.linhThach -= gia;
        else return toast('Cần ' + num(gia) + ' LT (Quỹ Kho hoặc túi) để nâng cấp!');
        sn.coSo[c[0]] = (sn.coSo[c[0]] || 1) + 1;
        luuGameSn();
        toast('🏭 Đã nâng cấp ' + c[1] + ' lên Cấp ' + sn.coSo[c[0]] + '!');
        redraw();
      }, cap < 5, cap >= 5));
      gridCs.append(card);
    });
            var snRole = CFG.snRole || 'tat_ca', snSkill = CFG.snSkill || 'tat_ca';
    var rLocRole = el('div', 'display:grid;grid-template-columns:repeat(6,1fr);gap:2px;');
    new Array(new Array('tat_ca', 'Tất cả'), new Array('con_chau', '👶Con'), new Array('dao_lu', '💞Lữ'), new Array('do_de', '🎓Đồ'), new Array('gia_dinh', '🏯Tộc'), new Array('ranh', '💤Rảnh')).forEach(function (x) {
      var bR = btn(x[1], function () { CFG.snRole = x[0]; saveCfg(); redraw(); }, snRole === x[0]);
      bR.style.padding = '4px 1px'; bR.style.fontSize = '9.5px'; rLocRole.append(bR);
    });
    var rLocSkill = el('div', 'display:grid;grid-template-columns:repeat(6,1fr);gap:2px;');
    new Array(new Array('tat_ca', 'Mọi nghề'), new Array('trong_trot', '🌱Trồng'), new Array('luyen_dan', '⚗️Đan'), new Array('luyen_bao', '🔨Khí'), new Array('che_phu', '🧿Phù'), new Array('tran_phap', '💠Trận')).forEach(function (x) {
      var bK = btn(x[1], function () { CFG.snSkill = x[0]; saveCfg(); redraw(); }, snSkill === x[0]);
      bK.style.padding = '4px 1px'; bK.style.fontSize = '9.5px'; rLocSkill.append(bK);
    });
    var dsTv = layDanhSachNPC(run, 'gia_toc').filter(function (it) {
      if (snRole === 'con_chau' && !it.laConChau) return false;
      if (snRole === 'dao_lu' && !it.laDaoLu) return false;
      if (snRole === 'do_de' && !it.laDoDe) return false;
      if (snRole === 'gia_dinh' && (!it.laGiaDinh || it.laConChau)) return false;
      if (snRole === 'ranh' && sn.phanCong[it.key]) return false;
      if (snSkill !== 'tat_ca') {
        var ngGoc = layNgheGocNpc(it.npc), ngObj = sn.ngheNpc[it.key] || {};
        if (ngGoc.indexOf(snSkill) === -1 && !ngObj[snSkill]) return false;
      }
      return true;
    });
    var sel = el('select', 'width:100%;padding:5px;border:1px solid #6b5a45;border-radius:4px;background:#fffaf0;color:#2b241d;font-weight:600;font-size:11.5px;');
    sel.append(el('option', '', '-- Chọn thành viên (' + dsTv.length + ' phù hợp) --'));
    dsTv.forEach(function (it) {
      var vai = it.laDaoLu ? 'Đạo lữ' : (it.laConChau ? 'Con cháu' : (it.laDoDe ? 'Đồ đệ' : 'Gia đình'));
      var cur = sn.phanCong[it.key], ng = sn.ngheNpc[it.key], tag = cur ? (' [' + (CS.find(function (x) { return x[0] === cur; }) || new Array('', cur))[1] + ']') : '';
      var ngs = Object.keys(ng || new Object()).map(function (k) { return TEN_BAC_NGHE[k] ? TEN_BAC_NGHE[k][Math.min(4, Number(ng[k].bac) || 0)] : ''; }).filter(Boolean);
      var o = el('option', '', '[' + vai + '] ' + it.npc.ten + ' (CG ' + (it.npc.canhGioi || 0) + ')' + (ngs.length ? (' · ' + ngs.join('/')) : '') + tag);
      o.value = it.key; sel.append(o);
    });
    if (CFG.snSelNpc && dsTv.some(function (x) { return x.key === CFG.snSelNpc; })) sel.value = CFG.snSelNpc;
    else { sel.value = dsTv[0] ? dsTv[0].key : ''; CFG.snSelNpc = sel.value; }
    sel.onchange = function () { CFG.snSelNpc = sel.value; saveCfg(); };
    var rPc = el('div', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:4px;');
    CS.concat(new Array(new Array('', '✖ Nghỉ'))).forEach(function (c) {
      var b = btn(c[0] ? c[1] : '✖ Nghỉ', function () {
        var targetId = sel.value || CFG.snSelNpc;
        if (!targetId) return toast('Chọn thành viên trước!');
        var npc = npcs[targetId];
        if (!npc) return toast('Không tìm thấy thành viên!');
        if (!c[0]) {
          delete sn.phanCong[targetId];
          luuGameSn();
          toast('Đã cho ' + npc.ten + ' tạm nghỉ công việc sản nghiệp.');
        } else {
          var dangLam = Object.keys(sn.phanCong).filter(function (k) {
            return k !== targetId && sn.phanCong[k] === c[0] && npcs[k] && npcs[k].song !== false && !npcs[k].daChet;
          }).length;
          if (dangLam >= (sn.coSo[c[0]] || 1)) return toast('Cơ sở này đã đủ nhân công ở cấp hiện tại!');
          sn.phanCong[targetId] = c[0];
          luuGameSn();
          toast('✔ Đã điều động ' + npc.ten + ' đảm nhận ' + c[1] + '!');
        }
        redraw();
      }, Boolean(c[0]));
      b.style.padding = '5px 4px'; b.style.fontSize = '10.5px'; rPc.append(b);
    });
            var itM = TT.content && TT.content.items, dpM = TT.core && TT.core['progress/dong_phu'], ctxLd = safe(function () { return TT.game.readCtx(); }, null), nowY = Number(run.nam || 1000);
    var dsDpUi = layTatCaLinhDienGoc(run), capLdUi = Math.max(1, Math.min(5, Number(sn.coSo.linh_dien) || 1));
    var fmtLuong = function (arr, sl) {
      if (!arr || !arr.length) return 'Trống';
      return arr.map(function (o) {
        var df = itM && itM.get(o.item), left = (sl && dpM && typeof dpM.bedYearsLeft === 'function' && ctxLd) ? safe(function () { return dpM.bedYearsLeft(ctxLd, sl, o); }, o.chinNam - nowY) : (o.chinNam - nowY);
        var con = Math.max(0, +(Number(left) || 0).toFixed(1));
        return ((df && df.ten) || o.item) + (con <= 0 ? ' (Chín)' : (' (' + con + 'n)'));
      }).join(', ');
    };
    var boxLd = el('div', 'padding:7px 8px;background:#f7efe0;border:1px solid #cbbd9f;border-left:4px solid #15803d;border-radius:6px;display:grid;gap:3px;font-size:11px;');
    boxLd.append(el('div', 'font-weight:700;color:#15803d;', '🌱 Linh Điền Hợp Nhất (Giảm ' + (capLdUi * 10) + '% TG chín · Thu 3 cây/luống):'));
    if (!dsDpUi.length) boxLd.append(el('div', 'color:#6b5a45;', '• Động Phủ & Phủ Đệ: Chưa khai linh điền nào.'));
    dsDpUi.forEach(function (entry) {
      var dp = entry.dp, sl = entry.slot, maxB = (dpM && typeof dpM.fieldBeds === 'function') ? dpM.fieldBeds(dp) : (3 + (dp.fieldLevel || 0));
      var tagD = entry.isClan ? '🏯 Phủ Đệ ' : '⛰ Động Phủ ';
      boxLd.append(el('div', 'color:#2b241d;', '• ' + tagD + tenDiaDanh(run, sl) + ' (' + (dp.linhDien ? dp.linhDien.length : 0) + '/' + maxB + ' luống): ' + fmtLuong(dp.linhDien, sl)));
    });
            var lGt = Array.isArray(sn.luongGiaToc) ? sn.luongGiaToc : new Array();
    boxLd.append(el('div', 'color:#2b241d;', '• Linh Điền Xưởng (' + lGt.length + '/' + capLdUi + ' luống): ' + fmtLuong(lGt, '')));
    body.append(gridCs, boxLd, el('div', 'font-size:11px;color:#5c4b37;', '📜 Bí phương đã lĩnh ngộ: ' + sn.daHoc.length + ' cuốn (Tự học từ Bảo Khố)'), rLocRole, rLocSkill, sel, rPc);
  }
    function laDoDangDeoHoacKinhMach(nv, itemId) {
    if (!nv || !itemId) return false;
    var baseId = String(itemId).split('~')[0];
    var manh = (nv.kinhMach && Array.isArray(nv.kinhMach.manh)) ? nv.kinhMach.manh : new Array();
    var soTrenKm = manh.filter(function (m) { return m && (m.item === itemId || String(m.item || '').split('~')[0] === baseId); }).length;
    if (soTrenKm > 0 && ((nv.tuiDo && nv.tuiDo[itemId]) || 0) <= soTrenKm) return true;
    var tdM = TT && TT.core && TT.core['character/tui_do'];
    if (tdM && typeof tdM.dangDeo === 'function' && safe(function () { return tdM.dangDeo(nv, itemId); }, false)) return true;
    return Boolean(nv.lockedItems && nv.lockedItems[itemId]);
  }
  function renderBaoKhoSub(body, run, redraw) {
    var nv = run.nhanVat, bk = initBaoKho(getData(run));

        var boDauTb = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
    var boxTb = el('div', 'padding:7px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;display:grid;gap:4px;');
    boxTb.append(el('div', 'font-weight:700;color:#7a1f1a;font-size:11.5px;', bk.targetTen ? ('🎯 Đang Tầm Bảo: ' + bk.targetTen) : '🎯 Ban Lệnh Tầm Bảo'));
    var rTb = el('div', 'display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:4px;'), inpTb = el('input', 'width:100%;min-width:0;padding:4px 6px;border:1px solid #6b5a45;border-radius:4px;background:#fffaf0;font-size:11.5px;box-sizing:border-box;');
    var sugTb = el('div', 'display:none;max-height:115px;overflow-y:auto;border:1px solid #8a5a2b;border-radius:4px;background:#fffaf0;');
        inpTb.placeholder = 'Tìm Đồ Hiếm (P4+) hoặc Đồ Phổ / Bí Phương...'; inpTb.value = bk.targetTen || '';
    inpTb.oninput = function () {
      var kw = boDauTb(inpTb.value).trim(); sugTb.innerHTML = ''; if (!kw) { sugTb.style.display = 'none'; return; }
      var all = (TT.content && TT.content.items) ? Array.from(TT.content.items.values()).filter(laDoHiemHoacDoPho) : new Array();
      var hits = all.filter(function (it) { return boDauTb(it.ten).indexOf(kw) !== -1; }).slice(0, 8);
      sugTb.style.display = hits.length ? 'grid' : 'none';
      hits.forEach(function (it) { var rS = el('div', 'padding:5px 7px;border-bottom:1px solid #e6d8bd;cursor:pointer;font-size:11px;display:flex;justify-content:space-between;', ''); rS.append(el('span', 'font-weight:700;', it.ten), el('span', 'color:#7a1f1a;font-size:10px;', '[P' + (it.pham_cap || 1) + ']')); rS.onclick = function () { inpTb.value = it.ten; sugTb.style.display = 'none'; TT.game.modAction(MOD_ID, 'bk_tam_bao', { keyword: it.ten }); redraw(); }; sugTb.append(rS); });
    };
    rTb.append(inpTb, btn('Đặt', function () { TT.game.modAction(MOD_ID, 'bk_tam_bao', { keyword: inpTb.value }); redraw(); }, true), btn('Hủy', function () { TT.game.modAction(MOD_ID, 'bk_tam_bao', { keyword: '' }); redraw(); }, false, !bk.targetTen));
    boxTb.append(rTb, sugTb);

        var curBag = 50 + Math.min(450, Math.max(0, Number(nv.oTuiThem) || 0));
    var rAct = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
    rAct.append(btn('🔍 Thu Hoạch', function () { TT.game.modAction(MOD_ID, 'bk_thu_hoach', {}); redraw(); }, true), btn('🏪 Vạn Bảo Các', function () { TT.game.modAction(MOD_ID, 'bk_van_bao_cac', {}); redraw(); }, false), btn('🎒 Túi ' + curBag + '/500', function () { var nx = Math.min(450, (Number(nv.oTuiThem) || 0) + 100); nv.oTuiThem = nx; nv.sucChuaThem = nx; toast('🎒 Đã mở rộng túi đồ lên ' + (50 + nx) + ' ô!'); redraw(); }, false, curBag >= 500));
    var cardLt = el('div', 'display:flex;align-items:center;justify-content:space-between;padding:6px 8px;background:#efe6d2;border-left:4px solid #c9a032;border-radius:6px;');
    cardLt.append(el('span', 'font-weight:700;color:#7a1f1a;', '💰 Quỹ Kho: ' + num(bk.lt || 0) + ' LT'), btn('Rút Free', function () { TT.game.modAction(MOD_ID, 'bk_rut', { loai: 'lt' }); redraw(); }, (bk.lt || 0) > 0, (bk.lt || 0) <= 0));
    body.append(boxTb, rAct, cardLt);
                    window.__TD_TT_REDRAW = redraw;
    var bkCat = CFG.bkCat || 'tat_ca', hopLoaiBk = function (df) {
      if (bkCat === 'tat_ca') return true;
      var lo = (df && df.loai) || 'khac';
      if (bkCat === 'khac') return new Array('dan_duoc', 'cong_phap', 'phap_khi', 'linh_duoc', 'nguyen_lieu').indexOf(lo) === -1;
      return lo === bkCat;
    };
    var rCat = el('div', 'display:grid;grid-template-columns:repeat(7,1fr);gap:2px;');
    new Array(new Array('tat_ca', 'Tất cả'), new Array('dan_duoc', '💊Đan'), new Array('cong_phap', '📜Pháp'), new Array('phap_khi', '⚔Khí'), new Array('linh_duoc', '🌿Dược'), new Array('nguyen_lieu', '🪨Liệu'), new Array('khac', '📦Khác')).forEach(function (c) {
      var bC = btn(c[1], function () { CFG.bkCat = c[0]; saveCfg(); redraw(); }, bkCat === c[0]); bC.style.padding = '4px 1px'; bC.style.fontSize = '9.5px'; rCat.append(bC);
    });
    body.append(rCat);
    var tuIds = Object.keys(nv.tuiDo || {}).filter(function (id) {
      if ((nv.tuiDo[id] || 0) <= 0 || laDoDangDeoHoacKinhMach(nv, id)) return false;
      var df = TT.content && TT.content.items && TT.content.items.get(id);
      return hopLoaiBk(df);
    });
    if (tuIds.length) {
      var moGuiNhieu = function () {
        var ov = el('div', 'position:fixed;inset:0;z-index:2147483646;background:rgba(20,15,10,.65);display:flex;align-items:center;justify-content:center;padding:12px;');
        var dlg = el('div', 'width:min(94vw,420px);max-height:82vh;background:#f7f1e3;border:2px solid #8a3b2a;border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:8px;color:#2b241d;');
        var list = el('div', 'flex:1;overflow-y:auto;display:grid;gap:5px;padding-right:2px;'), cbs = new Array();
        tuIds.forEach(function (id) {
          var df = TT.content && TT.content.items && TT.content.items.get(id), mx = nv.tuiDo[id] || 0;
          var r = el('div', 'display:flex;align-items:center;gap:6px;padding:5px 7px;background:#efe6d2;border-radius:5px;font-size:11.5px;');
          var cb = el('input', 'width:16px;height:16px;accent-color:#7a1f1a;'); cb.type = 'checkbox';
          var qInp = el('input', 'width:46px;padding:3px;text-align:center;border:1px solid #8c6239;border-radius:4px;font-weight:700;'); qInp.type = 'number'; qInp.min = 1; qInp.max = mx; qInp.value = mx;
          cbs.push({ id: id, cb: cb, qInp: qInp, ph: (df && df.pham_cap) || 1 });
          r.append(cb, el('span', 'flex:1;font-weight:700;', ((df && df.ten) || id) + ' [P' + ((df && df.pham_cap) || 1) + '] (×' + mx + ')'), qInp); list.append(r);
        });
        var rTop = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:5px;');
        rTop.append(btn('✔ Chọn Tất Cả', function () { cbs.forEach(function (x) { x.cb.checked = true; }); }, false), btn('🌿 Chọn Phẩm ≤ 2', function () { cbs.forEach(function (x) { x.cb.checked = x.ph <= 2; }); }, false));
        var rBot = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px;');
        rBot.append(btn('Thôi', function () { ov.remove(); }, false), btn('🎁 Gửi Đã Chọn', function () {
          var dem = 0; cbs.forEach(function (x) { if (x.cb.checked) { TT.game.modAction(MOD_ID, 'bk_gui', { itemId: x.id, qty: Number(x.qInp.value) || 1 }); dem++; } });
          ov.remove(); if (dem) { toast('🎁 Đã gửi hàng loạt ' + dem + ' loại vật phẩm vào Bảo Khố!'); redraw(); }
        }, true));
        dlg.append(el('div', 'font-weight:700;color:#7a1f1a;font-size:13.5px;', '📦 Gửi Hàng Loạt (Đã ẩn đồ đeo Kinh Mạch)'), rTop, list, rBot);
        ov.onclick = function (e) { if (e.target === ov) ov.remove(); }; ov.append(dlg); document.body.appendChild(ov);
      };
            var rGui = el('div', 'width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:4px;'), selG = el('select', 'width:100%;min-width:0;padding:5px;border:1px solid #8c6239;border-radius:5px;background:#fffaf0;color:#2b241d;font-weight:600;font-size:11.5px;');
      tuIds.slice(0, 80).forEach(function (id) { var df = TT.content && TT.content.items && TT.content.items.get(id), o = el('option', '', ((df && df.ten) || id) + ' [P' + ((df && df.pham_cap) || 1) + '] (x' + nv.tuiDo[id] + ')'); o.value = id; selG.append(o); });
      rGui.append(selG, btn('🎁 Gửi', function () { var id = selG.value, mx = (nv.tuiDo && nv.tuiDo[id]) || 0; if (mx > 0) moBangSoLuong('Gửi vào Bảo Khố', mx, 'Gửi', function (q) { TT.game.modAction(MOD_ID, 'bk_gui', { itemId: id, qty: q }); redraw(); }); }, true), btn('📦 Gửi Nhiều', moGuiNhieu, false));
      body.append(rGui);
    }
    var allBkKeys = Object.keys(bk.items || {}).filter(function (k) { return (Number(bk.items[k]) || 0) > 0; });
    var itemKeys = allBkKeys.filter(function (k) { return hopLoaiBk(TT.content && TT.content.items && TT.content.items.get(k)); });
    var rCap = el('div', 'width:100%;box-sizing:border-box;display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:#efe6d2;border:1px solid #cbbd9f;border-radius:6px;font-size:11.5px;');
    rCap.append(el('span', 'font-weight:700;color:#2b241d;', '📦 Sức chứa: ' + allBkKeys.length + '/' + bk.maxSlots + ' ô' + (bkCat !== 'tat_ca' ? (' (Lọc: ' + itemKeys.length + ')') : '')), btn('➕ +50 ô (2k LT)', function () { TT.game.modAction(MOD_ID, 'bk_mo_rong', {}); redraw(); }, false));
    body.append(rCap);
    if (!itemKeys.length) body.append(el('div', 'width:100%;box-sizing:border-box;text-align:center;padding:12px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;', bkCat !== 'tat_ca' ? 'Không có vật phẩm nào thuộc nhóm đã lọc.' : 'Bảo khố hiện đang trống (hãy gửi đồ từ hành trang vào).'));
    else {
      if (!CFG.bkSelId || (Number(bk.items[CFG.bkSelId]) || 0) <= 0 || itemKeys.indexOf(CFG.bkSelId) === -1) CFG.bkSelId = itemKeys[0];
      var isTouch = window.innerWidth <= 768, minW = isTouch ? 48 : 54, rowH = isTouch ? 48 : 54;
      var grid = el('div', 'width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(' + minW + 'px,1fr));grid-auto-rows:' + rowH + 'px;gap:5px;min-height:' + (rowH + 12) + 'px;max-height:240px;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:6px;background:#e8dcc0;border:1.5px solid #b59d78;border-radius:6px;box-sizing:border-box;');
      var P_CLR = { 1: '#8b8b8b', 2: '#2e7d32', 3: '#1565c0', 4: '#6a1b9a', 5: '#ef6c00', 6: '#c62828' };
      itemKeys.forEach(function (id) {
        var df = TT.content && TT.content.items && TT.content.items.get(id), ph = (df && df.pham_cap) || 1, isS = CFG.bkSelId === id;
        var sl = el('div', 'position:relative;width:100%;height:' + rowH + 'px;border:2px solid ' + (isS ? '#d97706' : (P_CLR[ph] || '#8b8b8b')) + ';border-radius:6px;background:' + (isS ? '#fef3c7' : '#fffbf0') + ';display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;box-sizing:border-box;user-select:none;');
        var urls = getItemImgUrls(df, id), uIdx = 0, img = el('img', 'width:82%;height:82%;object-fit:contain;pointer-events:none;');
        img.src = urls[0];
        img.onerror = function () { uIdx++; if (uIdx < urls.length) { this.src = urls[uIdx]; return; } this.remove(); sl.append(el('span', 'font-size:8.5px;text-align:center;line-height:1.1;padding:1px;font-weight:700;color:#4a2511;', ((df && df.ten) || id).slice(0, 6))); };
        sl.append(img, el('span', 'position:absolute;right:2px;bottom:1px;font-size:8.5px;font-weight:700;color:#fff;background:rgba(0,0,0,.75);padding:0 3px;border-radius:3px;', '×' + (Number(bk.items[id]) || 0)));
        sl.onclick = function () { CFG.bkSelId = id; saveCfg(); redraw(); }; grid.append(sl);
      });
      var sDf = TT.content && TT.content.items && TT.content.items.get(CFG.bkSelId), sBox = el('div', 'width:100%;box-sizing:border-box;display:flex;justify-content:space-between;align-items:center;gap:6px;padding:7px 8px;background:#efe6d2;border:1.5px solid #b59d78;border-radius:6px;'), sInf = el('div', 'flex:1;min-width:0;');
      sInf.append(el('div', 'font-weight:700;font-size:12px;color:#4a2511;', ((sDf && sDf.ten) || CFG.bkSelId) + ' (×' + (Number(bk.items[CFG.bkSelId]) || 0) + ') · Phẩm ' + ((sDf && sDf.pham_cap) || 1)), el('div', 'font-size:10.5px;color:#6e563f;line-height:1.3;', (sDf && sDf.mo_ta) || 'Vật phẩm lưu trữ trong Bảo Khố gia tộc.'));
      sBox.append(sInf, btn('📦 Lấy Ra', function () { var mx = Number(bk.items[CFG.bkSelId]) || 0; if (mx > 0) moBangSoLuong('Lấy từ Bảo Khố', mx, 'Lấy', function (q) { TT.game.modAction(MOD_ID, 'bk_rut', { loai: 'item', itemId: CFG.bkSelId, qty: q }); redraw(); }); }, true));
      body.append(grid, sBox);
    }
  }
    var DM_CACHE = { key: '', list: [] }, dmFilter = 'tat_ca', dmQuery = '';
  function quetDiaMach(force) {
    var ctx = safe(function () { return TT.game.readCtx(); }, null), run = ctx && ctx.run, world = ctx && ctx.world;
    if (!run || !world) return [];
        var isClan = CFG.dmMode === 'clan', allMap = Boolean(CFG.dmAllMap), heLo = Boolean(CFG.dmHeLo), cInf = safe(function () { return world.info(run.viTri); }, null);
    var cVung = (cInf && cInf.diaDanh && (cInf.diaDanh.vung || cInf.diaDanh.nuoc || cInf.diaDanh.khu)) || '';
    var key = (run.seed || '') + '|' + run.viTri + '|' + Math.floor(run.nam || 0) + '|' + (heLo ? 1 : 0) + '|' + (allMap ? 1 : 0) + '|' + (isClan ? 'c' : 's');
    if (!force && DM_CACHE.key === key && DM_CACHE.list.length) return DM_CACHE.list;
    var sqFn = TT.core && TT.core['world/spirit_qi'] && TT.core['world/spirit_qi'].spiritQi, trFn = TT.core && TT.core['world/travel'] && TT.core['world/travel'].travelYears;
    var FD = TT.core && TT.core['admin/found'], DP = TT.core && TT.core['progress/dong_phu'], MN = TT.core && TT.core['admin/manor'];
    var known = new Set(run.daKhamPha || []), slots = Array.isArray(world.slots) ? world.slots : [], out = [];
        var cam = new Array('thon', 'tran', 'thanh', 'kinh_do', 'phuong_thi', 'tong_mon', 'quan_ai');
    var testRunSect = Object.assign({}, run, { flags: Object.assign({}, run.flags || {}, { mon_phai: void 0 }) });
    var testRunClan = Object.assign({}, run, { admin: {} });
    for (var i = 0; i < slots.length; i++) {
      var sl = slots[i], nc = run.noiChon && run.noiChon[sl.id], mine = Boolean(nc && (nc.chuNhan === 'nguoi_choi' || (run.tongMon && nc.chuNhan === run.tongMon.id)));
      if (!allMap && !heLo && !known.has(sl.id) && !mine && sl.id !== run.viTri) continue;
      var info = safe(function () { return world.info(sl.id); }, null); if (!info || !info.diaDanh) continue;
      if (isClan) {
        if (new Array('thon', 'tran', 'thanh', 'kinh_do').indexOf(info.diaDanh.loai) === -1) continue;
        if (!mine && MN && typeof MN.manorBlock === 'function' && safe(function () { return MN.manorBlock(Object.assign({}, ctx, { run: testRunClan }), sl.id, true); }, null)) continue;
      } else {
        if (cam.indexOf(info.diaDanh.loai) !== -1) continue;
        if (!mine && nc && nc.chuNhan && nc.chuNhan !== 'nguoi_choi') continue;
        if (FD && typeof FD.isOpenGround === 'function' && !safe(function () { return FD.isOpenGround(ctx, sl.id); }, false)) continue;
        if (FD && typeof FD.isMountain === 'function' && !safe(function () { return FD.isMountain(ctx, sl.id); }, false)) continue;
        if (!mine && FD && typeof FD.foundBlock === 'function' && safe(function () { return FD.foundBlock(Object.assign({}, ctx, { run: Object.assign({}, testRunSect, { viTri: sl.id }) }), 'wild', true); }, null)) continue;
      }
      var vSl = info.diaDanh.vung || info.diaDanh.nuoc || info.diaDanh.khu || ''; if (!allMap && cVung && vSl && vSl !== cVung) continue;
      var yr = run.viTri === sl.id ? 0 : (typeof trFn === 'function' ? safe(function () { return trFn(ctx, sl.id); }, null) : null);
      var cnt = { linh_mach: 0, khoang_mach: 0, phuong_thi: 0 }, snNames = new Array(), lSelf = info.diaDanh.loai;
      if (lSelf === 'linh_mach' || lSelf === 'khoang_mach') { cnt[lSelf]++; snNames.push((info.ten || sl.id) + ' (Tại chỗ)'); }
      var plan = isClan ? (MN && MN.manorHoldingPlan ? safe(function () { return MN.manorHoldingPlan(ctx, sl.id); }, new Array()) : new Array()) : ((FD && typeof FD.holdingPlan === 'function') ? safe(function () { return FD.holdingPlan(ctx, sl.id); }, new Array()) : new Array());
      if (Array.isArray(plan)) plan.forEach(function (it) { var pS = typeof it === 'string' ? it : (it && (it.slot || it.id)); if (!pS || pS === sl.id || (it && it.owner)) return; var pNc = run.noiChon && run.noiChon[pS]; if (!isClan && ((pNc && pNc.chuNhan && pNc.chuNhan !== 'nguoi_choi') || (FD && FD.holdOwner && safe(function () { return FD.holdOwner(ctx, pS); }, null)))) return; var pI = safe(function () { return world.info(pS); }, null), pl = pI && pI.diaDanh && pI.diaDanh.loai; if (pl === 'linh_mach' || pl === 'khoang_mach' || pl === 'phuong_thi') { cnt[pl]++; snNames.push((pI && pI.ten) || pS); } else if (isClan && pI) { snNames.push(pI.ten || pS); } });
      var qi = typeof sqFn === 'function' ? Math.round((safe(function () { return sqFn(ctx, sl.id); }, 0) || 0) * 10) / 10 : (info.diaDanh.cap_nen || 0);
      var mCost = (isClan && MN && MN.manorCost) ? safe(function () { return MN.manorCost(ctx, sl.id); }, 0) : 0;
      var totalSn = isClan ? (Array.isArray(plan) ? plan.length : 0) : (cnt.linh_mach + cnt.khoang_mach + cnt.phuong_thi), snScore = isClan ? (totalSn * 40 + qi * 10) : (cnt.linh_mach * 45 + cnt.khoang_mach * 35 + cnt.phuong_thi * 25);
      out.push({ slot: sl.id, ten: (nc && nc.tenMoi) || info.ten || info.diaDanh.ten || sl.id, qi: qi, yr: yr, isHere: run.viTri === sl.id, cnt: cnt, totalSn: totalSn, snNames: snNames.slice(0, 5), snScore: snScore, mCost: mCost });
    }
    DM_CACHE = { key: key, list: out }; return out;
  }
  function renderDiaMachSub(body, run, redraw) {
    var ctx = safe(function () { return TT.game.readCtx(); }, null), boDau = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
    var top = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:#efe6d2;border-radius:6px;');
    top.append(el('span', 'font-weight:700;font-size:11.5px;', '📍 Vị trí: ' + tenDiaDanh(run, run.viTri)), btn('🔄 Quét lại', function () { quetDiaMach(true); redraw(); }, true));
        var rMode = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
    rMode.append(btn('⛰ Núi Lập Tông', function () { CFG.dmMode = 'sect'; saveCfg(); quetDiaMach(true); redraw(); }, CFG.dmMode !== 'clan'),
      btn('🏙 Thành Lập Gia', function () { CFG.dmMode = 'clan'; saveCfg(); quetDiaMach(true); redraw(); }, CFG.dmMode === 'clan'));
    var r2 = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
    r2.append(btn(CFG.dmAllMap ? '🗺️ Toàn Bản Đồ' : '📍 Vùng Đang Đứng', function () { CFG.dmAllMap = !CFG.dmAllMap; saveCfg(); quetDiaMach(true); redraw(); }, Boolean(CFG.dmAllMap)), btn(CFG.dmHeLo ? '🔮 Hé Lộ: BẬT' : '🗺 Hé Lộ: Tắt', function () { CFG.dmHeLo = !CFG.dmHeLo; saveCfg(); quetDiaMach(true); redraw(); }, Boolean(CFG.dmHeLo)));
    var r3 = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
    [['tat_ca', 'Tất cả'], ['thanh_dia', '👑 Thánh Địa'], ['co_sn', 'Sản Nghiệp'], ['qi_cao', 'Linh Khí ≥2']].forEach(function (f) { var b = btn(f[1], function () { dmFilter = f[0]; redraw(); }, dmFilter === f[0]); b.style.padding = '4px 2px'; b.style.fontSize = '10px'; r3.append(b); });
    var inp = el('input', 'width:100%;padding:5px 7px;border:1px solid #8c6239;border-radius:5px;background:#fffaf0;font-size:11.5px;box-sizing:border-box;'); inp.placeholder = '🔍 Tìm tên vùng đất, thành thị không dấu...'; inp.value = dmQuery;
    var wrap = el('div', 'display:grid;gap:5px;'); body.append(top, rMode, r2, r3, inp, wrap);
    var isTd = function (it) { return ((it.totalSn || 0) >= 1 && (it.qi || 0) >= 1.2) || (it.totalSn || 0) >= 2 || (it.qi || 0) >= 2.2; };
    var ve = function () {
      wrap.innerHTML = ''; var kw = boDau(dmQuery).trim(), incFn = TT.core && TT.core['world/holdings'] && TT.core['world/holdings'].holdingIncome;
      var ds = quetDiaMach(false).filter(function (it) { if (dmFilter === 'thanh_dia' && !isTd(it)) return false; if (dmFilter === 'co_sn' && it.totalSn <= 0) return false; if (dmFilter === 'qi_cao' && it.qi < 2) return false; return !kw || boDau(it.ten + ' ' + it.snNames.join(' ')).indexOf(kw) !== -1; }).sort(function (a, b) { return (b.snScore - a.snScore) || (b.qi - a.qi) || ((a.yr || 999) - (b.yr || 999)); });
            if (!ds.length) { wrap.append(el('div', 'padding:8px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11px;', 'Chưa thấy ô đất hợp lệ (bật "🔮 Hé Lộ" hoặc "🗺️ Toàn Bản Đồ" để soi rộng).')); return; }
      ds.slice(0, 35).forEach(function (it, idx) {
        var td = isTd(it), c = it.cnt, snP = []; if (c.linh_mach) snP.push(c.linh_mach + ' Linh mạch'); if (c.khoang_mach) snP.push(c.khoang_mach + ' Khoáng mạch'); if (c.phuong_thi) snP.push(c.phuong_thi + ' Phường thị');
        var inc = (typeof incFn === 'function' && ctx) ? safe(function () { return incFn(ctx, it.slot); }, 0) : 0;
        var row = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;background:' + (td ? '#fdf3ea' : '#efe6d2') + ';border:1px solid #cbbd9f;border-left:4px solid ' + (td ? '#b91c1c' : '#2f6f3e') + ';border-radius:6px;font-size:11px;');
        var inf = el('div', 'flex:1;min-width:0;display:grid;gap:2px;');
                var fmtYr = function (n) { if (typeof n !== 'number' || !isFinite(n)) return '?'; if (n < 1 / 24) return '<1 tháng'; if (n < 1) return Math.max(1, Math.round(n * 12)) + ' tháng'; var y = Math.floor(n), m = Math.round((n - y) * 12); if (m >= 12) { y++; m = 0; } return y + ' năm' + (m ? (' ' + m + 'th') : ''); };
        var yrTxt = it.isHere ? 'Đang ở đây' : ('Đi mất: ' + fmtYr(it.yr));
             var subSn = it.mCost ? ('🏯 Giá lập phủ: ' + num(it.mCost) + ' LT · Quanh thành: ' + (it.snNames.join(', ') || 'Chưa có')) : (snP.length ? ('✅ Đủ chuẩn khai sơn · 💎 Vô chủ: ' + snP.join(', ')) : '✅ Sơn mạch đủ chuẩn khai sơn');
        inf.append(el('div', 'font-weight:700;color:' + (td ? '#991b1b' : '#2b241d') + ';', '#' + (idx + 1) + (td ? ' 👑 ' : ' ') + it.ten + (it.isHere ? ' (Đang đứng)' : '')), el('div', 'color:#2f6f3e;font-weight:700;', '🌬 Linh khí: ' + it.qi + ' · ' + yrTxt + (inc > 0 ? (' · 💰 +' + Math.round(inc) + ' LT/năm') : '')), el('div', 'color:#7a1f1a;', subSn));
        row.append(inf, it.isHere ? btn('✓ Tại đây', function () {}, false, true) : btn('📍 Đi tới', function () { if (WIN) { WIN.remove(); WIN = null; } safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: it.slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: it.slot, label: it.ten } }; }); }); }, true));
        wrap.append(row);
      });
    };
        inp.oninput = function () { dmQuery = inp.value; ve(); }; ve();
  }
  function moCamNangTanThu() {
    if (document.getElementById('td-tt-cam-nang')) return;
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483646;background:rgba(15,10,6,.75);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Noto Serif",Georgia,serif;'); ov.id = 'td-tt-cam-nang';
    var box = el('div', 'width:min(94vw,520px);max-height:85vh;background:#fdf6e7;border:2px solid #7a1f1a;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;color:#2b241d;box-shadow:0 10px 30px rgba(0,0,0,.55);');
    box.append(el('div', 'font-weight:700;font-size:14px;color:#7a1f1a;text-align:center;border-bottom:1px solid #cbbd9f;padding-bottom:6px;', '📖 CẨM NANG TÂN THỦ · TÔNG MÔN & GIA TỘC'));
    var nav = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;'), body = el('div', 'flex:1;overflow-y:auto;display:grid;gap:6px;font-size:11.5px;line-height:1.45;padding-right:2px;'), sec = 0;
        var MUC = [
      ['⛩️ Tông Môn', [
        '• Lập Phái Sơn Môn: Vào [📦 Bảo Khố → 🗺 Địa Mạch] chọn [⛰ Núi Lập Tông], tới nơi chọn Khai phủ → Chính sự để lập phái ngay từ Phàm Nhân.',
        '• [Điện Đường]: Hoàn thành 5 Chương Vạn Cổ Hệ Thống, Đổi tên, Thăng phẩm (1★–5★), Rút kho & xử lý Tấu Chương Khẩn.',
        '• [Nhân Sự & Đại Hội]: Phong Trưởng Lão/Đại Đệ Tử, Ấn Tạm Quyền, Khai Sơn Phân Đà, Tuyển Đồ, Đại Bỉ, Bí Cảnh & Vạn Tông Đại Hội.'
      ]],
      ['🏯 Gia Tộc', [
        '• Lập & Dời Phủ Thành Thị: Chọn [🏙 Thành Lập Gia] tại Địa Mạch, tới thành thị bấm [🏯 Mua Phủ Lập Gia Tộc] hoặc [🚚 Dời Phủ Đệ] ngay tại tab Gia Tộc.',
                '• [Phủ & Gia Phả]: Lập Trữ Quân, Thỉnh Tộc Bảo Gia Truyền, Cây Gia Phả nhiều đời & Đại Hội Chiêu Hiền.',
        '• [Nhân Mạch · Hậu Cung · Phân Tộc]: Khắc Linh Hồn Ấn Ký, Lập Chính Thất/Thiếp, Song Tu Cầu Tự & Lập Phân Tộc trấn giữ thành thị.'
      ]],
      ['📦 Bảo Khố', [
        '• [📦 Bảo Khố]: Đặt lệnh Tầm Bảo đấu giá tự động, Thu Hoạch, Vạn Bảo Các thanh lý đồ tồn & mở rộng Túi 500 ô.',
        '• [🏭 Bách Nghệ & Nghề]: Nâng cấp 6 xưởng (Linh Điền, Đan Phòng, Khí Các, Phù Đường, Trận Các, Tửu Quán) cho NPC tự luyện chế & thăng bậc nghề.'
      ]],
      ['🌍 Thiên Hạ', [
        '• [👑 Triều Chính & Chiến Tranh]: Truyền tống Kinh Đô 5 nước, can thiệp Hoàng Đế Băng Hà, Xưng Đế thiết triều thu thuế & chỉ huy Sa Bàn Thủ Thành 3 làn.',
        '• [🏆 Bảng Vàng Thiên Hạ]: Xếp hạng Top 20 Cống Hiến, Chiến Lực, Thiên Phú & Thế Lực Phân Tộc.'
      ]]
    ];
    var ve = function () {
      nav.innerHTML = ''; body.innerHTML = '';
      MUC.forEach(function (m, i) { var b = btn(m[0], function () { sec = i; ve(); }, sec === i); b.style.padding = '5px 2px'; b.style.fontSize = '10.5px'; nav.append(b); });
      MUC[sec][1].forEach(function (t) { body.append(el('div', 'padding:7px 9px;background:#efe6d2;border-left:3.5px solid #7a1f1a;border-radius:5px;', t)); });
    };
    ve(); ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    box.append(nav, body, btn('✦ Đã Lĩnh Hội (Đóng)', function () { ov.remove(); }, true)); ov.append(box); document.body.appendChild(ov);
  }
            function toggleWindow() {
    if (WIN) {
      if (Date.now() - (WIN._openedAt || 0) < 600) return;
      var daMo = document.body && document.body.contains(WIN); WIN.remove(); WIN = null; if (daMo) return;
    }
    if (!document.body) return;
    var isMob = window.innerWidth <= 768;
        var THEME = {
      tong_mon: { pri: '#5b21b6', bd: '#d97706', bg: '#f5f0ff', hd: 'linear-gradient(90deg,#3b0764,#5b21b6)', bar: '#ede9fe' },
      gia_toc: { pri: '#15803d', bd: '#059669', bg: '#eefbf3', hd: 'linear-gradient(90deg,#064e3b,#15803d)', bar: '#dcfce7' },
      bao_kho: { pri: '#8a2b1d', bd: '#b45309', bg: '#fdf6e7', hd: 'linear-gradient(90deg,#451a03,#8a2b1d)', bar: '#efe6d2' },
      bxh: { pri: '#b45309', bd: '#d97706', bg: '#fffbeb', hd: 'linear-gradient(90deg,#78350f,#b45309)', bar: '#fef3c7' }
    };
    WIN = el('div', isMob
      ? 'position:fixed;inset:0;width:100vw;height:100dvh;z-index:2147482300;background:#fdf6e7;color:#2b241d;display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;padding-top:env(safe-area-inset-top);'
            : 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(94vw,740px);height:min(88vh,720px);z-index:2147482300;background:#fdf6e7;color:#2b241d;border:2px solid #b45309;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.55);display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
    WIN.id = 'td-tt-win'; WIN._openedAt = Date.now();
                var head = el('div', 'display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1.5px solid #d4af37;background:linear-gradient(90deg,#451a03,#8a2b1d);flex-shrink:0;');
       head.append(el('span', 'font-size:17px;', '☯'), el('span', 'flex:1;font-weight:700;font-size:13.5px;color:#fef3c7;text-shadow:0 1px 2px rgba(0,0,0,.5);', 'Thiên Đạo : Tông Môn & Gia Tộc v' + MOD_VER), btn('📖', function () { moCamNangTanThu(); }, false), btn('🔄', function () { checkUpdate(true); }, false), btn('✕', function () { WIN.remove(); WIN = null; }, false));
        var statBar = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:5px 8px;background:#291d16;color:#fef3c7;border-bottom:1px solid #b45309;font-size:10.5px;text-align:center;flex-shrink:0;');
    var tabBar = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:6px 6px;border-bottom:1px solid #cbbd9f;background:#efe6d2;flex-shrink:0;');
                var body = el('div', 'flex:1;min-height:0;overflow-y:auto;padding:10px 10px 28px 10px;display:flex;flex-direction:column;gap:8px;font-size:12px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;');
    function redraw() {
      tabBar.innerHTML = ''; statBar.innerHTML = ''; body.innerHTML = '';
      var st = safe(function () { return TT.state(); }, null), run = st && st.run;
      if (!run || !run.nhanVat || run.ketThuc) { body.append(el('div', 'text-align:center;color:#6b6558;padding:14px;', 'Hãy vào kiếp tu luyện rồi mở lại.')); return; }
      if (CFG.mainTab === 'bxh') CFG.mainTab = 'thien_ha';
      var th = THEME[CFG.mainTab] || THEME.bao_kho, sect = getMySect(run), clan = getMyClan(run), dG = getData(run), bk = initBaoKho(dG);
      var ltSect = sect ? num(sect.adm.treasury != null ? sect.adm.treasury : (sect.adm.nganKho || 0)) + ' LT' : 'Chưa lập';
      var ltClan = clan ? num(clan.adm.treasury != null ? clan.adm.treasury : (clan.adm.nganKho || 0)) + ' LT' : 'Chưa lập';
      WIN.style.background = th.bg; if (!isMob) WIN.style.borderColor = th.bd; head.style.background = th.hd; tabBar.style.background = th.bar;
      [['⛩️ Kho Tông Môn', ltSect], ['🏯 Kho Gia Tộc', ltClan], ['💰 Quỹ Bảo Khố', num(bk.lt || 0) + ' LT']].forEach(function (s) {
        var boxS = el('div', 'padding:3px 4px;background:rgba(255,255,255,.08);border:1px solid rgba(212,175,55,.35);border-radius:5px;');
        boxS.append(el('div', 'color:#fcd34d;font-size:9.5px;', s[0]), el('div', 'font-weight:700;color:#fff;font-size:11px;', s[1]));
        statBar.append(boxS);
      });
      [['tong_mon', '⛩️ Tông Môn'], ['gia_toc', '🏯 Gia Tộc'], ['bao_kho', '📦 Bảo Khố'], ['thien_ha', '🌍 Thiên Hạ']].forEach(function (t) {
        var act = CFG.mainTab === t[0], tClr = (THEME[t[0]] || THEME.bxh).pri, bT = btn(t[1], function () { CFG.mainTab = t[0]; saveCfg(); redraw(); }, act);
        bT.style.padding = '6px 2px'; bT.style.fontSize = '11px'; bT.style.borderColor = tClr; if (act) bT.style.background = tClr; else bT.style.color = tClr;
        tabBar.append(bT);
      });
      var xd = quetXungDot();
      if (xd.length) body.append(el('div', 'padding:7px;background:#fef2f2;border:1px solid #dc2626;border-radius:6px;color:#991b1b;font-size:11px;', '🚨 Cảnh báo xung đột:\n' + xd.join('\n')));
      if (CFG.mainTab === 'gia_toc') { renderGiaTocTab(body, run, redraw); return; }
      if (CFG.mainTab === 'tong_mon') { renderTongMonTab(body, run, redraw); return; }
      if (CFG.mainTab === 'thien_ha') { renderThienHaTab(body, run, dG, redraw); return; }
                    var ycList = Array.isArray(dG.yeuCauNghe) ? dG.yeuCauNghe : new Array(), chuaYc = ycList.filter(function (x) { return x && x.chuaXem; }).length;
      var bkSub = CFG.bkSub || 'bk', subBk = el('div', 'display:grid;grid-template-columns:repeat(5,1fr);gap:3px;');
      new Array(new Array('bk', '📦 Kho Đồ'), new Array('sn', '🏭 Xưởng'), new Array('nghe', chuaYc > 0 ? ('⚗️ Nghề(' + chuaYc + ')') : '⚗️ Nghề'), new Array('dm', '🗺 Địa Mạch'), new Array('nk', '📜 Nhật Ký')).forEach(function (s) {
        var bS = btn(s[1], function () { CFG.bkSub = s[0]; saveCfg(); redraw(); }, bkSub === s[0]); bS.style.padding = '5px 1px'; bS.style.fontSize = '10px'; if (s[0] === 'nghe' && chuaYc > 0 && bkSub !== 'nghe') bS.style.borderColor = '#dc2626'; subBk.append(bS);
      });
      body.append(subBk);
      if (bkSub === 'bk') renderBaoKhoSub(body, run, redraw);
      else if (bkSub === 'sn') renderSanNghiepSub(body, run, redraw);
      else if (bkSub === 'nk') {
        var snNk = initSanNghiep(dG), bLogs = Array.isArray(bk.logs) ? bk.logs : new Array(), sLogs = Array.isArray(snNk.logs) ? snNk.logs : new Array();
        var rTopNk = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:#efe6d2;border:1px solid #cbbd9f;border-radius:6px;');
        rTopNk.append(el('span', 'font-weight:700;color:#7a1f1a;font-size:11.5px;', '📜 Nhật Ký Bảo Khố & Bách Nghệ (' + (bLogs.length + sLogs.length) + ')'),
          btn('🗑 Xóa Sạch', function () { bk.logs = new Array(); snNk.logs = new Array(); toast('🗑 Đã xóa nhật ký Bảo Khố!'); redraw(); }, false, !(bLogs.length + sLogs.length)));
        body.append(rTopNk);
        if (!bLogs.length && !sLogs.length) body.append(el('div', 'text-align:center;padding:12px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;', 'Chưa có ghi chép hoạt động nào của Bảo Khố hay Xưởng Bách Nghệ.'));
        if (bLogs.length) {
          body.append(el('div', 'font-weight:700;color:#8a2b1d;font-size:11px;', '🏛 Hoạt Động Bảo Khố · Thu Hoạch · Đấu Giá (' + bLogs.length + '):'));
          bLogs.slice(0, 25).forEach(function (l) { body.append(el('div', 'font-size:10.5px;color:#2b241d;line-height:1.4;padding:5px 7px;background:#fffaf0;border:1px solid #e6d8bd;border-left:3.5px solid #b45309;border-radius:5px;', l)); });
        }
        if (sLogs.length) {
          body.append(el('div', 'font-weight:700;color:#15803d;font-size:11px;margin-top:2px;', '🏭 Hoạt Động Luyện Chế · Linh Điền · Tửu Quán (' + sLogs.length + '):'));
          sLogs.slice(0, 25).forEach(function (l) { body.append(el('div', 'font-size:10.5px;color:#2b241d;line-height:1.4;padding:5px 7px;background:#fffaf0;border:1px solid #e6d8bd;border-left:3.5px solid #15803d;border-radius:5px;', l)); });
        }
      } else if (bkSub === 'nghe') {
        if (chuaYc > 0) { ycList.forEach(function (x) { if (x) x.chuaXem = false; }); capNhatHuyHieuYeuCau(dG); }
                var snN = initSanNghiep(dG), npcsN = run.npc || {}, itM = TT.content && TT.content.items, dpM = TT.content && TT.content.donPhuong;
        var dcMap = { luyen_dan: timDungCuKho(bk, itM, 'luyen_dan'), luyen_bao: timDungCuKho(bk, itM, 'luyen_bao'), che_phu: timDungCuKho(bk, itM, 'che_phu'), tran_phap: timDungCuKho(bk, itM, 'tran_phap') };
        body.append(el('div', 'padding:6px 8px;background:#efe6d2;border-radius:6px;font-size:10.5px;font-weight:700;color:#7a1f1a;line-height:1.4;', '🔥 Công Cụ: Đan ' + (dcMap.luyen_dan ? 'P' + (dcMap.luyen_dan.pham_cap || 1) : 'Trống') + ' · Khí ' + (dcMap.luyen_bao ? 'P' + (dcMap.luyen_bao.pham_cap || 1) : 'Trống') + ' · Phù ' + (dcMap.che_phu ? 'P' + (dcMap.che_phu.pham_cap || 1) : 'Trống') + ' · Trận ' + (dcMap.tran_phap ? 'P' + (dcMap.tran_phap.pham_cap || 1) : 'Trống')));
        if (ycList.length) {
          var rYcHd = el('div', 'display:flex;justify-content:space-between;align-items:center;font-weight:700;color:#b91c1c;font-size:11.5px;', '');
                    rYcHd.append(el('span', '', '📢 Yêu Cầu Vật Tư Từ NPC (' + ycList.length + '):'), btn('✖ Xóa hết', function () {
            dG.yeuCauNghe = new Array(); capNhatHuyHieuYeuCau(dG);
            if (TT.game && TT.game.store) safe(function () { if (typeof TT.game.store.set === 'function') TT.game.store.set('run', run); TT.game.store.setState(function (p) { return Object.assign({}, p, { run: run }); }); });
            if (TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(run); });
            redraw();
          }, false));
          body.append(rYcHd);
          ycList.slice(0, 8).forEach(function (yc) {
            body.append(el('div', 'padding:5px 7px;background:#fef2f2;border:1px solid #fecaca;border-left:3.5px solid #dc2626;border-radius:5px;font-size:10.5px;color:#7f1d1d;', '• [Năm ' + yc.nam + '] ' + yc.npcTen + ' (' + yc.ngheTen + '): Thiếu ' + yc.lyDo + (yc.tuTamBao ? (' → 🎯 Tự đặt Tầm Bảo: ' + yc.tuTamBao) : '')));
          });
        }
                        renderNangPhamPhapKhiBox(body, run, snN, redraw);
        var dsTho = Object.keys(snN.phanCong).filter(function (k) { return BACH_NGHE_MAP[snN.phanCong[k]] && npcsN[k] && npcsN[k].song !== false && !npcsN[k].daChet; });
        if (!dsTho.length) body.append(el('div', 'padding:8px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11px;', 'Chưa có thành viên nào đứng phòng Bách Nghệ.'));
        dsTho.forEach(function (nid) {
          var n = npcsN[nid], cs = snN.phanCong[nid], ngK = BACH_NGHE_MAP[cs], cgN = Math.max(0, Number(n.canhGioi) || 0);
          if (!snN.ngheNpc[nid]) snN.ngheNpc[nid] = {};
          if (!snN.ngheNpc[nid][ngK]) snN.ngheNpc[nid][ngK] = { bac: cgN >= 2 ? 1 : 0, kinhNghiem: 0, insights: new Array(), daHoc: new Array() };
          var stN = snN.ngheNpc[nid][ngK];
          if (stN.bac === 0 && cgN >= 2) stN.bac = 1;
          if (!Array.isArray(stN.daHoc)) stN.daHoc = new Array();
          if (dpM && !stN.daHoc.length) Array.from(dpM.values()).filter(function (x) { var ra = x && itM.get(x.ra); return x && x.nghe === ngK && ((ra && ra.pham_cap) || 1) <= 2; }).slice(0, 2).forEach(function (x) { stN.daHoc.push(x.id); });
          var bac = Math.max(0, Math.min(4, Number(stN.bac) || 0)), exp = Math.floor(Number(stN.kinhNghiem || stN.exp) || 0), nxt = BAC_NGHE_CFG[bac + 1], pct = nxt ? Math.min(100, Math.round((exp / nxt.exp) * 100)) : 100;
          var tdTxt = (Array.isArray(stN.insights) && stN.insights.length) ? (' · Tâm đắc: ' + stN.insights.join(', ')) : '';
          var c = el('div', 'padding:7px 8px;background:#efe6d2;border-left:4px solid #15803d;border-radius:6px;display:grid;gap:4px;font-size:11px;');
          c.append(el('div', 'font-weight:700;color:#2b241d;', n.ten + ' · ' + TEN_BAC_NGHE[ngK][bac] + ' (Bậc ' + bac + '/4)'), el('div', 'font-size:10.5px;color:#5c4b37;', 'EXP: ' + exp + (nxt ? ('/' + nxt.exp + ' · Khảo hạch: ' + TEN_CG[nxt.cg] + ' & 2 liệu P' + (bac + 1)) : ' (Đỉnh Phong)') + tdTxt));
          var bar = el('div', 'height:7px;background:#d6cbb5;border-radius:99px;overflow:hidden;'); bar.append(el('div', 'height:100%;width:' + pct + '%;background:#15803d;', '')); c.append(bar);
          var selMon = el('select', 'width:100%;padding:4px 6px;border:1px solid #8c6239;border-radius:4px;background:#fffaf0;font-size:11px;');
          selMon.append(el('option', '', '✨ Tự động luyện (Ưu tiên phẩm cao nhất)'));
          (stN.daHoc || new Array()).forEach(function (dpId) { var dp = dpM && dpM.get(dpId), rIt = dp && itM && itM.get(dp.ra); if (!dp) return; var o = el('option', '', '📜 Chỉ định: ' + ((rIt && rIt.ten) || dp.ten || dpId) + ' (P' + ((rIt && rIt.pham_cap) || 1) + ')'); o.value = dpId; selMon.append(o); });
          if (!snN.mucTieuChe) snN.mucTieuChe = {};
          selMon.value = (snN.mucTieuChe[nid] && stN.daHoc.indexOf(snN.mucTieuChe[nid]) !== -1) ? snN.mucTieuChe[nid] : '';
          selMon.onchange = function () { if (selMon.value) snN.mucTieuChe[nid] = selMon.value; else delete snN.mucTieuChe[nid]; if (TT.game && TT.game.saveNow) safe(function () { TT.game.saveNow(run); }); toast(selMon.value ? ('📜 Đã giao ' + n.ten + ' chuyên tâm luyện món đã chọn!') : ('✨ ' + n.ten + ' chuyển sang chế độ tự động luyện.')); redraw(); };
          c.append(selMon);
          var capL = Math.max(dcMap[ngK] ? (dcMap[ngK].pham_cap || dcMap[ngK].pham || 1) : 0, (getMySect(run) && (ngK === 'luyen_dan' || ngK === 'luyen_bao')) ? 3 : 0);
          (stN.daHoc || new Array()).forEach(function (dpId) { var dp = dpM && dpM.get(dpId); if (!dp) return; var ck = kiemTraYeuCauDonPhuong(bk, itM, dp, capL); var pin = snN.mucTieuChe[nid] === dpId ? '🎯 ' : ''; c.append(el('div', 'padding:4px 6px;background:#fffaf0;border-left:3px solid ' + (ck.du ? '#15803d' : '#dc2626') + ';border-radius:4px;font-size:10.5px;', pin + (ck.du ? '✅ Sẵn sàng: ' : '❌ Thiếu: ') + ((ck.raIt && ck.raIt.ten) || dp.ra) + (ck.du ? '' : (' → ' + ck.thieu.join(', '))))); });
          body.append(c);
        });
      } else renderDiaMachSub(body, run, redraw);
    }
         WIN.append(head, statBar, tabBar, body);
    document.body.appendChild(WIN);
    redraw();
   }

        function moQuanChienNpc(n1, n2, tieuDe, onXong) {
    if (!n1 || !n2 || document.getElementById('td-tt-quan-chien')) return;
    if (!document.getElementById('td-vt-fx-css')) {
      var css = el('style', '', '@keyframes vtShake{0%,100%{transform:translate(0)}20%{transform:translate(-6px,2px)}45%{transform:translate(6px,-2px)}75%{transform:translate(-4px,1px)}}@keyframes vtFloat{0%{opacity:1;transform:translate(-50%,0) scale(.9)}30%{transform:translate(-50%,-10px) scale(1.15)}100%{opacity:0;transform:translate(-50%,-32px) scale(1)}}@keyframes vtHit{0%{box-shadow:0 0 18px 4px rgba(220,38,38,.9);transform:scale(1.02)}100%{box-shadow:none;transform:scale(1)}}@keyframes vtSkill{0%{opacity:0;transform:translate(-50%,-50%) scale(.6)}25%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}80%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-65%) scale(.95)}}@keyframes vtSlash{0%{opacity:0;transform:translateX(-60%) rotate(-12deg) scaleX(.3)}40%{opacity:1;transform:translateX(0) rotate(-12deg) scaleX(1.1)}100%{opacity:0;transform:translateX(60%) rotate(-12deg) scaleX(.4)}}.vt-shake{animation:vtShake .32s}.vt-hit{animation:vtHit .4s}.vt-pop{position:absolute;left:50%;top:8%;font-weight:900;font-size:13px;text-shadow:0 1px 3px #000;pointer-events:none;z-index:99;animation:vtFloat .75s forwards;white-space:nowrap}.vt-sk-banner{position:absolute;left:50%;top:48%;padding:5px 14px;border-radius:999px;font-weight:900;font-size:12.5px;color:#fef3c7;text-shadow:0 1px 3px #000;box-shadow:0 0 20px rgba(251,191,36,.85);pointer-events:none;z-index:100;animation:vtSkill .85s ease-out forwards;white-space:nowrap}.vt-slash{position:absolute;left:10%;right:10%;top:46%;height:4px;border-radius:99px;pointer-events:none;z-index:98;animation:vtSlash .55s ease-out forwards}');
      css.id = 'td-vt-fx-css'; document.head.appendChild(css);
    }
    var ctx = safe(function () { return TT.game.readCtx(); }, null), r = ctx && ctx.run, npcs = (r && r.npc) || {};
    var id1 = Object.keys(npcs).find(function (k) { return npcs[k] === n1; }) || n1.id || '', id2 = Object.keys(npcs).find(function (k) { return npcs[k] === n2; }) || n2.id || '';
    var pf = TT && TT.core && TT.core['combat/pupilFight'], tr = (pf && pf.buildPupilFight && id1 && id2) ? safe(function () { return pf.buildPupilFight(ctx, id1, { npcId: id2, muc: 'thuong' }, 'qc_' + Date.now()); }, null) : null;
    if (!tr) {
      var mk = function (n) { var hp = 150 + (Number(n.canhGioi) || 1) * 200; return { ten: n.ten || 'Đấu sĩ', khiHuyet: hp, khiHuyetToiDa: hp, linhLuc: 20, hoThuan: 0, atk: 35 + (Number(n.canhGioi) || 1) * 45 }; };
      tr = { hiep: 1, ta: mk(n1), dich: [mk(n2)], nhatKy: ['❖ Khai chiến!'], ketThuc: null };
    }
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(12,8,5,.92);display:flex;align-items:center;justify-content:center;padding:8px;font-family:"Noto Serif",Georgia,serif;'); ov.id = 'td-tt-quan-chien';
    var box = el('div', 'position:relative;width:min(96vw,470px);max-height:90vh;background:#fdf6e7;border:2px solid #b45309;border-radius:10px;padding:10px;display:grid;gap:6px;color:#2b241d;overflow:hidden;');
    var auto = true, dead = false, card = function (u, clr, tag) { var hp = Math.max(0, Math.round(u.khiHuyet || 0)), max = Math.max(1, Math.round(u.khiHuyetToiDa || 100)), th = Math.round(u.hoThuan || 0); var c = el('div', 'position:relative;padding:6px 8px;background:#efe6d2;border-left:4px solid ' + clr + ';border-radius:6px;display:grid;gap:3px;font-size:11px;'); var bar = el('div', 'height:7px;background:#d6cbb5;border-radius:99px;overflow:hidden;'); bar.append(el('div', 'height:100%;width:' + Math.round(hp / max * 100) + '%;background:' + clr + ';transition:width .25s;')); c.append(el('div', 'font-weight:700;color:' + clr + ';', tag + u.ten + ' · HP: ' + hp + '/' + max + (th > 0 ? (' · 🛡' + th) : '') + ' · LL: ' + Math.round(u.linhLuc || 0)), bar); return c; };
    var skTheme = function (s) { if (/lôi|kiếp|điện/i.test(s)) return { ic: '⚡ ', bg: 'linear-gradient(90deg,#4c1d95,#7c3aed)', ln: 'linear-gradient(90deg,transparent,#c084fc,#fef08a,transparent)' }; if (/hỏa|viêm|phần|đốt/i.test(s)) return { ic: '🔥 ', bg: 'linear-gradient(90deg,#7f1d1d,#dc2626)', ln: 'linear-gradient(90deg,transparent,#f87171,#fbbf24,transparent)' }; if (/băng|thủy|hàn/i.test(s)) return { ic: '❄️ ', bg: 'linear-gradient(90deg,#1e3a8a,#0284c7)', ln: 'linear-gradient(90deg,transparent,#38bdf8,#e0f2fe,transparent)' }; if (/phù|thuẫn|trận/i.test(s)) return { ic: '🧿 ', bg: 'linear-gradient(90deg,#78350f,#d97706)', ln: 'linear-gradient(90deg,transparent,#fbbf24,#fef3c7,transparent)' }; return { ic: '⚔ ', bg: 'linear-gradient(90deg,#7a1f1a,#b45309)', ln: 'linear-gradient(90deg,transparent,#fde047,#fff,transparent)' }; };
    var popFx = function (target, txt, clr, shake) { if (shake) { box.classList.remove('vt-shake'); void box.offsetWidth; box.classList.add('vt-shake'); } if (!target) return; target.classList.remove('vt-hit'); void target.offsetWidth; target.classList.add('vt-hit'); var p = el('div', 'color:' + clr + ';', txt); p.className = 'vt-pop'; target.appendChild(p); setTimeout(function () { p.remove(); }, 760); };
    var runStep = function () { if (tr.ketThuc) return; var d0 = (tr.dich && tr.dich[0]) || {}, h1 = tr.ta.khiHuyet, s1 = tr.ta.hoThuan || 0, h2 = d0.khiHuyet || 0, s2 = d0.hoThuan || 0, n0 = (tr.nhatKy || []).length; if (pf && pf.spectateStep && tr.spectate) pf.spectateStep(TT.content, tr, { fx: true }); else { var dA = Math.round(tr.ta.atk * (0.85 + Math.random() * 0.3)), dB = Math.round(d0.atk * (0.85 + Math.random() * 0.3)); d0.khiHuyet = Math.max(0, d0.khiHuyet - dA); tr.ta.khiHuyet = Math.max(0, tr.ta.khiHuyet - dB); tr.nhatKy.push(tr.ta.ten + ': Xuất chiêu, ' + dA + ' sát thương.'); if (!d0.khiHuyet || !tr.ta.khiHuyet) tr.ketThuc = d0.khiHuyet <= 0 ? 'thang' : 'thua'; tr.hiep++; } var fx = [], dh1 = Math.round((tr.ta.khiHuyet - h1) + ((tr.ta.hoThuan || 0) - s1)), dh2 = Math.round(((d0.khiHuyet || 0) - h2) + ((d0.hoThuan || 0) - s2)); if (dh2 < 0) fx.push({ w: 'd', t: '💥 ' + dh2, c: '#dc2626', s: true }); else if (dh2 > 0) fx.push({ w: 'd', t: '🛡 +' + dh2, c: '#2563eb' }); if (dh1 < 0) fx.push({ w: 't', t: '🩸 ' + dh1, c: '#991b1b', s: true }); else if (dh1 > 0) fx.push({ w: 't', t: '🛡 +' + dh1, c: '#15803d' }); var moi = (tr.nhatKy || []).slice(n0).map(function (x) { return typeof x === 'string' ? x : (x && (x.text || x.msg || '')); }).find(function (s) { return s.indexOf(':') !== -1 && s.indexOf('Hiệp') === -1; }); ve(fx, moi ? moi.replace(/[\u0000-\u001f]/g, '').split(',')[0] : ''); };
    var ve = function (fx, skTxt) {
      box.innerHTML = ''; var d0 = (tr.dich && tr.dich[0]) || { ten: 'Đối thủ', khiHuyet: 0, khiHuyetToiDa: 1 }, cD = card(d0, '#b91c1c', '🔥 Đài Tây: '), cT = card(tr.ta, '#15803d', '👑 Đài Đông: ');
      var hdr = el('div', 'display:flex;justify-content:space-between;align-items:center;font-weight:700;color:#7a1f1a;font-size:12px;', '⚔ ' + (tieuDe || 'LÔI ĐÀI QUAN CHIẾN') + ' · Hiệp ' + (tr.hiep || 1)); hdr.append(btn('✕ Đóng', function () { dead = true; ov.remove(); if (onXong) onXong((tr.ketThuc === 'thang' || tr.ta.khiHuyet >= d0.khiHuyet) ? n1 : n2); }, false));
      var lg = el('div', 'height:145px;overflow-y:auto;padding:6px;background:#fffaf0;border:1px solid #cbbd9f;border-radius:6px;font-size:10.5px;display:grid;align-content:start;gap:3px;');
      (tr.nhatKy || []).slice(-20).forEach(function (x) { var s = typeof x === 'string' ? x : (x && (x.text || x.msg || '')); if (s) lg.append(el('div', '', '• ' + s.replace(/[\u0000-\u001f]/g, ''))); }); lg.scrollTop = lg.scrollHeight;
      var ctrl = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
      ctrl.append(btn('⚔ 1 Chiêu', runStep, false, !!tr.ketThuc), btn(auto ? '⏸ Dừng' : '▶ Tự Động', function () { auto = !auto; ve(); if (auto) loop(); }, true, !!tr.ketThuc), btn('⏩ Tua Hết', function () { if (pf && pf.runPupilFight && tr.spectate) pf.runPupilFight(TT.content, tr); else while (!tr.ketThuc) runStep(); auto = false; ve(); }, false, !!tr.ketThuc));
      box.append(hdr, cD, lg, cT, ctrl);
      if (tr.ketThuc) { var out = (pf && pf.fightOutcome && tr.spectate) ? pf.fightOutcome(tr) : { won: tr.ketThuc === 'thang' }; box.append(el('div', 'text-align:center;font-weight:700;color:#15803d;padding:4px;background:#dcfce7;border-radius:5px;font-size:11.5px;', '🎉 Kết quả: ' + (out.won ? tr.ta.ten : d0.ten) + ' giành chiến thắng!')); }
      if (skTxt) { var th = skTheme(skTxt), sl = el('div', 'background:' + th.ln + ';box-shadow:0 0 12px #fbbf24;'), bn = el('div', 'background:' + th.bg + ';border:1.5px solid #fde047;', th.ic + skTxt); sl.className = 'vt-slash'; bn.className = 'vt-sk-banner'; box.append(sl, bn); setTimeout(function () { sl.remove(); bn.remove(); }, 860); }
      (fx || []).forEach(function (f) { popFx(f.w === 'd' ? cD : cT, f.t, f.c, f.s); });
    };
    var loop = function () { if (dead || !auto || tr.ketThuc) { auto = false; return; } runStep(); if (!tr.ketThuc) setTimeout(loop, 550); };
    ve(); ov.append(box); document.body.appendChild(ov); setTimeout(loop, 500);
  }
        function renderBangXepHang(body, run, d, redraw) {
    var npcs = (run && run.npc) || {}, nv = run && run.nhanVat, nam = Math.floor((run && run.nam) || 1000), mode = CFG.bxhMode || 'cong_hien';
    var rTab = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
    [['cong_hien', '🏆 Cống Hiến'], ['chien_luc', '⚔ Chiến Lực'], ['thien_phu', '🌟 Thiên Phú'], ['phan_toc', '🏯 Phân Tộc']].forEach(function (m) {
      var b = btn(m[1], function () { CFG.bxhMode = m[0]; saveCfg(); redraw(); }, mode === m[0]); b.style.padding = '5px 2px'; b.style.fontSize = '10px'; rTab.append(b);
    });
    body.append(rTab);
    if (mode === 'phan_toc') {
      var pts = (d.phanTocList || []).slice().sort(function (a, b) { return tinhDiemPhanToc(run, b) - tinhDiemPhanToc(run, a); });
      if (!pts.length) { body.append(el('div', 'padding:10px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11.5px;', 'Gia tộc chưa khai chi lập Phân Tộc nào.')); return; }
      pts.forEach(function (pt, idx) { body.append(taoThePhanToc(run, pt, idx, redraw)); });
      return;
    }
    var pMap = { vo: 5, phe: 10, tap: 20, ngu_hanh: 30, tam: 45, song: 65, bien_di: 85, thien: 110, hon_don: 140 };
    var pcMap = { vo: 2, kem: 8, phe: 5, ha: 15, pham: 18, trung: 35, thuong: 70, kha: 50, tot: 70, thien_tai: 105, thien_kieu: 150, hoan_my: 130, cuc: 130 };
    var tinhMuc = function (n, isP) {
      var tuoi = isP ? Number(n.tuoi || 16) : (typeof n.namSinh === 'number' ? (nam - n.namSinh) : Number(n.tuoi || 16));
      var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0, lc = (n.spiritRoot && n.spiritRoot.pham) ? n.spiritRoot : (n.linhCan || {});
      var tcId = n.constitution || n.theChat || '', tcObj = tcId && TT.content && TT.content.theChat ? TT.content.theChat.get(tcId) : null;
            var pcRaw = 'pham';
      if (Array.isArray(n.phamChat)) pcRaw = n.phamChat[cg] || n.phamChat[0] || 'pham';
      else if (typeof n.phamChat === 'string') pcRaw = n.phamChat;
      else if (n.phamChat && typeof n.phamChat === 'object') {
        var valsPc = Object.keys(n.phamChat).map(function (k) { return n.phamChat[k]; }).filter(function (v) { return typeof v === 'string'; });
        pcRaw = valsPc.sort(function (a, b) { return (pcMap[b] || 0) - (pcMap[a] || 0); })[0] || n.phamChat.id || 'pham';
      }
      var pLc = pMap[lc.pham || 'tap'] || 20, pPc = pcMap[pcRaw] || 18, pTc = (tcId && tcId !== 'the_chat.pham_the') ? 85 : 10;
      var val = mode === 'chien_luc' ? Math.round((cg * 4 + tcg + 1) * 180 + pLc * 2.5 + pPc * 2 + pTc * 3 + (Number(n.tuVi) || 0) * 0.05) : Math.round(pPc * 4 + pLc * 3 + pTc * 3);
      var lcTxt = lc.pham ? ((TEN_PHAM_LC[lc.pham] || lc.pham) + ' linh căn' + ((lc.he && lc.he.length) ? (' (' + lc.he.map(function (h) { return TEN_HE_LC[h] || h; }).join('/') + ')') : '')) : 'Chưa rõ linh căn';
      var sub = mode === 'thien_phu' ? (((TU_CHAT_VAN[pcRaw] && TU_CHAT_VAN[pcRaw][0]) || '[' + (pcRaw || 'Phàm') + ']') + ' · ' + lcTxt + ' · ' + ((tcObj && tcObj.ten) || 'Phàm thể')) : '';
      return { n: n, isPlayer: isP, slot: isP ? run.viTri : (n.oHienTai || n.noiGap || n.que || ''), tuoi: Math.max(0, Math.floor(tuoi)), val: val, unit: mode === 'chien_luc' ? ' chiến lực' : ' tư chất', sub: sub };
    };
    var list = new Array();
    if (mode === 'cong_hien') {
      var ch = (d.baoKho && d.baoKho.congHien) || {};
      Object.keys(ch).forEach(function (nid) { var n = nid === 'player' ? nv : npcs[nid]; if (n && n.song !== false && !n.daChet && (ch[nid] || 0) > 0) list.push({ n: n, isPlayer: nid === 'player', slot: nid === 'player' ? run.viTri : (n.oHienTai || n.noiGap || ''), val: Math.floor(ch[nid]), unit: ' điểm CH' }); });
    } else {
      if (nv) list.push(tinhMuc(nv, true));
      Object.keys(npcs).forEach(function (nid) { var n = npcs[nid]; if (n && n.song !== false && !n.daChet && !n.chet) list.push(tinhMuc(n, false)); });
    }
    list.sort(function (a, b) { return b.val - a.val; });
    if (!list.length) { body.append(el('div', 'padding:10px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11.5px;', 'Bảng vàng hiện chưa có danh tính nào được ghi nhận.')); return; }
    var pIdx = list.findIndex(function (x) { return x.isPlayer; }), show = list.slice(0, 20).map(function (x, i) { return { it: x, rank: i + 1 }; });
    if (pIdx >= 20) show.push({ it: list[pIdx], rank: pIdx + 1, pinned: true });
    show.forEach(function (e) {
      var it = e.it, r = e.rank, med = r === 1 ? '🥇' : (r === 2 ? '🥈' : (r === 3 ? '🥉' : ('#' + r)));
      var row = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;background:' + (it.isPlayer ? '#fef3c7' : (r <= 3 ? '#fdf3ea' : '#efe6d2')) + ';border:' + (it.isPlayer ? '1.5px solid #d97706' : '1px solid #cbbd9f') + ';border-left:4px solid ' + (it.isPlayer ? '#b45309' : (r === 1 ? '#b91c1c' : (r <= 3 ? '#d97706' : '#6b5a45'))) + ';border-radius:5px;font-size:11.5px;' + (e.pinned ? 'margin-top:4px;' : ''));
      var left = el('div', 'flex:1;min-width:0;display:grid;gap:1.5px;');
      left.append(el('div', 'font-weight:700;color:' + (it.isPlayer ? '#92400e' : '#2b241d') + ';', med + (it.isPlayer ? ' [Bản Tôn] ' : ' ') + it.n.ten + (it.tuoi !== undefined ? (' (' + it.tuoi + 't)') : '') + ' · ' + tenCanhGioi(it.n.canhGioi, it.n.tieuCanhGioi)));
      if (it.sub) left.append(el('div', 'font-size:10px;color:#5c4b37;', it.sub));
      var rightB = el('div', 'display:flex;align-items:center;gap:4px;flex-shrink:0;');
      rightB.append(el('span', 'font-weight:700;color:#7a1f1a;', num(it.val) + it.unit));
      if (!it.isPlayer && it.slot && String(it.slot).indexOf('slot.') === 0) {
        var bLoc = btn('📍', function () { if (WIN) { WIN.remove(); WIN = null; } safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: it.slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: it.slot, label: it.n.ten } }; }); }); }, false);
        bLoc.style.padding = '3px 6px'; bLoc.style.fontSize = '10.5px'; rightB.append(bLoc);
      }
      row.append(left, rightB);
      body.append(row);
    });
  }
      function renderTheLucCard(body, run, fac, kind, redraw) {
    var a = fac.adm, tInfo = getTierInfo(a, fac.live), nxt = getTierList(kind)[tInfo.lv], nv = run.nhanVat || {};
    var curLt = Number(a.treasury != null ? a.treasury : (a.nganKho || 0)), curUd = Number(a.prestige != null ? a.prestige : (a.uyDanh || 0));
    var curPow = Math.max(Number(a.power) || 0, Number((fac.live && fac.live.p) || 0)), curDef = Number(a.defense) || 0, lv = tInfo.lv || 1;
    var tenThat = (fac.live && (fac.live.name || fac.live.ten)) || (fac.ov && fac.ov.name) || a.name || a.ten || (kind === 'clan' ? 'Gia Tộc' : 'Tông Môn');
    var clr = kind === 'clan' ? '#15803d' : '#5b21b6', box = el('div', 'padding:8px;background:#efe6d2;border:1.5px solid ' + clr + ';border-left:4px solid ' + clr + ';border-radius:6px;display:grid;gap:6px;');
    box.append(el('div', 'font-weight:700;color:' + clr + ';font-size:13px;', (kind === 'clan' ? '🏯 ' : '⛩️ ') + tenThat + ' (' + '★'.repeat(lv) + ') · ' + tInfo.ten));
        var isCl = kind === 'clan', stat4 = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;text-align:center;');
    [[isCl ? '👥 Nhân đinh' : '👥 Thế lực', num(curPow)], [isCl ? '🛡 Phòng hộ' : '🛡 Phòng thủ', num(curDef)], [isCl ? '🏛 Danh vọng' : '🏛 Uy danh', num(curUd)], ['💰 Ngân khố', num(curLt)]].forEach(function (st) {
      var cS = el('div', 'padding:4px 2px;background:#fffaf0;border:1px solid #cbbd9f;border-radius:5px;');
      cS.append(el('div', 'font-size:9.5px;color:#6b5a45;', st[0]), el('div', 'font-weight:700;font-size:11px;color:#2b241d;', st[1])); stat4.append(cS);
    });
    var inpTen = el('input', 'width:100%;padding:5px;border:1px solid #8c6239;border-radius:4px;background:#fffaf0;box-sizing:border-box;'); inpTen.placeholder = 'Đổi danh hiệu mới...';
      var ltTui = Number(nv.linhThach) || 0, rAct = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
    rAct.append(btn('📜 Đổi Tên', function () { TT.game.modAction(MOD_ID, 'tm_quan_tri', { kind: kind, act: 'doi_ten', tenMoi: inpTen.value }); redraw(); }, false),
      btn('💰 Nạp Kho', function () { if (ltTui <= 0) return toast('Hành trang không có linh thạch!'); moBangSoLuong('Nạp Ngân Khố (LT)', ltTui, 'Nạp', function (q) { TT.game.modAction(MOD_ID, 'tm_quan_tri', { kind: kind, act: 'nap_kho', soLt: q }); redraw(); }); }, false, ltTui <= 0),
      btn('📦 Rút Kho', function () { if (curLt <= 0) return toast('Ngân khố trống!'); moBangSoLuong('Rút Ngân Khố (LT)', curLt, 'Rút', function (q) { TT.game.modAction(MOD_ID, 'tm_quan_tri', { kind: kind, act: 'rut_kho', soLt: q }); redraw(); }); }, curLt > 0, curLt <= 0));
        box.append(stat4, inpTen, rAct);
    if (isCl) {
      var dCl = getData(run), soHv = Math.max(0, Number(dCl.hoVeGiaToc) || 0), maxHv = lv * 4;
      var boxHv = el('div', 'padding:6px 8px;background:#fffaf0;border:1px solid #cbbd9f;border-radius:5px;display:grid;gap:4px;font-size:10.5px;');
      boxHv.append(el('div', 'font-weight:700;color:#15803d;', '🛡 Hộ Vệ Gia Tộc: ' + soHv + '/' + maxHv + ' đạo (' + (soHv * 10) + ' người · +' + (soHv * 10) + ' PH · Lương: ' + num(soHv * 800) + ' LT/năm)'));
      var rHv = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
      rHv.append(
        btn('🛡 Thuê +1 Đạo (+10 PH · 1k LT)', function () { TT.game.modAction(MOD_ID, 'tm_quan_tri', { kind: 'clan', act: 'thue_ho_ve' }); redraw(); }, soHv < maxHv, soHv >= maxHv),
        btn('✖ Giải Tán', function () { TT.game.modAction(MOD_ID, 'tm_quan_tri', { kind: 'clan', act: 'giai_tan_ho_ve' }); redraw(); }, false, soHv <= 0)
      );
      boxHv.append(rHv); box.append(boxHv);
    }
    if (nxt) {
      var curCg = Number(nv.canhGioi) || 0, thieu = new Array();
      if (curLt < nxt.reqLt) thieu.push('Ngân khố (' + num(curLt) + '/' + num(nxt.reqLt) + ' LT)');
      if (curUd < nxt.reqUd) thieu.push((isCl ? 'Danh vọng' : 'Uy danh') + ' (' + curUd + '/' + nxt.reqUd + ')');
      if (curPow < nxt.reqPow) thieu.push((isCl ? 'Nhân đinh' : 'Thế lực') + ' (' + num(curPow) + '/' + num(nxt.reqPow) + ')');
      if (curDef < nxt.reqDef) thieu.push((isCl ? 'Phòng hộ' : 'Phòng thủ') + ' (' + num(curDef) + '/' + num(nxt.reqDef) + ')');
      if (curCg < nxt.reqCg) thieu.push('Tu vi (' + TEN_CG[curCg] + '/' + TEN_CG[nxt.reqCg] + ')');
      var duDk = thieu.length === 0;
      box.append(
        el('div', 'font-size:10.5px;color:#5c4b37;line-height:1.35;', '📋 Lên ' + nxt.ten.split(' · ')[1] + ': ' + num(nxt.reqLt) + ' LT · ' + nxt.reqUd + (isCl ? ' DV · ' : ' UD · ') + nxt.reqPow + (isCl ? ' NĐ · ' : ' TL · ') + nxt.reqDef + (isCl ? ' PH · ' : ' PT · ') + TEN_CG[nxt.reqCg]),
        !duDk ? el('div', 'font-size:10.5px;font-weight:700;color:#b91c1c;line-height:1.35;', '❌ Đang thiếu: ' + thieu.join(', ')) : el('div', 'font-size:10.5px;font-weight:700;color:#15803d;', '✅ Đã đạt toàn bộ điều kiện thăng phẩm!'),
        btn(duDk ? ('⬆ Thăng Phẩm (' + nxt.ten.split(' · ')[1] + ')') : ('🔒 Thiếu: ' + thieu[0]), function () { TT.game.modAction(MOD_ID, 'tm_quan_tri', { kind: kind, act: 'thang_pham' }); redraw(); }, duDk, !duDk)
      );
    }
    body.append(box);
  }
         function renderDongBoTongMonGoc(body, run, fac, redraw) {
    var ctx = safe(function () { return TT.game.readCtx(); }, null), actM = TT.core && TT.core['admin/actions'];
    var cnM = TT.core && TT.core['admin/council'], gdM = TT.core && TT.core['admin/goods'];
    var dongBoMoi = function () { var rNew = safe(function () { return TT.state().run; }, null); if (rNew) dongBoTenTongMonBanDo(rNew); };
    if (!ctx || !fac || !actM) return;
    body.append(btn('⛩️ Mở Bảng Nghị Sự · Công Trình · Kho Gốc', function () {
      if (WIN) { WIN.remove(); WIN = null; }
      safe(function () { TT.hud.setState({ adminOpen: 'sect', adminTab: 'council' }); });
    }, true));
    var cView = (cnM && cnM.councilView) ? safe(function () { return cnM.councilView(ctx, fac.id); }, null) : null;
    var openMs = (cView && Array.isArray(cView.matters)) ? cView.matters.filter(function (m) { return m && m.chosen === void 0; }) : new Array();
    if (openMs.length) {
      var bCn = el('div', 'padding:7px;background:#fef3c7;border:1.5px solid #d97706;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      bCn.append(el('div', 'font-weight:700;color:#92400e;', '📜 Nghị Sự Tông Môn Gốc (' + openMs.length + ' việc chờ duyệt):'));
      openMs.slice(0, 3).forEach(function (m) {
        bCn.append(el('div', 'font-weight:700;color:#2b241d;', '• ' + (m.title || m.text || m.id)));
        var rCh = el('div', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:4px;');
        (m.choices || new Array()).forEach(function (ch, cIdx) {
          var bC = btn(ch.label || ch.text || ('Chọn #' + (cIdx + 1)), function () {
            var cNow = safe(function () { return TT.game.readCtx(); }, ctx);
            var err = actM.doChooseMatter ? safe(function () { return actM.doChooseMatter(cNow, m.index, cIdx, false); }, 'Lỗi') : '';
            if (err && typeof err === 'string') toast('🔒 ' + err); else { dongBoMoi(); toast('📜 Đã phê duyệt nghị sự!'); }
            redraw();
          }, cIdx === 0);
          bC.style.whiteSpace = 'normal'; rCh.append(bC);
        });
        bCn.append(rCh);
      });
      body.append(bCn);
    }
        var vwM = TT.core && TT.core['admin/view'], wksM = TT.core && TT.core['admin/works'];
    var wList = (vwM && vwM.workViews) ? safe(function () { return vwM.workViews(ctx, fac.id, fac.adm); }, new Array()) : new Array();
    if (Array.isArray(wList) && wList.length) {
      var bWk = el('div', 'padding:7px;background:#f5f0ff;border:1px solid #7c3aed;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      bWk.append(el('div', 'font-weight:700;color:#5b21b6;', '🏗 Công Trình Tông Môn (' + wList.length + '):'));
      wList.forEach(function (w) {
        var isMax = w.level >= w.max, bdg = w.building ? ('Đang dựng C' + w.building.level) : ('Cấp ' + w.level + '/' + w.max);
        var lblB = w.building ? ('⏳ Xong năm ' + Math.ceil(w.building.doneYear || 0)) : (isMax ? '👑 Tối Đa' : (w.block ? ('🔒 ' + w.block) : ('⬆ ' + num(w.cost || 0) + ' LT · ' + (w.years || 1) + 'n')));
        var disB = Boolean(w.building || isMax || w.block);
        var rowW = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:4px;padding:4px 6px;background:#fffaf0;border-radius:4px;');
        rowW.append(el('span', 'font-weight:700;', (w.name || w.id) + ' (' + bdg + ')'), btn(lblB, function () {
          var cLive = safe(function () { return TT.game.readCtx({ live: true }); }, null), admL = cLive && cLive.run && cLive.run.admin && cLive.run.admin[fac.id];
          if (!admL || !wksM || typeof wksM.startBuild !== 'function') return toast('🔒 Không truy cập được dữ liệu công trình!');
          var errW = safe(function () { return wksM.startBuild(cLive, fac.id, admL, w.id, Number(cLive.run.nam || 1000)); }, 'Lỗi khởi công');
          if (errW && typeof errW === 'string') return toast('🔒 ' + errW);
          admL.nganKho = admL.treasury; dongBoTenTongMonBanDo(cLive.run);
          if (TT.game && TT.game.store && TT.game.store.setState) safe(function () { TT.game.store.setState(function (p) { return Object.assign({}, p, { run: cLive.run }); }); });
          if (TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(cLive.run); });
          toast('🏗 Đã khởi công nâng cấp ' + (w.name || w.id) + '!'); redraw();
        }, !disB, disB));
        bWk.append(rowW);
      });
      body.append(bWk);
    }
    var gList = Array.isArray(fac.adm && fac.adm.goods) ? fac.adm.goods : new Array();
    if (gdM && gList.length) {
      var bGd = el('div', 'padding:7px;background:#efe6d2;border:1px solid #b45309;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      var topG = el('div', 'display:flex;justify-content:space-between;align-items:center;', '');
      topG.append(el('span', 'font-weight:700;color:#7a1f1a;', '📦 Kho Vật Phẩm Tông Môn (' + gList.length + '):'), btn('💰 Bán Hết Kho', function () {
        var cLive = safe(function () { return TT.game.readCtx({ live: true }); }, null), fLive = cLive && cLive.run && cLive.run.admin && cLive.run.admin[fac.id];
        if (gdM.sellAllGoods && fLive) safe(function () { gdM.sellAllGoods(cLive, fLive); dongBoTenTongMonBanDo(cLive.run); toast('💰 Đã bán toàn bộ sản vật kho tông môn!'); });
        redraw();
      }, true));
      bGd.append(topG);
      gList.slice(0, 5).forEach(function (gIt, gIdx) {
        var dfG = TT.content && TT.content.items && TT.content.items.get(gIt.id || gIt.item);
        var rG = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:3px 6px;background:#fffaf0;border-radius:4px;');
        rG.append(el('span', '', ((dfG && dfG.ten) || gIt.id || 'Sản vật') + ' ×' + (gIt.count || gIt.so || 1)), btn('📦 Lấy', function () {
          var cNow = safe(function () { return TT.game.readCtx(); }, ctx);
          var errG = actM.doTakeGoods ? safe(function () { return actM.doTakeGoods(cNow, gIdx, false); }, 'Lỗi') : '';
          if (errG && typeof errG === 'string') toast('🔒 ' + errG); else { dongBoMoi(); toast('📦 Đã lĩnh vật phẩm từ kho tông môn!'); }
          redraw();
        }, false));
        bGd.append(rG);
      });
      body.append(bGd);
    }
  }
     function renderTongMonTab(body, run, redraw) {
    var fac = getMySect(run), d = getData(run);
    if (!fac) {
      body.append(el('div', 'padding:12px;background:#efe6d2;border-radius:6px;text-align:center;', 'Chưa lập Tông Môn. Hãy tới núi/linh mạch vô chủ (xem tại [📦 Bảo Khố → Địa Mạch]) rồi chọn Khai phủ → Chính sự để lập phái.'));
      return;
    }
    var a = fac.adm, tInfo = getTierInfo(a, fac.live), curLt = Number(a.treasury != null ? a.treasury : (a.nganKho || 0));
    if (['dd', 'ns', 'sk'].indexOf(CFG.tmSub) === -1) CFG.tmSub = 'dd';
    var subBar = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
    [['dd', 'Điện Đường'], ['ns', 'Nhân Sự & Phân Đà'], ['sk', 'Đại Hội & Bí Cảnh']].forEach(function (s) {
      var sb = btn(s[1], function () { CFG.tmSub = s[0]; saveCfg(); redraw(); }, CFG.tmSub === s[0]); sb.style.padding = '5px 2px'; sb.style.fontSize = '10.5px'; subBar.append(sb);
    });
    body.append(subBar);
        if (CFG.tmSub === 'dd') {
      renderHeThongCoTruyenBox(body, run, redraw);
      renderTheLucCard(body, run, fac, 'sect', redraw);
      renderDongBoTongMonGoc(body, run, fac, redraw);
            if (d.tauChuongKhan) {
        var bTc = el('div', 'padding:7px;background:#fef2f2;border:1.5px solid #dc2626;border-radius:6px;display:grid;gap:4px;');
        bTc.append(el('div', 'font-weight:700;color:#b91c1c;', '🚨 TẤU CHƯƠNG KHẨN: ' + d.tauChuongKhan.tieuDe),
          btn('⚔ Bảo Vệ (-8 UD · +3k LT)', function () { TT.game.modAction(MOD_ID, 'tm_tau_khan', { chon: 'bao_ve' }); redraw(); }, true),
          btn('⚖ Trục Xuất (+10 UD)', function () { TT.game.modAction(MOD_ID, 'tm_tau_khan', { chon: 'truc_xuat' }); redraw(); }, false),
          btn('💰 Hòa Giải (-2k LT · +3 UD)', function () { if (curLt < 2000) return toast('Thiếu 2.000 LT!'); TT.game.modAction(MOD_ID, 'tm_tau_khan', { chon: 'hoa_giai' }); redraw(); }, false),
          btn('✖ Bỏ Qua Tấu Chương', function () { TT.game.modAction(MOD_ID, 'tm_tau_khan', { chon: 'bo_qua' }); redraw(); }, false));
        body.append(bTc);
      }
      return;
    }
    if (CFG.tmSub === 'ns') {
      var sSlNs = (fac.live && fac.live.slot) || a.slot || run.viTri, seats = (run.factionSeats && (run.factionSeats[fac.id] || run.factionSeats[sSlNs])) || {};
      var soEld = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && seats[k]; }).length, soCore = Object.keys(seats).filter(function (k) { return k.indexOf('core_disciple.') === 0 && seats[k]; }).length;
      var seatMapNs = {}; Object.keys(seats).forEach(function (sk) { if (typeof seats[sk] === 'string') seatMapNs[seats[sk]] = sk; });
      var pIdNs = (fac.ov && fac.ov.id) || fac.id, seenNs = new Set(), dsNs = [];
      layDanhSachNPC(run, 'gia_toc').forEach(function (x) { seenNs.add(x.key); dsNs.push(x); });
      Object.keys(run.npc || {}).forEach(function (nid) { var n = run.npc[nid]; if (!seenNs.has(nid) && n && n.song !== false && !n.daChet && (seatMapNs[nid] || n.theLuc === pIdNs || n.theLuc === fac.id)) { seenNs.add(nid); dsNs.push({ key: nid, npc: n }); } });
            var sel = el('select', 'width:100%;padding:5px;border:1px solid #6b5a45;border-radius:5px;background:#fffaf0;color:#2b241d;font-weight:600;font-size:11.5px;'); sel.append(el('option', '', '-- Chọn đệ tử tông môn (' + dsNs.length + ') --'));
      dsNs.forEach(function (it) { var sk = seatMapNs[it.key] || '', cv = sk.indexOf('elder.') === 0 ? ' [Trưởng lão]' : (sk.indexOf('core_disciple.') === 0 ? ' [Đại đệ tử]' : ''); var o = el('option', '', it.npc.ten + cv + ' (' + tenCanhGioi(it.npc.canhGioi, it.npc.tieuCanhGioi) + ')'); o.value = it.key; sel.append(o); });
      sel.value = selDoDeTm; sel.onchange = function () { selDoDeTm = sel.value; };
      var rNs = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rNs.append(btn('👑 Trưởng Lão (' + soEld + '/' + tInfo.maxElders + ')', function () { if (!selDoDeTm) return toast('Chọn đệ tử!'); TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'bo_nhiem', npcKey: selDoDeTm, chuc: 'truong_lao' }); redraw(); }, true),
        btn('⚔ Đại Đệ Tử (' + soCore + '/' + tInfo.maxCore + ')', function () { if (!selDoDeTm) return toast('Chọn đệ tử!'); TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'bo_nhiem', npcKey: selDoDeTm, chuc: 'dai_de_tu' }); redraw(); }, false),
        btn('🔏 Ấn Tạm Quyền', function () { if (!selDoDeTm) return toast('Chọn đệ tử!'); TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'tam_quyen', npcKey: selDoDeTm }); redraw(); }, false),
        btn('✖ Bãi Nhiệm', function () { if (!selDoDeTm) return toast('Chọn đệ tử!'); TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'bo_nhiem', npcKey: selDoDeTm, chuc: '' }); redraw(); }, false));
      var pdList = Array.isArray(d.phanDaList) ? d.phanDaList : new Array(), maxPd = (new Array(0, 0, 1, 2, 3, 5))[tInfo.lv || 1] || 0;
      var rGom = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rGom.append(btn('👶 Đưa Người Thân Nhập Môn', function () { TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'chieu_mo_nguoi_than' }); redraw(); }, true),
        btn('🏯 Triệu Hồi Đệ Tử Về Tông', function () { TT.game.modAction(MOD_ID, 'tm_nhan_su', { act: 'trieu_hoi_de_tu' }); redraw(); }, false));
      body.append(sel, rNs, rGom,
        btn('⛩️ Lập Phân Đà (' + pdList.length + '/' + maxPd + ' · 5.000 LT)', function () { if (!selDoDeTm) return toast('Chọn đệ tử ≥ Kết Đan!'); TT.game.modAction(MOD_ID, 'tm_phan_da', { act: 'lap', npcKey: selDoDeTm }); redraw(); }, pdList.length < maxPd, pdList.length >= maxPd));
      if (pdList.length) body.append(el('div', 'font-weight:700;color:#5b21b6;font-size:11.5px;', '⛩️ Danh Sách Phân Đà Trực Thuộc (' + pdList.length + '/' + maxPd + '):'));
      pdList.forEach(function (pd) {
        var dcNpc = pd.daChuId && run.npc && run.npc[pd.daChuId];
        var tenDc = dcNpc ? (dcNpc.ten + ' (' + tenCanhGioi(dcNpc.canhGioi, dcNpc.tieuCanhGioi) + ')') : 'Khuyết Đà Chủ';
        var cgDc = (dcNpc && dcNpc.song !== false) ? (Number(dcNpc.canhGioi) || 3) : 3;
        var cong5n = (pd.cap || 1) * 300 + Math.max(0, cgDc - 2) * 150;
        var cPd = el('div', 'padding:7px 8px;background:#efe6d2;border:1px solid #cbbd9f;border-left:4px solid #5b21b6;border-radius:6px;display:grid;gap:4px;font-size:11px;');
        cPd.append(
          el('div', 'font-weight:700;color:#5b21b6;font-size:11.5px;', '⛩️ ' + pd.ten + ' (' + (pd.cap || 1) + '★) · 📍 ' + tenDiaDanh(run, pd.slot)),
          el('div', 'color:#2b241d;font-weight:600;', '🧙 Đà Chủ: ' + tenDc + (pd.namLap ? (' · Lập năm ' + pd.namLap) : '')),
          el('div', 'color:#5c4b37;font-size:10.5px;', '👥 Đệ tử: ' + (pd.deTu || 8) + ' · 🏛 Uy danh: ' + (pd.uyDanh || 20) + ' · 💰 Cống nạp: +' + num(cong5n) + ' LT/5 năm')
        );
        var rBtnPd = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
        rBtnPd.append(
          btn('🎁 Ban Thưởng 1.000 LT (+UD & Đệ tử)', function () { TT.game.modAction(MOD_ID, 'tm_phan_da', { act: 'ban_thuong', pdId: pd.id }); redraw(); }, false),
          btn('📍 Đi Tới', function () {
            if (!pd.slot || String(pd.slot).indexOf('slot.') !== 0) return toast('Chưa rõ tọa độ phân đà!');
            if (WIN) { WIN.remove(); WIN = null; }
            safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: pd.slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: pd.slot, label: '⛩️ ' + pd.ten } }; }); });
          }, true)
        );
        cPd.append(rBtnPd);
        body.append(cPd);
      });
      quetThienTaiXuatThe(run).nhanTai.slice(0, 6).forEach(function (it) {
        var rNt = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:5px 7px;background:#fffaf0;border-left:3px solid #b45309;border-radius:5px;font-size:11px;');
        rNt.append(el('span', '', '🌟 ' + it.npc.ten + ' (' + tenCanhGioi(it.npc.canhGioi, it.npc.tieuCanhGioi) + ')'), btn('📜 Du Thuyết', function () { moHopThoaiChieuDu(run, it, redraw); }, true));
        body.append(rNt);
      });
      return;
    }
    dongBoGhiDanhVanTong(run, Math.floor(Number(run.nam || 1000)));
    var coBc = Array.isArray(d.biCanhTop3) && d.biCanhTop3.length > 0, namNow = Math.floor(Number(run.nam || 1000)), dangDh = Boolean(d.daiHoi && d.daiHoi.kind !== 'chieu_hien');
    var choTd = d.lastTuyenDo ? Math.max(0, 10 - (namNow - d.lastTuyenDo)) : 0, choDb = d.lastDaiBi ? Math.max(0, 10 - (namNow - d.lastDaiBi)) : 0;
    if (!dangDh && !coBc) {
      var rSk = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rSk.append(btn(choTd > 0 ? ('⏳ Tuyển Đồ (' + choTd + 'n)') : '🏮 Tuyển Đồ (1k LT)', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'tuyen_do' }); redraw(); }, choTd === 0, choTd > 0),
        btn(choDb > 0 ? ('⏳ Đại Bỉ (' + choDb + 'n)') : '⚔ Đại Bỉ Tông Môn', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'dai_bi' }); redraw(); }, false, choDb > 0));
      body.append(rSk);
    }
    if (coBc && !dangDh) body.append(btn('🌌 Khai Mở Bí Cảnh Tông Môn (10 Năm)', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'bi_canh' }); redraw(); }, true));
    if (dangDh) {
      var dh = d.daiHoi;
      body.append(btn(dh.step < 3 ? '▶ Tiếp Tục Vòng Khảo Hạch (' + (dh.step + 1) + '/3)' : '🔔 Bế Mạc Đại Hội Tuyển Đồ', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: dh.step < 3 ? 'vong_dh' : 'be_mac_dh' }); redraw(); }, true));
    }
        quetVanTongDaiHoi(run).forEach(function (b) {
      var allDk = Array.from(new Set(b.liveIds.concat(b.preIds))), pId = (fac.ov && fac.ov.id) || fac.id;
      var dsUngVien = Object.keys(run.npc || {}).filter(function (id) { var n = run.npc[id]; return n && n.song !== false && !n.daChet && Number(n.canhGioi) === b.cg && allDk.indexOf(id) === -1 && (n.theLuc === pId || n.theLuc === fac.id || ['dao_lu', 'con', 'con_cai', 'chau', 'do_de', 'de_tu'].indexOf(n.danhPhan) !== -1); });
      var cB = el('div', 'padding:6px 8px;background:#efe6d2;border-left:3.5px solid #b45309;border-radius:5px;font-size:11px;display:grid;gap:4px;');
      var topR = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:4px;');
      topR.append(el('span', 'font-weight:700;color:#7a1f1a;', '🏆 Vạn Tông · ' + b.tenBang + ' (' + allDk.length + '/3)' + (b.isOpen ? ' [ĐANG MỞ]' : ' [Năm ' + b.startYear + ']')),
        btn(dsUngVien.length && allDk.length < 3 ? ('+ Cử ' + run.npc[dsUngVien[0]].ten) : (allDk.length >= 3 ? 'Đủ 3/3' : 'Trống'), function () { if (dsUngVien.length) { TT.game.modAction(MOD_ID, 'tm_van_tong_dk', { cg: b.cg, npcKey: dsUngVien[0] }); redraw(); } }, Boolean(dsUngVien.length && allDk.length < 3), !dsUngVien.length || allDk.length >= 3));
      cB.append(topR);
      allDk.forEach(function (nid) { var rDk = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:3px 6px;background:#fffaf0;border-radius:4px;font-size:10.5px;'); rDk.append(el('span', '', '• ' + ((run.npc[nid] && run.npc[nid].ten) || nid)), btn('✖ Rút', function () { TT.game.modAction(MOD_ID, 'tm_van_tong_dk', { cg: b.cg, npcKey: nid, act: 'huy' }); redraw(); }, false)); cB.append(rDk); });
            var wList = (run.grandTournamentWinners && Array.isArray(run.grandTournamentWinners[b.cg])) ? run.grandTournamentWinners[b.cg] : new Array();
      if (wList.length) {
        var lastW = wList[wList.length - 1], nW = lastW.npcId && run.npc && run.npc[lastW.npcId];
        cB.append(el('div', 'font-size:10px;color:#15803d;font-weight:700;', '🥇 Quán Quân gần nhất (Năm ' + lastW.year + '): ' + (lastW.name || '?') + (nW && nW.theLuc ? (' · ' + tenTheLucNpc(run, nW.theLuc)) : '') + (lastW.host ? (' · 📍 ' + tenDiaDanh(run, lastW.host)) : '')));
      }
      body.append(cB);
    });
    (d.suKien || []).slice(0, 10).forEach(function (ev) { body.append(el('div', 'padding:5px 7px;background:#fffaf0;border-left:3px solid #5b21b6;border-radius:4px;font-size:10.5px;', 'Năm ' + ev.nam + ': ' + (ev.text || ''))); });
  }
  function boSungGiaoDienGiaToc(body, run, redraw, d, boDau) {
    if (CFG.gtSub === 'ct') {
      if (d.thaiKy) body.append(el('div', 'padding:8px;background:#fef2f2;border:1px solid #fecaca;border-radius:6px;', '🤰 Đang hoài thai (' + (d.thaiKy.thang || 1) + '/10 tháng) cùng ' + d.thaiKy.tenCha), btn('🤰 Dưỡng Thai (+1 Tháng)', function () { TT.game.modAction(MOD_ID, 'gt_cau_tu', { act: 'duong_thai' }); redraw(); }, true));
      var rR = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;'); [100, 75, 50, 25].forEach(function (pct) { rR.append(btn('Tỷ lệ ' + pct + '%', function () { CFG.tyLeCauTu = pct; saveCfg(); redraw(); }, (Number(CFG.tyLeCauTu) || 100) === pct)); });
            var tuDoCt = Boolean(CFG.tienDuyenTuDo), nvCt = run.nhanVat || {};
      var dsDl = layDanhSachNPC(run, 'dao_lu').filter(function (u) { return tuDoCt || u.npc.gioiTinh !== nvCt.gioiTinh; });
      var inpCt = el('input', 'width:100%;padding:6px;border:1px solid #8c6239;border-radius:5px;background:#fffaf0;box-sizing:border-box;'); inpCt.placeholder = '🔍 Nhập tên đạo lữ tìm kiếm (' + dsDl.length + ')...';
      var sugCt = el('div', 'max-height:110px;overflow-y:auto;border:1px solid #8c6239;border-radius:5px;background:#fffaf0;display:none;');
            var veCt = function (q) {
        sugCt.innerHTML = ''; var kw = boDau(q).trim(), loc = dsDl.filter(function (u) { return !kw || boDau(u.npc.ten).indexOf(kw) !== -1; }).slice(0, 12);
        var namCt = Math.floor(Number(run.nam || 1000)), pList = (run.family && Array.isArray(run.family.pending)) ? run.family.pending : [];
        sugCt.style.display = loc.length ? 'block' : 'none';
        loc.forEach(function (u) {
          var isThai = pList.some(function (x) { return x && x.partner === u.key; });
          var daCt = d.lastCauTuYear && d.lastCauTuYear[u.key] === namCt;
          var tag = isThai ? ' [🤰 Đang thai]' : (daCt ? ' [✓ Đã cầu tự năm nay]' : '');
          var ic = u.npc.gioiTinh === 'nu' ? '♀' : '♂', lbl = ic + ' ' + u.npc.ten + ' · ' + tenCanhGioi(u.npc.canhGioi, u.npc.tieuCanhGioi) + ' (' + Math.round(u.npc.haoCam || 0) + '♥)' + tag;
          var r = el('div', 'padding:6px 8px;border-bottom:1px solid #e6d5bc;font-size:11px;cursor:pointer;' + ((isThai || daCt) ? 'opacity:.6;' : ''), lbl);
          r.onclick = function () { selDaoLuCt = u.key; inpCt.value = lbl; sugCt.style.display = 'none'; }; sugCt.append(r);
        });
      };
      inpCt.onfocus = function () { veCt(inpCt.value); }; inpCt.oninput = function () { selDaoLuCt = ''; veCt(inpCt.value); };

            body.append(rR, inpCt, sugCt, btn('✨ Song Tu Cầu Tự (' + (CFG.tyLeCauTu || 100) + '%)', function () { if (!selDaoLuCt) return toast('Chọn đạo lữ trước!'); TT.game.modAction(MOD_ID, 'gt_cau_tu', { daoLuKey: selDaoLuCt }); redraw(); }, true));
      var pend = (run.family && Array.isArray(run.family.pending)) ? run.family.pending : [];
      if (pend.length) {
        body.append(el('div', 'font-weight:700;color:#7a1f1a;font-size:11.5px;margin-top:2px;', '🤰 Danh Sách Đang Hoài Thai (' + pend.length + '):'));
        pend.forEach(function (pd) {
          var pNpc = pd && pd.partner && run.npc && run.npc[pd.partner];
          var conThang = pd && typeof pd.due === 'number' ? Math.max(0, Math.ceil((pd.due - Number(run.nam || 1000)) * 12)) : 0;
          var rPd = el('div', 'padding:6px 8px;background:#fdf3ea;border:1px solid #cbbd9f;border-left:4px solid #b91c1c;border-radius:6px;font-size:11px;display:flex;justify-content:space-between;align-items:center;');
          rPd.append(el('span', 'font-weight:700;color:#2b241d;', '🤰 ' + ((pNpc && pNpc.ten) || 'Đạo lữ') + (pNpc ? (' · ' + tenCanhGioi(pNpc.canhGioi, pNpc.tieuCanhGioi)) : '')), el('span', 'font-weight:700;color:#b91c1c;', conThang > 0 ? ('Còn ~' + conThang + ' tháng sinh') : 'Sắp giáng thế'));
          body.append(rPd);
        });
      }
                        } else if (CFG.gtSub === 'gp') {
      var gpSub = CFG.gpSub || 'cay';
            if (gpSub === 'hd') {
        var coClan = Object.keys(run.admin || {}).some(function (k) { var v = run.admin[k]; return v && v.kind === 'clan' && (v.role === 'head' || v.role === 'ancestor' || v.isPlayer); });
        var namCh = Math.floor(Number(run.nam || 1000)), choCh = d.lastChieuHien ? Math.max(0, 10 - (namCh - d.lastChieuHien)) : 0, dangCh = Boolean(d.daiHoi && d.daiHoi.kind === 'chieu_hien');
        if (coClan && !dangCh) body.append(btn(choCh > 0 ? ('⏳ Đại Hội Chiêu Hiền (Còn ' + choCh + ' năm)') : '🏮 Khai Mở Đại Hội Chiêu Hiền (1.000 LT)', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'chieu_hien' }); redraw(); }, choCh === 0, choCh > 0));
        if (dangCh) {
          var dhC = d.daiHoi, bCh = el('div', 'padding:7px;background:#eefbf3;border:1.5px solid #15803d;border-radius:6px;display:grid;gap:4px;');
          (dhC.log || new Array()).forEach(function (l) { bCh.append(el('div', 'font-size:11px;line-height:1.35;', l)); });
          if (dhC.step >= 3 && Array.isArray(dhC.recruited) && dhC.recruited.length) {
            bCh.append(el('div', 'font-weight:700;color:#15803d;font-size:11px;margin-top:2px;', '📜 Danh sách Môn Khách mới đầu quân (Tùy chọn nhận đồ đệ):'));
            dhC.recruited.forEach(function (nid) {
              var nd = run.npc && run.npc[nid]; if (!nd) return;
              var daNhan = Array.isArray(dhC.pickedDisciples) && dhC.pickedDisciples.indexOf(nid) !== -1;
              var rPick = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:4px;padding:4px 6px;background:#fffaf0;border:1px solid #cbbd9f;border-radius:4px;font-size:11px;');
              rPick.append(el('span', 'font-weight:700;', nd.ten + ' · ' + tenCanhGioi(nd.canhGioi, nd.tieuCanhGioi)), btn(daNhan ? '✔ Đã Nhận Đồ Đệ' : '🎓 Nhận Đồ Đệ', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'nhan_do_de', npcKey: nid }); redraw(); }, !daNhan, daNhan));
              bCh.append(rPick);
            });
          }
          bCh.append(dhC.step < 3 ? btn(dhC.step === 0 ? '📜 Vòng 1: Xét Lai Lịch' : (dhC.step === 1 ? '🍶 Vòng 2: Luận Đạo Thử Tài' : '🤝 Vòng 3: Yến Tiệc Kết Giao'), function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'vong_dh' }); redraw(); }, true) : btn('🔔 Bế Mạc Đại Hội Chiêu Hiền (Khắc Ghi Biên Niên)', function () { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'be_mac_dh' }); redraw(); }, true));
          if (dhC.step === 2 && dhC.candidates.length >= 2) bCh.append(btn('👁 Quan Chiến Luận Đạo', function () { moQuanChienNpc(run.npc[dhC.candidates[0]], run.npc[dhC.candidates[1]], 'LUẬN ĐẠO CHIÊU HIỀN'); }, false));
          body.append(bCh);
        }
        return;
      }
                  if (gpSub === 'cay') {
        if (!d.giaPhaMod) d.giaPhaMod = run.giaPhaMod || { doiHienTai: 1, lichSuToTien: [] };
        if (run.giaPhaMod) delete run.giaPhaMod;
        var dsCon = layDanhSachNPC(run, 'con_chau'), gpMod = d.giaPhaMod, toTien = gpMod.lichSuToTien || [], npcs = run.npc || {}, nvCur = run.nhanVat || {};
                body.append(tipBox('Gia Phả Bản Gia: Lưu giữ huyết mạch qua các thế hệ con cháu.'));
        var rGp = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;'); rGp.append(btn(d.tuDongSinh ? '✔ Tự Sinh: BẬT' : '✖ Tự Sinh: TẮT', function () { TT.game.modAction(MOD_ID, 'gt_gia_pha', { act: 'toggle_auto' }); redraw(); }, d.tuDongSinh), btn('🍵 Thúc Giục Khai Chi', function () { TT.game.modAction(MOD_ID, 'gt_gia_pha', { act: 'khai_chi' }); redraw(); }, false));
        var wrap = el('div', 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;background:#efe6d2;border-radius:8px;border:1px solid #cbbd9f;');
        var mkCard = function (title, sub, active, ptTag) {
          var c = el('div', 'min-w:155px;max-width:240px;flex-shrink:0;padding:6px 10px;background:' + (active ? 'linear-gradient(180deg,#fdf6e7,#e8d5b0)' : '#fffaf0') + ';border:' + (active ? '2px solid #7a1f1a' : '1.5px solid #8a5a2b') + ';border-radius:8px;text-align:center;box-shadow:0 2px 5px rgba(0,0,0,.1);');
          c.append(el('div', 'font-weight:700;font-size:11.5px;color:#7a1f1a;', title), el('div', 'font-size:10px;color:#5c4b37;margin-top:2px;', sub));
          if (ptTag) c.append(el('div', 'font-size:9.5px;font-weight:700;color:#15803d;margin-top:2px;', '🏯 ' + ptTag));
          return c;
        };
        var doiNay = Number(gpMod.doiHienTai) || (toTien.length + 1);
        vaLichSuToTien(gpMod, nvCur.ten);
        var chaMe = function (i, tenMinh) {
          var p = toTien[i - 1], cha = (p && p.chaTen) || '', me = (p && p.meTen) || '';
          if (cha === 'Chưa rõ') cha = ''; if (me === 'Chưa rõ') me = '';
          if (cha === tenMinh) cha = ''; if (me === tenMinh) me = '';
          if (cha && cha === me) { if (p && laNu(p.gioiTinh)) cha = ''; else me = ''; }
          if (p && p.ten && p.ten !== 'Chưa rõ' && p.ten !== tenMinh && p.ten !== cha && p.ten !== me) { if (laNu(p.gioiTinh)) { if (!me) me = p.ten; } else if (!cha) cha = p.ten; }
          return { cha: cha || 'Chưa rõ', me: me || 'Chưa rõ' };
        };
        toTien.forEach(function (lt, idx) {
          if (idx > 0) wrap.append(el('div', 'width:2px;height:10px;background:#8a5a2b;', ''));
          var dSo = lt.doi || (idx + 1), lbl = dSo === 1 ? ('👑 ' + lt.ten + ' (Lão Tổ · Đời 1)') : ('👑 ' + lt.ten + ' (Gia Chủ · Đời ' + dSo + ')');
          wrap.append(mkCard(lbl, dSo === 1 ? ('Tu vi: ' + (lt.canhGioi || 'Phàm Nhân')) : ('Cha: ' + chaMe(idx, lt.ten).cha + ' · Mẹ: ' + chaMe(idx, lt.ten).me), false));
          var hdLt = Array.isArray(lt.huynhDe) ? lt.huynhDe : [];
          if (hdLt.length) {
            wrap.append(el('div', 'width:2px;height:10px;background:#8a5a2b;', ''), el('div', 'padding:2px 10px;background:#7a1f1a;color:#fef3c7;border-radius:99px;font-size:10px;font-weight:700;', 'Huynh Đệ Đời ' + dSo + ' (' + hdLt.length + ')'));
            var rowLt = el('div', 'width:100%;display:flex;gap:6px;overflow-x:auto;padding:4px 2px;justify-content:' + (hdLt.length <= 2 ? 'center' : 'flex-start') + ';');
                        hdLt.forEach(function (h) {
              var n = npcs[h.id] || h, khuat = !npcs[h.id] || n.song === false || Boolean(n.daChet) || Boolean(n.chet);
              var prevLt = toTien[idx - 1], psH = Array.isArray(n.parents) ? n.parents : [];
              var meRieng = psH.map(function (pid) { return pid !== 'player' && npcs[pid]; }).find(function (pn) { return pn && laNu(pn.gioiTinh); });
              var chaRieng = psH.map(function (pid) { return pid !== 'player' && npcs[pid]; }).find(function (pn) { return pn && !laNu(pn.gioiTinh); });
              var hCha = n._chaTen || h.chaTen || (chaRieng && chaRieng.ten) || (prevLt && prevLt.ten) || 'Chưa rõ';
              var hMe = n._meTen || h.meTen || (meRieng && meRieng.ten) || (prevLt && prevLt.meTen) || 'Chưa rõ';
              var c = mkCard((n.gioiTinh === 'nu' ? '♀ ' : '♂ ') + (n.ten || '?') + (khuat ? '' : ' (' + tinhTuoiNpc(run, n) + 't)'), tenCanhGioi(n.canhGioi, n.tieuCanhGioi) + ' · Cha: ' + hCha + ' · Mẹ: ' + hMe, false);
              if (khuat) { c.style.cssText += ';border:2px solid #9ca3af;background:#f3f4f6;opacity:.6;'; c.insertBefore(el('div', 'font-size:10px;font-weight:700;color:#6b7280;', '[Đã khuất]'), c.firstChild); }
              rowLt.append(c);
            });
            wrap.append(rowLt);
          }
        });
        if (toTien.length) wrap.append(el('div', 'width:2px;height:10px;background:#8a5a2b;', ''), el('div', 'padding:2px 10px;background:#7a1f1a;color:#fef3c7;border-radius:99px;font-size:10px;font-weight:700;', 'Đời ' + doiNay + ' · Gia Chủ Đương Nhiệm'));
        var lastLt = toTien[toTien.length - 1], curRole = doiNay === 1 ? 'Lão Tổ · Đời 1' : ('Gia Chủ · Đời ' + doiNay);
        wrap.append(mkCard('👑 ' + (nvCur.ten || 'Đạo Hữu') + ' (' + curRole + ')', lastLt ? ('Cha: ' + chaMe(toTien.length, nvCur.ten).cha + ' · Mẹ: ' + chaMe(toTien.length, nvCur.ten).me) : ('Tu vi: ' + tenCanhGioi(nvCur.canhGioi, nvCur.tieuCanhGioi)), true));
        var tenP = function (id) { return !id ? 'Chưa rõ' : (id === 'player' ? (nvCur.ten || 'Lão Tổ') : ((npcs[id] && npcs[id].ten) || id)); };
        var dsHd = Object.keys(npcs).map(function (k) { return npcs[k]; }).filter(function (n) { return n && (n._doiGiaPha != null ? Number(n._doiGiaPha) === doiNay : n._huynhDe); });
        if (dsHd.length) {
          wrap.append(el('div', 'width:2px;height:10px;background:#8a5a2b;', ''), el('div', 'padding:2px 10px;background:#7a1f1a;color:#fef3c7;border-radius:99px;font-size:10px;font-weight:700;', 'Đời ' + doiNay + ' · Huynh Đệ Cùng Đời (' + dsHd.length + ')'));
          var rowHd = el('div', 'width:100%;display:flex;gap:6px;overflow-x:auto;padding:4px 2px;justify-content:' + (dsHd.length <= 2 ? 'center' : 'flex-start') + ';');
          dsHd.forEach(function (n) {
            var khuat = n.song === false || Boolean(n.daChet) || Boolean(n.chet), ps = Array.isArray(n.parents) ? n.parents : [n.cha, n.me].filter(Boolean), cha = n._chaTen || '', me = n._meTen || '', pt = (d.phanTocList || []).find(function (x) { return x.id === n._phanTocId; });
            if (!cha && !me) {
              var ccmHd = xepChaMe(ps.map(function (pid) {
                if (pid === 'player' && lastLt) return { ten: lastLt.ten, nu: laNu(lastLt.gioiTinh) };
                var pn = pid === 'player' ? nvCur : npcs[pid];
                return pn ? { ten: tenP(pid), nu: laNu(pn.gioiTinh) } : null;
              }), n.ten);
              cha = ccmHd.cha || (lastLt ? chaMe(toTien.length, nvCur.ten).cha : '');
              me = ccmHd.me || (lastLt ? chaMe(toTien.length, nvCur.ten).me : '');
            }
            var c = mkCard((n.gioiTinh === 'nu' ? '♀ ' : '♂ ') + n.ten + (khuat ? '' : ' (' + tinhTuoiNpc(run, n) + 't)'), tenCanhGioi(n.canhGioi, n.tieuCanhGioi) + ' · Cha: ' + (cha || 'Chưa rõ') + ' · Mẹ: ' + (me || 'Chưa rõ'), false, pt ? pt.ten : '');
            if (khuat) { c.style.cssText += ';border:2px solid #9ca3af;background:#f3f4f6;opacity:.6;'; c.insertBefore(el('div', 'font-size:10px;font-weight:700;color:#6b7280;', '[Đã khuất]'), c.firstChild); }
            rowHd.append(c);
          });
          wrap.append(rowHd);
        }
                var nhomDoi = {};
        dsCon.forEach(function (it) {
          var g = Math.max(1, Number(it.npc.generation) || (it.npc.danhPhan === 'chau' ? 2 : 1));
          (nhomDoi[g] = nhomDoi[g] || new Array()).push(it);
        });
        Object.keys(nhomDoi).map(Number).sort(function (a, b) { return a - b; }).forEach(function (gSo) {
          var arrG = nhomDoi[gSo], nhan = gSo === 1 ? 'Con' : (gSo === 2 ? 'Cháu' : ('Chắt Đời ' + (doiNay + gSo)));
          wrap.append(el('div', 'width:2px;height:10px;background:#8a5a2b;', ''), el('div', 'padding:2px 10px;background:#7a1f1a;color:#fef3c7;border-radius:99px;font-size:10px;font-weight:700;', 'Đời ' + (doiNay + gSo) + ' · ' + nhan + ' (' + arrG.length + ')'));
          var row = el('div', 'width:100%;display:flex;gap:6px;overflow-x:auto;padding:4px 2px;justify-content:' + (arrG.length <= 2 ? 'center' : 'flex-start') + ';');
          arrG.forEach(function (it) {
            var n = it.npc, ps = Array.isArray(n.parents) ? n.parents : new Array(n.cha, n.me).filter(Boolean), cha = '', me = '', pt = (d.phanTocList || new Array()).find(function (x) { return x.id === n._phanTocId; });
            ps.forEach(function (pid) { var gt = pid === 'player' ? nvCur.gioiTinh : (npcs[pid] && npcs[pid].gioiTinh); if (gt === 'nu' && !me) me = tenP(pid); else if (!cha) cha = tenP(pid); else if (!me) me = tenP(pid); });
            row.append(mkCard((n.gioiTinh === 'nu' ? '♀ ' : '♂ ') + n.ten + ' (' + tinhTuoiNpc(run, n) + 't)', tenCanhGioi(n.canhGioi, n.tieuCanhGioi) + ' · Cha: ' + (cha || 'Chưa rõ') + ' · Mẹ: ' + (me || 'Chưa rõ'), false, pt ? pt.ten : ''));
          });
          wrap.append(row);
        });
        body.append(rGp, wrap);
            } else {
                dongBoPhanTocBanDo(run, d);
        var namNow = Math.floor(Number(run.nam || 1000)), choDh = d.lastDhToc ? Math.max(0, 10 - (namNow - d.lastDhToc)) : 0;
        body.append(btn(choDh > 0 ? ('⏳ Đại Hội Tông Tộc (Còn ' + choDh + ' năm)') : '🏆 Khai Mở Đại Hội Tông Tộc (10 Năm)', function () { TT.game.modAction(MOD_ID, 'gt_phan_toc', { act: 'dai_hoi_toc' }); redraw(); }, choDh === 0, choDh > 0));
        var topPts = (d.phanTocList || []).slice().sort(function (a, b) { return tinhDiemPhanToc(run, b) - tinhDiemPhanToc(run, a); });
                if (topPts.length) {
          body.append(el('div', 'font-weight:700;color:#b45309;font-size:11.5px;', '🏆 Top 3 Phân Tộc Cường Thịnh Nhất (' + topPts.length + ' chi):'));
          topPts.slice(0, 3).forEach(function (pt, idx) { body.append(taoThePhanToc(run, pt, idx, redraw)); });
                    if (topPts.length > 3) body.append(btn('📜 Xem Tất Cả ' + topPts.length + ' Phân Tộc Tại Bảng Xếp Hạng →', function () { CFG.mainTab = 'thien_ha'; CFG.thSub = 'bxh'; CFG.bxhMode = 'phan_toc'; saveCfg(); redraw(); }, false));
        }
        body.append(tipBox('Điều kiện lập Phân Tộc: ① Tuổi > 40 · ② Tu vi ≥ Luyện Khí (CG1) · ③ Nữ tu bắt buộc có Đạo Lữ · ④ Mỗi Kinh đô/Thành/Trấn/Phường thị tối đa 1 chi & mỗi đường huyết thống chỉ phân nhánh 1 lần.'));
        var selPt = el('select', 'width:100%;padding:5px;border:1px solid #8c6239;background:#fffaf0;font-size:11px;'); selPt.append(el('option', '', '-- Chọn con cháu lập Phân Tộc --'));
        layDanhSachNPC(run, 'con_chau').forEach(function (it) { var err = kiemTraDieuKienPhanToc(run, it.key), o = el('option', '', (err ? '🔒 ' : '✦ ') + it.npc.ten + ' (' + tinhTuoiNpc(run, it.npc) + 't · CG' + (it.npc.canhGioi || 0) + ')' + (err ? (' — ' + err) : '')); o.value = it.key; selPt.append(o); });
        var dsThanh = timThanhThiTrongPhanToc(run, d), selThanh = el('select', 'width:100%;padding:5px;border:1px solid #8c6239;background:#fffaf0;font-size:11px;');
        selThanh.append(el('option', '', '-- Chọn địa điểm thành thị trấn giữ (' + dsThanh.length + ' trống) --'));
        dsThanh.forEach(function (s) { var o = el('option', '', '🏙 ' + tenDiaDanh(run, s.id)); o.value = s.id; selThanh.append(o); });
        var inpPt = el('input', 'width:100%;padding:5px;border:1px solid #8c6239;border-radius:4px;background:#fffaf0;box-sizing:border-box;'); inpPt.placeholder = 'Tên Phân Tộc (để trống tự đặt)...';
        body.append(selPt, selThanh, inpPt, btn('🏯 Lập Phân Tộc Chư Hầu (Mỗi Thành 1 Chi)', function () { if (!selPt.value) return toast('Chọn hậu duệ trước!'); TT.game.modAction(MOD_ID, 'gt_phan_toc', { act: 'lap', npcKey: selPt.value, slot: selThanh.value, tenMoi: inpPt.value }); redraw(); }, true));
      }
    } else if (CFG.gtSub === 'ks') {
      var ksList = Array.isArray(d.giaTocKySu) ? d.giaTocKySu : [];
      body.append(el('div', 'font-weight:700;color:#15803d;font-size:12.5px;', '📜 Gia Tộc Ký Sử · Biên Niên Truyền Thừa'));
      if (!ksList.length) body.append(el('div', 'padding:10px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11.5px;', 'Tổ đường bình yên, chưa ghi nhận biến cố trọng đại nào.'));
      ksList.forEach(function (ev) {
        var c = el('div', 'padding:7px 8px;background:#efe6d2;border-left:4px solid #15803d;border-radius:5px;font-size:11px;display:grid;gap:2px;');
        c.append(el('div', 'font-weight:700;color:#15803d;', '✦ Năm ' + (ev.nam || '')), el('div', 'line-height:1.4;', ev.text || ''));
        body.append(c);
      });
    }
  }
          function mountFab() {
    if (!document.body) return;
    if (FAB && document.body.contains(FAB)) return;
    var oldF = document.getElementById('td-tt-fab'); if (oldF) oldF.remove();
    var b = el('button', 'position:fixed;z-index:2147482180;width:48px;height:48px;padding:0;border-radius:14px;border:2px solid #fbbf24;background:linear-gradient(145deg,#991b1b,#450a0a);display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.6),inset 0 0 0 2px #fde68a,inset 0 0 8px rgba(251,191,36,.45);touch-action:none;user-select:none;cursor:pointer;', '');
    b.id = 'td-tt-fab';
    var seal = el('div', 'width:34px;height:34px;border-radius:9px;border:1.5px solid #f59e0b;background:radial-gradient(circle,#7a1f1a,#3b0707);display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;line-height:1;', '');
    seal.append(el('span', 'font-size:17px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.7));', '🏯'), el('span', 'font-size:7.5px;font-weight:700;color:#fde68a;letter-spacing:.5px;margin-top:1px;', 'TÔNG TỘC'));
    b.appendChild(seal);
    var clamp = function (x, y) { return { x: Math.min(Math.max(4, x), window.innerWidth - 50), y: Math.min(Math.max(4, y), window.innerHeight - 50) }; };
    var pos = clamp(CFG.fabPos ? CFG.fabPos.x : window.innerWidth - 58, CFG.fabPos ? CFG.fabPos.y : Math.round(window.innerHeight * 0.22)), drag = null;
    var apply = function () { b.style.left = pos.x + 'px'; b.style.top = pos.y + 'px'; }; apply();
        b.addEventListener('pointerdown', function (e) { if (e.isPrimary === false) return; e.stopPropagation(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false }; safe(function () { b.setPointerCapture(e.pointerId); }); });
    b.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 8) drag.moved = true; if (drag.moved) { pos = clamp(drag.px + dx, drag.py + dy); apply(); } });
    b.addEventListener('pointerup', function (e) { if (!drag || e.pointerId !== drag.id) return; e.preventDefault(); e.stopPropagation(); var m = drag.moved; drag = null; if (m) { CFG.fabPos = pos; saveCfg(); } else toggleWindow(); });
    b.addEventListener('pointercancel', function () { drag = null; });
    window.addEventListener('resize', function () { pos = clamp(pos.x, pos.y); apply(); });
    document.body.appendChild(b); FAB = b;
  }
      function taoModChuan(tt, mod) {
     var mh = tt && tt.core && tt.core['kernel/modHooks'];
     var origAdd = mod && typeof mod.addAction === 'function' ? mod.addAction.bind(mod) : null;
     return Object.assign({}, mod || {}, {
       addAction: function (k, fn) {
         if (origAdd) safe(function () { origAdd(k, fn); });
         if (mh && typeof mh.addModAction === 'function') safe(function () { mh.addModAction(MOD_ID, k, fn); });
       },
       setBalance: (mod && typeof mod.setBalance === 'function') ? mod.setBalance.bind(mod) : function () {},
       modify: (mod && typeof mod.modify === 'function') ? mod.modify.bind(mod) : function () {},
       addTickHook: (mod && typeof mod.addTickHook === 'function') ? mod.addTickHook.bind(mod) : function () {}
     });
   }
   window.__TD_TT_CORE_DEF = {
    id: MOD_ID, name: 'Thiên Đạo : Tông Môn & Gia Tộc', version: MOD_VER, author: 'Thiên Đạo', apiVersion: 1,
                        boot: function (tt, mod) {
      TT = tt; MOD = mod = taoModChuan(tt, mod);
            if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype._tdSafeArc) {
        CanvasRenderingContext2D.prototype._tdSafeArc = true;
        var origArc = CanvasRenderingContext2D.prototype.arc;
        CanvasRenderingContext2D.prototype.arc = function (x, y, r, sAngle, eAngle, ccw) {
          if (typeof r !== 'number' || !Number.isFinite(r) || r <= 0) r = 0.1;
          return origArc.call(this, x, y, r, sAngle, eAngle, ccw);
        };
      }
            safe(function () {
        var wMod = tt.core && tt.core['world/world'], w0 = tt.game && tt.game.readCtx && tt.game.readCtx().world;
        var wp = (wMod && wMod.World && wMod.World.prototype) || (w0 && Object.getPrototypeOf(w0));
        if (wp && !wp._tdSafeSlot) {
          wp._tdSafeSlot = true;
          new Array('slot', 'info').forEach(function (fn) {
            if (typeof wp[fn] === 'function') {
              var origW = wp[fn];
              wp[fn] = function (sid) {
                var sMap = this && this.slotById && typeof this.slotById.has === 'function' ? this.slotById : null;
                if (!sid || typeof sid !== 'string' || sid.indexOf('slot.') !== 0 || (sMap && !sMap.has(sid))) {
                  var rW = tt.state && tt.state().run, vt = rW && rW.viTri;
                  sid = (typeof vt === 'string' && vt.indexOf('slot.') === 0 && (!sMap || sMap.has(vt))) ? vt : (sMap ? sMap.keys().next().value : 'slot.0001');
                }
                return origW.apply(this, new Array(sid));
              };
            }
          });
        }
        layDanhSachSlotHopLe();
      });
      registerTongMonActions(mod); registerGiaTocActions(mod); registerBaoKhoActions(mod);
      if (typeof registerThienHaActions === 'function') registerThienHaActions(mod);
      // [Sửa] registerThienHaActions không được định nghĩa ở đâu trong file nên boot bị ReferenceError ngay dòng này
      // (main.js nuốt lỗi), toàn bộ phần sau chưa từng chạy. Nay chỉ gọi khi hàm tồn tại.
      // Cân bằng: boot chạy SAU pha boot của game (main.js fetch bất đồng bộ) nên mod.setBalance không áp được,
      // còn ba.X = 0 ném TypeError (chỉ có getter). Dùng balance/override.applyBalance, mỗi khóa một try/catch.
      var applyBal = function (map) {
        var ov = tt.core && tt.core['balance/override'];
        Object.keys(map).forEach(function (k) {
          var one = {}; one[k] = map[k];
          try {
            if (ov && typeof ov.applyBalance === 'function') ov.applyBalance(one);
            else mod.setBalance(one);
          } catch (e) { console.warn('[Thiên Đạo] Không đổi được cân bằng ' + k + ':', e && e.message); }
        });
      };
      applyBal({
        'admin.FOUND_REALM': 0, 'admin.MANOR_REALM': 0, 'admin.HO_TOC_MIN_REALM': 0, 'admin.CLAN_FOUND_KIN': 0,
        'factionLife.TIER_HEAD_FLOOR.mon_phai': 0, 'factionLife.TIER_HEAD_FLOOR.hao_toc': 0
      });
            if (tt.core && tt.core['balance/family']) {
        var famOv = {
          'family.LINEAGE_CLAN_REALM': 0,
          'family.LINEAGE_MIN_REALM': 0,
          'family.LINEAGE_REAL_MAX_GEN': 10,
          'family.FAMILY_REAL_MAX': 120,
          'family.GRANDCHILD_BEAT_YEARS': 2,
          'family.GRANDCHILD_FACTOR': 1.0,
          'family.KIN_MATCH_CHANCE': 0.85,
          'family.KIN_MATCH_AGE_SPREAD': 15
        };
        applyBal(famOv);
      }
            try { mod.addAction('vctct_nhan_thuong', function (ctx, p) {
        var r = ctx.run, d = getData(r), st = getVctctState(d), fac = getMyFaction(r);
        var ch = VCTCT_CHUONG.find(function (c) { return c.id === p.chapId; });
        if (!ch || st.done[ch.id] || !ch.check(r, fac, d)) return 'khong_tick';
        st.done[ch.id] = true;
        ch.reward(r, fac);
        var msg = '⚡ [Hệ Thống] Hoàn thành ' + ch.ten + '! Nhận: ' + ch.thuongTxt;
        d.suKien = Array.isArray(d.suKien) ? d.suKien : [];
        d.suKien.unshift({ nam: Math.floor(Number(r.nam || 1000)), loai: 'he_thong', text: msg });
        moNgocGianTruyenAm('VẠN CỔ HỆ THỐNG · ' + ch.ten.toUpperCase(), [
          '✦ ' + ch.moTa,
          '🎁 Phần thưởng đã phát: ' + ch.thuongTxt
        ], false);
        return 'khong_tick';
      });
      mod.addAction('sn_quan_ly', function (ctx, p) {
        var run = ctx.run, nv = run && run.nhanVat, d = getData(run), bk = initBaoKho(d), sn = initSanNghiep(d);
        if (p.act === 'nang_cap' && sn.coSo[p.loai] && sn.coSo[p.loai] < 5) {
          var phi = sn.coSo[p.loai] * 2000;
          if ((bk.lt || 0) >= phi) bk.lt -= phi; else if (nv && (nv.linhThach || 0) >= phi) nv.linhThach -= phi; else { toast('Cần ' + num(phi) + ' LT (Quỹ Kho hoặc túi) để nâng cấp!'); return 'khong_tick'; }
          sn.coSo[p.loai]++; toast('🏭 Đã nâng cấp cơ sở lên Cấp ' + sn.coSo[p.loai] + '!');
        } else if (p.act === 'phan_cong' && p.npcKey && run.npc && run.npc[p.npcKey]) {
          var npc = run.npc[p.npcKey];
          if (!p.loai) { delete sn.phanCong[p.npcKey]; toast('Đã cho ' + npc.ten + ' tạm nghỉ công việc sản nghiệp.'); return 'khong_tick'; }
          var dangLam = Object.keys(sn.phanCong).filter(function (k) { return k !== p.npcKey && sn.phanCong[k] === p.loai && run.npc[k] && run.npc[k].song !== false && !run.npc[k].daChet; }).length;
          if (dangLam >= (sn.coSo[p.loai] || 1)) { toast('Cơ sở này đã đủ nhân công ở cấp hiện tại!'); return 'khong_tick'; }
          sn.phanCong[p.npcKey] = p.loai; toast('✔ Đã điều động ' + npc.ten + ' đảm nhận công việc!');
        }
        return 'khong_tick';
      }); } catch (eVc) { console.warn('[Thiên Đạo] addAction vctct_nhan_thuong lỗi:', eVc && eVc.message); }
      // Nhóm NPC / xã hội: giữ nguyên như cũ (chưa bật), chỉ bọc try/catch để không làm đứt boot.
      try {
        mod.setBalance({
          'admin.AUTO_GAIN': 0,
          'social.NPC_PAIR_PER_BEAT': 12, 'social.NPC_FORTUNE_CHANCE': 0.12, 'social.NPC_PRUNE_YEARS': 80, 'social.NEWS_MAX': 80,
          'social.NPC_TRIP_CHANCE.drifter': 0.65, 'social.NPC_TRIP_CHANCE.disciple': 0.55, 'social.NPC_TRIP_CHANCE.friend': 0.45
        });
      } catch (eBal) { console.warn('[Thiên Đạo] setBalance (NPC/xã hội) không áp được:', eBal && eBal.message); }
      try { mod.modify('breakthroughChance', function (ctx, rawVal) {
        var val = (typeof rawVal === 'number') ? rawVal : ((ctx && typeof ctx === 'object' && typeof ctx.value === 'number') ? ctx.value : Number(ctx || 0));
        if (!Number.isFinite(val)) val = 0;
        var r = (ctx && ctx.run) || safe(function () { return TT.state().run; }, null), d = r ? getData(r) : {};
        var bonus = (d.guardianPartner ? 0.10 : 0) + (d.vctct && d.vctct.done && d.vctct.done.c3 ? 0.08 : 0);
        var facB = r ? getMyFaction(r) : null;
        if (facB) bonus += (getTierInfo(facB.adm, facB.live).lv || 1) * 0.03;
        var doiB = (d.giaPhaMod && Number(d.giaPhaMod.doiHienTai)) || 1;
        if (doiB > 1) bonus += Math.min(0.10, (doiB - 1) * 0.02);
        return Math.min(1, Math.max(0, val + bonus));
      }); } catch (eMod) { console.warn('[Thiên Đạo] Không đăng ký được mod.modify(breakthroughChance):', eMod && eMod.message); }
                        var chayChuKyNam = function () {
                   	_tdExt.chayChuKyNam = chayChuKyNam;
                var r = safe(function () { return TT.state().run; }, null); if (!r || r.ketThuc || !r.nhanVat) return;
        var nvFix = r.nhanVat, okPc = ['ha', 'trung', 'thuong', 'hoan_my'], fixCu = { phe: 'ha', kem: 'ha', vo: 'ha', pham: 'trung', kha: 'thuong', tot: 'thuong', thien_tai: 'thuong', thien_kieu: 'thuong', cuc: 'hoan_my' };
        var normPc = function (v) { return okPc.indexOf(v) !== -1 ? v : (fixCu[v] || ''); };
        if (!nvFix.phamChat || typeof nvFix.phamChat !== 'object') {
          var pc0 = normPc(nvFix.phamChat);
          nvFix.phamChat = {};
          if (pc0 && Number(nvFix.canhGioi) >= 2) nvFix.phamChat[Number(nvFix.canhGioi)] = pc0;
        } else if (Array.isArray(nvFix.phamChat)) {
          var pcObj = {};
          nvFix.phamChat.forEach(function (v, idx) { var n = normPc(v); if (n && idx >= 2) pcObj[idx] = n; });
          nvFix.phamChat = pcObj;
        } else {
          Object.keys(nvFix.phamChat).forEach(function (k) { var n = normPc(nvFix.phamChat[k]); if (n) nvFix.phamChat[k] = n; else delete nvFix.phamChat[k]; });
        }
                if (!Number.isFinite(Number(nvFix.thuongThe))) nvFix.thuongThe = 0;
        if (!Number.isFinite(Number(nvFix.tucTue))) nvFix.tucTue = 0;
        if (r.admin && typeof r.admin === 'object') {
          Object.keys(r.admin).forEach(function (ak) { if (r.admin[ak] && typeof r.admin[ak] === 'object' && (!r.admin[ak].works || typeof r.admin[ak].works !== 'object')) r.admin[ak].works = {}; });
        }
                if (r.npc && typeof r.npc === 'object') {
          Object.keys(r.npc).forEach(function (nid) {
            var n = r.npc[nid]; if (!n || typeof n !== 'object') { delete r.npc[nid]; return; }
            if (!n.linhCan || typeof n.linhCan !== 'object') n.linhCan = (n.spiritRoot && typeof n.spiritRoot === 'object') ? n.spiritRoot : { pham: 'tap', he: new Array('kim') };
            if (!Array.isArray(n.linhCan.he)) n.linhCan.he = new Array('kim');
            if (!Array.isArray(n.bonds)) n.bonds = new Array();
          });
        }
        if (r.family && r.npc) {
          if (Array.isArray(r.family.members)) r.family.members = r.family.members.filter(function (id) { return Boolean(id && r.npc[id]); });
          if (Array.isArray(r.family.pending)) r.family.pending = r.family.pending.filter(function (p) { return Boolean(p && p.partner && r.npc[p.partner]); });
        }
        dongBoTenTongMonBanDo(r); var namNay = Math.floor(Number(r.nam || 1000)), d = getData(r), fac = getMyFaction(r);
        var bk = initBaoKho(d), sn = initSanNghiep(d);
        dongBoGhiDanhVanTong(r, namNay);
        if (d._lastGtYear === namNay) return;
        d._lastGtYear = namNay;
        if (typeof d.lastDhToc !== 'number') d.lastDhToc = namNay - 10;
        if (typeof bk.lastVbcYear !== 'number') bk.lastVbcYear = namNay;
        if (namNay % 25 === 0 && r.npc) {
          var famMem = (r.family && Array.isArray(r.family.members)) ? r.family.members : new Array();
          Object.keys(r.npc).forEach(function (nid) {
            var n = r.npc[nid];
            if (n && (n.song === false || n.daChet || n.chet) && typeof n.namMat === 'number' && namNay - n.namMat >= 80 && famMem.indexOf(nid) === -1 && String(nid).indexOf('npc_hau_due_') === 0) delete r.npc[nid];
          });
        }
                                xoaDuLieuKeThuaCu(d);
                    safe(function () {
          thucHienThuHoach(r, true);
          thucHienNpcDoiDo(r);
          if (namNay - bk.lastVbcYear >= 10) thucHienVanBaoCac(r, true);
        });
        if (bk.targetId && (bk.items[bk.targetId] || 0) > 0) {
          var dfTb = TT.content && TT.content.items && TT.content.items.get(bk.targetId);
          var mucDu = (dfTb && (dfTb.loai === 'dung_cu' || dfTb.loai === 'don_phuong')) ? 1 : 10;
          if ((bk.items[bk.targetId] || 0) >= mucDu) { bk.targetId = ''; bk.targetTen = ''; }
        }
        xuLyLinhDienVaTuuQuan(r, namNay, d, bk, sn, fac);
        xuLyLuyenCheCoSo(r, namNay, bk, sn, 'dan_phong');
        xuLyLuyenCheCoSo(r, namNay, bk, sn, 'khi_cac');
        xuLyLuyenCheCoSo(r, namNay, bk, sn, 'phu_duong');
        xuLyLuyenCheCoSo(r, namNay, bk, sn, 'tran_cac');
        var soChuaXem = capNhatHuyHieuYeuCau(d);
        if (soChuaXem > 0 && namNay % 2 === 0) toast('🔔 Có ' + soChuaXem + ' yêu cầu vật tư Bách Nghệ chưa xem tại [Bảo Khố → Nghề & YC]!');
        if (sn.logs.length > 35) sn.logs.length = 35;
        chuyenHoaPhanGiaGoc(r, d, fac);
        xuLyPhanTocChuKy(r, namNay, d, bk, fac);
        xuLyPhanDaChuKy(r, namNay, d, bk, fac);
        if (namNay - d.lastDhToc >= 10) chayDaiHoiTongToc(r, d, true);
           tuDongNoiDoiDaDoi(r, namNay, d);
        if (!d.seenHuyetThu) d.seenHuyetThu = {};
        quetThuNhanGietNguoiThan(r).forEach(function (ht) {
          if (d.seenHuyetThu[ht.victimId]) return;
          d.seenHuyetThu[ht.victimId] = true;
          var kTen = ht.killer ? (ht.killer.ten + (ht.killer.theLuc ? (' (' + tenTheLucNpc(r, ht.killer.theLuc) + ')') : '')) : 'kẻ bí ẩn';
          var loiThu = '🩸 [Huyết Thù] ' + ht.quanHe + ' [' + ht.victim.ten + '] đã bị [' + kTen + '] sát hại! Vào [Gia Tộc → Nhân Mạch] để định vị kẻ thù!';
          ghiGiaTocKySu(r, namNay, 'huyet_thu', loiThu); toast(loiThu);
        });
        xuLyLinhHonAnKy(r, namNay, d, fac);
        xuLyTheGioiSong(r, namNay, d, fac);
        xuLyTranhBaTongMonNpc(r, namNay, d);
        xuLyNuoiBinhVaHanhQuan(r, namNay, d, fac);
        if (fac) {
          var lvF = getTierInfo(fac.adm, fac.live).lv || 1, seatsF = (r.factionSeats && r.factionSeats[fac.id]) || {};
          var eldIds = Object.keys(seatsF).filter(function (k) { return k.indexOf('elder.') === 0 && seatsF[k] && r.npc && r.npc[seatsF[k]] && r.npc[seatsF[k]].song !== false; });
          var phiTran = lvF >= 2 ? (lvF * 600) : 0;
          var bongLoc = eldIds.reduce(function (s, k) { var e = r.npc[seatsF[k]]; return s + 300 * ((Number(e && e.canhGioi) || 0) + 1); }, 0);
          var tongChi = phiTran + bongLoc;
          if (tongChi > 0) {
            var khoTm = Number(fac.adm.treasury != null ? fac.adm.treasury : (fac.adm.nganKho || 0));
            if (khoTm >= tongChi) syncTongMon(r, fac, -tongChi, 0, 0, 0);
            else if ((bk.lt || 0) >= tongChi) bk.lt -= tongChi;
                        else { syncTongMon(r, fac, -khoTm, -3, 0, -2); toast('⚠ Thiếu ' + num(tongChi) + ' LT duy trì Hộ Tông Đại Trận & Bổng lộc Trưởng lão!'); }
          }
        }
        var clanHv = getMyClan(r), soHvNam = Math.max(0, Number(d.hoVeGiaToc) || 0);
        if (clanHv && soHvNam > 0) {
          var luongHv = soHvNam * 800, khoGtHv = Number(clanHv.adm.treasury != null ? clanHv.adm.treasury : (clanHv.adm.nganKho || 0));
          if ((bk.lt || 0) >= luongHv) {
            bk.lt -= luongHv;
            bk.logs.unshift('Năm ' + namNay + ': 🛡 Trích Quỹ Bảo Khố -' + num(luongHv) + ' LT trả lương ' + soHvNam + ' đạo Hộ Vệ Gia Tộc.');
          } else if (khoGtHv >= luongHv) {
            syncTongMon(r, clanHv, -luongHv, 0, 0, 0);
          } else {
            d.hoVeGiaToc = soHvNam - 1; syncTongMon(r, clanHv, 0, -2, -5, -10);
            toast('⚠ Quỹ Kho & Ngân Khố không đủ ' + num(luongHv) + ' LT lương Hộ Vệ! 1 đạo giải tán (-10 Phòng hộ, -2 Danh vọng).');
          }
        }
                if (typeof d.lastDauGiaNam !== 'number') d.lastDauGiaNam = namNay - 4;
        if (d.dauGiaThienPham && namNay >= d.dauGiaThienPham.hetHan) {
          ghiThienHaSu(d, namNay, 'the_cuc', '🔨 Kỳ trân [' + d.dauGiaThienPham.ten + '] tại Hội Đấu Giá Thiên Cơ đã bị một vị lão quái ẩn thế mua mất.');
          delete d.dauGiaThienPham;
        }
        if (!d.dauGiaThienPham && namNay - d.lastDauGiaNam >= 8) {
          d.lastDauGiaNam = namNay;
          var loaiHop = new Array('cong_phap', 'phap_khi', 'dan_duoc', 'tran_ban', 'di_hoa', 'trung_thu', 'don_phuong');
          var itsDg = TT.content && TT.content.items ? Array.from(TT.content.items.values()).filter(function (x) {
            var tgs = Array.isArray(x && x.tag) ? x.tag : new Array(), pm = Number(x && x.pham_cap) || 1;
            return x && loaiHop.indexOf(x.loai) !== -1 && pm >= 5 && pm <= 7 && tgs.indexOf('chi_khai_bao') === -1 && tgs.indexOf('rieng_bi_canh') === -1;
          }) : new Array();
          if (itsDg.length) {
            var pkDg = itsDg[Math.floor(Math.random() * itsDg.length)], pmDg = Number(pkDg.pham_cap) || 5;
            var giaKhoi = Math.max(12000, Math.round((Number(pkDg.gia) || 2000) * 4.5));
            d.dauGiaThienPham = { id: pkDg.id, ten: pkDg.ten, pham: pmDg, gia: giaKhoi, hetHan: namNay + 3 };
            ghiThienHaSu(d, namNay, 'the_cuc', '🔨 [Hội Đấu Giá Thiên Cơ] Khai mở đấu giá kỳ trân [' + pkDg.ten + ' · P' + pmDg + '], giá chốt ' + num(giaKhoi) + ' LT!');
            toast('🔨 [Hội Đấu Giá Thiên Cơ] Xuất hiện kỳ trân [' + pkDg.ten + ' · P' + pmDg + '] giá ' + num(giaKhoi) + ' LT! Vào [🌍 Thiên Hạ] để mua!');
          }
        }
              if (!window.__TD_VT_TRAN_HOOKED && MOD && typeof MOD.addAction === 'function') {
          window.__TD_VT_TRAN_HOOKED = true;
          MOD.addAction('tm_van_tong_tran', function (ctx, p) {
            var dA = getData(ctx.run), br = dA.vanTongBrackets && dA.vanTongBrackets[p.bKey];
            if (!br) return 'khong_tick';
            if (p.act === 'dau' && !br.settled) {
              while (!br.settled) {
                var nx = br.pairs[0], coTa = nx && (br.myIds.indexOf(nx[0]) !== -1 || br.myIds.indexOf(nx[1]) !== -1);
                tienHanhVongVanTong(ctx.run, dA, br, coTa);
                if (coTa) break;
              }
            } else if (p.act === 'chien_bao') {
              var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,6,.82);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Noto Serif",Georgia,serif;');
              var box = el('div', 'width:min(94vw,440px);max-height:84vh;overflow-y:auto;background:#fdf6e7;border:2px solid #b45309;border-radius:10px;padding:12px;display:grid;gap:6px;color:#2b241d;');
              box.append(el('div', 'font-weight:700;color:#7a1f1a;text-align:center;font-size:13px;', '📜 CHIẾN BÁO VẠN TÔNG ĐẠI HỘI · ' + br.tenBang));
              (br.reports || []).forEach(function (rp) {
                var c = el('div', 'padding:6px;background:' + (rp.coTa ? '#fef3c7' : '#efe6d2') + ';border-left:4px solid #b45309;border-radius:5px;font-size:10.5px;display:grid;gap:3px;');
                c.append(el('div', 'font-weight:700;color:#7a1f1a;', rp.title));
                (rp.logs || []).slice(-6).forEach(function (l) { c.append(el('div', 'color:#4a3f32;', '• ' + l)); });
                box.append(c);
              });
              box.append(btn('✕ Đóng Chiến Báo', function () { ov.remove(); }, true));
              ov.append(box); document.body.appendChild(ov);
            }
            return 'khong_tick';
          });
        }
        var stCt = getVctctState(d), curCt = VCTCT_CHUONG.find(function (c) { return !stCt.done[c.id]; });
        if (curCt && !stCt.notifs[curCt.id] && curCt.check(r, fac, d)) {
          stCt.notifs[curCt.id] = true;
          toast('⚡ [Vạn Cổ Hệ Thống] Đã đạt điều kiện ' + curCt.ten + '! Vào [🏛 Tông Môn → Điện Đường] lĩnh thưởng!');
        }
                if (stCt.done && stCt.done.c2 && fac) {
          layDanhSachNPC(r, 'gia_toc').forEach(function (it) {
            if (it.npc) {
              var cgTv = Math.max(0, Number(it.npc.canhGioi) || 0);
              it.npc.tuVi = (Number(it.npc.tuVi) || 0) + (8 + cgTv * 4);
            }
          });
        }
                if (d.tuDongSinh && Math.random() < 0.25) {
          var dlId = Object.keys(r.npc || {}).find(function (id) { return r.npc[id] && r.npc[id].danhPhan === 'dao_lu' && r.npc[id].song !== false; });
          if (dlId && r.nhanVat) {
            var laNuP = laNu(r.nhanVat.gioiTinh);
            _tdExt.taoConChuanLoi(TT.game.readCtx(), r, laNuP ? dlId : 'player', laNuP ? 'player' : dlId, namNay, 1);
          }
        }

           if (fac && fac.adm.kind === 'sect') {
          var sSlot = (fac.live && fac.live.slot) || fac.adm.slot || r.viTri, seats = (r.factionSeats && (r.factionSeats[fac.id] || r.factionSeats[sSlot])) || {}, npcs = r.npc || {};
          var seatOf = {}; Object.keys(seats).forEach(function (sk) { if (typeof seats[sk] === 'string') seatOf[seats[sk]] = sk; });
          var nextS = function (pf, mx) { var i = 0; while (seats[pf + '.' + i]) i++; return i < mx ? (pf + '.' + i) : ''; };
          var placeId = (fac.ov && fac.ov.id) || (r.noiChon && r.noiChon[sSlot] && r.noiChon[sSlot].id) || fac.id;
          var allIt = (TT.content && TT.content.items) ? Array.from(TT.content.items.values()).filter(function (it) { return it && it.loai !== 'lenh_bai'; }) : [];
          Object.keys(npcs).forEach(function (nid) {
            var n = npcs[nid], sk = seatOf[nid] || ''; if (!n || n.song === false || n.daChet || (!sk && n.theLuc !== placeId && n.theLuc !== fac.id)) return;
            var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0; if (!n._namGiuGhe) n._namGiuGhe = namNay;
            var isEld = sk.indexOf('elder.') === 0, isCore = sk.indexOf('core_disciple.') === 0, soEld = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && seats[k]; }).length;
            if (sk && ((isEld && (cg >= 5 || (cg === 4 && namNay - n._namGiuGhe >= 30))) || (isCore && soEld >= 9 && (cg >= 4 || (cg === 3 && namNay - n._namGiuGhe >= 25))))) {
              delete seats[sk]; delete n.seat; n.factionRank = 'xuat_son'; n.danhPhan = 'xuat_son'; toast('🏔️ ' + n.ten + ' bái biệt sơn môn xuất sơn hành tẩu!'); return;
            }
            var tg = (sk.indexOf('inner_disciple.') === 0 && (cg > 2 || (cg === 2 && tcg >= 2))) ? 'core_disciple' : ((isCore && (cg > 3 || (cg === 3 && tcg >= 2))) ? 'elder' : '');
            var nSk = tg ? nextS(tg, tg === 'elder' ? 9 : 18) : '';
            if (nSk) { delete seats[sk]; seats[nSk] = nid; n.factionRank = tg; n.seat = nSk; n._namGiuGhe = namNay; toast('🎊 ' + n.ten + ' đột phá, thăng làm ' + (tg === 'elder' ? 'Trưởng lão' : 'Đại đệ tử') + '!'); }
                  if ((sn.phanCong && sn.phanCong[nid]) || n._busyYear === namNay || Math.random() >= 0.28) return; n._busyYear = namNay;
            var sKs = layDanhSachSlotHopLe();
            var des = sKs.length ? sKs[Math.floor(Math.random() * sKs.length)] : '', vung = tenDiaDanh(r, des), ttinh = n.tamTinh || 'trong_nghia', rl = Math.random(), msgSk = '', lootTxt = '';
            if (des) { n.noiGap = des; n.oHienTai = des; }
            if (allIt.length && Math.random() < 0.65) { var pl = allIt.filter(function (it) { return (it.pham_cap || 1) <= Math.min(7, cg + 1); }), pk = (pl.length ? pl : allIt)[Math.floor(Math.random() * (pl.length || allIt.length))]; if (pk) { bk.items[pk.id] = (bk.items[pk.id] || 0) + 1; bk.congHien[nid] = (bk.congHien[nid] || 0) + (pk.pham_cap || 1) * 35; lootTxt = ' & nộp [' + pk.ten + '] vào Bảo Khố'; } }
            if (rl < 0.62) {
              if (ttinh === 'hiem') { var cuop = (cg + 1) * 500; bk.lt += Math.round(cuop * 0.4); syncTongMon(r, fac, cuop, -2, 2, 0); msgSk = '⚖ [Lịch Luyện] ' + n.ten + ' cướp đoạt +' + num(cuop) + ' LT tại ' + vung + lootTxt + ', bị phạt roi (UD -2, TL +2).'; }
              else if (ttinh === 'trong_loi') { var loi = (cg + 1) * 600; bk.lt += Math.round(loi * 0.4); fac.adm.growth = +((Number(fac.adm.growth) || 0.3) + 0.05).toFixed(2); syncTongMon(r, fac, loi, 1, 1, 1); msgSk = '⚖ [Lịch Luyện] ' + n.ten + ' giao thương khai thác tại ' + vung + ', nộp +' + num(loi) + ' LT' + lootTxt + ' (TN +0.05, UD +1, TL +1, PT +1).'; }
              else { bk.lt += (cg + 1) * 150; syncTongMon(r, fac, 0, 2, 2, 2); n.tuVi = (Number(n.tuVi) || 0) + 120 * (cg + 1); msgSk = '⚖ [Lịch Luyện] ' + n.ten + ' hành hiệp diệt yêu tại ' + vung + lootTxt + ' (UD +2, TL +2, PT +2).'; }
            } else if (rl < 0.90) {
              var elds = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && seats[k]; }).map(function (k) { return seats[k]; }), pN = 0, pL = 0;
              elds.forEach(function (eid) { var e = npcs[eid]; if (e && e.tamTinh === 'trong_nghia') pN++; else pL++; });
              if (pN >= pL) { syncTongMon(r, fac, -500, 4, 1, 2); msgSk = '🗳 [Hội Đồng] Trưởng lão bỏ phiếu (' + pN + '-' + pL + ') chi 500 LT bồi thường cho ' + n.ten + ' tại ' + vung + ' (UD +4, PT +2)!'; }
              else { syncTongMon(r, fac, 1500, -4, 3, 0); msgSk = '🗳 [Hội Đồng] Trưởng lão bỏ phiếu (' + pL + '-' + pN + ') bao che ' + n.ten + ' đoạt linh mạch nhỏ tại ' + vung + ' (+1.500 LT, TL +3, UD -4)!'; }
            } else if (!d.tauChuongKhan) { d.tauChuongKhan = { nam: namNay, npcId: nid, npcTen: n.ten, tieuDe: n.ten + ' đoạt dị bảo Thượng Cổ tại ' + vung + ', các thế lực đang vây ép đòi giao người!' }; msgSk = '🚨 [Tấu Chương Khẩn] ' + d.tauChuongKhan.tieuDe; toast(msgSk); }
            if (msgSk) { d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: namNay, loai: 'tong_mon', text: msgSk }); if (d.suKien.length > 45) d.suKien.length = 45; }
          });
        }

               if (d.biCanhRealm && d.biCanhRealm.open && namNay < d.biCanhRealm.openUntil) {
          (d.biCanhRealm.explorers || []).forEach(function (nid) { var n = r.npc && r.npc[nid]; if (n && n.song !== false) n.tuVi = (Number(n.tuVi) || 0) + 180 * ((Number(n.canhGioi) || 0) + 1); });
        }

                var tqNpc = d.tamQuyenId && r.npc && r.npc[d.tamQuyenId];
        if (tqNpc && tqNpc.song !== false && !tqNpc.daChet && !d.daiHoi) {
          safe(function () {
            if (Array.isArray(d.biCanhTop3) && d.biCanhTop3.length > 0) {
              TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'bi_canh' });
            } else if (fac && (!d.lastDaiBi || namNay - d.lastDaiBi >= 10)) {
              TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'dai_bi' });
            }
            var admsTq = r.admin || {}, kList = Object.keys(admsTq);
            var hasSect = kList.some(function (k) { var v = admsTq[k]; return v && v.kind === 'sect' && (v.role === 'head' || v.role === 'ancestor' || v.isPlayer) && Number(v.treasury != null ? v.treasury : (v.nganKho || 0)) >= 1000; });
            var hasClan = kList.some(function (k) { var v = admsTq[k]; return v && v.kind === 'clan' && (v.role === 'head' || v.role === 'ancestor' || v.isPlayer) && Number(v.treasury != null ? v.treasury : (v.nganKho || 0)) >= 1000; });
            var actDh = (hasSect && (!d.lastTuyenDo || namNay - d.lastTuyenDo >= 10)) ? 'tuyen_do' : ((hasClan && (!d.lastChieuHien || namNay - d.lastChieuHien >= 10)) ? 'chieu_hien' : '');
            if (actDh) {
              TT.game.modAction(MOD_ID, 'tm_su_kien', { act: actDh });
              var gDh = 0; while (d.daiHoi && (Number(d.daiHoi.step) || 0) < 3 && gDh++ < 3) { TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'vong_dh' }); }
              if (d.daiHoi) TT.game.modAction(MOD_ID, 'tm_su_kien', { act: 'be_mac_dh' });
            }
          });
        }          
                                if (TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(r); });
      };
                          try { if (MOD && typeof MOD.addTickHook === 'function') MOD.addTickHook(function () { chayChuKyNam(); }); } catch (eTk) { console.warn('[Thiên Đạo] addTickHook lỗi:', eTk && eTk.message); }
      tt.on('timePass', chayChuKyNam);
    },
        ready: function (tt) {
      TT = tt;
      _tdExt.moModalDoatDich = moModalDoatDich; _tdExt.moModalThietTrieu = moModalThietTrieu; _tdExt.moModalXuatChinh = moModalXuatChinh;
            var damBaoNutNoi = function () {
        if (document.body) { mountFab(); initModDock(); syncModDock(); }
        else setTimeout(damBaoNutNoi, 150);
      };
      damBaoNutNoi();
         MOD = taoModChuan(tt, MOD);
      var mod = MOD;
      registerTongMonActions(mod); registerGiaTocActions(mod); registerBaoKhoActions(mod);
      mod.addAction('tm_van_tong_dk', function (ctx, p) {
      var r = ctx.run, d = getData(r), npc = p.npcKey && r && r.npc && r.npc[p.npcKey];
        if (!r || !npc || npc.song === false || npc.daChet) { toast('Thành viên không hợp lệ!'); return 'khong_tick'; }
        var bang = quetVanTongDaiHoi(r).find(function (b) { return b.cg === Number(p.cg); });
        if (!bang) { toast('Chỉ có bảng Trúc Cơ, Kết Đan, Nguyên Anh!'); return 'khong_tick'; }
                if (Number(npc.canhGioi) !== bang.cg) { toast('Cảnh giới của ' + npc.ten + ' không khớp Bảng ' + bang.tenBang + '!'); return 'khong_tick'; }
        if (npc.injuredUntil !== void 0 && Number(npc.injuredUntil) > Number(r.nam || 0)) { toast(npc.ten + ' đang trọng thương dưỡng bệnh, chưa thể xuất chiến!'); return 'khong_tick'; }
        if (p.act === 'huy') {
          if (Array.isArray(r.contestEntries && r.contestEntries[bang.key])) r.contestEntries[bang.key] = r.contestEntries[bang.key].filter(function (id) { return id !== p.npcKey; });
          if (Array.isArray(d.vanTongPreReg && d.vanTongPreReg[bang.key])) d.vanTongPreReg[bang.key] = d.vanTongPreReg[bang.key].filter(function (id) { return id !== p.npcKey; });
          toast('✖ Đã rút tên ' + npc.ten + ' khỏi Bảng ' + bang.tenBang + '.'); return 'khong_tick';
        }
        var tongDk = bang.liveIds.length + bang.preIds.length;
        if (bang.liveIds.indexOf(p.npcKey) !== -1 || bang.preIds.indexOf(p.npcKey) !== -1) { toast(npc.ten + ' đã có tên trong danh sách!'); return 'khong_tick'; }
        if (tongDk >= 3) { toast('Mỗi bảng chỉ cử tối đa 3 thành viên tham dự!'); return 'khong_tick'; }
        if (bang.isOpen) {
          var ce = r.contestEntries || (r.contestEntries = {}); if (!Array.isArray(ce[bang.key])) ce[bang.key] = [];
          ce[bang.key].push(p.npcKey); if (r.flags) r.flags['grand.how.' + bang.cg + '.' + p.npcKey] = 'cu';
          toast('🏆 Đã ghi danh trực tiếp ' + npc.ten + ' vào Bảng ' + bang.tenBang + '!');
        } else {
          var pre = d.vanTongPreReg || (d.vanTongPreReg = {}); if (!Array.isArray(pre[bang.key])) pre[bang.key] = [];
          pre[bang.key].push(p.npcKey);
          toast('📜 Đã đặt lịch cử ' + npc.ten + ' dự Bảng ' + bang.tenBang + ' (Khai mạc năm ' + bang.startYear + ')!');
        }
        return 'khong_tick';
      });
            mod.addAction('tm_tau_khan', function (ctx, p) {
        var r = ctx.run, d = getData(r), fac = getMyFaction(r), tc = d.tauChuongKhan; if (!tc) return 'khong_tick';
        var nam = Math.floor(Number(r.nam || 1000)), loi = '';
        if (!fac || p.chon === 'bo_qua') {
          delete d.tauChuongKhan; toast('🍃 Đã gác lại tấu chương khẩn.'); return 'khong_tick';
        }
        if (p.chon === 'bao_ve') { syncTongMon(r, fac, 3000, -8); loi = '⚔ Chưởng môn hạ lệnh hộ tống ' + tc.npcTen + ' cùng dị bảo về núi (UD -8, Ngân khố +3.000 LT)!'; }
        else if (p.chon === 'truc_xuat') { syncTongMon(r, fac, 0, 10); if (r.npc && r.npc[tc.npcId]) { delete r.npc[tc.npcId].theLuc; r.npc[tc.npcId].danhPhan = 'tan_tu'; } loi = '⚖ Chưởng môn công chính nghiêm minh, trục xuất ' + tc.npcTen + ' giữ thanh danh (UD +10)!'; }
        else { syncTongMon(r, fac, -2000, 3); loi = '💰 Chưởng môn xuất 2.000 LT hòa giải êm đẹp phong ba cho ' + tc.npcTen + ' (UD +3)!'; }
        delete d.tauChuongKhan; d.suKien = Array.isArray(d.suKien) ? d.suKien : new Array(); d.suKien.unshift({ nam: nam, loai: 'tong_mon', text: loi });
        if (TT && TT.game && typeof TT.game.saveNow === 'function') safe(function () { TT.game.saveNow(r); });
        toast(loi); return 'khong_tick';
      });
      mod.addAction('tm_phan_da', function (ctx, p) {
        var r = ctx.run, d = getData(r), fac = getMyFaction(r), nam = Math.floor(Number(r.nam || 1000));
        if (!fac || fac.adm.kind !== 'sect') return 'khong_tick';
        if (!Array.isArray(d.phanDaList)) d.phanDaList = [];
        var curLt = Number(fac.adm.treasury != null ? fac.adm.treasury : (fac.adm.nganKho || 0));
        if (p.act === 'lap' && p.npcKey && r.npc && r.npc[p.npcKey]) {
          var maxPd = [0, 0, 1, 2, 3, 5][getTierInfo(fac.adm, fac.live).lv || 1] || 0, n = r.npc[p.npcKey];
          if (d.phanDaList.length >= maxPd) { toast('🔒 Phẩm cấp Chủ Tông hiện tại chỉ cho phép tối đa ' + maxPd + ' Phân Đà!'); return 'khong_tick'; }
          if ((Number(n.canhGioi) || 0) < 3 || n._phanDaId) { toast('🔒 Đà chủ phải đạt tối thiểu Kết Đan (CG3) và chưa lập phân đà!'); return 'khong_tick'; }
          if (curLt < 5000) { toast('Ngân khố tông môn cần 5.000 LT cấp vốn khai sơn Phân Đà!'); return 'khong_tick'; }
          var nui = timNuiTrongPhanDa(r, d, fac)[0];
          if (!nui) { toast('🔒 Không còn linh sơn hoang dã hợp lệ trong phạm vi 60–450 quanh Chủ Tông!'); return 'khong_tick'; }
          var seats = (r.factionSeats && r.factionSeats[fac.id]) || {};
          Object.keys(seats).forEach(function (sk) { if (seats[sk] === p.npcKey) delete seats[sk]; });
          delete n.seat; n.factionRank = 'xuat_son'; n.danhPhan = 'xuat_son';
          var pdId = 'pd_' + nam + '_' + p.npcKey, tenPd = (n.ten.split(' ').pop() || 'Thanh Vân') + ' Phân Đà';
          n._phanDaId = pdId; n.oHienTai = nui.id; n.noiGap = nui.id;
          if (r.noiChon) { if (!r.noiChon[nui.id]) r.noiChon[nui.id] = {}; r.noiChon[nui.id].tenMoi = tenPd; r.noiChon[nui.id].tenSeed = String(r.seed || ''); }
          syncTongMon(r, fac, -5000, 3);
          d.phanDaList.push({ id: pdId, ten: tenPd, slot: nui.id, daChuId: p.npcKey, cap: 1, uyDanh: 25, deTu: 10, quy: 2000, namLap: nam });
          var msg = '⛩️ Chưởng môn sắc phong [' + n.ten + '] làm Đà Chủ, xuất 5.000 LT khai sơn lập [' + tenPd + '] tại ' + tenDiaDanh(r, nui.id) + '!';
          d.suKien = Array.isArray(d.suKien) ? d.suKien : []; d.suKien.unshift({ nam: nam, loai: 'phan_da', text: msg }); toast(msg);
        } else if (p.act === 'ban_thuong') {
          var pd = d.phanDaList.find(function (x) { return x.id === p.pdId; });
          if (!pd || curLt < 1000) { toast('Ngân khố tông môn cần 1.000 LT để ban thưởng Phân Đà!'); return 'khong_tick'; }
          syncTongMon(r, fac, -1000, 2); pd.uyDanh = Math.min(100, (pd.uyDanh || 20) + 12); pd.deTu = (pd.deTu || 8) + 3;
                    toast('🎁 Đã ban thưởng 1.000 LT cho [' + pd.ten + '] (+Uy danh & Đệ tử)!');
        }
        return 'khong_tick';
      });
            mod.addAction('tm_thien_ha', function (ctx, p) {
        var r = ctx.run, d = getData(r), fac = getMyFaction(r), nv = r && r.nhanVat, td = initTrieuDinh5Nuoc(r, d);
        var nam = Math.floor(Number((r && r.nam) || 1000)), toM = TT.core && TT.core['combat/thu_oan'], nc = p.nuoc && td[p.nuoc];
        var tenTa = fac ? ((fac.live && (fac.live.name || fac.live.ten)) || fac.adm.name || fac.adm.ten || 'Thiên Đạo') : ((nv && nv.ten) || 'Đạo Hữu');
                if (p.act === 'doat_dich' && nc) {
          delete d.doatDichPending;
          var ryD = TT.core && TT.core['world/royal'], ridD = 'royal:' + p.nuoc, rfD = r.factionLive && r.factionLive[ridD];
          var ganHoQuocGoc = function (doiQh) {
            if (!fac) return;
            var sKey = (ryD && typeof ryD.ownSectKey === 'function' ? safe(function () { return ryD.ownSectKey(ctx); }, '') : '') || (fac.ov && fac.ov.id) || (fac.live && fac.live.slot) || fac.id;
            if ((getTierInfo(fac.adm, fac.live).lv || 1) < 3) { fac.adm.tier = 'dai_tong_mon'; fac.adm._modLv = 3; if (fac.live) { fac.live.tier = 'dai_tong_mon'; fac.live.tang = 'dai_tong_mon'; fac.live._modLv = 3; } }
            var rels = r.factionRel || (r.factionRel = {});
            Object.keys(rels).forEach(function (rk) { if (rk.indexOf(ridD) !== -1 && rels[rk] && rels[rk].kind === 'protector') delete rels[rk]; });
            rels[ridD + '|' + sKey] = { kind: 'protector', lord: sKey }; rels[sKey + '|' + ridD] = { kind: 'protector', lord: sKey };
            if (rfD) { if (doiQh) { rfD.dynasty = Object.assign({}, rfD.dynasty || {}, { name: doiQh, since: nam }); if (r.factionOverlay && r.factionOverlay[ridD]) r.factionOverlay[ridD].name = doiQh; } if (Array.isArray(rfD.annals)) rfD.annals.push(new Array(nam, 'head', rfD.head || '')); }
            nc.hoQuocId = sKey; nc.hoQuocTen = tenTa; d.seenRoyalEvents = d.seenRoyalEvents || {}; d.seenRoyalEvents['hq_' + p.nuoc + '_' + sKey] = true;
            if (ryD && typeof ryD.countryNews === 'function') safe(function () { ryD.countryNews(ctx, ridD, tenTa + ' được sắc phong Hộ Quốc Tông Môn.'); });
          };
          if (p.chon === 'pho_thai_tu') { ganHoQuocGoc(''); nc.hoangDe = 'Tân Đế ' + nc.quocHieu; nc.thoCon = 35; if (fac) syncTongMon(r, fac, 2000, 10, 5, 0); ghiThienHaSu(d, nam, 'hoang_trieu', '👑 ' + tenTa + ' phò tá Thái Tử đăng cơ tại ' + nc.quocHieu + ', sắc phong Hộ Quốc Tông Môn!', nc.slot, nc.quocHieu); toast('👑 Phò tá thành công! Trở thành Hộ Quốc Tông Môn ' + nc.quocHieu + '!'); }
          else if (p.chon === 'dao_chinh') { var qMoi = 'Tân ' + (QUOC_TEN_GOC[p.nuoc] || nc.quocHieu); if (nc.hoQuocId && toM && toM.ghiThu) safe(function () { toM.ghiThu(ctx, nc.hoQuocId, 3); }); ganHoQuocGoc(qMoi); nc.quocHieu = qMoi; nc.hoangDe = 'Nghịch Vương ' + qMoi; nc.thoCon = 30; if (fac) syncTongMon(r, fac, 5000, -5, 10, 0); ghiThienHaSu(d, nam, 'hoang_trieu', '⚔ ' + tenTa + ' trợ giúp Nhị Hoàng Tử đảo chính lập nên [' + qMoi + '], bị tông cũ truy nã!', nc.slot, qMoi); toast('⚔ Đảo chính thành công! Quốc hiệu đổi thành ' + qMoi + '!'); }
                    else if (p.chon === 'xung_de' && fac) {
            nc.quocHieu = tenTa + ' Tiên Triều'; nc.hoangDe = 'Thánh Đế ' + (nv.ten || 'Bản Tôn'); nc.thoCon = 999; nc.laMainDe = true;
            apDungMainDeVaoGame(r, nc, fac);
            syncTongMon(r, fac, 8000, 25, 25, 15);
                        ghiThienHaSu(d, nam, 'hoang_trieu', '👑 CHẤN ĐỘNG THIÊN HẠ! ' + (nv.ten || 'Chưởng môn') + ' khởi binh đoạt ngôi, lập nên [' + nc.quocHieu + ']!');
            fxTrongDai('xung_de', 'CHÂN LONG XƯNG ĐẾ · ' + nc.quocHieu.toUpperCase(), (nv.ten || 'Bản Tôn') + ' đăng cơ Hoàng Đế, Chân Long hộ giá, thống ngự giang sơn!');
            toast('👑 Xưng Đế thành công! Lập nên ' + nc.quocHieu + '!');
          }
          else if (p.chon === 'duc_nuoc' && fac) { nc.hoangDe = 'Ấu Đế ' + nc.quocHieu; nc.thoCon = 25; syncTongMon(r, fac, 6000, -10, 8, 0); if (nc.hoQuocId && toM && toM.ghiThu) safe(function () { toM.ghiThu(ctx, nc.hoQuocId, 2); }); ghiThienHaSu(d, nam, 'hoang_trieu', '🔥 ' + tenTa + ' thừa cơ triều đình hỗn loạn cướp đoạt 6.000 LT ngân khố hoàng thất!'); toast('🔥 Cướp đoạt 6.000 LT thành công!'); }
          else { nc.hoangDe = 'Tân Vương ' + nc.quocHieu; nc.thoCon = 32; ghiThienHaSu(d, nam, 'hoang_trieu', '🍃 Triều đình ' + nc.quocHieu + ' tự bình ổn sau biến cố đoạt đích.'); }
                } else if ((p.act === 'khoi_binh' && nc && fac) || (p.act === 'tuyen_chien' && p.fid && fac) || (p.act === 'chong_tap_kich' && d.tapKichSonMon && fac)) {
          if (p.act === 'chong_tap_kich' && p.chon !== 'nghinh_chien') { delete d.tapKichSonMon; syncTongMon(r, fac, -1500, -5, -5, -5); toast('🛡 Đóng chặt hộ tông đại trận cố thủ (-1.500 LT, -5 Uy danh).'); return 'khong_tick'; }
          if (p.act === 'khoi_binh' && (Number(nv.canhGioi) || 0) < 2) { toast('🔒 Cần tối thiểu Trúc Cơ (CG2) mới đủ uy danh khởi binh đoạt ngôi!'); return 'khong_tick'; }
          var lvTa = getTierInfo(fac.adm, fac.live).lv || 1, seatsTa = (r.factionSeats && r.factionSeats[fac.id]) || {};
          var npcIds = Object.keys(seatsTa).map(function (k) { return seatsTa[k]; }).filter(function (id) { return typeof id === 'string' && r.npc && r.npc[id] && r.npc[id].song !== false; });
          var noiThat = Object.keys(seatsTa).filter(function (k) { return k.indexOf('inner_disciple.') === 0 && typeof seatsTa[k] === 'string'; }).length;
          var nongCot = npcIds.length - noiThat, ng0 = Math.max(40, Number(fac.adm.outerCount) || lvTa * 80), na0 = Math.max(10, Number(fac.adm.innerCount) || lvTa * 20);
          var cgM = Number(nv.canhGioi) || 0, capD = p.act === 'khoi_binh' ? 4 : Math.max(1, Math.min(5, Math.round(((r.factionLive && r.factionLive[p.fid || (d.tapKichSonMon && d.tapKichSonMon.fid)] && r.factionLive[p.fid || (d.tapKichSonMon && d.tapKichSonMon.fid)].p) || 60) / 55)));
          var dichId = p.act === 'khoi_binh' ? (nc.hoQuocId || '') : (p.act === 'tuyen_chien' ? p.fid : d.tapKichSonMon.fid);
          var tenDich = p.act === 'khoi_binh' ? ('Triều Đình ' + nc.quocHieu) : (p.act === 'tuyen_chien' ? ((r.factionLive && r.factionLive[p.fid] && (r.factionLive[p.fid].ten || r.factionLive[p.fid].name)) || p.fid) : d.tapKichSonMon.ten);
                    if (p.act === 'chong_tap_kich') delete d.tapKichSonMon;
          var awM = TT && TT.core && TT.core['admin/war'];
          if (dichId && awM && typeof awM.declareWar === 'function' && !fac.adm.war && dichId.indexOf('royal:') !== 0) {
            safe(function () { awM.declareWar(ctx, fac.id, fac.adm, dichId, {}); });
          }
                    moSaBanQuanChien(r, { loai: p.act === 'khoi_binh' ? 'doat_ngoi' : 'tong_chien', nuoc: p.nuoc || '', dichFid: dichId, cap: capD, tieuDe: tenTa + ' vs ' + tenDich,
            ta: { ngoai: ng0, ngoai0: ng0, noiAo: na0, noiAo0: na0, noiThat: noiThat, nongCot: nongCot, npcIds: npcIds, tuongHp: 220 + cgM * 180, tuongAtk: 45 + cgM * 40 },
            dich: { ngoai: capD * 110, noiAo: capD * 25, noiThat: capD * 2, nongCot: capD * 3, tuongHp: 180 + capD * 160, tuongAtk: 38 + capD * 35 }
          }, window.__TD_TT_REDRAW);
                                } else if (p.act === 'truyen_tong_kd' && nc && nc.slot && String(nc.slot).indexOf('slot.') === 0) {
          var tpM = TT.core && TT.core['world/teleport'], tenKd = nc.kinhDo || QUOC_TEN_GOC[p.nuoc];
          if (r.viTri === nc.slot) { toast('📍 Đạo hữu đang ở ngay tại ' + tenKd + ' rồi!'); return 'khong_tick'; }
          var phi = (tpM && tpM.teleportCost) ? Math.max(0, Math.round(safe(function () { return tpM.teleportCost(ctx, nc.slot); }, 150))) : 150;
          if ((nv.linhThach || 0) < phi) { toast('🔒 Thiếu ' + num(phi - (nv.linhThach || 0)) + ' linh thạch dẫn trận!'); return 'khong_tick'; }
          var okTp = (tpM && typeof tpM.teleportTo === 'function') ? safe(function () { return Boolean(tpM.teleportTo(ctx, nc.slot, { source: { kind: 'array' } })); }, false) : false;
          if (!okTp) {
            nv.linhThach -= phi; r.nam = (Number(r.nam) || 1000) + 0.05;
            if (typeof nv.tuoi === 'number') nv.tuoi += 0.05;
            r.viTri = nc.slot; r.subPlace = void 0; r.havenPort = void 0; r.oNoi = nc.slot;
            if (!Array.isArray(r.daKhamPha)) r.daKhamPha = new Array();
            if (r.daKhamPha.indexOf(nc.slot) === -1) r.daKhamPha.push(nc.slot);
            if (tpM && tpM.discoverTeleports) safe(function () { tpM.discoverTeleports(ctx); });
          }
          if (TT.hud && TT.hud.setState) safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: nc.slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: null }; }); });
          if (TT.game && TT.game.store && TT.game.store.setState) safe(function () { TT.game.store.setState(function (st) { return Object.assign({}, st, { run: r }); }); });
          if (TT.game && TT.game.saveNow) safe(function () { TT.game.saveNow(r); });
          toast('🌀 Truyền tống tới ' + tenKd + ' (-' + num(phi) + ' LT · 0,05 năm)!');
                  } else if (p.act === 'trieu_chinh' && nc && nc.laMainDe) {
          var ridTc = 'royal:' + nc.nuoc, rfTc = (r.factionLive && r.factionLive[ridTc]) || {}, stTc = (r.factionSeats && r.factionSeats[ridTc]) || {};
          if (p.loai === 'thu_thue') {
            if (nc.lastThueNam === nam) { toast('⏳ Năm nay triều đình đã thu thuế rồi!'); return 'khong_tick'; }
            nc.lastThueNam = nam;
            var thue = Math.round(1500 + (Number(rfTc.p) || 85) * 25);
            nv.linhThach = (nv.linhThach || 0) + thue;
            if (fac) syncTongMon(r, fac, Math.round(thue * 0.5), 1, 0, 0);
            ghiThienHaSu(d, nam, 'hoang_trieu', '👑 [' + nc.quocHieu + '] ban chiếu thu thuế quốc khố: Hoàng đế nhận +' + num(thue) + ' LT!');
            toast('💰 Thu thuế quốc khố thành công: +' + num(thue) + ' LT!');
          } else if (p.loai === 'tuyen_cam_ve') {
            if ((nv.linhThach || 0) < 1500) { toast('Cần 1.500 LT quân lương tuyển Cấm Vệ!'); return 'khong_tick'; }
            nv.linhThach -= 1500; rfTc.p = Math.min(100, (Number(rfTc.p) || 85) + 8);
            toast('🛡 Chiêu mộ tinh binh Cấm Vệ (-1.500 LT), Thế triều tăng lên ' + Math.round(rfTc.p) + '/100!');
          } else if (p.loai === 'an_dan') {
            if ((nv.linhThach || 0) < 1000) { toast('Cần 1.000 LT phát chẩn an dân!'); return 'khong_tick'; }
            nv.linhThach -= 1000; rfTc.p = Math.min(100, (Number(rfTc.p) || 85) + 6);
            if (fac) syncTongMon(r, fac, 0, 3, 0, 0);
            toast('📜 Ban ân dụ phát chẩn an dân (-1.000 LT, +6 Thế triều, +3 Uy danh)!');
                     } else if (p.loai === 'doi_quoc_hieu' && p.tenMoi) {
            nc.quocHieu = String(p.tenMoi).trim().slice(0, 32); apDungMainDeVaoGame(r, nc, fac);
            ghiThienHaSu(d, nam, 'hoang_trieu', '👑 Hoàng đế hạ chiếu cải quốc hiệu thành [' + nc.quocHieu + ']!'); toast('✨ Đã đổi Quốc Hiệu thành: ' + nc.quocHieu);
          } else if (p.loai === 'chieu_binh') {
            if ((nv.linhThach || 0) < 1000) { toast('Cần 1.000 LT chiêu binh mãi mã!'); return 'khong_tick'; }
            nv.linhThach -= 1000; nc.binhSo = (Number.isFinite(Number(nc.binhSo)) ? Number(nc.binhSo) : 2000) + 500; toast('⚔ Đã chiêu mộ +500 Tinh Binh (Tổng: ' + num(nc.binhSo) + ')!');
          } else if (p.loai === 'phong_ghe' && p.npcKey && r.npc[p.npcKey]) {
            var errG = boNhiemGheHoangTri(r, ridTc, p.nhom, p.npcKey);
            if (errG) { toast('🔒 ' + errG); return 'khong_tick'; }
            var npcP = r.npc[p.npcKey];
            ghiThienHaSu(d, nam, 'hoang_trieu', '👑 Hoàng đế sắc phong [' + npcP.ten + '] làm ' + (npcP._tuocViHoangGia || 'Hoàng Thân') + ' của [' + nc.quocHieu + ']!');
            toast('👑 Đã sắc phong ' + npcP.ten + ' làm ' + (npcP._tuocViHoangGia || 'Hoàng Thân') + '!');
          }
        } else if (p.act === 'xuat_chinh' && p.qTa && p.qDich && p.slotDich) {
          var ncA = td[p.qTa], ncB = td[p.qDich], tIds = Array.isArray(p.tuongIds) ? Array.from(new Set(p.tuongIds)) : new Array();
          if (!Number.isFinite(Number(ncA.binhSo))) ncA.binhSo = 2000;
          var quanXuat = Math.max(300, Math.floor(Number(ncA.binhSo) * 0.4));
          if (Number(ncA.binhSo) < 500) { toast('Quân số triều đình dưới 500 binh, chưa thể xuất chinh!'); return 'khong_tick'; }
          ncA.binhSo = Math.max(0, Number(ncA.binhSo) - quanXuat); var th = tinhThangHanhQuan(r, ncA.slot, p.slotDich), tTen = (r.npc[tIds[0]] && r.npc[tIds[0]].ten) || 'Chủ Tướng', tenSl = tenDiaDanh(r, p.slotDich);
          if (!Array.isArray(d.chienDichList)) d.chienDichList = new Array();
          d.chienDichList.push({ qTa: p.qTa, qDich: p.qDich, slotDich: p.slotDich, thanhTen: tenSl, tuongIds: tIds, tuongTen: tTen, binhSo: quanXuat, siKhi: ncA.siKhi || 80, namToi: Number(r.nam || 1000) + th / 12 });
          var msgXc = '🚩 [' + ncA.quocHieu + '] cử [' + tTen + '] thống lĩnh ' + num(quanXuat) + ' tinh binh xuất chinh đánh [' + tenSl + '] (' + ncB.quocHieu + '), dự kiến ' + th + ' tháng tới nơi!';
          ghiThienHaSu(d, nam, 'chien_tranh', msgXc, p.slotDich, tenSl); toast(msgXc);
        } else if (p.act === 'cong_thanh' && Array.isArray(d.chienDichList) && d.chienDichList[p.cdIdx]) {
          var cd = d.chienDichList.splice(p.cdIdx, 1)[0], capC = cd.slotDich === (td[cd.qDich] && td[cd.qDich].slot) ? 4 : 2;
          moSaBanQuanChien(r, { loai: 'cong_thanh', qTa: cd.qTa, nuoc: cd.qDich, slotDich: cd.slotDich, thanhTen: cd.thanhTen, tuongIds: cd.tuongIds, cap: capC, tieuDe: 'Công Thành [' + cd.thanhTen + '] (' + cd.tuongTen + ')',
            ta: { ngoai: cd.binhSo, ngoai0: cd.binhSo, noiAo: Math.round(cd.binhSo * 0.25), noiAo0: Math.round(cd.binhSo * 0.25), noiThat: cd.tuongIds.length, nongCot: cd.tuongIds.length, npcIds: cd.tuongIds, tuongHp: 450 + capC * 150, tuongAtk: 75 + capC * 35 },
            dich: { ngoai: capC * 260, noiAo: capC * 60, noiThat: capC * 2, nongCot: capC * 3, tuongHp: 350 + capC * 160, tuongAtk: 55 + capC * 32 }
          }, window.__TD_TT_REDRAW);
                        } else if (p.act === 'dau_gia_tp' && d.dauGiaThienPham) {
          var dg = d.dauGiaThienPham, bkDg = initBaoKho(d), bmDg = TT.core && TT.core['character/tui_do'];
          if (p.nguon === 'kho') {
            if ((bkDg.lt || 0) < dg.gia) { toast('Quỹ Bảo Khố không đủ ' + num(dg.gia) + ' LT!'); return 'khong_tick'; }
            bkDg.lt -= dg.gia; bkDg.items[dg.id] = (bkDg.items[dg.id] || 0) + 1; if (!bkDg.itemYears[dg.id]) bkDg.itemYears[dg.id] = nam;
            bkDg.logs.unshift('Năm ' + nam + ': 🔨 Trích ' + num(dg.gia) + ' LT đấu giá thành công [' + dg.ten + '] nhập Bảo Khố.');
          } else {
            if ((nv.linhThach || 0) < dg.gia) { toast('Túi đồ không đủ ' + num(dg.gia) + ' LT!'); return 'khong_tick'; }
            nv.linhThach -= dg.gia;
            if (bmDg && bmDg.nhanVaoTui) bmDg.nhanVaoTui(ctx, dg.id, 1, 'mod'); else nv.tuiDo[dg.id] = (nv.tuiDo[dg.id] || 0) + 1;
          }
          ghiThienHaSu(d, nam, 'the_cuc', '🔨 ' + tenTa + ' vung ' + num(dg.gia) + ' LT tại Hội Đấu Giá Thiên Cơ, áp đảo quần hùng đoạt lấy [' + dg.ten + ']!');
          toast('🔨 Đấu giá thành công! Thu về [' + dg.ten + '] (-' + num(dg.gia) + ' LT)!');
          delete d.dauGiaThienPham;
        } else if (p.act === 'giai_hoa' && p.fid) {
          if ((nv.linhThach || 0) < 2000) { toast('Cần 2.000 LT lễ vật cầu hòa!'); return 'khong_tick'; }
          nv.linhThach -= 2000; if (toM && typeof toM.giaiThu === 'function') safe(function () { toM.giaiThu(ctx, p.fid, 0); }); else if (r.thuOan) delete r.thuOan[p.fid];
          toast('🕊 Đã dâng lễ 2.000 LT hóa giải ân oán!');
        }
        return 'khong_tick';
      });
      mod.addAction('tm_chieu_du_thien_tai', function (ctx, p) {
        var r = ctx.run, d = getData(r), fac = getMyFaction(r), nv = r && r.nhanVat, npc = p.npcKey && r && r.npc && r.npc[p.npcKey];
        if (!fac || !nv || !npc || npc.song === false || npc.daChet) { toast('Mục tiêu không hợp lệ!'); return 'khong_tick'; }
        var isMain = p.suGia === 'player', sg = isMain ? nv : (r.npc && r.npc[p.suGia]);
        if (!sg) { toast('Chưa chọn sứ giả du thuyết!'); return 'khong_tick'; }
        var phiGoc = (new Array(0, 1000, 3000, 8000))[Number(p.bac) || 1] || 1000;
        var phi = isMain ? phiGoc : Math.round(phiGoc * 0.5);
        var curKho = Number(fac.adm.treasury != null ? fac.adm.treasury : (fac.adm.nganKho || 0));
        if (curKho >= phi) syncTongMon(r, fac, -phi, 0);
        else if ((nv.linhThach || 0) >= phi) nv.linhThach -= phi;
        else { toast('Cần ' + num(phi) + ' LT lễ vật bái thiếp!'); return 'khong_tick'; }
        var uy = Number(fac.adm.prestige != null ? fac.adm.prestige : (fac.adm.uyDanh || 0));
        var tyLe = 45 + (isMain ? 15 : 0) + Math.round(uy * 0.25) + ((Number(sg.canhGioi) || 0) - (Number(npc.canhGioi) || 0)) * 10 - (npc.tamTinh === 'hiem' ? 20 : 0);
        tyLe = Math.min(92, Math.max(15, tyLe));
        if (Math.random() * 100 < tyLe) {
          var sSl = (fac.live && fac.live.slot) || fac.adm.slot || r.viTri;
                    var facMod = TT.core && TT.core['world/faction'];
          if (facMod && typeof facMod.placeInFaction === 'function') safe(function () { facMod.placeInFaction(ctx, p.npcKey, fac.id, 'inner_disciple'); });
          npc.theLuc = (fac.ov && fac.ov.id) || fac.id; if (!laNpcDacBietGoc(npc)) npc.danhPhan = 'dong_mon'; npc.haoCam = Math.max(85, Number(npc.haoCam) || 0);
          if (sSl) { npc.noiO = sSl; npc.oHienTai = sSl; }
                    syncTongMon(r, fac, 0, 3, 5, 2);
          var tenTongCd = (fac.live && (fac.live.name || fac.live.ten)) || fac.adm.name || fac.adm.ten || 'Bản Tông';
          var loiOk = '🌟 [' + sg.ten + '] đích thân du thuyết thành công! Thiên tài [' + npc.ten + '] bái nhập [' + tenTongCd + ']!';
          d.suKien = Array.isArray(d.suKien) ? d.suKien : new Array(); d.suKien.unshift({ nam: Math.floor(r.nam || 1000), loai: 'chieu_du', text: loiOk });
          toast(loiOk);
        } else {
          npc.haoCam = Math.min(100, (Number(npc.haoCam) || 0) + 12);
          toast('🍃 [' + npc.ten + '] từ chối nhập môn (Tỷ lệ ' + tyLe + '%), nhưng cảm kích thành ý (+12♥)! Khiến đối phương thiện cảm hơn cho lần sau.');
        }
        return 'khong_tick';
      });
            function ketThucQuanChien(run, qd, win, redraw) {
        var d = getData(run), fac = getMyFaction(run), nv = run.nhanVat, nam = Math.floor(Number(run.nam || 1000));
        var ctx = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content }), dieM = TT.core && TT.core['character/npc_life'];
        var sSl = (fac && ((fac.live && fac.live.slot) || fac.adm.slot)) || run.viTri, tuVong = new Array();
        if (fac) {
          var matNgoai = Math.min(Number(fac.adm.outerCount) || 0, Math.max(0, qd.ta.ngoai0 - qd.ta.ngoai));
          var matNoiAo = Math.min(Number(fac.adm.innerCount) || 0, Math.max(0, qd.ta.noiAo0 - qd.ta.noiAo));
          fac.adm.outerCount = Math.max(0, (Number(fac.adm.outerCount) || 0) - matNgoai);
          fac.adm.innerCount = Math.max(0, (Number(fac.adm.innerCount) || 0) - matNoiAo);
          var rateChet = win ? 0.08 : 0.25, rateThuong = win ? 0.25 : 0.55;
          qd.ta.npcIds.forEach(function (nid) {
            var n = run.npc && run.npc[nid]; if (!n || n.song === false) return;
            if (Math.random() < rateChet && dieM && typeof dieM.dieAt === 'function') { tuVong.push(n.ten); safe(function () { dieM.dieAt(ctx, nid, 'tu_nan', sSl); }); }
            else if (Math.random() < rateThuong) n.thuongThe = Math.min(3, (Number(n.thuongThe) || 0) + (win ? 1 : 2));
          });
        }
        var fDich = qd.dichFid && run.factionLive && run.factionLive[qd.dichFid];
        if (win) {
          var cLt = Math.round(1500 + qd.cap * 1200);
          if (fac) syncTongMon(run, fac, cLt, 15, 20, 10);
          if (fDich) { fDich.p = Math.max(5, (Number(fDich.p) || 60) - 35); if (fDich.p <= 15 && fDich.slot && run.noiChon && run.noiChon[fDich.slot]) run.noiChon[fDich.slot].biDiet = nam; }
                    if (qd.loai === 'cong_thanh' && qd.slotDich && qd.nuoc) {
            var tdC = initTrieuDinh5Nuoc(run, d), ncDich = tdC[qd.nuoc], ncTa = tdC[qd.qTa], bkC = initBaoKho(d);
            if (ncTa) ncTa.binhSo = (Number(ncTa.binhSo) || 0) + Math.max(100, Math.round((qd.ta.ngoai || 0) * 0.85));
            (qd.tuongIds || new Array()).forEach(function (tid, iT) { var ch = (iT === 0 ? 180 : 100) * qd.cap; bkC.congHien[tid] = (bkC.congHien[tid] || 0) + ch; if (run.npc[tid]) run.npc[tid].tuVi = (Number(run.npc[tid].tuVi) || 0) + ch * 2; });
            if (!run.noiChon) run.noiChon = {}; if (!run.noiChon[qd.slotDich]) run.noiChon[qd.slotDich] = {};
            run.noiChon[qd.slotDich].chuNhan = 'nguoi_choi'; run.noiChon[qd.slotDich].tenMoi = (qd.thanhTen || tenDiaDanh(run, qd.slotDich)) + ' (' + ((ncTa && ncTa.quocHieu) || 'Tiên Triều') + ')';
            var conLai = layDaiThanhTriNuoc(run, qd.nuoc).filter(function (t) { return !(run.noiChon[t.id] && run.noiChon[t.id].chuNhan === 'nguoi_choi'); });
            if (!conLai.length && ncDich) {
              ncDich.quocHieu = (ncTa ? ncTa.quocHieu : 'Tiên Triều') + ' · ' + QUOC_TEN_GOC[qd.nuoc]; ncDich.hoangDe = 'Thánh Đế ' + nv.ten; ncDich.thoCon = 999; ncDich.laMainDe = true;
              apDungMainDeVaoGame(run, ncDich, fac);
              var thongNhat = QUOC_GIA_5.every(function (q5) { return tdC[q5] && tdC[q5].laMainDe; });
              if (thongNhat) { fxTrongDai('xung_de', 'NHẤT THỐNG THIÊN HẠ · VẠN TRIỀU QUY TÔNG', nv.ten + ' bình định ngũ quốc, chân long cửu châu quy về một mối!'); ghiThienHaSu(d, nam, 'hoang_trieu', '👑 THIÊN HẠ NHẤT THỐNG! Ngũ quốc quy phục dưới trướng [' + (ncTa && ncTa.quocHieu) + ']!'); }
              else ghiThienHaSu(d, nam, 'hoang_trieu', '🏯 DIỆT QUỐC! Toàn cõi [' + QUOC_TEN_GOC[qd.nuoc] + '] đã quy phục Tiên Triều!');
            }
          } else if (qd.loai === 'doat_ngoi' && qd.nuoc) {
            var td = initTrieuDinh5Nuoc(run, d), nc = td[qd.nuoc], tenTa = fac ? ((fac.live && (fac.live.name || fac.live.ten)) || fac.adm.ten || 'Thiên Đạo') : nv.ten;
            nc.quocHieu = tenTa + ' Tiên Triều'; nc.hoangDe = 'Thánh Đế ' + nv.ten; nc.thoCon = 999; nc.laMainDe = true;
            apDungMainDeVaoGame(run, nc, fac);
          }
        } else {
          if (nv) { nv.thuongThe = 3; nv.tuVi = Math.floor((Number(nv.tuVi) || 0) * 0.7); }
          if (fac) { var curLt = Number(fac.adm.treasury != null ? fac.adm.treasury : (fac.adm.nganKho || 0)); syncTongMon(run, fac, -Math.round(curLt * 0.3), -20, -30, -15); }
        }
        var baoCao = (win ? '🏆 ĐẠI THẮNG [' : '💀 ĐẠI BẠI [') + qd.tieuDe + ']: Ngoại môn tổn thất ' + (qd.ta.ngoai0 - qd.ta.ngoai) + ', Nội môn tổn thất ' + (qd.ta.noiAo0 - qd.ta.noiAo) + (tuVong.length ? (', TỬ TRẬN: ' + tuVong.join(', ')) : ', Nòng cốt bảo toàn') + '!';
        ghiThienHaSu(d, nam, 'chien_tranh', baoCao); toast(baoCao); if (redraw) redraw();
      }
                  function moSaBanQuanChien(run, qd, redraw) {
        if (!document.body || document.getElementById('td-tt-quanchien')) return;
        if (!document.getElementById('td-sb-fx-css')) {
          var css = el('style', '', '@keyframes sbShake{0%,100%{transform:translate(0)}25%{transform:translate(-5px,2px)}50%{transform:translate(5px,-2px)}75%{transform:translate(-3px,1px)}}@keyframes sbFloat{0%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-28px)}}@keyframes sbFlash{0%{box-shadow:0 0 14px #f59e0b}100%{box-shadow:none}}.sb-shake{animation:sbShake .3s}.sb-flash{animation:sbFlash .4s}.sb-dmg{position:absolute;left:50%;top:10%;font-weight:900;font-size:12px;text-shadow:0 1px 2px #000;pointer-events:none;z-index:99;animation:sbFloat .7s forwards;white-space:nowrap}');
          css.id = 'td-sb-fx-css'; document.head.appendChild(css);
        }
        var cap = Math.max(1, Math.min(5, Number(qd.cap) || 1)), LAN = ['Tả Dực', 'Trung Quân', 'Hữu Dực'], THE = ['atk', 'def', 'amb'];
        var LBL = { atk: '⚔ Công', def: '🛡 Thủ', amb: '⚡ Phục' }, HE = { kim: '🪙Kim', moc: '🌿Mộc', thuy: '💧Thủy', hoa: '🔥Hỏa', tho: '⛰Thổ' }, KHAC = { kim: 'moc', moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim' };
        var TRAN = [{ id: 'tu_tuong', ten: '🛡 Tứ Tượng Trận' }, { id: 'tru_tien', ten: '⚔ Tru Tiên Kiếm' }, { id: 'huyen_vu', ten: '🐢 Huyền Vũ Trận' }, { id: 'bat_mon', ten: '🌀 Bát Môn Giáp' }];
        var fac = getMyFaction(run), dSb = getData(run), bkSb = initBaoKho(dSb), seats = (fac && run.factionSeats && run.factionSeats[fac.id]) || {}, npcs = run.npc || {};
        var elds = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && npcs[seats[k]] && npcs[seats[k]].song !== false; }).map(function (k) { return npcs[seats[k]]; }).slice(0, 9);
        if (!elds.length) elds = [{ ten: 'Trưởng Lão Thủ Tọa', canhGioi: Math.max(1, Number((run.nhanVat && run.nhanVat.canhGioi) || 1)), linhCan: { he: ['hoa'] } }];
        var dtThat = Object.keys(npcs).filter(function (k) { var n = npcs[k]; return n && n.song !== false && !n.daChet && fac && (n.theLuc === fac.id || String(n.seat || '').indexOf('disciple') !== -1); });
        var dtAo = (Number(qd.ta.ngoai0) || 40) + (Number(qd.ta.noiAo0) || 10), nTl = Math.min(9, elds.length), pThat = Math.floor(dtThat.length / nTl), pAo = Math.max(4, Math.floor(dtAo / nTl));
        var taDoi = elds.map(function (e, i) { var cg = Number(e.canhGioi) || 1, th = pThat + (i < dtThat.length % nTl ? 1 : 0), lc = (e.spiritRoot && e.spiritRoot.he) || (e.linhCan && e.linhCan.he) || ['kim'], hp = 240 + cg * 110 + th * 55 + pAo * 3; return { ten: e.ten, he: lc[0] || 'kim', lan: i % 3, the: THE[i % 3], hp: hp, max: hp, atk: 42 + cg * 22 + th * 14 + Math.round(pAo * 0.7), no: 40, th: th, ao: pAo }; });
        var dichDoi = [0, 1, 2].map(function (i) { var hpD = Math.round((260 + cap * 140) * Math.ceil(nTl / 2.2)); return { ten: 'Địch Tướng #' + (i + 1), he: ['moc', 'hoa', 'kim'][i], lan: i, the: THE[(i + 1) % 3], hp: hpD, max: hpD, atk: Math.round((45 + cap * 28) * Math.ceil(nTl / 2.2)) }; });
        var maxTa = Math.max(800, Number(qd.ta.tuongHp) * 3 || 1500), maxDich = Math.max(800, Number(qd.dich.tuongHp) * 3 || 1500);
        var selIdx = 0, st = { tran: 'tu_tuong', hiep: 1, sel: 0, hpTa: maxTa, maxTa: maxTa, hpDich: maxDich, maxDich: maxDich, dan: true, phu: true };
        var aiDanQuanDich = function () { dichDoi.forEach(function (du, i) { if (du.hp > 0) { du.lan = (i + st.hiep) % 3; du.the = THE[(st.hiep + i) % 3]; } }); };
                var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(12,8,5,.9);display:flex;align-items:center;justify-content:center;padding:8px;font-family:"Noto Serif",Georgia,serif;'); ov.id = 'td-tt-quanchien';
        var box = el('div', 'position:relative;width:min(96vw,520px);max-height:92vh;overflow-y:auto;background:#fdf6e7;border:2px solid #991b1b;border-radius:10px;padding:9px;display:grid;gap:5px;color:#2b241d;');
        var hdr = el('div', 'text-align:center;font-weight:700;font-size:12px;color:#991b1b;', '⚔ SA BÀN THỦ THÀNH (' + nTl + '/9 Ô TRƯỞNG LÃO · ' + '★'.repeat(cap) + ') · ' + qd.tieuDe);
        var infoBox = el('div', 'display:grid;gap:4px;font-size:10px;');
        var logBox = el('div', 'height:78px;overflow-y:auto;padding:5px;background:#fffaf0;border:1px solid #cbbd9f;border-radius:5px;font-size:10px;display:grid;align-content:start;gap:2px;');
        var cmdBox = el('div', 'display:grid;gap:4px;');
        var khacChe = function (a, b) { return (a === 'amb' && b === 'atk') ? 1.4 : ((a === 'atk' && b === 'def') ? 1.25 : ((a === 'def' && b === 'amb') ? 0.65 : 1)); };
        var mkHp = function (lbl, cur, max, clr, rev) { var w = el('div', 'position:relative;padding:4px 6px;background:#fffaf0;border:1.5px solid ' + clr + ';border-radius:6px;display:grid;gap:2px;'), b = el('div', 'height:7px;background:#d6cbb5;border-radius:99px;overflow:hidden;display:flex;' + (rev ? 'justify-content:flex-end;' : '')); b.append(el('div', 'height:100%;width:' + Math.round(Math.max(0, cur) / max * 100) + '%;background:' + clr + ';transition:width .35s;')); w.append(el('div', 'font-size:10px;font-weight:700;color:' + clr + ';', lbl + ' (' + Math.max(0, cur) + '/' + max + ')'), b); return w; };
        var cols = [], targets = {};
        var ve = function (fx) {
          infoBox.innerHTML = ''; cmdBox.innerHTML = ''; cols = [];
          var hpTaEl = mkHp('👑 Tông Chủ: ' + ((run.nhanVat && run.nhanVat.ten) || 'Bản Tôn'), st.hpTa, st.maxTa, '#15803d', false), hpDichEl = mkHp('🔥 Tông Chủ Địch', st.hpDich, st.maxDich, '#b91c1c', true);
          targets = { ta: hpTaEl, dich: hpDichEl };
          var bar2 = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:5px;'); bar2.append(hpTaEl, hpDichEl);
          var qlTa = taDoi.reduce(function (s, x) { return s + (x.hp > 0 ? x.hp + x.atk * 3 : 0); }, 0), qlDich = dichDoi.reduce(function (s, x) { return s + (x.hp > 0 ? x.hp + x.atk * 3 : 0); }, 0);
          var rTr = el('div', 'display:grid;grid-template-columns:repeat(2,1fr);gap:3px;');
          TRAN.forEach(function (t) { rTr.append(btn(t.ten, function () { st.tran = t.id; logBox.append(el('div', 'color:#b45309;', '🌀 Khai mở: ' + t.ten)); ve(); }, st.tran === t.id)); });
          infoBox.append(bar2, el('div', 'padding:3px 6px;background:#fef3c7;border:1px solid #d97706;border-radius:5px;font-weight:700;display:flex;justify-content:space-between;', '⚔ Quân Lực Ta: ' + num(qlTa) + ' (' + dtThat.length + ' thật·' + dtAo + ' ảo) | 🔥 Địch: ' + num(qlDich)), rTr);
          var grid3 = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
          [0, 1, 2].forEach(function (lIdx) {
            var col = el('div', 'position:relative;padding:4px;background:#efe6d2;border:1px solid #cbbd9f;border-radius:6px;display:grid;gap:3px;align-content:start;');
            col.append(el('div', 'text-align:center;font-weight:700;color:#7a1f1a;border-bottom:1px solid #d6cbb5;padding-bottom:2px;', LAN[lIdx])); cols.push(col);
            var dL = dichDoi.filter(function (u) { return u.lan === lIdx && u.hp > 0; }), tL = taDoi.filter(function (u) { return u.lan === lIdx && u.hp > 0; });
            if (!dL.length) col.append(el('div', 'padding:2px;text-align:center;font-size:8.5px;color:#b91c1c;border:1px dashed #dc2626;border-radius:3px;', '⚠ Cánh địch trống'));
            dL.forEach(function (u) { col.append(el('div', 'padding:3px 4px;background:#fef2f2;border-left:3px solid #dc2626;border-radius:4px;font-size:9px;', u.ten + ' (' + (HE[u.he] || u.he) + ')\n' + LBL[u.the] + ' · HP:' + u.hp)); });
            if (!tL.length) col.append(el('div', 'padding:2px;text-align:center;font-size:8.5px;color:#15803d;border:1px dashed #15803d;border-radius:3px;', '⚠ Cánh ta trống'));
            taDoi.forEach(function (u, idx) {
              if (u.lan !== lIdx || u.hp <= 0) return;
              var cU = el('div', 'padding:3px 4px;background:' + (selIdx === idx ? '#fef3c7' : '#eefbf3') + ';border:1.5px solid ' + (selIdx === idx ? '#d97706' : '#15803d') + ';border-radius:4px;font-size:9px;cursor:pointer;line-height:1.25;', '👑 ' + u.ten + ' (' + (HE[u.he] || u.he) + ')\n👥 ' + u.th + ' thật+' + u.ao + ' ảo · ' + LBL[u.the] + '\nHP:' + u.hp + ' · Nộ:' + u.no + '%');
              cU.onclick = function () { selIdx = idx; ve(); }; col.append(cU);
            });
            grid3.append(col);
          });
          infoBox.append(grid3);
                    var end = st.hpTa <= 0 || st.hpDich <= 0 || st.hiep > 8;
          if (end) {
            var hpCon = taDoi.reduce(function (s, u) { return s + Math.max(0, u.hp); }, 0), hpMax = taDoi.reduce(function (s, u) { return s + u.max; }, 1);
            qd.ta.ngoai = Math.round(qd.ta.ngoai0 * (hpCon / hpMax)); qd.ta.noiAo = Math.round(qd.ta.noiAo0 * (hpCon / hpMax));
            var w = st.hpDich <= 0 || (st.hpTa > 0 && st.hpTa >= st.hpDich);
            cmdBox.append(btn(w ? '🏆 Thu Quân Khải Hoàn' : '🏃 Thu Quân Rút Lui', function () { ov.remove(); ketThucQuanChien(run, qd, w, redraw); }, w)); return;
          }
          var uSel = taDoi[selIdx] && taDoi[selIdx].hp > 0 ? taDoi[selIdx] : taDoi.find(function (u) { return u.hp > 0; });
          if (uSel) {
            var rCtl = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:3px;'), rSk = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:3px;');
            rCtl.append(btn('◀ Trái', function () { uSel.lan = (uSel.lan + 2) % 3; ve(); }), btn('🔄 ' + LBL[uSel.the], function () { uSel.the = THE[(THE.indexOf(uSel.the) + 1) % 3]; ve(); }), btn('Phải ▶', function () { uSel.lan = (uSel.lan + 1) % 3; ve(); }));
            rSk.append(btn('🔥 Kỹ (' + uSel.no + '%)', function () { uSel.no = 0; var d = dichDoi.find(function (x) { return x.hp > 0; }); if (d) d.hp = Math.max(0, d.hp - 280); else st.hpDich = Math.max(0, st.hpDich - 280); logBox.append(el('div', 'color:#dc2626;', '💥 ' + uSel.ten + ' tung Tuyệt Kỹ gây 280 sát thương!')); ve([{ el: d ? d.lan : 'dich', t: '💥 -280', c: '#dc2626' }]); }, uSel.no >= 100, uSel.no < 100), btn('💊 Hồi Xuân', function () { st.dan = false; taDoi.forEach(function (x) { if (x.hp > 0) x.hp = Math.min(x.max, x.hp + 150); }); logBox.append(el('div', 'color:#15803d;', '💊 Hồi Xuân Đan: +150 HP toàn quân!')); ve([{ el: 0, t: '+150', c: '#15803d' }, { el: 1, t: '+150', c: '#15803d' }, { el: 2, t: '+150', c: '#15803d' }]); }, false, !st.dan), btn('⚡ Lôi Phù', function () { st.phu = false; dichDoi.forEach(function (x) { if (x.hp > 0) x.hp = Math.max(0, x.hp - 140); }); logBox.append(el('div', 'color:#d97706;', '⚡ Tế Lôi Phù giáng sét 3 làn địch!')); ve([{ el: 0, t: '⚡-140', c: '#d97706' }, { el: 1, t: '⚡-140', c: '#d97706' }, { el: 2, t: '⚡-140', c: '#d97706' }]); }, false, !st.phu));
            cmdBox.append(rCtl, rSk);
          }
          cmdBox.append(btn('⚔ Khai Chiến Hiệp ' + st.hiep + '/8', function () {
            var pops = [];
            [0, 1, 2].forEach(function (lIdx) {
              var tL = taDoi.filter(function (u) { return u.lan === lIdx && u.hp > 0; }), dL = dichDoi.filter(function (u) { return u.lan === lIdx && u.hp > 0; });
              if (tL.length && dL.length) {
                var mulT = (st.tran === 'tru_tien' && lIdx === 1) ? 1.35 : 1, dmg = tL.reduce(function (s, tu) { tu.no = Math.min(100, tu.no + 30); return s + Math.round(tu.atk * khacChe(tu.the, dL[0].the) * (KHAC[tu.he] === dL[0].he ? 1.25 : 1) * mulT); }, 0);
                dL[0].hp = Math.max(0, dL[0].hp - dmg);
                var dBack = Math.round(dL[0].atk * khacChe(dL[0].the, tL[0].the) * (st.tran === 'tu_tuong' && st.hiep <= 3 ? 0.75 : 1));
                tL[0].hp = Math.max(0, tL[0].hp - dBack);
                if (st.tran === 'huyen_vu' && tL[0].the === 'def') dL[0].hp = Math.max(0, dL[0].hp - Math.round(dBack * 0.3));
                pops.push({ el: lIdx, t: '⚔ -' + dmg, c: '#b45309' });
              } else if (tL.length) { var dTc = tL.reduce(function (s, tu) { tu.no = Math.min(100, tu.no + 30); return s + tu.atk; }, 0); st.hpDich = Math.max(0, st.hpDich - dTc); logBox.append(el('div', 'color:#dc2626;', '⚡ Cánh ' + LAN[lIdx] + ' địch trống! Đánh thẳng Tông Chủ Địch -' + dTc + ' HP!')); pops.push({ el: 'dich', t: '💥 -' + dTc, c: '#dc2626' }); }
              else if (dL.length) { var dTa = dL.reduce(function (s, du) { return s + du.atk; }, 0); st.hpTa = Math.max(0, st.hpTa - dTa); logBox.append(el('div', 'color:#991b1b;', '🚨 Cánh ' + LAN[lIdx] + ' bỏ trống! Địch tập kích Bản Tôn -' + dTa + ' HP!')); pops.push({ el: 'ta', t: '🩸 -' + dTa, c: '#991b1b' }); }
            });
            logBox.scrollTop = logBox.scrollHeight; st.hiep++; aiDanQuanDich(); ve(pops);
          }, true));
          (fx || []).forEach(function (f) { box.classList.remove('sb-shake'); void box.offsetWidth; box.classList.add('sb-shake'); var tg = typeof f.el === 'number' ? cols[f.el] : targets[f.el]; if (!tg) return; tg.classList.remove('sb-flash'); void tg.offsetWidth; tg.classList.add('sb-flash'); var p = el('div', 'color:' + f.c + ';', f.t); p.className = 'sb-dmg'; tg.appendChild(p); setTimeout(function () { p.remove(); }, 700); });
        };
        ve(); box.append(hdr, infoBox, logBox, cmdBox); ov.append(box); document.body.appendChild(ov);
      }
                        function moModalThietTrieu(run, nc, redraw) {
        if (!document.body || !nc || document.getElementById('td-tt-thiet-trieu')) return;
        var rid = 'royal:' + nc.nuoc, st = (run.factionSeats && run.factionSeats[rid]) || {}, npcs = run.npc || {};
        var gheIds = Object.keys(st).filter(function (k) { return typeof st[k] === 'string' && st[k] !== 'player' && npcs[st[k]]; });
        var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,6,.84);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Noto Serif",Georgia,serif;'); ov.id = 'td-tt-thiet-trieu';
        var box = el('div', 'width:min(94vw,440px);max-height:88vh;overflow-y:auto;background:linear-gradient(180deg,#fffbeb,#fef3c7);border:2px solid #b45309;border-radius:12px;padding:13px;display:grid;gap:7px;color:#2b241d;box-shadow:0 12px 32px rgba(0,0,0,.65);');
        var stat4 = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;text-align:center;');
        new Array(new Array('⚔ Quân số', num(nc.binhSo || 2000)), new Array('🔥 Sĩ khí', (nc.siKhi || 80) + '%'), new Array('🎖 Cấp quân', 'Cấp ' + (nc.capQuan || 1)), new Array('👑 Hoàng thân', gheIds.length + '/26')).forEach(function (x) {
          var c = el('div', 'padding:4px 2px;background:#fffaf0;border:1px solid #d97706;border-radius:6px;');
          c.append(el('div', 'font-size:9.5px;color:#78350f;', x[0]), el('div', 'font-weight:700;font-size:11px;color:#7a1f1a;', x[1])); stat4.append(c);
        });
        var inpQh = el('input', 'width:100%;padding:5px 7px;border:1px solid #b45309;border-radius:5px;background:#fffaf0;box-sizing:border-box;font-size:11px;'); inpQh.placeholder = 'Đổi Quốc Hiệu mới (' + nc.quocHieu + ')...';
        var rQh = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;'); rQh.append(inpQh, btn('📜 Đổi Quốc Hiệu', function () { if (!inpQh.value.trim()) return; TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'trieu_chinh', loai: 'doi_quoc_hieu', nuoc: nc.nuoc, tenMoi: inpQh.value }); ov.remove(); if (redraw) redraw(); }, true));
        var rBinh = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
        rBinh.append(btn('⚔ Chiêu Binh (+500 · 1k LT)', function () { TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'trieu_chinh', loai: 'chieu_binh', nuoc: nc.nuoc }); ov.remove(); if (redraw) redraw(); }, true),
          btn('🛡 Luyện Binh (+Sĩ Khí · 1.5k LT)', function () { TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'trieu_chinh', loai: 'tuyen_cam_ve', nuoc: nc.nuoc }); ov.remove(); if (redraw) redraw(); }, false));
        box.append(el('div', 'text-align:center;font-weight:700;font-size:14px;color:#7a1f1a;border-bottom:1.5px solid #d97706;padding-bottom:6px;', '👑 THIẾT TRIỀU · ' + nc.quocHieu.toUpperCase()),
          el('div', 'text-align:center;font-size:10.5px;color:#78350f;', '📍 Kinh đô: ' + (nc.kinhDo || QUOC_TEN_GOC[nc.nuoc]) + ' · 🛡 Hộ quốc: ' + (nc.hoQuocTen || 'Bản Tông')), stat4,
          btn('💰 Chiếu Thu Thuế Quốc Khố (1 lần/năm)', function () { TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'trieu_chinh', loai: 'thu_thue', nuoc: nc.nuoc }); ov.remove(); if (redraw) redraw(); }, false), rQh, rBinh);
        if (gheIds.length) {
          var dsGheTxt = gheIds.slice(0, 8).map(function (sk) { var n = npcs[st[sk]]; return (n._tuocViHoangGia || 'Hoàng thân') + ': ' + n.ten; }).join(' · ');
          box.append(el('div', 'padding:5px 7px;background:#fffaf0;border:1px solid #d97706;border-radius:6px;font-size:10px;color:#451a03;line-height:1.4;', '🏛 Tại vị: ' + dsGheTxt + (gheIds.length > 8 ? (' (+' + (gheIds.length - 8) + ' vị)') : '')));
        }
                var nmTt = phanLoaiNhanMach(run);
                var dsTv = nmTt.dao_lu.concat(nmTt.con_chau, nmTt.gia_dinh, nmTt.do_de, nmTt.bang_huu).map(function (x) { return x.key; });
        var sel = el('select', 'width:100%;padding:5px;border:1px solid #b45309;border-radius:4px;background:#fffaf0;font-size:11px;');
        sel.append(el('option', '', '-- Chọn người thân / đồng môn / bằng hữu (' + dsTv.length + ') --'));
        dsTv.forEach(function (k) { var n = npcs[k], o = el('option', '', n.ten + (n._tuocViHoangGia ? (' [' + n._tuocViHoangGia + ']') : '') + ' · ' + tenCanhGioi(n.canhGioi, n.tieuCanhGioi)); o.value = k; sel.append(o); });
        var rPf = el('div', 'display:grid;grid-template-columns:repeat(2,1fr);gap:4px;');
        rPf.append(btn('👑 Lập Thái Tử', function () { if (!sel.value) return toast('Chọn người!'); TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'trieu_chinh', loai: 'phong_ghe', nhom: 'thai_tu', nuoc: nc.nuoc, npcKey: sel.value }); ov.remove(); if (redraw) redraw(); }, true),
          btn('🧙 Phong Quốc Sư', function () { if (!sel.value) return toast('Chọn người!'); TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'trieu_chinh', loai: 'phong_ghe', nhom: 'quoc_su', nuoc: nc.nuoc, npcKey: sel.value }); ov.remove(); if (redraw) redraw(); }, false),
          btn('👸 Hậu Phi / Đại Thần', function () { if (!sel.value) return toast('Chọn người!'); TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'trieu_chinh', loai: 'phong_ghe', nhom: 'hau_phi', nuoc: nc.nuoc, npcKey: sel.value }); ov.remove(); if (redraw) redraw(); }, false),
          btn('🏯 Vương Gia / Quận Chúa', function () { if (!sel.value) return toast('Chọn người!'); TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'trieu_chinh', loai: 'phong_ghe', nhom: 'hoang_than', nuoc: nc.nuoc, npcKey: sel.value }); ov.remove(); if (redraw) redraw(); }, true));
        box.append(sel, rPf, btn('✕ Bãi Triều (Đóng)', function () { ov.remove(); }, false)); ov.append(box); document.body.appendChild(ov);
      }
      function moModalXuatChinh(run, qDich, redraw) {
        if (!document.body || document.getElementById('td-tt-xuat-chinh')) return;
        var d = getData(run), td = initTrieuDinh5Nuoc(run, d), qTa = QUOC_GIA_5.find(function (q) { return td[q] && td[q].laMainDe; });
        if (!qTa) return;
        var ncTa = td[qTa], ncDich = td[qDich], npcs = run.npc || {}, dsThanh = layDaiThanhTriNuoc(run, qDich).filter(function (t) { return !(run.noiChon && run.noiChon[t.id] && run.noiChon[t.id].chuNhan === 'nguoi_choi'); });
        if (!dsThanh.length) { toast('🏆 Toàn bộ đại thành trì của [' + ncDich.quocHieu + '] đã quy phục Tiên Triều!'); return; }
        var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,6,.85);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Noto Serif",Georgia,serif;'); ov.id = 'td-tt-xuat-chinh';
        var box = el('div', 'width:min(94vw,430px);background:linear-gradient(180deg,#fdf6e7,#efe2c4);border:2px solid #991b1b;border-radius:10px;padding:13px;display:grid;gap:7px;color:#2b241d;');
        var selTh = el('select', 'width:100%;padding:5px;border:1px solid #8c6239;background:#fffaf0;font-size:11px;');
        dsThanh.forEach(function (t) { var th = tinhThangHanhQuan(run, ncTa.slot, t.id), o = el('option', '', (t.loai === 'kinh_do' ? '👑 Kinh Đô ' : '🏯 Thành ') + t.ten + ' (Hành quân ~' + th + ' tháng)'); o.value = t.id; selTh.append(o); });
                var nmXc = phanLoaiNhanMach(run);
                var dsTuong = nmXc.dao_lu.concat(nmXc.con_chau, nmXc.gia_dinh, nmXc.do_de, nmXc.bang_huu).map(function (x) { return x.key; });
        var mkSelT = function (lbl) { var s = el('select', 'width:100%;padding:5px;border:1px solid #8c6239;background:#fffaf0;font-size:11px;'); s.append(el('option', '', lbl)); dsTuong.forEach(function (k) { var n = npcs[k], o = el('option', '', n.ten + (n._tuocViHoangGia ? (' [' + n._tuocViHoangGia + ']') : '') + ' · ' + tenCanhGioi(n.canhGioi, n.tieuCanhGioi)); o.value = k; s.append(o); }); return s; };
        var sT1 = mkSelT('-- Chọn Chủ Tướng xuất chinh --'), sT2 = mkSelT('-- Chọn Phó Tướng 1 (Tùy chọn) --'), sT3 = mkSelT('-- Chọn Phó Tướng 2 (Tùy chọn) --');
        box.append(el('div', 'text-align:center;font-weight:700;font-size:13.5px;color:#991b1b;', '⚔ ĐIỀU BINH XUẤT CHINH · ' + ncDich.quocHieu.toUpperCase()),
          el('div', 'font-size:11px;', '• Quân kho hiện có: <b>' + num(ncTa.binhSo || 2000) + ' tinh binh</b> (Xuất chinh tối đa 50% quân số mỗi đạo)'), selTh, sT1, sT2, sT3,
          btn('🚩 Hạ Lệnh Xuất Quân', function () { if (!sT1.value) return toast('Phải cử Chủ Tướng!'); ov.remove(); TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'xuat_chinh', qTa: qTa, qDich: qDich, slotDich: selTh.value, tuongIds: new Array(sT1.value, sT2.value, sT3.value).filter(Boolean) }); if (redraw) redraw(); }, true),
          btn('✕ Thu Lệnh', function () { ov.remove(); }, false));
        ov.append(box); document.body.appendChild(ov);
      }
      function moModalDoatDich(run, info, redraw) {
        if (!document.body || !info || document.getElementById('td-tt-doat-dich')) return;
        var fac = getMyFaction(run), ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,6,.82);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Noto Serif",Georgia,serif;'); ov.id = 'td-tt-doat-dich';
        var box = el('div', 'width:min(94vw,430px);max-height:86vh;overflow-y:auto;background:linear-gradient(180deg,#fdf6e7,#efe2c4);border:2px solid #b91c1c;border-radius:10px;padding:13px;display:grid;gap:7px;color:#2b241d;box-shadow:0 10px 30px rgba(0,0,0,.6);');
        box.append(el('div', 'text-align:center;font-weight:700;font-size:13.5px;color:#991b1b;border-bottom:1px solid #cbbd9f;padding-bottom:5px;', '👑 BIẾN CỐ TRIỀU ĐÌNH · HOÀNG ĐẾ BĂNG HÀ'),
          el('div', 'font-size:11.5px;line-height:1.45;', '• [' + info.cuHoangDe + '] tại [' + info.quocHieu + '] vừa băng hà! Thái Tử và Nhị Hoàng Tử đang tranh đoạt ngôi báu:'));
        var opts = new Array(new Array('pho_thai_tu', '👑 Phò Tá Thái Tử (Lên Hộ Quốc Tông · +2k LT, +10 UD)'), new Array('dao_chinh', '⚔ Ủng Hộ Nhị Hoàng Tử Đảo Chính (Đổi quốc hiệu · +5k LT, bị truy nã)'), new Array('xung_de', '🔥 Tự Lập Vương Triều · Xưng Đế Đoạt Ngôi (Thu thuế hằng năm)'), new Array('duc_nuoc', '💰 Đục Nước Béo Cò Cướp Ngân Khố (+6k LT · Kết thù Hộ Quốc)'), new Array('quan_ho', '🍃 Tọa Sơn Quan Hổ Đấu (Giữ trung lập)'));
        opts.forEach(function (o) {
          if (o[0] === 'xung_de' && !fac) return;
          var b = btn(o[1], function () { ov.remove(); TT.game.modAction(MOD_ID, 'tm_thien_ha', { act: 'doat_dich', nuoc: info.nuoc, chon: o[0] }); if (redraw) redraw(); }, o[0] === 'xung_de' || o[0] === 'pho_thai_tu');
          b.style.cssText += ';white-space:normal;text-align:left;line-height:1.35;min-height:36px;'; box.append(b);
        });
        ov.append(box); document.body.appendChild(ov);
      }
        window.__TD_TT_API = { el: el, btn: btn, toast: toast, safe: safe, getData: getData, layDanhSachNPC: layDanhSachNPC };
                          safe(function () {
        var st0 = tt.state && tt.state(), r0 = st0 && st0.run, nv0 = r0 && r0.nhanVat, ok0 = ['ha', 'trung', 'thuong', 'hoan_my'], map0 = { phe: 'ha', kem: 'ha', vo: 'ha', pham: 'trung', kha: 'thuong', tot: 'thuong', thien_tai: 'thuong', thien_kieu: 'thuong', cuc: 'hoan_my' };
        if (r0 && nv0) {
                        var sv0 = tt.core && tt.core['kernel/save_validation'], needSave = Boolean(r0.giaPhaMod || r0.tongMon || r0._tdThaiEscape || st0.saveWarning);
       var donCaySo = function (obj, lv) {
         if (!obj || typeof obj !== 'object' || lv > 25) return;
         Object.keys(obj).forEach(function (k) {
           var v = obj[k];
           if (typeof v === 'number' && !Number.isFinite(v)) { obj[k] = 0; needSave = true; }
           else if (v && typeof v === 'object') donCaySo(v, lv + 1);
         });
       };
       donCaySo(r0, 0);
                            if (r0._tdThaiEscape !== void 0) { delete r0._tdThaiEscape; needSave = true; }
       if (r0.admin && r0.admin['new:clan_royal']) {
         var slOld = r0.admin['new:clan_royal'].slot;
         delete r0.admin['new:clan_royal']; if (r0.factionLive) delete r0.factionLive['new:clan_royal']; if (r0.factionOverlay) delete r0.factionOverlay['new:clan_royal']; if (r0.factionSeats) delete r0.factionSeats['new:clan_royal'];
         if (slOld && r0.noiChon && r0.noiChon[slOld] && r0.noiChon[slOld].loai === 'kinh_do') { delete r0.noiChon[slOld].tenMoi; delete r0.noiChon[slOld].tenSeed; }
         needSave = true;
       }
       if (r0.tongMon && (!sv0 || !sv0.validRun(r0))) { delete r0.tongMon; needSave = true; }
              var fixTierMap = { ho_quoc_tong: ['dai_tong_mon', 4], tien_tong: ['dai_tong_mon', 5], dai_tong: ['dai_tong_mon', 3], hoang_toc: ['the_gia', 5] };
                                          Object.keys(r0.admin || {}).forEach(function (fk) {
         var ad = r0.admin[fk]; if (!ad) return;
         if (fk.indexOf('royal:') === 0 || ad.kind === 'royal') { delete r0.admin[fk]; needSave = true; return; }
         if (!ad.works || typeof ad.works !== 'object') { ad.works = {}; needSave = true; }
         if (fixTierMap[ad.tier]) { ad._modLv = ad._modLv || fixTierMap[ad.tier][1]; ad.tier = fixTierMap[ad.tier][0]; needSave = true; }
       });
       var tdBoot = (r0.modData && r0.modData[MOD_ID] && r0.modData[MOD_ID].trieuDinh) || {};
       var qDeBoot = QUOC_GIA_5.find(function (q) { return tdBoot[q] && tdBoot[q].laMainDe; });
       if (qDeBoot && (!r0.clanJoin || String(r0.clanJoin.key || '').indexOf('royal:') === 0)) { r0.clanJoin = { key: 'royal:' + qDeBoot, via: 'player', since: tdBoot[qDeBoot].namLapTrieu || Math.floor(r0.nam || 1000), kind: 'blood' }; needSave = true; }
                     var baoVeWorks = function (modObj, fnList, argIdx, emptyRet) {
         if (!modObj) return;
         fnList.forEach(function (fn) {
           if (typeof modObj[fn] !== 'function' || modObj[fn]._tdSafeW) return;
           var orig = modObj[fn];
           var wrap = function () {
             var args = Array.prototype.slice.call(arguments), t = args[argIdx];
             if (argIdx === 2 && (!t || typeof t !== 'object')) {
               var rA = args[0] && args[0].run;
               t = (rA && rA.admin && args[1]) ? rA.admin[args[1]] : null;
             }
             if (!t || typeof t !== 'object') {
               if (emptyRet !== void 0) return emptyRet;
               t = { works: {} };
             }
             if (!t.works || typeof t.works !== 'object') t.works = {};
             if (fn === 'fillTeleportWork' && (!t.kind || t.kind === 'royal')) return;
             args[argIdx] = t;
             return orig.apply(this, args);
           };
           wrap._tdSafeW = true;
           modObj[fn] = wrap;
         });
       };
       baoVeWorks(tt.core && tt.core['admin/works'], new Array('buildingCount', 'workLevel'), 0, 0);
       baoVeWorks(tt.core && tt.core['admin/works'], new Array('buildingUpkeep', 'completeWorks', 'fillTeleportWork', 'initWorks'), 2, 0);
       baoVeWorks(tt.core && tt.core['admin/focus'], new Array('completeRefocus', 'autoFocus'), 2, new Array());
       baoVeWorks(tt.core && tt.core['admin/faction_title'], new Array('tickTitles'), 2, void 0);
       baoVeWorks(tt.core && tt.core['admin/ancestor'], new Array('npcGovern'), 2, void 0);
              Object.keys(r0.factionLive || {}).forEach(function (fk) {
         var fl = r0.factionLive[fk]; if (!fl) return;
         if (fk.indexOf('royal:') === 0) { if (fl.tier === 'dai_tong_mon' || fl.tier === 'hoang_toc' || fl.manorEvent) { fl.tier = 'the_gia'; fl.tang = 'the_gia'; delete fl.manorEvent; delete fl.story; needSave = true; } return; }
         if (fixTierMap[fl.tier]) { fl._modLv = fl._modLv || fixTierMap[fl.tier][1]; fl.tier = fixTierMap[fl.tier][0]; fl.tang = fl.tier; needSave = true; }
         if (fixTierMap[fl.tang]) { fl.tang = fixTierMap[fl.tang][0]; needSave = true; }
       });
       Object.keys(r0.factionOverlay || {}).forEach(function (fk) {
         var fo = r0.factionOverlay[fk]; if (fo && fk.indexOf('royal:') === 0 && fo.tier) { delete fo.tier; needSave = true; }
       });
       Object.keys(r0.noiChon || {}).forEach(function (sk) {
         var nc = r0.noiChon[sk]; if (!nc) return;
         if (fixTierMap[nc.loai]) { nc.loai = fixTierMap[nc.loai][0]; needSave = true; }
         if (fixTierMap[nc.tang]) { nc.tang = fixTierMap[nc.tang][0]; needSave = true; }
       });
       if (r0.giaPhaMod) { var d0 = getData(r0); if (!d0.giaPhaMod) d0.giaPhaMod = r0.giaPhaMod; delete r0.giaPhaMod; needSave = true; }
              if (r0.npc) {
         Object.keys(r0.npc).forEach(function (nid) {
           var n = r0.npc[nid]; if (!n) return;
           if (n.tongMon !== void 0) { delete n.tongMon; needSave = true; }
           if (n.phamChat === 'tot') { n.phamChat = (Number(n.canhGioi) || 0) === 0 ? 'vo' : 'thuong'; if (!n.goc) n.goc = 'npc.du_dang_tong_mon'; needSave = true; }
           if (sv0 && typeof sv0.invalidNpcFields === 'function') {
             var bad = sv0.invalidNpcFields(n);
             if (Array.isArray(bad) && bad.length) {
               bad.forEach(function (fk) { if (fk === 'thuongThe' || fk === 'haoCam' || fk === 'tuVi') n[fk] = 0; else delete n[fk]; });
               needSave = true;
             }
           }
         });
       }
       if (!Array.isArray(nv0.congPhap)) { nv0.congPhap = []; needSave = true; }
       if (!Number.isFinite(Number(nv0.tucTue))) { nv0.tucTue = 0; needSave = true; }
       if (!Number.isFinite(Number(nv0.thuongThe))) { nv0.thuongThe = 0; needSave = true; }
              var norm0 = function (v) { return ok0.indexOf(v) !== -1 ? v : (map0[v] || ''); };
       if (!nv0.phamChat || typeof nv0.phamChat !== 'object') {
         var v0 = norm0(nv0.phamChat); nv0.phamChat = {};
         if (v0 && Number(nv0.canhGioi) >= 2) nv0.phamChat[Number(nv0.canhGioi)] = v0;
         needSave = true;
       } else if (Array.isArray(nv0.phamChat)) {
         var obj0 = {};
         nv0.phamChat.forEach(function (v, idx) { var n = norm0(v); if (n && idx >= 2) obj0[idx] = n; });
         nv0.phamChat = obj0; needSave = true;
       } else {
         Object.keys(nv0.phamChat).forEach(function (k) { var n = norm0(nv0.phamChat[k]); if (n) { if (nv0.phamChat[k] !== n) { nv0.phamChat[k] = n; needSave = true; } } else { delete nv0.phamChat[k]; needSave = true; } });
       }
              if (nv0.chiSo && typeof nv0.chiSo === 'object') {
         ['can_cot', 'ngo_tinh', 'than_thuc', 'than_phap', 'khi_van', 'dao_tam', 'tam_ma'].forEach(function (k) {
           if (!Number.isFinite(Number(nv0.chiSo[k]))) { nv0.chiSo[k] = k === 'tam_ma' ? 0 : 10; needSave = true; }
         });
       }
       if (tt.game && tt.game.store) tt.game.store.setState(function (p) { return Object.assign({}, p, { run: r0, saveWarning: null }); });
       var btnDh = Array.from(document.getElementsByTagName('button')).find(function (b) { return b.textContent && b.textContent.trim() === 'Đã hiểu' && b.parentElement && b.parentElement.textContent.indexOf('Dữ liệu lưu có lỗi') !== -1; });
       if (btnDh) btnDh.click();
       if (needSave && tt.game && typeof tt.game.saveNow === 'function') tt.game.saveNow(r0);
        }
      });
                  safe(function () {
        var ch = tt.core && tt.core['character/character'];
        if (ch && typeof ch.tocDoTuLuyen === 'function' && !ch._tdSafeSpeed) {
          ch._tdSafeSpeed = true;
          var fallbackSpeed = function (nvArg) {
            var rS = tt.state && tt.state().run, nvS = (nvArg && nvArg.linhCan) ? nvArg : (rS && rS.nhanVat);
            if (!nvS) return 10;
            var baseP = { vo: 0, phe: 2, tap: 8, ngu_hanh: 12, tam: 15, song: 24, bien_di: 35, thien: 45, hon_don: 60 };
            var pcM = { ha: 0.8, trung: 1, thuong: 1.25, cuc: 1.6 };
            var lcP = (nvS.linhCan && nvS.linhCan.pham) || 'tap';
            var pcP = Array.isArray(nvS.phamChat) ? nvS.phamChat[Number(nvS.canhGioi) || 0] : 'trung';
            return Math.round((baseP[lcP] || 10) * (pcM[pcP] || 1) * (1 + ((nvS.chiSo && nvS.chiSo.ngo_tinh) || 10) * 0.02));
          };
          ['tocDoTuLuyen', 'rawCultivationSpeed'].forEach(function (fnName) {
            if (typeof ch[fnName] === 'function') {
              var origFn = ch[fnName];
              ch[fnName] = function (nvArg, ctArg) {
                var kq = origFn.apply(this, arguments);
                return (typeof kq === 'number' && Number.isFinite(kq)) ? kq : fallbackSpeed(nvArg);
              };
            }
          });
        }
      });
            safe(function () {
        var isPlayerHead = function (rObj, keyOrSlot) {
          var adms = (rObj && rObj.admin) || {}, fl = (rObj && rObj.factionLive) || {};
          return Object.keys(adms).some(function (k) {
            var a = adms[k];
            return a && (a.role === 'head' || a.role === 'ancestor' || a.isPlayer) && (!keyOrSlot || k === keyOrSlot || a.slot === keyOrSlot || (fl[k] && fl[k].slot === keyOrSlot));
          });
        };
                        var laNuocCuaMain = function (e, fid) {
          var rR = (e && e.run) || safe(function () { return TT.state().run; }, null), dR = rR ? getData(rR) : null;
          var q = String(fid || '').replace(/^royal:/, '');
          return Boolean(dR && dR.trieuDinh && dR.trieuDinh[q] && dR.trieuDinh[q].laMainDe);
        };
        var ry = tt.core && tt.core['world/royal'];
        if (ry && !ry._tdRoyalPatched) {
          ry._tdRoyalPatched = true;
                    new Array('royalStep', 'ensureHeir', 'succeed', 'startConspiracy', 'startSuccessionStory', 'startProtectorStory', 'crown', 'enthrone', 'seatPlayerInRoyal', 'resolveSuccession', 'resolveConspiracy', 'resolveLongevity', 'resolveProtector', 'resolveRestore', 'outlivedReign').forEach(function (fn) {
            if (typeof ry[fn] === 'function') {
              var origRy = ry[fn];
              ry[fn] = function (e, a1) {
                var fid = typeof a1 === 'string' ? a1 : (a1 && (a1.key || a1.faction));
                if (laNuocCuaMain(e, fid) || (fn === 'seatPlayerInRoyal' && e && e.run && QUOC_GIA_5.some(function (q) { var dX = getData(e.run); return dX && dX.trieuDinh && dX.trieuDinh[q] && dX.trieuDinh[q].laMainDe; }))) return false;
                return origRy.apply(this, arguments);
              };
            }
          });
        }
                        var gst = tt.core && tt.core['character/guest'];
        if (gst && typeof gst.applyBlock === 'function' && !gst._tdGuestPatched) {
          gst._tdGuestPatched = true;
          var origApply = gst.applyBlock;
          gst.applyBlock = function (e, n) {
            if (laNuocCuaMain(e, n)) return 'Hoàng đế không xin làm cung phụng';
            return origApply.apply(this, arguments);
          };
        }
        var fs = tt.core && tt.core['world/faction_story'];
        if (fs && !fs._tdFsPatched) {
          fs._tdFsPatched = true;
          new Array('startStory', 'storyStep').forEach(function (fn) {
            if (typeof fs[fn] === 'function') {
              var origFs = fs[fn];
              fs[fn] = function (e, a1, a2) {
                var fid = fn === 'storyStep' ? (a1 && a1.key) : (a2 && a2.faction);
                var riv = fn === 'startStory' ? (a2 && a2.rival) : '';
                if (laNuocCuaMain(e, fid) || laNuocCuaMain(e, riv)) return false;
                return origFs.apply(this, arguments);
              };
            }
          });
        }
        var suc = tt.core && tt.core['admin/succession'];
        if (suc && typeof suc.tallyVotes === 'function' && !suc._tdVotePatched) {
          suc._tdVotePatched = true;
          var origTally = suc.tallyVotes;
          suc.tallyVotes = function (e, n, t) {
            var res = origTally.apply(this, arguments), rObj = e && e.run;
            if (res && rObj && isPlayerHead(rObj, n)) {
              var tot = (res.rows && res.rows.length) || ((res.player || 0) + (res.rival || 0)) || 1;
              return Object.assign({}, res, { player: tot, rival: 0, margin: tot, outcome: 'win' });
            }
            return res;
          };
        }
        var law = tt.core && tt.core['progress/sect_law'];
        if (law && typeof law.npcVerdicts === 'function' && !law._tdVerdictPatched) {
          law._tdVerdictPatched = true;
          var origVerdicts = law.npcVerdicts;
          law.npcVerdicts = function (e, n) {
            var rObj = e && e.run;
            if (rObj && isPlayerHead(rObj, (n && n.slot) || (rObj.tongMon && rObj.tongMon.slot))) return;
            return origVerdicts.apply(this, arguments);
          };
        }
              var npCore = tt.core && tt.core['character/npc_place'];
        if (npCore && typeof npCore.npcLocation === 'function' && !npCore._tdLocPatched) {
          npCore._tdLocPatched = true;
          var origBase = npCore.npcBase, origLoc = npCore.npcLocation;
          var homeOfMySect = function (e, npc) {
            var rN = e && e.run, secN = rN ? getMySect(rN) : null;
            if (!secN || !npc || npc._phanDaId) return '';
            var pIdN = (secN.ov && secN.ov.id) || secN.id;
            if (npc.theLuc !== pIdN && npc.theLuc !== secN.id) return '';
            var slN = (secN.live && secN.live.slot) || secN.adm.slot || '';
            return (slN && String(slN).indexOf('slot.') === 0) ? slN : '';
          };
          if (typeof origBase === 'function') {
            npCore.npcBase = function (e, npc) {
              return homeOfMySect(e, npc) || origBase.apply(this, arguments);
            };
          }
          npCore.npcLocation = function (e, npc) {
            var hm = homeOfMySect(e, npc);
            if (hm && npc && typeof npc._trieuHoiAt === 'number' && Math.abs(Number((e && e.run && e.run.nam) || 0) - npc._trieuHoiAt) < 0.5) return hm;
            return origLoc.apply(this, arguments);
          };
        }
                var brMod = tt.core && tt.core['admin/branch'];
        if (brMod && !brMod._tdBranchPatched) {
          brMod._tdBranchPatched = true;
          var origBrCap = brMod.branchCap, origTrimBr = brMod.trimBranches;
          brMod.branchCap = function (e, fid) {
            var base = typeof origBrCap === 'function' ? origBrCap.apply(this, arguments) : 1;
            var rB = (e && e.run) || safe(function () { return TT.state().run; }, null);
            if (!rB || !isPlayerHead(rB, fid)) return base;
            var dB = getData(rB), soPt = (dB && Array.isArray(dB.phanTocList)) ? dB.phanTocList.length : 0;
            var adB = rB.admin && rB.admin[fid], lvB = adB ? (getTierInfo(adB, rB.factionLive && rB.factionLive[fid]).lv || 1) : 1;
            var capLv = (new Array(0, 3, 5, 8, 12, 20))[lvB] || 3;
            return Math.max(Number(base) || 0, capLv, soPt + 2);
          };
          if (typeof origTrimBr === 'function') {
            brMod.trimBranches = function (e, fid, adm) {
              var rB = (e && e.run) || safe(function () { return TT.state().run; }, null);
              if (rB && isPlayerHead(rB, fid)) return;
              return origTrimBr.apply(this, arguments);
            };
          }
        }
        var ovBr = tt.core && tt.core['balance/override'];
        if (ovBr && typeof ovBr.applyBalance === 'function') {
          safe(function () { ovBr.applyBalance({ 'trade.SECT_BRANCH_CAP': { mon_phai: 3, tong_mon: 6, dai_tong_mon: 12 } }); });
        }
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
            tt.on('runStart', function () {
        var r = safe(function () { return TT.state().run; }, null), nv = r && r.nhanVat, d = r ? getData(r) : {};
        if (d) { delete d._lastGtYear; xoaDuLieuKeThuaCu(d); }
        if (nv && (Number(nv.oTuiThem) || 0) < 450) { nv.oTuiThem = 450; nv.sucChuaThem = 450; }
        if (r) dongBoTenTongMonBanDo(r);
      });
            if (document.body && !window.__TD_TT_DEATH_OBS) {
        window.__TD_TT_DEATH_OBS = true;
                var obsTimer = null, chayQuetDom = function () {
          obsTimer = null;
          var rNow = safe(function () { return TT.state().run; }, null), dNow = rNow ? getData(rNow) : {};
          if (rNow && !rNow.ketThuc && rNow.npc) {
            var btns = document.getElementsByTagName('button');
            for (var bi = 0; bi < btns.length; bi++) { if (btns[bi].textContent && btns[bi].textContent.indexOf('thu thần thông') !== -1) { btns[bi].click(); break; } }
            var myF = getMyFaction(rNow), myTen = myF && ((myF.live && (myF.live.name || myF.live.ten)) || myF.adm.name || myF.adm.ten);
            if (myF && myTen) {
              var icBadge = new Array('', '⛩️', '🏯', '🏛️', '🐉', '👑')[getTierInfo(myF.adm, myF.live).lv || 1] || '🏯';
              var spans = document.querySelectorAll('span,div');
              for (var si = 0; si < spans.length; si++) {
                var elM = spans[si];
                if (elM.children.length === 0 && elM.textContent && elM.textContent.trim() === myTen && !elM.dataset.tdPin) {
                  elM.dataset.tdPin = '1';
                  elM.style.cssText += ';background:linear-gradient(90deg,#7a1f1a,#b45309);color:#fef3c7;padding:1px 6px;border-radius:99px;border:1px solid #fbbf24;box-shadow:0 0 8px rgba(245,158,11,.85);font-weight:700;';
                  elM.textContent = icBadge + ' ' + myTen;
                }
              }
            }
            var curSeed = String(rNow.seed || '') + '_k' + (rNow.kiep || 1);
            var dsCon = layDanhSachNPC(rNow, 'con_chau').map(function (x) { return x.key; });
            if (dNow._seenConSeed !== curSeed) { dNow._seenConSeed = curSeed; dNow._seenConIds = dsCon.slice(); }
            else {
              if (!Array.isArray(dNow._seenConIds)) dNow._seenConIds = new Array();
              var moiId = dsCon.find(function (id) { return dNow._seenConIds.indexOf(id) === -1; });
              if (moiId) {
                dNow._seenConIds.push(moiId);
                var be = rNow.npc[moiId], pcId = Array.isArray(be.phamChat) ? be.phamChat[0] : (typeof be.phamChat === 'string' ? be.phamChat : (be.phamChat && (be.phamChat.id || be.phamChat.ten)) || 'pham');
                var van = TU_CHAT_VAN[pcId] || TU_CHAT_VAN.pham, lc = (be.spiritRoot && be.spiritRoot.pham) ? be.spiritRoot : (be.linhCan || {}), lcStr = lc.pham ? ((TEN_PHAM_LC[lc.pham] || lc.pham) + ' linh căn' + ((lc.he && lc.he.length) ? (' (' + lc.he.map(function (h) { return TEN_HE_LC[h] || h; }).join('/') + ')') : '')) : 'Chưa khai mở linh căn';
                var tcId = be.constitution || be.theChat || '', tcObj = tcId && TT.content && TT.content.theChat ? TT.content.theChat.get(tcId) : null;
                ghiGiaTocKySu(rNow, rNow.nam, 'sinh_con', '👶 Tử khí đông lai! ' + (be.ten || 'Hậu duệ') + ' ' + van[0] + ' (' + lcStr + ', ' + ((tcObj && tcObj.ten) || 'Phàm thể') + ') giáng thế nhập Nhân Mạch.');
                if (pcId === 'thien_tai' || pcId === 'thien_kieu') fxTrongDai('thien_kieu', 'HẬU DUỆ GIÁNG THẾ · ' + van[0].toUpperCase(), (be.ten || 'Hậu duệ') + ' giáng thế mang ' + lcStr + ', Liên Hoa Kiếm Ý cộng minh!');
                var oldNg = document.getElementById('td-tt-ngoc-gian'); if (oldNg) oldNg.remove();
                moNgocGianTruyenAm('TỬ KHÍ ĐÔNG LAI · HẬU DUỆ GIÁNG THẾ', new Array('✦ Tân sinh mệnh [' + (be.ten || 'Hậu duệ') + '] (' + (be.gioiTinh === 'nu' ? 'Nữ' : 'Nam') + ') chính thức nhập vào Nhân Mạch Bản Gia!', '• Tiên thiên tư chất: ' + van[0] + ' · ' + lcStr + ' · ' + ((tcObj && tcObj.ten) || 'Phàm thể') + '.', '📜 Thiên cơ bình giải: "' + van[1] + '"'), false);
              }
            }
          }
          var tkNow = (rNow && !rNow.ketThuc && dNow.thaiKy) || null, barTk = document.getElementById('td-tt-thai-bar');
          if (tkNow) {
            var nextTxt = (tkNow.laDaoThai ? '✨ Dưỡng đạo thai (' : '🤰 Dưỡng thai (') + (tkNow.thang || 1) + '/10 tháng)';
            if (!barTk) { barTk = el('div', 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:2147482250;display:flex;align-items:center;gap:8px;padding:7px 12px;background:rgba(122,31,26,.96);color:#fef2f2;border:2px solid #facc15;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap;'); barTk.id = 'td-tt-thai-bar'; var lbl = el('span', '', nextTxt); lbl.id = 'td-tt-thai-lbl'; barTk.append(lbl, btn('+1 Tháng', function () { TT.game.modAction(MOD_ID, 'gt_cau_tu', { act: 'duong_thai' }); }, true)); document.body.appendChild(barTk); }
            else { var lEl = document.getElementById('td-tt-thai-lbl'); if (lEl && lEl.textContent !== nextTxt) lEl.textContent = nextTxt; }
            if (rNow.tran && !dNow._tdThaiEscape) { dNow._tdThaiEscape = true; var trTk = rNow.tran; safe(function () { TT.core['combat/combat'].finishCombat(TT.game.readCtx(), trTk.req || trTk, { boChay: true }); }); rNow.tran = null; rNow.truyDuoi = null; rNow.active = null; toast('🛡 Ngọc bội hộ thân của ' + (tkNow.tenCha || 'đạo lữ') + ' phát sáng, hộ tống thoát khỏi nguy hiểm!'); } else if (!rNow.tran && dNow._tdThaiEscape) dNow._tdThaiEscape = false;
          } else if (barTk) barTk.remove();
                              if (rNow && !rNow.ketThuc) {
            var tdDom = dNow.trieuDinh || {}, mainNc = QUOC_GIA_5.map(function (q) { return tdDom[q]; }).find(function (x) { return x && x.laMainDe && x.slot === rNow.viTri; });
            var inHoangThanh = Boolean(mainNc && document.body && document.body.textContent.indexOf('Hoàng thành') !== -1);
            if (inHoangThanh) {
              var tvByTen = {};
              Object.values(rNow.npc || {}).forEach(function (n) {
                if (n && n.ten && n._tuocViHoangGia) tvByTen[n.ten] = n._tuocViHoangGia;
              });
              document.querySelectorAll('.ppl-name').forEach(function (spN) {
                var tenC = (spN.textContent || '').trim(), spP = spN.nextElementSibling;
                if (tenC && tvByTen[tenC] && spP && spP.classList && spP.classList.contains('hud-phu')) {
                  var mChuc = ' · ' + tvByTen[tenC];
                  if (spP.textContent !== mChuc) spP.textContent = mChuc;
                }
              });
            }
          }
          if (rNow && rNow.ketThuc) safe(function () { localStorage.removeItem('mod:' + MOD_ID + ':backup_run'); });
        };
                new MutationObserver(function (muts) {
          if ((WIN && document.body.contains(WIN)) || document.getElementById('td-dh-win')) return;
          for (var i = 0; i < muts.length; i++) {
            var nd = muts[i].addedNodes && muts[i].addedNodes[0];
                        if (nd && nd.id && DOCK_IDS.indexOf(nd.id) !== -1) syncModDock();
            if (nd && (!nd.id || (nd.id.indexOf('td-tt-') !== 0 && nd.id.indexOf('td-dh-') !== 0 && nd.id !== 'td-mod-dock'))) { chayQuetDom(); break; }
          }
        }).observe(document.body, { childList: true, subtree: true });
      }
                 window.__TD_TT_TICK_FN = chayChuKyNamGlobal;
            if (typeof tt.on === 'function' && !window.__TD_TT_TIMEPASS_READY) {
        window.__TD_TT_TIMEPASS_READY = true;
        tt.on('timePass', chayChuKyNamGlobal);
        tt.on('npcDuel', function (ev) {
          if (!ev || !ev.died || !ev.loser || !ev.winner) return;
          var rD = safe(function () { return tt.state().run; }, null); if (!rD || !rD.npc) return;
          var vic = rD.npc[ev.loser], kil = rD.npc[ev.winner], qh = vic ? layQuanHeThanNhan(rD, ev.loser, vic) : '';
          if (!qh) return;
          var dD = getData(rD), yrD = Math.floor(Number(rD.nam || 1000));
          if (!Array.isArray(dD.huyetThuList)) dD.huyetThuList = new Array();
          if (!dD.huyetThuList.some(function (x) { return x && x.victimId === ev.loser; })) {
            dD.huyetThuList.unshift({ victimId: ev.loser, victimTen: vic.ten || 'Người thân', quanHe: qh, killerId: ev.winner, killerTen: (kil && kil.ten) || 'Kẻ bí ẩn', namMat: yrD });
            if (dD.huyetThuList.length > 40) dD.huyetThuList.length = 40;
          }
          if (!dD.seenHuyetThu) dD.seenHuyetThu = {};
          if (!dD.seenHuyetThu[ev.loser]) {
            dD.seenHuyetThu[ev.loser] = true;
            var kTen = kil ? (kil.ten + (kil.theLuc ? (' (' + tenTheLucNpc(rD, kil.theLuc) + ')') : '')) : 'kẻ bí ẩn';
            var loiThu = '🩸 [Huyết Thù] ' + qh + ' [' + vic.ten + '] vừa bị [' + kTen + '] sát hại! Vào [Gia Tộc → Nhân Mạch] để định vị kẻ thù!';
            ghiGiaTocKySu(rD, yrD, 'huyet_thu', loiThu); toast(loiThu);
          }
        });
      }
      if (typeof tt.subscribe === 'function' && !window.__TD_TT_SUB_YEAR) {
        window.__TD_TT_SUB_YEAR = true;
        var prevYrSub = -1;
        tt.subscribe(function () {
          var rS = safe(function () { return tt.state().run; }, null);
          if (!rS || rS.ketThuc || !rS.nhanVat) return;
          var yrS = Math.floor(Number(rS.nam || 1000)), dS = getData(rS);
          if (prevYrSub === -1) prevYrSub = (typeof dS._lastGtYear === 'number') ? dS._lastGtYear : yrS;
          if (yrS > prevYrSub) {
            prevYrSub = yrS;
            chayChuKyNamGlobal();
          }
        });
      }
      setTimeout(function () { checkUpdate(false); }, 3000);
    }
  };
})();
