(function () {
  'use strict';
  if (window.__TD_MT_CORE_LOADED) return;
  window.__TD_MT_CORE_LOADED = true;

  var TT = null, MOD = null, WIN = null, FAB = null;
      var MOD_ID = 'thien_dao_ma_tu', MOD_VER = '1.2.0';
  var LS_CFG = 'mod:' + MOD_ID + ':cfg';
  var STORY_ARCS = new Array(
    {
      id: 'h1', minCg: 1, radius: 120, ten: 'Hồi 1: Tuyết Dạ Khai Khiếu (Xuân Thu Chi Tâm)',
      vanPhong: 'Đêm tuyết phủ trắng biên thùy, ngươi bị đồng môn chính đạo vu oan phế bỏ căn cơ. Trong thức hải vang lên tiếng thì thầm lạnh lẽo: "Kẻ mạnh định quy tắc, kẻ yếu mới giảng đạo lý!"',
      miniTen: '🩸 Minigame: Khai Mở Không Khiếu (5 lượt xung kích đạt 100%)',
      thuongText: 'Nhập Ma Đạo + 20 Tu Vi + Pháp khí [Chiêu Hồn Linh]',
      tasks: new Array(
        { ten: function () { return 'Đạt Luyện Khí Cảnh (CG ≥ 1)'; }, ok: function (nv) { return (Number(nv.canhGioi) || 0) >= 1; } },
        { ten: function (tg) { return 'Hành trình tới [' + (tg ? tg.ten : 'Điểm chỉ định') + '] tìm dấu Huyết Ve Cổ'; }, ok: function (nv, d) { return Boolean(d.story.visited && d.story.visited.h1); } },
        { ten: function () { return 'Tích lũy ≥ 30 Linh Thạch làm lễ tế'; }, ok: function (nv) { return (Number(nv.linhThach) || 0) >= 30; } }
      )
    },
    {
      id: 'h2', minCg: 2, radius: 180, ten: 'Hồi 2: Huyết Hải Táng Hồn (Ma Mạch Thức Tỉnh)',
      vanPhong: 'Hành tung tu luyện tà thuật bại lộ, truy binh chính đạo bủa vây tứ phía. Sau lưng là vực thẳm vạn trượng, chỉ có lấy máu vạn linh tế luyện mới phá được tử cục!',
      miniTen: '🔥 Minigame: Luyện Cổ Huyết Trì (Giữ Hỏa Độc 60–85% qua 4 hiệp)',
      thuongText: '+65 Tu Vi + 12 Tâm Ma + [Toái Hồn Đinh] + Cương Thi xuất chiến',
      tasks: new Array(
        { ten: function () { return 'Đạt Trúc Cơ Cảnh (CG ≥ 2) & chọn Ma Mạch'; }, ok: function (nv, d) { return (Number(nv.canhGioi) || 0) >= 2 && Boolean(d.maMach); } },
        { ten: function (tg) { return 'Tới [' + (tg ? tg.ten : 'Điểm chỉ định') + '] lập đàn huyết tế'; }, ok: function (nv, d) { return Boolean(d.story.visited && d.story.visited.h2); } },
        { ten: function () { return 'Đánh thắng ≥ 1 trận thực chiến thu thập oán hồn'; }, ok: function (nv, d) { return (Number(d.story.wins) || 0) >= 1; } }
      )
    },
    {
      id: 'h3', minCg: 3, radius: 240, ten: 'Hồi 3: Nhân Tổ Chân Truyền (Lợi Ích Chí Thượng)',
      vanPhong: 'Cổ Động Phủ thượng cổ sắp sụp đổ. Để mở phong ấn đoạt lấy Huyết Trì Kỳ, cần sinh hồn thuần khiết làm vật dẫn tế luyện — tình nghĩa thế gian chẳng qua chỉ là xiềng xích!',
      miniTen: '🕷️ Minigame: Bày Trận Huyết Tế (Giải mã 4 ấn quyết Ngũ Hành)',
      thuongText: '+320 Tu Vi + 18 Tâm Ma + Pháp khí [Huyết Trì Kỳ]',
      tasks: new Array(
        { ten: function () { return 'Đạt Kết Đan Cảnh (CG ≥ 3) & sở hữu ≥ 1 Thi/Quỷ'; }, ok: function (nv) { return (Number(nv.canhGioi) || 0) >= 3 && Array.isArray(nv.familiars) && nv.familiars.length >= 1; } },
        { ten: function (tg) { return 'Tới [' + (tg ? tg.ten : 'Điểm chỉ định') + '] dò tìm Cổ Động Phủ'; }, ok: function (nv, d) { return Boolean(d.story.visited && d.story.visited.h3); } },
        { ten: function () { return 'Luyện chế thành công ≥ 1 mẻ (Đan/Bảo/Trận)'; }, ok: function (nv, d) { return (Number(d.story.crafts) || 0) >= 1; } }
      )
    }
  );
    var GH_USER = 'nguyenjumin00-dev', GH_REPO = 'Van-kiep-tu-tien-mod';
  var GH_HOST = new Array('raw', 'githubusercontent', 'com').join('.');
  var GH_BASE = 'https://' + GH_HOST + '/' + GH_USER + '/' + GH_REPO + '/main/ma-tu/';
  var MA_MACH = new Array(
    { id: 'huyet', ten: '🩸 Huyết Ma Mạch', moTa: '+18% sát thương trận chiến & Huyết Tế mạnh hóa' },
    { id: 'thi', ten: '🧟 Luyện Thi Mạch', moTa: 'Triệu luyện Thi Vương xuất chiến thật & càn quét tài nguyên' },
    { id: 'quy', ten: '👻 Vạn Hồn Mạch', moTa: 'Thu phục Lệ Quỷ Hồn Phách xuất chiến & tăng Thần Thức' },
    { id: 'doc', ten: '☠️ Vạn Độc Mạch', moTa: 'Luyện Độc Cổ & mở khóa Quỷ Thị độc dược thượng phẩm' },
    { id: 'hop_hoan', ten: '🌸 Hợp Hoan Mạch', moTa: '+35% tu vi khi Thải Bổ & song tu ma đạo' },
    { id: 'am', ten: '🌑 Ám Ảnh Mạch', moTa: '+18% sát thương ám sát & tăng Liễm Tức ẩn giấu ma khí' }
  );
  var CFG = Object.assign({ tab: 'ma_tam', fabPos: null }, (function () {
    try { return JSON.parse(localStorage.getItem(LS_CFG) || '{}'); } catch (e) { return {}; }
  })());
  function saveCfg() { try { localStorage.setItem(LS_CFG, JSON.stringify(CFG)); } catch (e) {} }
  function safe(fn, fb) { try { return fn(); } catch (e) { return fb; } }
  function num(n) { return Math.floor(Number(n) || 0).toLocaleString('vi-VN'); }
  function el(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function btn(text, onClick, primary, disabled) {
    var b = el('button', 'padding:6px 8px;border:1px solid #991b1b;border-radius:5px;cursor:pointer;font-size:11.5px;font-weight:700;white-space:nowrap;touch-action:manipulation;' +
      (primary ? 'background:#7f1d1d;color:#fef2f2;' : 'background:#291518;color:#fca5a5;') +
      (disabled ? 'opacity:0.45;cursor:not-allowed;' : ''), text);
    b.type = 'button'; b.disabled = Boolean(disabled);
    if (!disabled) b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); safe(onClick); };
    return b;
  }
  function toast(msg) {
    safe(function () {
      if (TT && TT.ui && typeof TT.ui.toast === 'function') { TT.ui.toast('😈 ' + msg); return; }
    });
  }
      STORY_ARCS.push(
    {
      id: 'h4', minCg: 4, radius: 320, ten: 'Hồi 4: Táng Thế Ma Kiếp (Trảm Ma Đài Vây Sát)',
      vanPhong: 'Liên Minh Chính Đạo dựng Trảm Ma Đài, ép vạn tu sĩ kết trận hiến tế linh lực tiêu diệt ngươi. Nếu thiên hạ đã gọi ta là Ma, vậy ta sẽ cho chúng thấy thế nào là Táng Thế!',
      miniTen: '💀 Minigame: Huyết Chiến Trảm Ma Đài (Đấu trí 5 hiệp với Minh Chủ)',
      thuongText: '+900 Tu Vi + 20 Tâm Ma + Pháp khí [Táng Hồn Chung]',
      tasks: new Array(
        { ten: function () { return 'Đạt Nguyên Anh Cảnh (CG ≥ 4) & Tâm Ma ≥ 45'; }, ok: function (nv, d, st) { return (Number(nv.canhGioi) || 0) >= 4 && st.tamMa >= 45; } },
        { ten: function (tg) { return 'Tới [' + (tg ? tg.ten : 'Điểm chỉ định') + '] phá Trảm Ma Đài'; }, ok: function (nv, d) { return Boolean(d.story.visited && d.story.visited.h4); } },
        { ten: function () { return 'Thực hiện ≥ 1 lần Thải Bổ & thắng ≥ 2 trận'; }, ok: function (nv, d) { return (Number(d.thaiBoCount) || 0) >= 1 && (Number(d.story.wins) || 0) >= 2; } }
      )
    },
    {
      id: 'h5', minCg: 5, radius: 400, ten: 'Hồi 5: Hóa Thần Nghịch Mệnh (Trảm Ngã Hóa Ma)',
      vanPhong: 'Bước vào Hóa Thần Cảnh, Nguyên Thần hợp nhất Ma Niệm tạo thành Tâm Ma Đạo Thai. Cửu Tiêu Diệt Ma Lôi giáng xuống — nuốt chửng thiên lôi hay tan thành tro bụi!',
      miniTen: '⚡ Minigame: Thôn Phệ Cửu Tiêu Lôi Kiếp (Chống đỡ 3 đợt Thiên Lôi)',
      thuongText: '[Hoàng Tuyền Quỷ Kinh] + 150 Thọ Nguyên + 15 Thần Thức + 10 Căn Cốt',
      tasks: new Array(
        { ten: function () { return 'Đạt Hóa Thần Cảnh (CG ≥ 5) & hoàn thành Hồi 4'; }, ok: function (nv, d) { return (Number(nv.canhGioi) || 0) >= 5 && d.story.done.indexOf('h4') !== -1; } },
        { ten: function (tg) { return 'Tới [' + (tg ? tg.ten : 'Điểm chỉ định') + '] độ Cửu Tiêu Lôi Kiếp'; }, ok: function (nv, d) { return Boolean(d.story.visited && d.story.visited.h5); } },
        { ten: function () { return 'Luyện hóa Tâm Ma ≥ 2 lần & đạt Tâm Ma ≥ 60'; }, ok: function (nv, d, st) { return (Number(d.story.luyenTm) || 0) >= 2 && st.tamMa >= 60; } }
      )
    },
    {
      id: 'h6', minCg: 5, radius: 500, ten: 'Hồi 6: Độc Tôn Vô Đạo (Luyện Thiên Thành Cổ)',
      vanPhong: 'Đứng trên đỉnh phong Hóa Thần, ý chí Thiên Đạo giáng lâm muốn đồng hóa ngươi. Vận chuyển Lục Đạo Ma Mạch, lấy thiên địa làm lò luyện thành Vĩnh Sinh Ma Cổ!',
      miniTen: '👑 Minigame: Luyện Thiên Thành Cổ (Dung hợp 3 khí về điểm giao thoa)',
      thuongText: '[Ẩm Huyết Ma Bát] + Đại Yêu [Thao Thiết Dư Duệ] + 300 Thọ + 20 Tứ Chỉ Số',
      tasks: new Array(
        { ten: function () { return 'Hóa Thần Đại viên mãn (CG ≥ 5, Tiểu cảnh 3) & xong Hồi 5'; }, ok: function (nv, d) { return (Number(nv.canhGioi) || 0) >= 5 && (Number(nv.tieuCanh) || 0) >= 3 && d.story.done.indexOf('h5') !== -1; } },
        { ten: function (tg) { return 'Tới [' + (tg ? tg.ten : 'Điểm chỉ định') + '] lập Thiên Địa Lò Luyện'; }, ok: function (nv, d) { return Boolean(d.story.visited && d.story.visited.h6); } },
        { ten: function () { return 'Thắng ≥ 3 trận & (Tâm Ma ≥ 70 hoặc Nghiệp ≥ 80)'; }, ok: function (nv, d, st) { return (Number(d.story.wins) || 0) >= 3 && (st.tamMa >= 70 || st.karma >= 80); } }
      )
    }
  );
  function getData(run) {
    var r = run || safe(function () { return TT.state().run; }, null);
    if (!r) return {};
    if (!r.modData) r.modData = {};
    if (!r.modData[MOD_ID]) r.modData[MOD_ID] = { maMach: '', huyetTeDp: false, logs: new Array(), thaiBoCount: 0 };
    var d = r.modData[MOD_ID];
    if (!Array.isArray(d.logs)) d.logs = new Array();
    if (!d.story || typeof d.story !== 'object') d.story = { done: new Array(), notified: new Array(), targets: {}, visited: {}, wins: 0, crafts: 0, luyenTm: 0, docTon: false };
    if (!Array.isArray(d.story.done)) d.story.done = new Array();
    if (!Array.isArray(d.story.notified)) d.story.notified = new Array();
    if (!d.story.targets) d.story.targets = {};
    if (!d.story.visited) d.story.visited = {};
    return d;
  }
  function ensureQuestTargets(run) {
    var d = getData(run), w = safe(function () { return TT.game.readCtx().world; }, null);
    if (!w || !run || !run.viTri) return;
    STORY_ARCS.forEach(function (arc) {
      if (d.story.targets[arc.id]) return;
      var near = safe(function () { return w.slotsNear(run.viTri, arc.radius); }, new Array());
      var pool = near.filter(function (s) { return s && s.id && s.id !== run.viTri; });
      if (!pool.length && Array.isArray(w.slots)) pool = w.slots.filter(function (s) { return s && s.id && s.id !== run.viTri; }).slice(0, 30);
      if (pool.length) {
        var pick = pool[Math.floor(Math.random() * pool.length)];
        d.story.targets[arc.id] = { slot: pick.id, ten: tenDiaDanh(run, pick.id) };
      }
    });
  }
  function ghiLogMa(d, nam, txt) {
    d.logs.unshift('Năm ' + Math.floor(Number(nam) || 1000) + ': ' + txt);
    if (d.logs.length > 30) d.logs.length = 30;
  }
  function tenDiaDanh(run, sid) {
    if (!sid) return 'Vô Định Chi Địa';
    var inf = safe(function () { return TT.game.readCtx().world.info(sid); }, null);
    return (inf && (inf.ten || (inf.diaDanh && inf.diaDanh.ten))) || sid;
  }
  function docThongSoMaDao(run) {
    var nv = (run && run.nhanVat) || {}, cs = nv.chiSo || {};
    var cp = TT && TT.core && TT.core['character/path'];
    var cap = (cp && cp.controlCap) ? safe(function () { return cp.controlCap(nv, TT.content); }, 40) : (30 + 10 * (Number(nv.canhGioi) || 0) + (Number(cs.dao_tam) || 0));
    var tamMa = Number(cs.tam_ma) || 0;
    var usable = (cp && cp.usableDemon) ? safe(function () { return cp.usableDemon(nv, TT.content); }, Math.min(tamMa, cap)) : Math.min(tamMa, cap);
    var aura = (cp && cp.demonAura) ? safe(function () { return cp.demonAura(nv, TT.content); }, Math.round(tamMa * 0.5)) : Math.round(tamMa * 0.5);
    var anTuc = (cp && cp.concealment) ? safe(function () { return cp.concealment(nv); }, 0) : 0;
    return {
      isTa: nv.path === 'ta' || nv.kieuTuSi === 'ma',
      tamMa: tamMa, usable: usable, cap: cap,
      daoTam: Number(cs.dao_tam) || 0,
      karma: Number(nv.karmaDemon) || 0,
      aura: Math.round(aura), anTuc: Math.round(anTuc)
    };
  }
  function registerMaTuActions(mod) {
    mod.addAction('mt_ma_tam', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r), st = TT.core && TT.core['character/stats'];
      if (!nv) return 'khong_tick';
      var nam = Math.floor(Number(r.nam) || 1000);
      if (p.act === 'nhap_ma') {
        nv.path = 'ta'; nv.kieuTuSi = 'ma';
        if (st && st.addHeartDemon) st.addHeartDemon(ctx, 15);
        ghiLogMa(d, nam, '😈 Khai mở Ma Tâm, nghịch thiên nhập Ma Đạo (+15 Tâm Ma)!');
        toast('Đã nhập Ma Đạo! Từ nay lấy Ma Niệm làm căn cơ!');
      } else if (p.act === 'chon_mach' && p.mach) {
        d.maMach = p.mach;
        var mObj = MA_MACH.find(function (x) { return x.id === p.mach; });
        ghiLogMa(d, nam, '🩸 Ngưng tụ bản mệnh: ' + (mObj ? mObj.ten : p.mach));
        toast('Đã kích hoạt ' + (mObj ? mObj.ten : p.mach) + '!');
      } else if (p.act === 'luyen_tam_ma') {
        var tm = Number(nv.chiSo && nv.chiSo.tam_ma) || 0;
        if (tm < 10) { toast('Cần tối thiểu 10 điểm Tâm Ma để ngưng luyện!'); return 'khong_tick'; }
        var tv = tm * (18 + (Number(nv.canhGioi) || 0) * 15) * (d.maMach === 'huyet' ? 1.2 : 1);
                nv.chiSo.tam_ma = Math.max(0, tm - 10);
        nv.tuVi = (Number(nv.tuVi) || 0) + Math.round(tv);
        d.story.luyenTm = (Number(d.story.luyenTm) || 0) + 1;
        ghiLogMa(d, nam, '🔥 Luyện hóa 10 Tâm Ma thành +' + num(Math.round(tv)) + ' Tu Vi!');
        toast('Luyện hóa Tâm Ma: +' + num(Math.round(tv)) + ' Tu Vi!');
      } else if (p.act === 'huyet_te_dp') {
        if ((nv.linhThach || 0) < 500) { toast('Cần 500 LT lập đàn Huyết Tế!'); return 'khong_tick'; }
        nv.linhThach -= 500; d.huyetTeDp = true;
        if (st && st.addHeartDemon) st.addHeartDemon(ctx, 8);
        toast('⚡ Huyết Tế thành công! Lần đột phá kế được +12% tỷ lệ!');
      }
      return 'khong_tick';
    });
        mod.addAction('mt_story_win', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r);
      var st = TT.core && TT.core['character/stats'], td = TT.core && TT.core['character/tui_do'];
      var ke = TT.core && TT.core['kernel/effects'], ff = TT.core && TT.core['familiar/familiar'];
      if (!nv || !p.arcId || d.story.done.indexOf(p.arcId) !== -1) return 'khong_tick';
      d.story.done.push(p.arcId); d.story.activeMini = null;
      var nam = Math.floor(Number(r.nam) || 1000);
      var giveIt = function (id) { if (td && td.nhanVaoTui) td.nhanVaoTui(ctx, id, 1, 'encounter'); };
      var giveTv = function (v) { if (ke && ke.addTuViAutoBreak) ke.addTuViAutoBreak(ctx, v); else nv.tuVi = (Number(nv.tuVi) || 0) + v; };
      if (p.arcId === 'h1') {
        nv.path = 'ta'; nv.kieuTuSi = 'ma';
        if (st && st.addHeartDemon) st.addHeartDemon(ctx, 15);
        giveTv(20); giveIt('item.chieu_hon_linh');
        ghiLogMa(d, nam, '🩸 [Hồi 1] Khai mở Không Khiếu, nhập Ma Đạo & nhận [Chiêu Hồn Linh]!');
      } else if (p.arcId === 'h2') {
        if (st && st.addHeartDemon) st.addHeartDemon(ctx, 12);
        if (st && st.addKarmaDemon) st.addKarmaDemon(ctx, 15);
        giveTv(65); giveIt('item.toai_hon_dinh');
        if (ff && ff.createFamiliar) {
          var f2 = safe(function () { return ff.createFamiliar(ctx, { template: 'cuong_thi', realm: Math.max(2, Number(nv.canhGioi) || 2), aptitude: 4 }); }, null);
          if (f2 && Array.isArray(nv.familiarSlots) && nv.familiarSlots.length < 5) nv.familiarSlots.push(f2.id);
        }
        ghiLogMa(d, nam, '🔥 [Hồi 2] Luyện cổ thành công, thức tỉnh Ma Mạch & nhận [Toái Hồn Đinh]!');
      } else if (p.arcId === 'h3') {
        if (st && st.addHeartDemon) st.addHeartDemon(ctx, 18);
        if (st && st.addKarmaDemon) st.addKarmaDemon(ctx, 25);
        giveTv(320); giveIt('item.huyet_tri_ky');
        ghiLogMa(d, nam, '🕷️ [Hồi 3] Phá giải Cổ Động Phủ, tế luyện thành [Huyết Trì Kỳ]!');
      } else if (p.arcId === 'h4') {
        if (st && st.addHeartDemon) st.addHeartDemon(ctx, 20);
        if (st && st.addKarmaDemon) st.addKarmaDemon(ctx, 40);
        giveTv(900); giveIt('item.tang_hon_chung');
        ghiLogMa(d, nam, '💀 [Hồi 4] Đánh bại Minh Chủ tại Trảm Ma Đài, đoạt [Táng Hồn Chung]!');
      } else if (p.arcId === 'h5') {
        nv.thoNguyenThem = (Number(nv.thoNguyenThem) || 0) + 150;
        if (nv.chiSo) { nv.chiSo.than_thuc = (Number(nv.chiSo.than_thuc) || 0) + 15; nv.chiSo.can_cot = (Number(nv.chiSo.can_cot) || 0) + 10; }
        if ((Number(nv.tieuCanh) || 0) < 3) giveTv(2000);
        giveIt('item.hoang_tuyen_quy_kinh');
        ghiLogMa(d, nam, '⚡ [Hồi 5 - Hóa Thần] Thôn phệ Cửu Tiêu Lôi Kiếp, nhận [Hoàng Tuyền Quỷ Kinh] & +150 Thọ Nguyên!');
      } else if (p.arcId === 'h6') {
        d.story.docTon = true; nv.thoNguyenThem = (Number(nv.thoNguyenThem) || 0) + 300;
        if (nv.chiSo) {
          nv.chiSo.can_cot = (Number(nv.chiSo.can_cot) || 0) + 20; nv.chiSo.than_thuc = (Number(nv.chiSo.than_thuc) || 0) + 20;
          nv.chiSo.ngo_tinh = (Number(nv.chiSo.ngo_tinh) || 0) + 20; nv.chiSo.khi_van = (Number(nv.chiSo.khi_van) || 0) + 20;
        }
        giveIt('item.am_huyet_ma_bat');
        if (ff && ff.createFamiliar) {
          var f6 = safe(function () { return ff.createFamiliar(ctx, { template: 'enemy.thao_thiet_du_due', realm: 5, aptitude: 5 }); }, null);
          if (f6 && Array.isArray(nv.familiarSlots) && nv.familiarSlots.length < 5) nv.familiarSlots.push(f6.id);
        }
        ghiLogMa(d, nam, '👑 [Hồi 6 - Độc Tôn] Luyện Thiên Thành Cổ, chứng đạo Ma Tôn & nhận [Ẩm Huyết Ma Bát]!');
      }
      toast('🎉 Hoàn thành cốt truyện ' + p.arcId.toUpperCase() + '!');
      return 'khong_tick';
    });
    mod.addAction('mt_luyen_thi', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r), ff = TT.core && TT.core['familiar/familiar'];
      if (!nv || !ff) return 'khong_tick';
      if (p.act === 'luyen_moi' && p.tplId) {
        var def = TT.content && TT.content.enemies && TT.content.enemies.get(p.tplId);
        var gia = ((Number(def && def.canh_gioi) || 0) + 1) * 600;
        if ((nv.linhThach || 0) < gia) { toast('Cần ' + num(gia) + ' LT tài liệu tế luyện!'); return 'khong_tick'; }
        nv.linhThach -= gia;
        var fam = safe(function () { return ff.createFamiliar(ctx, { template: p.tplId, realm: Math.max(Number(nv.canhGioi) || 0, Number(def && def.canh_gioi) || 0), aptitude: 4 }); }, null);
        if (!fam) { nv.linhThach += gia; toast('Không thể tế luyện khuôn này!'); return 'khong_tick'; }
        if (!Array.isArray(nv.familiarSlots)) nv.familiarSlots = new Array();
        if (nv.familiarSlots.length < 5 && nv.familiarSlots.indexOf(fam.id) === -1) nv.familiarSlots.push(fam.id);
        ghiLogMa(d, r.nam, '🧟 Tế luyện thành công [' + (def ? def.ten : p.tplId) + '] và triệu xuất vào đội hình chiến đấu!');
        toast('Tế luyện thành công! Đã gắn vào ô xuất chiến!');
      } else if (p.act === 'xuat_chien' && p.famId) {
        if (!Array.isArray(nv.familiarSlots)) nv.familiarSlots = new Array();
        var idx = nv.familiarSlots.indexOf(p.famId);
        if (idx !== -1) { nv.familiarSlots.splice(idx, 1); toast('Đã thu hồi về túi Thi Hồn.'); }
        else if (nv.familiarSlots.length < 5) { nv.familiarSlots.push(p.famId); toast('⚔ Đã đưa vào đội hình xuất chiến!'); }
        else toast('Đội hình đã đầy 5/5 suất xuất chiến!');
      }
      return 'khong_tick';
    });
    mod.addAction('mt_luc_lam', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r), st = TT.core && TT.core['character/stats'];
      if (!nv) return 'khong_tick';
      if (p.act === 'thai_bo' && p.npcId && r.npc && r.npc[p.npcId]) {
        var n = r.npc[p.npcId];
        if (!n || n.song === false || n.daChet) return 'khong_tick';
        var cgN = Number(n.canhGioi) || 0, cgP = Number(nv.canhGioi) || 0;
        if (cgN > cgP) { toast('Cảnh giới mục tiêu cao hơn bản tôn, không thể cưỡng ép thải bổ!'); return 'khong_tick'; }
        var mult = d.maMach === 'hop_hoan' ? 1.35 : 1;
        var tv = Math.round((80 + cgN * 140) * mult), lt = Math.round((50 + cgN * 120) * mult);
        nv.tuVi = (Number(nv.tuVi) || 0) + tv; nv.linhThach = (Number(nv.linhThach) || 0) + lt;
        n.haoCam = Math.max(-100, (Number(n.haoCam) || 0) - 35); n.danhPhan = 'ke_thu';
        if (st && st.addHeartDemon) st.addHeartDemon(ctx, 6);
        if (st && st.addKarmaDemon) st.addKarmaDemon(ctx, 4);
                d.thaiBoCount = (Number(d.thaiBoCount) || 0) + 1;
        ghiLogMa(d, r.nam, '🗡 Thải bổ [' + n.ten + '] đoạt +' + num(tv) + ' Tu Vi & +' + num(lt) + ' LT!');
        toast('Thải bổ thành công: +' + num(tv) + ' Tu Vi, +' + num(lt) + ' LT!');
      } else if (p.act === 'mua_quy_thi' && p.itemId) {
        var it = TT.content && TT.content.items && TT.content.items.get(p.itemId);
        var td = TT.core && TT.core['character/tui_do'];
        if (!it) return 'khong_tick';
        var gia = Math.max(50, Math.round((Number(it.gia) || 40) * 1.3));
        if ((nv.linhThach || 0) < gia) { toast('Cần ' + num(gia) + ' LT để giao dịch tại Quỷ Thị!'); return 'khong_tick'; }
        nv.linhThach -= gia;
        if (td && td.nhanVaoTui) td.nhanVaoTui(ctx, it.id, 1, 'shop');
        else { if (!nv.tuiDo) nv.tuiDo = {}; nv.tuiDo[it.id] = (nv.tuiDo[it.id] || 0) + 1; }
        toast('🌑 Đã mua [' + it.ten + '] (-' + num(gia) + ' LT) từ Quỷ Thị Ngầm!');
      }
      return 'khong_tick';
    });
  }
    function renderMiniGame(body, arc, redraw) {
    var stM = CFG.miniState || { arcId: arc.id, turn: 1, val: 35, extra: 0 };
    if (stM.arcId !== arc.id) stM = { arcId: arc.id, turn: 1, val: 35, extra: 0 };
    CFG.miniState = stM;
    var box = el('div', 'padding:10px;background:#2d1115;border:2px solid #f87171;border-radius:8px;display:grid;gap:7px;');
    box.append(
      el('div', 'font-weight:700;color:#fef08a;font-size:12.5px;', arc.miniTen),
      el('div', 'font-size:11px;color:#fecaca;', 'Hiệp: ' + stM.turn + '/5 · Tiến độ ngưng luyện: ' + stM.val + '% (Mục tiêu ≥ 100%, giữ Áp lực < 100%) · Áp lực: ' + stM.extra + '%')
    );
    var actRow = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:5px;');
    var stepMini = function (dVal, dExt) {
      stM.val = Math.max(0, stM.val + dVal); stM.extra = Math.max(0, stM.extra + dExt); stM.turn++;
      if (stM.extra >= 100) { CFG.miniState = null; toast('💥 Áp lực bạo phát! Thử thách thất bại, hãy thử lại!'); redraw(); return; }
      if (stM.val >= 100) { CFG.miniState = null; TT.game.modAction(MOD_ID, 'mt_story_win', { arcId: arc.id }); redraw(); return; }
      if (stM.turn > 5) { CFG.miniState = null; toast('⏳ Hết 5 hiệp chưa đạt 100%, hãy điều tức và thử lại!'); redraw(); return; }
      redraw();
    };
    actRow.append(
      btn('🔥 Thúc Đẩy (+35% / +25% Áp)', function () { stepMini(35, 25); }, true),
      btn('🩸 Huyết Tế (+45% / +40% Áp)', function () { stepMini(45, 40); }, true),
      btn('☯ Ổn Định (+15% / -20% Áp)', function () { stepMini(15, -20); }, false)
    );
    box.append(actRow, btn('✕ Rời Khỏi Thử Thách', function () { CFG.miniState = null; redraw(); }, false));
    body.append(box);
  }
  function renderMaTuBody(body, run, redraw) {
    var nv = run.nhanVat, d = getData(run), st = docThongSoMaDao(run);
    var nav = el('div', 'display:grid;grid-template-columns:repeat(5,1fr);gap:3px;');
    new Array(new Array('ma_tam', '😈 Ma Tâm'), new Array('ma_luc', '📜 Ma Lục'), new Array('thi_hon', '🧟 Thi Hồn'), new Array('truy_ma', '🏴‍☠️ Truy Ma'), new Array('quy_thi', '🌑 Quỷ Thị')).forEach(function (t) {
      var b = btn(t[1], function () { CFG.tab = t[0]; saveCfg(); redraw(); }, CFG.tab === t[0]);
      b.style.padding = '5px 2px'; b.style.fontSize = '10px'; nav.append(b);
    });
    body.append(nav);
    if (CFG.tab === 'ma_luc') {
      if (CFG.miniState) {
        var curArc = STORY_ARCS.find(function (a) { return a.id === CFG.miniState.arcId; });
        if (curArc) { renderMiniGame(body, curArc, redraw); return; }
      }
      body.append(el('div', 'padding:7px 8px;background:#291518;border:1.5px solid #dc2626;border-radius:7px;font-size:11px;color:#fecaca;', '📜 Vạn Cổ Táng Thiên Lục (' + d.story.done.length + '/6 hồi) — Hoàn thành nhiệm vụ từng hồi để mở thử thách & nhận bảo vật:'));
            ensureQuestTargets(run);
      STORY_ARCS.forEach(function (arc) {
        var isDone = d.story.done.indexOf(arc.id) !== -1, tg = d.story.targets[arc.id];
        if (tg && run.viTri === tg.slot && !d.story.visited[arc.id]) d.story.visited[arc.id] = true;
        var allOk = !isDone && arc.tasks.every(function (tk) { return tk.ok(nv, d, st); });
        var cA = el('div', 'padding:8px;background:' + (isDone ? '#1c1114' : (allOk ? '#3b0d11' : '#241215')) + ';border:1px solid ' + (isDone ? '#22c55e' : (allOk ? '#f87171' : '#7f1d1d')) + ';border-radius:7px;display:grid;gap:4px;font-size:11px;');
        cA.append(el('div', 'font-weight:700;color:' + (isDone ? '#86efac' : '#fef2f2') + ';', (isDone ? '✅ ' : (allOk ? '⚡ ' : '🔒 ')) + arc.ten));
        if (!isDone) {
          cA.append(el('div', 'font-style:italic;color:#fca5a5;font-size:10.5px;', '"' + arc.vanPhong + '"'));
          arc.tasks.forEach(function (tk) {
            var pass = tk.ok(nv, d, st), label = typeof tk.ten === 'function' ? tk.ten(tg) : tk.ten;
            cA.append(el('div', 'font-size:10.5px;color:' + (pass ? '#86efac' : '#fda4af') + ';', (pass ? '  ✔ ' : '  ○ ') + label));
          });
          cA.append(el('div', 'font-size:10px;color:#fde047;', '🎁 Thưởng: ' + arc.thuongText));
          if (tg && !d.story.visited[arc.id] && (Number(nv.canhGioi) || 0) >= arc.minCg) {
            cA.append(btn('📍 Lên Đường Tới [' + tg.ten + ']', function () {
              if (WIN) { WIN.remove(); WIN = null; }
              safe(function () { TT.game.travelTo(tg.slot); });
            }, false));
          }
          if (allOk) cA.append(btn('▶ Khai Mở Thử Thách Minigame', function () { CFG.miniState = { arcId: arc.id, turn: 1, val: 35, extra: 0 }; redraw(); }, true));
        }
        body.append(cA);
      });
      return;
    }

    if (CFG.tab === 'ma_tam') {
      var card = el('div', 'padding:8px;background:#291518;border:1.5px solid #dc2626;border-radius:7px;display:grid;gap:4px;font-size:11px;');
      card.append(
        el('div', 'font-weight:700;color:#fca5a5;font-size:12.5px;', (st.isTa ? '😈 ĐẠO TỊCH: MA ĐẠO TÀ TU' : '⚖ ĐẠO TỊCH: CHÍNH ĐẠO') + ' · Tâm Ma: ' + st.tamMa),
        el('div', 'color:#fecaca;', '• Ma Niệm Khả Dụng: ' + st.usable + '/' + st.cap + ' · Bản Tâm: ' + st.daoTam + ' · Nghiệp Lực: ' + st.karma),
        el('div', 'color:#f87171;', '• Ma Khí Lộ Ra: ' + st.aura + ' · Liễm Tức Ẩn Thân: ' + st.anTuc)
      );
      body.append(card);
      if (!st.isTa) body.append(btn('😈 Nghịch Thiên Nhập Ma (Chuyển Tu Tà Đạo)', function () { TT.game.modAction(MOD_ID, 'mt_ma_tam', { act: 'nhap_ma' }); redraw(); }, true));
      var rAct = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rAct.append(
        btn('🔥 Luyện Hóa 10 Tâm Ma → Tu Vi', function () { TT.game.modAction(MOD_ID, 'mt_ma_tam', { act: 'luyen_tam_ma' }); redraw(); }, true, st.tamMa < 10),
        btn(d.huyetTeDp ? '✅ Đã Huyết Tế (+12% ĐP)' : '⚡ Huyết Tế Đột Phá (500 LT)', function () { TT.game.modAction(MOD_ID, 'mt_ma_tam', { act: 'huyet_te_dp' }); redraw(); }, !d.huyetTeDp, Boolean(d.huyetTeDp))
      );
      body.append(rAct, el('div', 'font-weight:700;color:#fca5a5;margin-top:2px;', '🩸 Lục Đạo Ma Mạch Bản Mệnh:'));
      MA_MACH.forEach(function (m) {
        var act = d.maMach === m.id, rM = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;background:' + (act ? '#450a0a' : '#241215') + ';border:1px solid ' + (act ? '#f87171' : '#7f1d1d') + ';border-radius:6px;font-size:11px;');
        var inf = el('div', 'flex:1;min-width:0;');
        inf.append(el('div', 'font-weight:700;color:#fef2f2;', m.ten), el('div', 'font-size:10px;color:#fca5a5;', m.moTa));
        rM.append(inf, btn(act ? '✔ Đang Tu' : 'Chọn', function () { TT.game.modAction(MOD_ID, 'mt_ma_tam', { act: 'chon_mach', mach: m.id }); redraw(); }, act, act));
        body.append(rM);
      });
      return;
    }

    if (CFG.tab === 'thi_hon') {
      var fams = Array.isArray(nv.familiars) ? nv.familiars : new Array();
      var slots = Array.isArray(nv.familiarSlots) ? nv.familiarSlots : new Array();
      var ff = TT.core && TT.core['familiar/familiar'];
      body.append(el('div', 'font-weight:700;color:#fca5a5;', '⚔ Đội Hình Thi Quỷ Xuất Chiến Thật (' + slots.length + '/5 ô):'));
      if (!fams.length) body.append(el('div', 'padding:8px;border:1px dashed #7f1d1d;border-radius:6px;color:#fca5a5;font-size:11px;', 'Chưa tế luyện Thi Vương hay Lệ Quỷ nào.'));
      fams.forEach(function (f) {
        var inSlot = slots.indexOf(f.id) !== -1, tenF = (ff && ff.familiarName) ? safe(function () { return ff.familiarName(TT.content, f); }, f.template) : (f.name || f.template);
        var rF = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;background:#291518;border-left:4px solid ' + (inSlot ? '#22c55e' : '#7f1d1d') + ';border-radius:5px;font-size:11px;');
        rF.append(el('span', 'font-weight:700;color:#fef2f2;', (inSlot ? '⚔ ' : '🧟 ') + tenF + ' (CG' + (f.realm || 0) + ')'), btn(inSlot ? 'Thu Hồi' : 'Xuất Chiến', function () { TT.game.modAction(MOD_ID, 'mt_luyen_thi', { act: 'xuat_chien', famId: f.id }); redraw(); }, !inSlot));
        body.append(rF);
      });
      body.append(el('div', 'font-weight:700;color:#fca5a5;margin-top:4px;', '🔥 Tế Luyện Khuôn Thi / Quỷ / Cổ Gốc:'));
      var eList = (TT.content && TT.content.enemies) ? Array.from(TT.content.enemies.values()).filter(function (e) {
        var lo = e && e.ngu_linh && (Array.isArray(e.ngu_linh.loai) ? e.ngu_linh.loai : new Array(e.ngu_linh.loai));
        return lo && (lo.indexOf('thi') !== -1 || lo.indexOf('hon') !== -1 || lo.indexOf('co') !== -1 || lo.indexOf('khoi_loi') !== -1);
      }).slice(0, 12) : new Array();
      eList.forEach(function (e) {
        var gia = ((Number(e.canh_gioi) || 0) + 1) * 600, rE = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 8px;background:#241215;border:1px solid #7f1d1d;border-radius:5px;font-size:11px;');
        rE.append(el('span', 'color:#fef2f2;', e.ten + ' (CG' + (e.canh_gioi || 0) + ')'), btn('Luyện (' + num(gia) + ' LT)', function () { TT.game.modAction(MOD_ID, 'mt_luyen_thi', { act: 'luyen_moi', tplId: e.id }); redraw(); }, true));
        body.append(rE);
      });
      return;
    }
    if (CFG.tab === 'truy_ma') {
      var tmMod = TT.core && TT.core['world/tru_ma'], ctxR = safe(function () { return TT.game.readCtx(); }, null);
      var tmInfo = (tmMod && tmMod.truMaInfo && ctxR) ? safe(function () { return tmMod.truMaInfo(ctxR); }, null) : null;
      var boxTm = el('div', 'padding:8px;background:#291518;border:1.5px solid #dc2626;border-radius:7px;display:grid;gap:4px;font-size:11px;');
      boxTm.append(el('div', 'font-weight:700;color:#fca5a5;', '🚨 ĐÀI TRUY MA CHÍNH ĐẠO: ' + (tmInfo ? ('Cấp ' + tmInfo.tier + '★ · Điểm Huyết Trái: ' + tmInfo.points + ' (Hết năm ' + Math.floor(tmInfo.dropYear || 0) + ')') : 'Chưa bị Liên Minh Chính Đạo phát lệnh Truy Ma')));
      body.append(boxTm, el('div', 'font-weight:700;color:#fca5a5;', '🗡 Tu Sĩ Tại [' + tenDiaDanh(run, run.viTri) + '] (Có thể Thải Bổ):'));
      var taiCho = Object.keys(run.npc || {}).filter(function (id) { var n = run.npc[id]; return n && n.song !== false && !n.daChet && (n.oHienTai === run.viTri || n.noiGap === run.viTri); }).slice(0, 12);
      if (!taiCho.length) body.append(el('div', 'padding:8px;border:1px dashed #7f1d1d;border-radius:6px;color:#fca5a5;font-size:11px;', 'Hiện không có tu sĩ nào ở cùng tọa độ này.'));
      taiCho.forEach(function (id) {
        var n = run.npc[id], rN = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 8px;background:#241215;border:1px solid #7f1d1d;border-radius:5px;font-size:11px;');
        rN.append(el('span', 'color:#fef2f2;', n.ten + ' (CG' + (n.canhGioi || 0) + ' · ♥' + Math.round(n.haoCam || 0) + ')'), btn('🩸 Thải Bổ', function () { TT.game.modAction(MOD_ID, 'mt_luc_lam', { act: 'thai_bo', npcId: id }); redraw(); }, true));
        body.append(rN);
      });
      return;
    }

    var TAG_MA = new Array('ma', 'thi', 'quy', 'doc', 'hop_hoan', 'am_sat', 'huyet', 'am_phap');
    var maItems = (TT.content && TT.content.items) ? Array.from(TT.content.items.values()).filter(function (it) {
      if (!it || it.loai === 'lenh_bai') return false;
      var tgs = Array.isArray(it.tag) ? it.tag : (it.tag ? new Array(it.tag) : new Array());
      return it.duong === 'ta' || tgs.some(function (t) { return TAG_MA.indexOf(t) !== -1; });
    }).slice(0, 35) : new Array();
    body.append(el('div', 'font-weight:700;color:#fca5a5;', '🌑 Quỷ Thị Ngầm · Bí Tịch & Ma Bảo (' + maItems.length + ' món):'));
    maItems.forEach(function (it) {
      var gia = Math.max(50, Math.round((Number(it.gia) || 40) * 1.3));
      var rI = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 8px;background:#241215;border:1px solid #7f1d1d;border-radius:5px;font-size:11px;');
      rI.append(el('span', 'color:#fef2f2;', it.ten + ' [P' + (it.pham_cap || 1) + ']'), btn(num(gia) + ' LT', function () { TT.game.modAction(MOD_ID, 'mt_luc_lam', { act: 'mua_quy_thi', itemId: it.id }); redraw(); }, true));
      body.append(rI);
    });
  }

  function toggleWindow() {
    if (WIN) { WIN.remove(); WIN = null; return; }
    if (!document.body) return;
    var isMob = window.innerWidth <= 768;
    WIN = el('div', isMob
      ? 'position:fixed;inset:0;width:100vw;height:100dvh;z-index:2147482310;background:#1a0b0e;color:#fef2f2;display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;padding-top:env(safe-area-inset-top);'
      : 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(94vw,680px);height:min(86vh,680px);z-index:2147482310;background:#1a0b0e;color:#fef2f2;border:2px solid #dc2626;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.75);display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
    var head = el('div', 'display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1.5px solid #dc2626;background:linear-gradient(90deg,#450a0a,#7f1d1d);flex-shrink:0;');
    head.append(el('span', 'font-size:17px;', '😈'), el('span', 'flex:1;font-weight:700;font-size:13.5px;color:#fef2f2;', 'Thiên Đạo : Ma Đạo Độc Tôn v' + MOD_VER), btn('✕', function () { WIN.remove(); WIN = null; }, false));
    var body = el('div', 'flex:1;min-height:0;overflow-y:auto;padding:10px;display:grid;align-content:start;gap:8px;font-size:12px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;');
    function redraw() {
      body.innerHTML = '';
      var r = safe(function () { return TT.state().run; }, null);
      if (!r || !r.nhanVat || r.ketThuc) { body.append(el('div', 'padding:14px;text-align:center;color:#fca5a5;', 'Hãy vào kiếp tu luyện rồi mở lại.')); return; }
      renderMaTuBody(body, r, redraw);
    }
    WIN.append(head, body); document.body.appendChild(WIN); redraw();
  }

  function mountFab() {
    if (!document.body || document.getElementById('td-mt-fab')) return;
    var b = el('button', 'position:fixed;z-index:2147482182;width:48px;height:48px;padding:0;border-radius:14px;border:2px solid #f87171;background:linear-gradient(145deg,#450a0a,#1a0508);display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.7);touch-action:none;user-select:none;cursor:pointer;', '');
    b.id = 'td-mt-fab';
    b.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;line-height:1;pointer-events:none;"><span style="font-size:17px;">😈</span><span style="font-size:7.5px;font-weight:700;color:#fca5a5;margin-top:1px;">MA ĐẠO</span></div>';
    var clamp = function (x, y) { return { x: Math.min(Math.max(4, x), window.innerWidth - 52), y: Math.min(Math.max(4, y), window.innerHeight - 52) }; };
    var pos = clamp(CFG.fabPos ? CFG.fabPos.x : window.innerWidth - 58, CFG.fabPos ? CFG.fabPos.y : Math.round(window.innerHeight * 0.32)), drag = null;
    var apply = function () { b.style.left = pos.x + 'px'; b.style.top = pos.y + 'px'; }; apply();
    b.addEventListener('pointerdown', function (e) { e.stopPropagation(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false }; safe(function () { b.setPointerCapture(e.pointerId); }); });
    b.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 8) drag.moved = true; if (drag.moved) { pos = clamp(drag.px + dx, drag.py + dy); apply(); } });
    b.addEventListener('pointerup', function (e) { if (!drag || e.pointerId !== drag.id) return; e.preventDefault(); e.stopPropagation(); var m = drag.moved; drag = null; if (m) { CFG.fabPos = pos; saveCfg(); } else toggleWindow(); });
    document.body.appendChild(b); FAB = b;
  }

  window.__TD_MT_CORE_DEF = {
    boot: function (tt, mod) { TT = tt; MOD = mod; registerMaTuActions(mod); },
    ready: function (tt, mod) {
      TT = tt; MOD = mod;
      var initUi = function () { if (document.body) mountFab(); else setTimeout(initUi, 150); };
      initUi();
      if (mod && mod.ui && typeof mod.ui.addPanel === 'function') {
        safe(function () { mod.ui.addPanel({ id: 'ma_dao_panel', title: '😈 Ma Đạo Độc Tôn', fab: false, mount: function (elP) { elP.append(btn('😈 Mở Giao Diện Ma Đạo', toggleWindow, true)); } }); });
      }
            tt.on('breakthrough', function () {
        var r = safe(function () { return tt.state().run; }, null), d = r ? getData(r) : null;
        if (d && d.huyetTeDp) d.huyetTeDp = false;
      });
            var checkStoryAlerts = function () {
        var r = safe(function () { return tt.state().run; }, null);
        if (!r || !r.nhanVat || r.ketThuc) return;
        ensureQuestTargets(r);
        var d = getData(r), st = docThongSoMaDao(r);
        STORY_ARCS.forEach(function (arc) {
          var tg = d.story.targets[arc.id];
          if (tg && r.viTri === tg.slot && !d.story.visited[arc.id]) {
            d.story.visited[arc.id] = true;
            toast('📍 Đã tới [' + tg.ten + '], hoàn thành bước hành trình ' + arc.id.toUpperCase() + '!');
          }
          if (d.story.done.indexOf(arc.id) !== -1 || d.story.notified.indexOf(arc.id) !== -1) return;
          if (arc.tasks.every(function (tk) { return tk.ok(r.nhanVat, d, st); })) {
            d.story.notified.push(arc.id);
            ghiLogMa(d, r.nam, '📜 Đã hoàn tất chuỗi nhiệm vụ [' + arc.ten + ']! Mở tab Ma Lục để khai mở thử thách.');
            toast('📜 Hoàn thành nhiệm vụ ' + arc.ten + '! Mở MA ĐẠO → Ma Lục.');
          }
        });
      };
      tt.on('travel', checkStoryAlerts);
      tt.on('timePass', checkStoryAlerts);
      tt.on('combatEnd', function (ev) {
        if (!ev || ev.result !== 'win') return;
        var r = safe(function () { return tt.state().run; }, null), d = r ? getData(r) : null;
        if (d) { d.story.wins = (Number(d.story.wins) || 0) + 1; checkStoryAlerts(); }
      });
      tt.on('craft', function (ev) {
        if (!ev || ev.result === 'hong' || ev.result === 'hong_nang') return;
        var r = safe(function () { return tt.state().run; }, null), d = r ? getData(r) : null;
        if (d) { d.story.crafts = (Number(d.story.crafts) || 0) + 1; checkStoryAlerts(); }
      });
    }
  };
})();
