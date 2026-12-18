(function () {
  'use strict';
  if (window.__TD_LH_SU_KY_CORE_LOADED) return;
  window.__TD_LH_SU_KY_CORE_LOADED = true;
  var TT = null, MOD = null, WIN = null, FAB = null;
  var MOD_ID = 'thien_dao_luan_hoi_su_ky', MOD_VER = '1.0.0';
  var LS_HIST = 'mod:' + MOD_ID + ':history';
  var TEN_CG = new Array('Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần', 'Luyện Hư');
  var TEN_TCG = new Array('Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đại viên mãn');
  function safe(fn, fb) { try { return fn(); } catch (_) { return fb; } }
  function get(o, k) { return (o && k != null) ? Reflect.get(o, k) : undefined; }
  function el(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function tenCg(cg, tcg) {
    var c = Math.max(0, Math.min(6, Math.floor(Number(cg) || 0)));
    return c === 0 ? 'Phàm Nhân' : ((get(TEN_CG, c) || 'Tu Sĩ') + ' ' + (get(TEN_TCG, Math.max(0, Math.min(3, Math.floor(Number(tcg) || 0)))) || 'Sơ kỳ'));
  }
  function docLichSu() {
    var arr = safe(function () { return JSON.parse(localStorage.getItem(LS_HIST) || '[]'); }, new Array());
    return Array.isArray(arr) ? arr : new Array();
  }
  function luuLichSu(list) {
    try { localStorage.setItem(LS_HIST, JSON.stringify(list.slice(0, 30))); } catch (_) {}
  }
  function hopNhatCotMoc(run) {
    var nv = (run && run.nhanVat) || {}, tuoiNow = Math.max(12, Math.floor(Number(nv.tuoi) || 16)), namNow = Math.floor(Number((run && run.nam) || 1000));
    var out = new Array(), seen = new Set();
    var add = function (tuoi, muc, nguon, text) {
      var s = String(text || '').replace(/^[✦•👑⛩️🏯⚔🌌🔮🏆👶🕯📜✨🎉💥\s]+/, '').trim();
      if (!s || seen.has(s)) return;
      seen.add(s);
      out.push({ tuoi: Math.max(0, Math.floor(Number(tuoi) || tuoiNow)), muc: Number(muc) || 2, nguon: nguon, text: s });
    };
    (Array.isArray(run && run.dauMoc) ? run.dauMoc : new Array()).forEach(function (m) {
      if (m && m.ten) add(m.tuoi, m.muc || 3, 'Thiên Đạo', m.ten + (m.noi ? (' (tại ' + m.noi + ')') : ''));
    });
    var dTt = run && run.modData && run.modData.thien_dao_tong_toc;
    if (dTt) {
      (Array.isArray(dTt.giaTocKySu) ? dTt.giaTocKySu : new Array()).forEach(function (k) {
        if (k && k.text) add(tuoiNow - Math.max(0, namNow - (Number(k.nam) || namNow)), 4, 'Tông Tộc', k.text);
      });
      (Array.isArray(dTt.suKien) ? dTt.suKien : new Array()).forEach(function (e) {
        if (e && e.text) add(tuoiNow - Math.max(0, namNow - (Number(e.nam) || namNow)), 3, 'Tông Môn', e.text);
      });
    }
    var dDh = run && run.modData && run.modData.doc_hanh;
    if (dDh) {
      (Array.isArray(dDh.tuSangList) ? dDh.tuSangList : new Array()).forEach(function (ts) {
        if (ts && ts.ten) add(tuoiNow, 4, 'Độc Hành', 'Khai lò tự sáng bí tịch [' + ts.ten + '] (Phẩm ' + (ts.pham || 1) + ').');
      });
    }
    return out.sort(function (a, b) { return a.tuoi - b.tuoi || b.muc - a.muc; });
  }
  function phanQuyetNhiCan(run) {
    var nv = (run && run.nhanVat) || {}, dTt = (run && run.modData && run.modData.thien_dao_tong_toc) || {};
    var dDh = (run && run.modData && run.modData.doc_hanh) || {}, adms = (run && run.admin) || {};
    var facKey = Object.keys(adms).find(function (k) { var a = get(adms, k); return a && (a.role === 'head' || a.role === 'ancestor' || a.isPlayer); });
    var fac = facKey ? get(adms, facKey) : null, tenFac = (fac && (fac.ten || fac.name)) || '';
    var soPt = Array.isArray(dTt.phanTocList) ? dTt.phanTocList.length : 0, soPd = Array.isArray(dTt.phanDaList) ? dTt.phanDaList.length : 0;
    var kvId = dDh.kvId || '', isVoCau = nv.theChat === 'the_chat.doc_hanh_vo_cau', isHonDon = nv.theChat === 'the_chat.doc_hanh_hon_don';
    var moDau = 'Năm mười hai tuổi rời khỏi thôn nhỏ vô danh, [' + (nv.ten || 'Đạo Hữu') + '] bước chân vào chốn tu chân giới cá lớn nuốt cá bé này. ';
    if (isVoCau) moDau += 'Lọt lòng mang Vô Cấu Linh Thể, thế nhân cười nhạo phàm thai, nào hay đại đạo chí giản — thân bất nhiễm bụi trần, một bước đạp nát vách bình cảnh!';
    else if (isHonDon) moDau += 'Thái sơ hỗn mang phá giới nhi xuất, ngũ hành cửu sắc quán triệt thiên khung — mang Hỗn Độn Thần Thể nghịch thiên, lấy cô độc làm lò rèn, nuốt trọn phong sương!';
    else if (kvId === 'ma_than') moDau += 'Huyết nguyệt hoành không, vạn ma triều bái — chẳng cầu chính đạo dung thứ, chỉ lấy máu chư thiên tế cho Tam Ma Bảo, giết ra một con đường độc tôn!';
    else if (kvId === 'thien_menh') moDau += 'Tử khí đông lai ba vạn dặm, mang trên vai mệnh cách Thiên Mệnh Chi Tử — rực rỡ như ánh dương, nhưng tận sâu trong mắt vẫn là nỗi cô độc của kẻ đứng trên đỉnh cao!';
    else moDau += 'Không có chỗ dựa vững chắc, ngươi một mình đi qua muôn trùng kiếp nạn, tự tay viết nên nhân quả của chính mình giữa hồng trần cuồn cuộn.';
    var thanBai = '';
    if (tenFac) thanBai = 'Giữa chốn hồng trần, ngươi dựng nên cơ nghiệp [' + tenFac + ']' + ((soPt + soPd > 0) ? (', khai mở ' + (soPt + soPd) + ' nhánh phân tộc và phân đà củng vệ tứ phương') : '') + '. Đời trước ngã xuống, đời sau bước lên — hương hỏa tổ đường chưa tắt, chấp niệm đại đạo vẫn còn!';
    else thanBai = 'Cả một đời không tông môn che chở, không tộc nhân làm hậu thuẫn, không một ngọn đèn nào thắp sáng chờ ngươi quay về. Một người, một kiếm, ngươi tự mình chém vỡ hồng trần!';
        var bag = nv.tuiDo || {}, manh = (nv.kinhMach && nv.kinhMach.manh) || new Array();
    var tbIds = new Array('item.doc_hanh_kiem', 'item.doc_hanh_giap', 'item.doc_hanh_cong_phap');
    var coMaBao = tbIds.some(function (id) { return (get(bag, id) || 0) > 0 || manh.some(function (m) { return m && m.item === id; }); });
    var biCanTra = coMaBao && Number(dDh.khongGietNam) >= 6;
    var chetMap = { tuoi_gia: 'Tuổi thọ đã cạn, ngươi ngồi xếp bằng nhìn mây tan gió lặng, an nhiên tọa hóa.', dot_pha: 'Dưới chín tầng kiếp vân gầm thét, thần lôi giáng xuống — thân tử đạo tiêu, hóa thành tro bụi giữa trời đất!', chien_dau: 'Máu nhuộm chiến bào, kiếm gãy giữa trùng vây — ngươi ngã xuống với đôi mắt vẫn hướng về cửu tiêu!' };
    var ketThuc = biCanTra
      ? 'Sáu năm không thấy máu tươi, Tam Ma Bảo gào thét cắn ngược chủ nhân! Hắc khí xuyên tâm, tinh huyết cạn kiệt — kẻ ngự ma cuối cùng lại hóa thành tế phẩm cho chính thanh ma binh trong tay!'
      : (get(chetMap, run && run.deathCause) || 'Ngoảnh đầu nhìn lại một kiếp phù du, công tội thị phi đều đã theo gió bay xa — kiếp này tuy khép lại, nhưng chấp niệm trường sinh vẫn chưa từng tắt!');
    return { moDau: moDau, thanBai: thanBai, ketThuc: ketThuc, tenFac: tenFac };
  }
  function ghiNhanKetThucKiep(run) {
    if (!run || !run.ketThuc || !run.nhanVat) return null;
    var nv = run.nhanVat, sig = String(run.seed || '') + '_k' + (run.kiep || 1) + '_' + Math.floor(Number(nv.tuoi) || 0);
    var hist = docLichSu(), daCo = hist.find(function (x) { return x && x.sig === sig; });
    if (daCo) return daCo;
    var pq = phanQuyetNhiCan(run), moc = hopNhatCotMoc(run);
    var rec = {
      sig: sig, ten: nv.ten || 'Đạo Hữu', kiep: Number(run.kiep) || 1, namMat: Math.floor(Number(run.nam) || 1000),
      tuoi: Math.floor(Number(nv.tuoi) || 16), canhGioi: tenCg(nv.canhGioi, nv.tieuCanhGioi),
      theLuc: pq.tenFac || 'Tán Tu Độc Hành', vanBi: pq, cotMoc: moc.slice(-25)
    };
    hist.unshift(rec); luuLichSu(hist); return rec;
  }
    function taoTheBiaDa(rec, laHienTai) {
    var box = el('div', 'margin:8px 0;padding:12px;background:linear-gradient(180deg,#1c1917,#0c0a09);border:2px solid #d97706;border-left:4px solid #fbbf24;border-radius:10px;color:#f5f5f4;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;text-align:left;box-shadow:0 8px 24px rgba(0,0,0,.65);');
    if (laHienTai) box.id = 'td-lh-bia-da';
    var hdr = el('div', 'border-bottom:1px solid rgba(251,191,36,.35);padding-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:6px;');
    hdr.append(el('span', 'font-weight:700;font-size:13.5px;color:#fef08a;letter-spacing:.4px;', '📜 THIÊN ĐẠO LUÂN HỒI SỬ KÝ · KIẾP ' + rec.kiep),
      el('span', 'font-size:10.5px;font-weight:700;color:#fcd34d;background:rgba(217,119,6,.25);padding:2px 6px;border-radius:4px;', rec.canhGioi + ' · ' + rec.tuoi + ' tuổi'));
    var sub = el('div', 'font-size:11px;color:#d6d3d1;', 'Đạo hiệu: ' + rec.ten + ' · Thế lực: ' + rec.theLuc + ' · Viên tịch năm ' + rec.namMat);
    var vb = el('div', 'padding:8px 10px;background:rgba(255,255,255,.04);border-left:3px solid #f59e0b;border-radius:5px;font-size:11.5px;line-height:1.55;font-style:italic;color:#fef3c7;white-space:pre-line;',
      '“' + rec.vanBi.moDau + '\n\n' + rec.vanBi.thanBai + '\n\n' + rec.vanBi.ketThuc + '”');
    var listBox = el('div', 'max-height:190px;overflow-y:auto;-webkit-overflow-scrolling:touch;display:grid;gap:4px;padding-right:2px;');
    listBox.append(el('div', 'font-weight:700;font-size:11.5px;color:#fbbf24;', '⏳ BIÊN NIÊN CỘT MỐC TRỌNG ĐẠI (' + rec.cotMoc.length + ' dấu ấn):'));
    if (!rec.cotMoc.length) listBox.append(el('div', 'font-size:11px;color:#a8a29e;', '• Một đời thanh đạm, không lưu lại sóng gió chốn hồng trần.'));
    rec.cotMoc.forEach(function (m) {
      var clr = m.nguon === 'Tông Tộc' || m.nguon === 'Tông Môn' ? '#4ade80' : (m.nguon === 'Độc Hành' ? '#2dd4bf' : '#fbbf24');
      var r = el('div', 'padding:4px 7px;background:rgba(255,255,255,.03);border-left:2.5px solid ' + clr + ';border-radius:4px;font-size:11px;line-height:1.4;color:#e7e5e4;');
      r.textContent = '• [' + m.tuoi + ' tuổi · ' + m.nguon + '] ' + m.text;
      listBox.append(r);
    });
    box.append(hdr, sub, vb, listBox); return box;
  }
  function moSoBoDaKiep() {
    if (WIN) { if (Date.now() - (WIN._openedAt || 0) < 600) return; WIN.remove(); WIN = null; return; }
    if (!document.body) return;
    var isMob = window.innerWidth <= 768;
    WIN = el('div', isMob
      ? 'position:fixed;inset:0;width:100vw;height:100dvh;z-index:2147482320;background:#0c0a09;color:#f5f5f4;display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;padding-top:env(safe-area-inset-top);'
      : 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(94vw,680px);height:min(86vh,680px);z-index:2147482320;background:#0c0a09;color:#f5f5f4;border:2px solid #d97706;border-radius:12px;box-shadow:0 14px 36px rgba(0,0,0,.8);display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
    WIN.id = 'td-lh-win'; WIN._openedAt = Date.now();
    var head = el('div', 'display:flex;align-items:center;gap:8px;padding:9px 12px;border-bottom:1.5px solid #d97706;background:linear-gradient(90deg,#1c1917,#451a03);flex-shrink:0;');
    var bClose = el('button', 'padding:5px 10px;border:1px solid #fbbf24;border-radius:5px;background:#78350f;color:#fef08a;font-weight:700;cursor:pointer;', '✕');
    bClose.type = 'button'; bClose.onclick = function () { if (WIN) WIN.remove(); WIN = null; };
    head.append(el('span', 'font-size:17px;', '📜'), el('span', 'flex:1;font-weight:700;font-size:13.5px;color:#fef08a;', 'Thiên Đạo Luân Hồi Sử Ký · Vạn Cổ Bi Ký v' + MOD_VER), bClose);
    var body = el('div', 'flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:10px 10px calc(56px + env(safe-area-inset-bottom));display:grid;align-content:start;gap:8px;');
    var hist = docLichSu();
    if (!hist.length) body.append(el('div', 'text-align:center;color:#a8a29e;padding:20px;', 'Vong Xuyên phẳng lặng, chưa có kiếp nào khép lại để khắc vào Bia Đá.'));
    hist.forEach(function (rec) { body.append(taoTheBiaDa(rec, false)); });
    WIN.append(head, body); document.body.appendChild(WIN);
  }
    function mountFab() {
    if (!document.body || (FAB && document.body.contains(FAB))) return;
    var b = el('button', 'position:fixed;z-index:2147482175;left:10px;top:31%;width:46px;height:46px;padding:0;border-radius:13px;border:2px solid #f59e0b;background:linear-gradient(145deg,#292524,#0c0a09);color:#fef08a;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.65);touch-action:none;user-select:none;cursor:pointer;', '');
    b.id = 'td-lh-fab'; b.type = 'button';
    b.append(el('span', 'font-size:16px;line-height:1;pointer-events:none;', '📜'), el('span', 'font-size:7px;font-weight:700;margin-top:2px;pointer-events:none;', 'SỬ KÝ'));
    var drag = null, pos = { x: 10, y: Math.round(window.innerHeight * 0.31) };
    b.addEventListener('pointerdown', function (e) { if (e.isPrimary === false) return; e.stopPropagation(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false }; safe(function () { b.setPointerCapture(e.pointerId); }); });
    b.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 8) drag.moved = true; if (drag.moved) { pos.x = Math.min(Math.max(4, drag.px + dx), window.innerWidth - 50); pos.y = Math.min(Math.max(4, drag.py + dy), window.innerHeight - 50); b.style.left = pos.x + 'px'; b.style.top = pos.y + 'px'; } });
    b.addEventListener('pointerup', function (e) { if (!drag || e.pointerId !== drag.id) return; e.preventDefault(); e.stopPropagation(); var m = drag.moved; drag = null; if (!m) moSoBoDaKiep(); });
    b.addEventListener('pointercancel', function () { drag = null; });
    document.body.appendChild(b); FAB = b;
  }
  function thayTheDoanKet(run) {
    if (!run || !run.ketThuc || !document.body || document.getElementById('td-lh-bia-da')) return;
    var btnLh = Array.from(document.getElementsByTagName('button')).find(function (b) { return b.textContent && b.textContent.trim() === 'Luân hồi'; });
    if (!btnLh || !btnLh.parentElement || !btnLh.parentElement.parentElement) return;
    var rec = ghiNhanKetThucKiep(run); if (!rec) return;
    var boxTong = btnLh.parentElement.parentElement, oldDh = document.getElementById('td-dh-nhi-can-summary');
    if (oldDh) oldDh.style.display = 'none';
    Array.from(boxTong.children).forEach(function (ch) {
      if (ch !== btnLh.parentElement && ch.id !== 'td-lh-bia-da') ch.style.display = 'none';
    });
    boxTong.insertBefore(taoTheBiaDa(rec, true), btnLh.parentElement);
  }
  window.__TD_LH_CORE_DEF = {
    id: MOD_ID, name: 'Thiên Đạo Luân Hồi Sử Ký', version: MOD_VER, author: 'Thiên Đạo', apiVersion: 1,
    boot: function (tt, mod) { TT = tt; MOD = mod; },
            ready: function (tt) {
      TT = tt; mountFab();
      var obsT = null, daKet = false;
      if (typeof tt.subscribe === 'function') {
        tt.subscribe(function (st) {
          var r = st && st.run;
          daKet = Boolean(r && r.ketThuc);
          if (daKet && !obsT) obsT = setTimeout(function () { obsT = null; thayTheDoanKet(r); }, 180);
        });
      }
      if (document.body && !window.__TD_LH_OBS) {
        window.__TD_LH_OBS = true;
        new MutationObserver(function () {
          if (!daKet || obsT || document.getElementById('td-lh-bia-da')) return;
          obsT = setTimeout(function () { obsT = null; var r = safe(function () { return TT.state().run; }, null); if (r && r.ketThuc) thayTheDoanKet(r); }, 260);
        }).observe(document.body, { childList: true, subtree: true });
      }
    }
  };
})();
