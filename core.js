(function () {
  'use strict';
  if (window.__THIEN_DAO_QUY_TONG_LOADED) return;
  window.__THIEN_DAO_QUY_TONG_LOADED = true;

    var TT = null, MOD = null, WIN = null, FAB = null;
    var MOD_ID = 'thien_dao_van_phap_quy_tong_core';
                       var MOD_VER = '5.0.3';
  var UPDATE_NOTES = [
    '• Khai Tông Lập Phái · Quyền Uy Vô Thượng: Mở rộng điện đường 9 Trưởng lão – 18 Đại đệ tử, khai mở Đại Hội Tuyển Đồ, Đại Bỉ Tông Môn & Bí Cảnh 10 năm thu nạp kỳ trân.',
    '• Chấp Pháp & Tạm Quyền: Ban ấn Tạm Quyền khi bế quan, Hội đồng Trưởng lão tự nghị sự & dâng Tấu Chương Khẩn định đoạt vận mệnh sơn môn.',
    '• Vạn Pháp Quy Tông · Cẩm Nang Tân Thủ: Khai mở 27 truyền thừa đại đạo kèm lộ trình nhập môn, tái tạo Linh căn – Thể chất chuẩn mực chỉ bằng một ý niệm.',
    '• Thiên Cơ Tầm Bảo: Tự động thiên diễn 3.068 cơ duyên thiên địa, chỉ điểm chính xác tên sự kiện và bí cảnh ẩn chứa công pháp, thần binh.'
  ];

  setTimeout(function () {
    try {
      if (CFG.seenVer === MOD_VER || !document.body) return;
      CFG.seenVer = MOD_VER; saveCfg();
      var ov = el('div', 'position:fixed;inset:0;z-index:2147483645;background:rgba(15,10,6,.65);display:flex;align-items:center;justify-content:center;padding:14px;transition:opacity .4s;');
      var box = el('div', 'width:min(92vw,420px);background:linear-gradient(180deg,#fdf6e7,#efe2c4);border:2px solid #b45309;border-radius:10px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.55);color:#2b241d;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;');
      box.append(el('div', 'text-align:center;font-weight:700;font-size:14.5px;color:#7a1f1a;border-bottom:1px solid #cbbd9f;padding-bottom:6px;', '📜 CÁO THỊ TÂN PHIÊN BẢN v' + MOD_VER));
      UPDATE_NOTES.forEach(function (line) { box.append(el('div', 'font-size:11.5px;line-height:1.4;color:#3f3222;', line)); });
      var sec = 10, bOk = el('button', 'margin-top:4px;padding:8px;border:none;border-radius:6px;background:#7a1f1a;color:#fef3c7;font-weight:700;font-size:12px;cursor:pointer;', '✦ Đã Lĩnh Hội (Tự tắt sau 10s)');
      var closeUpd = function () { clearInterval(tm); ov.style.opacity = '0'; setTimeout(function () { if (ov.parentNode) ov.remove(); }, 400); };
      bOk.onclick = closeUpd; box.append(bOk); ov.append(box); document.body.appendChild(ov);
      var tm = setInterval(function () { sec--; if (sec <= 0) closeUpd(); else bOk.textContent = '✦ Đã Lĩnh Hội (Tự tắt sau ' + sec + 's)'; }, 1000);
    } catch (_) {}
  }, 1800);

  var GITHUB_USER = 'nguyenjumin00-dev';
  var GITHUB_REPO = 'Van-kiep-tu-tien-mod';
var UPDATE_URL = 'https://raw.githubusercontent.com/' + GITHUB_USER + '/' + GITHUB_REPO + '/main/van-phap-quy-tong.zip';
  var LS_KEY = 'mod:' + MOD_ID + ':cfg';

  var CFG = Object.assign({
    mainTab: 'ban_nguyen',
    subTabs: {
      ban_nguyen: 'kv',
      bao_vat: 'tb',
      tien_duyen: 'nm',
      tong_toc: 'tl',
      du_lich: 'lm',
      dien_tich: 'ht'
    },
        gachaTier: 'nhan', heLo: false, scanMode: 'gan_day', fabPos: null, nmFilter: 'tat_ca', tienDuyenTuDo: false, tyLeCauTu: 100
  }, (function () {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}'); } catch (_) { return {}; }
  })());
  function saveCfg() { try { localStorage.setItem(LS_KEY, JSON.stringify(CFG)); } catch (_) {} }

    function safe(fn, fb) { try { return fn(); } catch (_) { return fb; } }
            function toast(msg) {
    safe(function () {
      if (!document.body) { TT && TT.ui && TT.ui.toast(msg); return; }
      var box = document.getElementById('td-top-toast');
      if (!box) {
        box = el('div', 'position:fixed;top:max(12px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:2147483647;display:grid;justify-items:center;gap:6px;width:min(88vw,420px);pointer-events:none;');
        box.id = 'td-top-toast'; document.body.appendChild(box);
      }
      var txt = String(msg || '').trim();
      if (txt && /^[A-Za-zÀ-ỹ0-9\[]/.test(txt)) txt = '❖ ' + txt;
      var it = el('div', 'width:100%;box-sizing:border-box;padding:7px 12px;border-radius:6px;background:linear-gradient(135deg,rgba(48,21,16,0.96),rgba(28,15,13,0.96));color:#f9eed7;border:1px solid #d4af37;border-left:3px solid #facc15;border-right:3px solid #facc15;box-shadow:0 4px 16px rgba(0,0,0,.45),inset 0 0 0 1px rgba(244,211,116,.2);font-family:"Noto Serif",Georgia,serif;font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.2px;text-align:center;word-break:break-word;transition:opacity .25s;', txt);
      box.appendChild(it);
      while (box.children.length > 2) box.removeChild(box.firstChild);
      setTimeout(function () { it.style.opacity = '0'; setTimeout(function () { it.remove(); }, 260); }, 2800);
    });
  }
  window.__TD_TOAST = toast;


  function num(n) { return Math.floor(Number(n) || 0).toLocaleString('vi-VN'); }

  function safeNonNeg(v) { return (typeof v === 'number' && isFinite(v) && v > 0) ? v : 0; }

  function el(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text !== undefined) n.textContent = text;
    return n;
  }

      window.__TD_LAST_TAP = 0;
  window.__TD_TAP_OK = function (ms) {
    var now = Date.now(), gap = ms || 360;
    if (now - (window.__TD_LAST_TAP || 0) < gap) return false;
    window.__TD_LAST_TAP = now;
    return true;
  };

  function btn(text, onClick, primary, disabled) {
    var b = el('button', 'padding:5px 7px;border:1px solid #7a1f1a;border-radius:4px;cursor:pointer;font-size:11.5px;font-weight:700;white-space:nowrap;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;' +
      (primary ? 'background:#7a1f1a;color:#f3ead6;' : 'background:#fff8ec;color:#7a1f1a;') +
      (disabled ? 'opacity:0.45;cursor:not-allowed;' : ''), text);
    b.type = 'button';
    b.disabled = Boolean(disabled);
    if (!disabled) b.onclick = function (e) {
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      if (!window.__TD_TAP_OK(360)) return;
      safe(onClick);
    };
    return b;
  }

   // --- DỮ LIỆU KHÍ VẬN & MÃ BẢO MẬT MODDER ---
  var MODDER_SECRET = '051000';
  var KV_TIER = {
    tien: { ten: 'Tiên Phẩm', rate: 5, mau: '#b91c1c', nen: '#fef2f2', vien: '#dc2626' },
    than: { ten: 'Thần Phẩm', rate: 15, mau: '#7e22ce', nen: '#faf5ff', vien: '#9333ea' },
    thanh: { ten: 'Thánh Phẩm', rate: 35, mau: '#1d4ed8', nen: '#eff6ff', vien: '#2563eb' },
    dia: { ten: 'Địa Phẩm', rate: 45, mau: '#15803d', nen: '#f0fdf4', vien: '#16a34a' }
  };

    var KHI_VAN = [
      { id: 'thien_menh', tier: 'tien', ten: 'Thiên Mệnh Chi Tử', stats: { khi_van: 5 }, dp: 0.15, thienUy: true, kyNgo: true, moTa: 'Khí vận +5, đột phá +15%, Thiên Uy đầu trận bào mòn 15% HP & -1 linh lực địch, đi đường có tỷ lệ nhặt bảo vật chuẩn cảnh giới.' },
    { id: 'hon_nguyen', tier: 'tien', ten: 'Hỗn Nguyên Đạo Thai', extraSlot: 2, linhLucMul: 1.25, dp: 0.10, moTa: 'Khai thông +2 ô kinh mạch, linh lực kinh mạch +25%, đột phá +10%, đa hệ tương sinh không xung.' },
    { id: 'dan_thanh', tier: 'than', ten: 'Đan Đạo Chí Tôn', danCucMul: 1.25, moTa: 'Luyện đan +25% (tăng tỷ lệ thành đan Thượng & Cực hạng), mỗi khi luyện đan có cơ duyên cảm ngộ đan đạo, bồi dưỡng chỉ số bản nguyên.' },
    { id: 'ngo_tinh', tier: 'than', ten: 'Ngộ Tính Nghịch Thiên', stats: { ngo_tinh: 6 }, dp: 0.10, linhLucMul: 1.15, moTa: 'Ngộ tính +6, đột phá +10%, linh lực kinh mạch +15%, lĩnh ngộ công pháp cực nhanh.' },
    { id: 'thien_luan', tier: 'than', ten: 'Thiên Luân Chi Nhãn', stats: { than_thuc: 5, ngo_tinh: 2 }, dp: 0.05, dmgMul: 1.15, copySkill: true, moTa: 'Thần thức +5, ngộ tính +2, sát thương +15%, nhìn thấu ý định & sao chép chiêu/bảo vật địch trong trận.' },
    { id: 'kiem_dao', tier: 'thanh', ten: 'Kiếm Tâm Thông Minh', kiemMul: 1.30, linhLucMul: 1.15, extraSlot: 1, moTa: 'Sát thương kiếm tu (tag Kiếm) +30%, linh lực kinh mạch +15%, khai thông +1 ô.' },
    { id: 'luyen_khi', tier: 'thanh', ten: 'Thiên Công Thần Tượng', craftMul: 1.25, dmgMul: 1.12, hpMul: 1.15, moTa: 'Luyện bảo & chế phù +25%, sát thương toàn hệ +12%, khí huyết tối đa +15%.' },
    { id: 'van_phap', tier: 'thanh', ten: 'Vạn Pháp Bất Xâm', stats: { dao_tam: 5 }, hpMul: 1.25, defMul: 0.85, moTa: 'Đạo tâm +5, khí huyết tối đa +25%, giảm 15% sát thương phải chịu trong trận.' },
    { id: 'truong_sinh', tier: 'dia', ten: 'Trường Sinh Bất Lão', stats: { can_cot: 5 }, hpMul: 1.30, thoAdd: 100, moTa: 'Căn cốt +5, khí huyết tối đa +30%, thọ nguyên +100 năm.' },
    { id: 'tai_than', tier: 'dia', ten: 'Tài Thần Giáng Thế', stats: { khi_van: 6 }, sellMul: 1.30, moTa: 'Khí vận +6, giá bán +30%, nhận ngay +5.000 LT & tự thu 1k–80k LT/năm theo cảnh giới.' }
  ];

  // --- DỮ LIỆU TAM BẢO & GACHA (ID CHUẨN TIỀN TỐ MỚI) ---
  var KIEM_ID = 'item.thien_dao_van_phap_quy_tong_kiem';
  var GIAP_ID = 'item.thien_dao_van_phap_quy_tong_giap';
  var CP_ID = 'item.thien_dao_van_phap_quy_tong_cong_phap';
  var TC_VO_CAU = 'the_chat.thien_dao_van_phap_quy_tong_vo_cau';
  var TC_HON_DON = 'the_chat.thien_dao_van_phap_quy_tong_hon_don';

  var TAM_BAO_IDS = [KIEM_ID, GIAP_ID, CP_ID];
  var TAM_BAO_SET = new Set(TAM_BAO_IDS);
  var PHAM_NAMES = ['', 'Phàm phẩm', 'Hoàng phẩm', 'Huyền phẩm', 'Địa phẩm', 'Thiên phẩm', 'Tiên phẩm', 'Thần phẩm', 'Nghịch Thiên'];
  var GACHA_TIERS = {
    nhan: { ten: 'Cấp Nhân', gia: 100, rates: [40, 30, 15, 8, 4, 2, 0.8, 0.2] },
    dia: { ten: 'Cấp Địa', gia: 1000, rates: [10, 20, 25, 20, 12, 8, 4, 1] },
    thien: { ten: 'Cấp Thiên', gia: 10000, rates: [0, 5, 10, 20, 25, 20, 15, 5] }
  };

  // --- DỮ LIỆU GIA TỘC & CẢNH GIỚI ---
  var BAD_DP = ['ke_thu', 'tu_thu', 'phan_boi', 'doi_thu', 'hiem_khich'];
  var GUARD_COST = new Array(0, 80, 260, 850, 2800, 9000);
  var TEN_CG = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần', 'Luyện Hư'];
    var TEN_TIEU_CG = ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đại viên mãn'];
  var TEN_LOAI_DAT = {
    rung: 'Rừng', nui: 'Nui', coc: 'Cốc', dam: 'Đầm', dong: 'Động', dinh: 'Đỉnh',
    thac: 'Thác', hoang_mac: 'Hoang mạc', linh_mach: 'Linh mạch', khoang_mach: 'Khoáng mạch'
  };
  var TEN_LOAI_NOI = {
    kinh_do: 'Kinh đô', thanh: 'Thành', tran: 'Trấn', thon: 'Thôn',
    dai_tong: 'Đại tông', ma_tong: 'Tông ma tà', tong_mon: 'Tông môn', mon_phai: 'Môn phái',
    linh_mach: 'Linh mạch', khoang_mach: 'Khoáng mạch', quan_ai: 'Quan ải',
    phuong_thi: 'Phường thị', di_tich: 'Di tích', bi_canh: 'Bí cảnh', an_si: 'Ẩn sĩ', sao_huyet: 'Sào huyệt yêu'
  };
  var TEN_HE_LC = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', bang: 'Băng', loi: 'Lôi', phong: 'Phong', am: 'Ám', vo_sac: 'Vô sắc' };
  var TEN_PHAM_LC = { vo: 'Vô', phe: 'Phế', tap: 'Tạp', ngu_hanh: 'Ngũ Hành', tam: 'Tam', song: 'Song', thien: 'Thiên', bien_di: 'Biến Dị', hon_don: 'Hỗn Độn' };

    // --- HÀM ĐỌC TRẠNG THÁI & DỮ LIỆU MOD ---
    function tenCanhGioi(cg, tcg) {
    var base = TEN_CG[cg || 0] || ('CG ' + cg);
    if (!cg) return base;
    var sub = TEN_TIEU_CG[Math.min(3, Math.max(0, Number(tcg || 0)))];
    return base + ' ' + sub;
  }

    function tenDiaDanh(run, slotId) {
    if (!slotId) return 'Du phương vô định';
    var fl = run && run.factionLive;
    if (fl) {
      var fk = Object.keys(fl);
      for (var i = 0; i < fk.length; i++) {
        var f = fl[fk[i]];
        if (f && f.slot === slotId && (f.ten || f.name)) return f.ten || f.name;
      }
    }
    var nc = run && run.noiChon && run.noiChon[slotId];
    if (nc && nc.tenMoi) return nc.tenMoi;
    var wTen = safe(function () {
      var c = TT && TT.game && TT.game.readCtx ? TT.game.readCtx() : null;
      return c && c.world && c.world.info ? c.world.info(slotId).ten : null;
    }, null);
    if (wTen) return wTen;
    var ct = TT && TT.content && TT.content.noiChon ? TT.content.noiChon.get(slotId) : null;
    return (ct && ct.ten) || (nc && nc.ten) || String(slotId);
  }

  function getState() { return safe(function () { return TT.state(); }, null); }
  function getData() {
    var st = getState(), r = st && st.run;
    if (!r) return {};
    if (!r.modData) r.modData = {};
    if (!r.modData[MOD_ID]) r.modData[MOD_ID] = {};
    var d = r.modData[MOD_ID];
    if (!d.tb) d.tb = { kiem: { pham: 1, exp: 0, lost: false }, giap: { pham: 1, exp: 0, lost: false }, cp: { pham: 1, exp: 0, lost: false } };
    if (!Array.isArray(d.logs)) d.logs = [];
    return d;
  }
      function rollKhiVan(curId, pityCount) {
    var tier = 'dia';
    if (pityCount >= 20) tier = 'tien';
    else if (pityCount >= 10) tier = Math.random() < 0.25 ? 'tien' : 'than';
    else {
      var r = Math.random() * 100;
      if (r < 5) tier = 'tien';
      else if (r < 20) tier = 'than';
      else if (r < 55) tier = 'thanh';
    }
    var pool = KHI_VAN.filter(function (x) { return x.tier === tier && x.id !== curId; });
    if (!pool.length) pool = KHI_VAN.filter(function (x) { return x.tier === tier; });
    return pool[Math.floor(Math.random() * pool.length)] || KHI_VAN[0];
  }
        function getKv() {
    var st = getState(), r = st && st.run, d = getData();
    var seed = ((r && r.seed) || 'default') + ((r && r.kiep > 1) ? ('_k' + r.kiep) : '');
    if (!CFG.kvBySeed) CFG.kvBySeed = {};
    var saved = d.kvId || CFG.kvBySeed[seed];
    if (!saved) {
      var picked = rollKhiVan('', 0);
      saved = picked.id;
      CFG.kvBySeed[seed] = saved;
      saveCfg();
    }
    if (r && !d.kvId) d.kvId = saved;
    return KHI_VAN.find(function (x) { return x.id === saved; }) || KHI_VAN[0];
  }

  function getTc() { var st = getState(); return (st && st.run && st.run.nhanVat && st.run.nhanVat.theChat) || ''; }

    function ghiNhatKyTuTien(run, noiDung) {
    if (!run) return;
    if (!Array.isArray(run.log)) run.log = [];
    run.log.unshift({ nam: Math.floor(run.nam || 1000), text: noiDung });
  }

  function ghiSuKienTrongDai(run, loai, loiVan) {
    if (!run) return;
    if (!run.modData) run.modData = {};
    if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
    var d = run.modData[MOD_ID], yr = Math.floor(run.nam || 1000);
    if (!Array.isArray(d.suKienTrongDai)) d.suKienTrongDai = [];
    d.suKienTrongDai.unshift({ nam: yr, loai: loai || 'tong_mon', text: loiVan });
    if (d.suKienTrongDai.length > 45) d.suKienTrongDai.length = 45;
    if (Array.isArray(run.nhatKy)) run.nhatKy.push({ nam: yr, text: loiVan });
  }

  function tangQuaThaiKy(tt, run, cha, giaiDoan) {
    var nv = run && run.nhanVat;
    if (!nv) return '';
    var cg = Math.max(0, Math.min(5, Number(cha && cha.canhGioi) || Number(nv.canhGioi) || 0));
    var lt = (giaiDoan === 'dau' ? 1500 : 800) * (cg + 1);
    nv.linhThach = (Number(nv.linhThach) || 0) + lt;
    var items = (tt.content && tt.content.items) || {}, bagMod = tt.core && tt.core['character/tui_do'];
    var dsDan = Object.keys(items).filter(function (id) { return items[id] && items[id].loai === 'dan_duoc' && (Number(items[id].pham_cap) || 0) <= cg + 1; });
    var danId = dsDan.length ? dsDan[Math.floor(Math.random() * dsDan.length)] : null;
    if (danId) {
      if (bagMod && bagMod.nhanVaoTui) bagMod.nhanVaoTui(run, danId, 2);
      else if (nv.tui) nv.tui[danId] = (nv.tui[danId] || 0) + 2;
    }
    var tenDan = danId && items[danId] ? items[danId].ten : 'Linh Đan Bồi Nguyên';
    var quaTxt = '+' + num(lt) + ' Linh Thạch' + (danId ? (' và 2 viên ' + tenDan) : '');
    if (giaiDoan === 'dau') {
      var dsKhi = Object.keys(items).filter(function (id) { return items[id] && items[id].loai === 'phap_khi' && (Number(items[id].pham_cap) || 0) <= cg + 1; });
      var khiId = dsKhi.length ? dsKhi[Math.floor(Math.random() * dsKhi.length)] : null;
      if (khiId) {
        if (bagMod && bagMod.nhanVaoTui) bagMod.nhanVaoTui(run, khiId, 1);
        else if (nv.tui) nv.tui[khiId] = (nv.tui[khiId] || 0) + 1;
        quaTxt += ', 1 ' + (items[khiId].ten || 'Pháp Khí Hộ Thân');
      }
    }
    return quaTxt;
  }

        function layDanhSachNPC(run, boLoc) {
    var list = [], npcs = (run && run.npc) || {}, nv = run && run.nhanVat;
    var gioiCanTim = (nv && nv.gioiTinh === 'nu') ? 'nam' : 'nu';
    var tuDo = Boolean(CFG.tienDuyenTuDo);
    var members = (run.family && Array.isArray(run.family.members)) ? run.family.members : [];
    Object.keys(npcs).forEach(function (id) {
      var n = npcs[id];
      if (!n || n.song === false || n.daChet || n.chet) return;
      var laConChau = (n.danhPhan === 'con' || n.danhPhan === 'chau');
      var laGiaDinh = (laConChau || n.danhPhan === 'cha_me' || members.indexOf(id) !== -1);
      var laDaoLu = (n.danhPhan === 'dao_lu');
      var laDoDe = (n.danhPhan === 'do_de' || n.danhPhan === 'de_tu');
      if (boLoc === 'lap_hau_cung' && ((!tuDo && n.gioiTinh !== gioiCanTim) || laGiaDinh || laDaoLu)) return;
      if (boLoc === 'dao_lu' && !laDaoLu) return;
      if (boLoc === 'con_chau' && !laConChau) return;
      if (boLoc === 'do_de' && !laDoDe) return;
      if (boLoc === 'nhan_mach' && !laDaoLu && !laConChau && !laDoDe) return;
      list.push({ key: id, npc: n, laGiaDinh: laGiaDinh, laConChau: laConChau, laDaoLu: laDaoLu, laDoDe: laDoDe });
    });
    return list;
  }

  function layTatCaTheLuc(run) {
    var list = [], admin = (run && run.admin) || {}, fLive = (run && run.factionLive) || {};
    Object.keys(admin).forEach(function (k) {
      var a = admin[k];
      if (a && (a.kind === 'sect' || a.kind === 'clan') && (a.role === 'head' || a.role === 'ancestor')) {
        var live = fLive[k] || {};
        list.push({ id: k, slotId: live.slot || run.viTri, isHead: true, kind: a.kind, admin: a, ten: live.ten || live.name || k });
      }
    });
    return list;
  }

  // --- HÀM LÀM MỚI KINH MẠCH KHI ĐỔI THỂ CHẤT ---
  function refreshMeridians(ctx) {
    var nv = ctx.run.nhanVat, content = ctx.content, km = TT.core['character/kinh_mach'], rngMod = TT.core['kernel/rng'];
    var kmCu = nv.kinhMach, manhCu = kmCu ? structuredClone(kmCu.manh) : [], daLinhNgoCu = kmCu ? kmCu.daLinhNgo.slice() : [];
    var tcDef = content.theChat.get(nv.theChat) || content.theChat.get('the_chat.pham_the');
    var lcDef = content.linhCan.get('linh_can.' + nv.linhCan.pham) || content.linhCan.get('linh_can.song');
    var kmMoi = km.taoKinhMach(tcDef, nv.linhCan, rngMod.Rng.fromSeed(ctx.run.seed + ':doi_tu_chat:' + ctx.run.nam), lcDef);
    kmMoi.trangThai = km.docKhuon(tcDef).vung.map(function (v, i) { return v < 0 ? 'an' : (v <= nv.canhGioi ? 'thong' : kmMoi.trangThai[i]); });
    kmMoi.daLinhNgo = daLinhNgoCu;
    if (kmCu && kmCu.mastery) kmMoi.mastery = Object.assign({}, kmCu.mastery);
    if (kmCu && kmCu.wornYears) kmMoi.wornYears = Object.assign({}, kmCu.wornYears);
    nv.kinhMach = kmMoi;
    for (var i = 0; i < manhCu.length; i++) {
      if (!km.kiemTraDat(nv, content, manhCu[i])) nv.kinhMach.manh.push(manhCu[i]);
      else km.tuDatManh(nv, content, manhCu[i].item);
    }
  }
    // --- ĐĂNG KÝ TOÀN BỘ HÀNH ĐỘNG CỦA MOD ---
    function registerAllActions(tt, mod) {
        mod.addAction('quay_khi_van', function (ctx, args) {
      var run = ctx.run, nv = run && run.nhanVat;
      if (!nv) return 'khong_tick';
      if (!run.modData) run.modData = {};
      if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
      var d = run.modData[MOD_ID];
      var isTest = Boolean(args && args.test && CFG.modderUnlocked);
      var soLan = Number(d.kvRolls) || 0;
      var phi = (isTest || soLan < 2) ? 0 : (500 * Math.pow(2, soLan - 2));
      if (phi > 0 && (nv.linhThach || 0) < phi) {
        toast('Cần ' + num(phi) + ' Linh Thạch để Nghịch Thiên Cải Mệnh!');
        return 'khong_tick';
      }
      if (phi > 0) nv.linhThach -= phi;
      var kvMoi = null;
      if (!isTest) {
        d.kvRolls = soLan + 1;
        var nextPity = (Number(d.kvPity) || 0) + 1;
        kvMoi = rollKhiVan(getKv().id, nextPity);
        d.kvPity = kvMoi.tier === 'tien' ? 0 : nextPity;
      } else {
        kvMoi = rollKhiVan(getKv().id, 0);
      }
      var seed = (run.seed || 'default') + ((run.kiep > 1) ? ('_k' + run.kiep) : '');
      if (!CFG.kvBySeed) CFG.kvBySeed = {};
      CFG.kvBySeed[seed] = kvMoi.id; saveCfg();
      applyKhiVanEffect(run, kvMoi.id);
      var xt = KV_TIER[kvMoi.tier] || KV_TIER.thanh;
      toast('🎲 Cải mệnh thành công: [' + xt.ten + '] ' + kvMoi.ten + '!');
      return 'khong_tick';
    });

        function applyKhiVanEffect(run, kvId) {
      var nv = run && run.nhanVat;
      if (!nv) return;
      if (!run.modData) run.modData = {};
      if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
      var d = run.modData[MOD_ID];
      var kv = KHI_VAN.find(function (x) { return x.id === (kvId || d.kvId); }) || getKv();
      d.kvId = kv.id;
      if (nv.chiSo) {
        var oldSt = d.kvAppliedStats || {};
        Object.keys(oldSt).forEach(function (k) { nv.chiSo[k] = (Number(nv.chiSo[k]) || 0) - (Number(oldSt[k]) || 0); });
        var newSt = kv.stats || {}, applied = {};
        Object.keys(newSt).forEach(function (k) {
          nv.chiSo[k] = (Number(nv.chiSo[k]) || 0) + (Number(newSt[k]) || 0);
          applied[k] = Number(newSt[k]) || 0;
        });
        d.kvAppliedStats = applied;
      }
      if (!d.kvClaimed) d.kvClaimed = {};
      if (!d.kvClaimed[kv.id]) {
        d.kvClaimed[kv.id] = true;
        if (kv.id === 'tai_than') {
          nv.linhThach = (Number(nv.linhThach) || 0) + 5000;
          toast('💰 Tài Thần Giáng Thế: Nhận ngay +5.000 Linh Thạch!');
        } else if (kv.id === 'truong_sinh') {
          nv.thoNguyenThem = (Number(nv.thoNguyenThem) || 0) + 100;
          toast('🌿 Trường Sinh Bất Lão: Thọ nguyên tăng +100 năm!');
        }
      }
    }

    mod.addAction('doi_khi_van', function (ctx, args) {
      applyKhiVanEffect(ctx.run, args && args.kvId);
      return 'khong_tick';
    });

        mod.addAction('thu_nhap_tai_than', function (ctx, args) {
      var run = ctx.run, nv = run && run.nhanVat;
      if (!nv) return 'khong_tick';
      if (!run.modData) run.modData = {};
      if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
      var d = run.modData[MOD_ID], yr = Math.floor((args && args.nam) || run.nam || 0);
      if (yr > 0 && d.lastTaiThanYear !== yr) {
        var prevYr = typeof d.lastTaiThanYear === 'number' ? d.lastTaiThanYear : (yr - 1);
        var soNam = Math.max(1, yr - prevYr);
        d.lastTaiThanYear = yr;
        var cg = Math.min(5, Math.max(0, Number(nv.canhGioi) || 0));
        var mucNam = [1000, 2500, 6000, 15000, 35000, 80000][cg] || 1000;
        var tongLt = mucNam * soNam;
        nv.linhThach = (Number(nv.linhThach) || 0) + tongLt;
        toast('💰 Tài Thần Giáng Thế: Tự thu +' + num(tongLt) + ' Linh Thạch (' + soNam + ' năm)!');
      }
      return 'khong_tick';
    });

        mod.addAction('doi_the_chat', function (ctx, args) {
      if (ctx.run && ctx.run.nhanVat) { ctx.run.nhanVat.theChat = args.theChatId; refreshMeridians(ctx); }
      return 'khong_tick';
    });
    mod.addAction('ap_dung_combo_huong_tu', function (ctx, args) {
      var nv = ctx.run && ctx.run.nhanVat;
      if (!nv) return 'khong_tick';
      var pham = args.pham || 'thien';
      var he = Array.isArray(args.he) && args.he.length ? args.he.slice() : ['kim'];
      nv.linhCan = { pham: pham, he: pham === 'vo' ? [] : he };
      if (args.theChatId) nv.theChat = args.theChatId;
      refreshMeridians(ctx);
      return 'khong_tick';
    });

    mod.addAction('doi_linh_can', function (ctx, args) {
      var nv = ctx.run && ctx.run.nhanVat;
      if (!nv) return 'khong_tick';
      var pham = args.pham || 'thien';
      var he = Array.isArray(args.he) && args.he.length ? args.he.slice() : ['kim'];
      if (pham === 'vo') he = [];
      nv.linhCan = { pham: pham, he: he };
      refreshMeridians(ctx);
      return 'khong_tick';
    });

                mod.addAction('dich_chuyen_npc', function (ctx, args) {
      var run = ctx.run, npc = run && run.npc && args.npcKey && run.npc[args.npcKey];
      if (!run || !npc) return 'khong_tick';
      var slot = npc.oHienTai || (npc.seen && npc.seen.slot) || npc.home || npc.noiGap || npc.que || npc.diaDiem || npc.viTri || npc.noiChon || npc.placeId || npc.noiO || npc.slot || npc.vung || run.viTri;
      if (!slot) { toast('Không xác định được vị trí hiện tại của ' + npc.ten + '!'); return 'khong_tick'; }

      var tenNoi = tenDiaDanh(run, slot);
      if (WIN) { WIN.remove(); WIN = null; window.__TD_MAIN_WIN = null; }
      safe(function () {
        tt.hud.setState(function (st) {
          return { bayToi: { slot: slot, n: ((st && st.bayToi && st.bayToi.n) || 0) + 1 }, guide: { slot: slot, label: npc.ten + ' (' + tenNoi + ')' } };
        });
      });
      toast('⚡ Đang bay tới chỗ ' + npc.ten + ' tại ' + tenNoi + '!');
      return 'khong_tick';
    });
    
             mod.addAction('mo_rong_tui', function (ctx) {
      var nv = ctx.run && ctx.run.nhanVat;
      if (!nv) return 'khong_tick';
      var cur = Math.min(450, Math.max(0, Number(nv.oTuiThem) || 0));
      if (cur >= 450) {
        toast('📦 Túi đồ đã đạt giới hạn tối ưu (500 ô)!');
        return 'khong_tick';
      }
      var next = Math.min(450, cur + 100);
      nv.oTuiThem = next;
      nv.sucChuaThem = next;
      toast('📦 Đã mở rộng túi đồ thêm +100 ô (Tổng: ' + (50 + next) + ' ô)!');
      return 'khong_tick';
    });

        mod.addAction('pha_dao_chuong', function (ctx) {
      var nv = ctx.run && ctx.run.nhanVat;
      if (!nv) return 'khong_tick';
      delete nv.daoChuong; delete nv.chuong;
      if (nv.chiSo) nv.chiSo.dao_tam = (Number(nv.chiSo.dao_tam) || 0) + 5;
      return 'khong_tick';
    });

        mod.addAction('sao_chep_chieu_dich', function (ctx, args, h) {
      var nv = ctx.run && ctx.run.nhanVat, tran = ctx.run && ctx.run.tran;
      if (!nv || !tran || !Array.isArray(tran.dich) || !tran.dich.length) return 'khong_tick';
      if (tran._tdDaDungThienLuan) { toast('👁️ Thiên Luân Chi Nhãn đã dùng trong trận này rồi!'); return 'khong_tick'; }
      var dich = tran.dich.find(function (u) { return u && u.ma === tran.mucTieu && u.khiHuyet > 0; }) || tran.dich.find(function (u) { return u && u.khiHuyet > 0; }) || tran.dich[0];
      if (!dich) return 'khong_tick';
      tran._tdDaDungThienLuan = true;
      var yDinhObj = (dich.chieu || []).find(function (c) { return c && c.id === dich.yDinh; });
      var msg = '👁️ Soi [' + (dich.ten || 'Địch') + ']: HP ' + Math.round(dich.khiHuyet || 0) + '/' + Math.round(dich.khiHuyetToiDa || 0) + (yDinhObj ? (' · Sắp tung: [' + yDinhObj.ten + ']') : '');
      var bagMod = tt.core && tt.core['character/tui_do'], gearPool = (dich.gear || []).filter(function (id) { return id && !(nv.tuiDo && nv.tuiDo[id]); });
      if (gearPool.length) {
        var gId = gearPool[Math.floor(h.random() * gearPool.length)], gDef = tt.content && tt.content.items && tt.content.items.get(gId);
        if (bagMod && bagMod.nhanVaoTui) bagMod.nhanVaoTui(ctx, gId, 1, 'mod'); else nv.tuiDo[gId] = (nv.tuiDo[gId] || 0) + 1;
        if (tran.ta && tran.ta.tui) tran.ta.tui[gId] = (tran.ta.tui[gId] || 0) + 1;
        msg += ' · Đoạt bảo: [' + ((gDef && gDef.ten) || gId) + ']!';
      }
      var cPool = (dich.chieu || []).filter(function (c) { return c && c.ten && !(tran.ta && Array.isArray(tran.ta.chieu) && tran.ta.chieu.some(function (x) { return x && x.id === 'td_tl_' + c.id; })); });
      if (cPool.length && tran.ta && Array.isArray(tran.ta.chieu)) {
        var chon = cPool[Math.floor(h.random() * cPool.length)];
        tran.ta.chieu.push(Object.assign({}, chon, { id: 'td_tl_' + chon.id, ten: '👁 ' + chon.ten, phi: Math.max(1, Math.round(chon.phi || 1)) }));
        msg += ' · Học lỏm chiêu [' + chon.ten + ']!';
      }
      toast(msg);
      return 'khong_tick';
    });

              function syncGachaTickets(run, d) {
    var md = (run && run.modData && run.modData[MOD_ID]) || d || {};
    var curY = Math.floor((run && run.nam) || 0), startY = Math.floor((run && run.namBatDau) || curY);
    if (typeof md.lastGachaYear !== 'number') {
      md.tickets = (Number(md.tickets) || 0) + Math.max(0, curY - startY);
      md.lastGachaYear = curY;
    } else if (curY > md.lastGachaYear) {
      md.tickets = (Number(md.tickets) || 0) + (curY - md.lastGachaYear);
      md.lastGachaYear = curY;
    }
    var val = Math.max(0, Number(md.tickets) || 0);
    if (d && d !== md) { d.tickets = val; d.lastGachaYear = md.lastGachaYear; }
    return val;
  }
  mod.addAction('quay_gacha', function (ctx, args, h) {
    var nv = ctx.run && ctx.run.nhanVat, d = getData();
    if (!nv) return 'khong_tick';
    if (ctx.run && ctx.run.modData) ctx.run.modData[MOD_ID] = d;
    var times = Math.max(1, Number(args.times) || 1);
    var tier = GACHA_TIERS[args.tier] || GACHA_TIERS.nhan;
    var veCo = args.tier === 'nhan' ? syncGachaTickets(ctx.run, d) : 0;
    var veDung = Math.min(times, veCo);
    var luatTraLt = times - veDung;
    var tongGia = tier.gia * luatTraLt;
    if (tongGia > 0 && (nv.linhThach || 0) < tongGia) {
      toast('Không đủ ' + num(tongGia) + ' linh thạch!'); return 'khong_tick';
    }
    if (veDung > 0) d.tickets = Math.max(0, veCo - veDung);
    if (tongGia > 0) nv.linhThach -= tongGia;

      var bagMod = tt.core['character/tui_do'], allItems = Array.from(tt.content.items.values());

      for (var s = 0; s < times; s++) {
        var r = h.random() * 100, acc = 0, grade = 1;
        for (var i = 0; i < tier.rates.length; i++) { acc += tier.rates[i]; if (r < acc) { grade = i + 1; break; } }
        var item = null;
        if ((times === 10 && args.tier === 'thien' && s === 9) || (grade >= 6 && h.random() < (grade === 8 ? 0.45 : 0.28))) {
          var manh = (nv.kinhMach && nv.kinhMach.manh) || [];
          var owned = new Set(Object.keys(nv.tuiDo || {}).filter(function (k) { return (nv.tuiDo[k] || 0) > 0; }).concat(manh.map(function (m) { return m.item; })));
                    var chuaCo = TAM_BAO_IDS.filter(function (id) { return !owned.has(id); }), poolTB = chuaCo.length ? chuaCo : TAM_BAO_IDS;
          var pickTbId = poolTB[Math.floor(h.random() * poolTB.length)];
          item = tt.content.items.get(pickTbId);
          if (!item) {
            var TB_FALLBACK = {};
            TB_FALLBACK[KIEM_ID] = { id: KIEM_ID, ten: 'Huyết Ngục Ma Kiếm', loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: ['vo_sac'], hinh: ['X'], gia: 25, tag: ['kiem'], bi_dong: { an_tuc: 8 }, chieu: { ten: 'Huyết Ảnh Trảm', phi: 1, hoi: 0, uy: 1, dang: 'cong' }, mo_ta: 'Chí bảo sát phạt trong Tam Bảo.' };
            TB_FALLBACK[GIAP_ID] = { id: GIAP_ID, ten: 'Hoàng Kim Long Lân Giáp', loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: ['vo_sac'], hinh: ['X'], gia: 25, tag: ['the'], bi_dong: { an_tuc: 8 }, chieu: { ten: 'Long Lân Hộ Thể', phi: 1, hoi: 0, uy: 1, dang: 'thu' }, mo_ta: 'Chí bảo hộ thân trong Tam Bảo.' };
            TB_FALLBACK[CP_ID] = { id: CP_ID, ten: 'Tử Viêm Ma Điển', loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: ['vo_sac'], hinh: ['X'], gia: 25, linh_luc: 0.55, toc_do: 0.08, bi_dong: { an_tuc: 8 }, mo_ta: 'Chí bảo tâm pháp trong Tam Bảo.' };
            item = TB_FALLBACK[pickTbId];
            if (item && typeof tt.content.items.set === 'function') tt.content.items.set(pickTbId, item);
          }
        } else {
          var pool = allItems.filter(function (it) { return it.pham_cap === grade && !TAM_BAO_SET.has(it.id) && it.loai !== 'lenh_bai' && it.loai !== 'dac_san'; });
          if (pool.length) item = pool[Math.floor(h.random() * pool.length)];
        }
        if (item) {
          if (bagMod && bagMod.nhanVaoTui) bagMod.nhanVaoTui(ctx, item.id, 1, 'mod'); else nv.tuiDo[item.id] = (nv.tuiDo[item.id] || 0) + 1;
          d.logs.unshift({ year: Math.floor(ctx.run.nam || 0), tier: tier.ten, reward: '[' + PHAM_NAMES[grade] + '] ' + (TAM_BAO_SET.has(item.id) ? '★ ' + item.ten : item.ten) });
        } else { var st = grade * 150; nv.linhThach = (nv.linhThach || 0) + st; d.logs.unshift({ year: Math.floor(ctx.run.nam || 0), tier: tier.ten, reward: '+' + st + ' LT' }); }
      }
      if (d.logs.length > 30) d.logs.length = 30;
            toast(veDung > 0 ? ('🎟️ Đã dùng ' + veDung + ' vé Nhân' + (tongGia > 0 ? ' + ' + num(tongGia) + ' LT' : ' miễn phí') + '!') : ('Quay Gacha [' + tier.ten + '] hoàn tất!'));

      return 'khong_tick';
    });

                mod.addAction('tich_luy_tam_bao', function (ctx, args) {
      var nv = ctx.run && ctx.run.nhanVat, d = getData();
      if (!nv) return 'khong_tick';
      var gain = (args && typeof args.gain === 'number') ? args.gain : 10;
      if (gain <= 0) return 'khong_tick';

      var extKey = 'mod:' + MOD_ID + ':ext_data', ext = {};
      try { ext = JSON.parse(localStorage.getItem(extKey) || '{}') || {}; } catch (_) {}
      if (!ext.tb) ext.tb = JSON.parse(JSON.stringify(d.tb));
      var manh = (nv.kinhMach && nv.kinhMach.manh) || [], s = new Set(manh.map(function (m) { return m.item; })), msgs = [];
      [['kiem', KIEM_ID, 'Ma Kiếm'], ['giap', GIAP_ID, 'Long Lân Giáp'], ['cp', CP_ID, 'Ma Điển']].forEach(function (x) {
        var o = ext.tb[x[0]] || d.tb[x[0]];
        if (s.has(x[1]) && o && !o.lost && o.pham < 8 && o.exp < 100) {
          o.exp = Math.min(100, o.exp + gain);
          d.tb[x[0]] = Object.assign({}, o); ext.tb[x[0]] = Object.assign({}, o);
          msgs.push(x[2] + ' (+' + gain + '% → ' + o.exp + '%)');
        }
      });
      try { localStorage.setItem(extKey, JSON.stringify(ext)); } catch (_) {}
      window.__TD_TB_STATE = JSON.parse(JSON.stringify(d.tb));
      try { localStorage.setItem('mod:' + MOD_ID + ':data', JSON.stringify(d)); } catch (_) {}

      if (msgs.length) toast('⚔ Tam Bảo lĩnh ngộ: ' + msgs.join(' · '));
      return 'khong_tick';
    });

    mod.addAction('ke_thua_luan_hoi_tb', function (ctx) {
      var nv = ctx.run && ctx.run.nhanVat;
      if (!nv) return 'khong_tick';
      var raw = null;
      try { raw = JSON.parse(localStorage.getItem('mod:' + MOD_ID + ':luan_hoi') || 'null'); } catch (_) {}
      if (!raw || raw.seed === String(ctx.run.seed || '')) return 'khong_tick';
      try { localStorage.removeItem('mod:' + MOD_ID + ':luan_hoi'); } catch (_) {}
      var d = getData(), bagMod = tt.core['character/tui_do'], keThua = [];
      [['kiem', KIEM_ID, 'Huyết Ngục Ma Kiếm'], ['giap', GIAP_ID, 'Hoàng Kim Long Lân Giáp'], ['cp', CP_ID, 'Tử Viêm Ma Điển']].forEach(function (x) {
        var pCu = Number(raw[x[0]] && raw[x[0]].pham) || Number(raw[x[0]]) || 0;
        if (pCu > 0) {
          var pMoi = Math.max(1, pCu - 1);
          if (bagMod && bagMod.nhanVaoTui) bagMod.nhanVaoTui(ctx, x[1], 1, 'mod'); else nv.tuiDo[x[1]] = (nv.tuiDo[x[1]] || 0) + 1;
          d.tb[x[0]] = { pham: pMoi, exp: 0, lost: false };
          keThua.push(x[2] + ' [' + PHAM_NAMES[pMoi] + ']');
        }
      });
      if (keThua.length) toast('🌀 Luân Hồi Ấn hiển linh: Kế thừa ' + keThua.join(', ') + '!');
      return 'khong_tick';
    });


        mod.addAction('lap_dao_lu', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, npc = run && run.npc && run.npc[p.npcKey];
      if (!nv || !npc) return 'khong_tick';
      var laChinh = p.hanhDong === 'chinh_that';
      npc.danhPhan = 'dao_lu';
      npc._vaiVeHauCung = laChinh ? 'chinh_that' : 'the_thiep';
      npc.haoCam = Math.max(85, npc.haoCam || 0);
      npc.seen = Object.assign({}, npc.seen || {}, { nam: Math.floor(run.nam || 0), canhGioi: npc.canhGioi || 0 });
      if (laChinh) {
        Object.keys(run.npc).forEach(function (k) { if (k !== p.npcKey && run.npc[k] && run.npc[k]._vaiVeHauCung === 'chinh_that') run.npc[k]._vaiVeHauCung = 'the_thiep'; });
        run.mainConsort = p.npcKey;
      }
      if (!npc.viTri && !npc.noiChon && !npc.diaDiem && !npc.vung) {
        var curLoc = run.viTri || run.noiChon || nv.viTri || nv.vung || '';
        if (curLoc) { npc.viTri = curLoc; npc.noiChon = curLoc; npc.vung = curLoc; }
      }
      if (Array.isArray(nv.nhanMach) && nv.nhanMach.indexOf(p.npcKey) === -1) nv.nhanMach.push(p.npcKey);
      if (nv.quanHe && typeof nv.quanHe === 'object' && !Array.isArray(nv.quanHe) && !nv.quanHe[p.npcKey]) nv.quanHe[p.npcKey] = 'dao_lu';
      if (run.quanHe && typeof run.quanHe === 'object' && !Array.isArray(run.quanHe) && !run.quanHe[p.npcKey]) run.quanHe[p.npcKey] = 'dao_lu';
      return 'khong_tick';
    });

                           mod.addAction('duong_thai_thang', function (ctx) {
      var run = ctx.run, nv = run && run.nhanVat;
      if (!nv || !run.modData || !run.modData[MOD_ID] || !run.modData[MOD_ID].thaiKy) return 'khong_tick';
      var tk = run.modData[MOD_ID].thaiKy, buoc = 1 / 12;
      run.nam = (Number(run.nam) || 1000) + buoc;
      if (typeof nv.tuoi === 'number') nv.tuoi += buoc;
      tk.thang = (Number(tk.thang) || 0) + 1;
      var cha = (run.npc && tk.chaId && run.npc[tk.chaId]) || { ten: tk.tenCha || 'Đạo lữ', canhGioi: 0 };
      var laLien = tk.loaiThai === 'lien_thai';
      if (tk.thang === 5) {
        var qua5 = tangQuaThaiKy(tt, run, cha, 'giua');
        ghiNhatKyTuTien(run, (laLien ? '🪷 Tháng thứ năm dưỡng Liên Thai, ' : '🌙 Tháng thứ năm thai kỳ, ') + (cha.ten || 'Đạo lữ') + ' tới động phủ thăm nom, tặng ' + qua5 + '.');
        toast('🎁 ' + (cha.ten || 'Đạo lữ') + ' thăm hỏi giữa kỳ: ' + qua5 + '!');
        return 'tick';
      }
      if (tk.thang >= 10) {
        delete run.modData[MOD_ID].thaiKy;
        safe(function () { if (tt.core && tt.core['character/family'] && tt.core['character/family'].birthsDue) tt.core['character/family'].birthsDue(ctx); });
        ghiNhatKyTuTien(run, laLien ? ('🪷 Mười tháng tịnh dưỡng viên mãn, Tịnh Đế Liên Hoa nở rộ linh quang! Kết tinh huyết mạch của ' + (nv.ten || 'Đạo hữu') + ' và ' + (cha.ten || 'Đạo lữ') + '.') : ('✨ Thập nguyệt hoài thai viên mãn, tử khí đông lai! ' + (nv.ten || 'Nàng') + ' thuận lợi hạ sinh huyết mạch của ' + (cha.ten || 'Đạo lữ') + '.'));
        toast(laLien ? '🪷 Liên Thai nở rộ! Hậu duệ đã giáng thế!' : '🎉 Thập nguyệt hoài thai viên mãn! Đã hạ sinh tự nhiên!');
        return 'tick';
      }
      toast(laLien ? ('🪷 Dưỡng Liên Thai: Đã qua ' + tk.thang + '/10 tháng.') : ('🤰 Tĩnh dưỡng an thai: Đã qua ' + tk.thang + '/10 tháng.'));
      return 'tick';
    });

        mod.addAction('cau_tu_nhanh', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat;
      if (!run || !nv || !p.daoLuKey) return 'khong_tick';
      var rate = Math.max(1, Math.min(100, Number(CFG.tyLeCauTu) || 100));
      if (Math.random() * 100 >= rate) {
        toast('🌸 Song tu hòa hợp nhưng duyên con cái chưa tới (' + rate + '%), hãy thử lại!');
        return 'khong_tick';
      }
      var dl = (run.npc && run.npc[p.daoLuKey]) || { ten: 'Đạo lữ', canhGioi: 0 };
      if (!run.family) run.family = { members: [], pending: [] };
      if (!Array.isArray(run.family.pending)) run.family.pending = [];
      if (nv.gioiTinh === 'nu' || dl.gioiTinh === nv.gioiTinh) {
        if (!run.modData) run.modData = {};
        if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
        if (run.modData[MOD_ID].thaiKy) { toast('🤰 Đạo hữu đang trong thai kỳ, hãy tĩnh dưỡng trước!'); return 'khong_tick'; }
        var loai = (nv.gioiTinh === 'nam' && dl.gioiTinh === 'nam') ? 'lien_thai' : (nv.gioiTinh === 'nu' && dl.gioiTinh === 'nu' ? 'song_nu' : 'thuong');
        var quaDau = tangQuaThaiKy(tt, run, dl, 'dau');
        run.modData[MOD_ID].thaiKy = { chaId: p.daoLuKey, tenCha: dl.ten || 'Đạo lữ', thang: 1, loaiThai: loai };
        run.family.pending.push({ partner: p.daoLuKey, due: Number(run.nam || 1000) + (9.5 / 12) });
        ghiNhatKyTuTien(run, loai === 'lien_thai' ? ('🪷 Song tu giao cảm, ' + (nv.ten || 'Đạo hữu') + ' cùng ' + dl.ten + ' kết tinh Tịnh Đế Liên Thai. Nhận ' + quaDau + '.') : ('🌸 Song tu viên mãn, ' + (nv.ten || 'Nàng') + ' đã hoài thai huyết mạch của ' + dl.ten + '. Nhận ' + quaDau + '.'));
        toast((loai === 'lien_thai' ? '🪷 Kết tinh Liên Thai' : '🤰 Tin vui! Đã thụ thai') + ' (1/10 tháng) · Nhận ' + quaDau + '!');
        return 'khong_tick';
      }
      run.family.pending.push({ partner: p.daoLuKey, due: Number(run.nam || 1000) + (9.5 / 12) });
      toast('🤰 Tin vui! Đạo lữ ' + dl.ten + ' đã đậu thai!');
      return 'khong_tick';
    });

        mod.addAction('buff_hao_cam', function (ctx) {
      var run = ctx.run, dem = 0;
      Object.keys(run.npc || {}).forEach(function (id) {
        var n = run.npc[id];
        if (n && n.song !== false && !n.daChet && BAD_DP.indexOf(n.danhPhan) === -1 && (n.haoCam || 0) < 100) { n.haoCam = 100; dem++; }
      });
      toast('♥ Đã tăng +100 Hảo cảm cho ' + dem + ' người!');
      return 'khong_tick';
    });
    
                mod.addAction('hau_cung_bo_sung', function (ctx, p) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData();
      if (!run || !nv || !run.npc) return 'khong_tick';
      if (p.act === 'tam_su') {
        var dl = run.npc[p.npcKey], buoc = 1 / 12;
        if (dl) {
          dl.haoCam = Math.min(100, (dl.haoCam || 0) + 5);
          nv.tuVi = (Number(nv.tuVi) || 0) + 1;
          run.nam = (Number(run.nam) || 1000) + buoc;
          if (typeof nv.tuoi === 'number') nv.tuoi += buoc;
          safe(function () { if (tt.game && tt.game.store) tt.game.store.setState(function (s) { return Object.assign({}, s); }); });
          toast('💬 ' + dl.ten + ': Đêm thanh trăng sáng đối ẩm luận đạo (+5 ♥, +1 Tu vi · Qua 1 tháng)');
        }
      } else if (p.act === 'ho_phap') {
        d.guardianPartner = p.npcKey || null;
        var gNpc = p.npcKey && run.npc[p.npcKey];
        toast(gNpc ? ('🛡 ' + gNpc.ten + ' đã nhận lệnh hộ pháp (+10% đột phá)!') : 'Đã thu hồi lệnh hộ pháp.');
      }
      return 'khong_tick';
    });

        // === BẢO KHỐ GIA TỘC - KHỐI 1/4: TẦM BẢO & LỊCH LUYỆN ===
        function initBaoKho(d) {
      if (!d.baoKho) d.baoKho = { lt: 0, items: {}, congHien: {}, targetId: '', targetTen: '', logs: [], maxSlots: 100 };
      if (!d.baoKho.congHien) d.baoKho.congHien = {};
      if (typeof d.baoKho.maxSlots !== 'number' || d.baoKho.maxSlots < 100) d.baoKho.maxSlots = 100;
      return d.baoKho;
    }
    mod.addAction('mo_rong_bao_kho', function (ctx) {
      var nv = ctx.run && ctx.run.nhanVat, bk = initBaoKho(getData());
      if (!nv) return 'khong_tick';
      var phi = 2000;
      if ((nv.linhThach || 0) < phi) { toast('Cần ' + num(phi) + ' LT để mở rộng Bảo Khố!'); return 'khong_tick'; }
      nv.linhThach -= phi;
      bk.maxSlots += 50;
      toast('🏛 Đã mở rộng Bảo Khố lên ' + bk.maxSlots + ' ô!');
      return 'khong_tick';
    });

    mod.addAction('dat_lenh_tam_bao', function (ctx, args) {
      var bk = initBaoKho(getData()), kw = String(args.keyword || '').trim().toLowerCase();
      if (!kw) { bk.targetId = ''; bk.targetTen = ''; toast('Đã hủy lệnh Tầm Bảo.'); return 'khong_tick'; }
      var all = Array.from(tt.content.items.values()).filter(function (it) { return it && !TAM_BAO_SET.has(it.id) && it.loai !== 'lenh_bai'; });
      var found = all.find(function (it) { return String(it.ten || '').toLowerCase() === kw; }) ||
                  all.find(function (it) { return String(it.ten || '').toLowerCase().indexOf(kw) !== -1; });
      if (found) { bk.targetId = found.id; bk.targetTen = found.ten; toast('🎯 Ban lệnh Tầm Bảo: [' + found.ten + ']!'); }
      else { bk.targetId = ''; bk.targetTen = args.keyword.trim(); toast('🎯 Ban lệnh Tầm Bảo theo từ khóa: ' + bk.targetTen); }
      return 'khong_tick';
    });

                function layThanhVienGiaToc(run) {
      var npcs = (run && run.npc) || {}, nam = Math.floor((run && run.nam) || 1000);
      var famMem = (run && run.family && Array.isArray(run.family.members)) ? run.family.members : [];
      var adms = (run && run.admin) || {}, fSeats = (run && run.factionSeats) || {}, seatSet = new Set();
      Object.keys(adms).forEach(function (sid) {
        if (adms[sid] && (adms[sid].role === 'head' || adms[sid].role === 'ancestor') && fSeats[sid]) {
          Object.values(fSeats[sid]).forEach(function (nid) { if (typeof nid === 'string') seatSet.add(nid); });
        }
      });
      return Object.keys(npcs).filter(function (id) {
        var n = npcs[id];
        if (!n || n.song === false || n.daChet || n.chet) return false;
        var tuoi = typeof n.namSinh === 'number' ? (nam - n.namSinh) : Number(n.tuoi || 16);
        if (tuoi < 8) return false;
        return ['dao_lu', 'con', 'con_cai', 'hau_due', 'chau', 'do_de', 'de_tu'].indexOf(n.danhPhan) !== -1 || famMem.indexOf(id) !== -1 || seatSet.has(id) || (n.theLuc && adms[n.theLuc]);
      });
    }
        function ghiSuKienTrongDai(run, loai, loiVan) {
      if (!run) return;
      if (!run.modData) run.modData = {};
      if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
      var d = run.modData[MOD_ID], yr = Math.floor(run.nam || 1000);
      if (!Array.isArray(d.suKienTrongDai)) d.suKienTrongDai = [];
      d.suKienTrongDai.unshift({ nam: yr, loai: loai || 'tong_mon', text: loiVan });
      if (d.suKienTrongDai.length > 45) d.suKienTrongDai.length = 45;
      if (Array.isArray(run.nhatKy)) run.nhatKy.push({ nam: yr, text: loiVan });
    }

    function tinhDiemNpc(n) {
      if (!n) return { chienLuc: 0, thienPhu: 0 };
      var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0;
      var pMap = { vo: 5, phe: 10, tap: 20, ngu_hanh: 30, tam: 45, song: 65, bien_di: 85, thien: 110, hon_don: 140 };
      var pcMap = { phe: 5, pham: 15, thuong: 25, kha: 45, tot: 65, thien_tai: 95, thien_kieu: 130 };
      var pLc = pMap[(n.linhCan && n.linhCan.pham) || 'tap'] || 20, pPc = pcMap[n.phamChat] || 20;
      var pTc = (n.theChat && n.theChat !== 'the_chat.pham_the') ? 75 : 10;
      var cl = Math.round((cg * 4 + tcg + 1) * 180 + pLc * 2.5 + pPc * 2 + pTc * 3 + (Number(n.tuVi) || 0) * 0.05);
      var tp = Math.round(pLc * 3 + pPc * 3 + pTc * 4 + cg * 80 + tcg * 20);
      return { chienLuc: cl, thienPhu: tp };
    }


    mod.addAction('thu_hoach_bao_kho', function (ctx, args, h) {
      var run = ctx.run, d = getData(), bk = initBaoKho(d), npcs = (run && run.npc) || {};
      if (run && run.modData) run.modData[MOD_ID] = d;
      var isAuto = Boolean(args && args.auto), nam = Math.floor((run && run.nam) || 1000);
      if (!isAuto && bk.lastManualYear === nam) { toast('⏳ Thành viên đã xuất hành năm ' + nam + ', hãy đợi sang năm sau!'); return 'khong_tick'; }
      var dsTv = layThanhVienGiaToc(run);
      if (!dsTv.length) { if (!isAuto) toast('Gia tộc chưa có thành viên đủ 8 tuổi để lịch luyện!'); return 'khong_tick'; }
      if (!isAuto) {
        var phi = dsTv.length * 100, nv = run && run.nhanVat;
        if ((bk.lt || 0) >= phi) bk.lt -= phi;
        else if (nv && (nv.linhThach || 0) >= phi) nv.linhThach -= phi;
        else { toast('Cần ' + num(phi) + ' LT lộ phí xuất hành cho ' + dsTv.length + ' thành viên!'); return 'khong_tick'; }
        bk.lastManualYear = nam;
      }
      var allItems = Array.from(tt.content.items.values()).filter(function (it) { return it && !TAM_BAO_SET.has(it.id) && it.loai !== 'lenh_bai'; });
      var coLenh = Boolean(bk.targetId || bk.targetTen), tyLeDi = coLenh ? 0.85 : 0.45, tongLt = 0, soVat = 0;
            var wSlots = (tt.map && ((tt.map.data && tt.map.data.slots) || tt.map.slots)) || {};
      var allSlotKeys = Array.isArray(wSlots) ? wSlots.map(function (x) { return x && x.id; }).filter(Boolean) : Object.keys(wSlots);
      var diaDanhVip = allSlotKeys.filter(function (sid) {
        var nc = run.noiChon && run.noiChon[sid], loai = (nc && nc.loai) || '';
        return ['kinh_do', 'thanh', 'dai_tong', 'bi_canh', 'di_tich', 'phuong_thi'].indexOf(loai) !== -1;
      });
      var poolDiaDanh = diaDanhVip.length ? diaDanhVip : allSlotKeys;
      dsTv.forEach(function (id) {
        if (isAuto && h.random() > tyLeDi) return;
        var n = npcs[id], cg = Math.max(1, Number(n.canhGioi || 1));
        if (h.random() < 0.40) { bk.logs.unshift('Năm ' + nam + ': ' + n.ten + ' đi lịch luyện nhưng chưa gặp cơ duyên, tay trắng trở về.'); return; }
        var lt = Math.floor((60 + h.random() * 140) * cg);
        bk.lt += lt; tongLt += lt; bk.congHien[id] = (bk.congHien[id] || 0) + Math.max(10, Math.round(lt / 10));
        var pick = null, dauGia = false, tenNoi = '';
        if (coLenh && h.random() < 0.55) {
          dauGia = true;
          pick = bk.targetId ? tt.content.items.get(bk.targetId) : allItems.find(function (it) { return String(it.ten || '').toLowerCase().indexOf(bk.targetTen.toLowerCase()) !== -1; });
          if (pick && poolDiaDanh.length) tenNoi = tenDiaDanh(run, poolDiaDanh[Math.floor(h.random() * poolDiaDanh.length)]);
        }
        if (!pick && h.random() < 0.72) {
          var pool = allItems.filter(function (it) { return (it.pham_cap || 1) <= Math.min(7, cg + 1); });
          pick = (pool.length ? pool : allItems)[Math.floor(h.random() * (pool.length || allItems.length))];
        }
        if (pick) {
          bk.items[pick.id] = (bk.items[pick.id] || 0) + 1; soVat++;
          var diemVat = (pick.pham_cap || 1) * 35; bk.congHien[id] = (bk.congHien[id] || 0) + diemVat;
          var hanhTrinh = dauGia ? (' vượt ngàn dặm tới ' + (tenNoi || 'thành thị xa') + ', đoạt được [' + pick.ten + ']') : (' mang về [' + pick.ten + ']');
          bk.logs.unshift('Năm ' + nam + ': ' + n.ten + hanhTrinh + ' (+' + diemVat + ' CH) & ' + lt + ' LT.');
          if (dauGia) toast('🎯 Tầm Bảo thành công! ' + n.ten + hanhTrinh + '!');
        } else { bk.logs.unshift('Năm ' + nam + ': ' + n.ten + ' lịch luyện gửi về ' + lt + ' LT.'); }
      });
      if (bk.logs.length > 30) bk.logs.length = 30;
      if (!isAuto) toast(tongLt > 0 ? ('🔍 Thu hoạch năm ' + nam + ': +' + num(tongLt) + ' LT' + (soVat ? (' & ' + soVat + ' vật phẩm') : '') + '!') : ('🔍 ' + dsTv.length + ' thành viên xuất hành nhưng chưa gặp cơ duyên!'));
      return 'khong_tick';
    });
    
        // === BẢO KHỐ GIA TỘC - KHỐI 2/4: THÀNH VIÊN TỰ ĐỔI ĐỒ & MIỄN PHÍ GIA CHỦ ===
    function timNpcGiaChuId(run) {
      var admin = (run && run.admin) || {}, fLive = (run && run.factionLive) || {};
      var clanKey = Object.keys(admin).find(function (k) { return admin[k] && admin[k].kind === 'clan'; });
      if (!clanKey) return '';
      var adm = admin[clanKey], live = fLive[clanKey] || {};
      if (adm.role !== 'head') {
        return adm.headId || live.headId || live.chu || (adm.seats && adm.seats.head) || '';
      }
      return '';
    }

        function chonVatPhamThongMinh(n, itemIds, bk) {
      var cg = Math.max(0, Number(n.canhGioi || 0)), tcg = Number(n.tieuCanhGioi || 0);
      var canChua = (Number(n.thuongThe) || 0) > 0 || (n.khiHuyetToiDa && Number(n.khiHuyet) < Number(n.khiHuyetToiDa) * 0.8);
      var canThanhTam = (Number(n.tamMa) || 0) >= 15;
      var canDotPha = tcg >= 2 || (Number(n.tuVi) || 0) >= 80 * (cg + 1);
      var heNpc = (n.spiritRoot && Array.isArray(n.spiritRoot.he)) ? n.spiritRoot.he : ((n.linhCan && Array.isArray(n.linhCan.he)) ? n.linhCan.he : []);
      var bestId = '', bestScore = 0;
      itemIds.forEach(function (iid) {
        if ((bk.items[iid] || 0) <= 0) return;
        var def = tt.content && tt.content.items && tt.content.items.get(iid);
        if (!def || (def.pham_cap || 1) > cg + 2 || ['dan_duoc', 'cong_phap', 'phap_khi', 'linh_duoc'].indexOf(def.loai) === -1) return;
        var dung = Array.isArray(def.dung) ? def.dung : [], dp = def.dot_pha || {}, bd = def.bi_dong || {};
        var isHeal = dung.some(function (x) { return x && (x.heal || x.heal_breakthrough_scar); });
        var isCalm = dung.some(function (x) { return x && Number(x.tam_ma) < 0; });
        var isBreak = Boolean(dp.ti_le || dp.pham || dung.some(function (x) { return x && x.pha_binh_canh; }) || bd.dot_pha);
        var isCult = Boolean(def.tu_luyen || dung.some(function (x) { return x && (x.tu_vi || x.tu_luyen); }));
        var heIt = Array.isArray(def.he) ? def.he : (def.he ? [def.he] : []);
        var hopHe = !heIt.length || heIt.indexOf('vo_sac') !== -1 || heIt.some(function (h) { return heNpc.indexOf(h) !== -1; });
        var sc = (def.pham_cap || 1) * 5;
        if (canChua && isHeal) sc += 120;
        else if (canThanhTam && isCalm) sc += 100;
        else if (canDotPha && isBreak) sc += 90;
        else if ((def.loai === 'cong_phap' || def.loai === 'phap_khi') && hopHe) sc += 65;
        else if (isCult) sc += 50;
        else if (!hopHe) sc -= 30;
        if (sc > bestScore) { bestScore = sc; bestId = iid; }
      });
      return bestId;
    }
    mod.addAction('npc_doi_do_bao_kho', function (ctx, args, h) {
      var run = ctx.run, d = getData(), bk = initBaoKho(d), npcs = (run && run.npc) || {};
      if (run && run.modData) run.modData[MOD_ID] = d;
      var itemIds = Object.keys(bk.items || {}).filter(function (k) { return bk.items[k] > 0; });
      if (!itemIds.length) return 'khong_tick';
      var giaChuNpcId = timNpcGiaChuId(run), nam = Math.floor(run.nam || 1000);
      layThanhVienGiaToc(run).forEach(function (id) {
        if (h.random() > 0.50) return;
        var n = npcs[id], laGiaChu = (id === giaChuNpcId), monHop = chonVatPhamThongMinh(n, itemIds, bk);
        if (!monHop) return;
        var def = tt.content.items.get(monHop), phiCh = (def.pham_cap || 1) * 40, phiLt = (def.gia || 50), lyDo = '';
        if (!laGiaChu) {
          if ((bk.congHien[id] || 0) >= phiCh) { bk.congHien[id] -= phiCh; lyDo = 'dùng ' + phiCh + ' CH đổi'; }
          else if ((n.linhThach || 0) >= phiLt) { n.linhThach -= phiLt; bk.lt += phiLt; lyDo = 'nộp ' + phiLt + ' LT đổi'; }
          else return;
        } else { lyDo = 'lấy miễn phí'; }
        bk.items[monHop]--; if (bk.items[monHop] <= 0) delete bk.items[monHop];
        if (Array.isArray(n.stash)) n.stash.push(monHop);
        var dung = Array.isArray(def.dung) ? def.dung : [];
        if (dung.some(function (x) { return x && x.heal; })) { n.thuongThe = 0; if (n.khiHuyetToiDa) n.khiHuyet = n.khiHuyetToiDa; }
        if (dung.some(function (x) { return x && Number(x.tam_ma) < 0; })) n.tamMa = Math.max(0, (Number(n.tamMa) || 0) - 10);
        if ((def.dot_pha && (def.dot_pha.ti_le || def.dot_pha.pham)) || dung.some(function (x) { return x && x.pha_binh_canh; })) {
          if ((Number(n.tieuCanhGioi) || 0) >= 2 && h.random() < 0.45) { n.canhGioi = (Number(n.canhGioi) || 0) + 1; n.tieuCanhGioi = 0; }
        }
        n.tuVi = (Number(n.tuVi) || 0) + (def.pham_cap || 1) * 180;
        n.haoCam = Math.min(100, (Number(n.haoCam) || 50) + 5);
        bk.logs.unshift('Năm ' + nam + ': ' + n.ten + ' ' + lyDo + ' [' + def.ten + '] hợp nhu cầu.');
      });
      if (bk.logs.length > 30) bk.logs.length = 30;
      return 'khong_tick';
    });

        // === BẢO KHỐ GIA TỘC - KHỐI 3/4: RÚT KHO MIỄN PHÍ & GỬI ĐỒ BAN THƯỞNG ===
        mod.addAction('rut_bao_kho', function (ctx, args) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(), bk = initBaoKho(d);
      if (run && run.modData) run.modData[MOD_ID] = d;
      if (!nv) return 'khong_tick';
      if (args.loai === 'lt') {
        var soLt = bk.lt || 0;
        if (soLt <= 0) return 'khong_tick';
        nv.linhThach = (nv.linhThach || 0) + soLt; bk.lt = 0;
        toast('💰 Đã rút miễn phí ' + num(soLt) + ' LT từ Bảo Khố!');
      } else if (args.itemId) {
        var slCo = bk.items[args.itemId] || 0;
        var slRut = args.tatCa ? slCo : Math.min(slCo, Math.max(1, Math.floor(Number(args.qty) || 1)));
        if (slRut <= 0) return 'khong_tick';
        var bagMod = tt.core && tt.core['character/tui_do'];
        if (bagMod && bagMod.nhanVaoTui) bagMod.nhanVaoTui(ctx, args.itemId, slRut, 'mod');
        else nv.tuiDo[args.itemId] = (nv.tuiDo[args.itemId] || 0) + slRut;
        bk.items[args.itemId] = slCo - slRut;
        if (bk.items[args.itemId] <= 0) delete bk.items[args.itemId];
        var def = tt.content && tt.content.items && tt.content.items.get(args.itemId);
        bk.logs.unshift('Năm ' + Math.floor(run.nam || 1000) + ': Lấy ' + slRut + 'x ' + ((def && def.ten) || args.itemId) + ' khỏi Bảo Khố.');
        if (bk.logs.length > 25) bk.logs.length = 25;
        toast('📦 Đã lấy ' + slRut + 'x ' + ((def && def.ten) || 'vật phẩm') + ' vào hành trang!');
      }
      return 'khong_tick';
    });

    mod.addAction('gui_vao_bao_kho', function (ctx, args) {
      var run = ctx.run, nv = run && run.nhanVat, d = getData(), bk = initBaoKho(d);
      if (run && run.modData) run.modData[MOD_ID] = d;
      var slCo = (nv && nv.tuiDo && args.itemId) ? (nv.tuiDo[args.itemId] || 0) : 0;
      var slGui = Math.min(slCo, Math.max(1, Math.floor(Number(args.qty) || 1)));
      if (slGui <= 0) return 'khong_tick';
      var soO = Object.keys(bk.items || {}).filter(function (k) { return (bk.items[k] || 0) > 0; }).length;
      if (!bk.items[args.itemId] && soO >= (bk.maxSlots || 100)) {
        toast('🏛 Bảo Khố đã đầy (' + soO + '/' + (bk.maxSlots || 100) + ' ô)!'); return 'khong_tick';
      }
      nv.tuiDo[args.itemId] = slCo - slGui;
      if (nv.tuiDo[args.itemId] <= 0) delete nv.tuiDo[args.itemId];
      bk.items[args.itemId] = (bk.items[args.itemId] || 0) + slGui;
      var def = tt.content && tt.content.items && tt.content.items.get(args.itemId);
      bk.logs.unshift('Năm ' + Math.floor(run.nam || 1000) + ': Gửi ' + slGui + 'x ' + ((def && def.ten) || args.itemId) + ' vào Bảo Khố.');
      if (bk.logs.length > 25) bk.logs.length = 25;
      toast('🎁 Đã gửi ' + slGui + 'x ' + ((def && def.ten) || 'vật phẩm') + ' vào Bảo Khố!');
      return 'khong_tick';
    });
  }
     // --- TỰ ĐỘNG KIỂM TRA CẬP NHẬT TỪ GITHUB (ĐỌC THẲNG KY.JSON) ---
  function checkGitHubUpdate(manual) {
var base = UPDATE_URL.replace(/[^/]+$/, '');
var ts = '?t=' + Date.now();
var layKy = function (url) { return fetch(url + ts, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); };
layKy(base + 'ky.json').then(function (ky) { return ky || layKy(base + 'van-phap-quy-tong/ky.json'); }).then(function (ky) {
var remoteVer = ky && ky.ver ? String(ky.ver).trim() : null;
if (!remoteVer) { if (manual) toast('Không đọc được ky.json từ GitHub.'); return; }
if (remoteVer === MOD_VER) { if (manual) toast('✔ Bạn đang dùng bản mới nhất v' + MOD_VER); return; }
if (!document.body || document.getElementById('td-upd-alert')) {
toast('🔔 Đã có bản mới v' + remoteVer + '! Vào Cấu hình → Mod, xóa bản cũ và cài lại link GitHub.');
return;
}
var ov = el('div', 'position:fixed;inset:0;z-index:2147483646;background:rgba(15,10,6,.72);display:flex;align-items:center;justify-content:center;padding:14px;');
ov.id = 'td-upd-alert';
var box = el('div', 'width:min(92vw,420px);background:linear-gradient(180deg,#fdf6e7,#efe2c4);border:2px solid #b45309;border-radius:10px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.55);color:#2b241d;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;');
box.append(
el('div', 'text-align:center;font-weight:700;font-size:14.5px;color:#7a1f1a;border-bottom:1px solid #cbbd9f;padding-bottom:6px;', '🔔 PHÁT HIỆN TÂN PHIÊN BẢN v' + remoteVer),
el('div', 'font-size:12px;line-height:1.45;color:#3f3222;', 'Đạo hữu đang dùng v' + MOD_VER + '. Do cơ chế trình duyệt lưu bản cũ, bấm F5 sẽ không tự cập nhật được.'),
el('div', 'font-size:12px;line-height:1.45;color:#7a1f1a;font-weight:700;', '👉 Cách cập nhật: Mở Cấu hình → Quản lý Mod → Xóa bản cũ → Dán link GitHub bên dưới để cài lại (không mất dữ liệu save):')
);
var inpUrl = el('input', 'width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #8c6239;border-radius:5px;background:#fffaf0;color:#2b241d;font-size:11px;');
inpUrl.value = UPDATE_URL; inpUrl.readOnly = true;
var rBtn = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px;');
var bCopy = el('button', 'padding:8px;border:none;border-radius:6px;background:#15803d;color:#fff;font-weight:700;font-size:12px;cursor:pointer;', '📋 Sao Chép Link');
bCopy.onclick = function () {
inpUrl.select();
try { navigator.clipboard.writeText(UPDATE_URL); } catch (_) { document.execCommand('copy'); }
toast('✔ Đã sao chép link tải v' + remoteVer + '!');
};
var bClose = el('button', 'padding:8px;border:none;border-radius:6px;background:#7a1f1a;color:#fef3c7;font-weight:700;font-size:12px;cursor:pointer;', '✕ Đóng Lại');
bClose.onclick = function () { ov.remove(); };
rBtn.append(bCopy, bClose);
box.append(inpUrl, rBtn); ov.append(box); document.body.appendChild(ov);
}).catch(function () { if (manual) toast('Lỗi kết nối GitHub.'); });
}

    // --- CỬA SỔ CHÍNH 6 TAB LỚN RESPONSIVE (MOBILE FULL / PC RỘNG) ---
    var selNu = '', selMe = '', selPhamCache = '', selHeCache = null, selTcCache = '', _lastWinToggle = 0;
    function toggleMainWindow() {
    if (window.__TD_TAP_OK && !window.__TD_TAP_OK(450)) return;
    if (window.__TD_EXT_WIN) { window.__TD_EXT_WIN.remove(); window.__TD_EXT_WIN = null; }
    if (WIN && !WIN.isConnected) WIN = null;
    if (WIN) { WIN.remove(); WIN = null; window.__TD_MAIN_WIN = null; return; }
    var isMob = window.innerWidth <= 768;
    var winCss = isMob
      ? 'position:fixed;inset:0;width:100vw;height:100dvh;z-index:2147482300;background:#f3ead6;color:#2b241d;display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);'
      : 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,760px);height:min(88vh,740px);z-index:2147482300;background:#f3ead6;color:#2b241d;border:2px solid #7a1f1a;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.45);display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;';
    WIN = el('div', winCss);
    window.__TD_MAIN_WIN = WIN;
    var head = el('div', 'display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid #cbbd9f;background:#efe6d2;flex-shrink:0;');
    head.append(
      el('span', 'font-size:17px;', '☯'),
      el('span', 'flex:1;font-weight:700;font-size:13.5px;color:#7a1f1a;', 'Thiên Đạo : Vạn Pháp Quy Tông'),
      btn('🔄', function () { toast('Đang kiểm tra bản mới...'); checkGitHubUpdate(true); }, false),
      btn('✕', function () { WIN.remove(); WIN = null; window.__TD_MAIN_WIN = null; }, false)
    );
    var tabBar = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:6px 8px;border-bottom:1px solid #cbbd9f;background:#e8dcc0;flex-shrink:0;');
    var subBar = el('div', 'display:flex;gap:4px;padding:5px 8px;border-bottom:1px solid #cbbd9f;background:#efe6d2;overflow-x:auto;flex-shrink:0;');
       var body = el('div', 'flex:1;overflow-y:auto;overflow-x:hidden;padding:10px;display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:8px;font-size:12px;box-sizing:border-box;-webkit-overflow-scrolling:touch;');

        function redraw() {
      tabBar.innerHTML = ''; subBar.innerHTML = ''; body.innerHTML = '';
      var st = getState(), run = st && st.run, nv = run && run.nhanVat;
      if (!nv || run.ketThuc) {
        subBar.style.display = 'none';
        body.append(el('div', 'text-align:center;color:#6b6558;padding:12px;', 'Hãy vào kiếp tu luyện rồi mở lại.'));
        return;
      }
      var TREE = {
        ban_nguyen: { lbl: '✦ Bản Nguyên', subs: [['kv', 'Khí Vận'], ['tt', 'Linh Căn & Thể Chất']] },
        bao_vat: { lbl: '⚔ Bảo Vật', subs: [['tb', 'Tam Bảo'], ['gacha', 'Gacha'], ['tui', 'Bảo Khố']] },
        tien_duyen: { lbl: '💕 Tiên Duyên', subs: [['nm', 'Nhân Mạch'], ['haucung', 'Hậu Cung'], ['cautu', 'Cầu Tự'], ['cay_gt', 'Cây Gia Tộc']] },
        tong_toc: { lbl: '🌳 Tông Tộc', subs: [['tl', 'Thế Lực'], ['gp', 'Gia Phả & Sư Đồ'], ['sk', 'Sự Kiện Trọng Đại'], ['bxh', 'Bảng Xếp Hạng']] },
        du_lich: { lbl: '🐉 Du Lịch', subs: [['lm', 'Linh Mạch'], ['lt', 'Linh Thú']] },
                dien_tich: { lbl: '📖 Điển Tịch', subs: [['ht', 'Cẩm Nang'], ['sys', 'Hệ Thống']] }
      };
      if (!TREE[CFG.mainTab]) CFG.mainTab = 'ban_nguyen';
      if (!CFG.subTabs) CFG.subTabs = {};
      var curGroup = TREE[CFG.mainTab];
      var activeSub = CFG.subTabs[CFG.mainTab] || curGroup.subs[0][0];
      if (!curGroup.subs.some(function (s) { return s[0] === activeSub; })) activeSub = curGroup.subs[0][0];
      Object.keys(TREE).forEach(function (k) {
        var b = btn(TREE[k].lbl, function () { CFG.mainTab = k; saveCfg(); redraw(); }, CFG.mainTab === k);
        b.style.padding = '5px 2px'; b.style.fontSize = '11px'; tabBar.append(b);
      });
      subBar.style.display = 'flex';
      curGroup.subs.forEach(function (s) {
        var sb = btn(s[1], function () { CFG.subTabs[CFG.mainTab] = s[0]; saveCfg(); redraw(); }, activeSub === s[0]);
        sb.style.padding = '4px 9px'; sb.style.fontSize = '11px'; sb.style.flexShrink = '0'; subBar.append(sb);
      });
            var d = (run && run.modData && run.modData[MOD_ID]) || getData();
               if (activeSub === 'kv') {
        var kv = getKv(), tr = KV_TIER[kv.tier] || KV_TIER.thanh;
        var soLan = Number(d.kvRolls) || 0, pity = Number(d.kvPity) || 0;
        var phi = soLan < 2 ? 0 : (500 * Math.pow(2, soLan - 2));
        var card = el('div', 'padding:8px;border:1.5px solid ' + tr.vien + ';border-left:4px solid ' + tr.mau + ';border-radius:6px;background:' + tr.nen + ';display:grid;gap:5px;');
        card.append(
          el('div', 'font-weight:700;color:' + tr.mau + ';', '✦ [' + tr.ten + '] ' + kv.ten),
          el('div', 'font-size:11.5px;color:#2b241d;', kv.moTa),
          el('div', 'font-size:10.5px;color:#6b6558;', 'Tỷ lệ: Tiên 5% · Thần 15% · Thánh 35% · Địa 45% | Bảo hiểm: ' + pity + '/20')
        );
        var rollLbl = phi === 0 ? ('🎲 Nghịch Thiên Cải Mệnh (Miễn phí: ' + Math.max(0, 2 - soLan) + '/2)') : ('🎲 Nghịch Thiên Cải Mệnh (' + num(phi) + ' LT)');
        card.append(btn(rollLbl, function () { TT.game.modAction(MOD_ID, 'quay_khi_van', {}); setTimeout(redraw, 100); }, true));

        if (CFG.modderUnlocked) {
          card.append(btn('🧪 Quay Test Tỷ Lệ (Miễn Phí Modder)', function () { TT.game.modAction(MOD_ID, 'quay_khi_van', { test: true }); setTimeout(redraw, 80); }, false));
        }
        var grid = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:2px;');
        KHI_VAN.forEach(function (x) {
          var xt = KV_TIER[x.tier] || KV_TIER.thanh, isSel = x.id === kv.id;
                    var xb = btn((isSel ? '★ ' : '') + '[' + xt.ten.replace(' Phẩm', '') + '] ' + x.ten, function () {
            if (!CFG.modderUnlocked) { toast('🔒 [' + xt.ten + '] ' + x.ten + ': ' + x.moTa); return; }
            var seed = ((run && run.seed) || 'default') + ((run && run.kiep > 1) ? ('_k' + run.kiep) : '');
            if (!CFG.kvBySeed) CFG.kvBySeed = {};
            CFG.kvBySeed[seed] = x.id; saveCfg();
            TT.game.modAction(MOD_ID, 'doi_khi_van', { kvId: x.id });
            toast('🧪 [Test] ' + x.ten); setTimeout(redraw, 80);
          }, isSel);
          xb.style.borderColor = xt.vien; xb.style.fontSize = '10.5px';
          if (!isSel) { xb.style.background = xt.nen; xb.style.color = xt.mau; }
          else { xb.style.background = xt.mau; xb.style.borderColor = xt.mau; }
          grid.append(xb);
        });
        card.append(grid);
        var modBox = el('div', 'display:flex;gap:4px;align-items:center;padding-top:4px;border-top:1px dashed #cbbd9f;');
        if (!CFG.modderUnlocked) {
          var inpCode = el('input', 'flex:1;min-width:0;padding:4px 6px;border:1px solid #8a5a2b;border-radius:4px;background:#fffaf0;font-size:11px;');
          inpCode.type = 'password'; inpCode.placeholder = '🔑 Mã bảo mật Modder (mở khóa chọn test)...';
          modBox.append(inpCode, btn('Mở', function () {
            if (String(inpCode.value || '').trim() === MODDER_SECRET) {
              CFG.modderUnlocked = true; saveCfg(); toast('🔓 Đã mở khóa chế độ Test Modder!'); redraw();
            } else { toast('❌ Sai mã bảo mật Modder!'); }
          }, false));
        } else {
          modBox.append(
            el('span', 'flex:1;font-size:11px;font-weight:700;color:#15803d;', '🔓 Chế độ Test Modder: ĐANG BẬT'),
            btn('🔒 Khóa Lại', function () { CFG.modderUnlocked = false; saveCfg(); toast('🔒 Đã khóa chế độ Test.'); redraw(); }, false)
          );
        }
        card.append(modBox);
        body.append(card, btn('✨ Phá Giải Đạo Chướng (+5 Đạo Tâm)', function () {
          TT.game.modAction(MOD_ID, 'pha_dao_chuong', {}); toast('Đạo tâm thông suốt!'); redraw();
        }, true));
        
      } else if (activeSub === 'tt') {

        if (!selPhamCache) selPhamCache = (nv.linhCan && nv.linhCan.pham) || 'thien';
        if (!selHeCache) selHeCache = new Set((nv.linhCan && nv.linhCan.he) || ['kim']);
        if (!selTcCache) selTcCache = nv.theChat || 'the_chat.pham_the';
        var boxTt = el('div', 'padding:8px;border:1px solid #cbbd9f;border-radius:6px;background:#efe6d2;display:grid;gap:6px;');
        var selP = el('select', 'width:100%;padding:6px 8px;border:1px solid #cbbd9f;border-radius:5px;background:#fff8ec;color:#2b241d;font-weight:700;font-size:11.5px;');
        [['thien', 'Phẩm chất: Thiên Linh Căn'], ['bien_di', 'Phẩm chất: Biến Dị Linh Căn'], ['song', 'Phẩm chất: Song Linh Căn'], ['tap', 'Phẩm chất: Tạp Linh Căn'], ['ngu_hanh', 'Phẩm chất: Ngũ Hành Linh Căn'], ['vo', 'Phẩm chất: Vô Linh Căn']].forEach(function (p) { var o = el('option', '', p[1]); o.value = p[0]; selP.append(o); });
        selP.value = selPhamCache; selP.onchange = function () { selPhamCache = selP.value; redraw(); };
        var selTc = el('select', 'width:100%;padding:6px 8px;border:1px solid #cbbd9f;border-radius:5px;background:#fff8ec;color:#2b241d;font-weight:700;font-size:11.5px;');
        var allTc = (TT.content && TT.content.theChat) ? Array.from(TT.content.theChat.values()) : [];
        allTc.forEach(function (tc) { var o = el('option', '', 'Thể chất: ' + (tc.ten || tc.id)); o.value = tc.id; selTc.append(o); });
        selTc.value = selTcCache; selTc.onchange = function () { selTcCache = selTc.value; redraw(); };
        var gridHe = el('div', 'display:grid;grid-template-columns:repeat(5,1fr);gap:4px;');
        [['kim', 'Kim'], ['moc', 'Mộc'], ['thuy', 'Thủy'], ['hoa', 'Hỏa'], ['tho', 'Thổ'], ['bang', 'Băng'], ['loi', 'Lôi'], ['phong', 'Phong'], ['am', 'Ám'], ['vo_sac', 'Vô sắc']].forEach(function (h) {
          var on = selHeCache.has(h[0]), b = btn((on ? '✓ ' : '') + h[1], function () { if (on) selHeCache.delete(h[0]); else selHeCache.add(h[0]); redraw(); }, on);
          b.style.padding = '5px 2px'; b.style.fontSize = '10.5px'; gridHe.append(b);
        });
        var curTcObj = allTc.find(function (x) { return x.id === selTcCache; });
        var descBox = el('div', 'padding:6px 8px;border:1px solid #cbbd9f;border-left:4px solid #3d8a4a;border-radius:5px;background:#f7efe0;font-size:11px;', '☯ ' + ((curTcObj && (curTcObj.mo_ta || curTcObj.moTa)) || 'Chọn phẩm chất, hệ linh căn và thể chất bên trên rồi bấm xác nhận bên dưới.'));
        var rConfirm = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
        rConfirm.append(btn('✨ Đổi Linh Căn', function () { TT.game.modAction(MOD_ID, 'doi_linh_can', { pham: selPhamCache, he: Array.from(selHeCache) }); toast('Đã tái tạo Linh Căn!'); redraw(); }, true), btn('🧬 Đổi Thể Chất', function () { TT.game.modAction(MOD_ID, 'doi_the_chat', { theChatId: selTcCache }); toast('Đã đổi Thể Chất!'); redraw(); }, true));
        boxTt.append(selP, selTc, gridHe, descBox, rConfirm); body.append(boxTt);
      	
                  } else if (activeSub === 'gacha') {
        var curY = Math.floor(run.nam || 0), startY = Math.floor(run.namBatDau || curY);
        var veFree = typeof d.lastGachaYear === 'number'
          ? Math.max(0, (Number(d.tickets) || 0) + Math.max(0, curY - d.lastGachaYear))
          : Math.max(0, (Number(d.tickets) || 0) + Math.max(0, curY - (startY - 1)));
        body.append(el('div', 'padding:7px;background:#efe6d2;border-radius:6px;font-weight:700;', '💰 Linh thạch: ' + num(nv.linhThach) + ' LT · 🎟️ Vé Nhân miễn phí: ' + veFree));
        Object.keys(GACHA_TIERS).forEach(function (k) {
          var t = GACHA_TIERS[k], row = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
          var lbl = (k === 'nhan' && veFree > 0) ? '🎟️ Quay 1x Cấp Nhân (Miễn Phí)' : ('🎲 Quay 1x ' + t.ten + ' (' + num(t.gia) + ' LT)');
          var ve10 = k === 'nhan' ? Math.min(10, veFree) : 0;
          var gia10 = (10 - ve10) * t.gia;
          var lbl10 = ve10 >= 10 ? '🎟️ x10 Free' : (ve10 > 0 ? ('🔥 x10 (' + ve10 + ' vé+' + num(gia10) + ')') : ('🔥 x10 (' + num(gia10) + ' LT)'));
          row.append(
            btn(lbl, function () { TT.game.modAction(MOD_ID, 'quay_gacha', { tier: k, times: 1 }); redraw(); }, k === 'nhan' && veFree > 0),
            btn(lbl10, function () { TT.game.modAction(MOD_ID, 'quay_gacha', { tier: k, times: 10 }); redraw(); }, true)
          );
          body.append(row);
        });
        d.logs.slice(0, 10).forEach(function (it) { body.append(el('div', 'font-size:11.5px;padding:4px;background:#efe6d2;', 'Năm ' + it.year + ': ' + it.reward)); });

     } else if (activeSub === 'nm') {
        var rFilter = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;');
        [['tat_ca', 'Tất cả'], ['dao_lu', 'Đạo lữ'], ['con_chau', 'Con cháu'], ['do_de', 'Đồ đệ']].forEach(function (f) {
          var b = btn(f[1], function () { CFG.nmFilter = f[0]; saveCfg(); redraw(); }, CFG.nmFilter === f[0]);
          b.style.padding = '5px 2px'; b.style.fontSize = '11px'; rFilter.append(b);
        });
        body.append(rFilter);

        var mode = CFG.nmFilter === 'tat_ca' ? 'nhan_mach' : CFG.nmFilter;
        var dsNm = layDanhSachNPC(run, mode);
        if (!dsNm.length) body.append(el('div', 'padding:10px;text-align:center;color:#6b6558;', 'Chưa có nhân mạch nào trong mục này.'));
                dsNm.forEach(function (it) {
          var n = it.npc, card = el('div', 'display:flex;align-items:center;gap:8px;padding:7px 8px;background:#efe6d2;border-radius:6px;border-left:4px solid #7a1f1a;');
          var av = el('div', 'position:relative;width:40px;height:40px;border-radius:50%;background:#d8cbb0;border:1.5px solid #8a5a2b;display:flex;align-items:center;justify-content:center;font-weight:700;color:#7a1f1a;flex-shrink:0;');
          var img = el('img', 'width:100%;height:100%;border-radius:50%;object-fit:cover;');
          var gStr = n.gioiTinh === 'nu' ? 'nu' : 'nam', aStr = (typeof n.namSinh === 'number' && run.nam - n.namSinh < 16) ? 'tre_con' : 'tre';
          img.src = '/img/nguoi/' + (aStr === 'tre_con' ? 'tre_con.' + gStr : 'tu_si.' + gStr + '.tre') + '.1.webp';
          img['__reactFiber$td'] = { memoizedProps: { npcId: it.key, n: n }, return: null };
          img.onerror = function () { av.textContent = (n.ten || '?')[0]; };
          av.append(img);
          var col = el('div', 'flex:1;min-width:0;display:grid;gap:2px;font-size:11px;');
                    var vai = it.laDaoLu ? 'Đạo lữ' : (it.laConChau ? 'Con cháu' : (it.laDoDe ? 'Đồ đệ' : 'Bằng hữu'));
          var tuoi = (typeof n.namSinh === 'number') ? Math.max(0, Math.floor((run.nam || 1000) - n.namSinh)) : Math.floor(n.tuoi || 0);
          var gtTxt = n.gioiTinh === 'nu' ? 'Nữ' : 'Nam';
                    var lc = (n.spiritRoot && n.spiritRoot.pham) ? n.spiritRoot : (n.linhCan || {});
          var heTxt = (lc.he && lc.he.length) ? ' (' + lc.he.map(function (h) { return TEN_HE_LC[h] || h; }).join('/') + ')' : '';
          var lcStr = lc.pham ? ((TEN_PHAM_LC[lc.pham] || lc.pham) + ' linh căn' + heTxt) : 'Chưa rõ linh căn';
          var tcId = n.constitution || n.theChat || '';
          var tcObj = tcId && TT.content && TT.content.theChat ? TT.content.theChat.get(tcId) : null;
          var tcStr = (tcObj && tcObj.ten) || 'Phàm thể';
          var PC_MAP = { phe: 'tư chất phế', pham: 'tư chất bình thường', thuong: 'tư chất thường', kha: 'tư chất khá', tot: 'tư chất tốt', thien_tai: 'tư chất thiên tài', thien_kieu: 'tư chất thiên kiêu' };
          var pcRaw = typeof n.phamChat === 'string' ? n.phamChat : (n.phamChat && (n.phamChat.ten || n.phamChat.id)) || '';
          var pcStr = PC_MAP[pcRaw] || (pcRaw ? ('tư chất ' + pcRaw) : 'tư chất bình thường');
          var slotId = n.oHienTai || (n.seen && n.seen.slot) || n.home || n.noiGap || n.que || n.diaDiem || n.viTri || n.noiChon || n.placeId || n.noiO || n.slot || n.vung;
          var locTxt = slotId ? tenDiaDanh(run, slotId) : '';
          col.append(
            el('div', 'font-weight:700;font-size:12px;color:#2b241d;', (n.ten || 'Vô danh') + ' (' + vai + ') · ♥ ' + Math.round(Number(n.haoCam) || 0)),
            el('div', 'color:#4a3f32;', tuoi + ' tuổi · ' + gtTxt + ' · ' + tenCanhGioi(n.canhGioi, n.tieuCanhGioi)),
            el('div', 'color:#4a3f32;', lcStr + ' · ' + tcStr + ' – ' + pcStr),
            el('div', 'color:#2f6f3e;', '📍 ' + (locTxt || 'Đang du lịch quanh ' + tenDiaDanh(run, run.viTri || run.noiChon)))
          );
          card.append(av, col, btn('⚡ Tới', function () { TT.game.modAction(MOD_ID, 'dich_chuyen_npc', { npcKey: it.key }); redraw(); }, false));
          body.append(card);
        });

                                                } else if (activeSub === 'haucung') {
          var laMainNu = nv.gioiTinh === 'nu', tuDo = Boolean(CFG.tienDuyenTuDo);
          var tenChinh = tuDo ? 'Đạo Lữ Chính Thất' : (laMainNu ? 'Phu Quân Chính Thất' : 'Đạo Lữ Chính Thất');
          var boDauHc = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
          body.append(btn('☯ Tiên Duyên Tự Do (Đa Giới Tính): ' + (tuDo ? 'BẬT' : 'TẮT'), function () { CFG.tienDuyenTuDo = !CFG.tienDuyenTuDo; saveCfg(); toast(CFG.tienDuyenTuDo ? '☯ Đã mở Tiên Duyên Tự Do (Nam-Nam, Nữ-Nữ, Lưỡng Tính)' : '☯ Đã khóa về Tiên Duyên Truyền Thống'); redraw(); }, tuDo));
          body.append(btn('♥ +100 Hảo Cảm Toàn Bộ Nhân Mạch', function () { TT.game.modAction(MOD_ID, 'buff_hao_cam', {}); redraw(); }));
          var dsUngVien = layDanhSachNPC(run, 'lap_hau_cung');
          var inpTim = el('input', 'width:100%;padding:7px;margin:4px 0;border:1px solid #8c6239;border-radius:6px;background:#fffdf9;color:#2f1d10;font-size:12px;box-sizing:border-box;');
          inpTim.placeholder = '🔍 Nhập tên không dấu để tìm ứng viên (' + dsUngVien.length + ')...';
          var boxGoiY = el('div', 'max-height:115px;overflow-y:auto;border:1px solid #8c6239;border-radius:6px;background:#fffdf9;margin-bottom:6px;display:none;');
          function veGoiY(q) {
            boxGoiY.innerHTML = ''; var kw = boDauHc(q).trim();
            var loc = dsUngVien.filter(function (u) { return !kw || boDauHc(u.npc.ten || '').indexOf(kw) !== -1; }).slice(0, 12);
            boxGoiY.style.display = loc.length ? 'block' : 'none';
            loc.forEach(function (u) {
              var iconGt = u.npc.gioiTinh === 'nu' ? '♀' : '♂';
              var it = el('div', 'padding:6px 8px;border-bottom:1px solid #e6d5bc;font-size:11px;cursor:pointer;color:#2f1d10;', iconGt + ' ' + u.npc.ten + ' · ' + tenCanhGioi(u.npc.canhGioi, u.npc.tieuCanhGioi) + ' (' + (u.npc.haoCam || 0) + '♥)');
              it.onclick = function () { selNu = u.key; inpTim.value = iconGt + ' ' + u.npc.ten + ' (' + (u.npc.haoCam || 0) + '♥)'; boxGoiY.style.display = 'none'; };
              boxGoiY.append(it);
            });
          }
          inpTim.onfocus = function () { veGoiY(inpTim.value); }; inpTim.oninput = function () { selNu = ''; veGoiY(inpTim.value); };
          var rB = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:6px;');
          rB.append(
            btn('👑 Lập ' + tenChinh, function () { if (!selNu) return toast('Hãy tìm và chạm chọn một người!'); TT.game.modAction(MOD_ID, 'lap_dao_lu', { npcKey: selNu, hanhDong: 'chinh_that' }); selNu = ''; redraw(); }, true),
            btn(tuDo ? '🌺 Nạp Làm Tri Kỷ / Thiếp' : (laMainNu ? '🌿 Nạp Làm Nam Sủng' : '🌸 Nạp Làm Thiếp Thất'), function () { if (!selNu) return toast('Hãy tìm và chạm chọn một người!'); TT.game.modAction(MOD_ID, 'lap_dao_lu', { npcKey: selNu, hanhDong: 'the_thiep' }); selNu = ''; redraw(); })
          );
          body.append(inpTim, boxGoiY, rB);
          var dsHc = layDanhSachNPC(run, 'dao_lu');
          dsHc.forEach(function (it) {
            var chinh = (it.npc._vaiVeHauCung === 'chinh_that' || run.mainConsort === it.key), isHP = (d.guardianPartner === it.key);
            var icon = chinh ? '👑' : (it.npc.gioiTinh === 'nu' ? '♀' : '♂');
            var r = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:4px;padding:6px;margin-bottom:4px;border:1px solid #d4bfa0;border-radius:6px;background:rgba(255,253,249,0.85);flex-wrap:wrap;');
            r.append(el('div', 'font-size:11px;font-weight:700;color:#2f1d10;flex:1;min-width:140px;', icon + ' ' + it.npc.ten + ' (' + tenCanhGioi(it.npc.canhGioi, it.npc.tieuCanhGioi) + ' · ' + (it.npc.haoCam || 0) + '♥)' + (isHP ? ' 🛡' : '')));
            var rAct = el('div', 'display:flex;gap:3px;');
            rAct.append(
              btn('💬 Tâm sự (+1 Tu vi)', function () { TT.game.modAction(MOD_ID, 'hau_cung_bo_sung', { act: 'tam_su', npcKey: it.key }); redraw(); }),
              btn(isHP ? '🛡 Đang hộ đạo' : '🛡 Hộ đạo', function () { TT.game.modAction(MOD_ID, 'hau_cung_bo_sung', { act: 'ho_phap', npcKey: isHP ? null : it.key }); redraw(); }, isHP)
            );
            r.append(rAct); body.append(r);
          });

                                                    } else if (activeSub === 'cautu') {
          var tk = (run.modData && run.modData[MOD_ID] && run.modData[MOD_ID].thaiKy) || null;
          var boDauCt = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
          if (tk) {
            var laLien = tk.loaiThai === 'lien_thai', laSongNu = tk.loaiThai === 'song_nu';
            var boxTk = el('div', 'padding:8px;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;margin-bottom:8px;');
            boxTk.append(
              el('div', 'font-weight:700;color:#b91c1c;', (laLien ? '🪷 Tịnh Đế Liên Hoa (' : (laSongNu ? '🌸 Song Nữ Hợp Nguyên (' : '🤰 Thập Nguyệt Hoài Thai (')) + (tk.thang || 1) + '/10 tháng)'),
              el('div', 'font-size:11px;color:#4a3f32;margin:3px 0 6px;', 'Huyết mạch cùng: ' + (tk.tenCha || 'Đạo lữ')),
              btn(laLien ? '🪷 Dưỡng Liên Thai (+1 Tháng)' : '🤰 Dưỡng Thai (+1 Tháng)', function () { TT.game.modAction(MOD_ID, 'duong_thai_thang', {}); redraw(); }, true)
            );
            body.append(boxTk);
          }
          var rRate = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:6px;');
          [100, 75, 50, 25].forEach(function (pct) {
            var cur = (Number(CFG.tyLeCauTu) || 100) === pct;
            rRate.append(btn('Tỷ lệ ' + pct + '%', function () { CFG.tyLeCauTu = pct; saveCfg(); redraw(); }, cur));
          });
          body.append(rRate);
          var tuDoCt = Boolean(CFG.tienDuyenTuDo);
          var dsDl = layDanhSachNPC(run, 'dao_lu').filter(function (it) { return tuDoCt || it.npc.gioiTinh !== nv.gioiTinh; });
          var inpCt = el('input', 'width:100%;padding:7px;margin-bottom:4px;border:1px solid #8c6239;border-radius:6px;background:#fffdf9;color:#2f1d10;font-size:12px;box-sizing:border-box;');
          inpCt.placeholder = '🔍 Nhập tên đạo lữ không dấu để Cầu Tự (' + dsDl.length + ')...';
          var sugCt = el('div', 'max-height:110px;overflow-y:auto;border:1px solid #8c6239;border-radius:6px;background:#fffdf9;margin-bottom:6px;display:none;');
          function veSugCt(q) {
            sugCt.innerHTML = ''; var kw = boDauCt(q).trim();
            var loc = dsDl.filter(function (u) { return !kw || boDauCt(u.npc.ten || '').indexOf(kw) !== -1; }).slice(0, 12);
            sugCt.style.display = loc.length ? 'block' : 'none';
            loc.forEach(function (u) {
              var ic = u.npc.gioiTinh === 'nu' ? '♀' : '♂';
              var it = el('div', 'padding:6px 8px;border-bottom:1px solid #e6d5bc;font-size:11px;cursor:pointer;color:#2f1d10;', ic + ' ' + u.npc.ten + ' · ' + tenCanhGioi(u.npc.canhGioi, u.npc.tieuCanhGioi) + ' (' + (u.npc.haoCam || 0) + '♥)');
              it.onclick = function () { selMe = u.key; inpCt.value = ic + ' ' + u.npc.ten + ' (' + (u.npc.haoCam || 0) + '♥)'; sugCt.style.display = 'none'; };
              sugCt.append(it);
            });
          }
          inpCt.onfocus = function () { veSugCt(inpCt.value); }; inpCt.oninput = function () { selMe = ''; veSugCt(inpCt.value); };
          var lblBtn = tuDoCt ? '☯ Song Tu Kết Duyên Cầu Tự (' + (CFG.tyLeCauTu || 100) + '%)' : (nv.gioiTinh === 'nu' ? '✨ Cầu Tự Hoài Thai' : '✨ Song Tu Cầu Tự');
          body.append(inpCt, sugCt, btn(lblBtn, function () { if (!selMe) return toast('Hãy tìm và chạm chọn một đạo lữ!'); TT.game.modAction(MOD_ID, 'cau_tu_nhanh', { daoLuKey: selMe }); redraw(); }, true));
                    var pend = (run.family && Array.isArray(run.family.pending)) ? run.family.pending : [];
          pend.forEach(function (p) { var me = run.npc[p.partner]; body.append(el('div', 'margin-top:6px;padding:6px;background:rgba(254,249,195,0.7);border-radius:6px;font-size:11px;color:#854d0e;', '🌸 Đang hoài thai / chờ tin vui cùng ' + (me ? me.ten : 'đạo lữ') + ' (Dự sinh năm ' + Math.ceil(p.due || 0) + ')')); });

                } else if (activeSub === 'cay_gt') {
          var npcs = run.npc || {}, gpMod = run.giaPhaMod || {}, toTien = gpMod.lichSuToTien || [];
          var wrap = el('div', 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 2px;');
          if (toTien.length) {
            wrap.append(btn('🔧 Vá Kinh Mạch & Phả Hệ Đời Hiện Tại', function () {
              var lt0 = toTien[0];
              if (!lt0.keThuaTen) lt0.keThuaTen = nv.ten || 'Gia Chủ';
              if (!lt0.chaTen) lt0.chaTen = lt0.ten || 'Lão Tổ';
              if (!lt0.meTen || lt0.meTen === 'Chưa rõ') {
                var meNpc = Object.values(npcs).find(function (x) { return x && (x._laChaMeGiaToc || x.danhPhan === 'truong_boi') && x.gioiTinh === 'nu'; });
                lt0.meTen = (meNpc && meNpc.ten) || 'Chưa rõ';
              }
              try {
                var km = TT.core['character/kinh_mach'], rngMod = TT.core['kernel/rng'], ct = TT.content;
                var tcDef = ct.theChat.get(nv.theChat) || ct.theChat.get('the_chat.pham_the');
                var lcDef = ct.linhCan.get('linh_can.' + (nv.linhCan && nv.linhCan.pham)) || ct.linhCan.get('linh_can.song');
                var kmMoi = km.taoKinhMach(tcDef, nv.linhCan, rngMod.Rng.fromSeed(String(run.seed || '') + ':va:' + Math.floor(run.nam || 1000)), lcDef);
                kmMoi.trangThai = km.docKhuon(tcDef).vung.map(function (v, i) { return v < 0 ? 'an' : (v <= nv.canhGioi ? 'thong' : kmMoi.trangThai[i]); });
                var pcChuan = ['phe', 'pham', 'thuong', 'kha', 'tot', 'thien_tai', 'thien_kieu'];
var pcVal = (Array.isArray(nv.phamChat) ? nv.phamChat[0] : nv.phamChat);
nv.phamChat = Array(12).fill(pcChuan.indexOf(pcVal) !== -1 ? pcVal : 'kha');
kmMoi.cho = { mo: 0, doiMau: 0 }; kmMoi.mastery = {}; kmMoi.wornYears = {}; nv.kinhMach = kmMoi;

                if (TT.game && TT.game.store) TT.game.store.setState(function (s) { return Object.assign({}, s); });
              } catch (_) {}
                                     try {
  var kvCur = getKv();
  if (kvCur.id === 'truong_sinh') { nv.thoNguyenThem = 100; if (nv.chiSo && nv.chiSo.can_cot > 22) nv.chiSo.can_cot = 22; d.kvClaimed = { truong_sinh: true }; d.kvAppliedStats = { can_cot: 5 }; }
  else { delete d.kvClaimed; delete d.kvAppliedStats; TT.game.modAction(MOD_ID, 'doi_khi_van', { kvId: kvCur.id }); }
} catch (_) {}
              toast('✔ Đã vá Kinh Mạch (hết NaN) & đồng bộ phả hệ ' + (nv.ten || '') + '!'); redraw();
            }, true));
          }
          var mkCardGt = function (title, sub, active) {
            var c = el('div', 'min-w:165px;max-width:250px;padding:7px 12px;background:' + (active ? 'linear-gradient(180deg,#fdf6e7,#e8d5b0)' : '#fffaf0') + ';border:' + (active ? '2px solid #7a1f1a' : '1.5px solid #8a5a2b') + ';border-radius:8px;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.12);');
            c.append(el('div', 'font-weight:700;font-size:12.5px;color:#7a1f1a;', title), el('div', 'font-size:10.5px;color:#5c4b37;margin-top:2px;', sub));
            return c;
          };
          var doiNay = Number(gpMod.doiHienTai) || (toTien.length + 1);
          toTien.forEach(function (lt, idx) {
            if (idx > 0) wrap.append(el('div', 'width:2px;height:10px;background:#8a5a2b;', ''));
            var dSo = lt.doi || (idx + 1), lbl = dSo === 1 ? ('👑 ' + lt.ten + ' (Lão Tổ · Đời 1)') : ('👑 ' + lt.ten + ' (Gia Chủ · Đời ' + dSo + ')');
            var sub = dSo === 1 ? ('Cảnh giới: ' + (lt.canhGioi || 'Phàm nhân')) : ('Cha: ' + (lt.chaTen || 'Chưa rõ') + ' · Mẹ: ' + (lt.meTen || 'Chưa rõ'));
            wrap.append(mkCardGt(lbl, sub, false));
          });
          if (toTien.length) wrap.append(el('div', 'width:2px;height:10px;background:#8a5a2b;', ''), el('div', 'padding:2px 10px;background:#7a1f1a;color:#fef3c7;border-radius:99px;font-size:10.5px;font-weight:700;', 'Đời ' + doiNay + ' · Gia Chủ Đương Nhiệm'));
          var lastLt = toTien[toTien.length - 1];
          var curSub = lastLt ? ('Cha: ' + (lastLt.chaTen || lastLt.ten) + ' · Mẹ: ' + (lastLt.meTen || 'Chưa rõ')) : ('Tu vi: ' + tenCanhGioi(nv.canhGioi, nv.tieuCanhGioi));
          var rowCur = el('div', 'width:100%;display:flex;gap:6px;overflow-x:auto;padding:4px 2px;justify-content:center;');
          rowCur.append(mkCardGt('👑 ' + (nv.ten || 'Đạo Hữu') + ' (Gia Chủ · Đời ' + doiNay + ')', curSub, true));
          Object.keys(npcs).filter(function (id) { return npcs[id] && npcs[id]._vaiVeGiaToc === 'huynh_de'; }).forEach(function (id) {
            var hd = npcs[id], ic = hd.gioiTinh === 'nu' ? '♀' : '♂';
            rowCur.append(mkCardGt(ic + ' ' + hd.ten + ' (Đời ' + doiNay + ')', 'Cha: ' + (lastLt ? (lastLt.chaTen || lastLt.ten) : 'Lão Tổ') + ' · Mẹ: ' + (lastLt ? (lastLt.meTen || 'Chưa rõ') : 'Chưa rõ'), false));
          });
          wrap.append(rowCur);
          var tenNguoi = function (id) { return !id ? 'Chưa rõ' : (id === 'player' ? (nv.ten || 'Gia Chủ') : ((npcs[id] && npcs[id].ten) || id)); };
          var layChaMe = function (n) {
            var ps = Array.isArray(n.parents) ? n.parents : [n.cha, n.me].filter(Boolean), cha = '', me = '';
            ps.forEach(function (pid) { var gt = pid === 'player' ? nv.gioiTinh : (npcs[pid] && npcs[pid].gioiTinh); if (gt === 'nu' && !me) me = tenNguoi(pid); else if (!cha) cha = tenNguoi(pid); else if (!me) me = tenNguoi(pid); });
            return 'Cha: ' + (cha || 'Chưa rõ') + ' · Mẹ: ' + (me || 'Chưa rõ');
          };
          var gens = {}, allKids = Object.keys(npcs).filter(function (id) { var n = npcs[id]; return n && !n._vaiVeGiaToc && (n.danhPhan === 'con' || n.danhPhan === 'chau' || n.danhPhan === 'hau_due' || (Array.isArray(n.parents) && n.parents.length)); });
          var tinhDoi = function (id, d) { var n = npcs[id]; if (!n || d > 10) return 1; if (Number(n.generation) > 0) return Number(n.generation); var ps = Array.isArray(n.parents) ? n.parents : [n.cha, n.me].filter(Boolean); var pNpc = ps.find(function (p) { return p !== 'player' && allKids.indexOf(p) !== -1; }); return pNpc ? (tinhDoi(pNpc, d + 1) + 1) : (n.danhPhan === 'chau' ? 2 : 1); };
          allKids.forEach(function (id) { var g = tinhDoi(id, 0); (gens[g] = gens[g] || []).push({ id: id, n: npcs[id] }); });
          var gKeys = Object.keys(gens).map(Number).sort(function (a, b) { return a - b; });
          if (!gKeys.length) wrap.append(el('div', 'margin-top:6px;font-size:11.5px;color:#6b6558;', 'Đời ' + doiNay + ' chưa có hậu duệ nối dõi.'));
          gKeys.forEach(function (g) {
            var dThuc = doiNay + g, tenDoi = g === 1 ? ('Đời ' + dThuc + ' · Con') : (g === 2 ? ('Đời ' + dThuc + ' · Cháu') : ('Đời ' + dThuc + ' · Hậu Duệ'));
            wrap.append(el('div', 'width:2px;height:10px;background:#8a5a2b;', ''), el('div', 'padding:2px 10px;background:#7a1f1a;color:#fef3c7;border-radius:99px;font-size:10.5px;font-weight:700;', tenDoi + ' (' + gens[g].length + ')'));
            var row = el('div', 'width:100%;display:flex;gap:6px;overflow-x:auto;padding:4px 2px;justify-content:' + (gens[g].length <= 2 ? 'center' : 'flex-start') + ';');
            gens[g].forEach(function (it) {
              var n = it.n, dead = (n.song === false || n.daChet || n.chet), ic = n.gioiTinh === 'nu' ? '♀' : '♂';
              var card = el('div', 'min-w:150px;max-width:200px;flex-shrink:0;padding:6px 8px;background:' + (dead ? '#e5dec9' : '#fffaf0') + ';border:1.5px solid ' + (dead ? '#9ca3af' : '#8a5a2b') + ';border-radius:7px;text-align:center;opacity:' + (dead ? '0.72' : '1') + ';');
              card.append(el('div', 'font-weight:700;font-size:12px;color:#2b241d;', ic + ' ' + (n.ten || 'Vô danh') + (dead ? ' (Cố)' : '')), el('div', 'font-size:10px;color:#6b5a45;margin-top:2px;', layChaMe(n)));
              row.append(card);
            });
            wrap.append(row);
          });
          body.append(wrap);

        } else if (activeSub === 'tui') {
        var openQtyModal = function (title, maxQty, okLbl, onOk) {
          var max = Math.max(1, Math.floor(Number(maxQty) || 1));
          var ov = el('div', 'position:fixed;inset:0;z-index:2147483646;background:rgba(20,15,10,.55);display:flex;align-items:center;justify-content:center;padding:12px;');
          var dlg = el('div', 'width:100%;max-width:340px;background:#f7f1e3;border:2px solid #8a3b2a;border-radius:6px;padding:14px;box-shadow:0 8px 24px rgba(0,0,0,.45);display:grid;gap:12px;box-sizing:border-box;');
          dlg.append(el('div', 'font-size:15px;font-weight:700;color:#2b241d;', title));
          var row = el('div', 'display:flex;align-items:center;gap:6px;');
          var bSub = el('button', 'width:32px;height:32px;border:1px solid #b59d78;background:#efe6d2;color:#2b241d;font-weight:700;border-radius:4px;cursor:pointer;', '-');
          var rng = el('input', 'flex:1;min-width:0;accent-color:#7a1f1a;cursor:pointer;'); rng.type = 'range'; rng.min = 1; rng.max = max; rng.value = 1;
          var inp = el('input', 'width:54px;height:32px;text-align:center;border:1px solid #b59d78;background:#fffbf0;color:#2b241d;font-weight:700;font-size:13px;border-radius:4px;box-sizing:border-box;'); inp.type = 'number'; inp.min = 1; inp.max = max; inp.value = 1;
          var bAdd = el('button', 'width:32px;height:32px;border:1px solid #b59d78;background:#efe6d2;color:#2b241d;font-weight:700;border-radius:4px;cursor:pointer;', '+');
          var bAll = el('button', 'height:32px;padding:0 8px;border:1px solid #b59d78;background:#efe6d2;color:#2b241d;font-weight:700;font-size:12px;border-radius:4px;white-space:nowrap;cursor:pointer;', 'Tất cả');
          var sync = function (v) { var n = Math.min(max, Math.max(1, Math.floor(Number(v) || 1))); rng.value = n; inp.value = n; };
          bSub.onclick = function () { sync(Number(inp.value) - 1); };
          bAdd.onclick = function () { sync(Number(inp.value) + 1); };
          bAll.onclick = function () { sync(max); };
          rng.oninput = function () { sync(rng.value); };
          inp.onchange = function () { sync(inp.value); };
          row.append(bSub, rng, inp, bAdd, bAll);
          var act = el('div', 'display:flex;justify-content:flex-end;gap:8px;');
          var bNo = el('button', 'padding:7px 16px;border:1px solid #b59d78;background:#efe6d2;color:#2b241d;font-weight:700;font-size:13px;border-radius:4px;cursor:pointer;', 'Thôi');
          var bOk = el('button', 'padding:7px 20px;border:1px solid #5c1410;background:#7a1f1a;color:#fff;font-weight:700;font-size:13px;border-radius:4px;cursor:pointer;', okLbl);
          bNo.onclick = function () { ov.remove(); };
          bOk.onclick = function () { var q = Math.min(max, Math.max(1, Math.floor(Number(inp.value) || 1))); ov.remove(); onOk(q); };
          ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
          act.append(bNo, bOk); dlg.append(row, act); ov.append(dlg); document.body.appendChild(ov);
        };
	
        if (!d.baoKho) d.baoKho = { lt: 0, items: {}, congHien: {}, targetId: '', targetTen: '', logs: [] };
        var bk = d.baoKho;
        var boxTb = el('div', 'padding:7px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;display:grid;gap:4px;');
        boxTb.append(el('div', 'font-weight:700;color:#7a1f1a;font-size:11.5px;', bk.targetTen ? ('?? Đang Tầm Bảo: ' + bk.targetTen) : '🎯 Nhiệm Vụ Tầm Bảo (Ưu tiên đấu giá xa)'));
                        var rTb = el('div', 'display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:4px;min-width:0;');
        var inpTb = el('input', 'width:100%;min-width:0;box-sizing:border-box;padding:4px 6px;border:1px solid #6b5a45;border-radius:4px;background:#fffaf0;font-size:11.5px;');
        inpTb.placeholder = 'Tên đan, kiếm, công pháp...'; inpTb.value = bk.targetTen || '';
        var sugBox = el('div', 'display:none;max-height:135px;overflow-y:auto;border:1px solid #8a5a2b;border-radius:4px;background:#fffaf0;');
        var boDau = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
        inpTb.oninput = function () {
          var kw = boDau(inpTb.value.trim()); sugBox.innerHTML = '';
          if (!kw) { sugBox.style.display = 'none'; return; }
          var all = (TT.content && TT.content.items) ? Array.from(TT.content.items.values()) : [];
          var hits = all.filter(function (it) {
            return it && !TAM_BAO_SET.has(it.id) && it.loai !== 'lenh_bai' && (boDau(it.ten).indexOf(kw) !== -1 || boDau(it.id).indexOf(kw) !== -1);
          }).slice(0, 8);
          if (!hits.length) { sugBox.style.display = 'none'; return; }
          sugBox.style.display = 'grid';
          hits.forEach(function (it) {
            var rowS = el('div', 'padding:5px 7px;border-bottom:1px solid #e6d8bd;cursor:pointer;font-size:11px;display:flex;justify-content:space-between;gap:4px;');
            rowS.append(el('span', 'font-weight:700;color:#2b241d;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;', it.ten), el('span', 'color:#7a1f1a;font-size:10px;flex-shrink:0;', '[' + (PHAM_NAMES[it.pham_cap || 1] || 'P1') + ']'));
            rowS.onclick = function () { inpTb.value = it.ten; sugBox.style.display = 'none'; TT.game.modAction(MOD_ID, 'dat_lenh_tam_bao', { keyword: it.ten }); redraw(); };
            sugBox.append(rowS);
          });
        };
        rTb.append(inpTb, btn('Đặt Lệnh', function () { TT.game.modAction(MOD_ID, 'dat_lenh_tam_bao', { keyword: inpTb.value }); redraw(); }, true), btn('Hủy', function () { TT.game.modAction(MOD_ID, 'dat_lenh_tam_bao', { keyword: '' }); redraw(); }, false, !bk.targetTen));
        boxTb.style.minWidth = '0'; boxTb.append(rTb, sugBox); body.append(boxTb);
        var rAct = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:5px;min-width:0;');
                var curBag = 50 + Math.min(450, Math.max(0, Number(nv.oTuiThem) || 0));
        rAct.append(btn('🔍 Thu Hoạch', function () { TT.game.modAction(MOD_ID, 'thu_hoach_bao_kho', {}); setTimeout(redraw, 60); }, true), btn('📦 Túi +' + (curBag >= 500 ? 'MAX' : '100') + ' (' + curBag + ')', function () { TT.game.modAction(MOD_ID, 'mo_rong_tui', {}); setTimeout(redraw, 60); }, false, curBag >= 500));
        var cardLt = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border:1px solid #cbbd9f;border-left:4px solid #c9a032;border-radius:6px;background:#efe6d2;min-width:0;');
        cardLt.append(el('span', 'font-weight:700;color:#7a1f1a;', '💰 Quỹ Kho: ' + num(bk.lt || 0) + ' LT'), btn('Rút Free', function () { TT.game.modAction(MOD_ID, 'rut_bao_kho', { loai: 'lt' }); setTimeout(redraw, 60); }, (bk.lt || 0) > 0));
        body.append(rAct, cardLt);
        var tuIds = Object.keys(nv.tuiDo || {}).filter(function (id) { return (nv.tuiDo[id] || 0) > 0; });
        if (tuIds.length) {
          var rGui = el('div', 'display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px;min-width:0;');
          var selG = el('select', 'width:100%;min-width:0;padding:4px;border:1px solid #cbbd9f;border-radius:5px;background:#fffbf0;font-size:11.5px;');
          tuIds.slice(0, 60).forEach(function (id) { var df = TT.content && TT.content.items && TT.content.items.get(id); var opt = el('option', '', ((df && df.ten) || id) + ' (x' + nv.tuiDo[id] + ')'); opt.value = id; selG.append(opt); });
                    rGui.append(selG, btn('🎁 Gửi Kho', function () {
            var id = selG.value, max = (nv.tuiDo && nv.tuiDo[id]) || 0;
            if (max <= 0) return;
            var df = TT.content && TT.content.items && TT.content.items.get(id);
            openQtyModal('Gửi vào Bảo Khố: ' + ((df && df.ten) || id), max, 'Gửi', function (q) {
              TT.game.modAction(MOD_ID, 'gui_vao_bao_kho', { itemId: id, qty: q }); setTimeout(redraw, 80);
            });
          }, true));

          body.append(rGui);
        }

            var itemKeys = Object.keys(bk.items || {}).filter(function (k) { return (bk.items[k] || 0) > 0; });
            if (typeof bk.maxSlots !== 'number' || bk.maxSlots < 100) bk.maxSlots = 100;
      var rCap = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:4px;padding:5px 8px;border:1px solid #cbbd9f;border-radius:6px;background:#efe6d2;font-size:11.5px;min-width:0;');
      rCap.append(el('span', 'color:#4a2511;font-weight:700;', '📦 Kho: ' + itemKeys.length + '/' + bk.maxSlots), btn('➕ +50 ô (2k LT)', function () {
        if ((nv.linhThach || 0) < 2000) { toast('Cần 2.000 LT để mở rộng Bảo Khố!'); return; }
        nv.linhThach -= 2000; bk.maxSlots += 50; toast('🏛 Đã mở rộng Bảo Khố lên ' + bk.maxSlots + ' ô!'); redraw();
      }, false));

      body.append(rCap);
      if (!itemKeys.length) {
        body.append(el('div', 'font-size:11.5px;color:#6e563f;text-align:center;padding:10px;border:1px dashed #cbbd9f;border-radius:6px;', 'Bảo khố đang trống.'));
      } else {
        if (!CFG.bkSelId || !bk.items[CFG.bkSelId]) CFG.bkSelId = itemKeys[0];
        var cols = window.innerWidth <= 768 ? 7 : 10;
        var gridWrap = el('div', 'display:grid;grid-template-columns:repeat(' + cols + ',minmax(0,1fr));gap:4px;max-height:210px;overflow-y:auto;overflow-x:hidden;padding:4px;border:1px solid #cbbd9f;border-radius:6px;background:#e8dcc0;min-width:0;box-sizing:border-box;');
        var P_CLR = { 1: '#8b8b8b', 2: '#2e7d32', 3: '#1565c0', 4: '#6a1b9a', 5: '#ef6c00', 6: '#c62828' };
                var getUrls = function (def, id) {
          var custom = TT.assets && typeof TT.assets.get === 'function' ? TT.assets.get('item', id) : '';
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
        };

        itemKeys.forEach(function (id) {
          var def = TT.content && TT.content.items && TT.content.items.get(id);
          var pham = (def && def.pham_cap) || 1, isSel = CFG.bkSelId === id;
          var slot = el('div', 'position:relative;aspect-ratio:1/1;min-width:0;border:2px solid ' + (isSel ? '#c9a032' : (P_CLR[pham] || '#8b8b8b')) + ';border-radius:5px;background:#fffbf0;display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;box-shadow:' + (isSel ? '0 0 0 1px #7a1f1a' : 'none') + ';');
          var urls = getUrls(def, id), uIdx = 0;
          var img = el('img', 'width:84%;height:84%;object-fit:contain;pointer-events:none;');
          img.src = urls[0];
          img.onerror = function () {
            uIdx++;
            if (uIdx < urls.length) { this.src = urls[uIdx]; return; }
            this.remove();
            slot.append(el('span', 'font-size:8.5px;text-align:center;line-height:1.1;padding:1px;color:#4a2511;', ((def && def.ten) || id).slice(0, 6)));
          };
          slot.append(img, el('span', 'position:absolute;right:1px;bottom:0;font-size:8.5px;font-weight:700;color:#fff;background:rgba(0,0,0,.72);padding:0 3px;border-radius:3px;line-height:1.2;', '×' + bk.items[id]));
          slot.onclick = function (e) { e.stopPropagation(); CFG.bkSelId = id; saveCfg(); redraw(); };
          gridWrap.append(slot);
        });
        body.append(gridWrap);
        var selDef = TT.content && TT.content.items && TT.content.items.get(CFG.bkSelId);
        var selBox = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:7px 8px;background:#efe6d2;border:1px solid #b59d78;border-radius:6px;min-width:0;');
        var selInfo = el('div', 'flex:1;min-width:0;');
        selInfo.append(
          el('div', 'font-size:12px;font-weight:700;color:#4a2511;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;', ((selDef && selDef.ten) || CFG.bkSelId) + ' (×' + (bk.items[CFG.bkSelId] || 0) + ')'),
          el('div', 'font-size:10.5px;color:#6e563f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;', (selDef && selDef.mo_ta) || 'Vật phẩm lưu trữ trong Bảo Khố gia tộc.')
        );
        var selBtns = el('div', 'display:flex;gap:4px;flex-shrink:0;');
                selBtns.append(btn('📦 Lấy Ra', function () {
          var id = CFG.bkSelId, max = (bk.items && bk.items[id]) || 0;
          if (max <= 0) return;
          var df = TT.content && TT.content.items && TT.content.items.get(id);
          openQtyModal('Lấy từ Bảo Khố: ' + ((df && df.ten) || id), max, 'Lấy', function (q) {
            TT.game.modAction(MOD_ID, 'rut_bao_kho', { loai: 'item', itemId: id, qty: q }); setTimeout(redraw, 80);
          });
        }, true));

        selBox.append(selInfo, selBtns); body.append(selBox);
      }
      (bk.logs || []).slice(0, 6).forEach(function (l) { body.append(el('div', 'font-size:10.5px;color:#4a3f32;padding:3px 5px;background:#efe6d2;border-radius:4px;min-width:0;word-break:break-word;', l)); });

       } else if (['tb', 'lm', 'tl', 'gp', 'sk', 'bxh', 'lt', 'ht'].indexOf(activeSub) !== -1) {
        if (typeof window.__TD_RENDER_EXT_TAB === 'function') window.__TD_RENDER_EXT_TAB(body, activeSub, redraw);
      } else {
        var listXd = (typeof window.__TD_SCAN_CONFLICTS === 'function' ? window.__TD_SCAN_CONFLICTS(TT) : window.__TD_CONFLICT_LIST) || [];
        body.append(
          el('div', 'font-weight:700;color:#7a1f1a;', '☯ Thiên Đạo : Vạn Pháp Quy Tông v' + MOD_VER),
          el('div', '', '• Đã hợp nhất 6 Tab Lớn tối ưu toàn màn hình di động & PC.\n• Miễn tử Thiên Mệnh Chi Tử: Hoạt động 1 lần mỗi kiếp.'),
                    btn('🔄 Kiểm Tra Cập Nhật GitHub Ngay', function () { checkGitHubUpdate(true); }, true),
          btn('⚡ Giải Trừ Kẹt Trận / Sự Kiện', function () { TT.game.modAction(MOD_ID, 'giai_ket_tran', {}); redraw(); }, false),
          el('div', 'padding:8px;border-radius:6px;border:1.5px solid ' + (listXd.length ? '#dc2626' : '#16a34a') + ';background:' + (listXd.length ? '#fef2f2' : '#f0fdf4') + ';color:' + (listXd.length ? '#991b1b' : '#166534') + ';font-size:11.5px;white-space:pre-line;',
            listXd.length ? ('🚨 PHÁT HIỆN MOD XUNG ĐỘT GÂY CRASH:\n' + listXd.join('\n') + '\n👉 Vào Cài đặt → Mod, tắt các mod trên rồi tải lại game!') : '✔ Trạng thái an toàn: Không phát hiện mod xung đột.')
        );
      }
    }
    var warnBar = el('div', 'display:none;padding:7px 10px;background:#991b1b;color:#fef2f2;border-bottom:2px solid #facc15;font-size:11px;line-height:1.35;flex-shrink:0;');
    var xdNow = (typeof window.__TD_SCAN_CONFLICTS === 'function' ? window.__TD_SCAN_CONFLICTS(TT) : window.__TD_CONFLICT_LIST) || [];
    if (xdNow.length) {
      warnBar.style.display = 'block';
      warnBar.textContent = '🚨 CẢNH BÁO CRASH: Đang bật trùng ' + xdNow.length + ' mod cũ/xung đột (' + xdNow.map(function (s) { return s.replace(/^•\s*|\s*\(.*$/g, ''); }).join(', ') + '). Hãy tắt trong Quản lý Mod và tải lại trang!';
    }
    WIN.append(head, warnBar, tabBar, subBar, body); document.body.appendChild(WIN); redraw();
  }
  
    // --- NÚT TRÒN NỔI KÉO THẢ ANDROID (FAB) ---
      function mountFab() {
    if (FAB || !document.body) return;
    var b = el('button', 'position:fixed;z-index:2147482180;width:46px;height:46px;border-radius:50%;border:2px solid #f3ead6;background:#7a1f1a;color:#f3ead6;font-size:20px;display:grid;place-items:center;box-shadow:0 3px 10px rgba(0,0,0,.45);touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent;', '☯');
    function clamp(x, y) { return { x: Math.min(Math.max(4, x), window.innerWidth - 50), y: Math.min(Math.max(4, y), window.innerHeight - 50) }; }
    var pos = clamp(CFG.fabPos ? CFG.fabPos.x : window.innerWidth - 58, CFG.fabPos ? CFG.fabPos.y : Math.round(window.innerHeight * 0.18)), drag = null;
    function apply() { b.style.left = pos.x + 'px'; b.style.top = pos.y + 'px'; }
    apply();
    b.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false }; safe(function () { b.setPointerCapture(e.pointerId); }); });
    b.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 6) drag.moved = true; if (drag.moved) { pos = clamp(drag.px + dx, drag.py + dy); apply(); } });
    b.addEventListener('pointerup', function (e) { if (!drag) return; e.preventDefault(); e.stopPropagation(); var m = drag.moved; drag = null; if (m) { CFG.fabPos = pos; saveCfg(); } else toggleMainWindow(); });
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); });
    window.addEventListener('resize', function () { pos = clamp(pos.x, pos.y); apply(); });
    document.body.appendChild(b); FAB = b;
  }

  // --- ĐĂNG KÝ MOD VỚI LÕI GAME ---
  (window.tuTienMods = window.tuTienMods || []).push({
    id: MOD_ID,
    name: 'Thiên Đạo : Vạn Pháp Quy Tông',
    version: MOD_VER,
    author: 'Thiên Đạo',
    apiVersion: 1,
    boot: function (tt, mod) {
      TT = tt; MOD = mod;
      registerAllActions(tt, mod);
                var isKiemSkill = function (sk, itemObj) {
      if (!sk && !itemObj) return false;
      var tags = [].concat((sk && sk.tag) || [], (itemObj && itemObj.tag) || []);
      if (tags.indexOf('kiem') !== -1) return true;
      var idStr = String((sk && sk.id) || (itemObj && itemObj.id) || '');
      if (idStr.indexOf('kiem') !== -1) return true;
      if (sk && sk.ten && /kiếm/i.test(String(sk.ten))) return true;
      var def = idStr && tt.content && tt.content.items && tt.content.items.get(idStr.split('#')[0]);
      return Boolean(def && Array.isArray(def.tag) && def.tag.indexOf('kiem') !== -1);
    };

      safe(function () {
        tt.assets.set('item', KIEM_ID, '/mods/' + MOD_ID + '/img/vat/thien_dao_tong_hop_kiem.png');
        tt.assets.set('item', GIAP_ID, '/mods/' + MOD_ID + '/img/vat/thien_dao_tong_hop_giap.png');
        tt.assets.set('item', CP_ID, '/mods/' + MOD_ID + '/img/vat/thien_dao_tong_hop_cong_phap.png');
      });

      var mauGoc = mod.original('the_chat.pham_the') || mod.original('the_chat.linh_the');
      if (mauGoc) {
        var khuonVoCau = '. . 5 4 f 4 5 . .\n. 4 3 2 1 2 3 4 .\n5 3 2 1 0 1 2 3 5\n4 2 1 0 0 0 1 2 4\ne 1 0 0 D 0 0 1 c\n4 2 1 0 0 0 1 2 4\n5 3 2 1 b 1 2 3 5\n. 4 3 2 1 2 3 4 .\n. . 5 4 d 4 5 . .';
        var khuonHonDon = '. . 5 5 4 f 4 5 5 . .\n. 4 3 3 2 1 2 3 3 4 .\n5 3 2 2 1 0 1 2 2 3 5\n5 3 2 1 0 0 0 1 2 3 5\n4 2 1 0 0 0 0 0 1 2 4\ne 1 0 0 0 D 0 0 0 1 c\n4 2 1 0 0 0 0 0 1 2 4\n5 3 2 1 0 0 0 1 2 3 5\n5 3 2 2 1 b 1 2 2 3 5\n. 4 3 3 2 1 2 3 3 4 .\n. . 5 5 4 d 4 5 5 . .';
        mod.addContent({
          'the_chat/van_phap.yaml': [
            Object.assign({}, mauGoc, { id: TC_VO_CAU, ten: 'Vô Cấu Linh Thể', ti_le: 4, gia_chon: 80, khuon: khuonVoCau, dac_tinh: { toc_do: 12.5, khang_tam_ma: 0.2, khang_hieu_ung: 0.15, duoc_khang: 0.2 }, mo_ta: 'Cơ thể thanh tịnh vô cấu, linh lực +20%, đột phá +10%, kháng tâm ma +20%.' }),
                        Object.assign({}, mauGoc, {
              id: TC_HON_DON,
              ten: 'Hỗn Độn Thần Thể',
              ti_le: 3,
              gia_chon: 200,
              khuon: khuonHonDon,
              dac_tinh: {
                toc_do: 0.4,
                khi_huyet: 2.0,
                ho_the: 0.1,
                khang_tam_ma: 0.3,
                uy_luc_he: { kim: 0.15, moc: 0.15, thuy: 0.15, hoa: 0.15, tho: 0.15, bang: 0.15, loi: 0.15, phong: 0.15, am: 0.15 }
              },
              mo_ta: 'Bản nguyên Hỗn Độn, kinh mạch 11×11, khí huyết +200%, linh lực +50 (+35%), đột phá +15%, uy lực 9 hệ +15%.'
            })

          ]
        });
      }
        var mauVk = mod.original('item.kiem_sat') || mod.original('item.dao_sat') || { loai: 'vu_khi', he: 'kim' };
        var mauGiap = mod.original('item.giap_da') || mod.original('item.ao_vai') || { loai: 'phong_cu', he: 'tho' };
        var mauCp = mod.original('item.dan_khi_quyet') || mod.original('item.dan_khi_cong') || { loai: 'cong_phap', he: 'hoa' };

              mod.addContent({
        'vat_pham/thien_dao_tam_bao.yaml': [
          {
            id: KIEM_ID,
            ten: 'Huyết Ngục Ma Kiếm',
            loai: 'phap_khi',
            pham_cap: 1,
            canh_gioi: 0,
            he: ['vo_sac'],
            hinh: ['X'],
            gia: 25,
            tag: ['kiem'],
            bi_dong: { an_tuc: 8 },
            chieu: { ten: 'Huyết Ảnh Trảm', phi: 1, hoi: 0, uy: 1, dang: 'cong' },
            mo_ta: 'Chí bảo sát phạt trong Tam Bảo. Thắng trận tích lũy linh tính, độ Lôi Kiếp để tấn cấp tới Nghịch Thiên!'
          },
          {
            id: GIAP_ID,
            ten: 'Hoàng Kim Long Lân Giáp',
            loai: 'phap_khi',
            pham_cap: 1,
            canh_gioi: 0,
            he: ['vo_sac'],
            hinh: ['X'],
            gia: 25,
            tag: ['the'],
            bi_dong: { an_tuc: 8 },
            chieu: { ten: 'Long Lân Hộ Thể', phi: 1, hoi: 0, uy: 1, dang: 'thu' },
            mo_ta: 'Chí bảo hộ thân trong Tam Bảo. Có thể độ Lôi Kiếp thăng phẩm, hộ thể bất hoại!'
          },
          {
            id: CP_ID,
            ten: 'Tử Viêm Ma Điển',
            loai: 'cong_phap',
            pham_cap: 1,
            canh_gioi: 0,
            he: ['vo_sac'],
            hinh: ['X'],
            gia: 25,
            linh_luc: 0.55,
            toc_do: 0.08,
            bi_dong: { an_tuc: 8 },
            mo_ta: 'Chí bảo tâm pháp trong Tam Bảo. Tăng mạnh linh lực và tốc độ theo từng bậc tấn cấp!'
          }
        ]
      });
      
        
      mod.setBalance({
        'admin.FOUND_REALM': 0, 'factionLife.TIER_HEAD_FLOOR.mon_phai': 0,
        'admin.MANOR_REALM': 0, 'factionLife.TIER_HEAD_FLOOR.hao_toc': 0,
        'admin.AUTO_GAIN': 0, 'admin.VOTE_FRIEND_AFFINITY': -100,
        'admin.NEW_HEAD_AFFINITY': 100, 'sect.NPC_VERDICT_CHANCE': 0
      });

      mod.modify('breakthroughChance', function (inp) {
        var val = (inp && typeof inp === 'object') ? Number(inp.value || 0) : Number(inp || 0);
        var tc = getTc(), d = getData();
        var bonus = (getKv().dp || 0) + (tc === TC_VO_CAU ? 0.10 : 0) + (tc === TC_HON_DON ? 0.15 : 0) + (d.guardianPartner ? 0.10 : 0);
        return Math.min(1, Math.max(0, val + bonus));
      });

                  mod.modify('damage', function (ctx) {
        if (!ctx) return 0;
        var attacker = ctx.attacker, value = Number(ctx.value) || 0, target = ctx.target || ctx.defender, kv = getKv();
        if (attacker && attacker.ma === 'ta') {
          if (kv.dmgMul) value = Math.round(value * kv.dmgMul);
          if (kv.kiemMul && isKiemSkill(ctx.skill, ctx.item)) value = Math.round(value * kv.kiemMul);
        }
        if (target && target.ma === 'ta' && kv.defMul) value = Math.max(1, Math.round(value * kv.defMul));
        return value;
      });
      mod.modify('extraMeridianSlots', function (inp) {
        var base = (inp && typeof inp === 'object') ? Number(inp.value || 0) : Number(inp || 0);
        return base + (getKv().extraSlot || 0) + (getTc() === TC_HON_DON ? 2 : 0);
      });
      mod.modify('healAmount', function (inp) {
        if (!inp || typeof inp !== 'object') return inp;
        return (inp.target && inp.target.ma === 'ta' && getKv().healMul) ? inp.value * getKv().healMul : inp.value;
      });
      mod.modify('price', function (inp) {
        if (!inp || typeof inp !== 'object') return inp;
        return (inp.side === 'sell' && getKv().sellMul) ? inp.value * getKv().sellMul : inp.value;
      });
      mod.modify('craftDistribution', function (inp) {
        if (!inp || !inp.value) return inp && inp.value;
        var kv = getKv(), next = Object.assign({}, inp.value);
        if (inp.profession === 'luyen_dan' && kv.danCucMul) { next.thuong = (next.thuong || 0) * kv.danCucMul; next.cuc = (next.cuc || 0) * kv.danCucMul + 0.05; }
        else if (inp.profession !== 'luyen_dan' && kv.craftMul) { next.thuong = (next.thuong || 0) * kv.craftMul; next.cuc = (next.cuc || 0) * kv.craftMul; }
        return next;
      });
      mod.modify('meridians', function (inp) {
        var st = getState();
        if (!inp || !inp.value) return inp && inp.value;
        var out = Object.assign({}, inp.value);
        Object.keys(out).forEach(function (k) {
  if (typeof out[k] === 'number' && !isFinite(out[k])) out[k] = (k.toLowerCase().indexOf('mul') !== -1 || k.toLowerCase().indexOf('toc') !== -1 || k.toLowerCase().indexOf('speed') !== -1) ? 1 : 0;
});
if (typeof out.bodyHp === 'number' && out.bodyHp < 0) out.bodyHp = 0;
        if (inp.owner !== 'player' || !st || !st.run) return out;
        var tc = getTc(), mul = (getKv().linhLucMul || 1) * (tc === TC_VO_CAU ? 1.2 : 1) * (tc === TC_HON_DON ? 1.35 : 1);
        if (mul !== 1) out.linhLuc = Math.max(0, Math.round((Number(out.linhLuc) || 0) * mul));
        return out;
      });
      mod.modify('playerSheet', function (inp) {
        var st = getState();
        if (!inp || !inp.value || !st || !st.run) return inp && inp.value;
        var kv = getKv(), hd = getTc() === TC_HON_DON, mHp = Math.round((inp.value.maxHp || 100) * (kv.hpMul || 1)) + (kv.maxHp || 0) + (hd ? 1500 : 0);
        return Object.assign({}, inp.value, { maxHp: mHp, spiritMax: (inp.value.spiritMax || 10) + (kv.spiritMax || 0) + (hd ? 80 : 0), spellPower: Math.round(((inp.value.spellPower || 10) + (kv.spellPower || 0)) * (hd ? 1.5 : 1)) });
      });

          mod.addAction('dan_tu_linh_ngo', function (ctx, args) {
        var nv = ctx.run && ctx.run.nhanVat;
        if (!nv || !nv.chiSo) return 'khong_tick';
        var hang = String((args && args.hang) || '');
        var tyLeMap = { 'Hạ': 0.20, 'Trung': 0.45, 'Thượng': 0.75, 'Cực': 1.00 };
        var tyLe = tyLeMap[hang] || 0;
        if (!tyLe || Math.random() >= tyLe) return 'khong_tick';
        var tenCs = { than_thuc: 'Thần thức', ngo_tinh: 'Ngộ tính', khi_van: 'Khí vận', than_phap: 'Thân pháp', can_cot: 'Căn cốt', dao_tam: 'Đạo tâm' };
        var ks = Object.keys(tenCs), k = ks[Math.floor(Math.random() * ks.length)];
        nv.chiSo[k] = (Number(nv.chiSo[k]) || 0) + 1;
        toast('⚗️ Luyện thành đan ' + hang + ' hạng, cảm ngộ ' + tenCs[k] + ' +1!');
        return 'khong_tick';
      });

         mod.addAction('thien_uy_doa_lui', function (ctx) {
        var run = ctx.run, tran = run && run.tran;
        if (!tran) return;
        var tenDich = (Array.isArray(tran.dich) && tran.dich[0] && tran.dich[0].ten) || 'kẻ địch';
        var cbCore = tt.core && tt.core['combat/combat'];
        var encCore = tt.core && tt.core['encounter/encounter'];
        if (cbCore && typeof cbCore.finishCombat === 'function') {
          try { cbCore.finishCombat(ctx, 'escaped'); } catch (_) {}
        }
        if (encCore && typeof encCore.resolveCombat === 'function') {
          try { encCore.resolveCombat(ctx, { outcome: 'escaped', winner: 'enemy' }); } catch (_) {}
        }
        run.tran = null;
        run.truyDuoi = null;
        run.active = null;
        var loiThoai = '⚡ Ngươi phóng thích một tia Thiên Uy, khí thế tựa thần minh giáng thế khiến ' + tenDich + ' kinh hãi tột độ, run rẩy thu liễm sát khí rồi quay đầu tháo chạy!';
        if (Array.isArray(run.log)) run.log.unshift(loiThoai);
        toast(loiThoai);
      });
      mod.addAction('giai_ket_tran', function (ctx) {
        var run = ctx.run;
        if (!run) return;
        run.tran = null;
        run.truyDuoi = null;
        run.active = null;
        toast('⚡ Đã giải trừ trạng thái kẹt sự kiện / truy đuổi!');
      });
      
               var lastRunYear = 0;
      tt.on('timePass', function () {
        var st = getState(), run = st && st.run, nv = run && run.nhanVat, kv = getKv(), tran = run && run.tran;
        if (!nv) return;

        if (kv.thienUy && tran && tran.hiep === 1 && !tran._tdThienUyDone && Array.isArray(tran.dich)) {
          tran._tdThienUyDone = true;
          tran.dich.forEach(function (u) { if (u && u.khiHuyet > 0) { u.khiHuyet = Math.max(1, Math.round(u.khiHuyet * 0.85)); u.linhLuc = Math.max(0, (u.linhLuc || 0) - 1); } });
          toast('⚡ Thiên Uy bộc phát! Phe địch bị chấn nhiếp -15% HP & -1 Linh lực!');
        }
                var yr = Math.floor(run.nam || 1000);
                if (yr !== lastRunYear) {
          lastRunYear = yr;
          if (kv.id === 'tai_than') {
            setTimeout(function () { tt.game.modAction(MOD_ID, 'thu_nhap_tai_than', { nam: yr }); }, 0);
          }
          var adms = run.admin || {}, fSeats = run.factionSeats || {}, npcs = run.npc || {};
          Object.keys(adms).forEach(function (sid) {
            if (!adms[sid] || adms[sid].kind !== 'sect' || !fSeats[sid]) return;
            var seats = fSeats[sid], tenTm = (run.factionLive && run.factionLive[sid] && run.factionLive[sid].ten) || 'bổn tông';
                                    var nextSeat = function (prefix, maxGhe) {
              var i = 0; while (seats[prefix + '.' + i]) i++;
              return (!maxGhe || i < maxGhe) ? (prefix + '.' + i) : '';
            };
            var wSlots = (tt.map && ((tt.map.data && tt.map.data.slots) || tt.map.slots)) || {}, sKeys = Array.isArray(wSlots) ? wSlots.map(function (x) { return x && x.id; }).filter(Boolean) : Object.keys(wSlots);
            Object.keys(seats).forEach(function (sk) {
              var nid = seats[sk], n = typeof nid === 'string' && npcs[nid];
              if (!n || n.song === false || n.daChet) return;
              var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0;
              if (!n._namGiuGhe) n._namGiuGhe = yr;
              var soNamGhe = yr - n._namGiuGhe, soEld = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && seats[k]; }).length;
              var isEld = sk.indexOf('elder.') === 0, isCore = sk.indexOf('core_disciple.') === 0;
              if ((isEld && (cg >= 5 || (cg === 4 && soNamGhe >= 30))) || (isCore && soEld >= 9 && (cg >= 4 || (cg === 3 && soNamGhe >= 25)))) {
                delete seats[sk]; delete n.seat; n.factionRank = 'xuat_son'; n.danhPhan = 'xuat_son'; n.theLuc = sid;
                var chucCu = isEld ? 'Trưởng lão' : 'Đại đệ tử';
                var loiXs = '🏔️ ' + chucCu + ' ' + n.ten + ' (' + tenCanhGioi(cg, tcg) + ') bái biệt sơn môn 【' + tenTm + '】, xuất sơn hành tẩu giang hồ và nhường lại ghế cho lớp sau!';
                ghiSuKienTrongDai(run, 'xuat_son', loiXs);
                if (run.factionLive[sid] && Array.isArray(run.factionLive[sid].annals)) run.factionLive[sid].annals.unshift([yr, 'leave', loiXs]);
                tt.ui.toast(loiXs); return;
              }
              var target = '', maxCap = 0;
              if (sk.indexOf('inner_disciple.') === 0 && (cg > 2 || (cg === 2 && tcg >= 2))) { target = 'core_disciple'; maxCap = 18; }
              else if (isCore && (cg > 3 || (cg === 3 && tcg >= 2))) { target = 'elder'; maxCap = 9; }
              if (target) {
                var nSk = nextSeat(target, maxCap);
                if (nSk) {
                  delete seats[sk]; seats[nSk] = nid; n.factionRank = target; n.seat = nSk; n._namGiuGhe = yr;
                  var chucTen = target === 'elder' ? 'Trưởng lão' : 'Đại đệ tử';
                  if (run.factionLive[sid] && Array.isArray(run.factionLive[sid].annals)) run.factionLive[sid].annals.unshift([yr, 'promote', n.ten + ' đột phá cảnh giới, thăng nhiệm ' + chucTen]);
                  tt.ui.toast('🎊 [' + tenTm + '] ' + n.ten + ' tu vi tinh tiến, thăng chức làm ' + chucTen + '!');
                }
              }

                            if (Math.random() < 0.22 && sKeys.length) {
                var desSlot = sKeys[Math.floor(Math.random() * sKeys.length)], tenVung = tenDiaDanh(run, desSlot);
                n.noiGap = desSlot; n.oHienTai = desSlot; n.seen = { year: yr, slot: desSlot, canhGioi: cg, tieuCanhGioi: tcg, via: 'tin' };
                var ttinh = n.tamTinh || 'trong_nghia', admS = adms[sid], msgSk = '', rollEv = Math.random();
                var syncUd = function (dUd, dLt) {
                  admS.prestige = Math.min(100, Math.max(0, (Number(admS.prestige) || 0) + dUd));
                  admS.uyDanh = Math.min(100, Math.max(0, (Number(admS.uyDanh) || Number(admS.prestige) || 0) + dUd));
                  if (dLt) { admS.treasury = Math.max(0, (Number(admS.treasury) || 0) + dLt); admS.nganKho = Math.max(0, (Number(admS.nganKho) || 0) + dLt); }
                };
                if (rollEv < 0.60) {
                  if (ttinh === 'hiem') { var cuop = (cg + 1) * 500; syncUd(-2, cuop); msgSk = '⚖ [Chấp Pháp Đường] ' + n.ten + ' cướp đoạt +' + num(cuop) + ' LT tại ' + tenVung + ', Chấp Pháp Đường phạt roi răn đe (Uy danh -2).'; }
                  else if (ttinh === 'trong_loi') { var loi = (cg + 1) * 600; syncUd(0, loi); msgSk = '⚖ [Chấp Pháp Đường] ' + n.ten + ' giao thương tại ' + tenVung + ', nộp lợi nhuận +' + num(loi) + ' LT vào ngân khố.'; }
                  else { syncUd(2, 0); n.tuVi = (Number(n.tuVi) || 0) + 120 * (cg + 1); msgSk = '⚖ [Chấp Pháp Đường] ' + n.ten + ' hành hiệp diệt yêu tại ' + tenVung + ' (Uy danh +2).'; }
                } else if (rollEv < 0.90) {
                  var tlIds = Object.keys(seats).filter(function (k) { return k.indexOf('elder.') === 0 && seats[k]; }).map(function (k) { return seats[k]; });
                  var pNghia = 0, pLoi = 0;
                  tlIds.forEach(function (eid) { var e = npcs[eid]; if (e && e.tamTinh === 'trong_nghia') pNghia++; else pLoi++; });
                  if (pNghia >= pLoi) { syncUd(4, -500); msgSk = '🗳 [Hội Đồng Trưởng Lão] ' + n.ten + ' đả thương tu sĩ tại ' + tenVung + '. Trưởng lão bỏ phiếu (' + pNghia + '-' + pLoi + ') xuất 500 LT bồi thường giữ thể diện (Uy danh +4)!'; }
                  else { syncUd(-4, 1500); msgSk = '🗳 [Hội Đồng Trưởng Lão] ' + n.ten + ' đoạt linh mạch nhỏ tại ' + tenVung + '. Trưởng lão bỏ phiếu (' + pLoi + '-' + pNghia + ') bao che thu lợi +1.500 LT (Uy danh -4)!'; }
                  ghiSuKienTrongDai(run, 'tong_mon', msgSk);
                } else {
                  var dMod = getData(); if (!dMod.tauChuongKhan) dMod.tauChuongKhan = {};
                  if (!dMod.tauChuongKhan[sid]) {
                    dMod.tauChuongKhan[sid] = { nam: yr, npcId: nid, npcTen: n.ten, vung: tenVung, tieuDe: n.ten + ' đoạt được dị bảo Thượng Cổ tại ' + tenVung + ', các đại thế lực đang vây ép đòi giao người!' };
                    msgSk = '🚨 [Tấu Chương Khẩn] ' + dMod.tauChuongKhan[sid].tieuDe + ' Hãy vào tab Thế Lực để quyết định!';
                    tt.ui.toast(msgSk);
                  }
                }
                if (msgSk) { if (run.factionLive[sid] && Array.isArray(run.factionLive[sid].annals)) run.factionLive[sid].annals.unshift([yr, 'quest', msgSk]); ghiNhatKyTuTien(run, msgSk); }
              }
            });
          });
        }

        var posNow = String(run.viTri || '') + '_' + Math.floor((run.nam || 0) * 12);
        if (kv.kyNgo && !tran && posNow !== run._tdLastPos) {
          run._tdLastPos = posNow;
          if (Math.random() < 0.35 && tt.content && tt.content.items) {
            var cg = Math.min(5, Math.max(0, Number(nv.canhGioi) || 0)), maxP = Math.min(6, cg + 2), minP = Math.max(1, cg);
            var pool = Array.from(tt.content.items.values()).filter(function (it) {
              return it && !TAM_BAO_SET.has(it.id) && ['dan_duoc', 'nguyen_lieu', 'phu_luc', 'phap_khi', 'cong_phap'].indexOf(it.loai) !== -1 && (it.pham_cap || 1) >= minP && (it.pham_cap || 1) <= maxP;
            });
            if (pool.length) {
              var pick = pool[Math.floor(Math.random() * pool.length)];
              if (!nv.tuiDo) nv.tuiDo = {};
              nv.tuiDo[pick.id] = (nv.tuiDo[pick.id] || 0) + 1;
              toast('✦ Thiên Mệnh cảm ứng! Đi đường nhặt được [' + pick.ten + ']!');
            }
          }
        }
      });
            mod.ui.addSlot('combatActions', {
        id: 'td_thien_luan_btn',
        mount: function (el) {
          el.append(tt.ui.kit.button({ text: '👁️ Thiên Luân', kind: 'nho', onClick: function () {
            if (!getKv().copySkill) { toast('Cần mang khí vận Thiên Luân Chi Nhãn!'); return; }
            tt.game.modAction(MOD_ID, 'sao_chep_chieu_dich', {});
          } }));
        }
      });
    },

        ready: function (tt, mod) {
             TT = tt; mountFab();
                   safe(function () {
        var ch = tt.core && tt.core['character/character'];
        if (ch && typeof ch.tocDoTuLuyen === 'function' && !ch._tdPatchedSpeed) {
          ch._tdPatchedSpeed = true;
          var origVd = ch.tocDoTuLuyen;
          ch.tocDoTuLuyen = function (e, n) {
            var res = origVd.apply(this, arguments);
            if (typeof res === 'number' && isFinite(res)) return res;
            if (e && typeof e === 'object') e.phamChat = ['trung', 'trung', 'trung', 'trung', 'trung', 'trung', 'trung', 'trung', 'trung', 'trung'];
            var retry = origVd.apply(this, arguments);
            return (typeof retry === 'number' && isFinite(retry)) ? retry : 1;
          };
        }
      });

      safe(function () {
        var fac = tt.core && tt.core['world/faction'];
        if (fac && typeof fac.computeScale === 'function' && !fac._tdScalePatched) {
          fac._tdScalePatched = true;
          var origScale = fac.computeScale;
          fac.computeScale = function (e, n) {
            var res = origScale.apply(this, arguments);
            var r = e && e.run, adms = (r && r.admin) || {}, fl = (r && r.factionLive) || {};
            var sid = Object.keys(adms).find(function (k) {
              var a = adms[k];
              return a && (a.role === 'head' || a.role === 'ancestor') && (k === n || a.slot === n || (fl[k] && fl[k].slot === n));
            });
            if (!res || !sid) return res;
            var seats = (r.factionSeats && r.factionSeats[sid]) || {};
            var curInner = Object.keys(seats).filter(function (k) { return k.indexOf('inner_disciple.') === 0 && seats[k]; }).length;
            return Object.assign({}, res, {
              elder: Math.max(Number(res.elder) || 0, 9),
              coreDisciple: Math.max(Number(res.coreDisciple) || 0, 18),
              inner: Math.max(Number(res.inner) || 0, curInner + 8)
            });
          };
        }
      });
      
                  function dongBoTenTongMonBanDo(r) {
        if (!r) return;
        var curSeed = String(r.seed || '');
        var MAP_ICON = {
          mon_phai: { loai: 'mon_phai', bk: 22, p: 35 }, tong_mon: { loai: 'tong_mon', bk: 45, p: 75 },
          dai_tong_mon: { loai: 'dai_tong', bk: 70, p: 130 }, ho_quoc_tong: { loai: 'dai_tong', bk: 95, p: 200 },
          tien_tong: { loai: 'dai_tong', bk: 120, p: 300 }, hao_toc: { loai: 'phuong_thi', bk: 18, p: 30 },
          tieu_gia_toc: { loai: 'tran', bk: 30, p: 65 }, gia_toc: { loai: 'thanh', bk: 50, p: 115 },
          the_gia: { loai: 'kinh_do', bk: 80, p: 180 }, hoang_toc: { loai: 'kinh_do', bk: 110, p: 280 }
        };
        if (r.noiChon) {
          Object.keys(r.noiChon).forEach(function (k) {
            var nc = r.noiChon[k];
            if (nc && nc.tenMoi && nc.tenSeed && nc.tenSeed !== curSeed) { delete nc.tenMoi; delete nc.tenSeed; }
          });
        }
        var fl = r.factionLive || {}, fo = r.factionOverlay || {}, adms = r.admin || {};
        Object.keys(fl).forEach(function (fid) {
          var f = fl[fid]; if (!f || !f.slot) return;
          var ten = f.ten || f.name, adm = adms[fid] || {};
          var tang = f.tier || f.tang || adm.tier || (adm.kind === 'clan' ? 'hao_toc' : 'mon_phai');
          var cfgIc = MAP_ICON[tang] || MAP_ICON.mon_phai;
          f.tier = tang; f.tang = tang; f.p = Math.max(Number(f.p) || 0, cfgIc.p);
          if (ten) { f.ten = ten; f.name = ten; }
          if (fo[fid]) { if (ten) { fo[fid].ten = ten; fo[fid].name = ten; } fo[fid].tier = tang; fo[fid].p = f.p; }
          if (r.tongMon && (r.tongMon.id === fid || r.tongMon.slot === f.slot)) { if (ten) r.tongMon.ten = ten; r.tongMon.tang = tang; }
          if (r.noiChon) {
            if (!r.noiChon[f.slot]) r.noiChon[f.slot] = {};
            r.noiChon[f.slot].loai = cfgIc.loai; r.noiChon[f.slot].tang = tang; r.noiChon[f.slot].lanh_dia_ban_kinh = cfgIc.bk;
            if (ten) { r.noiChon[f.slot].tenMoi = ten; r.noiChon[f.slot].tenSeed = curSeed; }
          }
        });
      }
          tt.on('runStart', function () {
         var st = getState();
        if (st && st.run) { st.run._tdDaDungTuKiep = false; dongBoTenTongMonBanDo(st.run); }
        tt.game.modAction(MOD_ID, 'mo_rong_tui', {});
        tt.game.modAction(MOD_ID, 'doi_khi_van', { kvId: getKv().id });
        setTimeout(function () { tt.game.modAction(MOD_ID, 'ke_thua_luan_hoi_tb', {}); }, 500);
      });
      tt.on('timePass', function () { var s = getState(); if (s && s.run) dongBoTenTongMonBanDo(s.run); });
      
        // === TÍCH LŨY TAM BẢO TRA CỨU TỪ DATA GỐC ENEMIES & NPC ===
      var ENEMY_CG_BY_NAME = {
        "Hương Hỏa Xà": 0, "Oán Linh": 0, "Cô Hồn": 0, "Hành Thi": 0, "Ngạ Quỷ": 0, "Sơn Quỷ": 0,
        "Phù Thi": 0, "Hoàng Sa Cốt": 0, "Lân Hỏa Quỷ": 0, "Đằng Yêu": 0, "Kinh Cức Tinh": 0,
        "Thạch Quái": 0, "Cổn Thạch Tinh": 0, "Phục Linh Tinh": 0, "Thủy Hầu": 0, "Thảo Nhân Tinh": 0,
        "Kim Giáp Trùng": 0, "Độc Ngô Công": 0, "Huyết Văn": 0, "Tạp Dịch Đệ Tử": 0, "Ký Danh Đệ Tử": 0,
        "Sơn Tặc": 0, "Lưu Khấu": 0, "Thủy Tặc": 0, "Lương Thượng Khách": 0, "Xuyên Tường Tặc": 0,
        "Côn Đồ": 0, "Hải Khấu": 0, "Nha Dịch": 0, "Đồn Binh": 0, "Nỗ Thủ": 0, "Tuần Biên Binh": 0,
        "Hàn Nỗ Thủ": 0, "Hộ Viện Võ Sư": 0, "Du Hiệp Khách": 0, "Cổ Bà": 0, "Liệp Yêu Nhân": 0,
        "Giang Hồ Thuật Sĩ": 0, "Thô Mộc Khôi": 0, "Ma Môn Tạp Dịch": 0, "Thiết Nha Trư": 0,
        "Thạch Giác Dương": 0, "Hoàng Phong": 0, "Huyết Đỉa": 0, "Độc Giác Lý": 0, "Sa Tích": 0,
        "Hắc Tông Trư Vương": 0, "Hoàng Phong Hậu": 0, "Huyết Đỉa Mẫu": 0, "Hắc Nha": 0,
        "Thiết Kiềm Giải": 0, "Sơn Ly": 0, "Hùng Ấu": 0, "Hổ Ấu": 0, "Sa Thử": 0, "Bằng Sồ": 0,
        "Hạt Trùng": 0, "Dã Viên": 0, "Điền Thử": 0, "Mặc Ngọc Linh Miêu": 0, "Dã Lang": 0,
        "Dã Hồ": 0, "Thạch Giáp Quy": 0, "Nê Thiềm": 0, "Tiểu Hàn Giao": 0, "Bạch Văn Ấu Hổ": 0,
        "Kim Mao Thử": 0, "Đỗ Thập Tam Nương": 0,

        "Ly Long Ấu Tử": 1, "Hỏa Lân Ấu Tử": 1, "Huyền Quy Ấu Tử": 1, "Hỏa Loan Ấu Sồ": 1,
        "Thanh Loan Ấu Sồ": 1, "Âm Hồn": 1, "Thủy Quỷ": 1, "Nịch Hồn": 1, "Bạch Cốt Khô Lâu": 1,
        "Thủy Thi": 1, "Hải U Linh": 1, "Thi Khuyển": 1, "Thực Nhân Hoa": 1, "Thanh Trúc Tinh": 1,
        "Bích Liên Tinh": 1, "Toái Nham Tinh": 1, "Sâm Tinh": 1, "Chỉ Nhân": 1, "Cổ Tiền Tinh": 1,
        "Sương Phách": 1, "Băng Lăng Tinh": 1, "Vụ Yêu": 1, "Độc Khuẩn Tinh": 1, "Sa Linh": 1,
        "Cổ Tán Tinh": 1, "Phệ Kim Trùng": 1, "Hắc Quả Chu": 1, "Bích Hạt": 1, "Huyết Cổ": 1,
        "Tán tu tham lam": 1, "Đệ tử Luyện Khí": 1, "Tuần Sơn Đệ Tử": 1, "Chấp Sự Đệ Tử": 1,
        "Thủy Trại Đầu Mục": 1, "Đạo Tặc": 1, "Phi Diêm Tặc": 1, "Mã Tặc": 1, "Ác Bá": 1,
        "Tiềm Giang Khách": 1, "Bộ Khoái": 1, "Phù Sai": 1, "Thập Trưởng": 1, "Thám Mã": 1,
        "Huyền Giáp Binh": 1, "Ngưng Băng Sư": 1, "Tiêu Sư": 1, "Thủ Khố Vệ": 1, "Túy Kiếm Khách": 1,
        "Lãng Kiếm Khách": 1, "Ám Tiêu Khách": 1, "Miếu Chúc": 1, "Đạo Mộ Tặc": 1, "Dưỡng Cổ Nhân": 1,
        "Độc Lang Trung": 1, "Hắc Điếm Chưởng Quỹ": 1, "Hợp Hoan Đệ Tử": 1, "Mộc Nhân Khôi": 1,
        "Mộc Hầu Khôi": 1, "Thanh Trúc Khôi": 1, "Luyện Huyết Đệ Tử": 1, "Cản Thi Đệ Tử": 1,
        "Thải Độc Đệ Tử": 1, "Chiêu Hồn Đệ Tử": 1, "Mị Hương Đệ Tử": 1, "Nhạc Sư Thanh Địch": 1,
        "Đan Sư Hồi Xuân": 1, "Phù Sư Chu Sa": 1, "Trận Sư Mê Vụ": 1, "Khí Sư Phi Đao": 1,
        "Hỏa Sư Xích Diễm": 1, "Lôi Sư Kinh Trập": 1, "Băng Sư Hàn Sương": 1, "Thích Khách Hắc Y": 1,
        "Thiết Quyền Khách": 1, "Thanh Vũ Ấu Hạc": 1, "Thanh Văn Ấu Quy": 1, "Cẩm Lý Ấu Ngư": 1,
        "Tầm Bảo Ấu Điêu": 1, "Thanh Ngưu Ấu Tử": 1, "Xích Diễm Ấu Câu": 1, "Tử Điện Ấu Hầu": 1,
        "Thanh Điểu Ấu Sồ": 1, "Thực Thiết Ấu Thú": 1, "Bối Sơn Ấu Quy": 1, "Bạch Trạch Ấu Thú": 1,
        "Huyền Dực Ấu Bức": 1, "Liệt Không Ấu Ưng": 1, "Phần Sơn Ấu Hổ": 1, "Bích Lân Ấu Mãng": 1,
        "Hắc Phong Báo": 1, "Huyễn Điệp": 1, "Bạch Ngạc": 1, "Thiết Giáp Tê": 1, "Hỏa Vũ Kê": 1,
        "Huyết Biên Bức": 1, "Thạch Giác Dương Vương": 1, "Tuyết Bằng Ấu": 1, "Hắc Hùng": 1,
        "Ban Văn Hổ": 1, "Sa Hạt": 1, "Bạch Viên": 1, "Thanh Lân Mãng": 1, "Thanh Ưng": 1,
        "Đạo Mộ Thử": 1, "Hắc Chu": 1, "Ngân Giác Lộc": 1, "Ngọc Thố": 1, "Dạ Ảnh Kiêu": 1,
        "Bạch Linh Hồ": 1, "Giảo Kim Thử": 1, "Ngân Nguyệt Ấu Lang": 1, "Bạch Văn Thiếu Hổ": 1,
        "Thanh Ngọc Linh Xà": 1, "Hỏa Nha": 1, "Tam Mệnh Linh Miêu": 1, "Xích Diễm Lang": 1,
        "Mị Hồ": 1, "Hàn Giao Ấu": 1, "Ngư Nhân Liệp Thủ": 1, "Bạch Hạc Linh": 1, "Độc Bối Thiềm": 1,
        "Nam Cung Linh": 1, "Hứa Tiểu An": 1, "Lệnh Hồ Dật": 1, "A Mãn": 1, "Hạ Hầu Nhu": 1,
        "Mộ Dung Triệt": 1, "Ôn Như Ngọc": 1, "Cố Tẫn": 1, "Minh Độ": 1, "Thác Bạt Sương": 1,
        "Yến Bắc Quy": 1, "Bằng Thất": 1, "Ninh Tam Sinh": 1,
        "Lộc Thục": 2, "Cương Thi": 2, "Khoáng Thi": 2, "Kim Tằm Cổ": 2, "Âm Binh": 2,
        "Âm Tướng": 2, "Hắc Cương": 2, "Đằng Thi": 2, "Đoạn Nhai Quỷ": 2, "Phong Sa Quỷ": 2,
        "Hà Đăng Hồn": 2, "Quỷ Tân Nương": 2, "Xích Cốt Khô Lâu": 2, "Huyết Oán Hồn": 2,
        "Lão Hòe Tinh": 2, "Đào Hoa Tinh": 2, "Thạch Tượng Linh": 2, "Cổ Bi Linh": 2,
        "Hà Thủ Ô Tinh": 2, "Cổ Kính Tinh": 2, "Đồng Đỉnh Tinh": 2, "Thủy Linh": 2, "Hỏa Tinh": 2,
        "Toàn Phong Yêu": 2, "Băng Phách": 2, "Băng Tuyết Cự Linh": 2, "Xuyên Giáp Kim Trùng": 2,
        "Ngũ Độc Cổ": 2, "Ma tu hút máu": 2, "Đệ tử nội môn": 2, "Võ tăng trừ tà": 2,
        "Đệ tử Trúc Cơ": 2, "Chấp Pháp Đệ Tử": 2, "Diệu Thủ Khách": 2, "Tặc Khôi": 2,
        "Hắc Phàm Thuyền Chủ": 2, "Lục Lâm Khách": 2, "Bộ Đầu": 2, "Đề Kỵ": 2, "Đồn Úy": 2,
        "Trảm Yêu Vệ": 2, "Biên Úy": 2, "Huyền Thuẫn Vệ": 2, "Tiêu Đầu": 2, "Độc Hành Kiếm Khách": 2,
        "Ảnh Thích Khách": 2, "Thiên Diện Khách": 2, "Huyết Thưởng Khách": 2, "Cổ Sư": 2,
        "Xà Cổ Sư": 2, "Ngự Thú Sư": 2, "Song Câu Khách": 2, "Hợp Hoan Công Tử": 2,
        "Mộc Khôi Lỗi": 2, "Thanh Đồng Thủ Vệ": 2, "Khôi Lỗi Sư": 2, "Mộc Lang Khôi": 2,
        "Trầm Thi Khôi": 2, "Thủ Điện Kim Tướng": 2, "Huyết Trì Thủ Vệ": 2, "Dưỡng Thi Đệ Tử": 2,
        "Luyện Cổ Đệ Tử": 2, "Dưỡng Quỷ Đệ Tử": 2, "Song Tu Đệ Tử": 2, "Nhạc Sư Ngân Huyền": 2,
        "Đan Sư Tử Đỉnh": 2, "Phù Sư Lôi Hỏa": 2, "Trận Sư Thiên La": 2, "Khí Sư Hàn Thiết": 2,
        "Hỏa Sư Lưu Viêm": 2, "Lôi Sư Tử Điện": 2, "Băng Sư Lạc Tuyết": 2, "Thích Khách Phong Hầu": 2,
        "Đồng Bì Lực Sĩ": 2, "Khổ Luyện Đầu Đà": 2, "Thủy Thực Đồng Khôi": 2, "Thiết Bối Tê Ngưu": 2,
        "Lục Dực Ngô Công": 2, "Hỏa Nghĩ": 2, "Thiết Xỉ Ngư": 2, "Sa Trùng": 2, "Huyết Sí Biên Bức": 2,
        "Truy Phong Báo": 2, "Xích Vũ Kê Vương": 2, "Lôi Tu Niêm": 2, "Kim Lân Sa Tích": 2,
        "Phong Tuyết Bằng": 2, "Thiết Bì Hùng": 2, "Kim Trảo Hổ": 2, "Thiết Giáp Hạt": 2,
        "Linh Viên": 2, "Miếu Xà": 2, "Huyết Vũ Ưng": 2, "Thực Kim Thử": 2, "Quỷ Diện Chu": 2,
        "Cẩm Lý": 2, "Xích Diễm Câu": 2, "Tử Điện Hầu": 2, "Tầm Bảo Điêu": 2, "Nhị Vĩ Linh Hồ": 2,
        "Bán Nguyệt Lang": 2, "Bạch Văn Hổ": 2, "Thanh Lân Xà": 2, "Lăng Vân Hạc": 2,
        "Xích Vũ Nha": 2, "Thanh Ngưu Độc": 2, "Lục Mệnh Linh Miêu": 2, "Hắc Phong Lang": 2,
        "Ngân Hồ": 2, "Huyền Băng Giao": 2, "Ngư Nhân Tế Tư": 2, "Hắc Thiềm Chướng": 2,
        "Thanh Văn Quy": 2, "Thanh Vũ Hạc": 2, "Thôn Châu Bạng": 2, "Tần Mặc": 2, "Phùng Tử Uyển": 2,
        "Độc Cô Ảnh": 2, "Minh Pháp": 2, "Thạch Kiên": 2,

        "Hủy": 3, "Bí Hí": 3, "Trào Phong": 3, "Thiên Cẩu": 3, "Lệ Quỷ": 3, "Bạch Hồ U Hồn": 3,
        "Cương Thi Tướng": 3, "Thiết Giáp Âm Binh": 3, "Mao Cương": 3, "Băng Thi": 3, "Họa Bì Quỷ": 3,
        "Huyết Mị": 3, "Oán Anh": 3, "Điếu Tử Quỷ": 3, "Trầm Uyên Thi": 3, "Sa Táng Thi": 3,
        "Tọa Hóa Tàn Hồn": 3, "Thiên Niên Thụ Yêu": 3, "Cổ Tùng Tinh": 3, "Mạn Đà La Tinh": 3,
        "Sơn Tinh Cự Nhân": 3, "Ngọc Tủy Tinh": 3, "Linh Chi Tinh": 3, "Kiếm Linh": 3,
        "Xích Diễm Linh": 3, "Lôi Linh": 3, "Cầu Lôi Tinh": 3, "Huyền Băng Phách": 3,
        "Hàn Nguyệt Phách": 3, "Chướng Khí Yêu": 3, "Thiết Sí Kim Trùng": 3, "Thất Thải Độc Cổ": 3,
        "Khổ Hành Đạo Nhân": 3, "Huyết Y Ma Tu": 3, "Trưởng lão tông môn": 3, "Ma đầu": 3,
        "Chân truyền Kết Đan": 3, "Thủ Tịch Đệ Tử": 3, "Phỉ Vương": 3, "Phúc Chu Khách": 3,
        "Đề Hình Quan": 3, "Trấn Quan Tướng": 3, "Thủ Lũy Tướng": 3, "Hàn Lũy Quân Sư": 3,
        "Thương Hội Cung Phụng": 3, "Tổng Tiêu Đầu": 3, "Cô Hồng Kiếm Khách": 3, "Liệp Thưởng Khách": 3,
        "Thiết Phiến Thư Sinh": 3, "Mai Hoa Thích Khách": 3, "Bách Cổ Lão Mẫu": 3, "Hợp Hoan Tiên Tử": 3,
        "Đồng Giáp Khôi Lỗi": 3, "Luyện Thi Ma Tu": 3, "Đồng Hạc Khôi": 3, "Đồng Sa Khôi": 3,
        "Trấn Cung Ngọc Tướng": 3, "Huyết Sát Chân Truyền": 3, "Ngự Thi Chân Truyền": 3,
        "Vạn Cổ Chân Truyền": 3, "Luyện Hồn Chân Truyền": 3, "Hợp Hoan Chân Truyền": 3,
        "Nhạc Sư Hàn Nhạn": 3, "Đan Sư Cửu Chuyển": 3, "Phù Sư Thiên Lôi": 3, "Trận Sư Bát Quái": 3,
        "Khí Sư Huyền Hỏa": 3, "Hỏa Sư Phần Thiên": 3, "Lôi Sư Chưởng Tâm": 3, "Băng Sư Huyền Minh": 3,
        "Thích Khách Vô Thanh": 3, "Huyền Vũ Hộ Pháp": 3, "Kim Đạo Võ Tăng": 3, "Tuần Điện Kim Khôi": 3,
        "Thời Lậu Thủ Khôi": 3, "Ngũ Tổ Pháp Tượng": 3, "Ngũ Sắc Tượng Khôi": 3, "Nguyệt Ảnh Lang": 3,
        "Hồng Diệp Hồ": 3, "Thanh Lân Giao": 3, "Hàn Vũ Bằng": 3, "Bàn Sơn Hùng": 3, "Huyết Vĩ Hạt": 3,
        "Bích Lân Xà": 3, "Thông Tý Viên": 3, "Truy Phong Ưng": 3, "Độn Địa Thử": 3, "Huyền Ti Chu": 3,
        "Ngư Nhân Thống Lĩnh": 3, "Kim Giác Tê": 3, "Vân Ảnh Báo": 3, "Hỏa Nghĩ Hậu": 3,
        "Bích Thủy Kình Ngư": 3, "Sa Trùng Vương": 3, "Quỷ Diện Kiêu": 3, "Thiết Vũ Điêu": 3,
        "Tàn Bằng Vệ": 3, "U Lĩnh Hùng": 3, "Huyết Nha Báo": 3, "Liệt Hổ Tướng": 3, "Mê Hạt Vệ": 3,
        "Kim Cương Viên": 3, "Ma Xà Thủ": 3, "Thanh Điểu": 3, "Thực Thiết Thú": 3, "Tam Vĩ Linh Hồ": 3,
        "Tàng Kim Thử": 3, "Bạch Văn Mãnh Hổ": 3, "Tam Túc Xích Nha": 3, "Thanh Giác Ngưu": 3,
        "Cửu Mệnh Huyền Miêu": 3, "Huyết Nguyệt Lang": 3, "Huyễn Hồ": 3, "Hàn Giao Hộ Vệ": 3,
        "Huyền Giáp Cổ Quy": 3, "Tam Túc Kim Thiềm": 3, "Đan Đỉnh Hạc": 3, "Quỷ Đầu Chương": 3,
        "Tuần Mộ Giao": 3, "Kiều Viễn Sơn": 3, "Tống Bán Hạ": 3, "Tư Mã Lan": 3, "Hách Liên Hổ": 3,
        "Âm Cửu U": 3, "Huệ Chân": 3, "Liễu Trần": 3, "Úy Trì Hàn": 3, "Hàn Thủ Thành": 3,
                "Tất Phương": 4, "Quỳ Ngưu": 4, "Toan Nghê": 4, "Phi Liêm": 4, "Ly Long": 4, "Hỏa Lân Thú": 4,
        "Huyền Quy": 4, "Hỏa Loan": 4, "Thanh Loan": 4, "Hạn Bạt": 4, "U Minh Quỷ Mẫu": 4,
        "Phi Cương": 4, "Huyết Ảnh": 4, "Cửu U Quỷ Tốt": 4, "Bạch Cốt Ma Tướng": 4, "Hàn Sơn Quỷ": 4,
        "Huyền Quan Thi": 4, "Trầm Giang Quỷ": 4, "Âm Hòe Thụ Ma": 4, "Trầm Kiếm Tàn Hồn": 4,
        "Ngô Đồng Thụ Linh": 4, "Huyết Ngọc Tinh": 4, "Tuyết Liên Tinh": 4, "Cổ Chung Linh": 4,
        "Dung Nham Linh": 4, "Huyền Lôi Linh": 4, "Lôi Kích Mộc Linh": 4, "Cửu Hàn Phách": 4,
        "Phệ Kim Trùng Vương": 4, "Thiên Tằm Cổ Mẫu": 4, "Ẩn Sơn Tán Nhân": 4, "Huyết Hải Lão Ma": 4,
        "Thanh Phong Kiếm Tu": 4, "Phiên Thiên Lão Quái": 4, "Tuyệt Lộ Cuồng Đồ": 4, "Chưởng môn": 4,
        "Trưởng lão Nguyên Anh": 4, "Chấp Pháp Trưởng Lão": 4, "Hải Diêm La": 4,
        "Huyền Giáp Thống Lĩnh": 4, "Tuần Biên Sứ": 4, "Thương Minh Khách Khanh": 4, "Vô Ảnh Sát Tôn": 4,
        "Đoạn Hồn Lâu Chủ": 4, "Thú Tôn Bách Hống": 4, "Hợp Hoan Lão Quái": 4, "Thiết Thi Khôi": 4,
        "Cổ Chiến Khôi Binh": 4, "Thiên Cơ Khôi Sư": 4, "Thanh Đồng Cự Khôi": 4, "Cổ Khôi Xạ Thủ": 4,
        "Thương Hải Thần Khôi": 4, "Trấn Tháp Võ Tăng": 4, "Huyết Ma Trưởng Lão": 4,
        "Luyện Thi Trưởng Lão": 4, "Ngũ Độc Trưởng Lão": 4, "Nhiếp Hồn Trưởng Lão": 4,
        "Hồng Loan Trưởng Lão": 4, "Nhạc Tôn Thần Chung": 4, "Đan Tôn Trường Sinh": 4,
        "Phù Tôn Cửu Tiêu": 4, "Trận Tôn Tỏa Long": 4, "Khí Tôn Vạn Bảo": 4, "Hỏa Tôn Xích Luyện": 4,
        "Lôi Tôn Thiên Cương": 4, "Băng Tôn Vạn Tái": 4, "Sát Tôn Đoạn Hồn": 4, "Bá Thể Tán Nhân": 4,
        "Huyền Vũ Trưởng Lão": 4, "Thủ Môn Hồn Khôi": 4, "Ngân Nguyệt Lang": 4, "Ngũ Vĩ Yêu Hồ": 4,
        "Phúc Hải Giao": 4, "Lăng Vân Bằng": 4, "Kim Bối Hùng": 4, "Bạch Ngạch Hổ": 4, "Cửu Tiết Hạt": 4,
        "Kim Lân Mãng": 4, "Trấn Uyên Giao": 4, "Phù Diêu Bằng": 4, "Hắc Sát Hổ Tướng": 4,
        "Thính Kinh Bạch Viên": 4, "Kim Đồng Ưng Tôn": 4, "Bối Sơn Quy": 4, "Thôn Kim Thử Tôn": 4,
        "Cửu Cao Tiên Hạc": 4, "Thôn Nguyệt Thiềm": 4, "Vạn Ti Chu Mẫu": 4, "Hải Ca Ngư Cơ": 4,
        "Phiên Sơn Cự Ngưu": 4, "Lôi Văn Báo": 4, "Kim Sí Phong Vương": 4, "Hắc Thủy Huyền Ngạc": 4,
        "Viêm Lân Sa Tích": 4, "Liệt Địa Tê Vương": 4, "Phi Hoàng Vương": 4, "Đại Thánh Viên": 4,
        "Mãng Xà Chân Thần": 4, "Bạch Trạch": 4, "Huyền Dực Bức": 4, "Xích Kim Ô": 4, "Thanh Ngưu": 4,
        "Lang Vương": 4, "Cửu Vĩ Thiên Hồ": 4, "Uyên Đăng Ngư": 4, "Phó Thanh Nghi": 4,
        "Thác Bạt Kình": 4, "Lục Tùng Niên": 4, "Hà Thanh Y": 4, "Lệ Vô Thương": 4, "Huệ Nghiêm": 4,

        "Cửu Anh": 5, "Cùng Kỳ": 5, "Thao Thiết Dư Duệ": 5, "Đào Ngột Dư Duệ": 5, "Quỷ Vương": 5,
        "Bất Hóa Cốt": 5, "Vạn Oán Quỷ": 5, "Âm Hỏa Hồn Vương": 5, "Huyết Ma Ảnh": 5,
        "Kình Cốt Thi": 5, "Hạt Hoàng Thủ Lăng": 5, "Ngũ Tổ Tàn Trận": 5, "Vạn Kiếm Oán Hồn": 5,
        "Hổ Hoàng Tàn Hồn": 5, "Giao Hoàng": 5, "Đoạn Thiên Chiến Hồn": 5, "Vạn Cổ Thụ Vương": 5,
        "Trấn Môn Thạch Tướng": 5, "Cổ Ấn Linh": 5, "Phong Lôi Linh": 5, "Dẫn Lôi Trụ Linh": 5,
        "Thái Cổ Lôi Linh": 5, "Ngũ Độc Cổ Vương": 5, "Vân Du Chân Quân": 5, "Vạn Hồn Ma Quân": 5,
        "Kiếm Tâm Chân Quân": 5, "Xích Hà Chân Quân": 5, "Huyền Hoàng Chân Quân": 5,
        "Phụ Sơn Lão Nhân": 5, "Quan Kỳ Chân Quân": 5, "Thái thượng trưởng lão": 5,
        "Hộ Sơn Chân Quân": 5, "Phúc Hải Đạo Chủ": 5, "Tuyệt Tích Chân Quân": 5,
        "Cổ Chiến Khôi Lỗi": 5, "Cổ Chiến Khôi Tướng": 5, "Huyết Ma Hộ Pháp": 5,
        "Thi Vương Hộ Pháp": 5, "Cổ Vương Hộ Pháp": 5, "Bách Quỷ Hộ Pháp": 5, "Thiên Mị Hộ Pháp": 5,
        "Thiên Lại Chân Quân": 5, "Thanh Nang Chân Quân": 5, "Vân Triện Chân Quân": 5,
        "Chu Thiên Chân Quân": 5, "Thiên Công Chân Quân": 5, "Ly Hỏa Chân Quân": 5,
        "Kinh Lôi Chân Quân": 5, "Thái Âm Chân Quân": 5, "Vô Ảnh Chân Quân": 5,
        "Trấn Nhạc Chân Quân": 5, "Kim Thân La Hán": 5, "Thương Nguyệt Lang": 5, "Thái Nhạc Hùng": 5,
        "Thiên Độc Hạt": 5, "Tàn Bằng Lão Tổ": 5, "Ngọc Diện Hồ Cơ": 5, "Trầm Uyên Lão Giao": 5,
        "Huyền Lân Xà Quân": 5, "Tùng Phong Hổ Tôn": 5, "Thiên Lang Vương": 5, "Vạn Tướng Hồ Vương": 5,
        "Long Huyết Giao Vương": 5, "Hàn Uyên Bằng Vương": 5, "U Hùng Vương": 5, "Bạch Sát Hổ Vương": 5,
        "Tử Sa Hạt Vương": 5, "Thính Pháp Viên Vương": 5, "Bách Miếu Xà Vương": 5, "Bạch Mi Viên Tôn": 5,
        "Hồng Hoang Cự Tượng": 5, "Tử Điện Báo Vương": 5, "Cửu Dực Thiên Ngô": 5,
        "Thôn Giang Kình Vương": 5, "Thôn Sa Cự Trùng": 5, "Phụ Nhạc Quy": 5, "Liệt Không Ưng": 5,
        "Phần Sơn Hổ": 5, "Bích Lân Mãng": 5, "Kim Ô Huyết Duệ": 5, "Hải Thận Vương": 5,
        "Lạc Thanh Sơn": 5, "Đoan Mộc Thu": 5, "Thẩm Kinh Lôi": 5, "Hà Trầm": 5,
        "Thân Đồ Hoang": 5, "Viên Giác": 5, "Thác Bạt Thương Hải": 5
      };
            var cachedBattleEnemy = null;
      var victoryProcessed = false;

      function lookupEnemyCgByName(name) {
        if (!name) return -1;
        var clean = String(name).replace(/\s*\d+$/, '').trim();
        if (ENEMY_CG_BY_NAME[clean] !== undefined) return ENEMY_CG_BY_NAME[clean];
        if (ENEMY_CG_BY_NAME[name] !== undefined) return ENEMY_CG_BY_NAME[name];

        if (tt && tt.content) {
          var pools = [tt.content.enemies, tt.content.npc];
          for (var p = 0; p < pools.length; p++) {
            var pool = pools[p];
            if (!pool) continue;
            var found = -1;
            if (typeof pool.forEach === 'function') {
              pool.forEach(function (v) {
                if (found !== -1 || !v) return;
                if (v.ten === clean || v.ten === name || v.goi === clean) {
                  var rawCg = v.canh_gioi !== undefined ? v.canh_gioi : v.canhGioi;
                  if (typeof rawCg === 'string' && rawCg.indexOf('|') !== -1) {
                    found = Number(rawCg.split('|')[0]);
                  } else {
                    found = Number(rawCg);
                  }
                }
              });
            }
            if (found !== -1 && !isNaN(found)) return found;
          }
        }
        return -1;
      }

      function getPlayerRealCg(bodyTxt) {
        var st = getState();
        if (st && st.run && st.run.nhanVat && typeof st.run.nhanVat.canhGioi === 'number') {
          return st.run.nhanVat.canhGioi;
        }
        if (/Hóa Thần/i.test(bodyTxt)) return 5;
        if (/Nguyên Anh/i.test(bodyTxt)) return 4;
        if (/Kết Đan|Kim Đan/i.test(bodyTxt)) return 3;
        if (/Trúc Cơ/i.test(bodyTxt)) return 2;
        if (/Luyện Khí/i.test(bodyTxt)) return 1;
        return 0;
      }
            setInterval(function () {
        try {
          var bodyTxt = (document.body && document.body.innerText) || '';
          if (!bodyTxt) return;
          if (bodyTxt.indexOf('thu thần thông') !== -1) {
            var bThu = Array.from(document.querySelectorAll('button')).find(function (b) { return b.textContent && b.textContent.indexOf('thu thần thông') !== -1; });
            if (bThu) bThu.click();
          }
          if (bodyTxt.indexOf('thành hạng ') !== -1) {
            var dsMe = bodyTxt.match(/Mẻ\s+\d+\s+thành\s+hạng\s+(Hạ|Trung|Thượng|Cực)[^\n]*/g) || [];
            var sigMe = dsMe.join('|');
            if (sigMe && sigMe !== window.__TD_LAST_DAN_SIG) {
              window.__TD_LAST_DAN_SIG = sigMe;
              if (getKv().id === 'dan_thanh') {
                dsMe.forEach(function (dong) {
                  var mH = dong.match(/thành\s+hạng\s+(Hạ|Trung|Thượng|Cực)/);
                  if (mH) tt.game.modAction(MOD_ID, 'dan_tu_linh_ngo', { hang: mH[1] });
                });
              }
            }
          } else if (window.__TD_LAST_DAN_SIG) {
            window.__TD_LAST_DAN_SIG = '';
          }
          var stNow = getState(), runNow = stNow && stNow.run, nvNow = runNow && runNow.nhanVat;
          var tkNow = (nvNow && nvNow.gioiTinh === 'nu' && runNow.modData && runNow.modData[MOD_ID] && runNow.modData[MOD_ID].thaiKy) || null;
          var barTk = document.getElementById('td-thai-ky-bar');
          if (tkNow) {
            if (!barTk && document.body) {
              barTk = el('div', 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:2147482250;display:flex;align-items:center;gap:8px;padding:7px 12px;background:rgba(122,31,26,0.96);color:#fef2f2;border:2px solid #facc15;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.45);font-size:12px;font-weight:700;white-space:nowrap;');
              barTk.id = 'td-thai-ky-bar';
              var lblTk = el('span', '', ''); lblTk.id = 'td-thai-ky-lbl';
              var btnTk = el('button', 'padding:4px 10px;border:none;border-radius:999px;background:#facc15;color:#450a0a;font-weight:700;font-size:11.5px;cursor:pointer;', '+1 Tháng');
              btnTk.type = 'button';
              btnTk.onclick = function () { tt.game.modAction(MOD_ID, 'duong_thai_thang', {}); };
              barTk.append(lblTk, btnTk);
              document.body.appendChild(barTk);
            }
            var lEl = document.getElementById('td-thai-ky-lbl');
            if (lEl) lEl.textContent = '🤰 Dưỡng thai (' + (tkNow.thang || 1) + '/10 tháng)';
            if (runNow.tran && !runNow._tdThaiThoatTran) {
              runNow._tdThaiThoatTran = true;
              tt.game.modAction(MOD_ID, 'thien_uy_doa_lui', {});
              toast('🛡 Ngọc bội hộ thân của ' + (tkNow.tenCha || 'đạo lữ') + ' phát sáng, hộ tống nàng thoát khỏi nguy hiểm!');
            } else if (!runNow.tran && runNow._tdThaiThoatTran) {
              runNow._tdThaiThoatTran = false;
            }
            document.querySelectorAll('button').forEach(function (b) {
              if (b.closest && (b.closest('#td-thai-ky-bar') || b === WIN || (WIN && WIN.contains(b)))) return;
              var t = (b.textContent || '').trim();
              if (/^(Bế quan|Tu luyện|Đột phá|Khiêu chiến|Tấn công|Đánh|Luận bàn|Tỷ thí|Đoạt)/i.test(t) && !b.dataset.tdThaiLock) {
                b.dataset.tdThaiLock = '1'; b.style.opacity = '0.45';
                b.addEventListener('click', function (ev) {
                  var sCheck = getState(), rCheck = sCheck && sCheck.run;
                  if (rCheck && rCheck.modData && rCheck.modData[MOD_ID] && rCheck.modData[MOD_ID].thaiKy) {
                    ev.stopImmediatePropagation(); ev.preventDefault();
                    toast('🤰 Đang trong thai kỳ, không thể Bế quan, Tu luyện hay Chiến đấu!');
                  }
                }, true);
              }
            });
          } else if (barTk) {
            barTk.remove();
          }
          
          if (bodyTxt.indexOf('Kết lượt') !== -1 || bodyTxt.indexOf('Thoát thân') !== -1) {
            victoryProcessed = false;
            var lines = bodyTxt.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
            for (var i = 0; i < lines.length; i++) {
              if (lines[i].indexOf('Khí huyết') === 0 && i > 0) {
                var candidateName = lines[i - 1];
                var cg = lookupEnemyCgByName(candidateName);
                if (cg !== -1) {
                  cachedBattleEnemy = { name: candidateName, cg: cg };
                  break;
                }
              }
            }
            return;
          }

          var hasVictory = /Đắc thắng|Thắng hiểm|Đại thắng|Toàn thắng|Thắng lợi|Chiến thắng|Đánh bại\s+/i.test(bodyTxt) && bodyTxt.indexOf('Tiếp tục') !== -1;

          if (hasVictory && !victoryProcessed) {
            victoryProcessed = true;

            var eName = cachedBattleEnemy ? cachedBattleEnemy.name : '';
            var eCg = cachedBattleEnemy ? cachedBattleEnemy.cg : -1;
            cachedBattleEnemy = null;

            if (eCg === -1) {
              var m1 = bodyTxt.match(/Đánh bại\s+([^.\n]+)/i);
              var m2 = bodyTxt.match(/([^\n]+?)\s+gục xuống\./i);
              eName = (m1 && m1[1]) || (m2 && m2[1]) || 'đối thủ';
              eCg = lookupEnemyCgByName(eName);
            }

            var pCg = getPlayerRealCg(bodyTxt);
            if (eCg === -1) eCg = pCg;

            var diff = eCg - pCg;
            var gain = Math.max(0, 10 + diff * 10);
                        if (gain <= 0) {
              toast('⚔ ' + eName + ' (' + (TEN_CG[eCg] || ('CG ' + eCg)) + ') thấp hơn ' + (TEN_CG[pCg] || ('CG ' + pCg)) + ', Tam Bảo không tăng linh tính.');
              return;
            }

                        var st = getState();
            var d = getData();
            var liveTb = (st && st.run && st.run.modData && st.run.modData[MOD_ID] && st.run.modData[MOD_ID].tb) || d.tb;
            if (!liveTb) liveTb = { kiem: { pham: 1, exp: 0, lost: false }, giap: { pham: 1, exp: 0, lost: false }, cp: { pham: 1, exp: 0, lost: false } };

            var msgs = [];
            [['kiem', 'Ma Kiếm'], ['giap', 'Long Lân Giáp'], ['cp', 'Ma Điển']].forEach(function (x) {
              var o = liveTb[x[0]];
              if (!o || typeof o !== 'object') o = { pham: 1, exp: 0, lost: false, anKy: false };
              var curPham = Number(o.pham) || 1;
              var curExp = Number(o.exp) || 0;
              if (!o.lost && curPham < 8 && curExp < 100) {
                o.pham = curPham;
                o.exp = Math.min(100, curExp + gain);
                liveTb[x[0]] = o;
                d.tb[x[0]] = Object.assign({}, o);
                msgs.push(x[1] + ' (+' + gain + '% → ' + o.exp + '%)');
              }
            });

            if (st && st.run) {
              if (!st.run.modData) st.run.modData = {};
              if (!st.run.modData[MOD_ID]) st.run.modData[MOD_ID] = {};
              st.run.modData[MOD_ID].tb = JSON.parse(JSON.stringify(liveTb));
            }
            window.__TD_TB_STATE = JSON.parse(JSON.stringify(liveTb));
            try {
              var extKey = 'mod:' + MOD_ID + ':ext_data';
              var ext = JSON.parse(localStorage.getItem(extKey) || '{}') || {};
              ext.tb = JSON.parse(JSON.stringify(liveTb));
              localStorage.setItem(extKey, JSON.stringify(ext));
              localStorage.setItem('mod:' + MOD_ID + ':data', JSON.stringify(d));
            } catch (_) {}

            if (msgs.length) {
              toast('⚔ Tam Bảo lĩnh ngộ: ' + msgs.join(' · '));
            } else {
              toast('⚔ Tam Bảo đã đạt 100% linh tính, hãy Độ Kiếp Thăng Phẩm!');
            }

          } else if (!hasVictory) {
            victoryProcessed = false;
          }
        } catch (_) {}
      }, 350);
      
                  tt.on('timePass', function (ev) {
        var st = getState(), nam = Math.floor((ev && ev.year) || (st && st.run && st.run.nam) || 0);
        if (!nam || st.run._tdNamBaoKho === nam) return;
        st.run._tdNamBaoKho = nam;
        var soNam = Math.min(15, Math.max(1, Math.floor((ev && ev.years) || 1)));
        for (var i = 0; i < soNam; i++) {
          tt.game.modAction(MOD_ID, 'thu_hoach_bao_kho', { auto: true });
          tt.game.modAction(MOD_ID, 'npc_doi_do_bao_kho', {});
        }
      });
      
      setTimeout(function () { checkGitHubUpdate(false); }, 3000);
      safe(function () { mod.log('Đã nạp siêu mod Thiên Đạo : Vạn Pháp Quy Tông v' + MOD_VER); });
    }
  });
})();

// === MÔ-ĐUN MỞ RỘNG HUD RIÊNG + NÚT NỔI (PHẦN 1/4) ===
(function () {
  'use strict';
  if (window.__TD_EXT_LOADED) return;
  window.__TD_EXT_LOADED = true;

    var EXT_ID = 'thien_dao_van_phap_quy_tong_ext';
  var MOD_ID = 'thien_dao_van_phap_quy_tong_core';
  var KIEM_ID = 'item.thien_dao_van_phap_quy_tong_kiem';
  var GIAP_ID = 'item.thien_dao_van_phap_quy_tong_giap';
  var CP_ID = 'item.thien_dao_van_phap_quy_tong_cong_phap';
  var KEY_TO_TEN = { kiem: 'Huyết Ngục Ma Kiếm', giap: 'Hoàng Kim Long Lân Giáp', cp: 'Tử Viêm Ma Điển' };
  var PHAM_NAMES = ['', 'Phàm phẩm', 'Hoàng phẩm', 'Huyền phẩm', 'Địa phẩm', 'Thiên phẩm', 'Tiên phẩm', 'Thần phẩm', 'Nghịch Thiên'];
  var LS_LUAN_HOI = 'mod:' + MOD_ID + ':luan_hoi';
  var LS_EXT_CFG = 'mod:' + EXT_ID + ':cfg';

  var EXT_CFG = Object.assign({ tab: 'tb', fabPos: null }, (function () {
    try { return JSON.parse(localStorage.getItem(LS_EXT_CFG) || '{}'); } catch (_) { return {}; }
  })());
  function saveExtCfg() { try { localStorage.setItem(LS_EXT_CFG, JSON.stringify(EXT_CFG)); } catch (_) {} }

  var DAO_CHUONG_INFO = {
    'chuong.sat': { ten: 'Sát Chướng', suKien: 'Hành hiệp cứu người tại Thành/Trấn, bái kiến Ẩn sĩ hoặc tĩnh tâm bế quan giảm sát khí.' },
    'chuong.tham': { ten: 'Tham Chướng', suKien: 'Tán tài bố thí tại Phường thị, tặng bảo vật cho đạo lữ/đồng đạo hoặc du lịch nhân gian.' },
    'chuong.tinh': { ten: 'Tình Chướng', suKien: 'Cùng Đạo lữ tâm sự luận đạo, kết duyên song tu hoặc thăm viếng cố nhân.' },
    'chuong.danh': { ten: 'Danh Chướng', suKien: 'Ẩn cư nơi Thôn xóm/Ẩn sĩ, từ bỏ hư danh hoặc du phương hành tẩu không màng thế sự.' },
    'chuong.nga': { ten: 'Ngã Chướng', suKien: 'Khiêu chiến cường địch tại Bí cảnh/Di tích, luận đạo cùng cao nhân để thấy trời cao.' },
    'chuong.tran': { ten: 'Trần Chướng', suKien: 'Du phương khắp các vùng đất mới (Bí cảnh, Di tích, Đại tông) để mở rộng tầm mắt.' },
    'chuong.tu': { ten: 'Tử Chướng', suKien: 'Xông pha Bí cảnh sinh tử, luyện đan dưỡng thọ hoặc tìm Ẩn sĩ cầu đạo trường sinh.' },
    'chuong.tri_kien': { ten: 'Tri Kiến Chướng', suKien: 'Bế quan tham ngộ tinh hoa công pháp đã học, hợp nhất sở học thành một đạo.' }
  };

  var TEN_NUOC = { ung: 'Đại Ung (Triều Cơ)', thinh: 'Thịnh Quốc (Triều Thẩm)', luong: 'Lương Quốc (Triều Thạch)', viem: 'Viêm Quốc (Triều Chúc)', minh: 'Bắc Minh (Triều Hàn)' };
  var HE_CFG = [
    { id: 'kim', ten: 'Kim' }, { id: 'moc', ten: 'Mộc' }, { id: 'thuy', ten: 'Thủy' },
    { id: 'hoa', ten: 'Hỏa' }, { id: 'tho', ten: 'Thổ' }, { id: 'bang', ten: 'Băng' },
    { id: 'loi', ten: 'Lôi' }, { id: 'phong', ten: 'Phong' }, { id: 'am', ten: 'Ám' },
    { id: 'vo_sac', ten: 'Vô sắc' }
  ];
  var DAO_THONG_CFG = [
    { id: 'tat_ca', ten: 'Tất cả' }, { id: 'hop_tc', ten: '☯ Hợp Thể Chất' }, { id: 'thuat', ten: 'Thuật pháp' },
    { id: 'kiem', ten: 'Kiếm tu', tags: ['kiem'] }, { id: 'the', ten: 'Thể tu', tags: ['the'] },
    { id: 'dan', ten: 'Đan/Độc tu', tags: ['dan', 'doc'] }, { id: 'khi_phu', ten: 'Khí/Phù/Trận', tags: ['khi', 'phu', 'tran'] },
    { id: 'am_phat', ten: 'Âm/Phật tu', tags: ['am', 'phat'] },
    { id: 'ta_linh', ten: 'Ngự linh/Ma/Quỷ', tags: ['ngu_linh', 'ma', 'quy', 'thi', 'hop_hoan', 'am_sat', 'liem_tuc'] }
  ];
  var THE_CHAT_GOI_Y = {
    'the_chat.kiem_cot': { ten: 'Kiếm cốt', he: ['kim'], tags: ['kiem'], loiKhuyen: 'Xương sống thẳng như kiếm, uy lực Kiếm +25%, kinh mạch dài hẹp: ưu tiên Kiếm quyết & Phi kiếm.' },
    'the_chat.cuu_am': { ten: 'Cửu Âm tuyệt mạch', he: ['bang', 'thuy'], tags: [], loiKhuyen: 'Âm khí tụ 9 mạch, uy lực Băng +25%, ép băng +30%: chuyên tu Thuật pháp & Pháp khí hệ Băng.' },
    'the_chat.liet_duong': { ten: 'Liệt Dương thể', he: ['hoa'], tags: ['hoa_phap', 'dan'], loiKhuyen: 'Dương khí rực cháy, uy lực Hỏa +25%: chuyên tu Hỏa pháp, tránh tà/ma công kẻo phản phệ nặng.' },
    'the_chat.cuu_u': { ten: 'Cửu U thể', he: ['am'], tags: ['am_sat', 'quy'], loiKhuyen: 'Thần âm đoạt sinh +50%, uy lực Ám +25%: chuyên tu Ám thuật & Đao/Kiếm hệ Ám, tránh Lôi/Hỏa.' },
    'the_chat.van_doc': { ten: 'Vạn Độc thể', he: ['moc', 'thuy'], tags: ['doc'], loiKhuyen: 'Độc uy lực +30%, độc dưỡng thân +30%: chuyên tu Độc công, giảm phụ thuộc đan dược hồi phục.' },
    'the_chat.bach_thao': { ten: 'Bách Thảo thể', he: ['moc', 'hoa'], tags: ['dan'], loiKhuyen: 'Đan hồi trong trận +50%, kháng dược +30%: lý tưởng đi đường Đan tu & Dược tu.' },
    'the_chat.thiet_cot': { ten: 'Thiết cốt', he: ['tho', 'kim'], tags: ['the'], loiKhuyen: 'Thể uy lực +15%, khí huyết +30%, kinh mạch rộng ít khiếu: ưu tiên Quyền/Thân pháp Thể tu.' },
    'the_chat.hoang_co': { ten: 'Hoang Cổ thánh thể', he: ['tho', 'kim', 'vo_sac'], tags: ['the'], loiKhuyen: 'Kinh mạch rộng như sông, khí huyết +50%: tu luyện chậm nhưng đại thành vô địch về Thể tu.' },
    'the_chat.huyen_vu': { ten: 'Huyền Vũ thể', he: ['thuy', 'tho'], tags: ['the', 'tran'], loiKhuyen: 'Hộ thể +10%, khí huyết +40%, kháng phản phệ: hợp Thể tu thủ vững hoặc Trận tu.' },
    'the_chat.am_hon': { ten: 'Âm Hồn thể', he: ['am', 'thuy', 'bang'], tags: ['ngu_linh', 'quy', 'thi'], loiKhuyen: 'Hồn phách nặng, nhiều huyệt khiếu: nuôi Thi/Khôi/Quỷ hồn tốn ít ngự lực, hợp Ngự linh tu.' },
    'the_chat.huyet_giao': { ten: 'Giao huyết', he: ['thuy', 'bang'], tags: ['tran'], loiKhuyen: 'Uy lực Thủy +15%, hợp Thủy/Băng thuật và Trận pháp.' },
    'the_chat.huyet_bang': { ten: 'Bằng huyết', he: ['bang', 'phong'], tags: ['the'], loiKhuyen: 'Uy lực Băng +15%, thân pháp nhanh: hợp Băng pháp kết hợp Phong thân pháp.' },
    'the_chat.huyet_ho': { ten: 'Hồ huyết', he: ['am', 'hoa'], tags: ['hop_hoan', 'phu'], loiKhuyen: 'Uy lực Ám +15%, thần thức & thân pháp cao: hợp Ám thuật, Hợp Hoan hoặc Phù tu.' },
    'the_chat.thien_dao_van_phap_quy_tong_vo_cau': { ten: 'Vô Cấu Linh Thể', he: ['kim', 'moc', 'thuy', 'hoa', 'tho', 'bang', 'loi', 'phong', 'am'], tags: [], loiKhuyen: 'Thanh tịnh vô cấu, kháng tâm ma +20%, thông suốt 4 hướng: dung hợp mọi hệ linh căn.' },
    'the_chat.thien_dao_van_phap_quy_tong_hon_don': { ten: 'Hỗn Độn Thần Thể', he: ['kim', 'moc', 'thuy', 'hoa', 'tho', 'bang', 'loi', 'phong', 'am', 'vo_sac'], tags: [], loiKhuyen: 'Bản nguyên Hỗn Độn, uy lực cả 9 hệ +15%, lưới 11×11: kiêm tu vạn pháp & thần thông bậc cao.' }
  };

  function safe(fn, fb) { try { return fn(); } catch (_) { return fb; } }
  function extData(ctx) {
    var r = ctx && ctx.run;
    if (!r) return {};
    if (!r.modData) r.modData = {};
    if (!r.modData[MOD_ID]) r.modData[MOD_ID] = {};
    var d = r.modData[MOD_ID];
    if (!d.tb) d.tb = { kiem: { pham: 1, exp: 0, lost: false }, giap: { pham: 1, exp: 0, lost: false }, cp: { pham: 1, exp: 0, lost: false } };
    if (!d.thanhVien) d.thanhVien = {};
    if (!d.guards) d.guards = {};
    if (!Array.isArray(d.disciples)) d.disciples = [];
    if (!Array.isArray(d.petSlots)) d.petSlots = [];
    return d;
  }

    var BC_TEN = { am_thanh: 'Âm Thành', thien_co_cac: 'Thiên Cơ Các', huyet_tri: 'Huyết Trì', hong_hoang_coc: 'Hồng Hoang Cốc', han_bang_dong: 'Hàn Băng Động', thien_loi_tri: 'Thiên Lôi Trì', thu_luyen_thap: 'Thử Luyện Tháp', thuong_hai_thien_cung: 'Thượng Hải Thiên Cung', trieu_khu: 'Triều Khư', van_duoc_vien: 'Vạn Dược Viên', van_thu_coc: 'Vạn Thú Cốc', co_tu_dong_phu: 'Cổ Tu Động Phủ', vuong_lang: 'Vương Lăng' };
    var HUONG_TU_27 = [
    { id: 'kiem', ten: '★ Kiếm Tu (Chính Đạo)', pham: 'thien', he: ['kim'], tc: 'the_chat.kiem_cot', kv: 'Kiếm Tâm Thông Minh', tags: ['kiem'], tong: 'Thanh Vân Kiếm Tông (Đại Ung) · Mộ Dung Gia', loi: 'Dồn sát thương bạo kích, phá thuẫn kết liễu nhanh; rất dễ làm quen cho tân thủ.' },
    { id: 'the', ten: '★ Thể Tu (Chính Đạo)', pham: 'song', he: ['tho', 'kim'], tc: 'the_chat.hoang_co', kv: 'Trường Sinh Bất Lão', tags: ['the'], tong: 'Huyền Vũ Môn (Bắc Minh) · Thử Luyện Tháp', loi: 'Khí huyết siêu dày, hồi phục bền bỉ, ít tử nạn khi vượt cấp thám hiểm bí cảnh.' },
    { id: 'dan', ten: '★ Đan Tu (Chính Đạo)', pham: 'song', he: ['moc', 'hoa'], tc: 'the_chat.bach_thao', kv: 'Đan Đạo Chí Tôn', tags: ['dan'], tong: 'Đan Hà Cốc (Thịnh Quốc) · Vạn Dược Viên', loi: 'Luyện đan hồi phục & phá cảnh tự cung tự cấp, tăng chỉ số bản nguyên qua từng mẻ đan.' },
    { id: 'hoa_phap', ten: '★ Hỏa Tu (Ngũ Hành)', pham: 'thien', he: ['hoa'], tc: 'the_chat.liet_duong', kv: 'Ngộ Tính Nghịch Thiên', tags: ['hoa_phap'], tong: 'Đan Hà Cốc (Thịnh Quốc) · Phượng Thị (Bắc Minh)', loi: 'Bùng nổ hỏa sát & thiêu đốt diện rộng, kết hợp luyện đan cực kỳ thuận lợi.' },
    { id: 'phat', ten: 'Phật Tu (Chính Đạo)', pham: 'song', he: ['kim', 'tho'], tc: 'the_chat.thien_dao_van_phap_quy_tong_vo_cau', kv: 'Vạn Pháp Bất Xâm', tags: ['phat'], tong: 'Kim Cương Tự (Viêm Quốc)', loi: 'Phòng ngự kim cang, kháng tâm ma & khắc chế tuyệt đối Ma, Thi, Quỷ đạo.' },
    { id: 'am', ten: 'Nhạc Tu (Chính Đạo)', pham: 'song', he: ['phong', 'thuy'], tc: 'the_chat.thien_dao_van_phap_quy_tong_vo_cau', kv: 'Thiên Luân Chi Nhãn', tags: ['am'], tong: 'Thúy Hạc Tông (Đại Ung) · Phường thị lớn', loi: 'Dùng âm luật khống chế diện rộng và đánh chuỗi liên hoàn.' },
    { id: 'nho', ten: 'Nho Tu (Chính Đạo)', pham: 'song', he: ['kim', 'moc'], tc: 'the_chat.thien_dao_van_phap_quy_tong_vo_cau', kv: 'Ngộ Tính Nghịch Thiên', tags: ['nho'], tong: 'Lý Thị & Hoàng Phủ Gia (Đại Ung)', loi: 'Hạo nhiên chính khí khống chế và áp chế toàn bộ tà tu.' },
    { id: 'khi', ten: 'Khí Tu (Chính Đạo)', pham: 'song', he: ['hoa', 'kim'], tc: 'the_chat.thiet_cot', kv: 'Thiên Công Thần Tượng', tags: ['khi'], tong: 'Thiên Cơ Các · Thái Dương Tông (Viêm Quốc)', loi: 'Tự rèn thần binh & tế luyện bản mệnh pháp bảo dồn sát thương.' },
    { id: 'phu', ten: 'Phù Tu (Chính Đạo)', pham: 'song', he: ['loi', 'hoa'], tc: 'the_chat.huyet_ho', kv: 'Thiên Công Thần Tượng', tags: ['phu'], tong: 'Tiên Ngọc Tông (Viêm Quốc) · Gia Cát Gia', loi: 'Tế phù tạo thuẫn dày và oanh tạc linh phù không tốn chân nguyên.' },
    { id: 'tran', ten: 'Trận Tu (Chính Đạo)', pham: 'song', he: ['thuy', 'tho'], tc: 'the_chat.huyen_vu', kv: 'Hỗn Nguyên Đạo Thai', tags: ['tran'], tong: 'Huyền Vũ Môn (Bắc Minh) · Thiên Cơ Các', loi: 'Bày trận khống chế toàn trường, kháng hiệu ứng và giải cấm chế bí cảnh.' },
    { id: 'ngu_thu', ten: 'Ngự Thú Sư (Chính Đạo)', pham: 'song', he: ['moc', 'tho'], tc: 'the_chat.am_hon', kv: 'Thiên Mệnh Chi Tử', tags: ['ngu_thu', 'ngu_linh'], tong: 'Tịch Long Tông (Lương Quốc) · Vạn Thú Cốc', loi: 'Nuôi dưỡng linh thú hợp kích, chia sẻ sát thương và thám hiểm thu tài nguyên.' },
    { id: 'khoi_loi', ten: 'Khôi Lỗi Sư (Chính Đạo)', pham: 'song', he: ['tho', 'kim'], tc: 'the_chat.thiet_cot', kv: 'Thiên Công Thần Tượng', tags: ['khoi_loi', 'ngu_linh'], tong: 'Tiên Đạo Khôi Tông (Bắc Minh) · Thiên Cơ Các', loi: 'Chế tạo cơ quan khôi lỗi đỡ đòn tuyến đầu và xả hỏa lực phụ trợ.' },
    { id: 'kim_phap', ten: 'Kim Tu (Ngũ Hành)', pham: 'thien', he: ['kim'], tc: 'the_chat.kiem_cot', kv: 'Kiếm Tâm Thông Minh', tags: ['kim_phap'], tong: 'Thanh Vân Tông (Đại Ung) · Thái Dương Tông', loi: 'Sát phạt sắc bén, xuyên giáp và kết liễu mục tiêu thấp máu.' },
    { id: 'moc_phap', ten: 'Mộc Tu (Ngũ Hành)', pham: 'thien', he: ['moc'], tc: 'the_chat.bach_thao', kv: 'Trường Sinh Bất Lão', tags: ['moc_phap'], tong: 'Đan Hà Cốc (Thịnh Quốc) · Vạn Dược Viên', loi: 'Sinh sinh bất tức, hồi phục liên tục và rút sinh lực đối thủ.' },
    { id: 'thuy_phap', ten: 'Thủy Tu (Ngũ Hành)', pham: 'thien', he: ['thuy'], tc: 'the_chat.huyet_giao', kv: 'Hỗn Nguyên Đạo Thai', tags: ['thuy_phap'], tong: 'Nam Cung Gia (Đại Ung) · Triều Khư Thủy Cung', loi: 'Lấy nhu thắng cương, giảm tốc địch và duy trì linh lực dồi dào.' },
    { id: 'tho_phap', ten: 'Thổ Tu (Ngũ Hành)', pham: 'thien', he: ['tho'], tc: 'the_chat.huyen_vu', kv: 'Vạn Pháp Bất Xâm', tags: ['tho_phap'], tong: 'Huyền Vũ Môn (Bắc Minh) · Hạ Hầu Gia', loi: 'Giáp dày khiên chắc, phản sát thương và trụ vững mọi đòn bạo kích.' },
    { id: 'loi_phap', ten: 'Lôi Tu (Biến Dị)', pham: 'bien_di', he: ['loi'], tc: 'the_chat.thien_dao_van_phap_quy_tong_hon_don', kv: 'Thiên Mệnh Chi Tử', tags: ['loi_phap'], tong: 'Bí cảnh Thiên Lôi Trì · Phường thị cao cấp', loi: 'Thiên lôi cuồng bạo, gây tê liệt và khắc chế mạnh Thi, Quỷ.' },
    { id: 'bang_phap', ten: 'Băng Tu (Biến Dị)', pham: 'bien_di', he: ['bang'], tc: 'the_chat.cuu_am', kv: 'Ngộ Tính Nghịch Thiên', tags: ['bang_phap'], tong: 'Bí cảnh Hàn Băng Động · Đông Phương Gia', loi: 'Đóng băng khống chế lượt đánh, dồn sát thương lên mục tiêu bị đóng băng.' },
    { id: 'phong_phap', ten: 'Phong Tu (Biến Dị)', pham: 'bien_di', he: ['phong'], tc: 'the_chat.huyet_bang', kv: 'Thiên Luân Chi Nhãn', tags: ['phong_phap'], tong: 'Ngân Hạc Tông (Bắc Minh) · Phượng Dực Tông', loi: 'Tốc độ xuất chiêu cực cao, né tránh linh hoạt và gây chảy máu.' },
    { id: 'ma', ten: 'Ma Tu (Tà Đạo)', pham: 'song', he: ['am', 'hoa'], tc: 'the_chat.cuu_u', kv: 'Thiên Luân Chi Nhãn', tags: ['ma'], tong: 'Huyết Sát Tông (Lương Quốc) · Quỷ Thị', loi: 'Bạo phát ma công cực hạn, đánh đổi tâm ma để lấy sát thương hủy diệt.' },
    { id: 'ma_huyet', ten: 'Huyết Tu (Tà Đạo)', pham: 'song', he: ['am', 'thuy'], tc: 'the_chat.cuu_u', kv: 'Trường Sinh Bất Lão', tags: ['ma_huyet', 'ma'], tong: 'Huyết Sát Tông (Lương Quốc) · Bí cảnh Huyết Trì', loi: 'Hút máu hồi phục trực tiếp qua đòn đánh, càng đánh càng hăng.' },
    { id: 'thi', ten: 'Thi Tu (Tà Đạo)', pham: 'song', he: ['am', 'tho'], tc: 'the_chat.am_hon', kv: 'Vạn Pháp Bất Xâm', tags: ['thi', 'ngu_linh'], tong: 'U Chung Phái (Đại Ung) · Bí cảnh Âm Thành', loi: 'Luyện hóa cương thi kim giáp bất hoại làm lá chắn thép.' },
    { id: 'quy', ten: 'Quỷ Tu (Tà Đạo)', pham: 'song', he: ['am', 'bang'], tc: 'the_chat.am_hon', kv: 'Thiên Luân Chi Nhãn', tags: ['quy', 'ngu_linh'], tong: 'Cửu Cốt Tông (Viêm Quốc) · Bí cảnh Âm Thành', loi: 'Triệu hồi oán linh quấy nhiễu thần thức và rút cạn linh lực địch.' },
    { id: 'doc', ten: 'Độc Tu (Tà Đạo)', pham: 'song', he: ['moc', 'am'], tc: 'the_chat.van_doc', kv: 'Đan Đạo Chí Tôn', tags: ['doc'], tong: 'Tử Liên Tông (Lương Quốc) · Quỷ Thị', loi: 'Gieo kịch độc & nuôi cổ trùng bào mòn sinh lực bất chấp giáp dày.' },
    { id: 'hop_hoan', ten: 'Hợp Hoan Tu (Tà Đạo)', pham: 'song', he: ['am', 'hoa'], tc: 'the_chat.huyet_ho', kv: 'Thiên Mệnh Chi Tử', tags: ['hop_hoan'], tong: 'Thái Chung Phái (Thịnh Quốc) · Quỷ Thị', loi: 'Mị hoặc khống chế tâm trí và song tu tăng tiến tu vi thần tốc.' },
    { id: 'am_phap', ten: 'Ám Tu (Tà Đạo)', pham: 'bien_di', he: ['am'], tc: 'the_chat.cuu_u', kv: 'Thiên Luân Chi Nhãn', tags: ['am_phap'], tong: 'Bí cảnh Âm Thành · Quỷ Thị Tà Đạo', loi: 'Thôn phệ sinh lực trong bóng tối, khắc chế ngược Phật tu và Lôi tu.' },
    { id: 'am_sat', ten: 'Thích Khách (Ẩn Mật)', pham: 'bien_di', he: ['phong', 'am'], tc: 'the_chat.cuu_u', kv: 'Thiên Luân Chi Nhãn', tags: ['am_sat', 'liem_tuc'], loi: 'Liễm tức ẩn hình, bạo kích chí mạng ngay hiệp đầu kết liễu mục tiêu.' }
  ];

  var _ENC_CACHE = null;
  function timSuKienRoi(tt, it) {
    if (!tt || !tt.content || !tt.content.encounters || !it || !it.id) return '';
    if (!_ENC_CACHE) {
      var raw = tt.content.encounters;
      _ENC_CACHE = typeof raw.values === 'function' ? Array.from(raw.values()) : Object.values(raw);
    }
    var hits = [];
    for (var i = 0; i < _ENC_CACHE.length && hits.length < 2; i++) {
      var ev = _ENC_CACHE[i];
      if (!ev || !ev.ten) continue;
      if (JSON.stringify(ev).indexOf('"' + it.id + '"') !== -1) {
        var bcs = (ev.tags && Array.isArray(ev.tags.bi_canh)) ? ev.tags.bi_canh.map(function (b) { return BC_TEN[b] || b; }).join('/') : '';
        hits.push('[' + ev.ten + ']' + (bcs ? ' (Bí cảnh ' + bcs + ')' : ''));
      }
    }
    return hits.join(', ');
  }
  function giaiMaNguonGoc(it, run, tt) {
    var skChinhXac = timSuKienRoi(tt, it);
    if (skChinhXac) return 'Sự kiện rơi trực tiếp: ' + skChinhXac;
    var ov = (run && run.factionOverlay) || {};
    var tags = Array.isArray(it.tag) ? it.tag : String(it.tag || '').split('|').filter(Boolean);
    var thuoc = String(it.thuoc || '');
    if (tags.indexOf('di_bao') >= 0) return 'Di bảo Thượng Cổ / Kỳ ngộ du phương' + (it.goi_y ? ' (' + it.goi_y + ')' : '');
    if (tags.indexOf('rieng_bi_canh') >= 0) {
      var f = String(it._file || ''), key = Object.keys(BC_TEN).find(function (k) { return f.indexOf(k) >= 0; });
      return key ? ('Rương / Quái tinh anh trong Bí cảnh ' + BC_TEN[key]) : 'Rơi ngẫu nhiên tại Bí cảnh khám phá';
    }
    if (thuoc.indexOf('tong_mon:') === 0) {
      var p = thuoc.split(':'), nuoc = TEN_NUOC[p[1]] || p[1];
      var loai = p[2] === 'dai_tong_mon' ? 'Đại Tông Môn' : (p[2] === 'gia_toc' ? 'Gia tộc tu tiên' : 'Tông môn');
      var timTen = Object.values(ov).find(function (x) { return x && x.name && (x.kind === 'sect' || x.kind === 'clan') && String(x.id || '').indexOf(p[1]) >= 0; });
      return loai + ' tại ' + nuoc + (timTen ? ' (gợi ý: ' + timTen.name + ')' : '');
    }
    return 'Phường thị tu sĩ · Tông môn bản địa · Kỳ ngộ du phương';
  }

    // === KHỐI 2A: ĐỘ KIẾP TAM BẢO & LUÂN HỒI ẤN ===
    function registerAllExtActions(tt, mod) {
    function ghiSuKienTrongDai(run, loai, loiVan) {
      if (!run) return;
      if (!run.modData) run.modData = {};
      if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
      var d = run.modData[MOD_ID], yr = Math.floor(run.nam || 1000);
      if (!Array.isArray(d.suKienTrongDai)) d.suKienTrongDai = [];
      d.suKienTrongDai.unshift({ nam: yr, loai: loai || 'tong_mon', text: loiVan });
      if (d.suKienTrongDai.length > 45) d.suKienTrongDai.length = 45;
      if (Array.isArray(run.nhatKy)) run.nhatKy.push({ nam: yr, text: loiVan });
    }

    mod.addAction('bat_dau_do_kiep_tb', function (ctx, args) {
      var d = extData(ctx), nv = ctx.run && ctx.run.nhanVat, o = d.tb[args.key];
      if (!nv || !o || o.lost || o.pham >= 8 || o.exp < 100) return 'khong_tick';
      var phamMoi = o.pham + 1;
      var maxHp = Math.max(100, Number(nv.khiHuyetToiDa || nv.khiHuyet || 100));
      var baseDmg = Math.round(maxHp * (0.28 + phamMoi * 0.06));
      d.doKiep = {
        key: args.key, ten: KEY_TO_TEN[args.key], phamMoi: phamMoi, dao: 1,
        hp: maxHp, maxHp: maxHp, dmg: [baseDmg, Math.round(baseDmg * 1.35), Math.round(baseDmg * 1.8)],
        tran: false, dan: 0, danLinh: false, dotTho: false, log: ['Lôi vân tụ hội! Chuẩn bị đón Đạo Lôi Kiếp thứ 1...']
      };
      return 'khong_tick';
    });

    mod.addAction('hanh_dong_do_kiep_tb', function (ctx, args) {
      var d = extData(ctx), nv = ctx.run && ctx.run.nhanVat, dk = d.doKiep;
      if (!nv || !dk) return 'khong_tick';
      var act = args.act;
      if (act === 'tran' && !dk.tran) {
        var phi = dk.phamMoi * 500;
        if ((nv.linhThach || 0) < phi) { tt.ui.toast('Cần ' + phi + ' LT bày trận!'); return 'khong_tick'; }
        nv.linhThach -= phi; dk.tran = true; dk.log.push('✦ Bày Tụ Linh Hộ Pháp Trận (-25% sát thương lôi kiếp).');
      } else if (act === 'dan' && dk.dan < 2) {
        dk.dan++; dk.hp = Math.min(dk.maxHp, dk.hp + Math.round(dk.maxHp * 0.3));
        dk.log.push('✦ Nuốt Thánh Linh Đan, hồi phục 30% khí huyết!');
      } else if (act === 'dan_linh' && !dk.danLinh) {
        dk.danLinh = true; dk.log.push('✦ Dẫn địa mạch linh khí hộ thân (-20% sát thương đạo kế).');
      } else if (act === 'dot_tho' && !dk.dotTho) {
        var thoMat = dk.phamMoi * 5;
        nv.thoNguyen = Math.max(1, (nv.thoNguyen || 80) - thoMat); dk.dotTho = true;
        dk.log.push('✦ Thiêu đốt ' + thoMat + ' năm thọ nguyên, uy lực chống kiếp bộc phát!');
      } else if (act === 'don_loi') {
        var st = dk.dmg[dk.dao - 1] || 100;
        if (dk.tran) st = Math.round(st * 0.75);
        if (dk.danLinh) { st = Math.round(st * 0.8); dk.danLinh = false; }
        if (dk.dotTho) { st = Math.round(st * 0.65); dk.dotTho = false; }
        dk.hp -= st;
        dk.log.push('⚡ Đạo Lôi Kiếp thứ ' + dk.dao + ' giáng xuống, chịu ' + st + ' sát thương!');
        if (dk.hp <= 0) {
          d.tb[dk.key].lost = true; d.doKiep = null;
          tt.ui.toast('💥 Độ kiếp thất bại! ' + dk.ten + ' đã tan vỡ!');
        } else if (dk.dao >= 3) {
          d.tb[dk.key].pham = dk.phamMoi; d.tb[dk.key].exp = 0; d.doKiep = null;
          tt.ui.toast('🎉 Độ kiếp thành công! ' + dk.ten + ' thăng lên ' + PHAM_NAMES[dk.phamMoi] + '!');
        } else { dk.dao++; }
      }
      return 'khong_tick';
    });

    mod.addAction('ke_thua_tam_bao', function (ctx, args) {
      var d = extData(ctx), nv = ctx.run && ctx.run.nhanVat, o = d.tb[args.key];
      if (!nv || !o || o.lost) return 'khong_tick';
      try {
        var lh = JSON.parse(localStorage.getItem(LS_LUAN_HOI) || '{}');
        lh[args.key] = { pham: o.pham, exp: o.exp };
        localStorage.setItem(LS_LUAN_HOI, JSON.stringify(lh));
        tt.ui.toast('☯ Đã ấn ký ' + KEY_TO_TEN[args.key] + ' vào Luân Hồi Ấn!');
      } catch (_) {}
      return 'khong_tick';
    });
        // === KHỐI 2B: TẨY TỦY LINH CĂN & QUÉT BẢN ĐỒ ===
    mod.addAction('tay_tuy_linh_can', function (ctx, args) {
      var nv = ctx.run && ctx.run.nhanVat;
      if (!nv) return 'khong_tick';
      var km = tt.core['character/kinh_mach'], rngMod = tt.core['kernel/rng'];
      nv.linhCan = { pham: args.pham || 'thien', he: Array.isArray(args.he) && args.he.length ? args.he : ['kim'] };
      var kmCu = nv.kinhMach, manhCu = kmCu ? structuredClone(kmCu.manh) : [], daLinhNgoCu = kmCu ? kmCu.daLinhNgo.slice() : [];
      var tcDef = ctx.content.theChat.get(nv.theChat) || ctx.content.theChat.get('the_chat.pham_the');
      var lcDef = ctx.content.linhCan.get('linh_can.' + nv.linhCan.pham) || ctx.content.linhCan.get('linh_can.song');
      var kmMoi = km.taoKinhMach(tcDef, nv.linhCan, rngMod.Rng.fromSeed(ctx.run.seed + ':tay_tuy:' + ctx.run.nam), lcDef);
      kmMoi.trangThai = km.docKhuon(tcDef).vung.map(function (v, i) { return v < 0 ? 'an' : (v <= nv.canhGioi ? 'thong' : kmMoi.trangThai[i]); });
      kmMoi.daLinhNgo = daLinhNgoCu;
      if (kmCu && kmCu.mastery) kmMoi.mastery = Object.assign({}, kmCu.mastery);
      if (kmCu && kmCu.wornYears) kmMoi.wornYears = Object.assign({}, kmCu.wornYears);
      nv.kinhMach = kmMoi;
      for (var i = 0; i < manhCu.length; i++) {
        if (!km.kiemTraDat(nv, ctx.content, manhCu[i])) nv.kinhMach.manh.push(manhCu[i]);
        else km.tuDatManh(nv, ctx.content, manhCu[i].item);
      }
      tt.ui.toast('✦ Tẩy Tủy thành công! Đã tái tạo Linh Căn & Kinh Mạch.');
      return 'khong_tick';
    });

    mod.addAction('quet_linh_mach', function (ctx, args) {
      var d = extData(ctx), run = ctx.run, w = tt.map;
      if (!run || !w) return 'khong_tick';
      var holdMod = tt.core['world/holdings'], slots = (w.data && w.data.slots) || w.slots || {};
      var cur = slots[run.viTri] || { x: 0, y: 0 }, banKinh = args.mode === 'toan_bo' ? 99999 : 250;
      var kq = [];
      Object.keys(slots).forEach(function (sid) {
        var sl = slots[sid];
        if (!sl) return;
        var dist = Math.hypot((sl.x || 0) - (cur.x || 0), (sl.y || 0) - (cur.y || 0));
        if (dist > banKinh) return;
        var kind = holdMod && holdMod.holdingKindAt ? holdMod.holdingKindAt(ctx, sid) : null;
        if (!kind) return;
        var owner = holdMod && holdMod.holdingOwner ? holdMod.holdingOwner(ctx, sid) : null;
        var tenSn = holdMod && holdMod.holdingName ? holdMod.holdingName(ctx, sid) : sid;
        kq.push({ slot: sid, ten: tenSn, loai: kind, chu: owner || 'Vô Chủ', khoangCach: Math.round(dist) });
      });
      kq.sort(function (a, b) { return a.khoangCach - b.khoangCach; });
      d.ketQuaQuet = kq.slice(0, 25);
      tt.ui.toast('🔍 Đã quét thấy ' + d.ketQuaQuet.length + ' linh mạch / sản nghiệp!');
      return 'khong_tick';
    });

    mod.addAction('dich_chuyen_linh_mach', function (ctx, args) {
      var run = ctx.run;
      if (!run || !args.slot) return 'khong_tick';
      run.viTri = args.slot;
      safe(function () { tt.core['world/suong'].moSuongQuanh(run, args.slot, 30); });
      tt.ui.toast('⚡ Đã phá không dịch chuyển tới mục tiêu!');
      return 'khong_tick';
    });
        // === KHỐI 2C: QUẢN LÝ THẾ LỰC, CHIÊU MỘ & GIA PHẢ ===
            mod.addAction('quan_ly_the_luc_nang_cao', function (ctx, args) {
          var run = ctx.run, id = args.sectId, act = args.act;
          var adm = run && run.admin && run.admin[id];
          if (!adm) return 'khong_tick';
          var live = run.factionLive && run.factionLive[id], slot = (live && live.slot) || adm.slot || (run.tongMon && run.tongMon.slot) || run.viTri;
          var SECT_T = ['mon_phai', 'tong_mon', 'dai_tong_mon', 'ho_quoc_tong', 'tien_tong'];
          var CLAN_T = ['hao_toc', 'tieu_gia_toc', 'gia_toc', 'the_gia', 'hoang_toc'];
          var LBL = { mon_phai: 'Nhất Phẩm · Môn Phái', tong_mon: 'Nhị Phẩm · Tông Môn', dai_tong_mon: 'Tam Phẩm · Đại Tông Môn', ho_quoc_tong: 'Tứ Phẩm · Hộ Quốc Tiên Tông', tien_tong: 'Ngũ Phẩm · Vô Thượng Thánh Địa', hao_toc: 'Nhất Phẩm · Hào Tộc', tieu_gia_toc: 'Nhị Phẩm · Tiểu Gia Tộc', gia_toc: 'Tam Phẩm · Thế Gia', the_gia: 'Tứ Phẩm · Cổ Tộc', hoang_toc: 'Ngũ Phẩm · Đế Tộc' };
          var IC = { mon_phai: { loai: 'mon_phai', bk: 22, p: 35, g: 0 }, tong_mon: { loai: 'tong_mon', bk: 45, p: 75, g: 5000 }, dai_tong_mon: { loai: 'dai_tong', bk: 70, p: 130, g: 20000 }, ho_quoc_tong: { loai: 'dai_tong', bk: 95, p: 200, g: 50000 }, tien_tong: { loai: 'dai_tong', bk: 120, p: 300, g: 150000 }, hao_toc: { loai: 'phuong_thi', bk: 18, p: 30, g: 0 }, tieu_gia_toc: { loai: 'tran', bk: 30, p: 65, g: 5000 }, gia_toc: { loai: 'thanh', bk: 50, p: 115, g: 20000 }, the_gia: { loai: 'kinh_do', bk: 80, p: 180, g: 50000 }, hoang_toc: { loai: 'kinh_do', bk: 110, p: 280, g: 150000 } };
          if (act === 'doi_ten' && args.tenMoi) {
            var ten = String(args.tenMoi).trim().slice(0, 40);
            if (live) { live.ten = ten; live.name = ten; }
            if (run.factionOverlay && run.factionOverlay[id]) { run.factionOverlay[id].ten = ten; run.factionOverlay[id].name = ten; }
            if (run.tongMon && (run.tongMon.id === id || (slot && run.tongMon.slot === slot))) run.tongMon.ten = ten;
            if (slot && run.noiChon) { if (!run.noiChon[slot]) run.noiChon[slot] = {}; run.noiChon[slot].tenMoi = ten; run.noiChon[slot].tenSeed = String(run.seed || ''); }
            adm.ten = ten; adm.name = ten;
            safe(function () { if (tt.game && tt.game.store) tt.game.store.set('run', run); });
            tt.ui.toast('✨ Đã đổi danh hiệu thành: ' + ten);
          } else if (act === 'thang_tang') {
            var order = adm.kind === 'clan' ? CLAN_T : SECT_T;
            var cur = (live && (live.tier || live.tang)) || adm.tier || order[0], idx = order.indexOf(cur);
            if (idx >= order.length - 1) { tt.ui.toast('👑 Thế lực đã đạt đỉnh phong Ngũ Phẩm!'); return 'khong_tick'; }
            var next = order[idx < 0 ? 1 : idx + 1], cfg = IC[next] || IC[order[1]];
            adm.tier = next; adm.uyDanh = Math.min(100, Math.max(adm.uyDanh || 50, 40 + (order.indexOf(next) + 1) * 15));
            adm.nganKho = (adm.nganKho || 0) + cfg.g;
            if (!live && slot) { if (!run.factionLive) run.factionLive = {}; live = run.factionLive[id] = { id: id, ten: adm.ten || 'Thế Lực', name: adm.ten || 'Thế Lực', kind: adm.kind || 'sect', slot: slot }; }
            if (live) { live.tier = next; live.tang = next; live.p = Math.max(Number(live.p) || 0, cfg.p); }
            if (run.factionOverlay && run.factionOverlay[id]) { run.factionOverlay[id].tier = next; run.factionOverlay[id].p = cfg.p; }
            if (slot && run.noiChon) { if (!run.noiChon[slot]) run.noiChon[slot] = {}; run.noiChon[slot].loai = cfg.loai; run.noiChon[slot].tang = next; run.noiChon[slot].lanh_dia_ban_kinh = cfg.bk; }
            if (run.tongMon && (run.tongMon.id === id || (slot && run.tongMon.slot === slot))) run.tongMon.tang = next;
            safe(function () { if (tt.game && tt.game.store) tt.game.store.set('run', run); });
            tt.ui.toast('🏛 Thăng phẩm [' + (LBL[next] || next) + ']! Icon bản đồ đã nâng cấp!');
                    } else if (act === 'thu_thue') {
            var q = adm.nganKho || 0;
            if (q <= 0) { tt.ui.toast('Ngân khố hiện đang trống.'); return 'khong_tick'; }
            adm.nganKho = 0; run.nhanVat.linhThach = (run.nhanVat.linhThach || 0) + q;
            tt.ui.toast('💰 Đã thu ' + Math.floor(q).toLocaleString('vi-VN') + ' LT từ ngân khố!');
          } else if (act === 'nap_kho') {
          	
        var nv = run && run.nhanVat, soLt = Math.max(0, Math.floor(Number(args.soLt) || 0));
        if (!nv || soLt <= 0 || (nv.linhThach || 0) < soLt) { tt.ui.toast('❌ Linh thạch trong túi không đủ để cống hiến!'); return 'khong_tick'; }
        nv.linhThach -= soLt; adm.treasury = (adm.treasury || 0) + soLt;
        adm.prestige = Math.min(100, (adm.prestige || 0) + Math.floor(soLt / 10000));
        tt.ui.toast('💰 Đã trích ' + soLt.toLocaleString('vi-VN') + ' LT từ túi cá nhân vào ngân khố!');
      } else if (act === 'mo_bi_canh') {
        if (!run.tongMon) run.tongMon = {}; if (!run.tongMon.realm) run.tongMon.realm = {};
        run.tongMon.realm.open = true; run.tongMon.realm.openUntil = Math.floor(run.nam || 1000) + 10;
        tt.ui.toast('🌀 Đã khai mở Bí Cảnh Tông Môn trong 10 năm!');
      }
      return 'khong_tick';
    });

    mod.addAction('mo_dai_hoi_tuyen_do', function (ctx, args) {
      var run = ctx.run, d = extData(ctx), id = args.sectId, adm = run && run.admin && run.admin[id], nv = run && run.nhanVat;
      if (!adm || !nv || adm.kind !== 'sect') return 'khong_tick';
      var namNow = Math.floor(run.nam || 1000), lastY = (d.lastDaiHoiYear && d.lastDaiHoiYear[id]) || 0;
      if (lastY && namNow - lastY < 10) { tt.ui.toast('⏳ Đại Hội Tuyển Đồ mỗi 10 năm tổ chức 1 lần (còn ' + (10 - (namNow - lastY)) + ' năm).'); return 'khong_tick'; }
      if ((adm.treasury || 0) < 1000) { tt.ui.toast('❌ Ngân khố cần tối thiểu 1.000 LT để khai mở Đại Hội!'); return 'khong_tick'; }
      adm.treasury -= 1000;
            var uy = Math.max(Number(adm.uyDanh) || 0, Number(adm.prestige) || 0), banKinh = uy >= 85 ? 99999 : (uy >= 60 ? 650 : (uy >= 30 ? 350 : 160));
      var tamStr = uy >= 85 ? 'Uy Chấn Thiên Hạ (Toàn Bản Đồ)' : ('Bán kính ' + banKinh + ' dặm quanh sơn môn');
      var wSlots = (tt.map && ((tt.map.data && tt.map.data.slots) || tt.map.slots)) || {}, sectSlot = (run.factionLive && run.factionLive[id] && run.factionLive[id].slot) || run.viTri;
      var getXY = function (sid) { if (Array.isArray(wSlots)) { var f = wSlots.find(function (x) { return x && x.id === sid; }); return f || { x: 0, y: 0 }; } return wSlots[sid] || { x: 0, y: 0 }; };
      var sPos = getXY(sectSlot), npcs = run.npc || {}, fLive = run.factionLive || {}, fOv = run.factionOverlay || {};
      var ungVien = Object.keys(npcs).filter(function (nid) {
        var n = npcs[nid], cg = Number(n && n.canhGioi) || 0;
        if (!n || n.song === false || n.daChet || n.chet || cg >= 2) return false;
        if (['dao_lu', 'con', 'chau', 'cha_me', 'do_de', 'de_tu', 'ke_thu', 'tu_thu'].indexOf(n.danhPhan) !== -1) return false;
        if (n.theLuc && (fLive[n.theLuc] || fOv[n.theLuc])) return false;
        var nSlot = n.oHienTai || (n.seen && n.seen.slot) || n.noiGap || n.que || sectSlot, nPos = getXY(nSlot);
        return Math.hypot((nPos.x || 0) - (sPos.x || 0), (nPos.y || 0) - (sPos.y || 0)) <= banKinh;
      });
      ungVien.sort(function () { return Math.random() - 0.5; });
      var chon = ungVien.slice(0, 12), soNgoai = Math.floor(15 + Math.random() * 20 + uy / 4), soTap = Math.floor(10 + Math.random() * 15 + uy / 5);
      d.daiHoi = { sectId: id, step: chon.length ? 0 : 3, candidates: chon, virtualCount: soNgoai, menialCount: soTap, log: [chon.length ? ('🏮 Trống lệnh sơn môn vang vọng! Danh tiếng 【' + tamStr + '】 thu hút ' + chon.length + ' tu sĩ dưới Trúc Cơ cùng đông đảo tán tu tụ hội dưới chân núi!') : ('🍂 Trống lệnh sơn môn vang vọng nhưng năm nay ảm đạm, quanh vùng không có tu sĩ dưới Trúc Cơ nào đủ tư cách dự khảo hạch nội môn!')] };
      return 'khong_tick';
    });

        mod.addAction('vong_khao_hach_dai_hoi', function (ctx) {
      var run = ctx.run, d = extData(ctx), dh = d.daiHoi, nv = run && run.nhanVat;
      if (!run || !nv || !dh) return 'khong_tick';
      var buoc = 1 / 12; run.nam = (Number(run.nam) || 1000) + buoc; if (typeof nv.tuoi === 'number') nv.tuoi += buoc;
      dh.step = (dh.step || 0) + 1;
      var tenTm = (run.factionLive && run.factionLive[dh.sectId] && run.factionLive[dh.sectId].ten) || (run.tongMon && run.tongMon.ten) || 'bổn tông';
      var lcMod = tt.core && tt.core['character/linh_can'], rngMod = tt.core && tt.core['kernel/rng'];
      var tcKeys = tt.content && tt.content.theChat ? Array.from(tt.content.theChat.keys()).filter(function (k) { return k.indexOf('thien_dao') === -1; }) : [];
      var diemNpc = function (nid) {
        var n = run.npc && run.npc[nid]; if (!n) return 0;
        if (!n.linhCan && lcMod && lcMod.rollElements && rngMod) {
          var pPick = ['tap', 'song', 'bien_di', 'thien'][Math.min(3, Math.floor(Math.random() * Math.random() * 4.5))];
          var def = safe(function () { return lcMod.linhCanDef(ctx.content, pPick); }, null);
          if (def) n.linhCan = safe(function () { return lcMod.rollElements(rngMod.Rng.fromSeed(String(run.seed || '') + ':' + nid), def); }, { pham: 'song', he: ['kim', 'tho'] });
        }
        if (!n.theChat && tcKeys.length) n.theChat = Math.random() < 0.35 ? tcKeys[Math.floor(Math.random() * tcKeys.length)] : 'the_chat.pham_the';
        var pS = { vo: 0, phe: 1, tap: 2, ngu_hanh: 3, tam: 4, song: 6, bien_di: 8, thien: 10, hon_don: 12 }, pcS = { phe: 0, pham: 1, thuong: 2, kha: 4, tot: 6, thien_tai: 9, thien_kieu: 12 };
        return (pS[(n.linhCan && n.linhCan.pham) || 'tap'] || 2) + (pcS[n.phamChat] || 2) + (n.theChat && n.theChat !== 'the_chat.pham_the' ? 5 : 0);
      };
      if (dh.step === 1) {
        dh.virtualCount = Math.max(6, Math.round(dh.virtualCount * 0.72)); dh.menialCount = Math.max(8, Math.round((dh.menialCount || 12) * 0.85));
        dh.candidates = dh.candidates.filter(function (nid) { var n = run.npc[nid]; return n && n.tamTinh !== 'tieu_cuc'; }).slice(0, 8);
        dh.log.push('⛰ Vòng 1 · Vấn Tâm Lộ: Chuông đồng ngân vang, ' + dh.candidates.length + ' thiếu niên kiên định cùng ' + dh.virtualCount + ' ngoại môn & ' + dh.menialCount + ' tạp dịch vượt ải!');
      } else if (dh.step === 2) {
        dh.virtualCount = Math.max(5, Math.round(dh.virtualCount * 0.68)); dh.menialCount = Math.max(6, Math.round((dh.menialCount || 10) * 0.85));
        dh.candidates.sort(function (a, b) { return diemNpc(b) - diemNpc(a); }); dh.candidates = dh.candidates.slice(0, Math.min(6, Math.max(1, dh.candidates.length)));
        dh.log.push('🔮 Vòng 2 · Trắc Linh Bi: Hào quang ngũ sắc rọi thấu mây xanh! ' + dh.candidates.length + ' mầm non kiệt xuất nhất tiến vào vòng cuối.');
            } else if (dh.step >= 3) {
        var facMod = tt.core && tt.core['world/faction'], live = run.factionLive && run.factionLive[dh.sectId];
        var sectSlot = (live && live.slot) || run.viTri, namNow = Math.floor(run.nam || 1000);
        dh.candidates.forEach(function (nid) {
          var n = run.npc && run.npc[nid]; if (!n) return;
          if (facMod && typeof facMod.placeInFaction === 'function') safe(function () { facMod.placeInFaction(ctx, nid, dh.sectId, 'inner_disciple'); });
          n.theLuc = dh.sectId; n.danhPhan = 'de_tu'; n.haoCam = Math.max(85, n.haoCam || 0); n.chuaGap = false;
          if (sectSlot) { n.noiGap = sectSlot; n.oHienTai = sectSlot; n.noiO = sectSlot; n.seen = { year: namNow, slot: sectSlot, canhGioi: n.canhGioi || 0, tieuCanhGioi: n.tieuCanhGioi || 0, via: 'gap' }; }
          if (live && Array.isArray(live.annals)) live.annals.unshift([namNow, 'recruit', n.ten + ' nhập môn làm Đệ tử nội môn']);
        });
        dh.log.push('⚔ Vòng 3 · Diễn Võ Đài: ' + dh.candidates.length + ' thiên kiêu chính thức bái nhập ghế Đệ tử nội môn 【' + tenTm + '】!');
      }
      return 'tick';
    });
        mod.addAction('be_mac_dai_hoi', function (ctx) {
      var run = ctx.run, d = extData(ctx), dh = d.daiHoi; if (!run || !dh) return 'khong_tick';
      var adm = run.admin && run.admin[dh.sectId], live = run.factionLive && run.factionLive[dh.sectId], ov = run.factionOverlay && run.factionOverlay[dh.sectId];
      var tenTm = (live && live.ten) || (run.tongMon && run.tongMon.ten) || 'bổn tông', soNpc = (dh.candidates && dh.candidates.length) || 0, soAo = Number(dh.virtualCount) || 0, soTap = Number(dh.menialCount) || 0;
            if (adm) {
        adm.outerCount = (Number(adm.outerCount) || 0) + soAo;
        adm.menialCount = (Number(adm.menialCount) || 0) + soTap;
        var congUd = soNpc > 0 ? (6 + soNpc * 2) : 1;
        adm.prestige = Math.min(100, (Number(adm.prestige) || 0) + congUd);
        adm.uyDanh = Math.min(100, Math.max(Number(adm.uyDanh) || 0, adm.prestige));
      }
      var pAdd = Math.round((soAo + soTap * 0.6) * 0.45 * 10) / 10;
      if (live) live.p = (Number(live.p) || 40) + pAdd;
      if (ov) ov.p = (Number(ov.p) || 40) + pAdd;
      if (!d.lastDaiHoiYear) d.lastDaiHoiYear = {};
      d.lastDaiHoiYear[dh.sectId] = Math.floor(run.nam || 1000);
      var tenDs = (dh.candidates || []).map(function (nid) { return (run.npc[nid] && run.npc[nid].ten) || nid; }).join(', ');
      var loiKet = soNpc > 0
        ? ('🏮 Chuông tiên bế mạc Đại Hội Tuyển Đồ 【' + tenTm + '】! Thu nạp ' + soNpc + ' mầm non nhập nội môn (' + tenDs + '), ' + soAo + ' ngoại môn cùng ' + soTap + ' đệ tử tạp dịch bái nhập sơn môn!')
        : ('🍂 Chuông tiên bế mạc Đại Hội Tuyển Đồ 【' + tenTm + '】! Năm nay ảm đạm không có ai vượt qua khảo hạch nội môn, chỉ thu nhận ' + soAo + ' ngoại môn cùng ' + soTap + ' đệ tử tạp dịch giữ gìn sơn môn.');
      ghiSuKienTrongDai(run, 'tuyen_do', loiKet); d.daiHoi = null; tt.ui.toast(loiKet); return 'khong_tick';
    });
            function layDeTuTongMon(run, sid) {
      var res = new Set(), npcs = (run && run.npc) || {}, pId = run && run.nhanVat && run.nhanVat.id;
      var addId = function (v) {
        if (!v) return;
        if (typeof v === 'string') { var n = npcs[v]; if (v !== pId && n && n.song !== false && !n.daChet && !n.chet) res.add(v); }
        else if (Array.isArray(v)) v.forEach(addId);
        else if (typeof v === 'object') { if (v.npcId) addId(v.npcId); else if (v.id) addId(v.id); else Object.values(v).forEach(addId); }
      };
      if (run && run.factionSeats) { addId(run.factionSeats[sid]); if (!res.size) Object.keys(run.factionSeats).forEach(function (k) { if (k.indexOf(sid) !== -1 || sid.indexOf(k) !== -1) addId(run.factionSeats[k]); }); }
      if (run && run.tongMon && (run.tongMon.id === sid || !run.tongMon.id)) { addId(run.tongMon.deTu); addId(run.tongMon.daiDeTu); addId(run.tongMon.truongLao); addId(run.tongMon.members); addId(run.tongMon.seats); }
      Object.keys(npcs).forEach(function (nid) { var n = npcs[nid]; if (nid !== pId && n && n.song !== false && !n.daChet && !n.chet && (n.theLuc === sid || n.tongMon === sid)) res.add(nid); });
      return Array.from(res);
    }
    window.__TD_LAY_DE_TU = layDeTuTongMon;
        window.__TD_CHAY_DAI_BI = function (tt, sid, auto, chuTri) {
      var bao = function (m) { if (window.__TD_TOAST) window.__TD_TOAST(m); else if (tt && tt.ui) tt.ui.toast(m); };
      try {
        var st = tt.state(), run = st && st.run, d = extData(st), adm = run && run.admin && run.admin[sid];
        if (!adm || adm.kind !== 'sect') { bao('Chỉ tông môn tu tiên mới có thể khai mở Đại Bỉ!'); return; }
        var nam = Math.floor(run.nam || 1000), lastDb = (d.lastDaiBiYear && d.lastDaiBiYear[sid]) || 0;
        if (!auto && lastDb && nam - lastDb < 10) { bao('Chưa tới kỳ Đại Bỉ Tông Môn, còn ' + (10 - (nam - lastDb)) + ' năm nữa mới khai đàn.'); return; }
        var npcs = run.npc || {}, pool = layDeTuTongMon(run, sid);
        if (pool.length < 2) { if (!auto) bao('Tông môn hiện chỉ có ' + pool.length + ' đệ tử tại vị, cần tối thiểu 2 đệ tử để khai mở Đại Bỉ!'); return; }
        pool.sort(function (a, b) { return (typeof tinhDiemNpc === 'function' ? tinhDiemNpc(npcs[b]).chienLuc - tinhDiemNpc(npcs[a]).chienLuc : (Number(npcs[b].canhGioi) || 0) - (Number(npcs[a].canhGioi) || 0)); });
                var top3 = pool.slice(0, 3), mdChinh = (run.modData && run.modData[MOD_ID]) || {}, bk = mdChinh.baoKho || { items: {} };
        var khoIds = Object.keys(bk.items || {}).filter(function (k) { return (bk.items[k] || 0) > 0; }).sort(function (a, b) { var da = tt.content && tt.content.items && tt.content.items.get(a), db = tt.content && tt.content.items && tt.content.items.get(b); return ((db && db.pham_cap) || 1) - ((da && da.pham_cap) || 1); });
        var hangTen = ['Khôi Thủ (Hạng 1)', 'Á Quân (Hạng 2)', 'Quý Quân (Hạng 3)'], quaLog = [];
        top3.forEach(function (nid, idx) {
          var n = npcs[nid], quaTxt = '';
          if (khoIds.length) { var wid = khoIds.shift(), def = tt.content && tt.content.items && tt.content.items.get(wid); bk.items[wid]--; if (bk.items[wid] <= 0) delete bk.items[wid]; if (Array.isArray(n.stash)) n.stash.push(wid); quaTxt = 'ban thưởng [' + ((def && def.ten) || wid) + '] từ Bảo Khố'; }
          else { var lt = (3 - idx) * 500; n.linhThach = (n.linhThach || 0) + lt; quaTxt = 'thưởng ' + lt + ' LT'; }
          n.tuVi = (Number(n.tuVi) || 0) + (3 - idx) * 250; quaLog.push(hangTen[idx] + ' ' + n.ten + ' (' + quaTxt + ')');
        });
        if (!d.lastDaiBiYear) d.lastDaiBiYear = {};
        d.lastDaiBiYear[sid] = nam; d.biCanhChoMo = d.biCanhChoMo || {}; d.biCanhChoMo[sid] = top3.slice();
        var tenTm = (run.factionLive && run.factionLive[sid] && run.factionLive[sid].ten) || adm.ten || 'Bổn Tông';
        var loiVan = '⚔ Đại Bỉ Tông Môn 【' + tenTm + '】' + (chuTri ? (' (do ' + chuTri + ' chủ trì)') : '') + ' hạ màn! ' + quaLog.join('; ') + ', đồng thời đoạt lệnh bài tiến vào Bí Cảnh!';
        if (!Array.isArray(d.suKienTrongDai)) d.suKienTrongDai = [];
        d.suKienTrongDai.unshift({ nam: nam, loai: 'dai_bi', text: loiVan });
        safe(function () { if (tt.game && tt.game.store) tt.game.store.set('run', run); }); if (!auto) bao(loiVan);
      } catch (e) { bao('Lỗi Đại Bỉ: ' + (e && e.message ? e.message : String(e))); }
    };

        mod.addAction('to_chuc_dai_bi', function (ctx, args) { window.__TD_CHAY_DAI_BI(tt, args.sectId, args.auto, args.chuTri); return 'khong_tick'; });
    window.__TD_QL_THE_LUC = function (tt, sid, act, payload) {
      var bao = function (m) { if (window.__TD_TOAST) window.__TD_TOAST(m); else if (tt && tt.ui) tt.ui.toast(m); };
      var st = tt.state(), run = st && st.run, adm = run && run.admin && run.admin[sid];
      if (!adm) { bao('Không tìm thấy dữ liệu thế lực!'); return; }
      var live = run.factionLive && run.factionLive[sid], slot = (live && live.slot) || adm.slot || (run.tongMon && run.tongMon.slot) || run.viTri;
      var SECT_T = ['mon_phai', 'tong_mon', 'dai_tong_mon', 'ho_quoc_tong', 'tien_tong'], CLAN_T = ['hao_toc', 'tieu_gia_toc', 'gia_toc', 'the_gia', 'hoang_toc'];
      var LBL = { mon_phai: 'Nhất Phẩm · Môn Phái', tong_mon: 'Nhị Phẩm · Tông Môn', dai_tong_mon: 'Tam Phẩm · Đại Tông Môn', ho_quoc_tong: 'Tứ Phẩm · Hộ Quốc Tiên Tông', tien_tong: 'Ngũ Phẩm · Vô Thượng Thánh Địa', hao_toc: 'Nhất Phẩm · Hào Tộc', tieu_gia_toc: 'Nhị Phẩm · Tiểu Gia Tộc', gia_toc: 'Tam Phẩm · Thế Gia', the_gia: 'Tứ Phẩm · Cổ Tộc', hoang_toc: 'Ngũ Phẩm · Đế Tộc' };
      var IC = { mon_phai: { loai: 'mon_phai', bk: 22, p: 35, g: 0 }, tong_mon: { loai: 'tong_mon', bk: 45, p: 75, g: 5000 }, dai_tong_mon: { loai: 'dai_tong', bk: 70, p: 130, g: 20000 }, ho_quoc_tong: { loai: 'dai_tong', bk: 95, p: 200, g: 50000 }, tien_tong: { loai: 'dai_tong', bk: 120, p: 300, g: 150000 }, hao_toc: { loai: 'phuong_thi', bk: 18, p: 30, g: 0 }, tieu_gia_toc: { loai: 'tran', bk: 30, p: 65, g: 5000 }, gia_toc: { loai: 'thanh', bk: 50, p: 115, g: 20000 }, the_gia: { loai: 'kinh_do', bk: 80, p: 180, g: 50000 }, hoang_toc: { loai: 'kinh_do', bk: 110, p: 280, g: 150000 } };
      if (act === 'doi_ten' && payload) {
        var ten = String(payload).trim().slice(0, 40);
        if (live) { live.ten = ten; live.name = ten; }
        if (run.factionOverlay && run.factionOverlay[sid]) { run.factionOverlay[sid].ten = ten; run.factionOverlay[sid].name = ten; }
        if (run.tongMon && (run.tongMon.id === sid || (slot && run.tongMon.slot === slot))) run.tongMon.ten = ten;
        if (slot && run.noiChon) { if (!run.noiChon[slot]) run.noiChon[slot] = {}; run.noiChon[slot].tenMoi = ten; run.noiChon[slot].tenSeed = String(run.seed || ''); }
        adm.ten = ten; adm.name = ten; bao('✨ Đã đổi danh hiệu thế lực thành: ' + ten);
      } else if (act === 'thang_tang') {
        var order = adm.kind === 'clan' ? CLAN_T : SECT_T, cur = (live && (live.tier || live.tang)) || adm.tier || order[0], idx = order.indexOf(cur);
        if (idx >= order.length - 1) { bao('👑 Thế lực đã đạt đỉnh phong Ngũ Phẩm!'); return; }
        var next = order[idx < 0 ? 1 : idx + 1], cfg = IC[next] || IC[order[1]];
        adm.tier = next; adm.uyDanh = Math.min(100, Math.max(adm.uyDanh || 50, 40 + (order.indexOf(next) + 1) * 15)); adm.nganKho = (adm.nganKho || 0) + cfg.g;
        if (live) { live.tier = next; live.tang = next; live.p = Math.max(Number(live.p) || 0, cfg.p); }
        if (run.factionOverlay && run.factionOverlay[sid]) { run.factionOverlay[sid].tier = next; run.factionOverlay[sid].p = cfg.p; }
        if (slot && run.noiChon) { if (!run.noiChon[slot]) run.noiChon[slot] = {}; run.noiChon[slot].loai = cfg.loai; run.noiChon[slot].tang = next; run.noiChon[slot].lanh_dia_ban_kinh = cfg.bk; }
        bao('🏛 Thăng phẩm [' + (LBL[next] || next) + '] thành công! Uy danh & khí tượng sơn môn đại tăng!');
      } else if (act === 'nap_kho') {
        var nv = run.nhanVat, soLt = Number(payload) || 10000;
        if (!nv || (nv.linhThach || 0) < soLt) { bao('Linh thạch trong túi không đủ ' + soLt.toLocaleString('vi-VN') + ' LT để cống hiến!'); return; }
        nv.linhThach -= soLt; adm.nganKho = (adm.nganKho || 0) + soLt; adm.treasury = (adm.treasury || 0) + soLt;
        adm.uyDanh = Math.min(100, (adm.uyDanh || adm.prestige || 0) + 1);
        bao('💰 Đã cống hiến ' + soLt.toLocaleString('vi-VN') + ' LT vào ngân khố thế lực (+1 Uy danh)!');
      } else if (act === 'thu_thue') {
        var q = Math.floor(adm.nganKho || adm.treasury || 0);
        if (q <= 0) { bao('Ngân khố hiện đang trống, chưa có linh thạch để thu!'); return; }
        adm.nganKho = 0; adm.treasury = 0; run.nhanVat.linhThach = (run.nhanVat.linhThach || 0) + q;
        bao('💰 Đã thu hồi ' + q.toLocaleString('vi-VN') + ' LT từ ngân khố về túi cá nhân!');
      }
      safe(function () { if (tt.game && tt.game.store) tt.game.store.set('run', run); });
    };

    mod.addAction('quan_ly_gia_pha', function (ctx, args) {
      var run = ctx.run, d = extData(ctx), act = args.act;
      if (!run || !run.nhanVat) return 'khong_tick';
      if (act === 'toggle_auto') {
        d.tuDongSinh = !d.tuDongSinh;
        tt.ui.toast(d.tuDongSinh ? '✔ Đã bật Gia Tộc Tự Kết Hôn & Khai Chi Tán Diệp' : '✖ Đã tắt tự động sinh hậu duệ');
      } else if (act === 'thue_ho_dao' && args.npcKey) {
        var npc = run.npc && run.npc[args.npcKey];
        if (!npc) return 'khong_tick';
        var cg = Math.min(5, Math.max(1, (npc.canhGioi || 1) + 1));
        var phi = [0, 80, 260, 850, 2800, 9000][cg] || 500;
        if ((run.nhanVat.linhThach || 0) < phi) { tt.ui.toast('Cần ' + phi + ' LT để thuê Hộ Đạo Giả!'); return 'khong_tick'; }
        run.nhanVat.linhThach -= phi;
        d.guards[args.npcKey] = { canhGioi: cg, namHetHan: Math.floor(run.nam || 1000) + 50 };
        tt.ui.toast('🛡 Đã phái Hộ Đạo Giả âm thầm bảo vệ ' + npc.ten + '!');
      } else if (act === 'sum_hop') {
        var dem = 0;
        Object.keys(run.npc || {}).forEach(function (id) {
          var n = run.npc[id];
          if (n && n.song !== false && !n.daChet && (n.danhPhan === 'dao_lu' || n.danhPhan === 'con' || n.danhPhan === 'chau')) {
            n.noiO = run.viTri; n.haoCam = Math.min(100, (n.haoCam || 50) + 5); dem++;
          }
        });
        tt.ui.toast('🏮 Đã triệu tập ' + dem + ' người thân về sum họp tại chỗ!');
         } else if (act === 'sinh_hau_due') {
        var namNow = Math.floor(run.nam || 1000);
        if (d.lastThucDucYear === namNow) { tt.ui.toast('⏳ Năm nay trưởng bối đã thúc giục gia tộc rồi, hãy đợi sang năm sau!'); return 'khong_tick'; }
        var dlId = Object.keys(run.npc || {}).find(function (id) { return run.npc[id] && run.npc[id].danhPhan === 'dao_lu' && run.npc[id].song !== false; });
        if (!dlId) { tt.ui.toast('Gia tộc chưa có Đạo lữ để khai chi tán diệp!'); return 'khong_tick'; }
        if ((run.nhanVat.linhThach || 0) < 500) { tt.ui.toast('Cần 500 LT chuẩn bị linh dược bồi nguyên!'); return 'khong_tick'; }
        run.nhanVat.linhThach -= 500; d.lastThucDucYear = namNow;
        if (Math.random() >= 0.45) { tt.ui.toast('🍵 Trưởng bối ân cần thúc giục, nhưng cơ duyên huyết mạch năm nay chưa tới (45%).'); return 'khong_tick'; }
        var famMod = tt.core['character/family'];
        if (famMod && famMod.createChild) safe(function () { famMod.createChild(ctx, dlId); });
        tt.ui.toast('👶 Lời thúc giục linh nghiệm! Gia tộc vừa đón thêm huyết mạch đời mới!');
      }

      return 'khong_tick';
    });
        // === KHỐI 2D: SƯ ĐỒ, LINH THÚ, PHÁ CHƯỚNG & SẮP XẾP TÚI ===
        mod.addAction('boi_duong_su_do', function (ctx, args) {
      var run = ctx.run, nv = run && run.nhanVat, d = extData(ctx), npc = run && run.npc && run.npc[args.npcKey];
      if (!nv || !npc) return 'khong_tick';
      var act = args.act, namNow = Math.floor(run.nam || 1000), cg = Number(npc.canhGioi) || 0, tcg = Number(npc.tieuCanhGioi) || 0;
      if (act === 'thu_than_truyen') {
        var soTt = d.disciples.filter(function (id) { var x = run.npc && run.npc[id]; return x && x.song !== false && !x.daChet; }).length;
        if (d.disciples.indexOf(args.npcKey) === -1 && soTt >= 3) { tt.ui.toast('📜 Tối đa chỉ được nhận 3 Đệ Tử Thân Truyền cùng lúc!'); return 'khong_tick'; }
        npc.danhPhan = 'do_de'; npc._thanTruyen = true; npc.haoCam = Math.max(90, npc.haoCam || 0);
        if (d.disciples.indexOf(args.npcKey) === -1) d.disciples.push(args.npcKey);
        tt.ui.toast('🎓 Đã sắc phong ' + npc.ten + ' làm Đệ Tử Thân Truyền (' + Math.min(3, soTt + 1) + '/3)!');
      } else if (act === 'giang_phap') {
        if (npc._lastGiangPhap === namNow) { tt.ui.toast('⏳ Năm nay đã giảng pháp cho ' + npc.ten + ' rồi, hãy để đệ tử tự lĩnh ngộ!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 300) { tt.ui.toast('Cần 300 LT bày đàn giảng pháp!'); return 'khong_tick'; }
        nv.linhThach -= 300; npc._lastGiangPhap = namNow;
        npc.tuVi = (npc.tuVi || 0) + 350 * (cg + 1); npc.haoCam = Math.min(100, (npc.haoCam || 50) + 8);
        tt.ui.toast('📖 Đã khai thị giảng pháp (-300 LT), tu vi của ' + npc.ten + ' tinh tiến!');
      } else if (act === 'ngung_kim_dan') {
        if (cg < 2 || (cg === 2 && tcg < 3)) { tt.ui.toast('🔮 Đệ tử bắt buộc phải đạt Trúc Cơ Đại viên mãn mới đủ căn cơ ngưng Kết Kim Đan!'); return 'khong_tick'; }
        if (cg >= 3) { tt.ui.toast('Đệ tử đã kết thành Kim Đan rồi!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 2000 || (nv.tuVi || 0) < 400) { tt.ui.toast('Cần 2.000 LT & 400 Tu vi sư phụ để bày trận hộ pháp!'); return 'khong_tick'; }
        nv.linhThach -= 2000; nv.tuVi -= 400; npc.canhGioi = 3; npc.tieuCanhGioi = 0;
        tt.ui.toast('🔮 Hộ pháp thành công (-2.000 LT, -400 Tu vi)! ' + npc.ten + ' đã ngưng kết Kim Đan!');
      } else if (act === 'truyen_cong_hoa_than') {
        if ((Number(nv.canhGioi) || 0) < 4) { tt.ui.toast('Sư phụ phải đạt tối thiểu Nguyên Anh mới có thể quán đảnh truyền công!'); return 'khong_tick'; }
        if (cg < 4 || (cg === 4 && tcg < 3)) { tt.ui.toast('⚡ Đệ tử bắt buộc phải đạt Nguyên Anh Đại viên mãn mới chịu nổi truyền công Hóa Thần!'); return 'khong_tick'; }
        if (cg >= 5) { tt.ui.toast('Đệ tử đã bước vào cảnh giới Hóa Thần rồi!'); return 'khong_tick'; }
        if ((nv.linhThach || 0) < 15000 || (nv.tuVi || 0) < 800) { tt.ui.toast('Cần 15.000 LT & 800 Tu vi sư phụ để quán đảnh truyền công!'); return 'khong_tick'; }
        nv.linhThach -= 15000; nv.tuVi -= 800;
        if (Math.random() >= 0.95) { npc.thuongThe = Math.min(100, (Number(npc.thuongThe) || 0) + 35); tt.ui.toast('💥 Truyền công gặp biến cố (5%)! ' + npc.ten + ' bị linh khí phản phệ trọng thương!'); return 'khong_tick'; }
        npc.canhGioi = 5; npc.tieuCanhGioi = 0;
        tt.ui.toast('⚡ Quán đảnh truyền công thành công (-15.000 LT, -800 Tu vi)! ' + npc.ten + ' bước vào Hóa Thần!');
      }
      return 'khong_tick';
    });

    mod.addAction('boi_duong_linh_thu', function (ctx, args, h) {
      var run = ctx.run, d = extData(ctx), nv = run && run.nhanVat;
      if (!nv) return 'khong_tick';
      var act = args.act, slotIdx = args.slotIdx || 0;
      if (act === 'dua_vao_o' && args.famId) {
        if (d.petSlots.indexOf(args.famId) !== -1) return 'khong_tick';
        if (d.petSlots.length >= 2) { tt.ui.toast('Chỉ có tối đa 2 ô bồi dưỡng linh thú!'); return 'khong_tick'; }
        d.petSlots.push(args.famId);
        tt.ui.toast('🐉 Đã đưa linh thú vào Trận Bồi Dưỡng!');
      } else if (act === 'rut_khoi_o') {
        d.petSlots.splice(slotIdx, 1);
      } else if (act === 'cho_an_yeu_dan') {
        var fam = (run.nguLinh || []).find(function (f) { return f && f.id === d.petSlots[slotIdx]; });
        if (!fam) return 'khong_tick';
        var yId = Object.keys(nv.tuiDo || {}).find(function (k) { return k.indexOf('item.yeu_dan_') === 0 && nv.tuiDo[k] > 0; });
        if (!yId) { tt.ui.toast('Trong túi không có Yêu Đan để cho ăn!'); return 'khong_tick'; }
        nv.tuiDo[yId]--; if (nv.tuiDo[yId] <= 0) delete nv.tuiDo[yId];
        fam.kinhNghiem = (fam.kinhNghiem || 0) + 120;
        fam.thanThiet = Math.min(100, (fam.thanThiet || 0) + 8);
        tt.ui.toast('🍖 Linh thú nuốt Yêu Đan, linh khí tăng mạnh!');
      } else if (act === 'tham_hiem') {
        var phi = 300;
        if ((nv.linhThach || 0) < phi) { tt.ui.toast('Cần 300 LT lộ phí thám hiểm!'); return 'khong_tick'; }
        nv.linhThach -= phi;
        var ltThu = Math.floor(400 + h.random() * 1200);
        nv.linhThach += ltThu;
        tt.ui.toast('🧭 Linh thú thám hiểm trở về, mang theo ' + ltThu + ' linh thạch!');
      } else if (act === 'tim_ban_tinh') {
        var eggId = Array.from(ctx.content.items.keys()).find(function (k) { return k.indexOf('item.trung_') === 0; });
        if (eggId) {
          nv.tuiDo[eggId] = (nv.tuiDo[eggId] || 0) + 1;
          tt.ui.toast('🥚 Linh thú kết duyên thành công, sinh hạ 1 quả Linh Thú Đản!');
        } else { tt.ui.toast('Linh thú chưa tìm được bạn tình phù hợp.'); }
      }
      return 'khong_tick';
    });

    mod.addAction('pha_dao_chuong_ext', function (ctx, args) {
      var nv = ctx.run && ctx.run.nhanVat;
      if (!nv) return 'khong_tick';
      var dc = nv.daoChuong || nv.chuong;
      if (dc && typeof dc === 'object') { if (args && args.ngoId) dc.ngo = args.ngoId; dc.daPha = true; dc.tienDo = 100; }
      if (nv.daoChuong) delete nv.daoChuong;
      if (nv.chuong) delete nv.chuong;
      nv.dao_tam = (nv.dao_tam || 0) + 5;
      return 'khong_tick';
    });

    mod.addAction('sap_xep_tui_ext', function (ctx) {
      var nv = ctx.run && ctx.run.nhanVat;
      if (!nv || !nv.tuiDo) return 'khong_tick';
      var khoa = Array.isArray(nv.lockedItems) ? nv.lockedItems : [];
      var uuTienLoai = { cong_phap: 1, phap_khi: 2, dan_duoc: 3, phu_luc: 4, nguyen_lieu: 5 };
      var ids = Object.keys(nv.tuiDo).filter(function (id) { return (nv.tuiDo[id] || 0) > 0; });
      ids.sort(function (a, b) {
        var ka = khoa.indexOf(a) >= 0 ? 0 : 1, kb = khoa.indexOf(b) >= 0 ? 0 : 1;
        if (ka !== kb) return ka - kb;
        var da = (tt.content && tt.content.items && tt.content.items.get(a)) || {};
        var db = (tt.content && tt.content.items && tt.content.items.get(b)) || {};
        var la = uuTienLoai[da.loai] || 9, lb = uuTienLoai[db.loai] || 9;
        if (la !== lb) return la - lb;
        return (db.pham_cap || 1) - (da.pham_cap || 1);
      });
      var moi = {};
      ids.forEach(function (id) { moi[id] = nv.tuiDo[id]; });
      nv.tuiDo = moi;
      return 'khong_tick';
    });

        mod.addAction('mo_bi_canh_tong_mon', function (ctx, args) {
      var run = ctx.run, d = extData(ctx), sid = args.sectId, adm = run && run.admin && run.admin[sid];
      if (!adm || adm.kind !== 'sect') return 'khong_tick';
      var nam = Math.floor(run.nam || 1000), topVao = (d.biCanhChoMo && d.biCanhChoMo[sid]) || [];
      if (!args.auto && !topVao.length) { tt.ui.toast('⏳ Bí Cảnh chỉ khai mở 10 năm/lần ngay sau khi Đại Bỉ Tông Môn hạ màn!'); return 'khong_tick'; }
      if (!topVao.length) return 'khong_tick';
      delete d.biCanhChoMo[sid];
      if (!run.tongMon) run.tongMon = {};
      run.tongMon.realm = { open: true, openUntil: nam + 10, explorers: topVao.slice() };
      var mdChinh = (run.modData && run.modData[MOD_ID]) || {}, bk = mdChinh.baoKho || { items: {} };
      var itemsPool = Array.from(tt.content.items.values()).filter(function (it) { return it && it.loai !== 'lenh_bai' && (it.pham_cap || 1) >= 2 && (it.pham_cap || 1) <= 6; });
      var tenDs = [], vatNop = [];
      topVao.forEach(function (nid) {
        var n = run.npc && run.npc[nid]; if (!n) return;
        tenDs.push(n.ten); n.tuVi = (Number(n.tuVi) || 0) + 600 * ((Number(n.canhGioi) || 0) + 1);
        if (itemsPool.length) {
          var pick = itemsPool[Math.floor(Math.random() * itemsPool.length)];
          bk.items[pick.id] = (bk.items[pick.id] || 0) + 1;
          bk.congHien = bk.congHien || {}; bk.congHien[nid] = (bk.congHien[nid] || 0) + (pick.pham_cap || 1) * 50;
          vatNop.push('[' + pick.ten + ']');
        }
      });
      var tenTm = (run.factionLive && run.factionLive[sid] && run.factionLive[sid].ten) || adm.ten || 'Bổn Tông';
      var chuTri = args.chuTri ? (' theo lệnh tạm quyền của ' + args.chuTri) : '';
      var loiVan = '🌀 Cấm chế Bí Cảnh 【' + tenTm + '】' + chuTri + ' khai mở! Các đệ tử ưu tú (' + tenDs.join(', ') + ') tiến vào tham ngộ linh khí thiên địa, tu vi tinh tiến thần tốc và dâng nộp ' + (vatNop.length ? vatNop.join(', ') : 'nhiều linh thảo') + ' vào Bảo Khố!';
      ghiSuKienTrongDai(run, 'bi_canh', loiVan); if (!args.auto) tt.ui.toast(loiVan); return 'khong_tick';
    });
    mod.addAction('chon_tam_quyen', function (ctx, args) {
      var run = ctx.run, d = extData(ctx), nid = args.npcKey || '';
      d.tamQuyenId = nid; var n = nid && run && run.npc && run.npc[nid];
      var loi = n ? ('📜 Chưởng môn truyền ấn Tạm Quyền cho ' + n.ten + ' thay mặt xử lý tông vụ khi bế quan!') : '📜 Đã thu hồi ấn Tạm Quyền.';
      if (n) ghiSuKienTrongDai(run, 'tam_quyen', loi); tt.ui.toast(loi); return 'khong_tick';
    });
    mod.addTickHook(function (ctx, years, h) {
      var run = ctx.run, d = extData(ctx);
      if (!run || !run.nhanVat || run.ketThuc) return;
      var namNay = Math.floor(run.nam || 1000);
      Object.keys(d.guards).forEach(function (k) { if (d.guards[k] && d.guards[k].namHetHan <= namNay) delete d.guards[k]; });
      if (d.tuDongSinh && h.random() < 0.25) {
        var famMod = tt.core['character/family'], dlId = Object.keys(run.npc || {}).find(function (id) { return run.npc[id] && run.npc[id].danhPhan === 'dao_lu' && run.npc[id].song !== false; });
        if (dlId && famMod && famMod.createChild) safe(function () { famMod.createChild(ctx, dlId); });
      }
      if (run.tongMon && run.tongMon.realm && run.tongMon.realm.open && namNay < run.tongMon.realm.openUntil) {
        (run.tongMon.realm.explorers || []).forEach(function (nid) { var n = run.npc && run.npc[nid]; if (n && n.song !== false) n.tuVi = (Number(n.tuVi) || 0) + 180 * ((Number(n.canhGioi) || 0) + 1); });
      }
      if (d._lastAutoYear !== namNay) {
        d._lastAutoYear = namNay;
        var tqNpc = d.tamQuyenId && run.npc && run.npc[d.tamQuyenId], tenTq = (tqNpc && tqNpc.song !== false) ? tqNpc.ten : 'Chấp Sự Đường';
        Object.keys(run.admin || {}).forEach(function (sid) {
          var adm = run.admin[sid]; if (!adm || adm.kind !== 'sect' || (adm.role !== 'head' && adm.role !== 'ancestor')) return;
          if (!d.sectInitYear) d.sectInitYear = {}; if (!d.sectInitYear[sid]) d.sectInitYear[sid] = namNay - 4;
          var tuoiTong = namNay - d.sectInitYear[sid];
          if (tuoiTong > 0 && tuoiTong % 10 === 5 && (!d.lastDaiBiYear || namNay - d.lastDaiBiYear[sid] >= 10)) {
            tt.game.modAction(EXT_ID, 'to_chuc_dai_bi', { sectId: sid, auto: true, chuTri: tenTq });
            tt.game.modAction(EXT_ID, 'mo_bi_canh_tong_mon', { sectId: sid, auto: true, chuTri: tenTq });
          } else if (tuoiTong > 0 && tuoiTong % 10 === 0 && (!d.lastDaiHoiYear || namNay - d.lastDaiHoiYear[sid] >= 10)) {
            if (!d.lastDaiHoiYear) d.lastDaiHoiYear = {}; d.lastDaiHoiYear[sid] = namNay;
            adm.outerCount = (Number(adm.outerCount) || 0) + 12; adm.menialCount = (Number(adm.menialCount) || 0) + 10;
            ghiSuKienTrongDai(run, 'tuyen_do', '🏮 Đến kỳ 10 năm Đại Hội Tuyển Đồ, ' + tenTq + ' thay mặt khai mở sơn môn, thu nhận 12 ngoại môn và 10 tạp dịch nhập tông!');
          }
        });
      }
    });

    // === KHỐI 3A: GIAO DIỆN TAB TAM BẢO, TẨY TỦY & THẾ LỰC ===
  function mkEl(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text !== undefined) n.textContent = text;
    return n;
  }
      function mkBtn(txt, onClick, primary, dis) {
    var b = mkEl('button', 'padding:5px 7px;border:1px solid #7a1f1a;border-radius:4px;cursor:pointer;font-size:11.5px;font-weight:700;white-space:nowrap;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;' + (primary ? 'background:#7a1f1a;color:#f3ead6;' : 'background:#efe6d2;color:#2b241d;'), txt);
    b.type = 'button';
    if (dis) { b.disabled = true; b.style.opacity = '0.45'; b.style.cursor = 'not-allowed'; }
    else {
      var lastRun = 0;
      var fire = function (e) {
        if (e) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); }
        var now = Date.now(); if (now - lastRun < 300) return; lastRun = now;
        try { onClick(); } catch (err) { if (window.__TD_TOAST) window.__TD_TOAST('Lỗi nút: ' + (err && err.message ? err.message : String(err))); }
      };
      b.onclick = fire; b.ontouchend = fire;
    }
    return b;
  }

  function renderExtTamBao(body, tt, redraw) {
    var d = extData(tt.state()), dk = d.doKiep;
    if (dk) {
      var box = mkEl('div', 'padding:8px;border:2px solid #7a1f1a;border-radius:6px;background:#efe6d2;display:grid;gap:6px;');
      box.append(
        mkEl('div', 'font-weight:700;color:#7a1f1a;', '⚡ ĐỘ KIẾP: ' + dk.ten + ' (Đạo ' + dk.dao + '/3)'),
        mkEl('div', 'font-size:11.5px;', 'Khí huyết hộ kiếp: ' + dk.hp + '/' + dk.maxHp + ' · Sát thương đạo này: ' + (dk.dmg[dk.dao - 1] || 0))
      );
      var rAct = mkEl('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rAct.append(
        mkBtn('🛡 Bày Trận (-' + (dk.phamMoi * 500) + ' LT)', function () { tt.game.modAction(EXT_ID, 'hanh_dong_do_kiep_tb', { act: 'tran' }); redraw(); }, false, dk.tran),
        mkBtn('💊 Uống Đan (' + dk.dan + '/2)', function () { tt.game.modAction(EXT_ID, 'hanh_dong_do_kiep_tb', { act: 'dan' }); redraw(); }, false, dk.dan >= 2),
        mkBtn('🌀 Dẫn Linh Khí', function () { tt.game.modAction(EXT_ID, 'hanh_dong_do_kiep_tb', { act: 'dan_linh' }); redraw(); }, false, dk.danLinh),
        mkBtn('🔥 Đốt ' + (dk.phamMoi * 5) + ' Năm Thọ', function () { tt.game.modAction(EXT_ID, 'hanh_dong_do_kiep_tb', { act: 'dot_tho' }); redraw(); }, false, dk.dotTho)
      );
      box.append(rAct, mkBtn('⚡ ĐÓN LÔI KIẾP NGAY', function () { tt.game.modAction(EXT_ID, 'hanh_dong_do_kiep_tb', { act: 'don_loi' }); redraw(); }, true));
      dk.log.slice(-3).forEach(function (l) { box.append(mkEl('div', 'font-size:11px;color:#4a3f32;', l)); });
      body.append(box); return;
    }
    ['kiem', 'giap', 'cp'].forEach(function (k) {
      var o = d.tb[k], c = mkEl('div', 'padding:7px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;display:grid;gap:4px;');
      c.append(mkEl('div', 'font-weight:700;color:#7a1f1a;', '⚔ ' + KEY_TO_TEN[k] + ' [' + PHAM_NAMES[o.pham] + '] (' + o.exp + '%)'));
      var r = mkEl('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      r.append(
        mkBtn('⚡ Độ Kiếp Thăng Phẩm', function () { tt.game.modAction(EXT_ID, 'bat_dau_do_kiep_tb', { key: k }); redraw(); }, true, o.lost || o.pham >= 8 || o.exp < 100),
        mkBtn('☯ Ấn Ký Luân Hồi', function () { tt.game.modAction(EXT_ID, 'ke_thua_tam_bao', { key: k }); }, false, o.lost)
      );
      c.append(r); body.append(c);
    });
  }

        var EXT_SCAN_CACHE = { key: '', list: [] }, EXT_LAST_SEED = '';
function quetLinhMachChuan(tt, force) {
  var ctx = safe(function () { return tt.game.readCtx(); }, null);
  var run = ctx && ctx.run, world = ctx && ctx.world;
  if (!run || !world) return [];
  if (run.seed && String(run.seed) !== EXT_LAST_SEED) { EXT_LAST_SEED = String(run.seed); EXT_SCAN_CACHE = { key: '', list: [] }; }
  var allMap = Boolean(EXT_CFG.toanBanDo), curInfo = safe(function () { return world.info(run.viTri); }, null);
  var curVung = (curInfo && curInfo.diaDanh && (curInfo.diaDanh.vung || curInfo.diaDanh.nuoc || curInfo.diaDanh.khu)) || '';
  var key = (run.seed || '') + '|' + run.viTri + '|' + Math.floor(run.nam || 0) + '|' + (EXT_CFG.heLo ? 1 : 0) + '|' + (allMap ? 1 : 0);
  if (!force && EXT_SCAN_CACHE.key === key && EXT_SCAN_CACHE.list.length) return EXT_SCAN_CACHE.list;
  var sqFn = tt.core && tt.core['world/spirit_qi'] && tt.core['world/spirit_qi'].spiritQi;
  var trFn = tt.core && tt.core['world/travel'] && tt.core['world/travel'].travelYears;
  var FD = tt.core && tt.core['admin/found'], DP = tt.core && tt.core['progress/dong_phu'];
  var known = new Set(run.daKhamPha || []), slots = Array.isArray(world.slots) ? world.slots : [], out = [];
  var cam = ['thon', 'tran', 'thanh', 'kinh_do', 'phuong_thi', 'tong_mon', 'quan_ai'];
  for (var i = 0; i < slots.length; i++) {
    var sl = slots[i], nc = run.noiChon && run.noiChon[sl.id], mine = Boolean(nc && (nc.chuNhan === 'nguoi_choi' || (run.tongMon && nc.chuNhan === run.tongMon.id)));
    if (!allMap && !EXT_CFG.heLo && !known.has(sl.id) && !mine && sl.id !== run.viTri) continue;
    var info = safe(function () { return world.info(sl.id); }, null);
    if (!info || !info.diaDanh || cam.indexOf(info.diaDanh.loai) !== -1) continue;
    if (!mine && nc && nc.chuNhan && nc.chuNhan !== 'nguoi_choi') continue;
    if (!mine && DP && typeof DP.lyDoKhongLap === 'function' && safe(function () { return DP.lyDoKhongLap(ctx, sl.id); }, null)) continue;
    var vungSl = info.diaDanh.vung || info.diaDanh.nuoc || info.diaDanh.khu || '';
    if (!allMap && curVung && vungSl && vungSl !== curVung) continue;
    var yr = run.viTri === sl.id ? 0 : (typeof trFn === 'function' ? safe(function () { return trFn(ctx, sl.id); }, null) : null);
    var counts = { linh_mach: 0, khoang_mach: 0, phuong_thi: 0 }, snNames = [], lSelf = info.diaDanh.loai;
    if (lSelf === 'linh_mach' || lSelf === 'khoang_mach') { counts[lSelf]++; snNames.push((info.ten || sl.id) + ' (Tại chỗ)'); }
    var banKinh = (FD && typeof FD.FOUND_RADIUS === 'number') ? FD.FOUND_RADIUS : 35;
    var plan = (FD && typeof FD.holdingPlan === 'function') ? safe(function () { return FD.holdingPlan(ctx, sl.id, banKinh); }, []) : [];
    if (Array.isArray(plan)) {
      plan.forEach(function (it) {
        var pSlot = typeof it === 'string' ? it : (it && (it.slot || it.id));
        if (!pSlot || pSlot === sl.id || (it && it.owner)) return;
        var pNc = run.noiChon && run.noiChon[pSlot];
        if ((pNc && pNc.chuNhan && pNc.chuNhan !== 'nguoi_choi') || (FD && typeof FD.holdOwner === 'function' && safe(function () { return FD.holdOwner(ctx, pSlot); }, null))) return;
        var pInf = safe(function () { return world.info(pSlot); }, null), pl = pInf && pInf.diaDanh && pInf.diaDanh.loai;
        if (pl === 'linh_mach' || pl === 'khoang_mach' || pl === 'phuong_thi') { counts[pl]++; snNames.push((pInf && pInf.ten) || pSlot); }
      });
    }
    var qi = typeof sqFn === 'function' ? Math.round((safe(function () { return sqFn(ctx, sl.id); }, 0) || 0) * 10) / 10 : (info.diaDanh.cap_nen || 0);
    var totalSn = counts.linh_mach + counts.khoang_mach + counts.phuong_thi;
    var snScore = counts.linh_mach * 45 + counts.khoang_mach * 35 + counts.phuong_thi * 25;
    var tenDep = (nc && nc.tenMoi) || info.ten || info.diaDanh.ten || sl.id;
    out.push({ slot: sl.id, ten: tenDep, loai: lSelf, vung: vungSl, qi: qi, yr: yr, mine: mine, isHere: run.viTri === sl.id, hasDongPhu: Boolean(nc && nc.dongPhu), counts: counts, totalSn: totalSn, snNames: snNames.slice(0, 6), snScore: snScore });
  }
  EXT_SCAN_CACHE = { key: key, list: out };
  return out;
}

          var lmFilter = 'tat_ca', lmQuery = '';
  function fmtYearsExt(n) {
    if (typeof n !== 'number' || !isFinite(n)) return '?';
    if (n < 1 / 24) return '<1 tháng';
    if (n < 1) return Math.max(1, Math.round(n * 12)) + ' tháng';
    var y = Math.floor(n), m = Math.round((n - y) * 12);
    if (m >= 12) { y++; m = 0; }
    return y + ' năm' + (m ? ' ' + m + 'th' : '');
  }
  function renderExtLinhMach(body, tt, redraw) {
    var mode = EXT_CFG.scanMode || 'gan_day', boDauLm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
    var ctx = safe(function () { return tt.game.readCtx(); }, null), curTen = (ctx && ctx.run && safe(function () { return ctx.world.info(ctx.run.viTri).ten; }, ctx.run.viTri)) || '';
    var topBar = mkEl('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border:1px solid #cbbd9f;border-radius:6px;background:#efe6d2;');
    topBar.append(mkEl('span', 'font-size:11.5px;font-weight:700;color:#2b241d;', '📍 Đang đứng: ' + curTen), mkBtn('🔄 Quét lại', function () { quetLinhMachChuan(tt, true); redraw(); }, true));
    var top = mkEl('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
    [['gan_day', '🧭 Quét Gần Đây'], ['san_nghiep', '🏰 Sản Nghiệp'], ['linh_khi', '🌬 Linh Khí Cao']].forEach(function (m) {
      var b = mkBtn(m[1], function () { EXT_CFG.scanMode = m[0]; saveExtCfg(); redraw(); }, mode === m[0]);
      b.style.padding = '5px 2px'; b.style.fontSize = '10.5px'; top.append(b);
    });
    var bar2 = mkEl('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
    var toanBanDo = Boolean(EXT_CFG.toanBanDo);
    bar2.append(
      mkBtn(toanBanDo ? '🗺️ Phạm vi: Toàn Bản Đồ' : '📍 Phạm vi: Vùng Đang Đứng', function () { EXT_CFG.toanBanDo = !EXT_CFG.toanBanDo; quetLinhMachChuan(tt, true); redraw(); }, toanBanDo),
      mkBtn(EXT_CFG.heLo ? '🔮 Hé lộ: BẬT' : '🗺 Hé lộ: Tắt', function () { EXT_CFG.heLo = !EXT_CFG.heLo; saveExtCfg(); quetLinhMachChuan(tt, true); redraw(); }, EXT_CFG.heLo)
    );
        var bar3 = mkEl('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;');
    [['tat_ca', 'Tất cả'], ['thanh_dia', '👑 Thánh Địa'], ['co_sn', 'Có Sản Nghiệp'], ['qi_cao', 'Linh Khí ≥2']].forEach(function (f) {
      var bf = mkBtn(f[1], function () { lmFilter = f[0]; redraw(); }, lmFilter === f[0]);
      bf.style.padding = '4px 2px'; bf.style.fontSize = '10px'; bar3.append(bf);
    });
    var inpLm = mkEl('input', 'width:100%;padding:6px 8px;border:1px solid #8c6239;border-radius:5px;background:#fffdf9;color:#2f1d10;font-size:11.5px;box-sizing:border-box;');
    inpLm.placeholder = '🔍 Tìm tên linh mạch, vùng đất không dấu...'; inpLm.value = lmQuery;
    var listWrap = mkEl('div', 'display:grid;gap:6px;');
    body.append(topBar, top, bar2, bar3, inpLm, listWrap);
    var isThanhDia = function (it) { return ((it.totalSn || 0) >= 1 && (it.qi || 0) >= 1.2) || (it.totalSn || 0) >= 2 || (it.qi || 0) >= 2.2; };
    function veDanhSachLm() {
      listWrap.innerHTML = '';
      var kw = boDauLm(lmQuery).trim(), ds = quetLinhMachChuan(tt, false).filter(function (it) {
        if (lmFilter === 'thanh_dia' && !isThanhDia(it)) return false;
        if (lmFilter === 'co_sn' && (it.totalSn || 0) <= 0) return false;
        if (lmFilter === 'qi_cao' && (it.qi || 0) < 2.0) return false;
        return !kw || boDauLm(it.ten + ' ' + (it.vung || '') + ' ' + (it.snNames || []).join(' ')).indexOf(kw) !== -1;
      });
      if (mode === 'san_nghiep') ds.sort(function (a, b) { return (b.isHere - a.isHere) || (b.hasDongPhu - a.hasDongPhu) || (b.snScore - a.snScore) || (b.qi - a.qi); });
      else if (mode === 'linh_khi') ds.sort(function (a, b) { return (b.qi - a.qi) || (b.snScore - a.snScore) || ((a.yr || 999) - (b.yr || 999)); });
      else ds.sort(function (a, b) { return ((a.yr || 999) - (b.yr || 999)) || (b.qi - a.qi) || (b.snScore - a.snScore); });
      if (!ds.length) { listWrap.append(mkEl('div', 'padding:8px;border:1px dashed #6b5a45;border-radius:6px;color:#6b6558;font-size:11.5px;', 'Chưa thấy ô đất hợp lệ nào (bấm "🔮 Hé lộ" hoặc "🗺️ Toàn Bản Đồ" để soi rộng hơn).')); return; }
      var TEN_DAT = { rung: 'Rừng', nui: 'Núi', coc: 'Cốc', dam: 'Đầm', dong: 'Động', dinh: 'Đỉnh', thac: 'Thác', hoang_mac: 'Hoang mạc', linh_mach: 'Linh mạch', khoang_mach: 'Khoáng mạch' };
      var incFn = tt.core && tt.core['world/holdings'] && tt.core['world/holdings'].holdingIncome;
      ds.slice(0, 40).forEach(function (it, idx) {
        var c = it.counts || {}, td = isThanhDia(it), borderClr = (it.isHere || it.hasDongPhu) ? '#1d6a94' : (td ? '#b91c1c' : ((it.qi >= 2.0 || it.snScore >= 40) ? '#2f6f3e' : '#8a6420'));
        var row = mkEl('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 8px;background:' + (td ? '#fdf3ea' : '#efe6d2') + ';border:1px solid #cbbd9f;border-left:4px solid ' + borderClr + ';border-radius:6px;font-size:11px;');
        var info = mkEl('div', 'flex:1;min-width:0;display:grid;gap:2px;');
        var tag = (td ? ' [👑 Thánh Địa]' : '') + (it.isHere ? ' (Đang đứng)' : (it.hasDongPhu ? ' (Động phủ ta)' : ' [' + (TEN_DAT[it.loai] || it.loai || 'Hoang dã') + ']'));
        var snParts = []; if (c.linh_mach) snParts.push(c.linh_mach + ' Linh mạch'); if (c.khoang_mach) snParts.push(c.khoang_mach + ' Khoáng mạch'); if (c.phuong_thi) snParts.push(c.phuong_thi + ' Phường thị');
        var inc = (typeof incFn === 'function' && ctx) ? safe(function () { return incFn(ctx, it.slot); }, 0) : 0;
        info.append(
          mkEl('div', 'font-weight:700;font-size:12px;color:' + (td ? '#991b1b' : '#2b241d') + ';', '#' + (idx + 1) + ' ' + (td ? '👑 ' : '') + it.ten + tag),
          mkEl('div', 'color:#2f6f3e;font-weight:700;', '🌬 Linh khí: ' + it.qi + ' · ' + (it.isHere ? 'Đang ở đây' : 'Đi mất: ' + fmtYearsExt(it.yr)) + (inc > 0 ? ' · 💰 +' + Math.round(inc) + ' LT/năm' : '')),
          mkEl('div', 'color:#7a1f1a;', snParts.length ? ('💎 Sản nghiệp vô chủ: ' + snParts.join(', ')) : '• Đất hoang dã yên tĩnh, không có sản nghiệp vô chủ kề bên')
        );
        if (it.snNames && it.snNames.length) info.append(mkEl('div', 'font-size:10.5px;color:#6b6558;', 'Gồm: ' + it.snNames.join(', ')));
        row.append(info, it.isHere ? mkBtn('✓ Tại đây', function () {}, false) : mkBtn('📍 Đi tới', function () {
          if (window.__TD_MAIN_WIN) { window.__TD_MAIN_WIN.remove(); window.__TD_MAIN_WIN = null; }
          safe(function () { tt.hud.setState(function (s) { return { bayToi: { slot: it.slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: it.slot, label: it.ten } }; }); });
        }, true));
        listWrap.append(row);
      });
    }
    inpLm.oninput = function () { lmQuery = inpLm.value; veDanhSachLm(); };
    veDanhSachLm();
  }

      var tenTheLucInp = '';
  function tenCanhGioi(cg, tcg) {
    var TEN_CG = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần', 'Luyện Hư', 'Hợp Thể', 'Đại Thừa', 'Độ Kiếp', 'Chân Tiên'];
    var TEN_TCG = ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đỉnh phong'];
    var c = Math.max(0, Math.min(TEN_CG.length - 1, Math.floor(Number(cg) || 0)));
    return c === 0 ? 'Phàm Nhân' : (TEN_CG[c] + ' ' + (TEN_TCG[Math.max(0, Math.min(3, Math.floor(Number(tcg) || 0)))] || 'Sơ kỳ'));
  }
  
  function moQuanChienNpc(tt, n1, n2, tieuDe, onXong) {
    if (!n1 || !n2 || document.getElementById('td-quan-chien-ov')) return;
    var SK = { kim: ['Canh Kim Kiếm Khí', 'Vạn Kiếm Quy Tông'], moc: ['Thanh Đằng Triền Nhiễu', 'Vạn Mộc Hồi Xuân'], thuy: ['Huyền Thủy Ba Đào', 'Thương Hải Nhất Kích'], hoa: ['Xích Viêm Phần Thiên', 'Liệt Hỏa Liêu Nguyên'], tho: ['Hậu Thổ Trấn Nhạc', 'Thái Sơn Áp Đỉnh'], bang: ['Hàn Băng Tuyệt Trận', 'Băng Phong Vạn Lý'], loi: ['Cửu Tiêu Thần Lôi', 'Tử Điện Cuồng Long'], phong: ['Thanh Phong Phá Lãng', 'Cửu Thiên Cuồng Phong'], am: ['Cửu U Đoạt Hồn', 'Hắc Ám Phệ Linh'], vo_sac: ['Vô Cực Kiếm Ý', 'Hỗn Nguyên Nhất Khí'] };
    var HE_T = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', bang: 'Băng', loi: 'Lôi', phong: 'Phong', am: 'Ám', vo_sac: 'Vô sắc' };
    var makeF = function (n) {
      var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0, hp = Math.round(110 + (cg * 4 + tcg) * 95);
      var hes = (n.linhCan && Array.isArray(n.linhCan.he) && n.linhCan.he.length) ? n.linhCan.he : ['vo_sac'];
      return { ten: n.ten || 'Võ sĩ', cg: tenCanhGioi(cg, tcg), he: hes[0], heTxt: hes.map(function (h) { return HE_T[h] || h; }).join('/'), hp: hp, maxHp: hp, mp: 4, maxMp: 10 + cg * 2, atk: Math.round(16 + (cg * 4 + tcg) * 14) };
    };
    var f1 = makeF(n1), f2 = makeF(n2), hiep = 1, paused = false, speed = 1, done = false;
    var ov = mkEl('div', 'position:fixed;inset:0;z-index:2147483640;background:rgba(18,12,8,.88);display:flex;align-items:center;justify-content:center;padding:10px;font-family:"Noto Serif",Georgia,serif;');
    ov.id = 'td-quan-chien-ov';
    var box = mkEl('div', 'width:min(95vw,460px);background:#f3ead6;border:2px solid #7a1f1a;border-radius:10px;padding:10px;display:grid;gap:7px;color:#2b241d;box-shadow:0 8px 28px rgba(0,0,0,.55);');
    var lblHiep = mkEl('div', 'text-align:center;font-weight:700;color:#7a1f1a;font-size:13px;', '⚔ ' + (tieuDe || 'ĐẤU TRƯỜNG QUAN CHIẾN') + ' · Hiệp 1');
    var mkCardF = function (f, tag) {
      var c = mkEl('div', 'padding:7px 9px;background:#efe6d2;border:1px solid #cbbd9f;border-left:4px solid ' + (tag === 1 ? '#b91c1c' : '#1d4ed8') + ';border-radius:6px;display:grid;gap:3px;');
      var top = mkEl('div', 'display:flex;justify-content:space-between;font-size:11px;color:#6b5a45;', '');
      top.append(mkEl('span', 'font-weight:700;', f.cg + ' · Hệ ' + f.heTxt), mkEl('span', '', tag === 1 ? 'Đài Đông' : 'Đài Tây'));
      var nm = mkEl('div', 'font-weight:700;font-size:13px;color:#2b241d;', f.ten);
      var hpTxt = mkEl('div', 'font-size:10.5px;display:flex;justify-content:space-between;', 'Khí huyết: ' + f.hp + '/' + f.maxHp);
      var hpBar = mkEl('div', 'height:7px;background:#d6cbb5;border-radius:4px;overflow:hidden;', '');
      var hpFill = mkEl('div', 'height:100%;width:100%;background:#b91c1c;transition:width .25s;', ''); hpBar.append(hpFill);
      var mpTxt = mkEl('div', 'font-size:10.5px;color:#1d4ed8;', 'Linh lực: ' + f.mp + '/' + f.maxMp + ' (+2,5/lượt)');
      c.append(top, nm, hpTxt, hpBar, mpTxt); return { el: c, hpTxt: hpTxt, hpFill: hpFill, mpTxt: mpTxt };
    };
    var ui2 = mkCardF(f2, 2), ui1 = mkCardF(f1, 1);
    var logBox = mkEl('div', 'height:130px;overflow-y:auto;padding:7px;background:#fffaf0;border:1px solid #cbbd9f;border-radius:6px;font-size:11px;display:grid;align-content:start;gap:4px;line-height:1.35;', '');
    var addLog = function (s, clr) { logBox.append(mkEl('div', 'color:' + (clr || '#2b241d') + ';', s)); logBox.scrollTop = logBox.scrollHeight; };
    addLog('❖ Tiếng trống diễn võ vang dội, ' + f1.ten + ' cùng ' + f2.ten + ' đồng thời thi lễ, linh khí bộc phát!', '#7a1f1a');
    var ctrl = mkEl('div', 'display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;');
    var bPause = mkBtn('⏸ Tạm dừng', function () { paused = !paused; bPause.textContent = paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'; }, false);
    var bSpd = mkBtn('⏩ Tốc độ x1', function () { speed = speed === 1 ? 2 : 1; bSpd.textContent = '⏩ Tốc độ x' + speed; }, false);
    var bClose = mkBtn('✕ Đóng Đài', function () { clearInterval(tm); ov.remove(); if (onXong) onXong(f1.hp >= f2.hp ? n1 : n2); }, true);
    ctrl.append(bPause, bSpd, bClose); box.append(lblHiep, ui2.el, logBox, ui1.el, ctrl); ov.append(box); document.body.appendChild(ov);
    var tm = setInterval(function () {
      if (paused || done) return;
      lblHiep.textContent = '⚔ ' + (tieuDe || 'ĐẤU TRƯỜNG QUAN CHIẾN') + ' · Hiệp ' + hiep;
      var atkTurn = function (a, d, dUi) {
        if (a.hp <= 0 || d.hp <= 0) return;
        a.mp = Math.min(a.maxMp, +(a.mp + 2.5).toFixed(1));
        var useBig = a.mp >= 4 && Math.random() < 0.65, poolSk = SK[a.he] || SK.vo_sac;
        var skName = useBig ? poolSk[1] : (Math.random() < 0.5 ? poolSk[0] : 'Ngự Kiếm Trảm');
        if (useBig) a.mp = +(a.mp - 4).toFixed(1);
        var dmg = Math.max(5, Math.round(a.atk * (useBig ? 1.55 : 0.95) * (0.85 + Math.random() * 0.35)));
        d.hp = Math.max(0, d.hp - dmg);
        dUi.hpTxt.textContent = 'Khí huyết: ' + d.hp + '/' + d.maxHp; dUi.hpFill.style.width = Math.round((d.hp / d.maxHp) * 100) + '%';
        addLog('• Hiệp ' + hiep + ': ' + a.ten + ' thúc động linh lực, thi triển [' + skName + '] đánh trúng ' + d.ten + ' gây ' + dmg + ' sát thương' + (useBig ? ' (Bạo kích)!' : '!'));
      };
      atkTurn(f1, f2, ui2); atkTurn(f2, f1, ui1);
      ui1.mpTxt.textContent = 'Linh lực: ' + f1.mp + '/' + f1.maxMp + ' (+2,5/lượt)'; ui2.mpTxt.textContent = 'Linh lực: ' + f2.mp + '/' + f2.maxMp + ' (+2,5/lượt)';
      if (f1.hp <= 0 || f2.hp <= 0 || hiep >= 18) {
        done = true; clearInterval(tm); var win = f1.hp >= f2.hp ? f1 : f2;
        addLog('🏆 Phân định thắng bại! ' + win.ten + ' kiếm thu vào vỏ, giành chiến thắng thuyết phục!', '#15803d');
      }
      hiep++;
    }, 950 / speed);
  }

    function renderExtTheLuc(body, tt, redraw) {
    var st = tt.state(), run = st && st.run, d = extData(st), admin = (run && run.admin) || {}, fLive = (run && run.factionLive) || {};
    var keys = Object.keys(admin).filter(function (k) { var a = admin[k]; return a && (a.kind === 'sect' || a.kind === 'clan') && (a.role === 'head' || a.role === 'ancestor'); });
    if (!keys.length) { body.append(mkEl('div', 'color:#6b6558;padding:8px;', 'Đạo hữu chưa lập Tông môn hay Gia tộc nào.')); return; }
    var HE_VN = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', bang: 'Băng', loi: 'Lôi', phong: 'Phong', am: 'Ám', vo_sac: 'Vô sắc' };
    var PHAM_VN = { vo: 'Vô', phe: 'Phế', tap: 'Tạp', ngu_hanh: 'Ngũ Hành', tam: 'Tam', song: 'Song', thien: 'Thiên', bien_di: 'Biến Dị', hon_don: 'Hỗn Độn' };
    var PC_VN = { phe: 'Phế', pham: 'Bình thường', thuong: 'Thường', kha: 'Khá', tot: 'Tốt', thien_tai: 'Thiên Tài', thien_kieu: 'Thiên Kiêu' };
    var TIER_UI = { mon_phai: { p: 1, ten: 'Nhất Phẩm · Môn Phái', ic: '⛩️', clr: '#57534e', bg: '#efe6d2' }, tong_mon: { p: 2, ten: 'Nhị Phẩm · Tông Môn', ic: '🏯', clr: '#15803d', bg: '#f0fdf4' }, dai_tong_mon: { p: 3, ten: 'Tam Phẩm · Đại Tông Môn', ic: '🏛️', clr: '#1d4ed8', bg: '#eff6ff' }, ho_quoc_tong: { p: 4, ten: 'Tứ Phẩm · Hộ Quốc Tiên Tông', ic: '🐉', clr: '#7e22ce', bg: '#faf5ff' }, tien_tong: { p: 5, ten: 'Ngũ Phẩm · Vô Thượng Thánh Địa', ic: '👑', clr: '#b91c1c', bg: '#fef2f2' }, hao_toc: { p: 1, ten: 'Nhất Phẩm · Hào Tộc', ic: '🏡', clr: '#57534e', bg: '#efe6d2' }, tieu_gia_toc: { p: 2, ten: 'Nhị Phẩm · Tiểu Gia Tộc', ic: '🏘️', clr: '#15803d', bg: '#f0fdf4' }, gia_toc: { p: 3, ten: 'Tam Phẩm · Thế Gia', ic: '🏯', clr: '#1d4ed8', bg: '#eff6ff' }, the_gia: { p: 4, ten: 'Tứ Phẩm · Cổ Tộc', ic: '🔱', clr: '#7e22ce', bg: '#faf5ff' }, hoang_toc: { p: 5, ten: 'Ngũ Phẩm · Đế Tộc', ic: '👑', clr: '#b91c1c', bg: '#fef2f2' } };
    keys.forEach(function (id) {
      var adm = admin[id], live = fLive[id] || {}, tenHienTai = live.ten || live.name || adm.ten || id;
      var tangHienTai = live.tier || live.tang || adm.tier || (adm.kind === 'clan' ? 'hao_toc' : 'mon_phai');
      var tui = TIER_UI[tangHienTai] || TIER_UI.mon_phai, isMax = tui.p >= 5;
      var deTuAo = (adm.outerCount || 0) + ((run.tongMon && run.tongMon.deTuAo) || 0);
      var card = mkEl('div', 'padding:8px;background:' + tui.bg + ';border:1.5px solid ' + tui.clr + ';border-left:4px solid ' + tui.clr + ';border-radius:6px;display:grid;gap:5px;');
      var hdr = mkEl('div', 'display:flex;align-items:center;gap:8px;');
      hdr.append(mkEl('div', 'width:38px;height:38px;border-radius:8px;background:#fffbf0;border:1.5px solid ' + tui.clr + ';display:grid;place-items:center;font-size:21px;flex-shrink:0;', tui.ic));
      var hCol = mkEl('div', 'flex:1;min-width:0;');
      hCol.append(mkEl('div', 'font-weight:700;color:' + tui.clr + ';font-size:12.5px;', tenHienTai + ' (' + '★'.repeat(tui.p) + ')'), mkEl('div', 'font-size:11px;font-weight:700;color:#4a3f32;', tui.ten + ' · Uy danh: ' + Math.round(adm.uyDanh || adm.prestige || 0)));
      hdr.append(hCol);
      card.append(hdr, mkEl('div', 'font-size:11px;color:#4a3f32;', '💰 Ngân khố: ' + Math.floor(adm.nganKho || adm.treasury || 0).toLocaleString('vi-VN') + ' LT' + (adm.kind === 'sect' ? (' · Ngoại môn: ' + deTuAo) : '')));
      var rowRename = mkEl('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
      var inp = mkEl('input', 'padding:5px;border:1px solid #6b5a45;border-radius:4px;background:#fffaf0;font-size:11.5px;');
      inp.placeholder = 'Nhập danh hiệu mới...'; inp.value = tenTheLucInp; inp.oninput = function () { tenTheLucInp = inp.value; };
            rowRename.append(inp, mkBtn('Đổi Tên', function () {
        if (!tenTheLucInp.trim()) { if (window.__TD_TOAST) window.__TD_TOAST('Vui lòng nhập danh hiệu mới trước khi đổi tên!'); return; }
        window.__TD_QL_THE_LUC(tt, id, 'doi_ten', tenTheLucInp); tenTheLucInp = ''; redraw();
      }, true));
      var gridAct = mkEl('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      var namNow = Math.floor(run.nam || 1000);
      if (!d.sectInitYear) d.sectInitYear = {}; if (!d.sectInitYear[id]) d.sectInitYear[id] = namNow - 5;
      var tuoiT = namNow - d.sectInitYear[id];
      var lastDh = (d.lastDaiHoiYear && d.lastDaiHoiYear[id]) || 0, choDh = (tuoiT > 0 && tuoiT % 10 === 0 && (!lastDh || namNow - lastDh >= 10)) ? 0 : Math.max(1, 10 - (tuoiT % 10));
      var lastDb = (d.lastDaiBiYear && d.lastDaiBiYear[id]) || 0, choDb = (tuoiT > 0 && tuoiT % 10 === 5 && (!lastDb || namNow - lastDb >= 10)) ? 0 : Math.max(1, (15 - (tuoiT % 10)) % 10 || 10);
      var coBc = Boolean(d.biCanhChoMo && d.biCanhChoMo[id] && d.biCanhChoMo[id].length);
      var dsSeats = window.__TD_LAY_DE_TU ? window.__TD_LAY_DE_TU(run, id) : [];
      var baoExt = function (m) { if (window.__TD_TOAST) window.__TD_TOAST(m); else tt.ui.toast(m); };
      gridAct.append(
        mkBtn(isMax ? '👑 Đã Đạt Ngũ Phẩm' : '⬆ Thăng Phẩm Thế Lực', function () { window.__TD_QL_THE_LUC(tt, id, 'thang_tang'); redraw(); }, !isMax, isMax),
        mkBtn('💰 Cống Hiến 10.000 LT', function () { window.__TD_QL_THE_LUC(tt, id, 'nap_kho', 10000); redraw(); }, false),
                adm.kind === 'sect' ? mkBtn(choDb > 0 ? ('⏳ Đại Bỉ (' + choDb + ' năm)') : '⚔ Khai Mở Đại Bỉ', function () {
          if (dsSeats.length >= 2) { var boc = dsSeats.slice().sort(function () { return Math.random() - 0.5; }); moQuanChienNpc(tt, run.npc[boc[0]], run.npc[boc[1]], 'CHUNG KẾT ĐẠI BỈ TÔNG MÔN', function () { window.__TD_CHAY_DAI_BI(tt, id, false); redraw(); }); }
          else { window.__TD_CHAY_DAI_BI(tt, id, false); redraw(); }
        }, choDb === 0, choDb > 0) : mkBtn('🏮 Sum Họp Tộc Nhân', function () { tt.game.modAction(EXT_ID, 'quan_ly_gia_pha', { act: 'sum_hop' }); redraw(); }, false),
        
                adm.kind === 'sect' ? mkBtn(coBc ? '🌀 Khai Mở Bí Cảnh' : '🔒 Bí Cảnh (Mở Sau Đại Bỉ)', function () {
          var topVao = (d.biCanhChoMo && d.biCanhChoMo[id]) || [];
          if (!topVao.length) { baoExt('Bí Cảnh chỉ khai mở 10 năm/lần ngay sau khi Đại Bỉ Tông Môn hạ màn!'); return; }
          delete d.biCanhChoMo[id]; if (!run.tongMon) run.tongMon = {};
          run.tongMon.realm = { open: true, openUntil: namNow + 10, explorers: topVao.slice() };
          if (!run.modData) run.modData = {};
          if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
          if (!run.modData[MOD_ID].baoKho) run.modData[MOD_ID].baoKho = { lt: 0, items: {}, congHien: {}, targetId: '', targetTen: '', logs: [], maxSlots: 100 };
          var bk = run.modData[MOD_ID].baoKho;
          if (!bk.items) bk.items = {}; if (!bk.congHien) bk.congHien = {}; if (!Array.isArray(bk.logs)) bk.logs = [];
          var poolBc = (tt.content && tt.content.items) ? Array.from(tt.content.items.values()).filter(function (it) {
            return it && it.loai !== 'lenh_bai' && it.id.indexOf('thien_dao_van_phap') === -1 && (it.pham_cap || 1) >= 2 && (it.pham_cap || 1) <= 6;
          }) : [];
          var tenDs = [], vatNop = [];
          topVao.forEach(function (nid) {
            var n = run.npc[nid]; if (!n) return;
            tenDs.push(n.ten); n.tuVi = (Number(n.tuVi) || 0) + 600 * ((Number(n.canhGioi) || 0) + 1);
            if (poolBc.length) {
              var pk = poolBc[Math.floor(Math.random() * poolBc.length)];
              bk.items[pk.id] = (bk.items[pk.id] || 0) + 1;
              var ch = (pk.pham_cap || 1) * 50; bk.congHien[nid] = (bk.congHien[nid] || 0) + ch;
              vatNop.push('[' + pk.ten + ']');
              bk.logs.unshift('Năm ' + namNow + ': ' + n.ten + ' thám hiểm Bí Cảnh nộp [' + pk.ten + '] (+' + ch + ' CH).');
            }
          });
          if (bk.logs.length > 30) bk.logs.length = 30;
          var loiBc = '🌀 Bí Cảnh 【' + tenHienTai + '】 khai mở 10 năm! Top Đại Bỉ (' + tenDs.join(', ') + ') tiến vào tu luyện & nộp ' + (vatNop.length ? vatNop.join(', ') : 'kỳ trân') + ' vào Bảo Khố!';
          if (!Array.isArray(d.suKienTrongDai)) d.suKienTrongDai = [];
          d.suKienTrongDai.unshift({ nam: namNow, loai: 'bi_canh', text: loiBc });
          safe(function () { if (tt.game && tt.game.store) tt.game.store.set('run', run); });
          baoExt(loiBc); redraw();

        }, coBc, !coBc) : mkBtn('👶 Sinh Hậu Duệ', function () { tt.game.modAction(EXT_ID, 'quan_ly_gia_pha', { act: 'sinh_hau_due' }); redraw(); }, false),
        adm.kind === 'sect' ? mkBtn(choDh > 0 ? ('⏳ Tuyển Đồ (' + choDh + ' năm)') : '🏮 Đại Hội Tuyển Đồ', function () { tt.game.modAction(EXT_ID, 'mo_dai_hoi_tuyen_do', { sectId: id }); redraw(); }, choDh === 0, choDh > 0 || Boolean(d.daiHoi)) : mkBtn('👶 Sinh Hậu Duệ', function () { tt.game.modAction(EXT_ID, 'quan_ly_gia_pha', { act: 'sinh_hau_due' }); redraw(); }, false),
        mkBtn('💰 Thu Thuế Ngân Khố', function () { window.__TD_QL_THE_LUC(tt, id, 'thu_thue'); redraw(); }, false)
      );
            card.append(rowRename, gridAct);
      var tcKhan = d.tauChuongKhan && d.tauChuongKhan[id];
      if (tcKhan) {
        var boxTc = mkEl('div', 'padding:8px;background:#fef2f2;border:1.5px solid #dc2626;border-radius:6px;display:grid;gap:5px;');
        boxTc.append(
          mkEl('div', 'font-weight:700;color:#b91c1c;font-size:12px;', '🚨 TẤU CHƯƠNG KHẨN CẤP (Năm ' + tcKhan.nam + ')'),
          mkEl('div', 'font-size:11px;color:#450a0a;line-height:1.35;', tcKhan.tieuDe)
        );
        var xuLyTc = function (dUd, dLt, loi, trucXuat) {
          adm.prestige = Math.min(100, Math.max(0, (Number(adm.prestige) || 0) + dUd));
          adm.uyDanh = Math.min(100, Math.max(0, (Number(adm.uyDanh) || Number(adm.prestige) || 0) + dUd));
          if (dLt) { adm.treasury = Math.max(0, (Number(adm.treasury) || 0) + dLt); adm.nganKho = Math.max(0, (Number(adm.nganKho) || 0) + dLt); }
          if (trucXuat && run.npc && run.npc[tcKhan.npcId]) { delete run.npc[tcKhan.npcId].theLuc; run.npc[tcKhan.npcId].danhPhan = 'tan_tu'; }
          delete d.tauChuongKhan[id];
          if (!Array.isArray(d.suKienTrongDai)) d.suKienTrongDai = [];
          d.suKienTrongDai.unshift({ nam: namNow, loai: 'tong_mon', text: loi });
          safe(function () { if (tt.game && tt.game.store) tt.game.store.set('run', run); });
          baoExt(loi); redraw();
        };
        var rTc = mkEl('div', 'display:grid;grid-template-columns:1fr;gap:4px;');
        rTc.append(
          mkBtn('⚔ Cường Ngạnh Bảo Vệ (-8 Uy danh · +3.000 LT)', function () { xuLyTc(-8, 3000, '⚔ Chưởng môn 【' + tenHienTai + '】 hạ lệnh hộ tống ' + tcKhan.npcTen + ' cùng dị bảo về núi, bất chấp thế lực bên ngoài dòm ngó (Uy danh -8, Ngân khố +3.000 LT)!', false); }, true),
          mkBtn('⚖ Đại Nghĩa Diệt Thân (+10 Uy danh · Trục xuất)', function () { xuLyTc(10, 0, '⚖ Chưởng môn 【' + tenHienTai + '】 công chính nghiêm minh, trục xuất ' + tcKhan.npcTen + ' khỏi sơn môn để giữ thanh danh thiên hạ (Uy danh +10)!', true); }, false),
          mkBtn('💰 Chi Tiền Hòa Giải (+3 Uy danh · -2.000 LT)', function () { if ((adm.treasury || 0) < 2000 && (adm.nganKho || 0) < 2000) { baoExt('Ngân khố không đủ 2.000 LT để hòa giải!'); return; } xuLyTc(3, -2000, '💰 Chưởng môn 【' + tenHienTai + '】 xuất 2.000 LT dàn xếp êm đẹp phong ba cho ' + tcKhan.npcTen + ' (Uy danh +3)!', false); }, false)
        );
        boxTc.append(rTc); card.append(boxTc);
      }

      if (adm.kind === 'sect') {
        var rTq = mkEl('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;align-items:center;'), selTq = mkEl('select', 'padding:5px;border:1px solid #6b5a45;border-radius:4px;background:#fffaf0;font-size:11px;');
        var o0 = mkEl('option', '', '-- Chọn Người Tạm Quyền Khi Bế Quan --'); o0.value = ''; selTq.append(o0);
        Object.keys(run.npc || {}).filter(function (nid) { var n = run.npc[nid]; return n && n.song !== false && !n.daChet && !n.chet && (['dao_lu', 'con', 'con_cai', 'do_de', 'de_tu'].indexOf(n.danhPhan) !== -1 || dsSeats.indexOf(nid) !== -1 || n.theLuc === id); }).forEach(function (nid) { var o = mkEl('option', '', run.npc[nid].ten + ' (' + tenCanhGioi(run.npc[nid].canhGioi, run.npc[nid].tieuCanhGioi) + ')'); o.value = nid; selTq.append(o); });
        selTq.value = d.tamQuyenId || ''; rTq.append(selTq, mkBtn('📜 Giao Ấn', function () {
          d.tamQuyenId = selTq.value; var nTq = selTq.value && run.npc && run.npc[selTq.value];
          var loiTq = nTq ? ('📜 Chưởng môn truyền ấn Tạm Quyền cho ' + nTq.ten + ' thay mặt xử lý tông vụ khi bế quan!') : '📜 Đã thu hồi ấn Tạm Quyền.';
          if (nTq) { if (!Array.isArray(d.suKienTrongDai)) d.suKienTrongDai = []; d.suKienTrongDai.unshift({ nam: namNow, loai: 'tam_quyen', text: loiTq }); }
          baoExt(loiTq); redraw();
        }, false)); card.append(rTq);
      }



      if (d.daiHoi && d.daiHoi.sectId === id) {
        var dh = d.daiHoi, boxDh = mkEl('div', 'padding:8px;background:#fdf3ea;border:1.5px solid #b91c1c;border-radius:6px;display:grid;gap:5px;');
        boxDh.append(mkEl('div', 'font-weight:700;color:#991b1b;', '🏮 ĐẠI HỘI TUYỂN ĐỒ (Vòng ' + dh.step + '/3 · Còn ' + dh.candidates.length + ' hạt giống)'));
        (dh.log || []).forEach(function (l) { boxDh.append(mkEl('div', 'font-size:11px;color:#4a3f32;line-height:1.35;', l)); });
        if (dh.step < 3) {
          var tenV = dh.step === 0 ? '⛰ Vòng 1: Vấn Tâm Lộ (+1 Tháng)' : (dh.step === 1 ? '🔮 Vòng 2: Trắc Linh Bi (+1 Tháng)' : '⚔ Vòng 3: Diễn Võ Đài (+1 Tháng)');
          boxDh.append(mkBtn(tenV, function () { tt.game.modAction(EXT_ID, 'vong_khao_hach_dai_hoi', {}); redraw(); }, true));
          if (dh.step === 2 && dh.candidates.length >= 2) boxDh.append(mkBtn('👁 Quan Chiến Diễn Võ Đài (Vòng 3)', function () { moQuanChienNpc(tt, run.npc[dh.candidates[0]], run.npc[dh.candidates[1]], 'DIỄN VÕ ĐÀI · TUYỂN ĐỒ VÒNG 3'); }, false));
        } else {
          dh.candidates.forEach(function (nid) { var n = run.npc && run.npc[nid]; if (n) boxDh.append(mkEl('div', 'padding:4px 6px;background:#fffaf0;border-left:3px solid #15803d;font-size:11px;', '✦ ' + n.ten + ' · ' + (PHAM_VN[(n.linhCan && n.linhCan.pham) || 'tap'] || 'Tạp') + ' linh căn')); });
          boxDh.append(mkBtn('🔔 Bế Mạc Đại Hội & Công Bố Kết Quả', function () { tt.game.modAction(EXT_ID, 'be_mac_dai_hoi', {}); redraw(); }, true));
        }
        card.append(boxDh);
      }
      body.append(card);
    });
  }

    // === KHỐI 3B: GIAO DIỆN TAB GIA PHẢ, LINH THÚ & PHÁ CHƯỚNG ===
  var selThan = '', selDeTu = '', selFam = '';
  function renderExtGiaPhaSuDo(body, tt, redraw) {
    var st = tt.state(), run = st && st.run, d = extData(st), npcs = (run && run.npc) || {};
    var boxGp = mkEl('div', 'padding:8px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;display:grid;gap:5px;');
    boxGp.append(mkEl('div', 'font-weight:700;color:#7a1f1a;', '🌳 Gia Phả Hệ Tộc & Hộ Đạo Giả'));
    var rGp1 = mkEl('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
    rGp1.append(
      mkBtn(d.tuDongSinh ? '✔ Tự Sinh Hậu Duệ: BẬT' : '✖ Tự Sinh Hậu Duệ: TẮT', function () { tt.game.modAction(EXT_ID, 'quan_ly_gia_pha', { act: 'toggle_auto' }); redraw(); }, d.tuDongSinh),
            mkBtn('🍵 Thúc Giục Khai Chi (45%)', function () { tt.game.modAction(EXT_ID, 'quan_ly_gia_pha', { act: 'sinh_hau_due' }); redraw(); }, true)
    );
    var dsThan = Object.keys(npcs).filter(function (id) {
      var n = npcs[id];
      return n && n.song !== false && !n.daChet && (n.danhPhan === 'dao_lu' || n.danhPhan === 'con' || n.danhPhan === 'chau');
    });
    var selT = mkEl('select', 'width:100%;padding:5px;border:1px solid #6b5a45;background:#fffaf0;font-size:11.5px;');
    var ot0 = mkEl('option', '', '-- Chọn người thân (' + dsThan.length + ') --'); ot0.value = ''; selT.append(ot0);
    dsThan.forEach(function (id) {
      var n = npcs[id], coHd = d.guards[id] ? ' [🛡 Hộ Đạo]' : '';
      var o = mkEl('option', '', n.ten + coHd); o.value = id; selT.append(o);
    });
    selT.value = selThan; selT.onchange = function () { selThan = selT.value; };
    var rGp2 = mkEl('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
    rGp2.append(
      mkBtn('🛡 Thuê Hộ Đạo Giả', function () { if (!selThan) return tt.ui.toast('Chọn người thân trước!'); tt.game.modAction(EXT_ID, 'quan_ly_gia_pha', { act: 'thue_ho_dao', npcKey: selThan }); redraw(); }, true),
      mkBtn('🏮 Sum Họp Gia Đình', function () { tt.game.modAction(EXT_ID, 'quan_ly_gia_pha', { act: 'sum_hop' }); redraw(); }, false)
    );
      boxGp.append(rGp1, selT, rGp2);
  var treeByGen = {}, roots = dsThan.filter(function (id) {
    var n = npcs[id];
    return n && n.danhPhan === 'con_cai' && (!n.cha || n.cha === 'player' || !npcs[n.cha]) && (!n.me || n.me === 'player' || !npcs[n.me]);
  });
  function buildTree(id, gen) {
    var n = npcs[id];
    if (!n || n.song === false || n.daChet) return;
    (treeByGen[gen] = treeByGen[gen] || []).push(n);
    Object.keys(npcs).forEach(function (cid) {
      var c = npcs[cid];
      if (c && cid !== id && (c.cha === id || c.me === id)) buildTree(cid, gen + 1);
    });
  }
  roots.forEach(function (rid) { buildTree(rid, 1); });
  Object.keys(treeByGen).sort(function (a, b) { return a - b; }).forEach(function (g) {
    var lbl = g === '1' ? 'Đời 1 (Con cái)' : (g === '2' ? 'Đời 2 (Cháu)' : (g === '3' ? 'Đời 3 (Chắt)' : 'Đời ' + g));
    var names = treeByGen[g].map(function (n) { return n.ten + (d.guards[n.id] ? ' [🛡]' : ''); }).join(', ');
    boxGp.append(mkEl('div', 'margin-top:4px;padding:4px 6px;background:#fffaf0;border-left:3px solid #8a5a2b;border-radius:4px;font-size:11px;', '🌿 ' + lbl + ': ' + names));
  });
  body.append(boxGp);

    var boxSd = mkEl('div', 'padding:8px;background:#efe6d2;border-left:4px solid #c9a032;border-radius:6px;display:grid;gap:5px;');
    boxSd.append(mkEl('div', 'font-weight:700;color:#7a1f1a;', '🎓 Bồi Dưỡng Sư Đồ & Thân Truyền'));
    var dsDt = Object.keys(npcs).filter(function (id) {
      var n = npcs[id];
      return n && n.song !== false && !n.daChet && (n.danhPhan === 'do_de' || n.danhPhan === 'de_tu' || n.danhPhan === 'bang_huu');
    });
    var selD = mkEl('select', 'width:100%;padding:5px;border:1px solid #6b5a45;background:#fffaf0;font-size:11.5px;');
    var od0 = mkEl('option', '', '-- Chọn đồ đệ / nhân tài (' + dsDt.length + ') --'); od0.value = ''; selD.append(od0);
    dsDt.forEach(function (id) { var o = mkEl('option', '', npcs[id].ten + ' (CG ' + (npcs[id].canhGioi || 0) + ')'); o.value = id; selD.append(o); });
    selD.value = selDeTu; selD.onchange = function () { selDeTu = selD.value; };
    var rSd = mkEl('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
    rSd.append(
      mkBtn('📜 Phong Thân Truyền', function () { if (!selDeTu) return tt.ui.toast('Chọn đồ đệ trước!'); tt.game.modAction(EXT_ID, 'boi_duong_su_do', { act: 'thu_than_truyen', npcKey: selDeTu }); redraw(); }, true),
      mkBtn('📖 Khai Thị Giảng Pháp', function () { if (!selDeTu) return tt.ui.toast('Chọn đồ đệ trước!'); tt.game.modAction(EXT_ID, 'boi_duong_su_do', { act: 'giang_phap', npcKey: selDeTu }); redraw(); }, false),
      mkBtn('🔮 Ngưng Kết Kim Đan', function () { if (!selDeTu) return tt.ui.toast('Chọn đồ đệ trước!'); tt.game.modAction(EXT_ID, 'boi_duong_su_do', { act: 'ngung_kim_dan', npcKey: selDeTu }); redraw(); }, false),
      mkBtn('⚡ Truyền Công Hóa Thần', function () { if (!selDeTu) return tt.ui.toast('Chọn đồ đệ trước!'); tt.game.modAction(EXT_ID, 'boi_duong_su_do', { act: 'truyen_cong_hoa_than', npcKey: selDeTu }); redraw(); }, true)
    );
    boxSd.append(selD, rSd);
    body.append(boxSd);
  }

  function renderExtLinhThu(body, tt, redraw) {
    var st = tt.state(), run = st && st.run, d = extData(st), list = (run && run.nguLinh) || [];
    var selF = mkEl('select', 'width:100%;padding:5px;border:1px solid #6b5a45;background:#fffaf0;font-size:11.5px;');
    var of0 = mkEl('option', '', '-- Chọn linh thú đưa vào Trận Bồi Dưỡng (' + list.length + ') --'); of0.value = ''; selF.append(of0);
    list.forEach(function (f) { var o = mkEl('option', '', (f.ten || f.id) + ' (CG ' + (f.canhGioi || 0) + ')'); o.value = f.id; selF.append(o); });
    selF.value = selFam; selF.onchange = function () { selFam = selF.value; };
    var rowAdd = mkEl('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
    rowAdd.append(selF, mkBtn('+ Đưa Vào Ô', function () { if (!selFam) return tt.ui.toast('Chọn linh thú trước!'); tt.game.modAction(EXT_ID, 'boi_duong_linh_thu', { act: 'dua_vao_o', famId: selFam }); redraw(); }, true));
    body.append(rowAdd);

    [0, 1].forEach(function (idx) {
      var fid = d.petSlots[idx], fam = fid ? list.find(function (f) { return f && f.id === fid; }) : null;
      var card = mkEl('div', 'padding:8px;background:#efe6d2;border-left:4px solid #7a1f1a;border-radius:6px;display:grid;gap:5px;');
      if (!fam) { card.append(mkEl('div', 'color:#6b6558;font-size:11.5px;', '🐉 Ô Bồi Dưỡng #' + (idx + 1) + ': Đang trống')); body.append(card); return; }
      card.append(mkEl('div', 'font-weight:700;color:#7a1f1a;', '🐉 Ô #' + (idx + 1) + ': ' + (fam.ten || fam.id) + ' · Thân thiết: ' + (fam.thanThiet || 0)));
      var grid = mkEl('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      grid.append(
        mkBtn('🍖 Cho Ăn Yêu Đan', function () { tt.game.modAction(EXT_ID, 'boi_duong_linh_thu', { act: 'cho_an_yeu_dan', slotIdx: idx }); redraw(); }, true),
        mkBtn('🧭 Phái Thám Hiểm', function () { tt.game.modAction(EXT_ID, 'boi_duong_linh_thu', { act: 'tham_hiem', slotIdx: idx }); redraw(); }, false),
        mkBtn('🥚 Tìm Bạn Đẻ Trứng', function () { tt.game.modAction(EXT_ID, 'boi_duong_linh_thu', { act: 'tim_ban_tinh', slotIdx: idx }); redraw(); }, false),
        mkBtn('✖ Rút Khỏi Ô', function () { tt.game.modAction(EXT_ID, 'boi_duong_linh_thu', { act: 'rut_khoi_o', slotIdx: idx }); redraw(); }, false)
      );
      card.append(grid); body.append(card);
    });
  }

  function renderExtPhaChuong(body, tt, redraw) {
    var st = tt.state(), nv = st && st.run && st.run.nhanVat;
    var dcRaw = nv && (nv.daoChuong || nv.chuong);
    var dcId = typeof dcRaw === 'string' ? dcRaw : (dcRaw && dcRaw.id) || '';
    var dcDef = (dcId && tt.content && tt.content.dao_chuong) ? tt.content.dao_chuong.get(dcId) : null;
    var info = DAO_CHUONG_INFO[dcId];
    var cardDc = mkEl('div', 'padding:8px;border:1px solid #cbbd9f;border-left:4px solid #8f2424;border-radius:6px;background:#efe6d2;display:grid;gap:6px;');
    if (!dcId) {
      cardDc.append(mkEl('div', 'font-weight:700;color:#2f6f3e;font-size:12.5px;', '✦ Đạo Tâm Thông Suốt (Không vướng Đạo Chướng)'));
    } else {
      cardDc.append(
        mkEl('div', 'font-weight:700;color:#7a1f1a;font-size:12.5px;', '⚠ Đang Vướng: ' + ((dcDef && dcDef.ten) || (info && info.ten) || dcId)),
        mkEl('div', 'font-size:11.5px;color:#4a3f32;', (dcDef && dcDef.goi_y) || (info && info.suKien) || 'Cần tìm cơ duyên phù hợp.')
      );
      var ngoList = (dcDef && Array.isArray(dcDef.ngo)) ? dcDef.ngo : [];
      if (ngoList.length) {
        ngoList.forEach(function (n) {
          cardDc.append(mkBtn('✨ Ngộ Đạo: ' + n.ten, function () {
            tt.game.modAction(EXT_ID, 'pha_dao_chuong_ext', { ngoId: n.id });
            tt.ui.toast('Lĩnh ngộ [' + n.ten + '], phá giải Đạo Chướng!'); redraw();
          }, true));
        });
      } else {
        cardDc.append(mkBtn('✨ Tham Ngộ Phá Chướng Ngay (+5 Đạo tâm)', function () {
          tt.game.modAction(EXT_ID, 'pha_dao_chuong_ext', {});
          tt.ui.toast('Đã phá giải Đạo Chướng!'); redraw();
        }, true));
      }
    }
    body.append(cardDc);
    Object.keys(DAO_CHUONG_INFO).forEach(function (k) {
      var d = DAO_CHUONG_INFO[k], item = mkEl('div', 'padding:6px 8px;border:1px solid #cbbd9f;border-radius:5px;background:#f7efe0;font-size:11px;');
      item.append(mkEl('div', 'font-weight:700;color:#7a1f1a;', '• ' + d.ten), mkEl('div', 'color:#4a3f32;margin-top:2px;', d.suKien));
      body.append(item);
    });
  }
    // === KHỐI 4A: GIAO DIỆN TAB HƯỚNG TU ===
    var htState = { dao: 'auto', tc: '', cg: 'auto', heSet: null, loai: 'all', kw: '' };
  function mkSelectExt(opts, val, onChange) {
    var s = mkEl('select', 'width:100%;padding:6px 8px;border:1px solid #cbbd9f;border-radius:5px;background:#fff8ec;color:#2b241d;font-family:inherit;font-size:11.5px;font-weight:700;');
    opts.forEach(function (o) {
      var op = document.createElement('option'); op.value = o.value; op.textContent = o.label;
      if (String(o.value) === String(val)) op.selected = true; s.append(op);
    });
    s.onchange = function () { onChange(s.value); }; return s;
  }

  function renderExtHuongTu(body, tt, redraw) {
    var st = tt.state() || {}, run = st.run || {}, nv = run.nhanVat;
    if (!nv) return;
    var lc = nv.linhCan || {}, dsHeGoc = Array.isArray(lc.he) ? lc.he : [];
    if (!htState.heSet) htState.heSet = new Set(dsHeGoc);
    if (!htState.tc) htState.tc = nv.theChat || 'the_chat.pham_the';
    var cgHienTai = Number(nv.canhGioi || 1), km = (nv.kinhMach && nv.kinhMach.trangThai) || [];
    var soMach = km.filter(function (x) { return x === 'thong'; }).length;

    var boxLoc = mkEl('div', 'padding:8px;border:1px solid #cbbd9f;border-radius:6px;background:#efe6d2;display:grid;gap:6px;');
    var optHuong = [{ value: 'auto', label: '✨ Tự động gợi ý theo Nhân vật hiện tại' }, { value: 'hop_tc', label: '☯ Chuyên tu Hợp Thể Chất đang chọn' }];
    HUONG_TU_27.forEach(function (h) { optHuong.push({ value: h.id, label: '🧭 ' + h.ten }); });
    var selGuide = HUONG_TU_27.find(function (h) { return h.id === htState.dao; }) || null;
    boxLoc.append(mkSelectExt(optHuong, htState.dao, function (v) {
      htState.dao = v;
      var g = HUONG_TU_27.find(function (x) { return x.id === v; });
      if (g) { htState.tc = g.tc; htState.heSet = new Set(g.he); }
      redraw();
    }));

    var tcList = [{ value: 'the_chat.pham_the', label: 'Thể chất: Phàm thể' }];
    Object.keys(THE_CHAT_GOI_Y).forEach(function (k) { tcList.push({ value: k, label: 'Thể chất: ' + THE_CHAT_GOI_Y[k].ten }); });
    boxLoc.append(mkSelectExt(tcList, htState.tc, function (v) { htState.tc = v; redraw(); }));

    boxLoc.append(mkSelectExt([
      { value: 'auto', label: 'Cảnh giới: Hiện tại (Bậc ' + cgHienTai + ') · Mạch mở ' + soMach },
      { value: '0', label: 'Phàm Nhân (Bậc 0)' }, { value: '1', label: 'Luyện Khí (Bậc 1)' },
      { value: '2', label: 'Trúc Cơ (Bậc 2)' }, { value: '3', label: 'Kết Đan (Bậc 3)' },
      { value: '4', label: 'Nguyên Anh (Bậc 4)' }, { value: '5', label: 'Hóa Thần+ (Bậc 5+)' },
      { value: 'all', label: 'Tất cả cảnh giới' }
    ], htState.cg, function (v) { htState.cg = v; redraw(); }));

    var gridHe = mkEl('div', 'display:grid;grid-template-columns:repeat(5,1fr);gap:4px;');
    HE_CFG.forEach(function (h) {
      var bat = htState.heSet.has(h.id);
      var b = mkBtn((bat ? '✓ ' : '') + h.ten, function () {
        if (htState.heSet.has(h.id)) htState.heSet.delete(h.id); else htState.heSet.add(h.id); redraw();
      }, bat);
      b.style.padding = '5px 2px'; b.style.fontSize = '10.5px'; gridHe.append(b);
    });
    boxLoc.append(gridHe); body.append(boxLoc);

       if (selGuide) {
      var tenTcChuan = (THE_CHAT_GOI_Y[selGuide.tc] && THE_CHAT_GOI_Y[selGuide.tc].ten) || selGuide.tc;
      var cardGuide = mkEl('div', 'padding:8px;border:1.5px solid #b45309;border-left:4px solid #7a1f1a;border-radius:6px;background:#fdf6e7;display:grid;gap:5px;font-size:11px;');
      cardGuide.append(
        mkEl('div', 'font-weight:700;color:#7a1f1a;font-size:12px;', '📜 Lộ Trình: ' + selGuide.ten),
        mkEl('div', 'color:#2b241d;', '• Lối chơi: ' + selGuide.loi),
        mkEl('div', 'color:#7c2d12;', '• Bái sư / Săn truyền thừa: ' + (selGuide.tong || 'Phường thị & Tông môn bản địa')),
        mkEl('div', 'color:#15803d;font-weight:700;', '• Combo chuẩn: Linh căn ' + selGuide.he.join('/').toUpperCase() + ' + ' + tenTcChuan + ' + KV [' + selGuide.kv + ']'),
                (function () {
                var bCb = mkEl('button', 'width:100%;padding:8px 10px;border:1.5px solid #facc15;border-radius:5px;background:#7a1f1a;color:#fef3c7;font-weight:700;font-size:12px;cursor:pointer;touch-action:manipulation;position:relative;z-index:5;', '⚡ Áp Dụng Combo Chuẩn (Đổi Linh Căn & Thể Chất)');
      bCb.type = 'button';
      bCb.onclick = function (e) {
        e.preventDefault(); e.stopPropagation();
        var ctx = safe(function () { return tt.game.readCtx(); }, null) || { run: run, content: tt.content };
        var nvNow = ctx.run && ctx.run.nhanVat;
        if (!nvNow) return;
        nvNow.linhCan = { pham: selGuide.pham || 'thien', he: selGuide.he.slice() };
        nvNow.theChat = selGuide.tc;
        safe(function () {
          var km = tt.core['character/kinh_mach'], rngMod = tt.core['kernel/rng'];
          var kmCu = nvNow.kinhMach, manhCu = kmCu ? structuredClone(kmCu.manh) : [], daLn = kmCu ? kmCu.daLinhNgo.slice() : [];
          var tcDef = tt.content.theChat.get(nvNow.theChat) || tt.content.theChat.get('the_chat.pham_the');
          var lcDef = tt.content.linhCan.get('linh_can.' + nvNow.linhCan.pham) || tt.content.linhCan.get('linh_can.song');
          var kmMoi = km.taoKinhMach(tcDef, nvNow.linhCan, rngMod.Rng.fromSeed(ctx.run.seed + ':combo:' + ctx.run.nam), lcDef);
          kmMoi.trangThai = km.docKhuon(tcDef).vung.map(function (v, i) { return v < 0 ? 'an' : (v <= nvNow.canhGioi ? 'thong' : kmMoi.trangThai[i]); });
          kmMoi.daLinhNgo = daLn; nvNow.kinhMach = kmMoi;
          manhCu.forEach(function (m) { if (!km.kiemTraDat(nvNow, tt.content, m)) nvNow.kinhMach.manh.push(m); else km.tuDatManh(nvNow, tt.content, m.item); });
        });
        safe(function () { if (tt.game && tt.game.store) tt.game.store.set('run', ctx.run); });
        htState.tc = selGuide.tc; htState.heSet = new Set(selGuide.he);
        if (window.__TD_TOAST) window.__TD_TOAST('✨ Đã đổi sang ' + tenTcChuan + ' & Linh căn ' + selGuide.he.join('/').toUpperCase() + '!');
        redraw();
      };

          return bCb;
        })()
      );
      body.append(cardGuide);
    } else if (THE_CHAT_GOI_Y[htState.tc]) {
      body.append(mkEl('div', 'padding:6px 8px;border:1px solid #cbbd9f;border-left:4px solid #3d8a4a;border-radius:5px;background:#f7efe0;font-size:11px;', '☯ ' + THE_CHAT_GOI_Y[htState.tc].loiKhuyen));
    }

    var inpSearch = mkEl('input', 'width:100%;padding:6px 8px;border:1px solid #8c6239;border-radius:5px;background:#fffdf9;color:#2f1d10;font-size:11.5px;box-sizing:border-box;');
    inpSearch.placeholder = '🔍 Tìm nhanh tên công pháp, pháp khí (gõ không dấu)...'; inpSearch.value = htState.kw || '';
    inpSearch.oninput = function () { htState.kw = inpSearch.value; redraw(); };
    var barLoai = mkEl('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
    [['all', '✦ Tất cả'], ['cong_phap', '📖 Công Pháp'], ['phap_khi', '⚔ Pháp Khí']].forEach(function (x) {
      var b = mkBtn(x[1], function () { htState.loai = x[0]; redraw(); }, htState.loai === x[0]);
      b.style.padding = '5px 4px'; b.style.fontSize = '11px'; barLoai.append(b);
    });
    body.append(inpSearch, barLoai);

    var cgLoc = htState.cg === 'auto' ? cgHienTai : (htState.cg === 'all' ? -1 : Number(htState.cg));
    var heChon = Array.from(htState.heSet), kwNorm = String(htState.kw || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
    var allItems = (tt.content && tt.content.items) ? Array.from(tt.content.items.values()) : [];
    var hopItems = allItems.filter(function (it) {
      if (!it || (it.loai !== 'cong_phap' && it.loai !== 'phap_khi')) return false;
      if (htState.loai !== 'all' && it.loai !== htState.loai) return false;
      if (kwNorm && String(it.ten || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').indexOf(kwNorm) === -1) return false;
      var cgIt = Number(it.canh_gioi || 0);
      if (cgLoc >= 0 && (cgIt < Math.max(0, cgLoc - 1) || cgIt > cgLoc + 1)) return false;
      var heIt = Array.isArray(it.he) ? it.he : String(it.he || 'vo_sac').split('|');
      var tagsIt = Array.isArray(it.tag) ? it.tag : String(it.tag || '').split('|').filter(Boolean);
      if (selGuide) return (selGuide.tags.some(function (t) { return tagsIt.indexOf(t) >= 0; }) || heIt.some(function (h) { return selGuide.he.indexOf(h) >= 0; }));
      return !heChon.length || heIt.some(function (h) { return heChon.indexOf(h) >= 0; }) || heIt.indexOf('vo_sac') >= 0;
       }).sort(function (a, b) {
      var pa = Number(a.pham_cap || 1), pb = Number(b.pham_cap || 1);
      var da = pa === 8 ? 99 : Math.abs(pa - (cgHienTai + 1)), db = pb === 8 ? 99 : Math.abs(pb - (cgHienTai + 1));
      return (da - db) || (pa - pb);
    }).slice(0, 20);

    if (!hopItems.length) body.append(mkEl('div', 'padding:8px;color:#6b6558;font-size:11.5px;', 'Không có vật phẩm khớp bộ lọc. Hãy chọn "Tất cả cảnh giới" hoặc thêm hệ linh căn.'));
    hopItems.forEach(function (it) {
      var hinhStr = Array.isArray(it.hinh) ? it.hinh.join(',') : String(it.hinh || 'X'), soO = hinhStr.replace(/[^XAB]/g, '').length;
      var box = mkEl('div', 'padding:7px 9px;border:1px solid #cbbd9f;border-left:4px solid ' + (it.loai === 'cong_phap' ? '#7a1f1a' : '#2563eb') + ';border-radius:6px;background:#f7efe0;display:grid;gap:2px;font-size:11.5px;');
      box.append(
        mkEl('div', 'font-weight:700;color:#7a1f1a;', (it.loai === 'cong_phap' ? '[Công pháp]' : '[Pháp khí]') + ' Phẩm ' + (it.pham_cap || 1) + ' ' + it.ten),
        mkEl('div', 'color:#4a3f32;font-size:11px;', '• Hệ: ' + (Array.isArray(it.he) ? it.he.join('/') : (it.he || 'vô sắc')).toUpperCase() + ' · Ma trận: ' + hinhStr + ' (' + soO + ' ô)'),
        mkEl('div', 'color:#2f6f3e;font-size:11px;font-weight:700;', '• Cách tìm: ' + giaiMaNguonGoc(it, run, tt))
      );
      body.append(box);
    });
  }

      // === KHỐI 4B: KẾT NỐI TAB MỞ RỘNG & ĐĂNG KÝ MOD ===
    function mountExtFab(tt) {
    function tinhDiemNpc(n) {
      if (!n) return { chienLuc: 0, thienPhu: 0 };
      var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0;
      var pMap = { vo: 5, phe: 10, tap: 20, ngu_hanh: 30, tam: 45, song: 65, bien_di: 85, thien: 110, hon_don: 140 };
      var pcMap = { phe: 5, pham: 15, thuong: 25, kha: 45, tot: 65, thien_tai: 95, thien_kieu: 130 };
      var pLc = pMap[(n.linhCan && n.linhCan.pham) || 'tap'] || 20, pPc = pcMap[n.phamChat] || 20;
      var pTc = (n.theChat && n.theChat !== 'the_chat.pham_the') ? 75 : 10;
      return {
        chienLuc: Math.round((cg * 4 + tcg + 1) * 180 + pLc * 2.5 + pPc * 2 + pTc * 3 + (Number(n.tuVi) || 0) * 0.05),
        thienPhu: Math.round(pLc * 3 + pPc * 3 + pTc * 4 + cg * 80 + tcg * 20)
      };
    }
    window.__TD_RENDER_EXT_TAB = function (targetBody, tabKey, redrawMain) {

      if (tabKey === 'tb') {
        var kExt = 'mod:' + EXT_ID + ':data', oExt = {};
        try { oExt = JSON.parse(localStorage.getItem(kExt) || '{}') || {}; } catch (_) {}
        if (window.__TD_TB_STATE) {
          oExt.tb = oExt.tb || {};
          ['kiem', 'giap', 'cp'].forEach(function (k) {
            var s1 = window.__TD_TB_STATE[k], s2 = oExt.tb[k];
            if (s1 && (!s2 || (s1.pham * 1000 + s1.exp) > (s2.pham * 1000 + s2.exp))) oExt.tb[k] = Object.assign({}, s1);
          });
          try { localStorage.setItem(kExt, JSON.stringify(oExt)); } catch (_) {}
        }
        renderExtTamBao(targetBody, tt, function () {
          try {
            var cur = JSON.parse(localStorage.getItem(kExt) || '{}') || {};
            if (cur.tb) window.__TD_TB_STATE = JSON.parse(JSON.stringify(cur.tb));
          } catch (_) {}
          redrawMain();
        });
      } else if (tabKey === 'lm') renderExtLinhMach(targetBody, tt, redrawMain);
      else if (tabKey === 'tl') renderExtTheLuc(targetBody, tt, redrawMain);
            else if (tabKey === 'gp') renderExtGiaPhaSuDo(targetBody, tt, redrawMain);
      else if (tabKey === 'sk') {
        var stSk = tt.state(), runSk = stSk && stSk.run, dSk = extData(stSk), dsSk = (dSk && dSk.suKienTrongDai) || [];
        targetBody.append(mkEl('div', 'font-weight:700;color:#7a1f1a;font-size:12.5px;', '📜 Biên Niên Sử · Sự Kiện Trọng Đại Tông Tộc'));
        if (!dsSk.length) { targetBody.append(mkEl('div', 'padding:10px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11.5px;', 'Thiên cơ bình lặng, tông môn chưa ghi nhận biến cố trọng đại nào.')); }
        dsSk.forEach(function (ev) {
          var clr = ev.loai === 'dai_bi' ? '#b91c1c' : (ev.loai === 'bi_canh' ? '#7e22ce' : (ev.loai === 'tam_quyen' ? '#1d4ed8' : '#15803d'));
          var cardEv = mkEl('div', 'padding:7px 9px;background:#efe6d2;border:1px solid #cbbd9f;border-left:4px solid ' + clr + ';border-radius:6px;display:grid;gap:2px;');
          cardEv.append(mkEl('div', 'font-size:10.5px;font-weight:700;color:' + clr + ';', '✦ Năm ' + ev.nam), mkEl('div', 'font-size:11.5px;color:#2b241d;line-height:1.4;', ev.text));
          targetBody.append(cardEv);
        });
      } else if (tabKey === 'bxh') {
        var stB = tt.state(), runB = stB && stB.run, npcsB = (runB && runB.npc) || {}, namB = Math.floor((runB && runB.nam) || 1000);
        var bMode = EXT_CFG.bxhMode || 'cong_hien';
        var rTabB = mkEl('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
        [['cong_hien', '🏆 Cống Hiến Kho'], ['chien_luc', '⚔ Chiến Lực'], ['thien_phu', '🌟 Thiên Phú (<500t)']].forEach(function (m) {
          var bm = mkBtn(m[1], function () { EXT_CFG.bxhMode = m[0]; saveExtCfg(); redrawMain(); }, bMode === m[0]);
          bm.style.padding = '5px 2px'; bm.style.fontSize = '10.5px'; rTabB.append(bm);
        });
        targetBody.append(rTabB);
        var listB = [];
        if (bMode === 'cong_hien') {
          var chMap = (runB && runB.modData && runB.modData[MOD_ID] && runB.modData[MOD_ID].baoKho && runB.modData[MOD_ID].baoKho.congHien) || {};
          Object.keys(chMap).forEach(function (nid) { var n = npcsB[nid]; if (n && n.song !== false && !n.daChet && (chMap[nid] || 0) > 0) listB.push({ n: n, val: Math.floor(chMap[nid]), unit: ' điểm cống hiến' }); });
        } else {
          Object.keys(npcsB).forEach(function (nid) {
            var n = npcsB[nid]; if (!n || n.song === false || n.daChet || n.chet) return;
            var tuoi = typeof n.namSinh === 'number' ? (namB - n.namSinh) : Number(n.tuoi || 16);
            if (bMode === 'thien_phu' && tuoi >= 500) return;
            var sc = tinhDiemNpc(n);
            listB.push({ n: n, tuoi: Math.max(0, Math.floor(tuoi)), val: bMode === 'chien_luc' ? sc.chienLuc : sc.thienPhu, unit: bMode === 'chien_luc' ? ' chiến lực' : ' điểm thiên phú' });
          });
        }
        listB.sort(function (a, b) { return b.val - a.val; });
        if (!listB.length) { targetBody.append(mkEl('div', 'padding:10px;border:1px dashed #cbbd9f;border-radius:6px;color:#6b6558;font-size:11.5px;', 'Bảng vàng hiện chưa có danh tính nào được ghi nhận.')); }
        listB.slice(0, 20).forEach(function (it, idx) {
          var med = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : ('#' + (idx + 1))));
          var rowB = mkEl('div', 'display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:' + (idx < 3 ? '#fdf3ea' : '#efe6d2') + ';border:1px solid #cbbd9f;border-left:4px solid ' + (idx === 0 ? '#b91c1c' : (idx < 3 ? '#d97706' : '#6b5a45')) + ';border-radius:5px;font-size:11.5px;');
          rowB.append(mkEl('span', 'font-weight:700;color:#2b241d;', med + ' ' + it.n.ten + (it.tuoi !== undefined ? (' (' + it.tuoi + 't)') : '') + ' · ' + tenCanhGioi(it.n.canhGioi, it.n.tieuCanhGioi)), mkEl('span', 'font-weight:700;color:#7a1f1a;', it.val.toLocaleString('vi-VN') + it.unit));
          targetBody.append(rowB);
        });
      }
      else if (tabKey === 'lt') renderExtLinhThu(targetBody, tt, redrawMain);
      else renderExtHuongTu(targetBody, tt, redrawMain);
      }
        }; window.__TD_MOUNT_EXT_FAB = mountExtFab;
  }

  (window.tuTienMods = window.tuTienMods || []).push({
    id: EXT_ID, name: 'Thiên Đạo : Mở Rộng Toàn Diện', version: '2.0.0', author: 'Thiên Đạo', apiVersion: 1,
            boot: function (tt, mod) { registerAllExtActions(tt, mod); },

    ready: function (tt) {
            if (typeof window.__TD_MOUNT_EXT_FAB === 'function') window.__TD_MOUNT_EXT_FAB(tt);

      var _tick = 0;
      setInterval(function () {
        var st = safe(function () { return tt.state(); }, null);
                if (!st || !st.run || !st.run.nhanVat) return;
                var bodyTxt = document.body ? document.body.textContent : '';
                        if (bodyTxt.indexOf('Huyết độn:') !== -1 && !document.getElementById('td-thien-uy-btn')) {
          var boxBc = document.querySelector('.tran-bo-chay-lua-chon');
          var cfgRaw0 = safe(function () { return JSON.parse(localStorage.getItem('mod:' + MOD_ID + ':cfg') || '{}'); }, {});
          var mdChinh0 = (st.run.modData && st.run.modData[MOD_ID]) || {};
          var kvNow = (cfgRaw0.kvBySeed && cfgRaw0.kvBySeed[(st.run && st.run.seed) || 'default']) || mdChinh0.kvId || 'thien_menh';
          if (boxBc && kvNow === 'thien_menh') {
            var bUy = document.createElement('button');
            bUy.id = 'td-thien-uy-btn';
            bUy.type = 'button';
            bUy.style.cssText = 'width:100%;padding:9px 10px;margin-bottom:6px;background:linear-gradient(90deg,#7a1f1a,#9a3412);color:#fef08a;border:1.5px solid #facc15;border-radius:5px;font-weight:700;font-size:12.5px;text-align:left;cursor:pointer;box-shadow:0 2px 6px rgba(122,31,26,.35);';
            bUy.textContent = '⚡ Phóng thích Thiên Uy: Uy áp kinh thiên, chấn nhiếp kẻ địch tự lui (100%)';
            bUy.onclick = function () { tt.game.modAction(MOD_ID, 'thien_uy_doa_lui', {}); };
            boxBc.insertBefore(bUy, boxBc.firstChild);
          }
        }
        
               if (bodyTxt.indexOf('Thể chất') !== -1) {
          var mdChinh = (st.run.modData && st.run.modData[MOD_ID]) || {};
          var cfgRaw = safe(function () { return JSON.parse(localStorage.getItem('mod:' + MOD_ID + ':cfg') || '{}'); }, {});
          var seedNow = ((st.run && st.run.seed) || 'default') + ((st.run && st.run.kiep > 1) ? ('_k' + st.run.kiep) : '');
          var kvId = mdChinh.kvId || (cfgRaw.kvBySeed && cfgRaw.kvBySeed[seedNow]) || 'thien_menh';
          var elKvCu = document.getElementById('td-ext-kv-row');

                            var KV_MAP = {
            thien_menh: ['[Tiên Phẩm] Thiên Mệnh Chi Tử', 'Khí vận +5, đột phá +15%, Thiên Uy trấn áp đầu trận & đi đường nhặt bảo vật chuẩn cảnh giới.', '#b91c1c'],
            hon_nguyen: ['[Tiên Phẩm] Hỗn Nguyên Đạo Thai', 'Khai thông +2 ô kinh mạch, linh lực kinh mạch +25%, đột phá +10%.', '#b91c1c'],
            dan_thanh: ['[Thần Phẩm] Đan Đạo Chí Tôn', 'Luyện đan +25% (tăng tỷ lệ thành đan Thượng & Cực hạng), mỗi khi luyện đan có cơ duyên cảm ngộ đan đạo, bồi dưỡng chỉ số bản nguyên.', '#7e22ce'],
            ngo_tinh: ['[Thần Phẩm] Ngộ Tính Nghịch Thiên', 'Ngộ tính +6, đột phá +10%, linh lực kinh mạch +15%.', '#7e22ce'],
            thien_luan: ['[Thần Phẩm] Thiên Luân Chi Nhãn', 'Thần thức +5, ngộ tính +2, sát thương +15%, nhìn thấu ý định & sao chép chiêu/bảo vật địch.', '#7e22ce'],
            kiem_dao: ['[Thánh Phẩm] Kiếm Tâm Thông Minh', 'Sát thương kiếm tu (tag Kiếm) +30%, linh lực kinh mạch +15%, khai thông +1 ô.', '#1d4ed8'],
            luyen_khi: ['[Thánh Phẩm] Thiên Công Thần Tượng', 'Luyện bảo & chế phù +25%, sát thương +12%, khí huyết tối đa +15%.', '#1d4ed8'],
            van_phap: ['[Thánh Phẩm] Vạn Pháp Bất Xâm', 'Đạo tâm +5, khí huyết tối đa +25%, giảm 15% sát thương phải chịu.', '#1d4ed8'],
            truong_sinh: ['[Địa Phẩm] Trường Sinh Bất Lão', 'Căn cốt +5, khí huyết tối đa +30%, thọ nguyên +100 năm.', '#15803d'],
            tai_than: ['[Địa Phẩm] Tài Thần Giáng Thế', 'Khí vận +6, giá bán +30%, nhận +5.000 LT & tự thu 1k–80k LT/năm theo cảnh giới.', '#15803d']
          };
          var kvInfo = KV_MAP[kvId] || ['[Thánh Phẩm] ' + kvId, 'Tiên thiên khí vận đặc biệt.', '#1d4ed8'];
          var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
          var node = null, rowTc = null;
          while ((node = walker.nextNode())) {
            if (node.nodeValue && node.nodeValue.trim() === 'Thể chất') {
              var p = node.parentElement;
              while (p && p !== document.body && p.children.length < 2) p = p.parentElement;
              if (p && p !== document.body && p.children.length >= 2) { rowTc = p; break; }
            }
          }
          if (rowTc && rowTc.parentElement) {
            if (!elKvCu || elKvCu.parentElement !== rowTc.parentElement) {
              if (elKvCu) elKvCu.remove();
              elKvCu = rowTc.cloneNode(true);
              elKvCu.id = 'td-ext-kv-row';
              rowTc.parentElement.insertBefore(elKvCu, rowTc);
            }
            var cells = elKvCu.children;
            if (cells[0]) cells[0].textContent = 'Tiên thiên khí vận';
            if (cells[1]) { cells[1].textContent = '✦ ' + kvInfo[0]; cells[1].style.color = kvInfo[2]; cells[1].style.fontWeight = '700'; }
            elKvCu.style.cursor = 'pointer';
            elKvCu.onclick = function () { tt.ui.toast('✦ ' + kvInfo[0] + ': ' + kvInfo[1]); };
          }
        }
      }, 400);
    }
  });
})();

// === BỘ QUÉT & CẢNH BÁO XUNG ĐỘT MOD ĐA TÁC GIẢ ===
(function () {
  'use strict';
  if (window.__TD_CONFLICT_WATCHER) return;
  window.__TD_CONFLICT_WATCHER = true;

  var MOD_ID = 'thien_dao_van_phap_quy_tong';
  var MOD_AN_TOAN = ['van_kiep_hoa_do_giam', 'van_kiep_cau_tu'];
  var KW_CHUC_NANG = ['thien dao', 'tong hop', 'van phap', 'quy nhat', 'gia toc', 'hau cung', 'dao lu', 'cau tu', 'ke thua', 'luan hoi', 'linh can', 'the chat', 'tay tuy', 'khi van', 'gacha', 'tui do', 'bao kho', 'linh thu', 'su do', 'dao chuong', 'pha chuong', 'tam bao', 'linh mach', 'tong mon', 'the luc', 'harem', 'all in one'];
  var boDau = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };

  function quetXungDot(tt) {
    var canhBao = [], seen = new Set();
    var dsMod = (Array.isArray(tt.mods) ? tt.mods : []).concat(Array.isArray(window.tuTienMods) ? window.tuTienMods : []);
    dsMod.forEach(function (m) {
      if (!m || !m.id || m.id === MOD_ID || m.id.indexOf(MOD_ID) === 0 || MOD_AN_TOAN.indexOf(m.id) !== -1 || seen.has(m.id)) return;
      seen.add(m.id);
      var txt = boDau((m.id || '') + ' ' + (m.name || '') + ' ' + (m.description || ''));
      var kwTrung = KW_CHUC_NANG.filter(function (k) { return txt.indexOf(k) !== -1; });
      if (kwTrung.length) {
        var tacGia = m.author ? (' - Tác giả: ' + m.author) : '';
        canhBao.push('• [' + (m.name || m.id) + tacGia + '] (Trùng chức năng: ' + kwTrung.slice(0, 3).join(', ') + ')');
      }
    });
    try {
      var rep = tt.game && typeof tt.game.modReport === 'function' ? tt.game.modReport() : null;
      var clashes = (rep && Array.isArray(rep.clashes)) ? rep.clashes : [];
      clashes.forEach(function (c) {
        var s = JSON.stringify(c || '');
        if (s.indexOf(MOD_ID) !== -1) canhBao.push('• Đè dữ liệu lõi tại [' + (c.key || c.id || 'cân bằng/hook') + '] (nguy cơ crash cao)');
      });
    } catch (_) {}
    window.__TD_CONFLICT_LIST = canhBao;
    return canhBao;
  }

  window.__TD_SCAN_CONFLICTS = quetXungDot;
  (window.tuTienMods = window.tuTienMods || []).push({
    id: MOD_ID + '_watcher', name: 'Thiên Đạo : Giám Sát Xung Đột', version: '3.5.1', author: 'Thiên Đạo', apiVersion: 1,
    ready: function (tt, mod) {
      setTimeout(function () {
        var list = quetXungDot(tt);
        if (list.length) {
          tt.ui.toast('🚨 CẢNH BÁO CRASH: Phát hiện ' + list.length + ' mod xung đột! Mở bảng ☯ để xem chi tiết.');
          mod.log('Cảnh báo xung đột:', list);
        }
      }, 2500);
    }
  });
})();

// === HOÀN THIỆN TAM BẢO: KHAI BÁO VẬT PHẨM & SỨC MẠNH TẤN CẤP ===
(function () {
  'use strict';
    if (window.__TD_TAM_BAO_POWER_LOADED) return;
  window.__TD_TAM_BAO_POWER_LOADED = true;

  var MOD_ID = 'thien_dao_van_phap_quy_tong_core';
  var KIEM_ID = 'item.thien_dao_van_phap_quy_tong_kiem';

  var GIAP_ID = 'item.thien_dao_van_phap_quy_tong_giap';
  var CP_ID = 'item.thien_dao_van_phap_quy_tong_cong_phap';
  var TB_SET = new Set([KIEM_ID, GIAP_ID, CP_ID]);
  var PHAM_NAMES = ['', 'Phàm phẩm', 'Hoàng phẩm', 'Huyền phẩm', 'Địa phẩm', 'Thiên phẩm', 'Tiên phẩm', 'Thần phẩm', 'Nghịch Thiên'];
  var PHAM_MULT = [0, 1.0, 1.8, 3.0, 4.8, 7.5, 11.5, 17.0, 25.0];

  function getTbState(st) {
    var d = (st && st.run && st.run.modData && st.run.modData[MOD_ID]) || {};
    var tb = d.tb || {};
    return {
      kiem: Object.assign({ pham: 1, exp: 0, lost: false }, tb.kiem),
      giap: Object.assign({ pham: 1, exp: 0, lost: false }, tb.giap),
      cp: Object.assign({ pham: 1, exp: 0, lost: false }, tb.cp)
    };
  }
  function getPham(st, id) {
    var tb = getTbState(st);
    return id === KIEM_ID ? tb.kiem.pham : (id === GIAP_ID ? tb.giap.pham : (id === CP_ID ? tb.cp.pham : 1));
  }

    (window.tuTienMods = window.tuTienMods || []).push({
    id: 'thien_dao_tambao_core', name: 'Thiên Đạo : Tam Bảo Bản Nguyên', version: '1.0.0', author: 'Thiên Đạo', apiVersion: 1,
    boot: function (tt, mod) {
      
      mod.modify('itemTile', function (inp) {
        return TB_SET.has(inp.item) ? Object.assign({}, inp.value, { pham: getPham(tt.state(), inp.item) }) : inp.value;
      });
      mod.modify('itemCard', function (inp) {
        return TB_SET.has(inp.item) ? Object.assign({}, inp.value, { pham: { label: PHAM_NAMES[getPham(tt.state(), inp.item)] || 'Phàm phẩm' } }) : inp.value;
      });
      mod.modify('meridians', function (inp) {
        var val = inp.value || {}, out = Object.assign({}, val);
        if (inp.owner !== 'player' || tt.phase !== 'ready') return out;
        var st = tt.state(), tb = getTbState(st);
        var manh = (st && st.run && st.run.nhanVat && st.run.nhanVat.kinhMach && st.run.nhanVat.kinhMach.manh) || [];
        var eq = new Set(manh.map(function (m) { return m.item; }));
        out.chieu = (Array.isArray(out.chieu) ? out.chieu : []).map(function (c) {
          var next = Object.assign({}, c);
          if (next.item === KIEM_ID) { next.uy = Math.round(6 * (PHAM_MULT[tb.kiem.pham] || 1) * 10) / 10; next.phi = 1; }
          if (next.item === GIAP_ID) { next.uy = Math.round(7 * (PHAM_MULT[tb.giap.pham] || 1) * 10) / 10; next.phi = 1; }
          return next;
        });
        if (eq.has(CP_ID) && !tb.cp.lost) {
          var multCp = PHAM_MULT[tb.cp.pham] || 1;
          out.linhLuc = (out.linhLuc || 0) + Math.round(0.6 * multCp * 100) / 100;
          var bd = Object.assign({}, out.biDong);
          bd.toc_do = (Number(bd.toc_do) || 0) + Math.round(0.08 * multCp * 100) / 100;
          out.biDong = bd;
        }
        return out;
      });
    }
  });
})();
(function () {
  'use strict';
  var TT = null;
  var MOD_ID = 'thien_dao_van_phap_quy_tong_kethua';
  var lastValidRunSnapshot = null;
  var lastSnapshotNam = -1;

  var TEN_CG = [
    'Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh',
    'Hóa Thần', 'Luyện Hư', 'Hợp Thể', 'Đại Thừa', 'Độ Kiếp / Chân Tiên'
  ];
  var TEN_TCG = ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đỉnh phong'];

      function tenCanhGioi(cg, tcg) {
    var TEN_CG = ['Phàm nhân', 'Luyện khí', 'Trúc cơ', 'Kết đan', 'Nguyên anh', 'Hóa thần', 'Đại thừa'];
    var TEN_PN = ['Luyện thể sơ kỳ', 'Luyện thể trung kỳ', 'Luyện thể hậu kỳ', 'Võ đạo đỉnh phong'];
    var TEN_TCG = ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đại viên mãn'];
    var c = Math.max(0, Math.min(6, Math.floor(Number(cg) || 0))), t = Math.max(0, Math.min(3, Math.floor(Number(tcg) || 0)));
    return c === 0 ? ('Phàm nhân · ' + TEN_PN[t]) : (TEN_CG[c] + ' ' + TEN_TCG[t]);
  }
  function tinhDiemNpc(n) {
    if (!n) return { chienLuc: 0, thienPhu: 0 };
    var cg = Number(n.canhGioi) || 0, tcg = Number(n.tieuCanhGioi) || 0;
    var pMap = { vo: 5, phe: 10, tap: 20, ngu_hanh: 30, tam: 45, song: 65, bien_di: 85, thien: 110, hon_don: 140 };
    var pcMap = { phe: 5, pham: 15, thuong: 25, kha: 45, tot: 65, thien_tai: 95, thien_kieu: 130 };
    var pLc = pMap[(n.linhCan && n.linhCan.pham) || 'tap'] || 20, pPc = pcMap[n.phamChat] || 20, pTc = (n.theChat && n.theChat !== 'the_chat.pham_the') ? 75 : 10;
    return { chienLuc: Math.round((cg * 4 + tcg + 1) * 180 + pLc * 2.5 + pPc * 2 + pTc * 3 + (Number(n.tuVi) || 0) * 0.05), thienPhu: Math.round(pLc * 3 + pPc * 3 + pTc * 4 + cg * 80 + tcg * 20) };
  }

  function layDanhSachCon(run) {
    var list = [];
    if (!run || !run.npc) return list;
    var nam = Number(run.nam || 1000);
    var members = (run.family && Array.isArray(run.family.members)) ? run.family.members : [];
    var ids = Object.keys(run.npc);
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      var n = run.npc[id];
      if (!n || n.song === false || n.daChet || n.chet) continue;
      var dp = String(n.danhPhan || '').toLowerCase();
      var qh = String(n.quanHe || '').toLowerCase();
      var laCon = (dp === 'con' || dp.indexOf('con') !== -1 || dp === 'hau_due' || qh.indexOf('con') !== -1 || members.indexOf(id) !== -1);
      if (laCon) {
        var tuoi = n.namSinh ? Math.max(0, nam - n.namSinh) : Math.floor(n.tuoi || 0);
        list.push({ id: id, tuoiTinh: tuoi, npc: n });
      }
    }
    return list;
  }
        function apDungKeThuaVaoRun(runTarget, conId) {
    if (!runTarget || !runTarget.npc || !runTarget.npc[conId]) return false;
    var con = runTarget.npc[conId], nv = runTarget.nhanVat, nam = Number(runTarget.nam || 1000);
    var ps = Array.isArray(con.parents) ? con.parents : [con.cha, con.me].filter(Boolean);
    var chaTen = '', meTen = '';
    ps.forEach(function (pid) {
      var gt = pid === 'player' ? nv.gioiTinh : (runTarget.npc[pid] && runTarget.npc[pid].gioiTinh);
      var tenP = pid === 'player' ? (nv.ten || 'Lão Tổ') : ((runTarget.npc[pid] && runTarget.npc[pid].ten) || '');
      if (gt === 'nu' && !meTen) meTen = tenP; else if (!chaTen) chaTen = tenP; else if (!meTen) meTen = tenP;
    });
    delete runTarget.ketThuc; delete runTarget.tran; delete runTarget.active;
    runTarget.kiep = (Number(runTarget.kiep) || 1) + 1;
    if (!runTarget.giaPhaMod) {
      var ho = String(nv.ten || 'Vô Danh').split(' ')[0];
      runTarget.giaPhaMod = { tenGiaToc: ho + ' Thị Tiên Tộc', doiHienTai: 1, lichSuToTien: [] };
    }
    var gp = runTarget.giaPhaMod;
    gp.lichSuToTien.push({ doi: gp.doiHienTai, ten: nv.ten || 'Tiên Tổ', canhGioi: tenCanhGioi(nv.canhGioi, nv.tieuCanhGioi), tuoi: Math.floor(nv.tuoi || 0), keThuaTen: con.ten || 'Hậu duệ', keThuaGioiTinh: con.gioiTinh || 'nam', chaTen: chaTen || nv.ten || 'Tiên Tổ', meTen: meTen || 'Chưa rõ', ghiChu: 'Tọa hóa năm ' + Math.floor(nam) + ' • Truyền gia sản cho ' + (con.ten || 'Hậu duệ') });
    gp.doiHienTai += 1;
    if (con.ten) nv.ten = con.ten;
    if (con.gioiTinh) nv.gioiTinh = con.gioiTinh;
    nv.tuoi = con.namSinh ? Math.max(12, nam - con.namSinh) : (Number(con.tuoi) || 16);
    nv.canhGioi = Number(con.canhGioi) || 0; nv.tieuCanhGioi = Number(con.tieuCanhGioi) || 0; nv.tuVi = Number(con.tuVi) || 0;
 var lcCon = con.spiritRoot || con.linhCan;
if (lcCon && lcCon.pham) nv.linhCan = JSON.parse(JSON.stringify(lcCon));
if (con.constitution || con.theChat) nv.theChat = con.constitution || con.theChat;
var pcOk = ['phe', 'pham', 'thuong', 'kha', 'tot', 'thien_tai', 'thien_kieu'];
var pcGoc = Array.isArray(con.phamChat) ? con.phamChat[0] : con.phamChat;
nv.phamChat = Array(12).fill(pcOk.indexOf(pcGoc) !== -1 ? pcGoc : 'kha');
    try {
      var km = TT.core['character/kinh_mach'], rngMod = TT.core['kernel/rng'], content = TT.content;
      var tcDef = content.theChat.get(nv.theChat) || content.theChat.get('the_chat.pham_the');
      var lcDef = content.linhCan.get('linh_can.' + (nv.linhCan && nv.linhCan.pham)) || content.linhCan.get('linh_can.song');
      var kmMoi = km.taoKinhMach(tcDef, nv.linhCan, rngMod.Rng.fromSeed(String(runTarget.seed || '') + ':kethua:' + nam), lcDef);
      kmMoi.trangThai = km.docKhuon(tcDef).vung.map(function (v, i) { return v < 0 ? 'an' : (v <= nv.canhGioi ? 'thong' : kmMoi.trangThai[i]); });
      nv.kinhMach = kmMoi;
    } catch (_) {}
    nv.daoLu = []; nv.nhanMach = []; nv.drugUses = {}; nv.thuongThe = 0; nv.lifespanLost = 0; nv.thoNguyenThem = 0;
    if (nv.chiSo) nv.chiSo.tam_ma = 0;
        if (con.noiGap) runTarget.viTri = con.noiGap;
    var md = runTarget.modData && runTarget.modData['thien_dao_van_phap_quy_tong_core'];
          if (md) {

      delete md.kvId; delete md.kvAppliedStats; delete md.kvClaimed; delete md.kvRolls; delete md.kvPity; delete md.guardianPartner;
      if (md.tamQuyenId === conId) delete md.tamQuyenId;
      var poolKv = ['thien_menh', 'hon_nguyen', 'dan_thanh', 'ngo_tinh', 'thien_luan', 'kiem_dao', 'luyen_khi', 'van_phap', 'truong_sinh', 'tai_than'];
      var kvPick = poolKv[Math.floor(Math.random() * poolKv.length)];
      md.kvId = kvPick; md.kvClaimed = {}; md.kvClaimed[kvPick] = true;
      var stMap = { thien_menh: { khi_van: 5 }, ngo_tinh: { ngo_tinh: 6 }, thien_luan: { than_thuc: 5, ngo_tinh: 2 }, van_phap: { dao_tam: 5 }, truong_sinh: { can_cot: 5 }, tai_than: { khi_van: 6 } };
      var addSt = stMap[kvPick] || {}; md.kvAppliedStats = Object.assign({}, addSt);
      if (nv.chiSo) Object.keys(addSt).forEach(function (k) { nv.chiSo[k] = (Number(nv.chiSo[k]) || 0) + addSt[k]; });
      if (kvPick === 'truong_sinh') nv.thoNguyenThem = (Number(nv.thoNguyenThem) || 0) + 100;
      if (kvPick === 'tai_than') nv.linhThach = (Number(nv.linhThach) || 0) + 5000;
    }
    delete runTarget.npc[conId]; delete runTarget.mainConsort;
    if (runTarget.family) { runTarget.family.members = (runTarget.family.members || []).filter(function (mid) { return mid !== conId; }); runTarget.family.pending = []; }
    Object.keys(runTarget.npc).forEach(function (nid) {
      var n = runTarget.npc[nid]; if (!n || n.song === false || n.daChet || n.chet) return;
      var dp = String(n.danhPhan || '').toLowerCase();
      if (dp === 'dao_lu') { n.danhPhan = 'truong_boi'; n._laChaMeGiaToc = true; delete n._vaiVeHauCung; delete n.tinhY; delete n.dinhNhan; }
      else if (dp === 'con' || dp.indexOf('con') !== -1 || dp === 'hau_due') { n.danhPhan = 'ket_nghia'; n._vaiVeGiaToc = 'huynh_de'; n._doiGiaPha = gp.doiHienTai; n.haoCam = Math.max(Number(n.haoCam || 0), 100); }
    });
    return true;
  }

  function thucHienKeThua(runNguon, conId, laKhiChet) {
    try {
      var runMoi = JSON.parse(JSON.stringify(runNguon));
      if (!apDungKeThuaVaoRun(runMoi, conId)) {
        if (TT && TT.ui) TT.ui.toast('Không tìm thấy hậu duệ hợp lệ!');
        return;
      }
      if (TT && TT.game && TT.game.store && typeof TT.game.store.setState === 'function') {
        TT.game.store.setState(function (prev) {
          var next = Object.assign({}, prev, { run: runMoi });
          if (laKhiChet) { next.summary = null; next.screen = 'game'; }
          return next;
        });
        if (typeof TT.game.saveNow === 'function') TT.game.saveNow(runMoi);
        if (TT.ui) TT.ui.toast('Kế thừa thành công! Tiếp quản ' + runMoi.nhanVat.ten);
      }
    } catch (e) {
      if (TT && TT.ui) TT.ui.toast('Lỗi kế thừa: ' + (e.message || e));
    }
  }

  function hienBangChonKeThua(runNguon, listCon, laKhiChet) {
    if (document.getElementById('td-modal-kethua')) return;
    var ov = document.createElement('div');
    ov.id = 'td-modal-kethua';
    ov.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(10,8,6,0.92);display:flex;align-items:center;justify-content:center;padding:16px;font-family:serif;color:#f3e6c8;';
    var box = document.createElement('div');
    box.style.cssText = 'max-width:380px;width:100%;background:#18130e;border:2px solid #c59b52;border-radius:10px;padding:16px;';
    box.innerHTML = '<h3 style="margin:0 0 8px 0;color:#ffd27d;text-align:center;">KẾ THỪA GIA TỘC</h3><p style="font-size:12px;color:#d8c8a8;text-align:center;margin-bottom:10px;">Chọn hậu duệ tiếp quản thế giới hiện tại:</p>';
    var listDiv = document.createElement('div');
    listDiv.style.cssText = 'max-height:200px;overflow-y:auto;margin-bottom:12px;';
    var chonId = listCon[0] ? listCon[0].id : '';
    listCon.forEach(function (it, idx) {
      var lb = document.createElement('label');
      lb.style.cssText = 'display:block;padding:8px;margin-bottom:6px;background:#231d16;border:1px solid #8c6d3f;border-radius:6px;cursor:pointer;font-size:12px;';
      lb.innerHTML = '<input type="radio" name="td_chon_con" value="' + it.id + '"' + (idx === 0 ? ' checked' : '') + ' style="margin-right:6px;"><strong style="color:#ffd27d;">' + (it.npc.ten || 'Hậu duệ') + '</strong> (' + it.tuoiTinh + 't • ' + tenCanhGioi(it.npc.canhGioi, it.npc.tieuCanhGioi) + ')';
      lb.querySelector('input').onchange = function () { chonId = it.id; };
      listDiv.appendChild(lb);
    });
        var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;';
    var btnOk = document.createElement('button');
    btnOk.style.cssText = 'flex:2;padding:9px;background:#b8862d;color:#fff;border:none;border-radius:6px;font-weight:bold;cursor:pointer;';
    btnOk.textContent = 'Xác Nhận Kế Thừa';
    var btnHuy = document.createElement('button');
    btnHuy.style.cssText = 'flex:1;padding:9px;background:#3a2e25;color:#cbb894;border:1px solid #6e5844;border-radius:6px;cursor:pointer;';
    btnHuy.textContent = 'Đóng';
    btnHuy.onclick = function () { ov.remove(); };
    btnOk.onclick = function () { if (chonId) thucHienKeThua(runNguon, chonId, laKhiChet); ov.remove(); };
    row.append(btnOk, btnHuy);
    box.append(listDiv, row);
    ov.appendChild(box);
    document.body.appendChild(ov);
  }

      function theoDoiVaGanNut() {
    setInterval(function () {
      try {
        var st = TT && TT.state ? TT.state() : null;
        var run = st && st.run;
        if (run && !run.ketThuc && run.nhanVat) {
          var namNow = Math.floor(Number(run.nam || 1000));
          var dsCon = layDanhSachCon(run);
          if (dsCon.length > 0 && (namNow !== lastSnapshotNam || !lastValidRunSnapshot)) {
            lastValidRunSnapshot = JSON.parse(JSON.stringify(run));
            lastSnapshotNam = namNow;
          }
        }
        if (!document.getElementById('td-btn-truyen-ngoi-gp')) {
          var btnSinh = Array.from(document.querySelectorAll('button')).find(function (b) { return b.textContent && b.textContent.indexOf('Thúc Giục Khai Chi') !== -1; });
          var boxGp = btnSinh && btnSinh.parentElement && btnSinh.parentElement.parentElement;
          if (boxGp && boxGp.parentElement) {
            var btnTN = document.createElement('button');
            btnTN.id = 'td-btn-truyen-ngoi-gp';
            btnTN.textContent = '👑 Truyền Ngôi Kế Thừa (Đời Tiếp Theo)';
            btnTN.style.cssText = 'width:100%;padding:9px;margin-bottom:8px;background:linear-gradient(90deg,#8b1e1e,#b8862d);color:#fff;border:1.5px solid #ffd27d;border-radius:6px;font-weight:bold;cursor:pointer;';
            btnTN.onclick = function () {
              var curRun = TT && TT.state && TT.state().run;
              var list = layDanhSachCon(curRun);
              if (!list.length) return TT && TT.ui && TT.ui.toast('Chưa có hậu duệ nối dõi!');
              hienBangChonKeThua(curRun, list, false);
            };
            boxGp.parentElement.insertBefore(btnTN, boxGp);
          }
        }
        if (lastValidRunSnapshot && !document.getElementById('td-btn-dauthai-tm')) {
          var btnLH = Array.from(document.querySelectorAll('button')).find(function (b) { return b.textContent && b.textContent.trim() === 'Luân hồi'; });
          if (btnLH && btnLH.parentElement) {
            var btnDT = document.createElement('button');
            btnDT.id = 'td-btn-dauthai-tm';
            btnDT.textContent = '👑 Đầu Thai Làm Con';
            btnDT.style.cssText = btnLH.style.cssText + ';margin-left:8px;background:#8b1e1e;color:#fff;border-color:#ffd27d;';
            btnDT.onclick = function () { hienBangChonKeThua(lastValidRunSnapshot, layDanhSachCon(lastValidRunSnapshot), true); };
            btnLH.parentElement.appendChild(btnDT);
          }
        }
      } catch (_) {}
    }, 800);
  }

  (window.tuTienMods = window.tuTienMods || []).push({
    id: MOD_ID, name: 'Thiên Đạo : Kế Thừa Gia Tộc', version: '3.4.2', apiVersion: 1,
    boot: function (tt) { TT = tt; },
    ready: function (tt) { TT = tt; theoDoiVaGanNut(); }
  });
})();
