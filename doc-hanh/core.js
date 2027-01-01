(function () {
  'use strict';
  if (window.__TD_DOC_HANH_CORE_LOADED) return;
  window.__TD_DOC_HANH_CORE_LOADED = true;
          var TT = null, MOD = null, WIN = null, FAB = null;
            var MOD_ID = 'doc_hanh';
        var MOD_VER = '2.9.6';
  var PT_TANG = new Array('', 'Sơ Hình', 'Ngưng Thực', 'Pháp Thân', 'Bất Diệt Chân Thân');
  var PHAP_TUONG_LIST = new Array(
    { id: 'kiem_ton', ten: 'Thái Cổ Kiếm Tôn', chieu: 'VẠN KIẾM QUY TÔNG · TRẢM!', mau: '#38bdf8', bg: 'radial-gradient(circle at 50% 42%,#0c4a6e,#090d16 74%)', atk: 0.25, def: 0, desc: 'Chém ra Vô Thượng Kiếm Khí mỗi hiệp (gây ST chuẩn xuyên thuẫn) & tăng sát thương công kích.' },
    { id: 'ma_than', ten: 'Cửu U Ma Thần', chieu: 'HUYẾT NGỤC THÔN THIÊN · PHỆ!', mau: '#f43f5e', bg: 'radial-gradient(circle at 50% 42%,#4c0519,#090d16 74%)', atk: 0.22, def: 0, desc: 'Thôn phệ 6%–12% khí huyết địch hồi phục cho bản thể mỗi hiệp & tăng sát thương theo Tâm ma.' },
    { id: 'thanh_lien', ten: 'Hỗn Độn Thanh Liên', chieu: 'TẠO HÓA THANH LIÊN · HỘ THỂ!', mau: '#34d399', bg: 'radial-gradient(circle at 50% 42%,#064e3b,#090d16 74%)', atk: 0, def: 0.22, desc: 'Mỗi hiệp hồi phục 8%–16% khí huyết tối đa, +1 Linh lực cho bản thể & giảm sát thương gánh chịu.' },
    { id: 'loi_de', ten: 'Tử Tiêu Lôi Đế', chieu: 'CỬU TIÊU THẦN LÔI · PHẠT!', mau: '#e879f9', bg: 'radial-gradient(circle at 50% 42%,#3b0764,#090d16 74%)', atk: 0.24, def: 0, desc: 'Giáng thiên lôi oanh tạc toàn bộ phe địch, rút 1 Linh lực mục tiêu chính & tăng sát thương.' },
    { id: 'bat_chu', ten: 'Bất Chu Thần Sơn', chieu: 'THÁI SƠN ÁP ĐỈNH · TRẤN!', mau: '#fbbf24', bg: 'radial-gradient(circle at 50% 42%,#78350f,#090d16 74%)', atk: 0, def: 0.28, desc: 'Chặn 1 đòn chí mạng (giữ tối thiểu 15% HP), phản chấn sát thương cho địch & giảm mạnh thương tổn.' }
  );
  function congUyDanhTongToc(run, udAdd, ghiChu) {
    var r = run || safe(function () { return TT.state().run; }, null);
    if (!r || !r.admin) return;
    var k = Object.keys(r.admin).find(function (x) { var a = r.admin[x]; return a && (a.role === 'head' || a.role === 'ancestor' || a.isPlayer); });
    if (!k) return;
    var adm = r.admin[k], live = r.factionLive && r.factionLive[k];
    var nxt = Math.min(100, Math.max(0, Number(adm.prestige != null ? adm.prestige : (adm.uyDanh || 0)) + (Number(udAdd) || 0)));
    adm.prestige = nxt; adm.uyDanh = nxt; if (live) { live.prestige = nxt; live.uyDanh = nxt; }
    var dTt = r.modData && r.modData.thien_dao_tong_toc;
    if (dTt && ghiChu) {
      if (!Array.isArray(dTt.suKien)) dTt.suKien = new Array();
      dTt.suKien.unshift({ nam: Math.floor(Number(r.nam || 1000)), loai: 'doc_hanh', text: ghiChu });
    }
  }
    var PLUS_PCT = new Array(0, 3, 6, 9, 12, 15, 19, 23, 27, 32, 37);
  var TA_TAGS = new Set(new Array('ma', 'huyet', 'thi', 'quy', 'doc', 'hop_hoan', 'am_sat', 'am_phap', 'nghich'));
  var CHINH_TAGS = new Set(new Array('phat', 'nho'));
  function getCpDaoType(it) { var tgs = Array.isArray(it && it.tag) ? it.tag : new Array(); if (tgs.some(function (t) { return TA_TAGS.has(t); })) return 'ta'; if (tgs.some(function (t) { return CHINH_TAGS.has(t); })) return 'chinh'; return 'trung'; }
    function isCpCompatible(it1, it2) { if (!it1 || !it2 || (Number(it1.pham_cap) || 1) !== (Number(it2.pham_cap) || 1) || Boolean(it1.chieu) !== Boolean(it2.chieu)) return false; var d1 = getCpDaoType(it1), d2 = getCpDaoType(it2); return !((d1 === 'chinh' && d2 === 'ta') || (d1 === 'ta' && d2 === 'chinh')); }
  function getCpLockOptions(it1, it2) {
    var out = new Array(), a = it1 || {}, b = it2 || a, bdA = a.bi_dong || {}, bdB = b.bi_dong || {};
    var maxLl = Math.max(Number(a.linh_luc) || 0, Number(b.linh_luc) || 0);
    if (maxLl > 0) out.push(new Array('linh_luc', '🔒 Giữ: Linh lực / lượt (' + maxLl + ')'));
    var maxUy = Math.max(Number(a.chieu && a.chieu.uy) || 0, Number(b.chieu && b.chieu.uy) || 0);
    if (maxUy > 0) out.push(new Array('chieu', '🔒 Giữ: Uy lực chiêu (' + maxUy + ')'));
    var maxTl = Math.max(Number(bdA.toc_do) || Number(a.toc_do) || 0, Number(bdB.toc_do) || Number(b.toc_do) || 0);
    if (maxTl > 0) out.push(new Array('tu_luyen', '🔒 Giữ: Tu luyện (+' + Math.round(maxTl * 100) + '%)'));
    if (Object.keys(bdA.chi_so || {}).length || Object.keys(bdB.chi_so || {}).length) out.push(new Array('chi_so', '🔒 Giữ: Chỉ số bản nguyên (Thần thức/Ngộ tính...)'));
    var hasCd = Object.keys(bdA).concat(Object.keys(bdB)).some(function (k) { return k !== 'chi_so' && k !== 'toc_do'; });
    if (hasCd) out.push(new Array('bi_dong', '🔒 Giữ: Chỉ số chiến đấu (Pháp lực, Hộ thể...)'));
    if ((Array.isArray(a.net) && a.net.length) || (Array.isArray(b.net) && b.net.length)) out.push(new Array('net', '🔒 Giữ: Toàn bộ Hiệu ứng riêng'));
    return out.length ? out : new Array(new Array('linh_luc', '🔒 Giữ: Chỉ số gốc công pháp'));
  }
  var PLUS_RATE = new Array(0, 95, 85, 75, 65, 55, 45, 35, 25, 18, 15);
  function maxPlusOf(pham) { return Math.min(10, (Math.max(1, Number(pham) || 1)) + 2); }
  function plusBonusOf(o) { var p = Math.max(0, Math.min(10, Number(o && o.plus) || 0)); return (PLUS_PCT[p] || 0) / 100; }
    function getBaoKhoTt(run) {
    var r = run || safe(function () { return TT.state().run; }, null);
    var bk = r && r.modData && r.modData.thien_dao_tong_toc && r.modData.thien_dao_tong_toc.baoKho;
    return (bk && bk.items) ? bk : null;
  }
  function getTongBag(run, nv) {
    var out = Object.assign({}, (nv && nv.tuiDo) || {}), bk = getBaoKhoTt(run);
    if (bk) Object.keys(bk.items).forEach(function (id) { if ((bk.items[id] || 0) > 0) out[id] = (out[id] || 0) + bk.items[id]; });
    return out;
  }
  function truVatPhamLienThong(run, nv, id, qty) {
    var need = Math.max(1, Math.floor(Number(qty) || 1)), bag = (nv && nv.tuiDo) || {}, bk = getBaoKhoTt(run);
    if ((bag[id] || 0) > 0) { var subB = Math.min(bag[id], need); bag[id] -= subB; if (bag[id] <= 0) delete bag[id]; need -= subB; }
    if (need > 0 && bk && (bk.items[id] || 0) > 0) {
      var subK = Math.min(bk.items[id], need); bk.items[id] -= subK;
      if (bk.items[id] <= 0) { delete bk.items[id]; if (bk.itemYears) delete bk.itemYears[id]; }
    }
  }
  function getCuongHoaReq(nv, key, o, run) {
    var mp = TT && TT.content && TT.content.items, bag = getTongBag(run, nv), bk = getBaoKhoTt(run);
    var pham = Math.max(1, Number(o && o.pham) || 1), nxt = (Number(o && o.plus) || 0) + 1;
    var defBv = mp && mp.get(TB_ID_MAP[key]), needLoai = (defBv && defBv.loai) || 'phap_khi';
    var phois = Object.keys(bag).filter(function (id) {
      var it = (bag[id] || 0) > 0 && mp && mp.get(id);
      return it && !TB_SET.has(id) && it.loai === needLoai && Number(it.pham_cap || 1) === pham;
    }).map(function (id) { return { id: id, ten: mp.get(id).ten, qty: bag[id], inKho: Boolean(bk && (bk.items[id] || 0) > 0), eq: isMaBaoEquipped(nv, id) }; });
    var reqNlPham = nxt <= 3 ? 1 : (nxt <= 6 ? 2 : (nxt <= 8 ? 4 : 5)), needNlQty = nxt <= 3 ? 1 : (nxt <= 8 ? 2 : 3);
    var allNl = mp ? Array.from(mp.values()).filter(function (x) { return x && (x.loai === 'nguyen_lieu' || x.loai === 'yeu_tai') && !TB_SET.has(x.id); }) : new Array();
    var pickNl = allNl.find(function (x) { return Number(x.pham_cap || 1) === reqNlPham && (bag[x.id] || 0) >= needNlQty; })
      || allNl.find(function (x) { return Number(x.pham_cap || 1) === reqNlPham; }) || allNl.find(function (x) { return Number(x.pham_cap || 1) >= reqNlPham; }) || allNl[0] || null;
    var phuId = Object.keys(bag).find(function (id) { var it = (bag[id] || 0) > 0 && mp && mp.get(id); return it && it.loai === 'phu_luc'; }) || '';
    var ltCost = nxt <= 3 ? 300 * nxt : (nxt <= 6 ? 800 * nxt : (nxt <= 8 ? 2000 * nxt : 5000 * nxt));
    return {
      pham: pham, nxt: nxt, maxP: maxPlusOf(pham), needLoai: needLoai, phois: phois,
      nlId: pickNl ? pickNl.id : '', nlTen: pickNl ? pickNl.ten : ('Nguyên liệu P' + reqNlPham),
      nlHave: pickNl ? (bag[pickNl.id] || 0) : 0, nlNeed: needNlQty,
      phuId: phuId, phuTen: (phuId && mp && mp.get(phuId).ten) || 'Phù Lục Hộ Thân', phuHave: phuId ? (bag[phuId] || 0) : 0,
      ltCost: ltCost, baseRate: PLUS_RATE[nxt] || 15
    };
  }
    var GH_BASE = ['https://raw.githubusercontent', '.com/nguyenjumin00-dev/Van-kiep-tu-tien-mod/main/doc-hanh/'].join('');
  var LS_KEY = 'mod:' + MOD_ID + ':cfg';
            var CFG = Object.assign({
    mainTab: 'ban_nguyen', bnSub: 'kv', ttSub: 'danh_hieu', cnSub: 'dao_lo', equipTitle: '', fabPos: null, kvBySeed: {}
  }, (function () {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}'); } catch (_) { return {}; }
  })());
  function saveCfg() { try { localStorage.setItem(LS_KEY, JSON.stringify(CFG)); } catch (_) {} }
  function safe(fn, fb) { try { return fn(); } catch (_) { return fb; } }
  function num(n) { return Math.floor(Number(n) || 0).toLocaleString('vi-VN'); }
  function el(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  window.__TD_DH_TAP = 0;
  function btn(text, onClick, primary, disabled) {
    var b = el('button', 'padding:6px 8px;border:1px solid #0f766e;border-radius:5px;cursor:pointer;font-size:11.5px;font-weight:700;white-space:nowrap;touch-action:manipulation;-webkit-tap-highlight-color:transparent;' +
      (primary ? 'background:#0f766e;color:#f0fdfa;' : 'background:#f0fdfa;color:#115e59;') +
      (disabled ? 'opacity:0.45;cursor:not-allowed;' : ''), text);
    b.type = 'button'; b.disabled = Boolean(disabled);
    if (!disabled) b.onclick = function (e) {
      e.preventDefault(); e.stopPropagation();
      var now = Date.now(); if (now - window.__TD_DH_TAP < 360) return; window.__TD_DH_TAP = now;
      safe(onClick);
    };
    return b;
  }
  function tipBox(txt) { return el('div', 'padding:6px 8px;background:#f0fdfa;border:1px dashed #0f766e;border-left:3.5px solid #0f766e;border-radius:5px;font-size:10.5px;line-height:1.4;color:#134e4a;', '💡 ' + txt); }
  // --- [KHỐI 1/11] ---
  function toast(msg) {
    safe(function () {
      var s = String(msg || '');
      if (!document.body) { TT && TT.ui && TT.ui.toast(s); return; }
      var box = document.getElementById('td-dh-toast');
            if (!box) {
        box = el('div', 'position:fixed;top:max(58px,calc(env(safe-area-inset-top) + 46px));left:50%;transform:translateX(-50%);z-index:2147483647;display:grid;gap:6px;width:min(88vw,400px);pointer-events:none;');
        box.id = 'td-dh-toast'; document.body.appendChild(box);
      }
      var it = el('div', 'padding:7px 12px;border-radius:6px;background:rgba(15,41,46,0.96);color:#ccfbf1;border:1px solid #2dd4bf;font-family:"Noto Serif",Georgia,serif;font-size:12.5px;font-weight:600;text-align:center;transition:opacity .25s;', '❖ ' + s);
      box.appendChild(it);
      while (box.children.length > 2) box.removeChild(box.firstChild);
      setTimeout(function () { it.style.opacity = '0'; setTimeout(function () { it.remove(); }, 260); }, 2800);
    });
  }
  function moNgocGian(tieuDe, noiDung, coReload) {
    if (!document.body || document.getElementById('td-dh-ngoc-gian')) return;
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483646;background:rgba(10,20,24,.7);display:flex;align-items:center;justify-content:center;padding:14px;'); ov.id = 'td-dh-ngoc-gian';
    var box = el('div', 'width:min(92vw,410px);background:linear-gradient(180deg,#f0fdfa,#ccfbf1);border:2px solid #0f766e;border-radius:10px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.55);color:#134e4a;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;');
    box.append(el('div', 'text-align:center;font-weight:700;font-size:14px;color:#0f766e;border-bottom:1px solid #99f6e4;padding-bottom:6px;', '📜 NGỌC GIẢN TRUYỀN ÂM · ' + tieuDe));
    noiDung.forEach(function (d) { box.append(el('div', 'font-size:12px;line-height:1.45;', d)); });
    var rBtn = el('div', 'display:grid;grid-template-columns:' + (coReload ? '1fr 1fr' : '1fr') + ';gap:6px;');
    if (coReload) rBtn.append(btn('🔄 Tải Lại Nhận Bản Mới', function () { location.reload(); }, true));
    rBtn.append(btn('✦ Đã Lĩnh Hội', function () { ov.remove(); }, !coReload));
    box.append(rBtn); ov.append(box); document.body.appendChild(ov);
  }
  function checkUpdate(manual) {
    fetch(GH_BASE + 'ky.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (ky) {
           var note = (ky && ky.note) || 'BIG UPDATE 2.0.0: Khai mở Động Phủ Tụ Linh Trận, Tế Luyện Chân Hỏa, Thú Hồn Phụ Thể, Khiêu Chiến Bảng Phong Thần, Cẩm Nang 6 Mục & 9 Thiên Địa Dị Tượng Flat Art động kèm âm thanh!';
        if (ky && ky.ver && ky.ver !== MOD_VER) moNgocGian('TÂN PHIÊN BẢN v' + ky.ver, ['• Bản mới v' + ky.ver + ': ' + note], true);
        else if (CFG.seenVer !== MOD_VER) { CFG.seenVer = MOD_VER; saveCfg(); moNgocGian('KHAI MỞ v' + MOD_VER, ['⚔ Chào mừng đạo hữu đến với Thiên Đạo : Độc Hành Tu Tiên!', '• ' + note], false); }
        else if (manual) toast('✔ Đang dùng bản mới nhất v' + MOD_VER);
      }).catch(function () { if (manual) toast('Lỗi kết nối GitHub.'); });
  }
          function taoLogoNhiCanSvg(sz) {
    var s = sz || 24, uid = 'td-dh-nc-grad';
    return '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" style="display:block;flex-shrink:0;">' +
      '<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#f43f5e"/></linearGradient></defs>' +
      '<circle cx="32" cy="32" r="28" fill="none" stroke="url(#' + uid + ')" stroke-width="1.8" stroke-dasharray="14 4 3 4"/>' +
      '<polygon points="32,4 35.5,41 32,47 28.5,41" fill="#f8fafc" stroke="#0f766e" stroke-width="1.1"/>' +
      '<polygon points="32,4 32,47 35.5,41" fill="#99f6e4"/>' +
      '<path d="M21 41 L32 38 L43 41 L39 44 L32 42.5 L25 44 Z" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>' +
      '<rect x="30.3" y="43.5" width="3.4" height="10" rx="1" fill="#b91c1c" stroke="#fef08a" stroke-width=".9"/>' +
      '<circle cx="32" cy="56" r="2.6" fill="#fef08a" stroke="#b45309" stroke-width="1"/>' +
      '<circle cx="15" cy="18" r="1.4" fill="#fef08a"/><circle cx="50" cy="46" r="1.5" fill="#fda4af"/></svg>';
  }
  function ensureKvFxCss() {
    if (!document.head || document.getElementById('td-dh-kv-fx')) return;
    var st = document.createElement('style'); st.id = 'td-dh-kv-fx';
    st.textContent = '@keyframes tdDhSweep{0%{transform:translateX(-140%) skewX(-24deg)}45%,100%{transform:translateX(260%) skewX(-24deg)}}' +
         '@keyframes tdDhTienGlow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.18)}}' +
      '.td-dh-plaque{position:relative;overflow:hidden;outline:1px solid rgba(0,0,0,.45);outline-offset:-3px}' +
      '.td-dh-tier-tien{will-change:box-shadow;animation:tdDhTienGlow 2.8s ease-in-out infinite!important}' +
      '.td-dh-tier-tien::after{content:"";position:absolute;top:0;left:0;width:42%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,251,235,.48),transparent);pointer-events:none;will-change:transform;animation:tdDhSweep 3.4s ease-in-out infinite}' +
      '.td-dh-tier-than{box-shadow:0 2px 6px rgba(0,0,0,.52),0 0 9px rgba(168,85,247,.52),inset 0 0 0 1.5px rgba(243,232,255,.35)!important}' +
      '.td-dh-tier-thanh{box-shadow:0 2px 5px rgba(0,0,0,.48),0 0 7px rgba(56,189,248,.45),inset 0 0 0 1.5px rgba(224,242,254,.32)!important}' +
      '.td-dh-tier-dia{box-shadow:0 2px 5px rgba(0,0,0,.45),0 0 6px rgba(52,211,153,.38),inset 0 0 0 1.5px rgba(220,252,231,.28)!important}' +
      '.td-dh-txt-tien{color:#fef08a!important;text-shadow:0 1px 0 #78350f,0 2px 3px rgba(0,0,0,.98),0 0 8px rgba(250,204,21,.85)!important;letter-spacing:.35px}' +
      '.td-dh-txt-than{color:#f3e8ff!important;text-shadow:0 1px 0 #3b0764,0 2px 3px rgba(0,0,0,.95),0 0 7px rgba(192,132,252,.7)!important;letter-spacing:.3px}' +
      '.td-dh-txt-thanh{color:#e0f2fe!important;text-shadow:0 1px 0 #1e3a8a,0 2px 2px rgba(0,0,0,.92),0 0 5px rgba(56,189,248,.6)!important;letter-spacing:.25px}' +
           '.td-dh-txt-dia{color:#dcfce7!important;text-shadow:0 1px 0 #14532d,0 2px 2px rgba(0,0,0,.9)!important;letter-spacing:.25px}' +
           '.td-dh-seal{padding:1px 4px;border-radius:3px;font-size:8.5px;font-weight:700;background:rgba(0,0,0,.42);border:1px solid currentColor;letter-spacing:.4px;flex-shrink:0}' +
      '@keyframes tdDhShake{0%,100%{transform:translate3d(0,0,0)}18%{transform:translate3d(-6px,3px,0)}36%{transform:translate3d(6px,-3px,0)}54%{transform:translate3d(-5px,-2px,0)}72%{transform:translate3d(5px,2px,0)}}' +
      '@keyframes tdDhBoltFlash{0%{opacity:0}15%{opacity:.95}40%{opacity:.25}65%{opacity:.85}100%{opacity:0}}' +
      '@keyframes tdDhCloudPulse{0%,100%{box-shadow:0 0 14px rgba(168,85,247,.55),inset 0 0 18px rgba(220,38,38,.45)}50%{box-shadow:0 0 24px rgba(250,204,21,.85),inset 0 0 28px rgba(147,51,234,.75)}}' +
      '.td-dh-trib-arena{background:radial-gradient(circle at 50% 0%,#4c1d95 0%,#1e1b4b 45%,#090d16 100%);border:2px solid #f59e0b;border-radius:10px;padding:10px;color:#f8fafc;animation:tdDhCloudPulse 2.6s ease-in-out infinite}' +
            '.td-dh-shake{animation:tdDhShake .42s cubic-bezier(.36,.07,.19,.97) both}' +
      '@keyframes tdDhSupremeGlow{0%,100%{box-shadow:0 3px 10px rgba(0,0,0,.7),0 0 14px rgba(250,204,21,.9),inset 0 0 0 1.5px #fef08a}50%{box-shadow:0 4px 16px rgba(0,0,0,.8),0 0 24px #fde047,0 0 34px rgba(244,63,94,.7),inset 0 0 0 1.5px #fff}}' +
      '.td-dh-supreme{position:relative;overflow:hidden;border:2px double #fde047!important;background:repeating-linear-gradient(45deg,rgba(254,240,138,.1) 0 4px,transparent 4px 10px),linear-gradient(135deg,#090d16 0%,#581c87 36%,#991b1b 72%,#d97706 100%)!important;animation:tdDhSupremeGlow 2.4s ease-in-out infinite!important}' +
           '.td-dh-supreme::after{content:"";position:absolute;top:0;left:0;width:45%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,251,235,.65),transparent);pointer-events:none;animation:tdDhSweep 2.8s ease-in-out infinite}' +
            '.td-dh-nc-bg{background-color:#eaf2f0!important;background-image:radial-gradient(circle at 50% 42%,rgba(20,184,166,.12),transparent 62%),linear-gradient(180deg,rgba(15,41,46,.06),rgba(9,30,34,.11)),url("data:image/svg+xml,%3Csvg xmlns=\'http://' + 'www.' + 'w3.org' + '/2000/svg\' viewBox=\'0 0 240 240\'%3E%3Cg fill=\'none\' stroke=\'%230f766e\' stroke-opacity=\'.085\'%3E%3Ccircle cx=\'120\' cy=\'120\' r=\'98\' stroke-width=\'1.5\' stroke-dasharray=\'18 6 4 6\'/%3E%3Ccircle cx=\'120\' cy=\'120\' r=\'74\' stroke-width=\'1\'/%3E%3Cpolygon points=\'120,26 196,158 44,158\' stroke-width=\'1\'/%3E%3Cpolygon points=\'120,214 196,82 44,82\' stroke-width=\'1\'/%3E%3Cpolygon points=\'120,14 127,168 120,186 113,168\' fill=\'%230f766e\' fill-opacity=\'.06\'/%3E%3Cpath d=\'M92 166 L120 158 L148 166\' stroke-width=\'2.5\'/%3E%3C/g%3E%3C/svg%3E")!important;background-size:auto,auto,250px 250px!important;background-position:center,center,center!important;background-repeat:no-repeat,no-repeat,no-repeat!important}' +
        '@keyframes tdDh3dSpin{0%{transform:rotateX(66deg) rotateZ(0deg) scale(.6)}50%{transform:rotateX(66deg) rotateZ(180deg) scale(1.15)}100%{transform:rotateX(66deg) rotateZ(360deg) scale(.85)}}' +
      '@keyframes tdDh3dBolt{0%{opacity:0;transform:translate3d(-50%,-18%,140px) scaleY(.2)}22%{opacity:1;transform:translate3d(-50%,0,60px) scaleY(1.05)}65%{opacity:.9;transform:translate3d(-50%,0,30px) scaleY(1)}100%{opacity:0;transform:translate3d(-50%,6%,0) scaleY(.95)}}' +
      '@keyframes tdDh3dShock{0%{opacity:.95;transform:translate(-50%,-50%) rotateX(70deg) scale(.15)}100%{opacity:0;transform:translate(-50%,-50%) rotateX(70deg) scale(2.2)}}' +
      '@keyframes tdKvCloudRoll{0%{transform:translate3d(-50%,-15%,0) scale(.85);opacity:0}25%{opacity:1}50%{transform:translate3d(-50%,0,30px) scale(1.04)}100%{transform:translate3d(-50%,0,0) scale(1);opacity:0}}' +
      '@keyframes tdKvFlashIn{0%,100%{filter:brightness(1)}20%{filter:brightness(1.85)}35%{filter:brightness(.9)}55%{filter:brightness(2.1)}75%{filter:brightness(1.1)}}' +
      '@keyframes tdKvVortexCw{0%{transform:translateX(-50%) rotateX(68deg) rotateZ(0deg) scale(.5)}40%{transform:translateX(-50%) rotateX(68deg) rotateZ(160deg) scale(1.08)}100%{transform:translateX(-50%) rotateX(68deg) rotateZ(360deg) scale(.9)}}' +
      '@keyframes tdKvVortexCcw{0%{transform:translateX(-50%) rotateX(68deg) rotateZ(360deg) scale(.6)}100%{transform:translateX(-50%) rotateX(68deg) rotateZ(0deg) scale(1.15)}}' +
      '@keyframes tdKvBoltDrop{0%,18%{opacity:0;transform:translate3d(-50%,-10%,120px) scaleY(.1)}32%{opacity:1;transform:translate3d(-50%,0,50px) scaleY(1.04)}75%{opacity:.95}100%{opacity:0;transform:translate3d(-50%,4%,0) scaleY(.96)}}' +
            '@keyframes tdKvGround{0%,28%{opacity:0;transform:translate(-50%,-50%) rotateX(72deg) scale(.1)}45%{opacity:.95}100%{opacity:0;transform:translate(-50%,-50%) rotateX(72deg) scale(2.5)}}' +
        '@keyframes tdKvFlash{0%,100%{opacity:0}15%,40%{opacity:.78}25%{opacity:.1}}@keyframes tdKvHit{0%,8%{opacity:0;transform:translateX(-50%) scaleY(.1)}18%,78%{opacity:1;transform:translateX(-50%) scaleY(1)}100%{opacity:0}}' +
         '@keyframes tdShP1{0%,18%{transform:translate(0,0) rotate(0) scale(1);opacity:1}100%{transform:translate(-65px,-70px) rotate(-28deg) scale(.7);opacity:0}}@keyframes tdShP2{0%,18%{transform:translate(0,0) rotate(0) scale(1);opacity:1}100%{transform:translate(70px,-65px) rotate(30deg) scale(.7);opacity:0}}' +
      '@keyframes tdShP3{0%,18%{transform:translate(0,0) rotate(0) scale(1);opacity:1}100%{transform:translate(-70px,65px) rotate(-25deg) scale(.7);opacity:0}}@keyframes tdShP4{0%,18%{transform:translate(0,0) rotate(0) scale(1);opacity:1}100%{transform:translate(65px,70px) rotate(26deg) scale(.7);opacity:0}}' +
      '@keyframes tdFlCw{to{transform:rotate(360deg)}}@keyframes tdFlCcw{to{transform:rotate(-360deg)}}@keyframes tdFlWave{0%{transform:scale(.15);opacity:1}100%{transform:scale(2.6);opacity:0}}' +
            '@keyframes tdFlBeam{0%{transform:scaleX(.1);opacity:0}30%{transform:scaleX(1.15);opacity:.9}100%{transform:scaleX(.85);opacity:0}}@keyframes tdFlStamp{0%{transform:scale(2.5) rotate(-15deg);opacity:0}65%{transform:scale(.9) rotate(3deg);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}' +
            '@keyframes tdDtPulse{0%{transform:scale(.65);opacity:0}45%{transform:scale(1.04);opacity:1}100%{transform:scale(1);opacity:.95}}' +
      '@keyframes tdPtRise{0%{transform:translateY(55px) scale(.75);opacity:0}22%{transform:translateY(-6px) scale(1.03);opacity:1}78%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-24px) scale(1.08);opacity:0}}' +
      '@keyframes tdPtFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}' +
      '@keyframes tdPtStrike{0%,28%{transform:scale(.15) rotate(-25deg);opacity:0}42%{transform:scale(1.18) rotate(4deg);opacity:1}65%{transform:scale(1) rotate(0deg);opacity:1}100%{transform:scale(1.45);opacity:0}}' +
      '@keyframes tdPtRay{0%,25%{opacity:0;transform:scaleY(.2)}45%{opacity:.85;transform:scaleY(1.1)}100%{opacity:0;transform:scaleY(1.2)}}' +
       '@keyframes tdShEye3d{0%{opacity:0;transform:perspective(680px) rotateX(55deg) rotateY(-25deg) scale(.25)}25%{opacity:1;transform:perspective(680px) rotateX(0deg) rotateY(0deg) scale(1.12)}65%{opacity:1;transform:perspective(680px) rotateY(16deg) scale(1.02)}100%{opacity:0;transform:perspective(680px) rotateX(-30deg) rotateY(-12deg) scale(.85)}}' +
      '@keyframes tdShTomoeSpin{0%{transform:rotate(0deg) scale(.65)}45%{transform:rotate(540deg) scale(1.08)}100%{transform:rotate(1080deg) scale(1)}}' +
      '@keyframes tdShMangekyou{0%,38%{opacity:0;transform:rotate(0deg) scale(.3)}52%{opacity:1;transform:rotate(180deg) scale(1.12)}100%{opacity:.95;transform:rotate(360deg) scale(1)}}' +
      '@keyframes tdShPulse{0%,100%{box-shadow:0 0 28px rgba(220,38,38,.85),inset 0 0 22px rgba(248,113,113,.6)}50%{box-shadow:0 0 52px rgba(239,68,68,1),0 0 80px rgba(153,27,27,.9),inset 0 0 32px #fef08a}}' +
      '.td-dh-3d-stage{position:fixed;inset:0;z-index:2147483647;pointer-events:none;perspective:720px;transform-style:preserve-3d;overflow:hidden}' +
      '#td-dh-win-body>div{flex-shrink:0}';
    document.head.appendChild(st);
  }
          function sfxLoiKiep(dao) {
    safe(function () {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ctx = new AC(), dur = 0.75 + (dao || 1) * 0.15, buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * (0.18 + (dao || 1) * 0.06)));
      var src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = buf; flt.type = 'lowpass'; flt.frequency.setValueAtTime(950 - (dao || 1) * 180, ctx.currentTime);
      flt.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + dur);
      g.gain.setValueAtTime(0.85, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + dur);
      src.connect(flt); flt.connect(g); g.connect(ctx.destination); src.start();
    });
  }
    function taoBatQuaiFlatSvg(c1, c2) {
    return '<svg viewBox="0 0 200 200" style="position:absolute;inset:0;width:100%;height:100%;animation:tdFlCw 6s linear infinite;"><circle cx="100" cy="100" r="94" fill="none" stroke="' + c1 + '" stroke-width="2.5" stroke-dasharray="14 6"/><circle cx="100" cy="100" r="76" fill="none" stroke="' + c2 + '" stroke-width="1.5"/><text x="100" y="18" fill="' + c1 + '" font-size="13" text-anchor="middle">☰</text><text x="100" y="192" fill="' + c1 + '" font-size="13" text-anchor="middle">☷</text><text x="14" y="105" fill="' + c1 + '" font-size="13" text-anchor="middle">☲</text><text x="186" y="105" fill="' + c1 + '" font-size="13" text-anchor="middle">☵</text></svg>' +
      '<svg viewBox="0 0 200 200" style="position:absolute;inset:22px;width:calc(100% - 44px);height:calc(100% - 44px);animation:tdFlCcw 4.5s linear infinite;"><polygon points="100,8 180,146 20,146" fill="none" stroke="' + c2 + '" stroke-width="2"/><polygon points="100,192 180,54 20,54" fill="none" stroke="' + c1 + '" stroke-width="2"/></svg>';
  }
  function fxLoiKiepGiang(dao, cb) {
    ensureKvFxCss(); sfxLoiKiep(dao);
    if (!document.body) { safe(cb); return; }
    var old = document.getElementById('td-dh-3d-fx'); if (old) old.remove();
    var c1 = dao >= 3 ? '#fef08a' : (dao === 2 ? '#e879f9' : '#38bdf8');
    var c2 = dao >= 3 ? '#ef4444' : (dao === 2 ? '#9333ea' : '#2dd4bf');
    var daoTen = dao >= 3 ? 'ĐẠO III · HỖN ĐỘN DIỆT THẾ LÔI' : (dao === 2 ? 'ĐẠO II · TỬ TIÊU THẦN LÔI' : 'ĐẠO I · THANH TIÊU LÔI KIẾP');
    var stg = el('div', 'position:fixed;inset:0;z-index:2147483647;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(7,12,20,.92);font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
    stg.id = 'td-dh-3d-fx';
    var fl = el('div', 'position:absolute;inset:0;background:' + c1 + ';animation:tdKvFlash .42s ease-out 2;');
    var ex2 = dao >= 2 ? '<polyline points="48,18 16,105 36,110 12,195" fill="none" stroke="' + c2 + '" stroke-width="3.5"/><polyline points="92,18 124,105 104,110 128,195" fill="none" stroke="' + c1 + '" stroke-width="3.5"/>' : '';
    var ex3 = dao >= 3 ? '<polyline points="62,6 30,96 46,102 26,210" fill="none" stroke="#fff" stroke-width="2.5"/><polyline points="78,6 110,96 94,102 114,210" fill="none" stroke="#fde047" stroke-width="2.5"/>' : '';
    var arena = el('div', 'position:relative;width:250px;height:250px;display:grid;place-items:center;');
    arena.innerHTML = taoBatQuaiFlatSvg(c1, c2) + '<svg viewBox="0 0 140 220" style="width:130px;height:200px;z-index:3;"><polygon points="74,0 42,92 68,92 38,220 102,104 74,104 94,0" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="2.5"/>' + ex2 + ex3 + '</svg><div style="position:absolute;inset:18px;border-radius:50%;border:3px solid ' + c1 + ';animation:tdFlWave 1s ease-out forwards;"></div><div style="position:absolute;inset:18px;border-radius:50%;border:2px dashed ' + c2 + ';animation:tdFlWave 1s ease-out .25s forwards;"></div>';
    var lbl = el('div', 'z-index:4;padding:7px 16px;background:#090d16;border:2px solid ' + c1 + ';color:' + c1 + ';font-weight:700;font-size:12px;letter-spacing:.8px;', '⚡ ' + daoTen);
    stg.append(fl, arena, lbl); document.body.appendChild(stg);
    var ar = document.getElementById('td-dh-trib-arena');
    if (ar) { ar.classList.remove('td-dh-shake'); void ar.offsetWidth; ar.classList.add('td-dh-shake'); }
    setTimeout(function () { stg.remove(); safe(cb); }, 1080);
  }
  var KV_TIER = {
    tien: { ten: 'Tiên Phẩm', trien: 'TIÊN', mau: '#fef08a', sub: '#fde68a', txtCls: 'td-dh-txt-tien', cls: 'td-dh-plaque td-dh-tier-tien', nen: 'repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0 4px,transparent 4px 10px),linear-gradient(135deg,#6b1414 0%,#b91c1c 45%,#d97706 100%)', vien: '#fbbf24', bong: '0 3px 8px rgba(0,0,0,.6),0 0 12px rgba(245,158,11,.75)' },
    than: { ten: 'Thần Phẩm', trien: 'THẦN', mau: '#f3e8ff', sub: '#e9d5ff', txtCls: 'td-dh-txt-than', cls: 'td-dh-plaque td-dh-tier-than', nen: 'repeating-linear-gradient(45deg,rgba(255,255,255,.04) 0 4px,transparent 4px 10px),linear-gradient(135deg,#2e0652 0%,#6b21a8 52%,#7e22ce 100%)', vien: '#c084fc', bong: '0 2px 6px rgba(0,0,0,.52),0 0 9px rgba(168,85,247,.52)' },
    thanh: { ten: 'Thánh Phẩm', trien: 'THÁNH', mau: '#e0f2fe', sub: '#bae6fd', txtCls: 'td-dh-txt-thanh', cls: 'td-dh-plaque td-dh-tier-thanh', nen: 'repeating-linear-gradient(45deg,rgba(255,255,255,.04) 0 4px,transparent 4px 10px),linear-gradient(135deg,#172e6e 0%,#1d4ed8 55%,#0284c7 100%)', vien: '#38bdf8', bong: '0 2px 5px rgba(0,0,0,.48),0 0 7px rgba(56,189,248,.45)' },
    dia: { ten: 'Địa Phẩm', trien: 'ĐỊA', mau: '#dcfce7', sub: '#bbf7d0', txtCls: 'td-dh-txt-dia', cls: 'td-dh-plaque td-dh-tier-dia', nen: 'repeating-linear-gradient(45deg,rgba(255,255,255,.04) 0 4px,transparent 4px 10px),linear-gradient(135deg,#0f3f22 0%,#15803d 55%,#0d9488 100%)', vien: '#34d399', bong: '0 2px 5px rgba(0,0,0,.45),0 0 6px rgba(52,211,153,.38)' }
  };
  // --- [KHỐI 2/11] ---
            var KHI_VAN = [
    { id: 'thien_menh', tier: 'tien', ten: 'Thiên Mệnh Chi Tử', stats: { khi_van: 5 }, dp: 0.15, thienUy: true, kyNgo: true, theMenh: true, moTa: 'Khí vận +5, đột phá +15%, Thiên Uy đầu trận bào mòn 15% HP & -1 linh lực địch, đi đường nhặt bảo vật chuẩn cảnh giới; Thiên Đạo hộ mệnh chặn đòn chí tử trong trận (giữ lại tối thiểu 1 HP) & mở tuyệt kỹ Thiên Uy chấn nhiếp kẻ địch tự lui (100%).' },
    { id: 'hon_nguyen', tier: 'tien', ten: 'Hỗn Nguyên Đạo Thai', extraSlot: 2, linhLucMul: 1.25, dp: 0.10, moTa: 'Khai thông +2 ô kinh mạch, linh lực kinh mạch +25%, tỷ lệ đột phá +10%.' },
    { id: 'dao_tu_nhien', tier: 'tien', ten: 'Đạo Pháp Tự Nhiên', noBottleneck: true, noObstacle: true, dp: 0.15, stats: { dao_tam: 5, ngo_tinh: 4 }, moTa: 'Nước chảy thành sông, đạo pháp tự nhiên: tu luyện không gặp bình cảnh tiểu cảnh giới, đột phá không vướng đạo chướng, tỷ lệ đột phá +15%, đạo tâm +5, ngộ tính +4.' },
    { id: 'dan_thanh', tier: 'than', ten: 'Đan Đạo Chí Tôn', danCucMul: 1.25, moTa: 'Luyện đan +25% (tăng tỷ lệ thành đan Thượng & Cực hạng), luyện đan có cơ duyên cảm ngộ tăng chỉ số bản nguyên.' },
    { id: 'ngo_tinh', tier: 'than', ten: 'Ngộ Tính Nghịch Thiên', stats: { ngo_tinh: 6 }, dp: 0.10, linhLucMul: 1.15, moTa: 'Ngộ tính +6, đột phá +10%, linh lực kinh mạch +15%, giảm 12% thời gian lĩnh ngộ công pháp.' },
    { id: 'thien_luan', tier: 'than', ten: 'Thiên Luân Chi Nhãn', stats: { than_thuc: 5, ngo_tinh: 2 }, dp: 0.05, dmgMul: 1.15, copySkill: true, moTa: 'Thần thức +5, ngộ tính +2, sát thương +15%, nhìn thấu ý định & sao chép chiêu/bảo vật địch trong trận.' },
    { id: 'kiem_dao', tier: 'thanh', ten: 'Kiếm Tâm Thông Minh', kiemMul: 1.30, linhLucMul: 1.15, extraSlot: 1, moTa: 'Sát thương kiếm tu (tag Kiếm) +30%, linh lực kinh mạch +15%, khai thông +1 ô.' },
    { id: 'luyen_khi', tier: 'thanh', ten: 'Thiên Công Thần Tượng', craftMul: 1.25, dmgMul: 1.12, hpMul: 1.15, moTa: 'Luyện bảo & chế phù +25%, sát thương toàn hệ +12%, khí huyết tối đa +15%.' },
    { id: 'van_phap', tier: 'thanh', ten: 'Vạn Pháp Bất Xâm', stats: { dao_tam: 5 }, hpMul: 1.25, defMul: 0.85, moTa: 'Đạo tâm +5, khí huyết tối đa +25%, giảm 15% sát thương phải chịu trong trận.' },
     { id: 'truong_sinh', tier: 'dia', ten: 'Trường Sinh Bất Lão', stats: { can_cot: 5 }, hpMul: 1.30, thoAdd: 100, moTa: 'Căn cốt +5, khí huyết tối đa +30%, thọ nguyên +100 năm.' },
     { id: 'tai_than', tier: 'dia', ten: 'Tài Thần Giáng Thế', stats: { khi_van: 6 }, sellMul: 1.30, ltAdd: 5000, moTa: 'Khí vận +6, giá bán +30%, nhận ngay +5.000 LT & tự thu 300–15k LT/năm theo cảnh giới.' },
    { id: 'ma_than', tier: 'tien', ten: 'Ma Thần Giáng Thế', dmgMul: 1.25, maScale: true, dp: 0.15, postHeal: 0.20, stats: { than_thuc: 6, can_cot: 4, dao_tam: -5 }, tamMaAdd: 25, moTa: 'Khai kiếp nhận trọn bộ Tam Ma Bảo Độc Lập (Kiếm, Giáp, Ma Điển); tâm ma +25, thần thức +6, căn cốt +4, đột phá +15%, sát thương +25% (+5% mỗi 10 Tâm ma, tối đa +35%), thắng trận hồi 20% HP & hấp thụ +2 Tâm ma; đạo tâm -5.' },
    { id: 'dao_tam_ban_thach', tier: 'than', ten: 'Đạo Tâm Như Bàn Thạch', stats: { dao_tam: 8 }, dp: 0.12, antiTamMa: 0.35, moTa: 'Đạo tâm +8, tỷ lệ đột phá +12%, giảm 35% tâm ma nhận vào từ sự kiện & chiến đấu.' },
    { id: 'van_phap_quy_nguyen', tier: 'than', ten: 'Vạn Pháp Quy Nguyên', stats: { than_thuc: 2, ngo_tinh: 2, khi_van: 2, than_phap: 2, can_cot: 2, dao_tam: 2 }, moTa: 'Toàn bộ 6 chỉ số bản nguyên +2.' },
    { id: 'cuu_chuyen_linh_thai', tier: 'thanh', ten: 'Cửu Chuyển Linh Thai', hpMul: 1.20, linhLucMul: 1.20, postHeal: 0.15, moTa: 'Khí huyết tối đa +20%, linh lực kinh mạch +20%, hồi 15% HP sau trận.' },
    { id: 'tao_hoa_bat_diet', tier: 'thanh', ten: 'Tạo Hóa Bất Diệt', thoAdd: 80, stats: { can_cot: 5 }, defMul: 0.90, moTa: 'Thọ nguyên +80 năm, căn cốt +5, giảm 10% sát thương gánh chịu.' },
    { id: 'thien_co_nhat_tuyen', tier: 'thanh', ten: 'Thiên Cơ Nhất Tuyến', stats: { khi_van: 6, ngo_tinh: 4 }, kyNgoRate: 0.65, moTa: 'Khí vận +6, ngộ tính +4, tăng mạnh cơ hội gặp kỳ ngộ du phương.' },
    { id: 'linh_khi_ho_the', tier: 'dia', ten: 'Linh Khí Hộ Thể', defMul: 0.90, hpMul: 1.10, moTa: 'Giảm 10% sát thương nhận vào, khí huyết tối đa +10%.' },
    { id: 'tue_can_khai_minh', tier: 'dia', ten: 'Tuệ Căn Khai Minh', stats: { ngo_tinh: 5 }, expMul: 1.15, moTa: 'Ngộ tính +5, tăng 15% linh tính bảo vật & giảm 10% thời gian lĩnh ngộ.' },
     { id: 'than_phap_ngu_phong', tier: 'dia', ten: 'Thân Pháp Ngự Phong', stats: { than_phap: 6 }, moTa: 'Thân pháp +6, ưu tiên ra tay trước trong trận & tăng tốc độ đi đường.' },
    { id: 'tu_bao_tich_linh', tier: 'dia', ten: 'Tụ Bảo Tích Linh', stats: { khi_van: 4 }, ltAdd: 2000, ltMul: 1.15, moTa: 'Khí vận +4, nhận ngay +2.000 LT và +15% linh thạch thu được.' },
    { id: 'pha_gioi_cuong_ma', tier: 'than', ten: 'Phá Giới Cuồng Ma', dmgMul: 1.40, defMul: 1.20, tamMaAdd: 10, moTa: 'Sát thương +40%, nhưng sát thương nhận vào +20% và tâm ma +10.' },
    { id: 'dot_dao_cau_thanh', tier: 'than', ten: 'Đốt Đạo Cầu Thành', dp: 0.25, stats: { ngo_tinh: 6, dao_tam: -4 }, thoAdd: -60, moTa: 'Đột phá +25%, ngộ tính +6, nhưng thọ nguyên -60 năm và đạo tâm -4.' },
    { id: 'huyet_te_tu_linh', tier: 'than', ten: 'Huyết Tế Tụ Linh', linhLucMul: 1.35, dmgMul: 1.20, bloodSacrifice: 0.15, moTa: 'Linh lực kinh mạch +35%, sát thương +20%, nhưng đầu trận mất 15% HP hiện tại.' },
    { id: 'nghich_thien_doat_menh', tier: 'thanh', ten: 'Nghịch Thiên Đoạt Mệnh', stats: { khi_van: 8, than_thuc: 5 }, hpMul: 0.85, moTa: 'Khí vận +8, thần thức +5, nhưng giảm 15% khí huyết tối đa.' },
    { id: 'tham_lam_vo_do', tier: 'thanh', ten: 'Tham Lam Vô Độ', sellMul: 1.35, ltMul: 1.35, stats: { can_cot: -4 }, tamMaAdd: 8, moTa: 'Giá bán & linh thạch thu được +35%, nhưng căn cốt -4 và tâm ma +8.' },
    { id: 'sat_phat_quyet_doan', tier: 'thanh', ten: 'Sát Phạt Quyết Đoạn', dmgMul: 1.25, defMul: 1.15, moTa: 'Sát thương gây ra +25%, nhưng sát thương nhận vào +15%.' },
    { id: 'co_doc_doc_hanh', tier: 'thanh', ten: 'Cô Độc Độc Hành', soloDmgMul: 1.20, stats: { dao_tam: -3 }, moTa: 'Sát thương +20% khi không mang linh thú ra trận & không gia nhập tông môn, nhưng đạo tâm -3.' },
    { id: 'kho_tu_tu_nguoc', tier: 'dia', ten: 'Khổ Tu Tự Ngược', stats: { can_cot: 6, dao_tam: 4 }, costMul: 1.10, moTa: 'Căn cốt +6, đạo tâm +4, nhưng tiêu hao thêm 10% linh thạch tính năng mod.' },
    { id: 'nhat_kich_tat_sat', tier: 'dia', ten: 'Nhất Kích Tất Sát', firstTurnMul: 1.25, stats: { than_phap: -4 }, moTa: 'Sát thương hiệp đầu tiên +25%, nhưng thân pháp -4.' },
    { id: 'vong_nga_nhap_dinh', tier: 'dia', ten: 'Vong Ngã Nhập Định', stats: { than_thuc: 6, can_cot: -3 }, moTa: 'Thần thức +6, nhưng căn cốt -3.' },
        { id: 'vo_thuong_kiem_y', tier: 'than', ten: 'Vô Thượng Kiếm Ý', kiemMul: 1.30, stats: { than_phap: 4 }, moTa: 'Sát thương chiêu/vũ khí tag Kiếm +30%, thân pháp +4.' },
    { id: 'bat_diet_kim_than', tier: 'than', ten: 'Bất Diệt Kim Thân', hpMul: 1.30, stats: { can_cot: 6 }, defMul: 0.85, moTa: 'Khí huyết tối đa +30%, căn cốt +6, giảm 15% sát thương nhận vào.' },
    { id: 'thai_at_luyen_dan', tier: 'than', ten: 'Thái Ất Luyện Đan Quyết', danCucMul: 1.30, stats: { ngo_tinh: 5, than_thuc: 3 }, moTa: 'Tỷ lệ luyện đan Thượng/Cực phẩm +30%, ngộ tính +5, thần thức +3.' },
    { id: 'phan_thien_hoa_pho', tier: 'thanh', ten: 'Phần Thiên Hỏa Phổ', heMul: { hoa: 1.25, kim: 1.25 }, stats: { than_thuc: 4 }, moTa: 'Sát thương hệ Hỏa và Kim +25%, thần thức +4.' },
    { id: 'dai_tu_dai_bi', tier: 'thanh', ten: 'Đại Từ Đại Bi Ấn', stats: { dao_tam: 6 }, antiTaDefMul: 0.80, moTa: 'Đạo tâm +6, giảm 20% sát thương từ kẻ địch hệ Ám/Ma/Quỷ/Thi.' },
      { id: 'thien_am_tran_hon', tier: 'thanh', ten: 'Thiên Âm Trấn Hồn Khúc', stats: { than_thuc: 6 }, enemyDmgMul: 0.85, dmgMul: 1.18, moTa: 'Thần thức +6, giảm 15% sát thương của địch và tăng 18% sát thương của ta.' },
    { id: 'hao_nhien_chinh_khi', tier: 'thanh', ten: 'Hạo Nhiên Chính Khí Quyết', stats: { dao_tam: 5, ngo_tinh: 4 }, taDaoMul: 1.22, moTa: 'Đạo tâm +5, ngộ tính +4, tăng 22% sát thương khắc chế tà đạo.' },
    { id: 'thien_cong_luyen_khi', tier: 'thanh', ten: 'Thiên Công Luyện Khí Thuật', dmgMul: 1.25, craftMul: 1.25, stats: { can_cot: 4 }, moTa: 'Sát thương & uy lực chế tạo pháp bảo +25%, căn cốt +4.' },
    { id: 'van_phu_quy_nhat', tier: 'thanh', ten: 'Vạn Phù Quy Nhất Kinh', linhLucMul: 1.15, dmgMul: 1.20, stats: { than_thuc: 4 }, moTa: 'Linh lực kinh mạch +15%, sát thương bùa chú/pháp thuật +20%, thần thức +4.' },
    { id: 'cuu_cung_bo_tran', tier: 'thanh', ten: 'Cửu Cung Bố Trận Đồ', defMul: 0.85, stats: { ngo_tinh: 4, dao_tam: 3 }, moTa: 'Giảm 15% sát thương nhận vào, ngộ tính +4, đạo tâm +3.' },
    { id: 'ngu_thu_thong_linh', tier: 'thanh', ten: 'Ngự Thú Thông Linh Quyết', petMul: 1.25, petBond: true, stats: { khi_van: 4 }, moTa: 'Hiệu quả linh thú +25%, khí vận +4; mỗi linh thú sở hữu cộng thêm +6% công & -5% sát thương nhận (tối đa +30%/-25%).' },
    { id: 'co_quan_khoi_loi', tier: 'thanh', ten: 'Cơ Quan Khôi Lỗi Tâm Pháp', dmgMul: 1.20, petBond: true, stats: { can_cot: 5 }, moTa: 'Sát thương +20%, căn cốt +5; mỗi linh thú/khôi lỗi sở hữu cộng thêm +6% công & -5% sát thương nhận.' },
    { id: 'canh_kim_liet_phong', tier: 'dia', ten: 'Canh Kim Liệt Phong Kiếm', heMul: { kim: 1.25, phong: 1.25 }, stats: { than_phap: 4 }, moTa: 'Sát thương hệ Kim và Phong +25%, thân pháp +4.' },
    { id: 'sinh_sinh_tao_moc', tier: 'dia', ten: 'Sinh Sinh Tạo Mộc Công', stats: { can_cot: 5 }, linhLucMul: 1.15, postHeal: 0.10, combatRegen: 0.04, moTa: 'Căn cốt +5, linh lực +15%, hồi 10% HP sau trận & hồi 4% HP/hiệp khi HP dưới 65%.' },
    { id: 'huyen_thuy_nhu_luu', tier: 'dia', ten: 'Huyền Thủy Nhu Lưu Quyết', stats: { than_thuc: 4 }, defMul: 0.85, linhLucMul: 1.15, iceThorns: 0.12, moTa: 'Thần thức +4, linh lực +15%, giảm 15% sát thương nhận & phản 12% sát thương + rút 1 linh lực địch.' },
    { id: 'hau_tho_tran_nhac', tier: 'dia', ten: 'Hậu Thổ Trấn Nhạc Công', stats: { can_cot: 6 }, hpMul: 1.18, combatRegen: 0.04, moTa: 'Căn cốt +6, khí huyết tối đa +18% & hồi 4% HP/hiệp khi HP dưới 65%.' },
    { id: 'cuu_thien_loi_phat', tier: 'than', ten: 'Cửu Thiên Lôi Phạt Lục', heMul: { loi: 1.28 }, stats: { than_phap: 5 }, moTa: 'Sát thương hệ Lôi +28%, thân pháp +5.' },
    { id: 'u_minh_phe_hon', tier: 'than', ten: 'U Minh Phệ Hồn Ma Công', dmgMul: 1.25, postHeal: 0.10, tamMaAdd: 8, stats: { dao_tam: -2 }, moTa: 'Sát thương +25%, hút máu hồi 10% HP sau trận, tâm ma +8, đạo tâm -2.' },
    { id: 'van_doc_cuu_thi', tier: 'thanh', ten: 'Vạn Độc Cửu Thi Kinh', heMul: { am: 1.28, moc: 1.28 }, tagMul: { doc: 1.28, thi: 1.28, quy: 1.28 }, poisonDot: 0.04, stats: { can_cot: 4 }, tamMaAdd: 5, moTa: 'Sát thương Ám/Mộc/Độc/Thi/Quỷ +28%, căn cốt +4, tâm ma +5; mỗi hiệp bào mòn 4% HP địch.' },
    { id: 'u_anh_doat_menh', tier: 'thanh', ten: 'U Ảnh Đoạt Mệnh Thuật', stats: { than_phap: 7 }, heMul: { phong: 1.32, am: 1.32 }, firstTurnMul: 1.32, speedCrit: 1.15, moTa: 'Thân pháp +7, sát thương Phong/Ám & hiệp đầu +32%, tăng thêm +15% sát thương khi Thân pháp cao hơn địch.' },
  ];

      var KIEM_ID = 'item.doc_hanh_kiem', GIAP_ID = 'item.doc_hanh_giap', CP_ID = 'item.doc_hanh_cong_phap';
    var CHAU_ID = 'item.doc_hanh_nghich_chau', KINH_ID = 'item.doc_hanh_son_hai_kinh', BUT_ID = 'item.doc_hanh_nhan_qua_but';
  var TC_VO_CAU = 'the_chat.doc_hanh_vo_cau', TC_HON_DON = 'the_chat.doc_hanh_hon_don';
    var MA_BAO_KEYS = new Array('kiem', 'giap', 'cp'), DAO_BAO_KEYS = new Array('chau', 'kinh', 'but');
    var NH_PAIR = {
    kim: new Array('nh_kim_cp', 'nh_kim_pk'), moc: new Array('nh_moc_cp', 'nh_moc_pk'),
    thuy: new Array('nh_thuy_cp', 'nh_thuy_pk'), hoa: new Array('nh_hoa_cp', 'nh_hoa_pk'), tho: new Array('nh_tho_cp', 'nh_tho_pk'),
    loi: new Array('bd_loi_cp', 'bd_loi_pk'), bang: new Array('bd_bang_cp', 'bd_bang_pk'),
    phong: new Array('bd_phong_cp', 'bd_phong_pk'), am: new Array('bd_am_cp', 'bd_am_pk')
  };
  var NH_BAO_KEYS = new Array(
    'nh_kim_cp', 'nh_kim_pk', 'nh_moc_cp', 'nh_moc_pk', 'nh_thuy_cp', 'nh_thuy_pk', 'nh_hoa_cp', 'nh_hoa_pk', 'nh_tho_cp', 'nh_tho_pk',
    'bd_loi_cp', 'bd_loi_pk', 'bd_bang_cp', 'bd_bang_pk', 'bd_phong_cp', 'bd_phong_pk', 'bd_am_cp', 'bd_am_pk'
  );
  var NH_BAO_IDS = NH_BAO_KEYS.map(function (k) { return 'item.doc_hanh_' + k; });
  var TB_IDS = new Array(KIEM_ID, GIAP_ID, CP_ID), DAO_BAO_IDS = new Array(CHAU_ID, KINH_ID, BUT_ID);
  var TB_SET = new Set(TB_IDS.concat(DAO_BAO_IDS, NH_BAO_IDS));
  var TB_ID_MAP = {
    kiem: KIEM_ID, giap: GIAP_ID, cp: CP_ID, chau: CHAU_ID, kinh: KINH_ID, but: BUT_ID,
    nh_kim_cp: 'item.doc_hanh_nh_kim_cp', nh_kim_pk: 'item.doc_hanh_nh_kim_pk', nh_moc_cp: 'item.doc_hanh_nh_moc_cp', nh_moc_pk: 'item.doc_hanh_nh_moc_pk',
    nh_thuy_cp: 'item.doc_hanh_nh_thuy_cp', nh_thuy_pk: 'item.doc_hanh_nh_thuy_pk', nh_hoa_cp: 'item.doc_hanh_nh_hoa_cp', nh_hoa_pk: 'item.doc_hanh_nh_hoa_pk',
    nh_tho_cp: 'item.doc_hanh_nh_tho_cp', nh_tho_pk: 'item.doc_hanh_nh_tho_pk', bd_loi_cp: 'item.doc_hanh_bd_loi_cp', bd_loi_pk: 'item.doc_hanh_bd_loi_pk',
    bd_bang_cp: 'item.doc_hanh_bd_bang_cp', bd_bang_pk: 'item.doc_hanh_bd_bang_pk', bd_phong_cp: 'item.doc_hanh_bd_phong_cp', bd_phong_pk: 'item.doc_hanh_bd_phong_pk',
    bd_am_cp: 'item.doc_hanh_bd_am_cp', bd_am_pk: 'item.doc_hanh_bd_am_pk'
  };
  var TB_TEN = {
    kiem: 'Huyết Ngục Ma Kiếm', giap: 'Huyền U Ma Long Giáp', cp: 'Tử Viêm Ma Điển', chau: 'Thiên Nghịch Châu', kinh: 'Sơn Hải Đồng Kính', but: 'Vô Tự Nhân Quả Bút',
    nh_kim_cp: 'Thái Bạch Canh Kim Lục', nh_kim_pk: 'Hỗn Nguyên Kim Đẩu Ấn', nh_moc_cp: 'Trường Xuân Bất Tử Kinh', nh_moc_pk: 'Tịnh Bình Ngọc Lộ',
    nh_thuy_cp: 'Thượng Thiện Chân Thủy Quyết', nh_thuy_pk: 'Sơn Hải Xã Tắc Đồ', nh_hoa_cp: 'Phần Viêm Bất Diệt Quyết', nh_hoa_pk: 'Cửu Long Hư Thiên Đỉnh',
    nh_tho_cp: 'Cửu U Hậu Thổ Kinh', nh_tho_pk: 'Bất Chu Phiên Thiên Ấn', bd_loi_cp: 'Thái Cổ Ngự Lôi Quyết', bd_loi_pk: 'Tử Tiêu Lôi Thần Kích',
    bd_bang_cp: 'Thái Huyền Băng Phách Kinh', bd_bang_pk: 'Huyền Minh Băng Phách Đao', bd_phong_cp: 'Côn Bằng Ngự Phong Quyết', bd_phong_pk: 'Vô Ảnh Cương Phong Phiến',
    bd_am_cp: 'Cửu U Minh Ảnh Chân Kinh', bd_am_pk: 'Đoạt Phách U Minh Liêm'
  };
    function reqTamMaTb(pham) { return 5 + Math.max(1, Number(pham) || 1) * 5; }
  function reqDaoTamTb(pham) { return 8 + Math.max(1, Number(pham) || 1) * 2; }
    function isDaoBaoKey(k) { return DAO_BAO_KEYS.indexOf(k) !== -1 || NH_BAO_KEYS.indexOf(k) !== -1; }
  var PHAM_NAMES = new Array('', 'Phàm phẩm', 'Hoàng phẩm', 'Huyền phẩm', 'Địa phẩm', 'Thiên phẩm', 'Tiên phẩm', 'Thần phẩm', 'Nghịch Thiên');
  var PHAM_MULT = new Array(0, 1.0, 1.5, 2.2, 3.2, 4.5, 6.2, 8.5, 11.5);
  var LS_LUAN_HOI = 'mod:' + MOD_ID + ':luan_hoi';

  function getData(run) {
    var r = run || safe(function () { return TT.state().run; }, null);
    if (!r) return {};
    if (!r.modData) r.modData = {};
    if (!r.modData[MOD_ID]) r.modData[MOD_ID] = {};
    var d = r.modData[MOD_ID];
    if (!d.tb) d.tb = {};
    MA_BAO_KEYS.concat(DAO_BAO_KEYS, NH_BAO_KEYS).forEach(function (k) {
      if (!d.tb[k]) d.tb[k] = { pham: 1, exp: 0, lost: false };
    });
    if (!Array.isArray(d.petSlots)) d.petSlots = [];
    return d;
  }
    function rollKhiVan(excludeIds, pity, allowTien) {
    var ex = new Set(Array.isArray(excludeIds) ? excludeIds : (excludeIds ? [excludeIds] : [])), tier = 'dia', r = Math.random() * 100;
    if (allowTien) tier = pity >= 20 ? 'tien' : (pity >= 10 && r < 25 ? 'tien' : (pity >= 10 ? 'than' : (r < 5 ? 'tien' : (r < 20 ? 'than' : (r < 55 ? 'thanh' : 'dia')))));
    else tier = r < 20 ? 'than' : (r < 60 ? 'thanh' : 'dia');
    var pool = KHI_VAN.filter(function (x) { return (allowTien || x.tier !== 'tien') && x.tier === tier && !ex.has(x.id); });
    if (!pool.length) pool = KHI_VAN.filter(function (x) { return (allowTien || x.tier !== 'tien') && !ex.has(x.id); });
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
  }
  function getKvList(run) {
    var r = run || safe(function () { return TT.state().run; }, null), d = getData(r);
    var seed = ((r && r.seed) || 'default') + ((r && r.kiep > 1) ? ('_k' + r.kiep) : '');
    if (!Array.isArray(d.kvList) || !d.kvList.length) {
      var initId = d.kvId || (CFG.kvBySeed && CFG.kvBySeed[seed]);
      if (!initId) { var first = rollKhiVan([], 0, true); initId = first ? first.id : KHI_VAN[0].id; if (!CFG.kvBySeed) CFG.kvBySeed = {}; CFG.kvBySeed[seed] = initId; saveCfg(); }
      d.kvList = [initId];
    }
            d.kvList = d.kvList.slice(0, 10); d.kvId = d.kvList[0];
    delete d._kvCacheSig; delete d._kvCacheArr;
    var sig = d.kvList.join(',');
    if (window.__TD_KV_CACHE && window.__TD_KV_CACHE.sig === sig) return window.__TD_KV_CACHE.arr;
    var arr = d.kvList.map(function (id) { return KHI_VAN.find(function (x) { return x.id === id; }); }).filter(Boolean);
    window.__TD_KV_CACHE = { sig: sig, arr: arr };
    return arr;
  }
  function getKv(run) { return getKvList(run)[0] || KHI_VAN[0]; }
  // --- [KHỐI 3/11] ---
  var PHAM_PALETTE = new Array(
    null,
    { main: '#94a3b8', bg: 'linear-gradient(135deg,#1e293b,#334155)', glow: 'rgba(148,163,184,.55)' },
    { main: '#eab308', bg: 'linear-gradient(135deg,#422006,#854d0e)', glow: 'rgba(234,179,8,.65)' },
    { main: '#38bdf8', bg: 'linear-gradient(135deg,#0c4a6e,#0369a1)', glow: 'rgba(56,189,248,.7)' },
    { main: '#c084fc', bg: 'linear-gradient(135deg,#3b0764,#6b21a8)', glow: 'rgba(192,132,252,.75)' },
    { main: '#fbbf24', bg: 'linear-gradient(135deg,#78350f,#b45309,#d97706)', glow: 'rgba(251,191,36,.85)' },
    { main: '#ef4444', bg: 'repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0 4px,transparent 4px 10px),linear-gradient(135deg,#7f1d1d 0%,#b91c1c 48%,#d97706 100%)', glow: 'rgba(239,68,68,.88)' },
    { main: '#f43f5e', bg: 'repeating-linear-gradient(45deg,rgba(255,255,255,.06) 0 4px,transparent 4px 10px),linear-gradient(135deg,#2e0652 0%,#881337 50%,#d97706 100%)', glow: 'rgba(244,63,94,.95)' },
    { main: '#fde047', bg: 'repeating-linear-gradient(45deg,rgba(254,240,138,.08) 0 4px,transparent 4px 10px),linear-gradient(135deg,#090d16 0%,#581c87 38%,#991b1b 74%,#f59e0b 100%)', glow: 'rgba(253,224,71,1)' }
  );
  function getPhamColor(pham) {
    var idx = Math.max(1, Math.min(8, Number(pham) || 1)), pal = PHAM_PALETTE[idx] || PHAM_PALETTE[1];
    var cssVar = safe(function () { return getComputedStyle(document.documentElement).getPropertyValue('--pham-' + idx).trim(); }, '');
    return cssVar ? Object.assign({}, pal, { main: cssVar }) : pal;
  }
    function sfxKetQuaDoKiep(ok) {
    safe(function () {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ctx = new AC();
      if (ok) { [523, 659, 784, 1046].forEach(function (f, i) { var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.25, ctx.currentTime + i * 0.08); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.1); o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + i * 0.08); o.stop(ctx.currentTime + 1.1); }); }
      else { var buf = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate), d = buf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.14)); var s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf; g.gain.setValueAtTime(0.85, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6); s.connect(g); g.connect(ctx.destination); s.start(); }
    });
  }
    function fxVoBaoVat(key, loai) {
    ensureKvFxCss(); sfxKetQuaDoKiep(false);
    if (!document.body) return;
    var old = document.getElementById('td-dh-di-tuong'); if (old) old.remove();
    var cf = {
      hao_ton: { bg: '#1e293b', bd: '#94a3b8', seal: 'KHÍ HUYẾT HAO TỔN', txt: '💥 THẤT BẠI NHẸ · ' + (TB_TEN[key] || 'BẢO VẬT') + ' TAN VỠ (-25% Tu Vi)' },
      chan_tac: { bg: '#431407', bd: '#fb923c', seal: 'KINH MẠCH CHẤN TẮC', txt: '💥 BỊ THƯƠNG · ' + (TB_TEN[key] || 'BẢO VẬT') + ' VỠ NÁT (-50% Tu Vi)' },
      tau_hoa: { bg: '#450a0a', bd: '#ef4444', seal: 'TẨU HỎA NHẬP MA', txt: '🔥 TRỌNG THƯƠNG · ' + (TB_TEN[key] || 'BẢO VẬT') + ' TAN VỠ (Mất Sạch Tu Vi)' },
      dao_tieu: { bg: '#2e1065', bd: '#f43f5e', seal: 'LUÂN HỒI HUYẾT ẤN', txt: '💀 THÂN TỬ ĐẠO TIÊU · TINH HUYẾT KẾT LUÂN HỒI ẤN!' }
    }[loai] || { bg: '#450a0a', bd: '#ef4444', seal: 'ĐẠO CƠ TỔN THƯƠNG', txt: '💥 ĐỘ KIẾP THẤT BẠI · BẢO VẬT VỠ NÁT!' };
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(24,6,10,.93);font-family:"Noto Serif",Georgia,serif;');
    ov.id = 'td-dh-di-tuong';
    var stg = el('div', 'position:relative;width:156px;height:156px;display:grid;place-items:center;');
    stg.innerHTML = '<svg viewBox="0 0 120 120" style="position:absolute;inset:0;width:100%;height:100%;opacity:.75;"><circle cx="60" cy="60" r="54" fill="none" stroke="' + cf.bd + '" stroke-width="2" stroke-dasharray="12 8 3 8"/><line x1="15" y1="15" x2="105" y2="105" stroke="' + cf.bd + '" stroke-width="2"/><line x1="105" y1="15" x2="15" y2="105" stroke="' + cf.bd + '" stroke-width="2"/></svg>';
        var url = getBaoImgUrl(key);
    ['polygon(0 0,55% 0,48% 52%,0 46%)', 'polygon(55% 0,100% 0,100% 54%,48% 52%)', 'polygon(0 46%,48% 52%,53% 100%,0 100%)', 'polygon(48% 52%,100% 54%,100% 100%,53% 100%)'].forEach(function (cl, i) {
      stg.append(el('div', 'position:absolute;inset:18px;background:url("' + url + '") center/contain no-repeat;clip-path:' + cl + ';animation:tdShP' + (i + 1) + ' 1.45s ease-out forwards;'));
    });
    var seal = el('div', 'padding:4px 10px;background:' + cf.bg + ';border:2px double ' + cf.bd + ';color:#fff;font-size:11px;font-weight:700;letter-spacing:1px;animation:tdFlStamp .4s ease-out forwards;', '【 ' + cf.seal + ' 】');
    var tx = el('div', 'padding:7px 14px;background:#090d16;border:1.5px solid ' + cf.bd + ';color:#fecaca;font-size:12px;font-weight:700;text-align:center;max-width:88vw;', cf.txt);
    ov.append(stg, seal, tx); document.body.appendChild(ov);
    setTimeout(function () { ov.remove(); }, 1550);
  }
  function fxThangPhamMaBao(key, pham) {
    ensureKvFxCss(); sfxKetQuaDoKiep(true);
    if (!document.body) return;
    var p = Math.max(2, Math.min(8, Number(pham) || 2)), pal = getPhamColor(p), tenTb = TB_TEN[key] || 'Ma Bảo', pTen = PHAM_NAMES[p] || '';
    var old = document.getElementById('td-dh-di-tuong'); if (old) old.remove();
    if (p < 6) {
      var url = '/mods/' + MOD_ID + '/img/vat/thien_dao_tong_hop_' + (key === 'cp' ? 'cong_phap' : key) + '.png';
      var ban = el('div', 'position:fixed;inset:0;z-index:2147483647;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(5,28,24,.92);font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
      ban.id = 'td-dh-di-tuong';
      var beam = el('div', 'position:absolute;top:0;bottom:0;width:130px;background:linear-gradient(90deg,transparent,rgba(250,204,21,.22),rgba(254,240,138,.48),rgba(250,204,21,.22),transparent);animation:tdFlBeam 1.6s ease-out forwards;');
      var stg = el('div', 'position:relative;width:210px;height:210px;display:grid;place-items:center;');
      stg.innerHTML = taoBatQuaiFlatSvg(pal.main, '#2dd4bf') + '<img src="' + url + '" style="width:96px;height:96px;object-fit:contain;z-index:3;"><div style="position:absolute;right:4px;bottom:10px;z-index:4;padding:3px 8px;background:#991b1b;border:2px double #fef08a;color:#fef08a;font-weight:700;font-size:11px;letter-spacing:.8px;animation:tdFlStamp .45s cubic-bezier(.2,1.4,.4,1) forwards;">' + pTen.toUpperCase() + '</div>';
      var card = el('div', 'z-index:4;padding:8px 16px;border:2px solid ' + pal.main + ';background:#064e3b;color:#fef08a;font-size:12.5px;font-weight:700;text-align:center;', '✦ ' + tenTb + ' → 【' + pTen + '】 ✦');
      ban.append(beam, stg, card); document.body.appendChild(ban);
      setTimeout(function () { ban.remove(); }, 1650);
      return;
    }
    var loiMap = {
      kiem: new Array('Huyết hà đảo lưu chín tầng mây, vạn kiếm trong thiên hạ đồng loạt rung lên thần phục!', 'Huyết Ngục Ma Kiếm nuốt trọn thiên lôi, sát khí ngưng tụ thành thực chất — Nhận chủ chí tôn!'),
      giap: new Array('Cửu u hắc long gầm vang chấn động bát hoang, vảy rồng hắc kim phủ kín thiên khung!', 'Huyền U Ma Long Giáp luyện thành bất diệt ma khu, vạn pháp nan xâm — Hộ chủ vĩnh hằng!'),
      cp: new Array('Tử viêm thiêu rụi tinh hà, vạn cổ ma văn khắc thẳng vào hư không đại đạo!', 'Tử Viêm Ma Điển khai mở cấm kỵ pháp tắc, thôn thiên phệ địa — Độc tôn ma đạo!')
    };
    var capTitle = p === 8 ? '👑 NGHỊCH THIÊN DỊ TƯỢNG · VẠN CỔ ĐỘC TÔN 👑' : (p === 7 ? '🔥 THẦN MA DỊ TƯỢNG · CHƯ THIÊN QUY PHỤC 🔥' : '✦ TIÊN MA DỊ TƯỢNG · HUYẾT ẤN NHẬN CHỦ ✦');
    var loi = loiMap[key] || new Array('Hắc kim ma quang xé toạc cửu tiêu, thiên địa chấn động!', tenTb + ' đột phá ' + pTen + ', tự động nhận chủ!');
        var dtSvgMap = {
      kiem: '<circle cx="100" cy="100" r="36" fill="#7f1d1d" stroke="#fef08a" stroke-width="2"/><g style="transform-origin:100px 100px;animation:tdFlCw 6s linear infinite;">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<polygon points="100,48 96,12 100,4 104,12" fill="#fef08a" stroke="#ef4444" stroke-width="1.5" transform="rotate(' + a + ' 100 100)"/>'; }).join('') + '</g>',
      giap: '<circle cx="100" cy="100" r="76" fill="none" stroke="#a855f7" stroke-width="12" stroke-dasharray="22 8" style="transform-origin:100px 100px;animation:tdFlCw 8s linear infinite;"/><circle cx="100" cy="100" r="54" fill="#090d16" stroke="#fbbf24" stroke-width="2.5"/><polygon points="100,52 140,124 60,124" fill="none" stroke="#e879f9" stroke-width="2"/><polygon points="100,148 140,76 60,76" fill="none" stroke="#fbbf24" stroke-width="2"/>',
      cp: '<path d="M100,22 C132,68 145,105 100,168 C55,105 68,68 100,22 Z" fill="#9333ea" stroke="#fef08a" stroke-width="2.5"/><path d="M100,62 C118,92 122,115 100,152 C78,115 82,92 100,62 Z" fill="#f43f5e"/><circle cx="100" cy="100" r="86" fill="none" stroke="#fef08a" stroke-width="2" stroke-dasharray="8 8" style="transform-origin:100px 100px;animation:tdFlCw 7s linear infinite;"/>'
    };
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(9,13,22,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;'); ov.id = 'td-dh-di-tuong';
    var fxBg = el('div', 'width:150px;height:150px;flex-shrink:0;animation:tdDtPulse 1s ease-out forwards;');
    fxBg.innerHTML = '<svg viewBox="0 0 200 200" style="width:100%;height:100%;">' + (dtSvgMap[key] || dtSvgMap.kiem) + '</svg>';
    var box = el('div', 'width:min(92vw,420px);background:' + pal.bg + ';border:' + (p === 8 ? '3px double ' : '2.5px solid ') + pal.main + ';border-radius:12px;padding:14px;box-shadow:0 0 ' + (p === 8 ? '48px ' : '32px ') + pal.glow + ';color:#fff;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;text-align:center;');
    box.className = p >= 7 ? 'td-dh-plaque td-dh-tier-tien td-dh-shake' : 'td-dh-plaque td-dh-tier-tien';
    ov.append(fxBg);
    box.append(el('div', 'font-size:11.5px;font-weight:700;letter-spacing:1.1px;color:' + pal.main + ';', capTitle),
      el('div', 'font-size:18px;font-weight:700;color:#fef08a;text-shadow:0 2px 4px #000,0 0 10px ' + pal.glow + ';', '【 ' + tenTb + ' · ' + pTen + ' 】'),
      el('div', 'font-size:12.5px;font-style:italic;line-height:1.5;color:#fde68a;', '“' + loi[0] + '”'),
      el('div', 'font-size:12px;font-weight:600;line-height:1.45;color:#f8fafc;', loi[1]),
      el('div', 'padding:6px;background:rgba(0,0,0,.45);border:1px solid ' + pal.main + ';border-radius:6px;font-size:11px;color:#fef08a;', '☯ Đã tự động khắc ấn ký [' + pTen + '] vào Luân Hồi Ấn!'));
    var bOk = btn('✦ Ngự Khí Nhận Chủ', function () { ov.remove(); }, true); bOk.style.background = '#991b1b'; bOk.style.borderColor = pal.main; bOk.style.color = '#fef08a';
    box.append(bOk); ov.append(box); document.body.appendChild(ov);
  }
  var DI_TUONG_TIEN_PHAM = {
    thien_menh: ['Tử khí đông lai ba vạn dặm, kim liên nở rộ giữa hư không!', 'Chư thiên tinh đẩu đồng loạt cúi đầu — Thiên Đạo hạ chiếu, ban mệnh [Thiên Mệnh Chi Tử]!'],
    hon_nguyen: ['Thái sơ hỗn độn khai thiên tích địa, cửu khiếu linh quang quán thông nhật nguyệt!', 'Vạn đạo quy tông, ngũ hành tương sinh — [Hỗn Nguyên Đạo Thai] giáng lâm nhân gian!'],
        ma_than: ['Huyết nguyệt hoành không, vạn ma triều bái, cửu u hoàng tuyền chấn động!', 'Ma uy cái thế, thôn thiên phệ địa — Thái Cổ [Ma Thần Giáng Thế]!'],
    dao_tu_nhien: ['Tử khí tràn đầy cửu tiêu, thanh liên mọc lên từ hư không, vạn vật thuận theo tự nhiên!', 'Đại đạo vô hình, nước chảy thành sông — Thiên Đạo hạ chiếu ban mệnh [Đạo Pháp Tự Nhiên]!']
  };
    var KV_DT_SVG = {
    thien_menh: '<circle cx="100" cy="100" r="85" fill="none" stroke="#c084fc" stroke-width="4" stroke-dasharray="18 8"/><g style="transform-origin:100px 100px;animation:tdFlCw 8s linear infinite;">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<ellipse cx="100" cy="52" rx="14" ry="38" fill="#fef08a" stroke="#d97706" stroke-width="2" transform="rotate(' + a + ' 100 100)"/>'; }).join('') + '</g><circle cx="100" cy="100" r="18" fill="#f59e0b"/>',
    hon_nguyen: '<circle cx="100" cy="100" r="56" fill="#f8fafc" stroke="#fbbf24" stroke-width="3"/><path d="M100,44 A56,56 0 0,1 100,156 A28,28 0 0,1 100,100 A28,28 0 0,0 100,44 Z" fill="#0f172a"/><circle cx="100" cy="72" r="8" fill="#0f172a"/><circle cx="100" cy="128" r="8" fill="#f8fafc"/><g style="transform-origin:100px 100px;animation:tdFlCw 5s linear infinite;">' + [0, 40, 80, 120, 160, 200, 240, 280, 320].map(function (a) { return '<circle cx="100" cy="16" r="5" fill="#fef08a" transform="rotate(' + a + ' 100 100)"/>'; }).join('') + '</g>',
    ma_than: '<path d="M125,35 A62,62 0 1,0 155,135 A48,48 0 1,1 125,35 Z" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/><polygon points="100,95 82,155 100,142 118,155" fill="#991b1b"/><polygon points="65,115 52,165 65,155 78,165" fill="#7f1d1d"/><polygon points="135,115 122,165 135,155 148,165" fill="#7f1d1d"/>',
    dao_tu_nhien: '<circle cx="100" cy="100" r="88" fill="none" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="10 6"/><circle cx="100" cy="100" r="68" fill="none" stroke="#14b8a6" stroke-width="2"/><g style="transform-origin:100px 100px;animation:tdFlCw 9s linear infinite;">' + [0, 60, 120, 180, 240, 300].map(function (a) { return '<ellipse cx="100" cy="56" rx="15" ry="34" fill="#99f6e4" stroke="#0f766e" stroke-width="2" transform="rotate(' + a + ' 100 100)"/>'; }).join('') + '</g><circle cx="100" cy="100" r="14" fill="#fef08a"/>',
    hon_don: '<circle cx="100" cy="100" r="82" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="14 6" style="transform-origin:100px 100px;animation:tdFlCw 5s linear infinite;"/><polygon points="100,26 164,138 36,138" fill="none" stroke="#ef4444" stroke-width="2.5"/><polygon points="100,174 164,62 36,62" fill="none" stroke="#38bdf8" stroke-width="2.5"/>',
    vo_cau: '<circle cx="100" cy="100" r="84" fill="none" stroke="#99f6e4" stroke-width="2"/><circle cx="100" cy="100" r="62" fill="rgba(45,212,191,.18)" stroke="#2dd4bf" stroke-width="2.5"/><polygon points="100,42 148,100 100,158 52,100" fill="none" stroke="#fef08a" stroke-width="2.5"/>'
  };
  function moDiTuongTienPham(kv, d) {
    if (!kv || kv.tier !== 'tien' || !document.body) return;
    if (d && d.lastDiTuongId === kv.id) return;
    if (d) d.lastDiTuongId = kv.id;
    ensureKvFxCss(); sfxKetQuaDoKiep(kv.id !== 'ma_than');
    var old = document.getElementById('td-dh-di-tuong'); if (old) old.remove();
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,5,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;'); ov.id = 'td-dh-di-tuong';
    var fxBg = el('div', 'width:156px;height:156px;flex-shrink:0;animation:tdDtPulse 1s ease-out forwards;');
    fxBg.innerHTML = '<svg viewBox="0 0 200 200" style="width:100%;height:100%;">' + (KV_DT_SVG[kv.id] || KV_DT_SVG.thien_menh) + '</svg>';
    var box = el('div', 'width:min(92vw,420px);background:linear-gradient(160deg,#fef9c3,#fde047 55%,#f59e0b);border:2.5px solid #b45309;border-radius:12px;padding:14px;box-shadow:0 0 36px rgba(250,204,21,.75);color:#991b1b;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;text-align:center;');
    var loi = DI_TUONG_TIEN_PHAM[kv.id] || ['Kim quang vạn trượng xé toạc cửu tiêu, thiên địa đồng chúc!', 'Tiên Phẩm Khí Vận [' + kv.ten + '] hiển thế!'];
    box.append(el('div', 'font-size:12px;font-weight:700;letter-spacing:1.2px;color:#92400e;', '✦ THIÊN ĐỊA DỊ TƯỢNG · TIÊN PHẨM GIÁNG THẾ ✦'),
      el('div', 'font-size:18px;font-weight:700;color:#b91c1c;text-shadow:0 1px 0 #fef08a;', '【 ' + kv.ten + ' 】'),
      el('div', 'font-size:12.5px;font-style:italic;line-height:1.5;color:#7f1d1d;', '“' + loi[0] + '”'),
      el('div', 'font-size:12px;font-weight:600;line-height:1.45;color:#991b1b;', loi[1]),
      el('div', 'padding:7px;background:rgba(255,251,235,.85);border:1px solid #d97706;border-radius:6px;font-size:11.5px;color:#78350f;', kv.moTa));
    var bOk = btn('✦ Lĩnh Mệnh Thiên Đạo', function () { ov.remove(); }, true); bOk.style.background = '#b91c1c'; bOk.style.borderColor = '#991b1b'; bOk.style.color = '#fef08a';
    box.append(bOk); ov.append(fxBg, box); document.body.appendChild(ov);
  }
  function moDiTuongCapDoi(loai, d, kvTien) {
    if (!document.body || (d && d.lastCapDoiDt === loai)) return;
    if (d) { d.lastCapDoiDt = loai; if (kvTien) d.lastDiTuongId = kvTien.id; }
    ensureKvFxCss(); sfxKetQuaDoKiep(true);
    var old = document.getElementById('td-dh-di-tuong'); if (old) old.remove();
    var laHd = loai === 'hon_don' || Boolean(kvTien);
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,5,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;'); ov.id = 'td-dh-di-tuong';
    var fxBg = el('div', 'width:156px;height:156px;flex-shrink:0;animation:tdDtPulse 1s ease-out forwards;');
    fxBg.innerHTML = '<svg viewBox="0 0 200 200" style="width:100%;height:100%;">' + (KV_DT_SVG[loai] || KV_DT_SVG.hon_don) + '</svg>';
    ov.append(fxBg);
    var box = el('div', 'width:min(92vw,420px);background:' + (laHd ? 'linear-gradient(160deg,#fef9c3,#fde047 55%,#f59e0b)' : 'linear-gradient(160deg,#f0fdfa,#99f6e4 55%,#14b8a6)') + ';border:2.5px solid ' + (laHd ? '#b45309' : '#0f766e') + ';border-radius:12px;padding:14px;box-shadow:0 0 36px ' + (laHd ? 'rgba(250,204,21,.75)' : 'rgba(45,212,191,.7)') + ';color:' + (laHd ? '#991b1b' : '#134e4a') + ';font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;text-align:center;');
    var td = loai === 'hon_don' ? '【 HỖN ĐỘN CHÍ TÔN · VẠN ĐẠO TRIỀU BÁI 】' : '【 VÔ CẤU PHẢN PHÁC · ĐẠI ĐẠO CHÍ GIẢN 】';
    var l1 = loai === 'hon_don' ? '“Thái sơ hỗn mang phá giới nhi xuất, cửu sắc thần quang quán triệt thiên khung!”' : '“Tuyệt linh chi mạch hóa thành lưu ly tịnh thổ, thân bất nhiễm trần, vạn pháp tự quy!”';
        var l2 = loai === 'hon_don' ? 'Tiên thiên Hỗn Độn Linh Căn giao cảm cùng Hỗn Độn Thần Thể — Vạn cổ dị tượng giáng lâm, chư thiên vạn đạo đồng loạt quy tông!' : 'Vô Linh Căn hợp nhất Vô Cấu Linh Thể — Phản phác quy chân, tu hành một ngày bằng người thường năm năm (500% tốc độ)!';
    box.append(el('div', 'font-size:11.5px;font-weight:700;letter-spacing:1.1px;', kvTien ? '✦ SONG TRÙNG DỊ TƯỢNG · TIÊN MỆNH & CĂN THỂ ✦' : '✦ THIÊN ĐỊA DỊ TƯỢNG · CĂN THỂ CỘNG HƯỞNG ✦'),
      el('div', 'font-size:16.5px;font-weight:700;', td),
      el('div', 'font-size:12.5px;font-style:italic;line-height:1.5;', l1),
      el('div', 'font-size:12px;font-weight:600;line-height:1.45;', l2));
    if (kvTien) box.append(el('div', 'padding:7px;background:rgba(255,251,235,.88);border:1.5px solid #d97706;border-radius:6px;font-size:11.5px;color:#78350f;', '★ Kèm Tiên Phẩm Khí Vận 【' + kvTien.ten + '】: ' + kvTien.moTa));
    var bOk = btn('✦ Cảm Ngộ Thiên Đạo', function () { ov.remove(); }, true);
    if (laHd) { bOk.style.background = '#b91c1c'; bOk.style.borderColor = '#991b1b'; bOk.style.color = '#fef08a'; }
    box.append(bOk); ov.append(box); document.body.appendChild(ov);
  }
    function applyKhiVanEffect(run, kvId, showDiTuong) {
    var nv = run && run.nhanVat; if (!nv) return;
    var d = getData(run), list = getKvList(run);
    if (kvId && KHI_VAN.some(function (x) { return x.id === kvId; })) {
      d.kvList = [kvId].concat(d.kvList.filter(function (id, idx) { return idx > 0 && id !== kvId; })).slice(0, 10);
      d.kvId = kvId; list = getKvList(run);
    }
    if (d.pendingTienThien && !d.tienThienLocked) return;
    if (showDiTuong && list[0] && list[0].tier === 'tien') moDiTuongTienPham(list[0], d);
    if (nv.chiSo) {
      var oldSt = d.kvAppliedStats || {};
      Object.keys(oldSt).forEach(function (k) { nv.chiSo[k] = (Number(nv.chiSo[k]) || 0) - (Number(oldSt[k]) || 0); });
      var applied = {};
      list.forEach(function (kv) {
        var st = kv.stats || {};
        Object.keys(st).forEach(function (k) { applied[k] = (applied[k] || 0) + (Number(st[k]) || 0); });
        if (kv.tamMaAdd) applied.tam_ma = (applied.tam_ma || 0) + Number(kv.tamMaAdd);
      });
      Object.keys(applied).forEach(function (k) { nv.chiSo[k] = Math.max(k === 'tam_ma' ? 0 : -99, (Number(nv.chiSo[k]) || 0) + applied[k]); });
      d.kvAppliedStats = applied;
    }
    if (!d.kvClaimed) d.kvClaimed = {};
    list.forEach(function (kv) {
      if (d.kvClaimed[kv.id]) return;
      d.kvClaimed[kv.id] = true;
      if (kv.ltAdd) { nv.linhThach = (Number(nv.linhThach) || 0) + kv.ltAdd; toast('💰 ' + kv.ten + ': Nhận ngay +' + num(kv.ltAdd) + ' Linh Thạch!'); }
      if (kv.thoAdd) { nv.thoNguyenThem = (Number(nv.thoNguyenThem) || 0) + kv.thoAdd; toast('🌿 ' + kv.ten + ': Thọ nguyên ' + (kv.thoAdd > 0 ? '+' : '') + kv.thoAdd + ' năm!'); }
    });
  }
    var ALL_9_HE = ['kim', 'moc', 'thuy', 'hoa', 'tho', 'bang', 'loi', 'phong', 'am'];
  function rollHonDonHe() {
    var pool = ALL_9_HE.slice(), cnt = 5 + Math.floor(Math.random() * 5), res = [];
    while (res.length < cnt && pool.length) res.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    return res;
  }
    var LC_HON_DON = 'linh_can.doc_hanh_hon_don', LC_HD_PHAM = 'doc_hanh_hon_don';
  function isHonDonLc(lc) { return Boolean(lc && (lc.pham === LC_HD_PHAM || lc.pham === 'hon_don')); }
  function syncHonDonLock(nv) {
    if (!nv || !nv.linhCan) return false;
    if (nv.theChat === TC_HON_DON && !isHonDonLc(nv.linhCan)) {
      nv.theChat = 'the_chat.pham_the';
      return true;
    }
    return false;
  }
        function getBaoImgUrl(key) {
    var local = { kiem: '/mods/' + MOD_ID + '/img/vat/thien_dao_tong_hop_kiem.png', giap: '/mods/' + MOD_ID + '/img/vat/thien_dao_tong_hop_giap.png', cp: '/mods/' + MOD_ID + '/img/vat/thien_dao_tong_hop_cong_phap.png' };
    if (local[key]) return local[key];
        if (key && (key.indexOf('nh_') === 0 || key.indexOf('bd_') === 0)) return GH_BASE + 'doc_hanh_' + key + '.png?v=' + MOD_VER;
    var remote = { chau: 'doc_hanh_nghich_chau.png', kinh: 'doc_hanh_son_hai_kinh.png', but: 'doc_hanh_nhan_qua_but.png' };
    return GH_BASE + (remote[key] || 'doc_hanh_nghich_chau.png') + '?v=' + MOD_VER;
  }
    function fxThangPhamDaoBao(key, pham) {
    ensureKvFxCss(); sfxKetQuaDoKiep(true); if (!document.body) return;
    var p = Math.max(2, Math.min(8, Number(pham) || 2)), pal = getPhamColor(p), tenTb = TB_TEN[key] || 'Đạo Bảo', pTen = PHAM_NAMES[p] || '';
    var old = document.getElementById('td-dh-di-tuong'); if (old) old.remove();
    if (p < 6) {
      var ban = el('div', 'position:fixed;inset:0;z-index:2147483647;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(4,24,28,.92);font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
      ban.id = 'td-dh-di-tuong';
      var beam = el('div', 'position:absolute;top:0;bottom:0;width:130px;background:linear-gradient(90deg,transparent,rgba(45,212,191,.22),rgba(254,240,138,.48),rgba(45,212,191,.22),transparent);animation:tdFlBeam 1.6s ease-out forwards;');
      var stg = el('div', 'position:relative;width:210px;height:210px;display:grid;place-items:center;');
      stg.innerHTML = taoBatQuaiFlatSvg('#2dd4bf', '#fef08a') + '<img src="' + getBaoImgUrl(key) + '" style="width:96px;height:96px;object-fit:contain;z-index:3;"><div style="position:absolute;right:4px;bottom:10px;z-index:4;padding:3px 8px;background:#0f766e;border:2px double #fef08a;color:#fef08a;font-weight:700;font-size:11px;letter-spacing:.8px;animation:tdFlStamp .45s cubic-bezier(.2,1.4,.4,1) forwards;">' + pTen.toUpperCase() + '</div>';
      var card = el('div', 'z-index:4;padding:8px 16px;border:2px solid #2dd4bf;background:#042f2e;color:#fef08a;font-size:12.5px;font-weight:700;text-align:center;', '☯ ' + tenTb + ' → 【' + pTen + '】 ☯');
      ban.append(beam, stg, card); document.body.appendChild(ban);
      setTimeout(function () { if (ban.parentNode) ban.remove(); }, 1650); return;
    }
        var loiMap = {
      chau: ['Tuế nguyệt đảo lưu chín tầng mây, nhật nguyệt xoay ngược giữa tinh hà!', 'Nghịch thiên giả, thiên đố chi — Thiên Nghịch Châu luyện thành Tiên thể, một hạt châu định càn khôn!'],
      kinh: ['Kim quang vạn trượng chiếu rọi bát hoang, bóng núi biển hiện nguyên hình!', 'Thiên địa làm gương, sơn hải làm chứng — Sơn Hải Đồng Kính khai mở nhân quả pháp tắc!'],
      but: ['Một nét bạch ngọc xé toạc màn đêm, vạn sợi tơ nhân quả đứt rồi tái sinh!', 'Mệnh do trời định, bút do ta cầm — Vô Tự Nhân Quả Bút khắc lại số mệnh vạn cổ!'],
      nh_kim_cp: ['Thái Bạch tinh mang rạch ngang cửu tiêu, vạn cổ canh kim đồng loạt reo vang!', 'Thái Bạch Canh Kim Lục ngưng tụ bản nguyên sắc bén nhất thiên hạ — Nhất kiếm phá vạn pháp!'],
      nh_kim_pk: ['Hỗn Nguyên Kim Đẩu xoay chuyển càn khôn, kim quang trấn áp bát hoang!', 'Hỗn Nguyên Kim Đẩu Ấn luyện thành Tiên thể, rơi xuống là chư bảo cúi đầu!'],
      nh_moc_cp: ['Cổ mộc thông thiên đâm chồi giữa hư không, sinh cơ vô tận tràn ngập bát cực!', 'Trường Xuân Bất Tử Kinh chứng đắc trường sinh chân ý — Thân bất tử, đạo bất diệt!'],
      nh_moc_pk: ['Cam lộ từ trời đổ xuống như ngân hà, vạn vật khô héo đồng loạt hồi sinh!', 'Tịnh Bình Ngọc Lộ ngưng tụ tạo hóa thần thủy — Một giọt cứu vạn kiếp!'],
      nh_thuy_cp: ['Thượng thiện nhược thủy, vạn lưu quy tông, biển cả mênh mông nhấn chìm tinh hà!', 'Thượng Thiện Chân Thủy Quyết ngộ thấu nhu đạo chí cực — Lấy nhu khắc cương, vạn pháp nan xâm!'],
      nh_thuy_pk: ['Bức họa sơn hải trải dài vạn dặm, núi cao biển sâu thu gọn trong lòng bàn tay!', 'Sơn Hải Xã Tắc Đồ khai mở thế giới chi lực — Trấn áp sơn hà, định đoạt xã tắc!'],
      nh_hoa_cp: ['Phần viêm bất diệt thiêu rụi cửu thiên, phượng hoàng niết bàn tái sinh từ tro tàn!', 'Phần Viêm Bất Diệt Quyết luyện thành thánh hỏa bất diệt — Đốt sạch chư thiên tạp niệm!'],
      nh_hoa_pk: ['Cửu long gầm vang quanh đỉnh đồng cổ, thần hỏa đan đạo chiếu sáng vạn cổ!', 'Cửu Long Hư Thiên Đỉnh ngưng tụ bản nguyên địa hỏa — Luyện hóa càn khôn vạn vật!'],
      nh_tho_cp: ['Hậu thổ chở vật, đại địa trầm mặc nhưng gánh trọn sức nặng của chư thiên!', 'Cửu U Hậu Thổ Kinh chứng đắc bất hoại địa mạch — Vạn kiếp bất động như sơn!'],
      nh_tho_pk: ['Núi Bất Chu sừng sững giáng xuống từ cửu tiêu, chấn nát hư không vạn trượng!', 'Bất Chu Phiên Thiên Ấn ngưng tụ thần uy trấn nhạc — Một ấn lật đổ thiên khung!'],
      bd_loi_cp: ['Tử tiêu thần lôi xé rách màn đêm vạn cổ, thiên uy cuồng nộ chấn động cửu thiên!', 'Thái Cổ Ngự Lôi Quyết ngộ thấu thiên phạt chân ý — Nhất niệm lôi đình vạn pháp diệt!'],
      bd_loi_pk: ['Thần kích vung lên kéo theo chín tầng lôi hải, tử điện ngập trời trấn áp chư tà!', 'Tử Tiêu Lôi Thần Kích luyện thành Tiên thể, một kích định càn khôn!'],
      bd_bang_cp: ['Hàn khí cực âm đóng băng cả dòng chảy thời gian, tuyết liên vạn năm nở rộ giữa hư không!', 'Thái Huyền Băng Phách Kinh chứng đắc tuyệt đối băng phong — Vạn vật tĩnh lặng dưới chân!'],
      bd_bang_pk: ['Băng long gầm vang quanh lưỡi đao lưu ly, chém xuống là đóng băng vạn dặm sơn hà!', 'Huyền Minh Băng Phách Đao ngưng tụ hàn băng bản nguyên — Một đao chém đứt sinh cơ!'],
      bd_phong_cp: ['Côn Bằng vỗ cánh vượt chín vạn dặm tầng mây, cuồng phong cuốn sạch chư thiên tạp niệm!', 'Côn Bằng Ngự Phong Quyết chứng đắc cực hạn tốc độ — Thân hóa thanh phong, vạn pháp bất triêm!'],
      bd_phong_pk: ['Phiến ngọc khẽ phất nổi lên bão tố cắt nát hư không, quét sạch vạn quân trong chớp mắt!', 'Vô Ảnh Cương Phong Phiến luyện thành Tiên bảo, một quạt thổi bay tinh hà!'],
      bd_am_cp: ['Cửu u minh ảnh mở mắt giữa bóng tối vô tận, thôn phệ ánh sáng của chư thiên!', 'Cửu U Minh Ảnh Chân Kinh ngộ thấu u minh pháp tắc — Bóng tối bất diệt, đạo tâm trường tồn!'],
      bd_am_pk: ['Lưỡi liềm hắc ám vung lên cắt đứt sợi tơ sinh mệnh, tử viêm u minh thiêu rụi thần hồn!', 'Đoạt Phách U Minh Liêm ngưng tụ sát ý u minh — Một liềm đoạt phách chư thiên!']
    };
    var svgMap = {
      chau: '<circle cx="100" cy="100" r="86" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-dasharray="14 6" style="transform-origin:100px 100px;animation:tdFlCw 7s linear infinite;"/><g style="transform-origin:100px 100px;animation:tdFlCcw 5s linear infinite;"><circle cx="100" cy="100" r="54" fill="#f8fafc" stroke="#fef08a" stroke-width="3"/><path d="M100,46 A54,54 0 0,1 100,154 A27,27 0 0,1 100,100 A27,27 0 0,0 100,46 Z" fill="#090d16"/><circle cx="100" cy="73" r="7.5" fill="#090d16"/><circle cx="100" cy="127" r="7.5" fill="#f8fafc"/></g>',
      kinh: '<g style="transform-origin:100px 100px;animation:tdFlCw 10s linear infinite;"><circle cx="100" cy="100" r="88" fill="none" stroke="#fbbf24" stroke-width="3" stroke-dasharray="16 6"/><circle cx="100" cy="100" r="74" fill="none" stroke="#2dd4bf" stroke-width="1.5"/><text x="100" y="21" fill="#fef08a" font-size="11" text-anchor="middle">☰</text><text x="100" y="188" fill="#fef08a" font-size="11" text-anchor="middle">☷</text><text x="18" y="104" fill="#fef08a" font-size="11" text-anchor="middle">☲</text><text x="182" y="104" fill="#fef08a" font-size="11" text-anchor="middle">☵</text></g><circle cx="100" cy="100" r="56" fill="#042f2e" stroke="#fbbf24" stroke-width="3.5"/><polygon points="56,118 82,74 102,106 122,68 144,118" fill="#14b8a6" stroke="#fef08a" stroke-width="1.5"/><path d="M50,122 Q75,112 100,122 T150,122 L144,136 Q100,148 56,136 Z" fill="#38bdf8" opacity=".85"/><circle cx="100" cy="54" r="7" fill="#fef08a"/>',
      but: '<circle cx="100" cy="100" r="86" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="12 6" style="transform-origin:100px 100px;animation:tdFlCw 8s linear infinite;"/><path d="M36,120 C20,85 65,65 100,100 C135,135 180,115 164,80 C150,52 118,75 100,100 C82,125 50,148 36,120 Z" fill="none" stroke="#5eead4" stroke-width="2.5" opacity=".85"/><g transform="rotate(38 100 100)"><rect x="94" y="18" width="12" height="92" rx="4" fill="#f8fafc" stroke="#0f766e" stroke-width="2"/><rect x="93" y="106" width="14" height="10" rx="2" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/><path d="M93,116 Q90,146 100,174 Q110,146 107,116 Z" fill="#fef08a" stroke="#d97706" stroke-width="1.8"/><circle cx="100" cy="176" r="4" fill="#fff"/></g>'
    };
    var capTitle = p === 8 ? '👑 NGHỊCH THIÊN DỊ TƯỢNG · VẠN CỔ ĐỘC TÔN 👑' : (p === 7 ? '✨ THẦN ĐẠO DỊ TƯỢNG · CHƯ THIÊN QUY PHỤC ✨' : '☯ THÁI CỰC DỊ TƯỢNG · ĐẠO BẢO THÀNH TIÊN ☯');
    var loi = loiMap[key] || ['Thanh ngọc thần quang xé toạc cửu tiêu, thiên địa đồng chúc!', tenTb + ' đột phá ' + pTen + ', tự động nhận chủ!'];
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(4,16,20,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;'); ov.id = 'td-dh-di-tuong';
    var fxBg = el('div', 'width:154px;height:154px;flex-shrink:0;animation:tdDtPulse 1s ease-out forwards;');
    fxBg.innerHTML = '<svg viewBox="0 0 200 200" style="width:100%;height:100%;">' + (svgMap[key] || svgMap.chau) + '</svg>';
    var box = el('div', 'width:min(92vw,420px);background:repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0 4px,transparent 4px 10px),linear-gradient(135deg,#042f2e 0%,#0f766e 48%,#b45309 100%);border:' + (p === 8 ? '3px double ' : '2.5px solid ') + '#2dd4bf;border-radius:12px;padding:14px;box-shadow:0 0 38px rgba(45,212,191,.85);color:#fff;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;text-align:center;');
    box.className = p >= 7 ? 'td-dh-plaque td-dh-tier-tien td-dh-shake' : 'td-dh-plaque td-dh-tier-tien';
    box.append(el('div', 'font-size:11.5px;font-weight:700;letter-spacing:1.1px;color:#5eead4;', capTitle), el('div', 'font-size:18px;font-weight:700;color:#fef08a;text-shadow:0 2px 4px #000;', '【 ' + tenTb + ' · ' + pTen + ' 】'), el('div', 'font-size:12.5px;font-style:italic;line-height:1.5;color:#ccfbf1;', '“' + loi[0] + '”'), el('div', 'font-size:12px;font-weight:600;line-height:1.45;color:#f8fafc;', loi[1]), el('div', 'padding:6px;background:rgba(0,0,0,.45);border:1px solid #2dd4bf;border-radius:6px;font-size:11px;color:#fef08a;', '☯ Đã tự động khắc ấn ký [' + pTen + '] vào Luân Hồi Ấn!'));
    var bOk = btn('✦ Ngự Khí Nhận Chủ', function () { ov.remove(); }, true); bOk.style.cssText += 'background:#0f766e;border-color:#2dd4bf;color:#fef08a;';
    box.append(bOk); ov.append(fxBg, box); document.body.appendChild(ov);
  }
    function dhGiveItem(ctx, id, qty) {
    var bm = TT.core && TT.core['character/tui_do'], n = qty || 1;
    if (bm && typeof bm.receiveToBag === 'function') return bm.receiveToBag(ctx, id, n, 'mod');
    if (bm && typeof bm.nhanVaoTui === 'function') return bm.nhanVaoTui(ctx, id, n, 'mod');
    if (ctx && ctx.run && ctx.run.nhanVat && ctx.run.nhanVat.tuiDo) ctx.run.nhanVat.tuiDo[id] = (ctx.run.nhanVat.tuiDo[id] || 0) + n;
  }
  function dhPlacePiece(ctx, itemId) {
    var km = TT.core && TT.core['character/kinh_mach'];
    if (!km) return 'err';
    if (typeof km.quickPlacePiece === 'function') return km.quickPlacePiece(ctx, itemId);
    if (typeof km.tuDatManh === 'function') return km.tuDatManh(ctx.run.nhanVat, ctx.content, itemId);
    return 'err';
  }
  function refreshMeridians(ctx) {
    var nv = ctx.run.nhanVat, ct = ctx.content, km = TT.core['character/kinh_mach'], rngMod = TT.core['kernel/rng'];
    if (syncHonDonLock(nv)) toast('🔒 Hỗn Độn Thần Thể cần Hỗn Độn Linh Căn mới có thể duy trì, tạm phong ấn về Phàm thể!');
    var kmCu = nv.kinhMach, manhCu = kmCu ? JSON.parse(JSON.stringify(kmCu.manh || [])) : [], daLn = kmCu ? kmCu.daLinhNgo.slice() : [];
    var tcDef = ct.theChat.get(nv.theChat) || ct.theChat.get('the_chat.pham_the');
    var lcDef = ct.linhCan.get('linh_can.' + nv.linhCan.pham) || ct.linhCan.get('linh_can.song');
    var mkFn = km.createMeridians || km.taoKinhMach, rdFn = km.readTemplate || km.docKhuon, chkFn = km.itemPlaceError || km.kiemTraDat;
    var kmMoi = mkFn(tcDef, nv.linhCan, rngMod.Rng.fromSeed(ctx.run.seed + ':dh_tt:' + ctx.run.nam), lcDef);
    kmMoi.trangThai = rdFn(tcDef).vung.map(function (v, i) { return v < 0 ? 'an' : (v <= nv.canhGioi ? 'thong' : kmMoi.trangThai[i]); });
    kmMoi.daLinhNgo = daLn;
    if (kmCu && kmCu.mastery) kmMoi.mastery = Object.assign({}, kmCu.mastery);
    if (kmCu && kmCu.wornYears) kmMoi.wornYears = Object.assign({}, kmCu.wornYears);
    nv.kinhMach = kmMoi;
    manhCu.forEach(function (m) { if (chkFn && !chkFn(nv, ct, m)) nv.kinhMach.manh.push(m); else dhPlacePiece(ctx, m.item); });
  }
      function rollPool5Kv(excludeIds, allowTien) {
    var ex = new Set(excludeIds || new Array()), out = new Array(), guard = 0;
    while (out.length < 5 && guard++ < 40) {
      var kv = rollKhiVan(Array.from(ex), 0, allowTien);
      if (!kv) break;
      ex.add(kv.id); out.push(kv);
    }
    return out;
  }
  function moBangChon5KhiVan(run, mode, onDone) {
    if (!document.body || document.getElementById('td-dh-kv-pick')) return;
    var d = getData(run), isTt = mode === 'tien_thien';
    var ids = isTt ? (d.pendingTienThien || new Array()) : (d.pendingHauThien || new Array());
    var cands = ids.map(function (id) { return KHI_VAN.find(function (x) { return x.id === id; }); }).filter(Boolean);
    if (!cands.length) return;
    ensureKvFxCss();
    var htNow = getKvList(run).slice(1), isFull = !isTt && getKvList(run).length >= 10, repIdx = 0;
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(6,18,22,.88);display:flex;align-items:center;justify-content:center;padding:12px;'); ov.id = 'td-dh-kv-pick';
    var box = el('div', 'width:min(95vw,430px);max-height:88dvh;overflow-y:auto;background:linear-gradient(180deg,#f0fdfa,#ccfbf1);border:2px solid #0f766e;border-radius:12px;padding:12px;box-shadow:0 12px 34px rgba(0,0,0,.78);color:#134e4a;font-family:"Noto Serif",Georgia,serif;display:grid;gap:7px;');
    box.append(el('div', 'text-align:center;font-weight:700;font-size:13.5px;color:#0f766e;border-bottom:1px solid #5eead4;padding-bottom:5px;', isTt ? '✦ KHỞI KIẾP ĐỊNH MỆNH · CHỌN TIÊN THIÊN KHÍ VẬN' : (isFull ? '🌿 ĐÃ ĐỦ 10 KHÍ VẬN · CHỌN ĐỔI HẬU THIÊN' : '🌿 ĐỘT PHÁ CẢM NGỘ · CHỌN HẬU THIÊN KHÍ VẬN')));
    if (isFull && htNow.length) {
      var selRep = el('select', 'width:100%;padding:6px;border:1.5px solid #d97706;border-radius:5px;background:#fffbeb;font-weight:700;font-size:11px;color:#92400e;');
      htNow.forEach(function (h, i) { var o = el('option', '', '🔄 Thay thế #' + (i + 1) + ': ' + h.ten); o.value = String(i); selRep.append(o); });
      selRep.onchange = function () { repIdx = Number(selRep.value) || 0; };
      box.append(selRep);
    }
            var listWrap = el('div', 'display:grid;gap:7px;');
    var veCards = function () {
      listWrap.innerHTML = '';
      var rLive = safe(function () { return TT.state().run; }, run), dLive = getData(rLive);
      var curIds = isTt ? (dLive.pendingTienThien || new Array()) : (dLive.pendingHauThien || new Array());
      var curCands = curIds.map(function (id) { return KHI_VAN.find(function (x) { return x.id === id; }); }).filter(Boolean);
      curCands.forEach(function (kv) {
        var tr = KV_TIER[kv.tier] || KV_TIER.thanh, card = el('div', 'padding:7px 8px;border:1.5px solid ' + tr.vien + ';border-left:4px solid ' + tr.vien + ';border-radius:6px;background:' + tr.nen + ';display:grid;gap:4px;');
        if (tr.cls) card.className = tr.cls;
        card.append(el('div', 'font-weight:700;font-size:12.5px;color:' + tr.mau + ';', '★ ' + kv.ten + ' [' + tr.ten + ']'), el('div', 'font-size:10.5px;color:#f8fafc;', kv.moTa),
          btn(isTt ? '✦ Chốt Mệnh Cách Này' : (isFull ? '🔄 Chọn & Thay Thế' : '✦ Lĩnh Ngộ Khí Vận Này'), function () {
            ov.remove(); TT.game.modAction(MOD_ID, isTt ? 'dh_chon_tt_kv' : 'dh_chon_ht_kv', { kvId: kv.id, repIdx: repIdx }); safe(onDone);
          }, true));
        listWrap.append(card);
      });
    };
    veCards(); box.append(listWrap);
    var fRow = el('div', 'display:grid;grid-template-columns:1fr;gap:6px;');
        if (isTt) fRow.append(btn('🎲 Nghịch Thiên Cải Mệnh (Roll Lại Free Vô Hạn)', function () { TT.game.modAction(MOD_ID, 'dh_quay_kv', { silent: true }); setTimeout(veCards, 30); }, false));
    else fRow.append(btn('✕ Bỏ Qua Đợt Này', function () { ov.remove(); TT.game.modAction(MOD_ID, 'dh_chon_ht_kv', { skip: true }); safe(onDone); }, false));
    box.append(fRow); ov.append(box); document.body.appendChild(ov);
  }
  // --- [KHỐI 4/11] ---

    function registerBanNguyenActions(mod) {
        mod.addAction('dh_quay_kv', function (ctx, p) {
      var run = ctx.run, d = getData(run); if (!run || !run.nhanVat) return 'khong_tick';
      if (d.tienThienLocked) { toast('🔒 Tiên Thiên Khí Vận đã định mệnh, không thể cải mệnh thêm trong kiếp này!'); return 'khong_tick'; }
      var pool = rollPool5Kv(new Array(), true);
      d.pendingTienThien = pool.map(function (x) { return x.id; });
      if (pool[0]) { d.kvList = new Array(pool[0].id); d.kvId = pool[0].id; }
      if (!(p && p.silent)) toast('🎲 Đã xoay chuyển thiên cơ, xuất hiện 5 lựa chọn Tiên Thiên mới!');
      return 'khong_tick';
    });
    mod.addAction('dh_chon_tt_kv', function (ctx, p) {
      var run = ctx.run, d = getData(run), kvId = p && p.kvId;
      if (!run || !run.nhanVat || d.tienThienLocked || !kvId) return 'khong_tick';
      var seed = (run.seed || 'default') + ((run.kiep > 1) ? ('_k' + run.kiep) : '');
      delete d.pendingTienThien; d.tienThienLocked = true;
      if (!CFG.kvBySeed) CFG.kvBySeed = {};
      CFG.kvBySeed[seed] = kvId; saveCfg(); applyKhiVanEffect(run, kvId, true);
      var kv = KHI_VAN.find(function (x) { return x.id === kvId; });
      toast('✦ Đã chốt Tiên Thiên Khí Vận: ' + ((kv && kv.ten) || kvId) + '!'); return 'khong_tick';
    });
    mod.addAction('dh_chon_ht_kv', function (ctx, p) {
      var run = ctx.run, d = getData(run); if (!run || !run.nhanVat) return 'khong_tick';
      delete d.pendingHauThien;
      if (p && p.skip) { toast('🍃 Đã bỏ qua cơ duyên khí vận lần này.'); return 'khong_tick'; }
      var kvMoi = p && p.kvId && KHI_VAN.find(function (x) { return x.id === p.kvId && x.tier !== 'tien'; });
      if (!kvMoi || getKvList(run).some(function (x) { return x.id === kvMoi.id; })) return 'khong_tick';
      if (d.kvList.length >= 10) {
        var rIdx = Math.max(1, Math.min(9, (Number(p.repIdx) || 0) + 1));
        var oldKv = KHI_VAN.find(function (x) { return x.id === d.kvList[rIdx]; });
        d.kvList[rIdx] = kvMoi.id; applyKhiVanEffect(run);
        toast('🔄 Đã đổi [' + ((oldKv && oldKv.ten) || 'Cũ') + '] → [' + kvMoi.ten + ']!');
      } else {
        d.kvList.push(kvMoi.id); applyKhiVanEffect(run);
        toast('✨ Lĩnh ngộ Hậu Thiên Khí Vận (' + d.kvList.length + '/10): ' + kvMoi.ten + '!');
      }
      return 'khong_tick';
    });
    mod.addAction('dh_them_kv_ht', function (ctx, args) {
      var run = ctx.run, d = getData(run), list = getKvList(run);
      if (!run || !run.nhanVat) return 'khong_tick';
      if (args && args.openPicker) {
        var pool = rollPool5Kv(list.map(function (x) { return x.id; }), false);
        if (pool.length) { d.pendingHauThien = pool.map(function (x) { return x.id; }); setTimeout(function () { moBangChon5KhiVan(run, 'hau_thien'); }, 180); }
        return 'khong_tick';
      }
      if (list.length >= 10) return 'khong_tick';
      var kvMoi = (args && args.kvId) ? KHI_VAN.find(function (x) { return x.id === args.kvId && x.tier !== 'tien'; }) : rollKhiVan(list.map(function (x) { return x.id; }), 0, false);
      if (!kvMoi || list.some(function (x) { return x.id === kvMoi.id; })) return 'khong_tick';
      d.kvList.push(kvMoi.id); applyKhiVanEffect(run);
      toast('✨ Lĩnh ngộ khí vận mới (' + d.kvList.length + '/10): ' + kvMoi.ten + ' (' + (KV_TIER[kvMoi.tier] || KV_TIER.thanh).ten + ')!');
      return 'khong_tick';
    });
  }
  function registerTienIchActions(mod) {
    mod.addAction('dh_doi_kv', function (ctx, p) { applyKhiVanEffect(ctx.run, p && p.kvId, true); return 'khong_tick'; });
        mod.addAction('dh_doi_tc', function (ctx, p) {
      var nv = ctx.run && ctx.run.nhanVat; if (!nv) return 'khong_tick';
      if (p.theChatId === TC_HON_DON && !isHonDonLc(nv.linhCan)) { toast('🔒 Cần thức tỉnh Hỗn Độn Linh Căn trước khi dung hợp Hỗn Độn Thần Thể!'); return 'khong_tick'; }
      nv.theChat = p.theChatId; refreshMeridians(ctx); return 'khong_tick';
    });
      function capNguHanhBao(ctx) {
      var r = ctx && ctx.run, nv = r && r.nhanVat, lc = nv && nv.linhCan, d = getData(r);
      if (!nv || !lc || (lc.pham !== 'thien' && lc.pham !== 'bien_di') || !Array.isArray(lc.he) || lc.he.length !== 1) return;
      var h = lc.he[0], pair = NH_PAIR[h], got = new Array();
      if (!pair) return;
      pair.forEach(function (k) {
        var id = TB_ID_MAP[k], o = d.tb[k];
        if (!o || o.lost || hasMaBao(nv, id)) return;
        dhGiveItem(ctx, id, 1);
        got.push(TB_TEN[k]);
      });
      if (got.length) toast('✦ ' + (lc.pham === 'bien_di' ? 'Biến Dị Linh Căn' : 'Thiên Linh Căn') + ' cảm ứng! Nhận Trấn Đạo Bảo: ' + got.join(' & ') + '!');
    }
    mod.addAction('dh_nhan_ngu_hanh', function (ctx) { capNguHanhBao(ctx); return 'khong_tick'; });
    mod.addAction('dh_doi_lc', function (ctx, p) {
      var nv = ctx.run && ctx.run.nhanVat; if (!nv) return 'khong_tick';
      var laHd = p.pham === LC_HD_PHAM || p.pham === 'hon_don';
      var pham = laHd ? LC_HD_PHAM : (p.pham || 'thien'), he = laHd ? rollHonDonHe() : ((pham === 'vo' || !Array.isArray(p.he) || !p.he.length) ? (pham === 'vo' ? new Array() : new Array('kim')) : p.he.slice());
      nv.linhCan = { pham: pham, he: he }; refreshMeridians(ctx);
      if (laHd) toast('🌀 Thức tỉnh Hỗn Độn Linh Căn (' + he.length + ' hệ): ' + he.join(', ').toUpperCase() + '!');
      else capNguHanhBao(ctx);
      return 'khong_tick';
    });
    mod.addAction('dh_mo_tui', function (ctx) {
      var nv = ctx.run && ctx.run.nhanVat; if (!nv) return 'khong_tick';
      var cur = Math.min(450, Math.max(0, Number(nv.oTuiThem) || 0));
      if (cur >= 450) { toast('📦 Túi đồ đã đạt giới hạn 500 ô!'); return 'khong_tick'; }
      nv.oTuiThem = Math.min(450, cur + 100); nv.sucChuaThem = nv.oTuiThem;
      toast('📦 Đã mở rộng túi đồ lên ' + (50 + nv.oTuiThem) + ' ô!'); return 'khong_tick';
    });
        mod.addAction('dh_pha_chuong', function (ctx) {
      var nv = ctx.run && ctx.run.nhanVat; if (!nv) return 'khong_tick';
      var ob = TT.core['progress/obstacle'], cc = TT.core['character/character'];
      if (!ob || !cc || typeof ob.breakObstacle !== 'function' || typeof cc.activeObstacle !== 'function') { toast('Game bản này chưa hỗ trợ phá chướng qua mod.'); return 'khong_tick'; }
      if (nv.pendingEnlightenment) { toast('Chướng đã tan, hãy chọn một ngộ.'); return 'khong_tick'; }
      var id = cc.activeObstacle(nv);
      if (!id) { toast(nv.obstacle ? 'Chướng chưa chặn đường: chạm vách bình cảnh mới phá được.' : 'Đạo tâm thông suốt, chưa có chướng nào.'); return 'khong_tick'; }
      if (!ob.breakObstacle(ctx, id)) { toast('Chướng chưa chịu tan.'); return 'khong_tick'; }
      toast('✨ Chướng tan, trong lòng sáng ra một lối ngộ. Hãy chọn ngộ!'); return 'khong_tick';
    });
    mod.addAction('dh_chon_ngo', function (ctx, p) {
      var nv = ctx.run && ctx.run.nhanVat, ob = TT.core['progress/obstacle'], idx = Math.floor(Number(p && p.idx));
      if (!nv || !ob || typeof ob.chooseEnlightenment !== 'function') return 'khong_tick';
      if (!nv.pendingEnlightenment || !(idx >= 0 && idx <= 2)) { toast('Chưa có ngộ nào chờ chọn.'); return 'khong_tick'; }
      var msg = ob.chooseEnlightenment(ctx, idx);
      if (typeof msg === 'string') { toast('⚠ ' + msg); return 'khong_tick'; }
      safe(function () {
        var ls = ob.enlightenmentList(nv, ctx.content), last = ls[ls.length - 1];
        toast('✨ Phá ' + last.obstacle + ' · Ngộ: ' + last.ten + ' (' + ob.enlightenmentText(last.key, last.value) + ')');
      });
      return 'khong_tick';
    });
                function fxThienUy3D(tenD) {
      ensureKvFxCss(); if (!document.body) return;
      var old = document.getElementById('td-dh-3d-fx'); if (old) old.remove();
      var stg = el('div', 'background:radial-gradient(circle at 50% 35%,rgba(250,204,21,.28),rgba(9,13,22,.78));');
      stg.id = 'td-dh-3d-fx'; stg.className = 'td-dh-3d-stage';
      var ring = el('div', 'position:absolute;left:50%;top:18%;width:260px;height:260px;margin-left:-130px;border-radius:50%;border:4px double #fde047;box-shadow:0 0 30px #f59e0b;animation:tdDh3dSpin .7s linear infinite;');
      var bolt = el('div', 'position:absolute;left:50%;top:10%;width:180px;height:70vh;animation:tdDh3dBolt .55s ease-out forwards;');
      bolt.innerHTML = '<svg viewBox="0 0 140 260" style="width:100%;height:100%;filter:drop-shadow(0 0 18px #fde047);"><polygon points="76,0 28,118 64,118 22,260 112,124 72,124 106,0" fill="#fde047" stroke="#fff" stroke-width="2.5"/></svg>';
      var lbl = el('div', 'position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);padding:8px 14px;border-radius:8px;background:rgba(15,23,42,.92);border:2px solid #fbbf24;color:#fef08a;font-family:"Noto Serif",Georgia,serif;font-weight:700;font-size:13px;text-align:center;box-shadow:0 0 20px rgba(245,158,11,.8);', '⚡ THIÊN UY GIÁNG THẾ · ' + tenD.toUpperCase() + ' KINH HÃI THÁO CHẠY!');
      stg.append(ring, bolt, lbl); document.body.appendChild(stg);
      setTimeout(function () { stg.remove(); }, 780);
    }
        function fxThienLuan3D(tenD) {
      ensureKvFxCss(); if (!document.body) return;
      var old = document.getElementById('td-dh-3d-fx'); if (old) old.remove();
      var gid = 'shI' + Math.floor(Math.random() * 9999);
      var stg = el('div', 'display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(127,29,29,.48),rgba(9,13,22,.88) 78%);');
      stg.id = 'td-dh-3d-fx'; stg.className = 'td-dh-3d-stage';
      var card = el('div', 'padding:16px 20px;border-radius:16px;background:radial-gradient(circle at 50% 45%,#450a0a,#090d16);border:2px solid #ef4444;display:grid;justify-items:center;gap:8px;animation:tdShEye3d 1.15s cubic-bezier(.22,1,.36,1) forwards,tdShPulse .55s ease-in-out 2;');
      card.innerHTML = '<svg viewBox="0 0 140 84" style="width:156px;height:94px;filter:drop-shadow(0 0 16px #ef4444);"><defs><radialGradient id="' + gid + '" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#450a0a"/><stop offset="45%" stop-color="#dc2626"/><stop offset="85%" stop-color="#991b1b"/><stop offset="100%" stop-color="#1f0505"/></radialGradient></defs><path d="M6 42 Q70 -14 134 42 Q70 98 6 42 Z" fill="#090d16" stroke="#f87171" stroke-width="3.2"/><circle cx="70" cy="42" r="29" fill="url(#' + gid + ')" stroke="#450a0a" stroke-width="2"/><g style="transform-origin:70px 42px;animation:tdShTomoeSpin 1.1s cubic-bezier(.3,0,.2,1) forwards;"><circle cx="70" cy="42" r="18" fill="none" stroke="#090d16" stroke-width="1.6" stroke-opacity=".75"/><g transform="translate(70,24)"><circle r="3.4" fill="#090d16"/><path d="M0,-3.4 Q6,-2 4,4 Q1,1 0,2 Z" fill="#090d16"/></g><g transform="rotate(120 70 42) translate(70,24)"><circle r="3.4" fill="#090d16"/><path d="M0,-3.4 Q6,-2 4,4 Q1,1 0,2 Z" fill="#090d16"/></g><g transform="rotate(240 70 42) translate(70,24)"><circle r="3.4" fill="#090d16"/><path d="M0,-3.4 Q6,-2 4,4 Q1,1 0,2 Z" fill="#090d16"/></g></g><g style="transform-origin:70px 42px;animation:tdShMangekyou 1.1s ease-out forwards;"><path d="M70,15 C79,28 79,56 70,69 C61,56 61,28 70,15 Z" fill="#090d16" opacity=".88"/><path d="M70,15 C79,28 79,56 70,69 C61,56 61,28 70,15 Z" fill="#090d16" opacity=".88" transform="rotate(60 70 42)"/><path d="M70,15 C79,28 79,56 70,69 C61,56 61,28 70,15 Z" fill="#090d16" opacity=".88" transform="rotate(120 70 42)"/></g><circle cx="70" cy="42" r="6.5" fill="#090d16" stroke="#ef4444" stroke-width="1.5"/><circle cx="62" cy="34" r="2.6" fill="#fff" opacity=".85"/></svg><div style="font-family:\'Noto Serif\',Georgia,serif;font-weight:700;font-size:12.5px;color:#fecaca;text-shadow:0 0 8px #ef4444;letter-spacing:.5px;">👁️ THIÊN LUÂN CHI NHÃN · SAO CHÉP [' + tenD + ']</div>';
      stg.append(card); document.body.appendChild(stg);
      setTimeout(function () { stg.remove(); }, 1180);
    }
    mod.addAction('dh_thien_uy', function (ctx) {
      var run = ctx.run, tran = run && run.tran; if (!tran) return 'khong_tick';
      var d0 = Array.isArray(tran.dich) ? tran.dich.slice().shift() : null, tenD = (d0 && d0.ten) || 'kẻ địch';
      fxThienUy3D(tenD);
      safe(function () { TT.core['combat/combat'].finishCombat(ctx, tran.req || tran, { enemyFled: true }); });
      run.tran = null; run.truyDuoi = null; run.active = null;
      toast('⚡ Thiên Uy bộc phát, chấn nhiếp ' + tenD + ' kinh hãi tháo chạy!'); return 'khong_tick';
    });
    mod.addAction('dh_thien_luan', function (ctx, p, h) {
      var nv = ctx.run && ctx.run.nhanVat, tran = ctx.run && ctx.run.tran;
      if (!nv || !tran || !Array.isArray(tran.dich) || !tran.dich.length) return 'khong_tick';
      if (tran._dhThienLuan) { toast('👁️ Thiên Luân Chi Nhãn đã dùng trong trận này!'); return 'khong_tick'; }
      var dich = tran.dich.find(function (u) { return u && u.ma === tran.mucTieu && u.khiHuyet > 0; }) || tran.dich.slice().shift();
      tran._dhThienLuan = true; fxThienLuan3D(dich.ten || 'Địch');
      var yDinh = (dich.chieu || new Array()).find(function (c) { return c && c.id === dich.yDinh; });
      var msg = '👁️ Soi [' + (dich.ten || 'Địch') + ']: HP ' + Math.round(dich.khiHuyet || 0) + '/' + Math.round(dich.khiHuyetToiDa || 0) + (yDinh ? (' · Sắp tung: [' + yDinh.ten + ']') : '');
            var gPool = (dich.gear || new Array()).filter(function (id) { return id && !(nv.tuiDo && Reflect.get(nv.tuiDo, id)); });
      if (gPool.length) { var gid = gPool.slice(Math.floor(h.random() * gPool.length)).shift(), gdf = TT.content && TT.content.items && TT.content.items.get(gid); dhGiveItem(ctx, gid, 1); msg += ' · Đoạt: [' + ((gdf && gdf.ten) || gid) + ']!'; }
      var cPool = (dich.chieu || new Array()).filter(function (c) { return c && c.ten && !(tran.ta && Array.isArray(tran.ta.chieu) && tran.ta.chieu.some(function (x) { return x && x.id === 'dh_tl_' + c.id; })); });
      if (cPool.length && tran.ta && Array.isArray(tran.ta.chieu)) { var chon = cPool.slice(Math.floor(h.random() * cPool.length)).shift(); tran.ta.chieu.push(Object.assign({}, chon, { id: 'dh_tl_' + chon.id, ten: '👁 ' + chon.ten, phi: Math.max(1, Math.round(chon.phi || 1)) })); msg += ' · Học lỏm [' + chon.ten + ']!'; }
      toast(msg); return 'khong_tick';
    });
  }
    // --- [KHỐI 5/11] ---
    function isMaBaoEquipped(nv, itemId) {
    var manh = (nv && nv.kinhMach && nv.kinhMach.manh) || [];
    return manh.some(function (m) { return m && m.item === itemId; });
  }
  function hasMaBao(nv, itemId) {
    if (!nv) return false;
    if (nv.tuiDo && nv.tuiDo[itemId] > 0) return true;
    return isMaBaoEquipped(nv, itemId);
  }
        function registerBaoVatLinhThuActions(mod) {
    mod.addAction('dh_nhan_ma_bao', function (ctx, p) {
      var nv = ctx.run && ctx.run.nhanVat, d = getData(ctx.run); if (!nv) return 'khong_tick';
            if (!d.tbSeen) d.tbSeen = {};
            var isRevive = Boolean(p && p.revive), allKeys = new Array('kiem', 'giap', 'cp');
      var keys = (p && p.all) ? allKeys : (p && p.key ? new Array(p.key) : new Array()), mapId = { kiem: KIEM_ID, giap: GIAP_ID, cp: CP_ID };
      if (!keys.length) {
        var chuaCo = allKeys.filter(function (k) { return !hasMaBao(nv, mapId[k]) && (isRevive || !d.tbSeen[k]); });
        if (chuaCo.length) keys = new Array(chuaCo[Math.floor(Math.random() * chuaCo.length)]);
      }
      var nhan = new Array();
      keys.forEach(function (k) {
        var id = mapId[k], o = d.tb[k]; if (!id || !o || (!isRevive && d.tbSeen[k])) return;
        if (o.lost && !isRevive) return;
        if (o.lost) o.lost = false;
        d.tbSeen[k] = true;
        if (!hasMaBao(nv, id)) {
          dhGiveItem(ctx, id, 1);
          nhan.push(TB_TEN[k]);
        }
      });
      if (nhan.length) { ghiVanPhongLuanHoi(ctx.run, 'Huyết sát giao cảm, ' + nhan.join(', ') + ' tự động nhận chủ.', 3); toast('🩸 Ma Bảo nhận chủ: ' + nhan.join(', ') + '!'); }
      return 'khong_tick';
    });
    mod.addAction('dh_tich_luy_tb', function (ctx, p) {
      var nv = ctx.run && ctx.run.nhanVat, d = getData(ctx.run), gain = Number(p && p.gain) || 0, tm = Number(nv && nv.chiSo && nv.chiSo.tam_ma) || 0;
      if (!nv || gain <= 0) return 'khong_tick';
      var msgs = [];
      [['kiem', KIEM_ID], ['giap', GIAP_ID], ['cp', CP_ID]].forEach(function (x) {
        var o = d.tb[x[0]];
        if (isMaBaoEquipped(nv, x[1]) && o && !o.lost && o.pham < 8 && o.exp < 100 && tm >= reqTamMaTb(o.pham)) {
          o.exp = Math.min(100, o.exp + gain); msgs.push(TB_TEN[x[0]] + ' (+' + gain + '% → ' + o.exp + '%)');
        }
      });
      if (msgs.length) toast('🩸 Ma Bảo hấp huyết: ' + msgs.join(' · ')); return 'khong_tick';
    });
        function getMainRealHp(ctx) {
      var r = ctx.run, nv = r && r.nhanVat, cc = TT.core && TT.core['character/character'], stp = TT.core && TT.core['combat/setup'];
      var base = (stp && typeof stp.playerMaxHp === 'function') ? Number(stp.playerMaxHp(nv, ctx.content)) : ((cc && typeof cc.khiHuyetToiDa === 'function') ? Number(cc.khiHuyetToiDa(nv, ctx.content)) : Number((nv && (nv.khiHuyetToiDa || nv.khiHuyet)) || 120));
      var maxHp = Math.max(100, Math.round((base || 120) * getKvList(r).reduce(function (a, x) { return a * (x.hpMul || 1); }, 1) + ((nv && nv.theChat) === TC_HON_DON ? 350 : 0)));
      var curHp = Math.max(1, Math.round(maxHp * Math.max(0.25, 1 - (Number(nv && nv.thuongThe) || 0) * 0.2)));
      return { hp: curHp, maxHp: maxHp };
    }
        function findBagTribulationItems(ctx) {
      var nv = ctx.run && ctx.run.nhanVat, bag = getTongBag(ctx.run, nv), mp = ctx.content && ctx.content.items;
      var keys = Object.keys(bag).filter(function (k) { return bag[k] > 0 && mp && mp.get(k); });
      var tbList = keys.map(function (k) { return mp.get(k); }).filter(function (it) { return it && it.loai === 'tran_ban'; }).sort(function (a, b) { return ((a.tran_phap && a.tran_phap.kieu === 'phong_ho') ? -1 : 0) - ((b.tran_phap && b.tran_phap.kieu === 'phong_ho') ? -1 : 0) || (b.pham_cap || 1) - (a.pham_cap || 1); });
      var danList = keys.map(function (k) { return mp.get(k); }).filter(function (it) { return it && it.loai === 'dan_duoc' && ((Array.isArray(it.dung) && it.dung.some(function (ef) { return ef && ef.heal; })) || (it.hoi_phuc && it.hoi_phuc.khi_huyet) || it.khi_huyet); }).sort(function (a, b) { return (b.pham_cap || 1) - (a.pham_cap || 1); });
      return { tb: tbList[0] || null, dan: danList[0] || null };
    }
    function ghiVanPhongLuanHoi(run, ten, muc) {
      if (!run) return;
      if (Array.isArray(run.dauMoc)) run.dauMoc.push({ loai: 'ky_luc', tuoi: Math.floor((run.nhanVat && run.nhanVat.tuoi) || 18), ten: ten, muc: muc || 3 });
      if (Array.isArray(run.nhatKy)) run.nhatKy.push({ nam: run.nam || 1000, text: ten });
    }
    mod.addAction('dh_do_kiep_tb', function (ctx, p) {
      var r = ctx.run, d = getData(r), nv = r && r.nhanVat; if (!nv) return 'khong_tick';
      if (p.act === 'bat_dau') {
        var o = d.tb[p.key], laDao = isDaoBaoKey(p.key);
        if (!o || o.lost || o.pham >= 8 || o.exp < 100) return 'khong_tick';
        if (laDao) {
          var dtCur = Number(nv.chiSo && nv.chiSo.dao_tam) || 0, reqDt = reqDaoTamTb(o.pham);
          if (dtCur < reqDt) { toast('☯ Cần tối thiểu ' + reqDt + ' Đạo Tâm để trấn áp Tuế Nguyệt Lôi thăng ' + PHAM_NAMES[o.pham + 1] + '!'); return 'khong_tick'; }
        } else {
          var tmCur = Number(nv.chiSo && nv.chiSo.tam_ma) || 0, reqTm = reqTamMaTb(o.pham);
          if (tmCur < reqTm) { toast('🩸 Cần tối thiểu ' + reqTm + ' Tâm Ma để trấn áp thiên kiếp thăng ' + PHAM_NAMES[o.pham + 1] + '!'); return 'khong_tick'; }
        }
        var pm = o.pham + 1, real = getMainRealHp(ctx), ccCut = Math.min(0.25, (Number(nv.chiSo && nv.chiSo.can_cot) || 0) * 0.004);
        var dmg = Math.round(real.maxHp * (0.2 + pm * 0.032) * (1 - ccCut));
        d.doKiep = { key: p.key, laDao: laDao, ten: TB_TEN[p.key], phamMoi: pm, dao: 1, hp: real.hp, maxHp: real.maxHp, dmg: new Array(dmg, Math.round(dmg * 1.32), Math.round(dmg * 1.75)), tranCut: 0, tranTen: '', dan: 0, dotTho: false, log: new Array('⚡ Thiên kiếp giáng thế! Khí huyết thật: ' + num(real.hp) + '/' + num(real.maxHp) + '.') };
            } else if (d.doKiep) {
        var dk = d.doKiep, bagIt = findBagTribulationItems(ctx);
        if (p.act === 'tran' && !dk.tranCut && bagIt.tb) { truVatPhamLienThong(r, nv, bagIt.tb.id, 1); dk.tranCut = Math.min(0.45, 0.14 + (bagIt.tb.pham_cap || 1) * 0.05); dk.tranTen = bagIt.tb.ten; dk.log.push('🛡 Bày [' + bagIt.tb.ten + '] hộ pháp (-' + Math.round(dk.tranCut * 100) + '% sát thương lôi kiếp).'); }
        else if (p.act === 'dan' && dk.dan < 2 && bagIt.dan) { truVatPhamLienThong(r, nv, bagIt.dan.id, 1); var hVal = Math.max(Math.round(dk.maxHp * (0.18 + (bagIt.dan.pham_cap || 1) * 0.04)), Number((bagIt.dan.hoi_phuc && bagIt.dan.hoi_phuc.khi_huyet) || bagIt.dan.khi_huyet || 0)); dk.dan++; dk.hp = Math.min(dk.maxHp, dk.hp + hVal); dk.log.push('💊 Nuốt [' + bagIt.dan.ten + '] (+' + num(hVal) + ' khí huyết).'); }
        else if (p.act === 'dot_tho' && !dk.dotTho) { var tm = dk.phamMoi * 5; nv.lifespanLost = (Number(nv.lifespanLost) || 0) + tm; dk.dotTho = true; dk.log.push('🔥 Thiêu đốt ' + tm + ' năm thọ nguyên (-35% sát thương đạo kế)!'); }
                else if (p.act === 'rut_lui' && dk.dao >= 2) { nv.tuVi = Math.floor((Number(nv.tuVi) || 0) * 0.6); nv.thuongThe = Math.min(3, (Number(nv.thuongThe) || 0) + 1); if (nv.chiSo) nv.chiSo.tam_ma = (Number(nv.chiSo.tam_ma) || 0) + 5; d.tb[dk.key].exp = 70; d.doKiep = null; ghiVanPhongLuanHoi(r, 'Cưỡng ép thu công trước đạo lôi kiếp thứ ' + dk.dao + ' của ' + dk.ten + ', giữ được tính mạng nhưng đạo cơ chấn động.', 3); toast('🏃 Cưỡng ép thu công rút lui! Giữ mạng & bảo toàn ma bảo (-40% tu vi, +1 thương thế, +5 Tâm Ma).'); }
        else if (p.act === 'don_loi') {
          var st = Math.round((dk.dmg[dk.dao - 1] || 100) * (1 - dk.tranCut) * (dk.dotTho ? 0.65 : 1));
          dk.dotTho = false; dk.hp -= st; dk.log.push('⚡ Đạo Lôi Kiếp ' + dk.dao + '/3 giáng xuống, chịu ' + num(st) + ' sát thương!');
                    if (dk.hp <= 0) {
            var phamHienTai = d.tb[dk.key].pham || 1, ttCur = Number(nv.thuongThe) || 0, roll = Math.random();
            var idVo = TB_ID_MAP[dk.key];
            if (idVo && nv.tuiDo && nv.tuiDo[idVo]) delete nv.tuiDo[idVo];
            if (idVo && nv.kinhMach && Array.isArray(nv.kinhMach.manh)) {
              nv.kinhMach.manh = nv.kinhMach.manh.filter(function (m) { return !m || m.item !== idVo; });
            }
            d.tb[dk.key].lost = true; d.tb[dk.key].exp = 0; d.tb[dk.key].plus = 0; d.doKiep = null;
            var coTheChet = ttCur > 0 || dk.phamMoi >= 6;
            var risk = ttCur >= 3 ? 1 : Math.min(0.85, 0.2 + dk.phamMoi * 0.06 + ttCur * 0.2 - ((Number(nv.chiSo && nv.chiSo.can_cot) || 0) * 0.006));
                        if (coTheChet && roll < risk) {
              fxVoBaoVat(dk.key, 'dao_tieu');
              ghiLuanHoiSlot(r, dk.key, phamHienTai); ghiVanPhongLuanHoi(r, 'Thân tử đạo tiêu dưới lôi kiếp, giọt tinh huyết cuối cùng dung nhập ' + dk.ten + ', kết thành Huyết Hồn Luân Hồi Ấn.', 4);
              r.deathCause = 'dot_pha'; nv.lifespanLost = (Number(nv.lifespanLost) || 0) + 99999; toast('💀 Thân Tử Đạo Tiêu dưới lôi kiếp! Tinh huyết dung nhập ' + dk.ten + ', kết thành Luân Hồi Ấn!');
            } else if (roll < 0.25 && dk.phamMoi >= 3) {
              fxVoBaoVat(dk.key, 'tau_hoa');
              nv.thuongThe = Math.max(ttCur, 2); nv.tuVi = 0; if (nv.chiSo) nv.chiSo.can_cot = Math.max(0, (Number(nv.chiSo.can_cot) || 0) - 3);
              ghiVanPhongLuanHoi(r, 'Độ kiếp ' + dk.ten + ' thất bại, tẩu hỏa nhập ma dẫn tới trọng thương.', 3); toast('💥 Độ kiếp thất bại! Tẩu hỏa nhập ma — Trọng thương (mất sạch tu vi, -3 Căn cốt)!');
            } else if (roll < 0.65) {
              fxVoBaoVat(dk.key, 'chan_tac');
              nv.thuongThe = Math.max(ttCur, 1); nv.tuVi = Math.floor((Number(nv.tuVi) || 0) * 0.5);
              ghiVanPhongLuanHoi(r, 'Độ kiếp ' + dk.ten + ' thất bại, kinh mạch chấn động dẫn tới bị thương.', 2); toast('💥 Độ kiếp thất bại! Kinh mạch chấn tắc — Bị thương (-50% tu vi)!');
            } else {
              fxVoBaoVat(dk.key, 'hao_ton');
              nv.tuVi = Math.floor((Number(nv.tuVi) || 0) * 0.75);
              ghiVanPhongLuanHoi(r, 'Độ kiếp ' + dk.ten + ' thất bại, khí huyết hao tổn nhẹ.', 2); toast('💥 Độ kiếp thất bại! Khí huyết hao tổn (-25% tu vi)!');
            }
          }
                    else if (dk.dao >= 3) {
            d.tb[dk.key].pham = dk.phamMoi; d.tb[dk.key].exp = 0; d.doKiep = null;
            if (nv.chiSo) { if (dk.laDao) nv.chiSo.dao_tam = (Number(nv.chiSo.dao_tam) || 0) + 2; else nv.chiSo.tam_ma = (Number(nv.chiSo.tam_ma) || 0) + 5; }
            var datTien = dk.phamMoi >= 6; if (datTien) ghiLuanHoiSlot(r, dk.key, dk.phamMoi);
            if (dk.laDao) fxThangPhamDaoBao(dk.key, dk.phamMoi); else fxThangPhamMaBao(dk.key, dk.phamMoi);
            ghiVanPhongLuanHoi(r, 'Vượt qua tam đạo lôi kiếp, luyện thành ' + dk.ten + ' (' + PHAM_NAMES[dk.phamMoi] + ').', 4);
            toast('🎉 Độ kiếp thành công! ' + dk.ten + ' thăng lên ' + PHAM_NAMES[dk.phamMoi] + (dk.laDao ? ' (+2 Đạo Tâm)' : ' (+5 Tâm Ma)') + (datTien ? ' & tự động khắc Luân Hồi Ấn!' : '!'));
          } else dk.dao++;
        }
      }
      return 'khong_tick';
    });
    function ghiLuanHoiSlot(run, key, pham) {
      var r = run || safe(function () { return TT.state().run; }, null); if (!r) return;
      var curSeed = String(r.seed || '') + '_k' + (r.kiep || 1);
      var lh = safe(function () { return JSON.parse(localStorage.getItem(LS_LUAN_HOI) || '{}'); }, {});
      if (lh.seed && lh.seed !== curSeed) lh = {};
      lh.seed = curSeed;
      lh[key] = { pham: Math.max(Number(lh[key] && lh[key].pham) || 1, Number(pham) || 1) };
      try { localStorage.setItem(LS_LUAN_HOI, JSON.stringify(lh)); } catch (_) {}
    }
    mod.addAction('dh_luan_hoi_tb', function (ctx, p) {
      var d = getData(ctx.run), nv = ctx.run && ctx.run.nhanVat; if (!nv) return 'khong_tick';
    var curSeed = String(ctx.run.seed || '') + '_k' + (ctx.run.kiep || 1), pairs = MA_BAO_KEYS.concat(DAO_BAO_KEYS, NH_BAO_KEYS).map(function (k) { return new Array(k, TB_ID_MAP[k]); });
      if (p.act === 'an_ky') {
        var o = d.tb[p.key]; if (!o || o.lost || (o.pham || 1) < 6) { toast('☯ Cần ôn dưỡng Ma Bảo đạt Tiên Phẩm trở lên mới có thể chủ động khắc Luân Hồi Ấn!'); return 'khong_tick'; }
        ghiLuanHoiSlot(ctx.run, p.key, o.pham); toast('☯ Đã khắc ấn ký ' + TB_TEN[p.key] + ' (' + PHAM_NAMES[o.pham] + ') vào Luân Hồi Ấn!');
      } else if (p.act === 'ke_thua') {
        var raw = safe(function () { return JSON.parse(localStorage.getItem(LS_LUAN_HOI) || 'null'); }, null);
        var coKt = raw && raw.seed && raw.seed !== curSeed;
        if (coKt) { try { localStorage.removeItem(LS_LUAN_HOI); } catch (_) {} }
                var kt = new Array(), manh = (nv.kinhMach && nv.kinhMach.manh) || new Array(), daDat = new Set(manh.map(function (m) { return m.item; }));
        if (!d.tbSeen) d.tbSeen = {};
        pairs.forEach(function (x) {
          var pCu = coKt ? (Number(raw[x[0]] && raw[x[0]].pham) || 0) : 0;
          if (pCu > 0) {
            var pM = Math.max(1, pCu - 1); d.tb[x[0]] = { pham: pM, exp: 0, lost: false }; d.tbSeen[x[0]] = true; kt.push(TB_TEN[x[0]] + ' [' + PHAM_NAMES[pM] + ']');
            if (!((nv.tuiDo && nv.tuiDo[x[1]] > 0) || daDat.has(x[1]))) dhGiveItem(ctx, x[1], 1);
          }
        });
                             if (kt.length) { ghiVanPhongLuanHoi(ctx.run, 'Linh quang xuyên phá u minh, ' + kt.join(', ') + ' từ tiền kiếp cảm ứng khí tức chủ nhân mà tái hiện nhân gian.', 3); toast('🌀 Luân Hồi Ấn hiển linh: Chí bảo tiền kiếp ' + kt.join(', ') + ' tái nhận chủ!'); }
      }
      return 'khong_tick';
    });
    mod.addAction('dh_son_hai_kinh', function (ctx) {
      var r = ctx.run, nv = r && r.nhanVat, tran = r && r.tran, d = getData(r), mp = ctx.content && ctx.content.items;
      if (!nv || !tran || !hasMaBao(nv, KINH_ID) || d.tb.kinh.lost) return 'khong_tick';
      if (tran._dhSonHaiUsed) { toast('🪞 Sơn Hải Đồng Kính đã chiếu mệnh trong trận này!'); return 'khong_tick'; }
      var dich = Array.isArray(tran.dich) ? tran.dich.find(function (u) { return u && u.khiHuyet > 0; }) : null;
      var pmKinh = d.tb.kinh.pham || 1, cgMe = Number(nv.canhGioi) || 0, cgDich = Number(dich && dich.canhGioi) || 0;
      var bag = nv.tuiDo || {}, bm = TT.core && TT.core['character/tui_do'];
      var cands = Object.keys(bag).filter(function (id) {
        var it = bag[id] > 0 && mp && mp.get(id);
        return it && (it.loai === 'dan_duoc' || it.loai === 'phu_luc') && (it.pham_cap || 1) <= Math.min(6, pmKinh + 1) && (!d.shCloned || !d.shCloned[id]);
      }).sort(function (a, b) { return ((mp.get(b).pham_cap || 1) - (mp.get(a).pham_cap || 1)); });
      var cIt = cands.length ? mp.get(cands[0]) : null, phiLt = cIt ? Math.pow(cIt.pham_cap || 1, 2) * 250 : (cgDich + 1) * 200;
      tran._dhSonHaiUsed = true;
      if ((nv.linhThach || 0) >= phiLt) nv.linhThach -= phiLt;
      else if (tran.ta && tran.ta.khiHuyetToiDa) { tran.ta.khiHuyet = Math.max(1, (tran.ta.khiHuyet || 0) - Math.round(tran.ta.khiHuyetToiDa * 0.18)); toast('🪞 Hết Linh thạch! Đồng Kính hút 18% Khí huyết thay thế!'); }
            if (cIt) {
        if (!d.shCloned) d.shCloned = {}; d.shCloned[cIt.id] = true;
        dhGiveItem(ctx, cIt.id, 1);
        toast('🪞 Sơn Hải Đồng Kính nhân bản: 1x [' + cIt.ten + '] (-' + num(phiLt) + ' LT)!');
      } else if (dich && dich.khiHuyet > 1) {
        var stChuan = Math.max(20, Math.round((dich.khiHuyetToiDa || 100) * (0.10 + pmKinh * 0.03)));
        dich.khiHuyet = Math.max(1, dich.khiHuyet - stChuan);
        toast('🪞 Sơn Hải Đồng Kính phản chiếu sát kiếp: Gây ' + num(stChuan) + ' sát thương chuẩn!');
      }
      var yr = Math.floor(r.nam || 1000);
      if (d.shExpYear !== yr) { d.shExpYear = yr; d.shExpCount = 0; }
      if (cgDich >= Math.max(0, cgMe - 1) && (d.shExpCount || 0) < 2 && d.tb.kinh.exp < 100) {
        d.shExpCount = (d.shExpCount || 0) + 1; d.tb.kinh.exp = Math.min(100, (d.tb.kinh.exp || 0) + 20);
        toast('✨ Sơn Hải Đồng Kính hấp thụ nhân quả (+20% linh tính → ' + d.tb.kinh.exp + '%)!');
      } else if (cgDich < Math.max(0, cgMe - 1)) toast('🍂 Yêu thú quá yếu, nhân quả mỏng manh, Đồng Kính không tăng linh tính!');
      return 'khong_tick';
    });
    mod.addAction('dh_caro_reward', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r), stg = Number(p && p.stage) || 0, key = p && p.key;
      if (!nv || stg < 1) return 'khong_tick';
      var mapId = { kiem: KIEM_ID, giap: GIAP_ID, cp: CP_ID }, bm = TT.core && TT.core['character/tui_do'];
      if (stg === 1) {
        nv.linhThach = (Number(nv.linhThach) || 0) + 150;
        if (nv.chiSo) nv.chiSo.ngo_tinh = (Number(nv.chiSo.ngo_tinh) || 0) + 1;
        toast('♟ Phá Ải 1 (Dễ): +150 Linh Thạch & +1 Ngộ Tính!');
      } else if (stg === 2) {
        nv.linhThach = (Number(nv.linhThach) || 0) + 350; nv.tuVi = Math.round((Number(nv.tuVi) || 0) * 1.2) + 30;
        if (nv.chiSo) nv.chiSo.than_thuc = (Number(nv.chiSo.than_thuc) || 0) + 1;
        toast('♟ Phá Ải 2 (Vừa): +350 Linh Thạch, +1 Thần Thức & +20% Tu Vi!');
      } else if (stg >= 3 && key && mapId[key]) {
        if (!d.tbSeen) d.tbSeen = {}; d.tbSeen[key] = true;
        if (d.tb && d.tb[key]) d.tb[key].lost = false;
                if (!hasMaBao(nv, mapId[key])) dhGiveItem(ctx, mapId[key], 1);
        ghiVanPhongLuanHoi(r, 'Phá giải tam trọng cổ kỳ trận, thu phục [' + TB_TEN[key] + '].', 4);
        toast('👑 Phá trọn Tam Trận (Khó): Thu phục [' + TB_TEN[key] + ']!');
      }
      return 'khong_tick';
    });
  }
  // --- [KHỐI 6/11] ---
      var HUYET_MACH_TEN = new Array('Phàm huyết', 'Linh huyết', 'Dị huyết', 'Chân huyết', 'Thần huyết', 'Thánh huyết');
  function ghiNhatKyLt(run, txt) {
    var d = getData(run); if (!Array.isArray(d.ltLogs)) d.ltLogs = new Array();
    d.ltLogs.unshift('Năm ' + Math.floor((run && run.nam) || 1000) + ': ' + txt);
    if (d.ltLogs.length > 40) d.ltLogs.length = 40;
  }
  function tuHocSkillManhNhat(run, fam) {
    var cd = TT && TT.content && TT.content.chieuDich; if (!cd || !fam) return '';
    if (!Array.isArray(fam.skills)) fam.skills = new Array();
    var all = typeof cd.values === 'function' ? Array.from(cd.values()) : Object.values(cd);
    var cand = all.filter(function (s) {
      if (!s || !s.id || fam.skills.indexOf(s.id) !== -1) return false;
      var hes = Array.isArray(s.he) ? s.he : new Array(s.he || 'vo_sac');
      return hes.indexOf('vo_sac') !== -1 || hes.indexOf(fam.element || 'vo_sac') !== -1;
    }).sort(function (a, b) { return (Number(b.uy) || 0) - (Number(a.uy) || 0); }).shift();
    if (!cand) return '';
    if (fam.skills.length < 4) { fam.skills.push(cand.id); fam.skillSlots = Math.max(Number(fam.skillSlots) || 1, fam.skills.length); }
    else { fam.skills.sort(function (x, y) { var dx = cd.get && cd.get(x), dy = cd.get && cd.get(y); return (Number(dx && dx.uy) || 0) - (Number(dy && dy.uy) || 0); }); if ((Number(cand.uy) || 0) <= (Number(cd.get && cd.get(fam.skills.slice().shift()) && cd.get(fam.skills.slice().shift()).uy) || 0)) return ''; fam.skills.shift(); fam.skills.push(cand.id); }
    return cand.ten || cand.id;
  }
    var GIAI_TEN = new Array('Nhất', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Lục', 'Thất', 'Bát', 'Cửu', 'Thập');
  var KY_TEN = new Array('Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đại viên mãn');
  function tenGiaiKyLt(f) { return (dhGet(GIAI_TEN, Number(f && f.realm) || 0) || 'Nhất') + ' giai ' + (dhGet(KY_TEN, Number(f && f.stage) || 0) || 'Sơ kỳ'); }
    function dongBoCanhGioiLt(run, fam, evs) {
    var nv = run && run.nhanVat, out = evs || new Array();
    var balF = dhGet(TT.core, 'balance/familiar'), grwF = dhGet(TT.core, 'familiar/growth') || dhGet(TT.core, 'familiar/index');
    var reqExp = function (rlm) { return Math.max(1, (balF && typeof balF.familiarStageExp === 'function') ? Number(balF.familiarStageExp(rlm)) : (12 + rlm * 30)); };
    for (var guard = 0; guard < 24; guard++) {
      var rlm = Number(fam.realm) || 0, stg = Number(fam.stage) || 0, need = reqExp(rlm);
      if (stg < 3) {
        if ((Number(fam.exp) || 0) < need) break;
        fam.exp -= need; fam.stage = stg + 1; out.push('tiến cảnh lên ' + tenGiaiKyLt(fam));
      } else if (rlm < (Number(nv && nv.canhGioi) || 0)) {
        var ctxE = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content });
        var resE = (grwF && typeof grwF.evolveFamiliar === 'function') ? safe(function () { return grwF.evolveFamiliar(ctxE, fam, {}); }, null) : null;
        if (resE && !resE.error) out.push('tấn giai thành công lên ' + tenGiaiKyLt(fam));
        else if ((Number(fam.exp) || 0) >= need * 2) { fam.exp -= need * 2; fam.realm = rlm + 1; fam.stage = 0; out.push('đột phá lên ' + tenGiaiKyLt(fam)); }
        else break;
      } else break;
    }
    return out;
  }
  function lichLuyenNguLinh(run, fam) {
    var ten = tenLinhThu(fam), pM = getKvList(run).reduce(function (a, x) { return a * (x.petMul || 1); }, 1);
    var expAdd = Math.max(8, Math.round((12 + Math.random() * 18) * pM));
    fam.exp = (Number(fam.exp) || 0) + expAdd;
    if (fam.kind === 'linh_thu') fam.bond = Math.min(100, (Number(fam.bond) || 0) + 2);
    var evs = dongBoCanhGioiLt(run, fam, new Array('săn linh thực +' + expAdd + ' tu vi'));
    if ((Number(fam.aptitude) || 1) < 6 && Math.random() < 0.12) { fam.aptitude = (Number(fam.aptitude) || 1) + 1; evs.push('kỳ ngộ thức tỉnh 【' + (dhGet(HUYET_MACH_TEN, fam.aptitude - 1) || 'Huyết mạch mới') + '】'); }
    if (Math.random() < 0.18) { var skTen = tuHocSkillManhNhat(run, fam); if (skTen) evs.push('lĩnh ngộ tuyệt kỹ [' + skTen + ']'); }
    ghiNhatKyLt(run, '🐉 ' + ten + ' lịch luyện: ' + evs.join(', ') + '.');
  }
  function registerLinhThuCamNangActions(mod) {
    mod.addAction('dh_linh_thu', function (ctx, p) {
      var run = ctx.run, d = getData(run), nv = run && run.nhanVat; if (!nv) return 'khong_tick';
      var list = Array.isArray(nv.familiars) ? nv.familiars : new Array();
      if (p.act === 'toggle_auto') { d.autoNguLinh = !d.autoNguLinh; toast(d.autoNguLinh ? '🤖 Đã BẬT Auto Ngự Linh & Lò Ấp!' : '⏸ Đã TẮT Auto Ngự Linh.'); }
      else if (p.act === 'clear_log') { d.ltLogs = new Array(); toast('🗑 Đã xóa nhật ký linh thú.'); }
      else if (p.act === 'lich_luyen' || p.act === 'trieu_hoi') {
        var fam = list.find(function (f) { return f && f.id === p.famId; }); if (!fam) return 'khong_tick';
        if (p.act === 'lich_luyen') {
          if (fam._dhLichLuyen) return 'khong_tick';
          if ((nv.linhThach || 0) < 150) { toast('Cần 150 LT lộ phí phái ngự linh đi lịch luyện!'); return 'khong_tick'; }
          nv.linhThach -= 150; fam._dhLichLuyen = true; fam._dhStartYear = Number(run.nam) || 1000;
          if (nv.petSlot === fam.id) nv.petSlot = null;
          if (Array.isArray(nv.familiarSlots) && nv.familiarSlots.indexOf(fam.id) !== -1) nv.familiarSlots = nv.familiarSlots.filter(function (id) { return id !== fam.id; });
          ghiNhatKyLt(run, '🧭 ' + tenLinhThu(fam) + ' rời ngự linh đại, xuất phát đi lịch luyện bên ngoài!');
          toast('🧭 Đã phái ' + tenLinhThu(fam) + ' đi lịch luyện (đã khóa chiến đấu trong Tùy thân)!');
        } else {
          delete fam._dhLichLuyen; delete fam._dhStartYear;
          ghiNhatKyLt(run, '📯 Triệu hồi ' + tenLinhThu(fam) + ' từ bên ngoài trở về ngự linh đại!');
          toast('📯 Đã triệu hồi ' + tenLinhThu(fam) + ' trở về!');
        }
      }
      return 'khong_tick';
    });
      mod.addAction('dh_combo_huong', function (ctx, p) {
      var nv = ctx.run && ctx.run.nhanVat; if (!nv) return 'khong_tick';
      var laHd = p.pham === LC_HD_PHAM || p.pham === 'hon_don';
      var pham = laHd ? LC_HD_PHAM : (p.pham || 'thien'), he = laHd ? rollHonDonHe() : (Array.isArray(p.he) && p.he.length ? p.he.slice() : ['kim']);
      nv.linhCan = { pham: pham, he: he };
      if (p.tc) nv.theChat = p.tc;
      refreshMeridians(ctx); toast('✨ Đã áp dụng Combo Linh Căn & Thể Chất!'); return 'khong_tick';
    });
    mod.addAction('dh_dan_linh_ngo', function (ctx, p) {
      var nv = ctx.run && ctx.run.nhanVat; if (!nv || !nv.chiSo) return 'khong_tick';
      var tl = { ha: 0.15, trung: 0.35, thuong: 0.70, cuc: 1.00 }[p.res] || 0;
      if (!tl || Math.random() >= tl) return 'khong_tick';
      var tenCs = { than_thuc: 'Thần thức', ngo_tinh: 'Ngộ tính', khi_van: 'Khí vận', than_phap: 'Thân pháp', can_cot: 'Căn cốt', dao_tam: 'Đạo tâm' };
      var ks = Object.keys(tenCs), k = ks[Math.floor(Math.random() * ks.length)];
            nv.chiSo[k] = (Number(nv.chiSo[k]) || 0) + 1; toast('⚗️ Cảm ngộ Đan Đạo: ' + tenCs[k] + ' +1 vĩnh viễn!'); return 'khong_tick';
    });
            mod.addAction('dh_te_luyen_ban_menh', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r), o = p && p.key && d.tb[p.key];
      if (!nv || !o || o.lost || o.exp >= 100 || o.pham >= 8) return 'khong_tick';
      var phi = 200 * (o.pham || 1);
      if ((nv.linhThach || 0) < phi) { toast('Cần ' + num(phi) + ' LT để dẫn Chân Hỏa tế luyện!'); return 'khong_tick'; }
      nv.linhThach -= phi; o.exp = Math.min(100, (o.exp || 0) + 20); d.khongGietNam = 0;
      toast('🔥 Chân Hỏa ôn dưỡng [' + TB_TEN[p.key] + ']: +20% linh tính (' + o.exp + '%) & hóa giải Khát Hồn!');
      return 'khong_tick';
    });
    mod.addAction('dh_tham_ngo_dao_bao', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r), o = p && p.key && d.tb[p.key];
      if (!nv || !o || o.lost || o.exp >= 100 || o.pham >= 8 || !isDaoBaoKey(p.key)) return 'khong_tick';
      var phiTv = 150 * (o.pham || 1);
      if ((Number(nv.tuVi) || 0) < phiTv) { toast('Cần ' + num(phiTv) + ' Tu Vi để tham ngộ nhân quả!'); return 'khong_tick'; }
      nv.tuVi = Math.max(0, (Number(nv.tuVi) || 0) - phiTv); o.exp = Math.min(100, (o.exp || 0) + 25);
      toast('☯ Tham ngộ nhân quả [' + TB_TEN[p.key] + ']: -' + num(phiTv) + ' Tu vi, +25% linh tính (' + o.exp + '%)!');
      return 'khong_tick';
    });
        mod.addAction('dh_cuong_hoa_tb', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r), key = p && p.key, o = key && d.tb[key];
      if (!nv || !o || o.lost || !hasMaBao(nv, TB_ID_MAP[key])) { toast('⚠ Bảo vật chưa sở hữu hoặc đã vỡ!'); return 'khong_tick'; }
      var req = getCuongHoaReq(nv, key, o, r), curP = Number(o.plus) || 0;
      if (curP >= req.maxP) { toast('🔒 Đã đạt trần +' + req.maxP + ' của ' + PHAM_NAMES[req.pham] + '! Hãy Độ kiếp thăng phẩm để mở trần cao hơn.'); return 'khong_tick'; }
      var phoiId = p && p.phoiId;
      if (!phoiId || !req.phois.some(function (x) { return x.id === phoiId && x.qty >= 1; })) { toast('⚠ Hãy chọn 1 phôi ' + (req.needLoai === 'cong_phap' ? 'Công pháp' : 'Pháp khí') + ' ' + PHAM_NAMES[req.pham] + '!'); return 'khong_tick'; }
      if (!req.nlId || req.nlHave < req.nlNeed) { toast('⚠ Thiếu phụ liệu: ' + req.nlTen + ' (' + req.nlHave + '/' + req.nlNeed + ')!'); return 'khong_tick'; }
      if ((nv.linhThach || 0) < req.ltCost) { toast('⚠ Cần ' + num(req.ltCost) + ' Linh Thạch để cường hóa!'); return 'khong_tick'; }
      var usePhu = Boolean(p && p.usePhu && req.phuId && req.phuHave >= 1);
      nv.linhThach -= req.ltCost;
      truVatPhamLienThong(r, nv, phoiId, 1);
      truVatPhamLienThong(r, nv, req.nlId, req.nlNeed);
      if (usePhu) truVatPhamLienThong(r, nv, req.phuId, 1);
      var pity = Number(o.pity) || 0, rate = Math.min(100, req.baseRate + pity);
      if (Math.random() * 100 < rate) {
        o.plus = curP + 1; o.pity = 0; sfxKetQuaDoKiep(true);
        toast('🔨 Thành công! [' + TB_TEN[key] + '] cường hóa lên +' + o.plus + ' (+' + PLUS_PCT[o.plus] + '% uy lực)!');
      } else {
        o.pity = Math.min(100, pity + 8); sfxKetQuaDoKiep(false);
        if (curP >= 5 && !usePhu) { o.plus = Math.max(0, curP - 1); toast('💥 Cường hóa thất bại! Lùi về +' + o.plus + ' (Chúc phúc ' + o.pity + '%)!'); }
        else toast('💨 Cường hóa thất bại! ' + (usePhu ? 'Phù hộ trì đã đỡ rớt cấp' : 'Giữ nguyên +' + curP) + ' (Chúc phúc ' + o.pity + '%)!');
      }
      return 'khong_tick';
    });
    mod.addAction('dh_phu_the', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r), list = (nv && nv.familiars) || [];
      var fam = list.find(function (f) { return f && f.id === p.famId; });
      if (!nv || !fam) return 'khong_tick';
      if (d.phuTheId === fam.id) { delete d.phuTheId; toast('🌀 Đã giải trừ Thú Hồn Phụ Thể [' + tenLinhThu(fam) + '].'); return 'khong_tick'; }
      if (fam._dhLichLuyen) { toast('Ngự linh đang lịch luyện, không thể phụ thể!'); return 'khong_tick'; }
      d.phuTheId = fam.id; if (nv.petSlot === fam.id) nv.petSlot = null;
      if (Array.isArray(nv.familiarSlots)) nv.familiarSlots = nv.familiarSlots.filter(function (id) { return id !== fam.id; });
      toast('👻 Thú Hồn Phụ Thể: [' + tenLinhThu(fam) + '] nhập thể (+15% Công, -12% ST nhận & giữ trạng thái Độc Hành)!');
      return 'khong_tick';
    });
       mod.addAction('dh_luan_dao', function (ctx, p) {
      var r = ctx && ctx.run, nv = r && r.nhanVat, d = getData(r), k = p && p.npcKey;
      var n = k && r.npc && Reflect.get(r.npc, k), encM = TT.core && dhGet(TT.core, 'encounter/encounter');
      if (!nv || !n) return 'khong_tick';
      if (r.tran || (r.active && r.active.id)) { toast('Đang bận trận chiến hoặc sự kiện khác!'); return 'khong_tick'; }
      if (!d.luanDaoYear) d.luanDaoYear = {};
      var yr = Math.floor(r.nam || 1000);
      if (d.luanDaoYear[k] === yr) { toast('Năm nay đã luận đạo cùng [' + n.ten + '] rồi!'); return 'khong_tick'; }
      if ((nv.linhThach || 0) < 50) { toast('Cần 50 LT trà nước mời cao thủ luận đạo!'); return 'khong_tick'; }
      nv.linhThach -= 50; d.luanDaoYear[k] = yr;
      var opened = null, hasSetP = Boolean(encM && typeof encM.setEncounterPerson === 'function');
            if (encM && typeof encM.startEncounter === 'function') {
        if (typeof ctx.rngFor !== 'function') { var rc = safe(function () { return TT.game.readCtx(); }, null); if (rc && rc.rngFor) ctx.rngFor = rc.rngFor; }
        var slLd = n.oHienTai || n.noiGap || n.que || r.viTri;
        try { if (hasSetP) encM.setEncounterPerson(k); opened = encM.startEncounter(ctx, 'ev.ban_luan_dao', slLd, { doi_tuong: k }); }
        catch (_) { opened = null; } finally { if (hasSetP) encM.setEncounterPerson(null); }
      }
      if (!opened) {
        var tvAdd = ((Number(n.canhGioi) || 0) + 1) * 45;
        nv.tuVi = (Number(nv.tuVi) || 0) + tvAdd; n.haoCam = Math.min(100, (Number(n.haoCam) || 0) + 5);
        toast('🤝 Luận đạo cùng [' + n.ten + ']: +' + num(tvAdd) + ' Tu vi, +5 Hảo cảm!');
      } else if (WIN) { WIN.remove(); WIN = null; }
      return 'khong_tick';
    });
    mod.addAction('dh_thach_dau', function (ctx, p) {
      var r = ctx && ctx.run, k = p && p.npcKey, n = k && r && r.npc && Reflect.get(r.npc, k);
      var stp = TT.core && dhGet(TT.core, 'combat/setup'), encM = TT.core && dhGet(TT.core, 'encounter/encounter');
      if (!r || !n) return 'khong_tick';
      if (r.tran || (r.active && r.active.id)) { toast('Đang trong trận chiến hoặc sự kiện khác!'); return 'khong_tick'; }
            var npMod2 = TT.core && dhGet(TT.core, 'character/npc_place');
      var slTd = (npMod2 && typeof npMod2.npcLocation === 'function' ? safe(function () { return npMod2.npcLocation(TT.game.readCtx(), n); }, '') : '') || n.oHienTai || n.noiGap || n.que || '';
      if (slTd && slTd.indexOf('slot.') === 0 && slTd !== r.viTri) { toast('📍 [' + n.ten + '] đang ở ' + dhTenDiaDanh(r, slTd) + ', hãy tới cùng địa danh mới có thể thách đấu trực tiếp!'); return 'khong_tick'; }
      var curWin = getCachedWinners(r).find(function (w) { return w && w.id === k; });
      getData(r).challengingNpc = { key: k, ten: n.ten, cg: Number(n.canhGioi) || 0, titles: (curWin && curWin.titles) ? curWin.titles.slice() : new Array() };
      var opened = null, hasSetP = Boolean(encM && typeof encM.setEncounterPerson === 'function');
      if (encM && typeof encM.startEncounter === 'function') {
        if (typeof ctx.rngFor !== 'function') { var rc = safe(function () { return TT.game.readCtx(); }, null); if (rc && rc.rngFor) ctx.rngFor = rc.rngFor; }
        try { if (hasSetP) encM.setEncounterPerson(k); opened = encM.startEncounter(ctx, 'ev.thach_dau', r.viTri, { doi_tuong: k }); }
        catch (_) { opened = null; } finally { if (hasSetP) encM.setEncounterPerson(null); }
      }
      if (opened) { if (WIN) { WIN.remove(); WIN = null; } return 'khong_tick'; }
             var fullCtx = Object.assign({}, safe(function () { return TT.game.readCtx(); }, {}), ctx, { run: r, content: ctx.content || TT.content });
      var fnStartCb = stp && (stp.beginCombat || stp.batDauTran), fnEngage = stp && (stp.engage || stp.giaoChien);
      if (typeof fnStartCb !== 'function') { delete getData(r).challengingNpc; toast('Không thể khởi tạo trận đấu!'); return 'khong_tick'; }
      var cgNpc = Math.max(0, Number(n.canhGioi) || 0), enMap = fullCtx.content && fullCtx.content.enemies;
      var fallbackId = '';
      if (enMap) {
        var allEn = typeof enMap.values === 'function' ? Array.from(enMap.values()) : Object.values(enMap);
        var tuSi = allEn.filter(function (x) { return x && x.id && x.loai === 'tu_si' && !x.guong; });
        var hitCg = tuSi.find(function (x) { return Number(x.canh_gioi) === cgNpc; }) || tuSi.slice().shift() || allEn.find(function (x) { return x && x.id && !x.guong; });
        if (hitCg) fallbackId = hitCg.id;
      }
      var tranOpt = { enemyId: k, ten: n.ten, canhGioi: cgNpc, muc: 'boss', title: 'Thách Đấu Đoạt Vị: ' + n.ten, peerFight: true };
      var built = safe(function () { return fnStartCb(fullCtx, tranOpt); }, null);
      if (!built && fallbackId) built = safe(function () { return fnStartCb(fullCtx, Object.assign({}, tranOpt, { enemyId: fallbackId })); }, null);
      if (!built) { delete getData(r).challengingNpc; toast('⚠ Cao thủ này chưa thể xuất chiến lúc này!'); return 'khong_tick'; }
      r.tran = built;
      if (typeof fnEngage === 'function') fnEngage(r.tran);
      return 'khong_tick';
    });
             mod.addAction('dh_dung_hop_cp', function (ctx, p, h) {
      var run = ctx.run, nv = run && run.nhanVat, mp = ctx.content && ctx.content.items, d = getData(run);
      if (!nv || !mp || !p) return 'khong_tick';
      if (!Array.isArray(d.tuSangList)) d.tuSangList = new Array();
      if (d.tuSangList.length >= 15) { toast('⚠ Đã đạt giới hạn 15 cuốn Tự Sáng trong kiếp này để bảo vệ Save!'); return 'khong_tick'; }
            var id1 = String(p.id1 || ''), id2 = String(p.id2 || ''), tenMoi = String(p.ten || '').trim().slice(0, 32), bag = getTongBag(run, nv);
      if (!id1 || !id2 || !tenMoi || (id1 === id2 ? (bag[id1] || 0) < 2 : ((bag[id1] || 0) < 1 || (bag[id2] || 0) < 1))) { toast('⚠ Không đủ công pháp hoặc chưa nhập tên bí tịch!'); return 'khong_tick'; }
      var it1 = mp.get(id1), it2 = mp.get(id2), pm1 = Number(it1 && it1.pham_cap) || 1;
      if (!it1 || !it2 || it1.loai !== 'cong_phap' || it2.loai !== 'cong_phap' || it1.ngu_linh || it2.ngu_linh || TB_SET.has(id1) || TB_SET.has(id2) || !isCpCompatible(it1, it2)) { toast('⚠ Chỉ dung hợp 2 cuốn CÙNG PHẨM, CÙNG NHÓM (Tâm Pháp/Chiêu) và không xung khắc Chính–Tà!'); return 'khong_tick'; }
      var phi = (new Array(0, 300, 600, 1200, 2500, 5000, 9000, 14000, 20000))[pm1] || 500, namTon = (new Array(0, 1, 2, 4, 7, 11, 16, 22, 30))[pm1] || 1;
      if ((nv.linhThach || 0) < phi) { toast('⚠ Cần ' + num(phi) + ' Linh Thạch để khai lò!'); return 'khong_tick'; }
      var pmMoi = Math.max(Math.max(1, pm1 - 1), Math.min(Math.min(8, pm1 + 1), Number(p.pmMoi) || pm1)), lk = String(p.lockStat || 'linh_luc');
      var rollVar = function (key, baseV, minV, maxV) { var m = lk === key ? 1 : (0.88 + Math.random() * 0.30); return Math.max(minV, Math.min(maxV, baseV * m)); };
      var reqCells = (new Array(0, 2, 3, 4, 5, 6, 7, 8, 8))[pmMoi] || 2, validHe = new Array('kim', 'moc', 'thuy', 'hoa', 'tho', 'bang', 'loi', 'phong', 'am', 'vo_sac');
      var heMoi = (Array.isArray(p.he) ? p.he.filter(function (x) { return validHe.indexOf(x) !== -1; }) : new Array()).slice(0, 2);
      if (!heMoi.length) heMoi = new Array('kim');
      if (pmMoi < 3 || heMoi.indexOf('vo_sac') !== -1) heMoi = heMoi.slice(0, 1);
      var hinhVe = null;
      if (Array.isArray(p.hinh) && p.hinh.length) { var flatVe = p.hinh.join(''), cntVe = (flatVe.match(/[XAB]/g) || new Array()).length; if (cntVe === reqCells) { if (heMoi.length >= 2 && flatVe.indexOf('A') !== -1 && flatVe.indexOf('B') !== -1) hinhVe = p.hinh.slice(); else { heMoi = heMoi.slice(0, 1); hinhVe = p.hinh.map(function (r) { return String(r).replace(/[AB]/g, 'X'); }); } } }
            var rot90 = function (arr) {
        var h = arr.length, w = (arr[0] || '').length, out = new Array();
        for (var c = 0; c < w; c++) { var row = ''; for (var r = h - 1; r >= 0; r--) row += (arr[r][c] || '.'); out.push(row); }
        return out;
      };
      var formsVe = new Array();
      if (hinhVe) {
        var f0 = hinhVe.slice(), f1 = rot90(f0), f2 = rot90(f1), f3 = rot90(f2);
        formsVe = new Array(f0.join('|'), f1.join('|'), f2.join('|'), f3.join('|'));
      }
      var allIt = typeof mp.values === 'function' ? Array.from(mp.values()) : Object.values(mp);
      var cpPool = allIt.filter(function (it) {
        return it && it.loai === 'cong_phap' && !it.ngu_linh && Boolean(it.chieu) === Boolean(it1.chieu) && Array.isArray(it.hinh) && !TB_SET.has(it.id) && String(it.id).indexOf('~') === -1 && (it.hinh.join('').match(/[XAB]/g) || new Array()).length === reqCells;
      });
      var want2He = heMoi.length >= 2;
      var mau = (formsVe.length && cpPool.find(function (it) { return formsVe.indexOf(it.hinh.join('|')) !== -1; }))
        || cpPool.find(function (it) { var flat = it.hinh.join(''); return want2He ? (flat.indexOf('A') !== -1 && flat.indexOf('B') !== -1) : (flat.indexOf('A') === -1); })
        || cpPool[0] || null;
      if (mau && Array.isArray(mau.hinh)) {
        var mFlat = mau.hinh.join('');
        if (mFlat.indexOf('A') === -1 || mFlat.indexOf('B') === -1) heMoi = heMoi.slice(0, 1);
        else if (heMoi.length < 2) heMoi = new Array(heMoi[0], heMoi[0] === 'kim' ? 'moc' : 'kim');
      } else heMoi = heMoi.slice(0, 1);
      var banTags = new Set(new Array('di_bao', 'nghich_thien', 'chi_khai_bao', 'tu_sang', 'tu_sang_1', 'tu_sang_2'));
      var tagMoi = Array.from(new Set(new Array().concat(it1.tag || new Array(), it2.tag || new Array()).filter(function (t) { return t && !banTags.has(t); }).concat(new Array('tu_sang'))));
      var chuanLl = (new Array(0, 0.5, 1, 1.75, 2.75, 4, 5.5, 7.5, 9.5))[pmMoi] || 1, maxLl = Math.max(Number(it1.linh_luc) || 0, Number(it2.linh_luc) || 0);
      var llMoi = Math.round(rollVar('linh_luc', maxLl > 0 ? maxLl : chuanLl, chuanLl * 0.85, chuanLl * 1.15) * 100) / 100;
            var maxTd = Math.max(Number(it1.toc_do) || 0, Number(it2.toc_do) || 0), tdCap = 0.12 + pmMoi * 0.045, tdMoi = maxTd > 0 ? Math.round(rollVar('tu_luyen', maxTd, 0.02, tdCap) * 1000) / 1000 : undefined;
      var bd1 = it1.bi_dong || {}, bd2 = it2.bi_dong || {}, bdMoi = {}, statCap = 2 + pmMoi * 2, pctCap = 0.18 + pmMoi * 0.06;
      Array.from(new Set(Object.keys(bd1).concat(Object.keys(bd2)))).forEach(function (k) {
        if (k === 'chi_so') { bdMoi.chi_so = {}; Array.from(new Set(Object.keys(bd1.chi_so || {}).concat(Object.keys(bd2.chi_so || {})))).forEach(function (cs) { var v = Math.max(Number((bd1.chi_so || {})[cs]) || 0, Number((bd2.chi_so || {})[cs]) || 0); bdMoi.chi_so[cs] = Math.round(rollVar('chi_so', v, 1, statCap)); }); }
        else if (k === 'toc_do') { var tl = Math.max(Number(bd1.toc_do) || 0, Number(bd2.toc_do) || 0); bdMoi.toc_do = Math.round(rollVar('tu_luyen', tl, tl * 0.75, 0.25 + pmMoi * 0.12) * 100) / 100; }
        else if (typeof bd1[k] === 'number' || typeof bd2[k] === 'number') { var n = Math.max(Number(bd1[k]) || 0, Number(bd2[k]) || 0); bdMoi[k] = Math.round(rollVar('bi_dong', n, n * 0.7, n >= 1 ? (4 + pmMoi * 3) : pctCap) * 1000) / 1000; }
      });
            var baseId = TT.itemBase ? TT.itemBase(mau ? mau.id : id1) : (mau ? mau.id : id1).split('~')[0];
      var giaChuan = (mau && Number(mau.gia)) ? Number(mau.gia) : Math.round(((Number(it1.gia) || 25) + (Number(it2.gia) || 25)) * 1.15);
      var patchObj = { ten: tenMoi, pham_cap: pmMoi, he: heMoi, tag: tagMoi, bi_dong: bdMoi, gia: giaChuan, mo_ta: 'Bí tịch tự sáng [' + PHAM_NAMES[pmMoi] + '] do [' + (nv.ten || 'Đạo Hữu') + '] dung hợp từ [' + it1.ten + '] + [' + it2.ten + '].' };
      if (!it1.chieu) patchObj.linh_luc = llMoi;
      if (tdMoi !== undefined) patchObj.toc_do = tdMoi;
      var cSrc = (it1.chieu && it2.chieu) ? ((Number(it1.chieu.uy) || 1) >= (Number(it2.chieu.uy) || 1) ? it1.chieu : it2.chieu) : (it1.chieu || it2.chieu);
            if (cSrc) {
        var allCh = allIt.filter(function (it) { return it && it.loai === 'cong_phap' && it.chieu && !it.ngu_linh && Number(it.pham_cap) === pmMoi && String(it.id).indexOf('~') === -1; });
        var mauC = allCh.find(function (it) { return it.chieu.dang === cSrc.dang && (it.chieu.scope || 'single') === (cSrc.scope || 'single'); })
          || allCh.find(function (it) { return it.chieu.dang === cSrc.dang; }) || allCh[0] || null;
        var phiStd = (new Array(0, 1, 1, 2, 5, 9, 16, 26, 13))[pmMoi] || 5;
        var uyStd = (cSrc.scope === 'all' ? 0.55 : (cSrc.scope === 'spread' ? 0.65 : 0.85));
        var refUy = (mauC && mauC.chieu) ? (Number(mauC.chieu.uy) || uyStd) : uyStd;
        var refPhi = (mauC && mauC.chieu) ? (Number(mauC.chieu.phi) || phiStd) : phiStd;
        var mulUy = lk === 'chieu' ? 1.08 : (0.94 + Math.random() * 0.14);
        var cNew = Object.assign({}, cSrc, {
          uy: Math.max(0.2, Math.round(refUy * mulUy * 100) / 100),
          phi: Math.max(1, Math.round(refPhi))
        });
        if (cNew.he) cNew.he = Array.isArray(cNew.he) ? heMoi.slice() : heMoi[0];
        patchObj.chieu = cNew;
      }
      var rawNet = new Array().concat(Array.isArray(it1.net) ? it1.net : new Array(), Array.isArray(it2.net) ? it2.net : new Array());
      var netPicked = lk === 'net' ? rawNet.slice(0, 3) : rawNet.filter(function () { return Math.random() < 0.65; }).slice(0, 2);
      var netAll = netPicked.map(function (ef) {
        if (!ef || typeof ef !== 'object') return ef;
        var cpEf = Object.assign({}, ef);
        if (cpEf.he) cpEf.he = Array.isArray(cpEf.he) ? heMoi.slice() : heMoi[0];
        if (cpEf.release && typeof cpEf.release === 'object' && cpEf.release.he) cpEf.release = Object.assign({}, cpEf.release, { he: Array.isArray(cpEf.release.he) ? heMoi.slice() : heMoi[0] });
        return cpEf;
      });
            if (netAll.length) patchObj.net = netAll;
            var newId = ''; try { newId = h.addItemVariant(baseId, patchObj); } catch (err) { toast('⚠ Khai lò thất bại: ' + (err && err.message ? err.message : 'Lỗi biến thể!')); return 'khong_tick'; }
            nv.linhThach -= phi; truVatPhamLienThong(run, nv, id1, 1); truVatPhamLienThong(run, nv, id2, 1);
      dhGiveItem(ctx, newId, 1);
      run.nam = (Number(run.nam) || 1000) + namTon; if (typeof nv.tuoi === 'number') nv.tuoi += namTon;
      d.tuSangList.unshift({ id: newId, ten: tenMoi, pham: pmMoi, goc1: it1.ten, goc2: it2.ten });
      if (TT && typeof TT.emit === 'function') safe(function () { TT.emit('timePass'); });
      toast((pmMoi > pm1 ? '🌟 ĐẠI NGỘ THĂNG PHẨM (+1 Phẩm)! ' : (pmMoi < pm1 ? '💥 XUNG ĐỘT GIẢM PHẨM (-1 Phẩm)! ' : '📜 Khai sáng thành công: ')) + '【' + tenMoi + ' · ' + PHAM_NAMES[pmMoi] + '】 (Tốn ' + namTon + ' năm)!');
      return 'khong_tick';
    });
  }
    function getPhapTuongFlatArt(id) {
    if (id === 'ma_than') return {
      av: '<g style="animation:tdPtFloat 1.5s ease-in-out infinite;"><path d="M84,64 Q56,22 44,12 Q68,36 96,56 Z" fill="#f43f5e" stroke="#fef08a" stroke-width="1.5"/><path d="M156,64 Q184,22 196,12 Q172,36 144,56 Z" fill="#f43f5e" stroke="#fef08a" stroke-width="1.5"/><path d="M96,64 L120,50 L144,64 L140,96 L120,108 L100,96 Z" fill="#1f0505" stroke="#fb7185" stroke-width="2.5"/><polygon points="104,76 116,82 104,85" fill="#fef08a"/><polygon points="136,76 124,82 136,85" fill="#fef08a"/><path d="M46,142 L86,106 L154,106 L194,142 L176,192 L64,192 Z" fill="#881337" stroke="#f43f5e" stroke-width="3"/><circle cx="120" cy="144" r="18" fill="#090d16" stroke="#fef08a" stroke-width="2.5"/><path d="M112,144 Q120,128 128,144 Q120,160 112,144 Z" fill="#f43f5e"/></g>',
      sk: '<g transform="translate(120,120)"><path d="M-85,-42 Q0,-95 85,-42 Q35,-18 0,-36 Q-35,-18 -85,-42 Z" fill="#f43f5e" stroke="#fef08a" stroke-width="2.5"/><path d="M-85,42 Q0,95 85,42 Q35,18 0,36 Q-35,18 -85,42 Z" fill="#be123c" stroke="#fef08a" stroke-width="2.5"/><polygon points="-45,-48 -35,-24 -25,-48" fill="#fef08a"/><polygon points="0,-54 10,-26 -10,-26" fill="#fef08a"/><polygon points="45,-48 35,-24 25,-48" fill="#fef08a"/></g>'
    };
    if (id === 'thanh_lien') return {
      av: '<g style="animation:tdPtFloat 1.8s ease-in-out infinite;"><circle cx="120" cy="76" r="36" fill="none" stroke="#fef08a" stroke-width="2" stroke-dasharray="6 4"/><path d="M100,64 L120,52 L140,64 L136,92 L120,102 L104,92 Z" fill="#ecfdf5" stroke="#10b981" stroke-width="2.5"/><path d="M58,136 Q120,102 182,136 L166,184 L74,184 Z" fill="#047857" stroke="#6ee7b7" stroke-width="2.5"/><ellipse cx="120" cy="176" rx="68" ry="18" fill="#10b981" stroke="#fef08a" stroke-width="2"/><ellipse cx="120" cy="172" rx="46" ry="13" fill="#34d399" stroke="#fef08a" stroke-width="1.8"/><circle cx="120" cy="134" r="12" fill="#fef08a" stroke="#10b981" stroke-width="2.5"/></g>',
      sk: '<g transform="translate(120,120)">' + new Array(0, 45, 90, 135, 180, 225, 270, 315).map(function (a) { return '<ellipse cx="0" cy="-54" rx="16" ry="44" fill="rgba(52,211,153,.75)" stroke="#fef08a" stroke-width="2" transform="rotate(' + a + ')"/>'; }).join('') + '<circle r="24" fill="#fef08a" stroke="#059669" stroke-width="3"/></g>'
    };
    if (id === 'loi_de') return {
      av: '<g style="animation:tdPtFloat 1.4s ease-in-out infinite;"><polygon points="102,54 110,32 120,48 130,32 138,54" fill="#fef08a" stroke="#e879f9" stroke-width="2"/><path d="M98,62 L120,52 L142,62 L138,94 L120,104 L102,94 Z" fill="#fae8ff" stroke="#c026d3" stroke-width="2.5"/><path d="M48,138 L88,104 L152,104 L192,138 L174,188 L66,188 Z" fill="#581c87" stroke="#e879f9" stroke-width="3"/><circle cx="62" cy="116" r="14" fill="#090d16" stroke="#fef08a" stroke-width="2"/><circle cx="178" cy="116" r="14" fill="#090d16" stroke="#fef08a" stroke-width="2"/><polygon points="120,114 106,144 122,144 114,174 136,138 120,138" fill="#fef08a"/></g>',
      sk: '<g transform="translate(120,120)"><polygon points="6,-108 -34,-12 4,-12 -24,108 42,-18 4,-18 28,-108" fill="#fef08a" stroke="#e879f9" stroke-width="3"/><polyline points="-72,-74 -36,-18 -54,-12 -22,68" fill="none" stroke="#e879f9" stroke-width="4"/><polyline points="72,-74 36,-18 54,-12 22,68" fill="none" stroke="#38bdf8" stroke-width="4"/></g>'
    };
    if (id === 'bat_chu') return {
      av: '<g style="animation:tdPtFloat 1.7s ease-in-out infinite;"><rect x="104" y="42" width="32" height="14" rx="3" fill="#fbbf24" stroke="#fef08a" stroke-width="2"/><path d="M94,62 L120,52 L146,62 L142,96 L120,106 L98,96 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><path d="M36,142 L80,104 L160,104 L204,142 L184,192 L56,192 Z" fill="#92400e" stroke="#fbbf24" stroke-width="3.5"/><polygon points="120,114 148,148 120,182 92,148" fill="#451a03" stroke="#fef08a" stroke-width="2.5"/></g>',
      sk: '<g transform="translate(120,120)"><polygon points="0,-96 86,68 -86,68" fill="#78350f" stroke="#fef08a" stroke-width="3.5"/><polygon points="0,-96 28,-40 0,-52 -28,-40" fill="#fef08a"/><rect x="-94" y="74" width="188" height="14" rx="4" fill="#fbbf24" stroke="#451a03" stroke-width="2"/></g>'
    };
    return {
      av: '<g style="animation:tdPtFloat 1.6s ease-in-out infinite;"><polygon points="120,24 108,52 132,52" fill="#fef08a"/><path d="M98,68 L120,56 L142,68 L138,94 L120,104 L102,94 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/><path d="M52,136 L88,104 L152,104 L188,136 L172,188 L68,188 Z" fill="#0369a1" stroke="#7dd3fc" stroke-width="3"/><rect x="116" y="42" width="8" height="156" rx="2" fill="#f8fafc" stroke="#38bdf8" stroke-width="2"/><polygon points="120,18 127,44 113,44" fill="#fef08a"/></g>',
      sk: '<g transform="translate(120,120)">' + new Array(-60, -30, 0, 30, 60).map(function (a) { return '<g transform="rotate(' + a + ')"><polygon points="0,-105 7,-28 0,-18 -7,-28" fill="#fef08a" stroke="#38bdf8" stroke-width="2"/><polygon points="0,105 6,34 0,24 -6,34" fill="#38bdf8"/></g>'; }).join('') + '<circle r="34" fill="none" stroke="#fef08a" stroke-width="3" stroke-dasharray="12 6"/></g>'
    };
  }
  function fxPhapTuongGiangLam(ptDef, lv, customSub) {
    ensureKvFxCss(); sfxKetQuaDoKiep(true);
    if (!document.body) return;
    var old = document.getElementById('td-dh-3d-fx'); if (old) old.remove();
    var c1 = (ptDef && ptDef.mau) || '#38bdf8', bg = (ptDef && ptDef.bg) || 'radial-gradient(circle at 50% 42%,#0c4a6e,#090d16 74%)';
    var tenPt = ((ptDef && ptDef.ten) || 'Thái Cổ Kiếm Tôn') + ' · ' + (PT_TANG[lv] || 'Sơ Hình');
    var subTxt = customSub || (ptDef && ptDef.chieu) || 'PHÁP TƯỚNG GIÁNG LÂM!';
    var art = getPhapTuongFlatArt(ptDef && ptDef.id);
    var stg = el('div', 'position:fixed;inset:0;z-index:2147483647;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:' + bg + ';font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
    stg.id = 'td-dh-3d-fx';
    stg.innerHTML = '<div style="position:absolute;inset:0;background:repeating-conic-gradient(from 0deg,' + c1 + '22 0deg 10deg,transparent 10deg 20deg);animation:tdPtRay 1.75s ease-out forwards;"></div>' +
      '<div style="position:relative;width:270px;height:270px;display:grid;place-items:center;animation:tdPtRise 1.75s cubic-bezier(.22,1,.36,1) forwards;">' +
        '<svg viewBox="0 0 240 240" style="position:absolute;inset:0;width:100%;height:100%;animation:tdFlCw 8s linear infinite;"><circle cx="120" cy="120" r="112" fill="none" stroke="' + c1 + '" stroke-width="2.5" stroke-dasharray="18 8"/><circle cx="120" cy="120" r="96" fill="none" stroke="#fef08a" stroke-width="1.5" stroke-dasharray="6 6"/></svg>' +
        '<svg viewBox="0 0 240 210" style="width:240px;height:210px;z-index:2;">' + art.av + '</svg>' +
        '<svg viewBox="0 0 240 240" style="position:absolute;inset:0;width:100%;height:100%;z-index:4;animation:tdPtStrike 1.75s cubic-bezier(.16,1,.3,1) forwards;">' + art.sk + '</svg>' +
      '</div>' +
      '<div style="z-index:5;padding:7px 16px;background:rgba(9,13,22,.92);border:2px solid ' + c1 + ';border-radius:6px;color:#fef08a;font-weight:700;font-size:12px;letter-spacing:.6px;text-align:center;">🌌 ' + tenPt.toUpperCase() + '<div style="font-size:10.5px;color:' + c1 + ';margin-top:2px;">⚡ ' + subTxt + '</div></div>';
    document.body.appendChild(stg);
    setTimeout(function () { stg.remove(); }, 1800);
  }
    function registerPhapTuongActions(mod) {
    mod.addAction('dh_phap_tuong', function (ctx, p) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r);
      if (!nv || !p) return 'khong_tick';
      if (p.act === 'ngung_tu') {
        if ((Number(nv.canhGioi) || 0) < 2) { toast('⚠ Cần đạt Trúc Cơ (CG 2) trở lên mới đủ thần thức ngưng tụ Pháp Tướng!'); return 'khong_tick'; }
        if ((Number(nv.linhThach) || 0) < 800) { toast('⚠ Cần 800 Linh Thạch để khai mở Pháp Tướng!'); return 'khong_tick'; }
        nv.linhThach -= 800; d.phapTuong = { id: p.id || 'kiem_ton', lv: 1, exp: 0 };
        var def0 = PHAP_TUONG_LIST.find(function (x) { return x.id === d.phapTuong.id; }) || PHAP_TUONG_LIST[0];
        fxPhapTuongGiangLam(def0, 1, 'NGƯNG TỤ BẢN MỆNH PHÁP TƯỚNG!');
        toast('🌌 Đã ngưng tụ thành công [' + def0.ten + ']!'); return 'khong_tick';
      }
      var pt = d.phapTuong; if (!pt) return 'khong_tick';
      if (p.act === 'doi_loai' && p.id) { pt.id = p.id; toast('🔄 Đã chuyển hóa chân thân Pháp Tướng!'); }
      else if (p.act === 'boi_duong') {
        if (pt.lv >= 4 && pt.exp >= 100) { toast('✦ Pháp Tướng đã đạt viên mãn Bất Diệt Chân Thân!'); return 'khong_tick'; }
        var phiLt = 500 * pt.lv, phiTv = 120 * pt.lv;
        if ((Number(nv.linhThach) || 0) < phiLt || (Number(nv.tuVi) || 0) < phiTv) { toast('⚠ Cần ' + num(phiLt) + ' LT & ' + num(phiTv) + ' Tu Vi để tế luyện!'); return 'khong_tick'; }
        nv.linhThach -= phiLt; nv.tuVi -= phiTv; pt.exp = Math.min(100, (Number(pt.exp) || 0) + 25);
        if (pt.exp >= 100 && pt.lv < 4 && (Number(nv.canhGioi) || 0) >= pt.lv + 1) {
          pt.lv += 1; pt.exp = 0; toast('🌟 Pháp Tướng đột phá lên tầng ' + pt.lv + ': 【' + PT_TANG[pt.lv] + '】!');
        } else toast('🔥 Tế luyện Pháp Tướng: +25% linh tính (' + pt.exp + '%)!');
      } else if (p.act === 'trieu_hoan') {
        var tran = r && r.tran; if (!tran) return 'khong_tick';
        if (tran._dhPtUsed) { toast('🌌 Pháp Tướng đã giáng lâm trong trận này rồi!'); return 'khong_tick'; }
        var def = PHAP_TUONG_LIST.find(function (x) { return x.id === pt.id; }) || PHAP_TUONG_LIST[0];
        tran._dhPtUsed = true; tran._dhPtTurns = 3; tran._dhPtId = def.id; tran._dhPtLv = pt.lv || 1;
        fxPhapTuongGiangLam(def, pt.lv || 1);
        toast('🌌 [' + def.ten + ' · ' + PT_TANG[pt.lv || 1] + '] giáng lâm hộ chủ trong 3 hiệp!');
      }
      return 'khong_tick';
    });
  }
  function registerTamMaActions(mod) {
    mod.addAction('dh_tam_ma_kiep', function (ctx) {
      var r = ctx.run, nv = r && r.nhanVat, d = getData(r);
      var hd = TT.core && dhGet(TT.core, 'progress/heartDemon');
      var stp = TT.core && dhGet(TT.core, 'combat/setup');
      if (!nv || !hd || !stp || typeof hd.slayDemonEnemy !== 'function') {
        toast('Game bản này chưa hỗ trợ Tâm Ma Kiếp.'); return 'khong_tick';
      }
      if (r.tran || (r.active && r.active.id)) {
        toast('Đang trong trận chiến hoặc sự kiện khác!'); return 'khong_tick';
      }
      var tm = Number(nv.chiSo && nv.chiSo.tam_ma) || 0, laMa = nv.path === 'ta';
      if (!laMa) {
        var blk = hd.slayDemonBlock(ctx);
        if (blk) { toast('⚠ ' + blk); return 'khong_tick'; }
      } else {
        if ((Number(nv.canhGioi) || 0) < 1) { toast('⚠ Phải từ Luyện Khí trở lên mới đủ sức dẫn Tâm Ma Kiếp!'); return 'khong_tick'; }
        if (tm < 20) { toast('⚠ Tâm ma chưa tới 20, chưa ngưng tụ thành hình để thôn phệ!'); return 'khong_tick'; }
        if (nv.slayDemonYear !== undefined && (Number(r.nam) || 1000) - nv.slayDemonYear < 5) {
          toast('⚠ Cứ 5 năm mới có thể dẫn Tâm Ma Kiếp một lần!'); return 'khong_tick';
        }
      }
            var fullCtx = Object.assign({}, safe(function () { return TT.game.readCtx(); }, {}), ctx, { run: r, content: ctx.content || TT.content });
      var demon = safe(function () { return hd.slayDemonEnemy(fullCtx); }, null);
      if (!demon || !demon.id) { toast('⚠ Không thể ngưng tụ Tâm Ma Kiếp lúc này!'); return 'khong_tick'; }
      if (laMa) demon.ten = 'Tâm Ma Hóa Thân · ' + (nv.ten || 'Bản Ngã');
      r.tamMa = demon;
      d.slayingDemon = { laMa: laMa, tmBefore: tm };
            var fnStartTm = stp.beginCombat || stp.batDauTran, fnEngTm = stp.engage || stp.giaoChien;
      var builtTm = typeof fnStartTm === 'function' ? safe(function () {
        return fnStartTm(fullCtx, { enemyId: demon.id, ten: demon.ten, muc: demon.muc || 'boss', title: laMa ? 'Thôn Phệ Tâm Ma Kiếp' : 'Trảm Tâm Ma Kiếp', xuTri: false });
      }, null) : null;
      if (!builtTm) { r.tamMa = undefined; delete d.slayingDemon; toast('⚠ Khởi tạo trận Tâm Ma thất bại!'); return 'khong_tick'; }
      r.tran = builtTm;
      if (typeof fnEngTm === 'function') fnEngTm(r.tran);
      if (WIN) { WIN.remove(); WIN = null; }
      return 'khong_tick';
    });
    mod.addAction('dh_tinh_tam', function (ctx) {
      var r = ctx.run, nv = r && r.nhanVat, hd = TT.core && dhGet(TT.core, 'progress/heartDemon');
      if (!nv || !hd || typeof hd.templeCalmBlock !== 'function') return 'khong_tick';
      var blk = hd.templeCalmBlock(ctx);
      if (blk) { toast('⚠ ' + blk); return 'khong_tick'; }
      var cost = Number(hd.templeCost(ctx)) || 0, tm = Number(nv.chiSo && nv.chiSo.tam_ma) || 0;
      var giam = Math.min(tm, Number(hd.templeCalmAmount(tm)) || 0);
      nv.linhThach = Math.max(0, (Number(nv.linhThach) || 0) - cost);
      if (nv.chiSo) nv.chiSo.tam_ma = Math.max(0, tm - giam);
      nv.templeCalmYear = Number(r.nam) || 1000;
      toast('🧘 Nghe kinh tĩnh tâm tại cổ tự: -' + giam + ' Tâm ma' + (cost > 0 ? (' (-' + num(cost) + ' LT)') : '') + '!');
      return 'khong_tick';
    });
  }
    var DAO_CHUONG_INFO = {
    'chuong.sat': { ten: 'Sát Chướng', nguyenNhan: 'Hạ sát/trừ ma quá nhiều hoặc thắng trận liên tục tích tụ sát ý.', goiY: 'Chạm vách bình cảnh rồi bấm [Phá Đạo Chướng] ở trên, hoặc bế quan tĩnh tâm, hành hiệp cứu người tại Thành/Trấn.' },
    'chuong.tham': { ten: 'Tham Chướng', nguyenNhan: 'Tích trữ quá nhiều Linh Thạch vượt ngưỡng cảnh giới hiện tại.', goiY: 'Chạm vách bình cảnh rồi bấm [Phá Đạo Chướng], hoặc tiêu bớt/tán tài mua đan dược, tặng bảo vật cho đồng đạo.' },
    'chuong.tinh': { ten: 'Tình Chướng', nguyenNhan: 'Có đạo lữ, con cái, người thân hoặc tri kỷ sâu đậm níu kéo.', goiY: 'Chạm vách bình cảnh rồi bấm [Phá Đạo Chướng], hoặc cùng tri kỷ tâm sự luận đạo, thăm viếng cố nhân.' },
    'chuong.danh': { ten: 'Danh Chướng', nguyenNhan: 'Đạt thứ hạng danh vọng cao tại khu vực, bị hư danh ràng buộc.', goiY: 'Chạm vách bình cảnh rồi bấm [Phá Đạo Chướng], hoặc ẩn cư nơi Thôn xóm/Ẩn sĩ, tĩnh tâm bế quan.' },
    'chuong.nga': { ten: 'Ngã Chướng', nguyenNhan: 'Thắng liên tiếp nhiều trận mà chưa từng nếm mùi thất bại.', goiY: 'Chạm vách bình cảnh rồi bấm [Phá Đạo Chướng], hoặc khiêu chiến cường địch tại Bí cảnh/Di tích, luận đạo cao nhân.' },
    'chuong.tran': { ten: 'Trần Chướng', nguyenNhan: 'Quanh quẩn quá ít quốc gia/vùng đất, tầm nhìn bị giới hạn.', goiY: 'Chạm vách bình cảnh rồi bấm [Phá Đạo Chướng], hoặc du phương sang các quốc gia, Bí cảnh & Đại tông mới.' },
    'chuong.tu': { ten: 'Tử Chướng', nguyenNhan: 'Từng trọng thương nặng gần chết hoặc tuổi đã cao sát trần thọ nguyên.', goiY: 'Chạm vách bình cảnh rồi bấm [Phá Đạo Chướng], hoặc uống đan dưỡng thọ, xông pha Bí cảnh sinh tử.' },
    'chuong.tri_kien': { ten: 'Tri kiến Chướng', nguyenNhan: 'Lĩnh ngộ quá nhiều công pháp hoặc Ngộ tính cao khiến tri kiến rối loạn.', goiY: 'Chạm vách bình cảnh rồi bấm [Phá Đạo Chướng], hoặc bế quan tham ngộ hợp nhất sở học.' }
  };
  // --- [KHỐI 7/11] ---
    var BC_TEN = { am_thanh: 'Âm Thành', thien_co_cac: 'Thiên Cơ Các', huyet_tri: 'Huyết Trì', hong_hoang_coc: 'Hồng Hoang Cốc', han_bang_dong: 'Hàn Băng Động', thien_loi_tri: 'Thiên Lôi Trì', thu_luyen_thap: 'Thử Luyện Tháp', thuong_hai_thien_cung: 'Thượng Hải Thiên Cung', trieu_khu: 'Triều Khư', van_duoc_vien: 'Vạn Dược Viên', van_thu_coc: 'Vạn Thú Cốc', co_tu_dong_phu: 'Cổ Tu Động Phủ', vuong_lang: 'Vương Lăng' };
  var TEN_NUOC = { ung: 'Đại Ung', thinh: 'Thịnh Quốc', luong: 'Lương Quốc', viem: 'Viêm Quốc', minh: 'Bắc Minh' };
    var HUONG_TU_27 = [
      { id: 'hon_don', ten: '✦ Hỗn Độn Tu (Vạn Pháp)', pham: 'hon_don', he: ALL_9_HE, tc: TC_HON_DON, tags: ['di_bao', 'kiem', 'the', 'ma'], tong: 'Độc Hành Vạn Đạo · Bí Cảnh Thượng Cổ', loi: 'Hỗn Độn Linh Căn (roll 5–9 hệ) + Hỗn Độn Thần Thể 11×11, HP +200%, uy lực 9 hệ +15%.', kvGoiY: ['hon_nguyen', 'van_phap_quy_nguyen', 'cuu_chuyen_linh_thai', 'co_doc_doc_hanh', 'thien_luan'] },
    { id: 'kiem', ten: '★ Kiếm Tu', pham: 'thien', he: ['kim'], tc: 'the_chat.kiem_cot', tags: ['kiem'], tong: 'Thanh Vân Kiếm Tông · Mộ Dung Gia', loi: 'Dồn sát thương bạo kích, phá thuẫn kết liễu nhanh.', kvGoiY: ['hon_nguyen', 'vo_thuong_kiem_y', 'kiem_dao', 'canh_kim_liet_phong', 'nhat_kich_tat_sat'] },
    { id: 'the', ten: '★ Thể Tu', pham: 'song', he: ['tho', 'kim'], tc: 'the_chat.hoang_co', tags: ['the'], tong: 'Huyền Vũ Môn · Thử Luyện Tháp', loi: 'Khí huyết siêu dày, hồi phục bền bỉ khi vượt cấp.' },
    { id: 'dan', ten: '★ Đan Tu', pham: 'song', he: ['moc', 'hoa'], tc: 'the_chat.bach_thao', tags: ['dan'], tong: 'Đan Hà Cốc · Vạn Dược Viên', loi: 'Luyện đan tự cung tự cấp, tăng chỉ số bản nguyên.' },
    { id: 'hoa_phap', ten: '★ Hỏa Tu', pham: 'thien', he: ['hoa'], tc: 'the_chat.liet_duong', tags: ['hoa_phap'], tong: 'Đan Hà Cốc · Phượng Thị', loi: 'Bùng nổ hỏa sát & thiêu đốt diện rộng.' },
    { id: 'phat', ten: 'Phật Tu', pham: 'song', he: ['kim', 'tho'], tc: TC_VO_CAU, tags: ['phat'], tong: 'Kim Cương Tự (Viêm Quốc)', loi: 'Phòng ngự kim cang, khắc chế Ma, Thi, Quỷ đạo.' },
    { id: 'am', ten: 'Nhạc Tu', pham: 'song', he: ['phong', 'thuy'], tc: TC_VO_CAU, tags: ['am'], tong: 'Thúy Hạc Tông · Phường thị lớn', loi: 'Dùng âm luật khống chế diện rộng và đánh liên hoàn.' },
    { id: 'nho', ten: 'Nho Tu', pham: 'song', he: ['kim', 'moc'], tc: TC_VO_CAU, tags: ['nho'], tong: 'Lý Thị & Hoàng Phủ Gia', loi: 'Hạo nhiên chính khí áp chế toàn bộ tà tu.' },
    { id: 'khi', ten: 'Khí Tu', pham: 'song', he: ['hoa', 'kim'], tc: 'the_chat.thiet_cot', tags: ['khi'], tong: 'Thiên Cơ Các · Thái Dương Tông', loi: 'Tự rèn thần binh & tế luyện bản mệnh pháp bảo.' },
    { id: 'phu', ten: 'Phù Tu', pham: 'song', he: ['loi', 'hoa'], tc: 'the_chat.huyet_ho', tags: ['phu'], tong: 'Tiên Ngọc Tông · Gia Cát Gia', loi: 'Tế phù tạo thuẫn dày và oanh tạc linh phù.' },
    { id: 'tran', ten: 'Trận Tu', pham: 'song', he: ['thuy', 'tho'], tc: 'the_chat.huyen_vu', tags: ['tran'], tong: 'Huyền Vũ Môn · Thiên Cơ Các', loi: 'Bày trận khống chế toàn trường, giải cấm chế bí cảnh.' },
    { id: 'ngu_thu', ten: 'Ngự Thú Sư', pham: 'song', he: ['moc', 'tho'], tc: 'the_chat.am_hon', tags: ['ngu_thu', 'ngu_linh'], tong: 'Tịch Long Tông · Vạn Thú Cốc', loi: 'Nuôi dưỡng linh thú hợp kích & thám hiểm thu tài nguyên.' },
    { id: 'khoi_loi', ten: 'Khôi Lỗi Sư', pham: 'song', he: ['tho', 'kim'], tc: 'the_chat.thiet_cot', tags: ['khoi_loi', 'ngu_linh'], tong: 'Tiên Đạo Khôi Tông · Thiên Cơ Các', loi: 'Chế tạo khôi lỗi đỡ đòn tuyến đầu & xả hỏa lực.' },
    { id: 'kim_phap', ten: 'Kim Tu', pham: 'thien', he: ['kim'], tc: 'the_chat.kiem_cot', tags: ['kim_phap'], tong: 'Thanh Vân Tông · Thái Dương Tông', loi: 'Sát phạt sắc bén, xuyên giáp kết liễu mục tiêu.' },
    { id: 'moc_phap', ten: 'Mộc Tu', pham: 'thien', he: ['moc'], tc: 'the_chat.bach_thao', tags: ['moc_phap'], tong: 'Đan Hà Cốc · Vạn Dược Viên', loi: 'Sinh sinh bất tức, hồi phục & rút sinh lực địch.' },
    { id: 'thuy_phap', ten: 'Thủy Tu', pham: 'thien', he: ['thuy'], tc: 'the_chat.huyet_giao', tags: ['thuy_phap'], tong: 'Nam Cung Gia · Triều Khư Thủy Cung', loi: 'Lấy nhu thắng cương, giảm tốc địch & hồi linh lực.' },
    { id: 'tho_phap', ten: 'Thổ Tu', pham: 'thien', he: ['tho'], tc: 'the_chat.huyen_vu', tags: ['tho_phap'], tong: 'Huyền Vũ Môn · Hạ Hầu Gia', loi: 'Giáp dày khiên chắc, phản sát thương bền bỉ.' },
    { id: 'loi_phap', ten: 'Lôi Tu', pham: 'bien_di', he: ['loi'], tc: TC_HON_DON, tags: ['loi_phap'], tong: 'Bí cảnh Thiên Lôi Trì · Phường thị cao', loi: 'Thiên lôi cuồng bạo, gây tê liệt & khắc Thi, Quỷ.' },
    { id: 'bang_phap', ten: 'Băng Tu', pham: 'bien_di', he: ['bang'], tc: 'the_chat.cuu_am', tags: ['bang_phap'], tong: 'Bí cảnh Hàn Băng Động · Đông Phương Gia', loi: 'Đóng băng khống chế lượt đánh & dồn sát thương.' },
    { id: 'phong_phap', ten: 'Phong Tu', pham: 'bien_di', he: ['phong'], tc: 'the_chat.huyet_bang', tags: ['phong_phap'], tong: 'Ngân Hạc Tông · Phượng Dực Tông', loi: 'Tốc độ xuất chiêu cực cao, né tránh linh hoạt.' },
    { id: 'ma', ten: 'Ma Tu', pham: 'song', he: ['am', 'hoa'], tc: 'the_chat.cuu_u', tags: ['ma'], tong: 'Huyết Sát Tông · Quỷ Thị', loi: 'Bạo phát ma công cực hạn, sát thương hủy diệt.' },
    { id: 'ma_huyet', ten: 'Huyết Tu', pham: 'song', he: ['am', 'thuy'], tc: 'the_chat.cuu_u', tags: ['ma_huyet', 'ma'], tong: 'Huyết Sát Tông · Bí cảnh Huyết Trì', loi: 'Hút máu hồi phục trực tiếp qua đòn đánh.' },
    { id: 'thi', ten: 'Thi Tu', pham: 'song', he: ['am', 'tho'], tc: 'the_chat.am_hon', tags: ['thi', 'ngu_linh'], tong: 'U Chung Phái · Bí cảnh Âm Thành', loi: 'Luyện hóa cương thi kim giáp làm lá chắn thép.' },
    { id: 'quy', ten: 'Quỷ Tu', pham: 'song', he: ['am', 'bang'], tc: 'the_chat.am_hon', tags: ['quy', 'ngu_linh'], tong: 'Cửu Cốt Tông · Bí cảnh Âm Thành', loi: 'Triệu hồi oán linh quấy nhiễu thần thức & rút linh lực.' },
    { id: 'doc', ten: 'Độc Tu', pham: 'song', he: ['moc', 'am'], tc: 'the_chat.van_doc', tags: ['doc'], tong: 'Tử Liên Tông · Quỷ Thị', loi: 'Gieo kịch độc bào mòn sinh lực bất chấp giáp dày.' },
    { id: 'hop_hoan', ten: 'Hợp Hoan Tu', pham: 'song', he: ['am', 'hoa'], tc: 'the_chat.huyet_ho', tags: ['hop_hoan'], tong: 'Thái Chung Phái · Quỷ Thị', loi: 'Mị hoặc khống chế tâm trí & song tu tăng tu vi.' },
    { id: 'am_phap', ten: 'Ám Tu', pham: 'bien_di', he: ['am'], tc: 'the_chat.cuu_u', tags: ['am_phap'], tong: 'Bí cảnh Âm Thành · Quỷ Thị Tà Đạo', loi: 'Thôn phệ sinh lực trong bóng tối, khắc Phật & Lôi.' },
        { id: 'am_sat', ten: 'Thích Khách', pham: 'bien_di', he: ['phong', 'am'], tc: 'the_chat.cuu_u', tags: ['am_sat', 'liem_tuc'], tong: 'Bí cảnh Âm Thành · Quỷ Thị Tà Đạo', loi: 'Liễm tức ẩn hình, bạo kích chí mạng ngay hiệp đầu.' }
  ];
  var KHAC_CHE_28 = {
    hon_don: 'Khắc: Đa hệ xoay chuyển (×1.3), áp chế mọi đơn hệ · Bị khắc: Đối thủ dồn sát thương cực đoan đầu trận',
    kiem: 'Khắc: Phù, Trận, Thổ (Trọng kích phá thuẫn ×1.5) · Bị khắc: Băng, Thủy, Thể (Phản chấn & rút linh lực)',
    the: 'Khắc: Kiếm, Thích Khách, Phong (Giáp dày chống dồn sát thương) · Bị khắc: Độc, Mộc, Hỏa (Bào mòn bỏ qua giáp)',
    dan: 'Khắc: Các hệ đánh tiêu hao dài hơi (Hồi phục & kháng độc) · Bị khắc: Trận Tu (Giảm 50% hồi máu) & Kiếm/Ma dồn sát',
    hoa_phap: 'Khắc: Kim, Kiếm, Mộc (Hỏa khắc Kim ×1.3 & thiêu đốt) · Bị khắc: Thủy, Băng (Thủy khắc Hỏa ×1.3)',
    phat: 'Khắc: Ma, Huyết, Thi, Quỷ, Ám (Chính khí khắc tà ×1.5) · Bị khắc: Độc, Trận (Bào mòn & phong ấn hồi phục)',
    am: 'Khắc: Ngự Thú, Khôi Lỗi, Thi, Quỷ (Khống chế diện rộng) · Bị khắc: Thích Khách, Phong, Kiếm (Bị áp sát kết liễu nhanh)',
    nho: 'Khắc: Ma, Huyết, Thi, Quỷ, Hợp Hoan (Pháp chỉ khắc tà ×1.5) · Bị khắc: Thể, Thổ (Thiếu sát thương xuyên giáp)',
    khi: 'Khắc: Phù, Trận, Thổ (Pháp bảo uy lực cao phá thuẫn) · Bị khắc: Thủy, Băng, Hỏa (Hỏa khắc Kim ×1.3)',
    phu: 'Khắc: Đan, Mộc, Ngự Thú (Oanh tạc linh phù diện rộng) · Bị khắc: Kiếm, Kim, Thể (Trọng kích phá thuẫn ×1.5)',
    tran: 'Khắc: Đan, Mộc, Huyết, Phật (Giảm 50% hồi máu & lá chắn) · Bị khắc: Kiếm, Khí, Hỏa (Phá trận nhãn nhanh)',
    ngu_thu: 'Khắc: Thể, Thổ, Nho (Lấy đông đánh ít, chia sát thương) · Bị khắc: Nhạc, Hỏa, Băng (Sát thương & khống chế diện rộng)',
    khoi_loi: 'Khắc: Độc, Quỷ, Thích Khách (Khôi lỗi miễn nhiễm độc/tâm trí) · Bị khắc: Lôi, Hỏa, Kiếm (Phá giáp & tê liệt)',
    kim_phap: 'Khắc: Mộc, Đan, Phù (Kim khắc Mộc ×1.3 & xuyên giáp) · Bị khắc: Hỏa (Hỏa khắc Kim ×1.3)',
    moc_phap: 'Khắc: Thổ, Thể (Mộc khắc Thổ ×1.3 & hút sinh lực) · Bị khắc: Kim, Kiếm, Hỏa (Kim khắc Mộc ×1.3)',
    thuy_phap: 'Khắc: Hỏa, Ma, Phong (Thủy khắc Hỏa ×1.3, phản đòn rút linh lực) · Bị khắc: Thổ, Mộc (Thổ khắc Thủy ×1.3)',
    tho_phap: 'Khắc: Thủy, Lôi, Kiếm (Thổ khắc Thủy ×1.3, thuẫn dày phản chấn) · Bị khắc: Mộc, Độc (Mộc khắc Thổ ×1.3)',
    loi_phap: 'Khắc: Ám, Ma, Huyết, Thi, Quỷ (Đặc khắc Ám ×1.3 & tê liệt) · Bị khắc: Thổ, Thể (Chịu đòn & kháng khống chế)',
    bang_phap: 'Khắc: Phong, Thích Khách, Hỏa (Đóng băng kích nổ ×1.5) · Bị khắc: Hỏa, Thể (Giải băng & chống chịu)',
    phong_phap: 'Khắc: Nho, Đan, Trận (Tốc độ cao ra tay trước liên hoàn) · Bị khắc: Băng, Thủy, Thổ (Làm chậm & phản chấn)',
    ma: 'Khắc: Đan, Mộc, Hợp Hoan (Bạo phát hủy diệt) · Bị khắc: Phật, Nho, Lôi (Chính khí ×1.5 & Lôi đặc khắc Ám ×1.3)',
    ma_huyet: 'Khắc: Thể, Thổ (Hút máu đánh cù cưa) · Bị khắc: Phật, Lôi, Trận (Khắc tà & giảm 50% hồi phục)',
    thi: 'Khắc: Kiếm, Phong, Độc (Cương thi giáp thép đỡ đòn) · Bị khắc: Lôi, Hỏa, Phật (Đặc khắc Ám/Thi & thiêu đốt)',
    quy: 'Khắc: Nho, Thổ, Đan (Rút linh lực & quấy nhiễu thần thức) · Bị khắc: Lôi, Phật, Nhạc (Đặc khắc Ám ×1.3 & thanh tẩy)',
    doc: 'Khắc: Thể, Thổ, Phật (Kịch độc rút máu bỏ qua giáp ×1.3) · Bị khắc: Đan, Mộc, Khôi Lỗi (Kháng độc & giải trừ)',
    hop_hoan: 'Khắc: Kiếm, Ma, Khí (Mị hoặc khống chế lượt đánh) · Bị khắc: Phật, Nho, Quỷ (Đạo tâm vững & miễn nhiễm tâm trí)',
    am_phap: 'Khắc: Phật, Mộc, Đan (Thôn phệ sinh lực trong bóng tối) · Bị khắc: Lôi, Nho (Lôi đặc khắc Ám ×1.3)',
    am_sat: 'Khắc: Nhạc, Phù, Đan, Hỏa (Bạo kích hiệp đầu kết liễu) · Bị khắc: Thể, Thổ, Băng (Giáp dày & đóng băng phản công)'
  };
    var _ENC_ITEM_MAP = null;
  function giaiMaNguonGoc(it) {
    if (TT && TT.content && TT.content.encounters && it && it.id) {
      if (!_ENC_ITEM_MAP) {
        _ENC_ITEM_MAP = {};
        var raw = TT.content.encounters, list = typeof raw.values === 'function' ? Array.from(raw.values()) : Object.values(raw);
        list.forEach(function (ev) {
          if (!ev || !ev.ten) return;
          var bcs = (ev.tags && Array.isArray(ev.tags.bi_canh)) ? ev.tags.bi_canh.map(function (b) { return BC_TEN[b] || b; }).join('/') : '';
          var lbl = '[' + ev.ten + ']' + (bcs ? ' (' + bcs + ')' : ''), m = JSON.stringify(ev).match(/"item\.[a-zA-Z0-9_]+"/g);
          if (m) m.forEach(function (tok) { var id = tok.slice(1, -1); if (!_ENC_ITEM_MAP[id]) _ENC_ITEM_MAP[id] = []; if (_ENC_ITEM_MAP[id].length < 2 && _ENC_ITEM_MAP[id].indexOf(lbl) === -1) _ENC_ITEM_MAP[id].push(lbl); });
        });
      }
      var hits = _ENC_ITEM_MAP[it.id];
      if (hits && hits.length) return 'Sự kiện rơi: ' + hits.join(', ');
    }
    var thuoc = String((it && it.thuoc) || '');
    if (thuoc.indexOf('tong_mon:') === 0) { var p = thuoc.split(':'); return 'Tông môn / Gia tộc tại ' + (TEN_NUOC[p[1]] || p[1]); }
    return 'Phường thị tu sĩ · Tông môn bản địa · Kỳ ngộ du phương';
  }
   // --- [KHỐI 8/11] ---
  var selPhamCache = '', selHeCache = null, selTcCache = '', kvTierFilter = 'all', kvSearchKw = '', kvInspectId = '';
  function renderBanNguyenTab(body, run, redraw) {
    var nv = run.nhanVat, d = getData(run);
        var subBar = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
    new Array(new Array('kv', '✦ Khí Vận'), new Array('tt', '🧬 Tẩy Tủy'), new Array('pt', '🌌 Pháp Tướng'), new Array('dc', '⚡ Đạo Chướng')).forEach(function (s) {
      var b = btn(s[1], function () { CFG.bnSub = s[0]; saveCfg(); redraw(); }, CFG.bnSub === s[0]); b.style.padding = '5px 2px'; b.style.fontSize = '10px'; subBar.append(b);
    });
    body.append(subBar);
                if (CFG.bnSub === 'kv') {
      ensureKvFxCss();
      var list = getKvList(run), owned = new Set(list.map(function (x) { return x.id; })), chuaChotTt = !d.tienThienLocked;
      var ttKv = list[0], ttTr = KV_TIER[ttKv.tier] || KV_TIER.thanh;
      if (Array.isArray(d.pendingTienThien) && d.pendingTienThien.length && chuaChotTt) {
        body.append(btn('✦ Mở Bảng Chọn 5 Tiên Thiên Khí Vận Đang Chờ', function () { moBangChon5KhiVan(run, 'tien_thien', redraw); }, true));
      }
      if (Array.isArray(d.pendingHauThien) && d.pendingHauThien.length) {
        body.append(btn('🌿 Mở Bảng Chọn 5 Hậu Thiên Khí Vận Đang Chờ', function () { moBangChon5KhiVan(run, 'hau_thien', redraw); }, true));
      }
      var f1 = el('div', 'padding:8px;border:1.5px solid ' + ttTr.vien + ';border-left:4px solid ' + ttTr.vien + ';border-radius:6px;background:' + ttTr.nen + ';' + (ttTr.bong ? 'box-shadow:' + ttTr.bong + ';' : '') + 'display:grid;gap:5px;');
      if (ttTr.cls) f1.className = ttTr.cls;
      var t1Row = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;');
      var t1Title = el('span', 'font-weight:700;font-size:13.5px;color:' + ttTr.mau + ';', chuaChotTt ? '⏳ Chưa Chốt Tiên Thiên (Bấm chọn bên dưới)' : ('★ ' + ttKv.ten));
      if (ttTr.txtCls) t1Title.className = ttTr.txtCls;
      var t1Seal = el('span', 'color:' + ttTr.mau + ';', chuaChotTt ? 'CHỜ CHỌN' : (ttTr.trien || '')); t1Seal.className = 'td-dh-seal';
      t1Row.append(t1Title, t1Seal);
      f1.append(el('div', 'font-weight:700;font-size:10.5px;color:' + (ttTr.sub || '#fef3c7') + ';opacity:.92;', '✦ TIÊN THIÊN KHÍ VẬN (' + (chuaChotTt ? 'Đầu kiếp · Chọn 1 trong 5' : ('Đã định mệnh · ' + ttTr.ten)) + ')'), t1Row,
        el('div', 'font-size:11px;color:#f8fafc;text-shadow:0 1px 2px rgba(0,0,0,.75);', chuaChotTt ? 'Hãy mở bảng chọn 1 trong 5 Tiên Thiên Khí Vận hoặc roll lại miễn phí vô hạn trước khi chốt.' : ttKv.moTa));
      if (chuaChotTt) f1.append(btn('🎲 Nghịch Thiên Cải Mệnh (Roll Lại Free Vô Hạn)', function () { TT.game.modAction(MOD_ID, 'dh_quay_kv', {}); moBangChon5KhiVan(run, 'tien_thien', redraw); redraw(); }, true));
            var htList = list.slice(1), f2 = el('div', 'padding:8px;border:1.5px solid #0f766e;border-radius:6px;background:#f0fdfa;display:grid;gap:5px;');
      f2.append(el('div', 'font-weight:700;font-size:11px;color:#0f766e;', '🌿 HẬU THIÊN KHÍ VẬN (' + htList.length + '/9 · Tổng: ' + list.length + '/10)'));
      new Array(0, 1, 2, 3, 4, 5, 6, 7, 8).forEach(function (idx) {
        var kv = htList[idx];
        if (!kv) {
          var emp = el('div', 'padding:5px 8px;border:1px dashed #99f6e4;border-left:3.5px solid #99f6e4;border-radius:5px;background:rgba(255,255,255,.65);font-size:10.5px;color:#64748b;', '◇ Khe Hậu Thiên #' + (idx + 1) + '/9: Chưa lĩnh ngộ (Đột phá đại cảnh giới hoặc kỳ ngộ để nhận)');
          f2.append(emp); return;
        }
        var tr = KV_TIER[kv.tier] || KV_TIER.thanh, bx = el('div', 'padding:6px 8px;border:1.5px solid ' + tr.vien + ';border-left:4px solid ' + tr.vien + ';border-radius:5px;background:' + tr.nen + ';' + (tr.bong ? 'box-shadow:' + tr.bong + ';' : '') + 'display:grid;gap:2px;');
        if (tr.cls) bx.className = tr.cls;
        var hRow = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;');
        var hTitle = el('span', 'font-weight:700;font-size:12px;color:' + tr.mau + ';', '✦ #' + (idx + 1) + ' ' + kv.ten);
        if (tr.txtCls) hTitle.className = tr.txtCls;
        var hSeal = el('span', 'color:' + tr.mau + ';', tr.trien || ''); hSeal.className = 'td-dh-seal';
        hRow.append(hTitle, hSeal); bx.append(hRow, el('div', 'font-size:10.5px;color:#f8fafc;text-shadow:0 1px 2px rgba(0,0,0,.7);', kv.moTa));
        f2.append(bx);
      });
      body.append(f1, f2);
            var f3 = el('div', 'padding:8px;border:1.5px solid #0f766e;border-radius:6px;background:#fff;display:grid;gap:6px;');
      f3.append(el('div', 'font-weight:700;font-size:11px;color:#0f766e;', '🔍 TRA CỨU KHO KHÍ VẬN (' + KHI_VAN.length + ' Khí Vận)'));
      var filterRow = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      var selTier = el('select', 'width:100%;padding:5px;border:1px solid #0f766e;border-radius:4px;background:#f0fdfa;font-size:11px;font-weight:700;color:#134e4a;');
      new Array(new Array('all', 'Phẩm: Tất cả'), new Array('tien', 'Tiên Phẩm'), new Array('than', 'Thần Phẩm'), new Array('thanh', 'Thánh Phẩm'), new Array('dia', 'Địa Phẩm')).forEach(function (t) { var v = t.shift(), lb = t.shift(), o = el('option', '', lb); o.value = v; selTier.append(o); });
      selTier.value = kvTierFilter;
      var filtered = KHI_VAN.filter(function (x) { return kvTierFilter === 'all' || x.tier === kvTierFilter; });
      if (!filtered.some(function (x) { return x.id === kvInspectId; })) kvInspectId = (filtered[0] && filtered[0].id) || ttKv.id;
      selTier.onchange = function () { kvTierFilter = selTier.value; var fl = KHI_VAN.filter(function (x) { return kvTierFilter === 'all' || x.tier === kvTierFilter; }); kvInspectId = (fl[0] && fl[0].id) || ''; redraw(); };
      var selKv = el('select', 'width:100%;padding:5px;border:1px solid #0f766e;border-radius:4px;background:#fff;font-size:11px;font-weight:700;color:#134e4a;');
      filtered.forEach(function (x) { var xt = KV_TIER[x.tier] || KV_TIER.thanh, o = el('option', '', (owned.has(x.id) ? '★ ' : '') + x.ten + ' [' + (xt.trien || '') + ']'); o.value = x.id; selKv.append(o); });
      selKv.value = kvInspectId; selKv.onchange = function () { kvInspectId = selKv.value; redraw(); };
      filterRow.append(selTier, selKv);
      var inspKv = KHI_VAN.find(function (x) { return x.id === kvInspectId; }) || filtered[0] || ttKv;
      var iTr = KV_TIER[inspKv.tier] || KV_TIER.thanh;
      var descBox = el('div', 'padding:7px 8px;border:1.5px solid ' + iTr.vien + ';border-left:4px solid ' + iTr.vien + ';border-radius:5px;background:' + iTr.nen + ';' + (iTr.bong ? 'box-shadow:' + iTr.bong + ';' : '') + 'display:grid;gap:4px;');
      if (iTr.cls) descBox.className = iTr.cls;
      var dTitle = el('div', 'font-weight:700;font-size:12px;color:' + iTr.mau + ';', '📜 ' + inspKv.ten + ' — ' + iTr.ten);
      if (iTr.txtCls) dTitle.className = iTr.txtCls;
      descBox.append(dTitle, el('div', 'font-size:11px;color:#f8fafc;text-shadow:0 1px 2px rgba(0,0,0,.7);', inspKv.moTa));
            f3.append(filterRow, descBox);
            var f4 = el('div', 'padding:8px;border:1px dashed #0f766e;border-radius:6px;background:#f0fdfa;display:grid;gap:3px;font-size:10.5px;color:#134e4a;');
      f4.append(el('div', 'font-weight:700;color:#0f766e;', '📖 CHÚ GIẢI PHẨM CẤP, TỶ LỆ & CÁCH NHẬN'),
        el('div', '', '• Phẩm cấp theo màu: Đỏ hoàng kim chữ vàng (Tiên Phẩm) · Tím (Thần Phẩm) · Xanh lam (Thánh Phẩm) · Xanh lục (Địa Phẩm).'),
        el('div', '', '• Roll Tiên Thiên (đầu kiếp): Đưa ra 5 lựa chọn (Tiên 5% · Thần 15% · Thánh 35% · Địa 45%), được Nghịch Thiên Cải Mệnh miễn phí vô hạn trước khi chốt.'),
        el('div', '', '• Roll Hậu Thiên (đột phá đại cảnh giới): Đưa ra 5 lựa chọn (Thần 20% · Thánh 40% · Địa 40%), có thể chọn đổi khí vận cũ khi đã đủ tối đa 10.'),
        el('div', '', '• Cách nhận Tam Ma Bảo: Sở hữu [Ma Thần Giáng Thế] nhận trọn bộ đầu kiếp; các khí vận khác nhặt riêng lẻ qua kỳ ngộ Ma Đạo (Tâm ma ≥ 10 / tà tu) hoặc kế thừa qua Luân Hồi Ấn.'));
      body.append(f3, f4);
        } else if (CFG.bnSub === 'tt') {
      if (!selPhamCache) selPhamCache = (nv.linhCan && nv.linhCan.pham) || 'thien';
      if (!selHeCache) selHeCache = new Set((nv.linhCan && nv.linhCan.he) || ['kim']);
      if (!selTcCache) selTcCache = nv.theChat || 'the_chat.pham_the';
            if (selPhamCache === 'hon_don') selPhamCache = LC_HD_PHAM;
      var hasHonDonLc = isHonDonLc(nv.linhCan);
      var selP = el('select', 'width:100%;padding:6px;border:1px solid #0f766e;border-radius:5px;background:#fff;font-weight:700;font-size:11.5px;');
      [[LC_HD_PHAM, 'Hỗn Độn Linh Căn (Roll 5–9 hệ)'], ['thien', 'Thiên Linh Căn'], ['bien_di', 'Biến Dị Linh Căn'], ['song', 'Song Linh Căn'], ['tap', 'Tạp Linh Căn'], ['ngu_hanh', 'Ngũ Hành Linh Căn'], ['vo', 'Vô Linh Căn']].forEach(function (p) { var o = el('option', '', 'Phẩm chất: ' + p[1]); o.value = p[0]; selP.append(o); });
      selP.value = selPhamCache; selP.onchange = function () { selPhamCache = selP.value; redraw(); };
      var selTc = el('select', 'width:100%;padding:6px;border:1px solid #0f766e;border-radius:5px;background:#fff;font-weight:700;font-size:11.5px;');
      var allTc = (TT.content && TT.content.theChat) ? Array.from(TT.content.theChat.values()) : [];
      allTc.forEach(function (tc) {
        var locked = tc.id === TC_HON_DON && !hasHonDonLc;
        var o = el('option', '', 'Thể chất: ' + (tc.ten || tc.id) + (locked ? ' [🔒 Cần Hỗn Độn Linh Căn]' : ''));
        o.value = tc.id; o.disabled = locked; selTc.append(o);
      });
      if (selTcCache === TC_HON_DON && !hasHonDonLc) selTcCache = nv.theChat || 'the_chat.pham_the';
      selTc.value = selTcCache; selTc.onchange = function () { selTcCache = selTc.value; redraw(); };
      body.append(selP, selTc);
            if (selPhamCache === LC_HD_PHAM) {
        var curH = hasHonDonLc ? ('Đang sở hữu (' + nv.linhCan.he.length + ' hệ): ' + nv.linhCan.he.join(', ').toUpperCase()) : 'Chưa kích hoạt — bấm bên dưới để roll ngẫu nhiên 5–9 hệ.';
        body.append(tipBox('Hỗn Độn Linh Căn tự động roll ngẫu nhiên 5–9 hệ trong 9 hệ nguyên tố & mở khóa Hỗn Độn Thần Thể. ' + curH));
      } else {
        var gridHe = el('div', 'display:grid;grid-template-columns:repeat(5,1fr);gap:4px;');
        [['kim', 'Kim'], ['moc', 'Mộc'], ['thuy', 'Thủy'], ['hoa', 'Hỏa'], ['tho', 'Thổ'], ['bang', 'Băng'], ['loi', 'Lôi'], ['phong', 'Phong'], ['am', 'Ám'], ['vo_sac', 'Vô sắc']].forEach(function (h) {
          var on = selHeCache.has(h[0]), b = btn((on ? '✓ ' : '') + h[1], function () { if (on) selHeCache.delete(h[0]); else selHeCache.add(h[0]); redraw(); }, on); b.style.padding = '5px 2px'; b.style.fontSize = '10.5px'; gridHe.append(b);
        });
        body.append(gridHe);
      }
      var rCf = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      rCf.append(btn(selPhamCache === LC_HD_PHAM ? '🎲 Roll Hỗn Độn Linh Căn' : '✨ Đổi Linh Căn', function () { TT.game.modAction(MOD_ID, 'dh_doi_lc', { pham: selPhamCache, he: Array.from(selHeCache) }); if (selPhamCache !== LC_HD_PHAM) toast('Đã tái tạo Linh Căn!'); redraw(); }, true),
        btn('🧬 Đổi Thể Chất', function () { TT.game.modAction(MOD_ID, 'dh_doi_tc', { theChatId: selTcCache }); if (selTcCache !== TC_HON_DON || hasHonDonLc) toast('Đã đổi Thể Chất!'); redraw(); }, true, selTcCache === TC_HON_DON && !hasHonDonLc));
            body.append(rCf);
    } else if (CFG.bnSub === 'pt') {
      var pt = d.phapTuong, cgNow = Number(nv && nv.canhGioi) || 0;
      body.append(tipBox('Tiên Thiên Bản Mệnh Pháp Tướng: Triệu hoán chân thân giáng lâm 3 hiệp trong chiến đấu, tăng mạnh công/thủ và xuất thần thông hộ chủ cuối mỗi hiệp.'));
      if (!pt) {
        var boxInit = el('div', 'padding:8px;background:#f0fdfa;border:1.5px solid #0f766e;border-radius:6px;display:grid;gap:6px;font-size:11px;');
        boxInit.append(el('div', 'font-weight:700;color:#0f766e;', '🌌 KHAI MỞ TIÊN THIÊN BẢN MỆNH PHÁP TƯỚNG'), el('div', 'color:#334155;', '• Yêu cầu: Đạt Trúc Cơ (CG 2) trở lên & 800 Linh Thạch để ngưng tụ Pháp Tướng đầu tiên.'));
        var selInit = el('select', 'width:100%;padding:6px;border:1px solid #0f766e;border-radius:5px;background:#fff;font-weight:700;font-size:11.5px;');
        PHAP_TUONG_LIST.forEach(function (x) { var o = el('option', '', '🌌 ' + x.ten); o.value = x.id; selInit.append(o); });
        boxInit.append(selInit, btn('✨ Ngưng Tụ Pháp Tướng (800 LT)', function () { TT.game.modAction(MOD_ID, 'dh_phap_tuong', { act: 'ngung_tu', id: selInit.value }); redraw(); }, cgNow >= 2, cgNow < 2));
        body.append(boxInit);
      } else {
        var curDef = PHAP_TUONG_LIST.find(function (x) { return x.id === pt.id; }) || PHAP_TUONG_LIST[0], lv = pt.lv || 1;
                var cardPt = el('div', 'padding:9px;background:' + curDef.bg + ';border:2px solid ' + curDef.mau + ';border-radius:8px;color:#f8fafc;display:grid;gap:5px;font-size:11px;');
        var atkPct = curDef.atk ? Math.round((curDef.atk + (lv - 1) * 0.1) * 100) : 0, defPct = curDef.def ? Math.round((curDef.def + (lv - 1) * 0.08) * 100) : 0;
        cardPt.append(
          el('div', 'font-weight:700;font-size:13px;color:' + curDef.mau + ';', '🌌 ' + curDef.ten + ' 【' + PT_TANG[lv] + ' · Tầng ' + lv + '/4】'),
          el('div', 'color:#fef08a;font-weight:600;', '• Linh tính bồi dưỡng: ' + (pt.exp || 0) + '% (Đạt 100% & CG ' + (lv + 1) + ' tự đột phá tầng kế)'),
          el('div', 'color:#cbd5e1;', '• Hiệu lực khi giáng lâm (3 hiệp): ' + (atkPct ? ('+' + atkPct + '% Sát thương · ') : '') + (defPct ? ('-' + defPct + '% ST gánh chịu · ') : '') + curDef.desc)
        );
        var selSwap = el('select', 'width:100%;padding:6px;border:1px solid #0f766e;border-radius:5px;background:#fff;font-weight:700;font-size:11px;');
        PHAP_TUONG_LIST.forEach(function (x) { var o = el('option', '', 'Chuyển hóa: ' + x.ten); o.value = x.id; selSwap.append(o); });
        selSwap.value = pt.id; selSwap.onchange = function () { TT.game.modAction(MOD_ID, 'dh_phap_tuong', { act: 'doi_loai', id: selSwap.value }); redraw(); };
        var isMaxPt = lv >= 4 && (pt.exp || 0) >= 100;
        var rPtAct = el('div', 'display:grid;grid-template-columns:1fr 1.4fr;gap:4px;');
        rPtAct.append(
          btn('👁 Xem Hiệu Ứng', function () { fxPhapTuongGiangLam(curDef, lv); }, false),
          btn(isMaxPt ? '✦ Đã Đạt Viên Mãn' : ('🔥 Tế Luyện (' + num(500 * lv) + ' LT)'), function () { TT.game.modAction(MOD_ID, 'dh_phap_tuong', { act: 'boi_duong' }); redraw(); }, !isMaxPt, isMaxPt)
        );
        body.append(cardPt, selSwap, rPtAct);
      }
    } else renderDaoChuongSub(body, nv, redraw);
  }
  // --- [KHỐI 9/11] ---
        function renderDaoChuongSub(body, nv, redraw) {
    var ob = TT.core['progress/obstacle'], cc = TT.core['character/character'], ct = TT.content && TT.content.obstacles;
    var defs = ct && typeof ct.values === 'function' ? Array.from(ct.values()) : [];
    var defOf = function (id) {
      var d = ct && typeof ct.get === 'function' && ct.get('chuong.' + id), f = DAO_CHUONG_INFO['chuong.' + id];
      return d || (f && { ten: f.ten, goi_y: f.goiY }) || { ten: id, goi_y: '' };
    };
    var txt = function (k, v) { return safe(function () { return ob.enlightenmentText(k, v); }, String(k)); };
        var curBag = 50 + Math.min(450, Math.max(0, Number(nv.oTuiThem) || 0)), pend = nv.pendingEnlightenment, cur = nv.obstacle && nv.obstacle.id;
    var chan = Boolean(cur && !pend && safe(function () { return cc.activeObstacle(nv); }, false));
    var rUt = el('div', 'display:grid;grid-template-columns:' + (curBag >= 500 ? '1fr' : '1fr 1fr') + ';gap:4px;');
    if (curBag < 500) rUt.append(btn('🎒 Mở Túi ' + curBag + '/500', function () { TT.game.modAction(MOD_ID, 'dh_mo_tui', {}); redraw(); }, false, false));
    rUt.append(btn('✨ Phá Đạo Chướng', function () { TT.game.modAction(MOD_ID, 'dh_pha_chuong', {}); redraw(); }, true, !chan));
    var box = el('div', 'padding:7px;background:#f0fdfa;border-left:4px solid #0f766e;border-radius:5px;display:grid;gap:4px;');
    if (pend) {
      box.append(el('div', 'font-weight:700;', '✦ Chướng đã tan: ' + defOf(pend).ten + ' — chọn một ngộ:'));
      var pe = safe(function () { return ob.pendingEnlightenment(nv, TT.content); }, null);
      ((pe && pe.options) || []).forEach(function (o, i) {
        box.append(btn('✦ ' + o.ten + ' · ' + txt(o.key, o.value), function () { TT.game.modAction(MOD_ID, 'dh_chon_ngo', { idx: i }); redraw(); }, true));
      });
    } else if (cur) {
      box.append(el('div', 'font-weight:700;', '⚠ Đang vướng: ' + defOf(cur).ten + (chan ? ' · đang chặn đường, có thể phá' : ' · chưa chặn đường (chạm vách bình cảnh mới phá được)')), el('div', 'font-size:11px;color:#334155;', defOf(cur).goi_y));
    } else box.append(el('div', 'font-weight:700;', '✦ Đạo tâm thông suốt, chưa vướng Đạo Chướng.'));
        body.append(rUt, box);
    var hd = TT.core && dhGet(TT.core, 'progress/heartDemon'), ctxHd = safe(function () { return TT.game.readCtx(); }, null);
    if (hd && ctxHd) {
      var dHd = getData(ctxHd.run), tmCur = Number(nv.chiSo && nv.chiSo.tam_ma) || 0, laMa = nv.path === 'ta';
      var pwTm = typeof hd.slayDemonPower === 'function' ? hd.slayDemonPower(ctxHd) : tmCur;
      var maStack = Number(dHd.maTamStack) || 0;
      var blkMsg = laMa ? ((Number(nv.canhGioi) || 0) < 1 ? 'Cần đạt Luyện Khí trở lên' : (tmCur < 20 ? 'Cần Tâm ma ≥ 20' : ((nv.slayDemonYear !== undefined && (Number(ctxHd.run.nam) || 1000) - nv.slayDemonYear < 5) ? 'Đang hồi chiêu 5 năm' : ''))) : (typeof hd.slayDemonBlock === 'function' ? hd.slayDemonBlock(ctxHd) : '');
      var hdBox = el('div', 'padding:7px 8px;background:' + (laMa ? '#fff1f2' : '#f5f3ff') + ';border:1px solid ' + (laMa ? '#fda4af' : '#c4b5fd') + ';border-left:4px solid ' + (laMa ? '#be123c' : '#7c3aed') + ';border-radius:5px;display:grid;gap:4px;font-size:11px;');
      hdBox.append(
        el('div', 'font-weight:700;color:' + (laMa ? '#9f1239' : '#5b21b6') + ';', (laMa ? '🩸 THÔN PHỆ TÂM MA KIẾP (MA ĐẠO)' : '⚔ TRẢM TÂM MA KIẾP (CHÍNH ĐẠO)') + ' · Tâm ma: ' + tmCur + ' (Uy lực: ' + pwTm + ')'),
        el('div', 'color:#334155;', laMa ? ('• Thắng kiếp giữ nguyên Tâm ma & +5~10 Tâm ma, khắc ấn Ma Tâm (' + maStack + '/5 tầng: +' + (maStack * 4) + '% ST & -' + (maStack * 10) + '% phản phệ).') : '• Thắng kiếp chém tan ma niệm: Tâm ma về 0 & tăng Đạo Tâm vĩnh viễn.'),
        blkMsg ? el('div', 'color:#b45309;font-size:10.5px;', '⏳ Trạng thái: ' + blkMsg) : el('div', 'color:#047857;font-size:10.5px;font-weight:600;', '✔ Đã đủ điều kiện khai mở Tâm Ma Kiếp!')
      );
      var inTemple = typeof hd.atTemple === 'function' && safe(function () { return hd.atTemple(ctxHd); }, false);
      var rHdBtn = el('div', 'display:grid;grid-template-columns:' + (inTemple ? '1fr 1fr' : '1fr') + ';gap:4px;');
      rHdBtn.append(btn(laMa ? '🩸 Dẫn & Thôn Phệ Tâm Ma' : '⚔ Khai Mở Trảm Tâm Ma', function () { TT.game.modAction(MOD_ID, 'dh_tam_ma_kiep', {}); redraw(); }, !blkMsg, Boolean(blkMsg)));
      if (inTemple) {
        var tBlk = typeof hd.templeCalmBlock === 'function' ? hd.templeCalmBlock(ctxHd) : 'locked';
        var tCost = typeof hd.templeCost === 'function' ? hd.templeCost(ctxHd) : 0;
        rHdBtn.append(btn(tBlk ? '🧘 Tĩnh Tâm (Chưa đủ ĐK)' : ('🧘 Tĩnh Tâm (' + num(tCost) + ' LT)'), function () { TT.game.modAction(MOD_ID, 'dh_tinh_tam', {}); redraw(); }, !tBlk, Boolean(tBlk)));
      }
      hdBox.append(rHdBtn);
      body.append(hdBox);
    }
    var ls = safe(function () { return ob.enlightenmentList(nv, TT.content); }, []);
    if (ls.length) {
      var hs = el('div', 'padding:6px 8px;background:#ecfdf5;border:1px solid #6ee7b7;border-radius:5px;font-size:11px;display:grid;gap:2px;');
      hs.append(el('div', 'font-weight:700;color:#047857;', '📜 Ngộ đã đạt (' + ls.length + ')'));
      ls.forEach(function (x) { hs.append(el('div', '', '• ' + x.obstacle + ' → ' + x.ten + ' (' + txt(x.key, x.value) + ')')); });
      body.append(hs);
    }
            var guide = el('div', 'padding:8px;background:#fefce8;border:1.5px solid #eab308;border-left:4px solid #ca8a04;border-radius:6px;font-size:11px;display:grid;gap:3px;color:#713f12;');
    guide.append(
      el('div', 'font-weight:700;color:#854d0e;', '📖 QUY TRÌNH 3 BƯỚC PHÁ ĐẠO CHƯỚNG'),
      el('div', '', '• Bước 1 (Chạm ải): Tu luyện lên Đại viên mãn (chạm vách bình cảnh) để Đạo Chướng hiện hình chặn đường.'),
      el('div', '', '• Bước 2 (Phá chướng): Bấm nút [✨ Phá Đạo Chướng] ở trên (hoặc làm theo cách hóa giải từng loại bên dưới khi bế quan/đột phá).'),
      el('div', '', '• Bước 3 (Chọn Ngộ): Sau khi chướng tan, chọn 1 trong 3 nhánh Ngộ để nhận thưởng chỉ số vĩnh viễn!')
    );
    body.append(guide);
    var seen = nv.obstaclesSeen || [];
    (defs.length ? defs : Object.keys(DAO_CHUONG_INFO).map(function (k) { return { id: k, ten: DAO_CHUONG_INFO[k].ten }; })).forEach(function (dcItem) {
      var fullId = String(dcItem.id).indexOf('chuong.') === 0 ? dcItem.id : ('chuong.' + dcItem.id);
      var inf = DAO_CHUONG_INFO[fullId] || {}, shortId = fullId.replace(/^chuong\./, '');
      var insTxt = Array.isArray(dcItem.insights) ? dcItem.insights.map(function (x) { return x.ten; }).join(' · ') : '';
      var c = el('div', 'padding:7px 8px;background:#fff;border:1px solid #99f6e4;border-left:3.5px solid #0f766e;border-radius:5px;font-size:11px;display:grid;gap:2px;');
      c.append(
        el('div', 'font-weight:700;color:#0f766e;', (seen.indexOf(shortId) !== -1 ? '✔ [Đã từng phá] ' : '• ') + (dcItem.ten || inf.ten || shortId)),
        el('div', 'color:#b45309;font-size:10.5px;', '• Nguyên nhân vướng: ' + (inf.nguyenNhan || dcItem.hint || '')),
        el('div', 'color:#134e4a;font-size:10.5px;', '• Cách phá & hóa giải: ' + (inf.goiY || dcItem.goi_y || '')),
        insTxt ? el('div', 'color:#6b21a8;font-size:10px;font-weight:600;', '• 3 nhánh Ngộ nhận được: ' + insTxt) : el('span', '', '')
      );
      body.append(c);
    });
  }
            var bvSub = 'ma_bao', skFilter = 'all', skKw = '', skCache = null;
  function dhGet(o, k) { return (o && k != null) ? Reflect.get(o, k) : undefined; }
  function dhTenDiaDanh(run, slotId) {
    var sid = typeof slotId === 'object' ? (slotId.id || slotId.slot || '') : String(slotId || '');
    if (!sid || sid === 'root') return 'Vô định';
    var fl = run && run.factionLive;
    if (fl) { var fk = Object.keys(fl).find(function (k) { var v = dhGet(fl, k); return v && v.slot === sid && (v.ten || v.name); }); if (fk) { var fv = dhGet(fl, fk); return fv.ten || fv.name; } }
    var nc = dhGet(run && run.noiChon, sid);
    if (nc && (nc.tenMoi || nc.ten) && nc.ten !== sid) return nc.tenMoi || nc.ten;
    var inf = safe(function () { return TT.game.readCtx().world.info(sid); }, null);
    var wTen = (inf && (inf.ten || (inf.diaDanh && inf.diaDanh.ten))) || '';
    if (wTen && wTen !== sid && wTen.indexOf('slot.') !== 0) return wTen;
    var ct = TT && TT.content && TT.content.noiChon && TT.content.noiChon.get(sid);
    return (ct && ct.ten && ct.ten !== sid) ? ct.ten : sid;
  }
  function quetSuKienTheGioi(run) {
    var ctx = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content }), now = Number((run && run.nam) || 1000);
    var trM = dhGet(TT.core, 'world/travel'), trFn = trM && trM.travelYears, encMp = TT.content && TT.content.encounters;
    var out = new Array(), cgP = Number(run && run.nhanVat && run.nhanVat.canhGioi) || 0;
    var add = function (id, ten, loai, slot, endY, moTa, goiY) {
      if (!slot || (endY && endY <= now)) return;
      var yr = run.viTri === slot ? 0 : (typeof trFn === 'function' ? safe(function () { return trFn(ctx, slot); }, null) : null);
      out.push({ id: id, ten: ten, loai: loai, slot: slot, diaDanh: dhTenDiaDanh(run, slot), yr: yr, conNam: endY ? +(endY - now).toFixed(2) : null, moTa: moTa || '', goiY: Boolean(goiY) });
    };
    Object.keys((run && run.nodes) || {}).forEach(function (sl) {
      var nd = dhGet(run.nodes, sl); if (!nd || !nd.encounter || (nd.hetHanNam && nd.hetHanNam <= now)) return;
      var def = encMp && encMp.get(nd.encounter), cgs = (def && def.tags && Array.isArray(def.tags.canh_gioi)) ? def.tags.canh_gioi : null;
      var c0 = cgs ? (Number(cgs.slice().shift()) || 0) : 0, c1 = cgs ? (Number(cgs.slice().pop()) || 9) : 9;
      add(sl + '_' + nd.encounter, (def && def.ten) || nd.encounter, 'ky_ngo', sl, nd.hetHanNam, (def && def.text) ? String(def.text).replace(/\{[^}]+\}/g, '').slice(0, 95) : '', !cgs || (cgP >= c0 && cgP <= c1));
    });
    ((run && run.theGioi && run.theGioi.dangDien) || new Array()).forEach(function (tc) {
      var def = tc && TT.content && TT.content.theCuc && TT.content.theCuc.get(tc.id);
      if (tc) add('tc_' + tc.id + '_' + tc.slot, (def && def.ten) || tc.id, 'the_cuc', tc.slot, tc.denNam, (def && def.mo_ta) || 'Thiên tượng thế cục đang biến động.', true);
    });
            var dTt = run && run.modData && run.modData.thien_dao_tong_toc;
    if (dTt && dTt.biCanhRealm && dTt.biCanhRealm.open && dTt.biCanhRealm.openUntil > now) {
      var admTt = run.admin || {}, flTt = run.factionLive || {}, sectK = Object.keys(admTt).find(function (k) { var a = admTt[k]; return a && a.kind === 'sect' && (a.role === 'head' || a.role === 'ancestor' || a.isPlayer); });
      var sectSlot = (sectK && ((flTt[sectK] && flTt[sectK].slot) || admTt[sectK].slot)) || (run.tongMon && run.tongMon.slot) || run.viTri;
      add('tt_bc', '🌌 Bí Cảnh Tông Môn Đang Mở', 'tong_toc', sectSlot, dTt.biCanhRealm.openUntil, 'Bí cảnh tông môn đang khai mở tu luyện & thu thập kỳ trân.', true);
    }
        if (!window.__TD_DH_STATIC_POI && TT.content) {
      var pois = new Array();
      var twMp = TT.content.towers, hvMp = TT.content.havens;
      if (twMp) (typeof twMp.values === 'function' ? Array.from(twMp.values()) : Object.values(twMp)).forEach(function (tw) {
        if (tw && (tw.slot || tw.vi_tri)) pois.push({ id: 'tw_' + tw.id, ten: '🗼 Tháp: ' + (tw.ten || tw.id), loai: 'the_cuc', slot: tw.slot || tw.vi_tri, moTa: tw.mo_ta || 'Thông Thiên Tháp thí luyện tu sĩ.' });
      });
      if (hvMp) (typeof hvMp.values === 'function' ? Array.from(hvMp.values()) : Object.values(hvMp)).forEach(function (hv) {
        if (hv && (hv.slot || hv.vi_tri)) pois.push({ id: 'hv_' + hv.id, ten: '🏞 Phúc Địa: ' + (hv.ten || hv.id), loai: 'ky_ngo', slot: hv.slot || hv.vi_tri, moTa: hv.mo_ta || 'Động thiên phúc địa linh khí hội tụ.' });
      });
      window.__TD_DH_STATIC_POI = pois;
    }
    (window.__TD_DH_STATIC_POI || new Array()).forEach(function (p) { add(p.id, p.ten, p.loai, p.slot, null, p.moTa, true); });
    return out.sort(function (a, b) { return ((b.goiY ? 1 : 0) - (a.goiY ? 1 : 0)) || ((a.yr == null ? 999 : a.yr) - (b.yr == null ? 999 : b.yr)); });
  }
    function renderBaoVatTab(body, run, redraw) {
    var nv = run.nhanVat, d = getData(run), dk = d.doKiep, tm = Number(nv && nv.chiSo && nv.chiSo.tam_ma) || 0;
        var subBar = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
    new Array(new Array('ma_bao', '⚔ Kho Bảo Vật'), new Array('cuong_hoa', '🔨 Cường Hóa'), new Array('su_kien', '🗺 Dò Sự Kiện')).forEach(function (s) {
      var k = s.shift(), lb = s.shift(), b = btn(lb, function () { bvSub = k; if (k === 'su_kien') skCache = quetSuKienTheGioi(run); redraw(); }, bvSub === k);
      b.style.cssText += 'padding:5px 2px;font-size:10.5px;'; subBar.append(b);
    });
    body.append(subBar);
    if (bvSub === 'cuong_hoa') {
      var ownedKeys = MA_BAO_KEYS.concat(DAO_BAO_KEYS, NH_BAO_KEYS).filter(function (k) { return d.tb[k] && !d.tb[k].lost && hasMaBao(nv, TB_ID_MAP[k]); });
      if (!ownedKeys.length) { body.append(el('div', 'text-align:center;color:#64748b;padding:14px;border:1px dashed #cbd5e1;border-radius:6px;', 'Chưa sở hữu bảo vật nào trong Kho Bảo Vật để cường hóa.')); return; }
      if (ownedKeys.indexOf(window.__TD_CH_KEY) === -1) window.__TD_CH_KEY = ownedKeys[0];
      var selBv = el('select', 'width:100%;padding:6px;border:1.5px solid #0f766e;border-radius:5px;background:#fff;font-weight:700;font-size:11.5px;color:#134e4a;');
      ownedKeys.forEach(function (k) { var oB = d.tb[k], pB = Number(oB.plus) || 0, o = el('option', '', TB_TEN[k] + ' [' + PHAM_NAMES[oB.pham] + ' · +' + pB + '/' + maxPlusOf(oB.pham) + ']'); o.value = k; selBv.append(o); });
      selBv.value = window.__TD_CH_KEY; selBv.onchange = function () { window.__TD_CH_KEY = selBv.value; window.__TD_CH_PHOI = ''; redraw(); };
            var curK = selBv.value, curO = d.tb[curK], curP = Number(curO.plus) || 0, req = getCuongHoaReq(nv, curK, curO, run);
      var selPhoi = el('select', 'width:100%;padding:6px;border:1.5px solid #d97706;border-radius:5px;background:#fffbeb;font-weight:700;font-size:11.5px;color:#92400e;');
      if (!req.phois.length) selPhoi.append(el('option', '', '⚠ Không có ' + (req.needLoai === 'cong_phap' ? 'Công pháp' : 'Pháp khí') + ' ' + PHAM_NAMES[req.pham] + ' trong Túi/Kho'));
      else req.phois.forEach(function (ph) { var o = el('option', '', 'Phôi: ' + ph.ten + ' (x' + ph.qty + ')' + (ph.inKho ? ' [🏛 Kho]' : '') + (ph.eq ? ' [Đang khảm]' : '')); o.value = ph.id; selPhoi.append(o); });
      if (req.phois.some(function (x) { return x.id === window.__TD_CH_PHOI; })) selPhoi.value = window.__TD_CH_PHOI;
      else window.__TD_CH_PHOI = selPhoi.value;
      selPhoi.onchange = function () { window.__TD_CH_PHOI = selPhoi.value; };
      var isMax = curP >= req.maxP, rateNow = Math.min(100, req.baseRate + (Number(curO.pity) || 0));
      var boxInfo = el('div', 'padding:8px;background:#f0fdfa;border:1.5px solid #0f766e;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      boxInfo.append(el('div', 'font-weight:700;color:#0f766e;font-size:12px;', '🔨 ' + TB_TEN[curK] + ' (+' + curP + ' → ' + (isMax ? 'ĐẠT TRẦN' : ('+' + req.nxt)) + ')'),
        el('div', 'color:#047857;font-weight:600;', '• Hiệu lực hiện tại: +' + (PLUS_PCT[curP] || 0) + '% → Cấp kế: +' + (PLUS_PCT[Math.min(10, req.nxt)] || 37) + '% (Trần ' + PHAM_NAMES[req.pham] + ': +' + req.maxP + ')'),
        el('div', 'color:#b45309;font-weight:700;', isMax ? '🔒 Đã chạm trần phẩm hiện tại, hãy Độ kiếp thăng phẩm để mở cấp cao hơn!' : ('• Tỷ lệ thành công: ' + rateNow + '% (Gốc ' + req.baseRate + '% + Chúc phúc ' + (curO.pity || 0) + '%)')));
      var boxReq = el('div', 'padding:8px;background:#fff;border:1px solid #cbd5e1;border-left:4px solid #d97706;border-radius:6px;display:grid;gap:3px;font-size:11px;');
      boxReq.append(el('div', 'font-weight:700;color:#92400e;', '📦 NGUYÊN LIỆU & PHỤ LIỆU YÊU CẦU:'),
        el('div', 'color:' + (req.phois.length ? '#047857' : '#b91c1c') + ';', '1. Phôi: 1x ' + (req.needLoai === 'cong_phap' ? 'Công pháp' : 'Pháp khí') + ' ' + PHAM_NAMES[req.pham] + ' (' + (req.phois.length ? 'Đã chọn' : 'Thiếu') + ')'),
        el('div', 'color:' + (req.nlHave >= req.nlNeed ? '#047857' : '#b91c1c') + ';', '2. Phụ liệu: ' + req.nlTen + ' (' + req.nlHave + '/' + req.nlNeed + ')'),
        el('div', 'color:' + ((nv.linhThach || 0) >= req.ltCost ? '#047857' : '#b91c1c') + ';', '3. Linh Thạch: ' + num(nv.linhThach || 0) + ' / ' + num(req.ltCost) + ' LT'));
      if (curP >= 5 && !isMax) {
        var rowPhu = el('label', 'display:flex;align-items:center;gap:6px;padding:4px 0;font-weight:700;color:#7e22ce;cursor:pointer;');
        var cbPhu = el('input', 'width:15px;height:15px;'); cbPhu.type = 'checkbox'; cbPhu.checked = Boolean(window.__TD_CH_PHU); cbPhu.onchange = function () { window.__TD_CH_PHU = cbPhu.checked; };
        rowPhu.append(cbPhu, el('span', '', '🛡 Dùng ' + req.phuTen + ' (' + req.phuHave + '/1) chống rớt cấp')); boxReq.append(rowPhu);
      }
      var canGo = !isMax && req.phois.length > 0 && req.nlHave >= req.nlNeed && (nv.linhThach || 0) >= req.ltCost;
      body.append(el('div', 'font-weight:700;font-size:11px;color:#0f766e;', '1️⃣ Chọn Bảo Vật Cần Cường Hóa:'), selBv, el('div', 'font-weight:700;font-size:11px;color:#92400e;', '2️⃣ Chọn Phôi Hiến Tế Cùng Loại & Cùng Phẩm:'), selPhoi, boxInfo, boxReq,
        btn(isMax ? ('🔒 Đạt Trần +' + req.maxP) : ('🔨 Cường Hóa Lên +' + req.nxt + ' (' + rateNow + '%)'), function () { TT.game.modAction(MOD_ID, 'dh_cuong_hoa_tb', { key: curK, phoiId: selPhoi.value, usePhu: Boolean(window.__TD_CH_PHU) }); redraw(); }, canGo, !canGo));
      return;
    }
    if (bvSub === 'su_kien') {
      if (!skCache) skCache = quetSuKienTheGioi(run);
      var boDau = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
      var fmtYr = function (n) { if (typeof n !== 'number' || !isFinite(n)) return '?'; if (n < 1 / 24) return '<1 tháng'; if (n < 1) return Math.max(1, Math.round(n * 12)) + ' tháng'; var y = Math.floor(n), m = Math.round((n - y) * 12); if (m >= 12) { y++; m = 0; } return y + ' năm' + (m ? (' ' + m + 'th') : ''); };
      var topR = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:5px 8px;background:#f0fdfa;border:1px solid #99f6e4;border-radius:6px;');
      topR.append(el('span', 'font-weight:700;font-size:11px;color:#0f766e;', '📍 Đang đứng: ' + dhTenDiaDanh(run, run.viTri)), btn('🔄 Quét Lại', function () { skCache = quetSuKienTheGioi(run); redraw(); }, true));
      var fRow = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
      new Array(new Array('all', 'Tất cả (' + skCache.length + ')'), new Array('ky_ngo', 'Kỳ Ngộ'), new Array('the_cuc', 'Thế Cục'), new Array('tong_toc', 'Tông Tộc')).forEach(function (f) {
        var fk = f.shift(), flb = f.shift(), fb = btn(flb, function () { skFilter = fk; redraw(); }, skFilter === fk); fb.style.padding = '4px 2px'; fb.style.fontSize = '10px'; fRow.append(fb);
      });
            var inpSk = el('input', 'width:100%;padding:5px 7px;border:1px solid #0f766e;border-radius:5px;background:#fff;font-size:11px;box-sizing:border-box;');
      var listSkBox = el('div', 'display:grid;gap:6px;');
      var veListSk = function () {
        listSkBox.innerHTML = '';
        var kw = boDau(skKw).trim();
        var listSk = skCache.filter(function (x) { return (skFilter === 'all' || x.loai === skFilter) && (!kw || boDau(x.ten + ' ' + x.diaDanh + ' ' + x.moTa).indexOf(kw) !== -1); });
        if (!listSk.length) listSkBox.append(el('div', 'text-align:center;color:#64748b;padding:12px;border:1px dashed #cbd5e1;border-radius:6px;', 'Không tìm thấy sự kiện đang diễn ra phù hợp.'));
        listSk.slice(0, 30).forEach(function (ev) {
          var kip = ev.conNam == null || ev.yr == null || ev.yr <= ev.conNam;
          var card = el('div', 'padding:7px 8px;background:' + (ev.goiY ? '#f0fdfa' : '#fff') + ';border:1.5px solid ' + (ev.goiY ? '#14b8a6' : '#cbd5e1') + ';border-left:4px solid ' + (kip ? (ev.goiY ? '#0f766e' : '#0284c7') : '#dc2626') + ';border-radius:6px;display:grid;gap:3px;font-size:11px;');
          var hdr = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:5px;');
          hdr.append(el('span', 'font-weight:700;color:#0f172a;', (ev.goiY ? '★ ' : '• ') + ev.ten), btn('📍 Chỉ Đường', function () { if (WIN) { WIN.remove(); WIN = null; } safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: ev.slot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: ev.slot, label: ev.ten } }; }); }); }, true));
          var tDi = ev.yr === 0 ? 'Đang ở tại chỗ' : ('Đi mất: ' + fmtYr(ev.yr));
          var tKet = ev.conNam != null ? (' · Kết thúc sau: ' + fmtYr(ev.conNam) + (kip ? ' (Kịp)' : ' ⚠ Không kịp')) : '';
          card.append(hdr, el('div', 'font-weight:700;color:' + (kip ? '#0f766e' : '#b91c1c') + ';', '🗺 ' + ev.diaDanh + ' · ⏱ ' + tDi + tKet));
                    if (ev.moTa) card.append(el('div', 'color:#475569;font-size:10.5px;', ev.moTa));
          listSkBox.append(card);
        });
        var fl = (run && run.flags) || {}, cgNow = Number(nv && nv.canhGioi) || 0, ltNow = Number(nv && nv.linhThach) || 0;
        var csNow = (nv && nv.chiSo) || {}, dtNow = Number(csNow.dao_tam) || 0, ttNow = Number(csNow.than_thuc) || 0, kvNow = Number(csNow.khi_van) || 0, ccNow = Number(csNow.can_cot) || 0, ntNow = Number(csNow.ngo_tinh) || 0;
        var activeIds = new Set(skCache.map(function (x) { return x.id; }));
                        var modKnDefs = new Array(
          { id: 'ev.doc_hanh_nghich_chau', flag: 'dh_ev_chau_done', ten: '🔮 Hạt Châu Nứt Vỡ Thời Gian', noi: 'Bí Cảnh · Di Tích', cg: new Array(0, 5), dk: 'Tự do nhận chủ (Chạm mặt tại Bí cảnh/Di tích)' },
          { id: 'ev.doc_hanh_son_hai_kinh', flag: 'dh_ev_kinh_done', ten: '🪞 Chiếc Gương Đồng Ở Quỷ Thị', noi: 'Thành · Trấn · Phường Thị', cg: new Array(2, 5), dk: 'Cảnh giới ≥ Kết Đan (CG 2) · Cần 300 LT (' + (ltNow >= 300 ? '✔ Đủ' : 'Thiếu ' + (300 - ltNow) + ' LT') + ')' },
          { id: 'ev.doc_hanh_nhan_qua_but', flag: 'dh_ev_but_done', ten: '✒ Cây Bút Không Mực Nơi Tịnh Thổ', noi: 'Bí Cảnh · Di Tích', cg: new Array(1, 5), dk: 'Cảnh giới ≥ Trúc Cơ (CG 1) · Check Đạo Tâm +4 (Hiện: ' + dtNow + ')' },
          { id: 'ev.doc_hanh_bia_da_co', flag: 'dh_ev_bia_da_done', ten: '🗿 Cổ Bi Vô Tự (Nhận Khí Vận)', noi: 'Bí Cảnh · Di Tích', cg: new Array(0, 5), dk: 'Check Thần Thức +5 (Hiện: ' + ttNow + ') hoặc Khí Vận +4 (Hiện: ' + kvNow + ')' },
          { id: 'ev.doc_hanh_tan_hon_ma_ton', flag: 'dh_ev_ma_kiem_done', ten: '⚔ Tàn Hồn Ma Tôn (Ma Kiếm)', noi: 'Bí Cảnh · Di Tích', cg: new Array(0, 5), dk: 'Đạo Tâm +4 (Hiện: ' + dtNow + '), Đánh Tàn Hồn hoặc Phá Caro 3 ải' },
          { id: 'ev.doc_hanh_long_cot_ma_uyen', flag: 'dh_ev_ma_giap_done', ten: '🛡 Ma Uyên Long Cốt (Ma Giáp)', noi: 'Bí Cảnh · Di Tích', cg: new Array(0, 5), dk: 'Căn Cốt +4 (Hiện: ' + ccNow + '), Trảm Yêu Thú hoặc Phá Caro 3 ải' },
          { id: 'ev.doc_hanh_huyet_ngoc_gian', flag: 'dh_ev_ma_dien_done', ten: '📖 Huyết Ngọc Ma Điển (Ma Điển)', noi: 'Thành · Trấn · Bí Cảnh', cg: new Array(0, 5), dk: 'Ngộ Tính +4 (Hiện: ' + ntNow + '), Mua 200 LT (' + (ltNow >= 200 ? '✔ Đủ' : 'Thiếu') + ') hoặc Phá Caro 3 ải' },
          { id: 'ev.doc_hanh_thien_co_lao_nhan', flag: 'dh_ev_thien_co_done', ten: '🍵 Lão Giả Quán Trà Thiên Cơ', noi: 'Thành · Trấn · Kinh Đô', cg: new Array(0, 5), dk: 'Mời trà 50 LT (' + (ltNow >= 50 ? '✔ Đủ' : 'Thiếu') + ') để nhận 1 Khí Vận Hậu Thiên' }
        );
        var chuaMo = modKnDefs.filter(function (k) {
          var daXong = Boolean(fl[k.flag]);
          var dangCo = Array.from(activeIds).some(function (aid) { return aid.indexOf(k.id) !== -1; });
          return !daXong && !dangCo && (!kw || boDau(k.ten + ' ' + k.noi + ' ' + k.dk).indexOf(kw) !== -1);
        });
        if (chuaMo.length && (skFilter === 'all' || skFilter === 'ky_ngo')) {
          var boxGoiY = el('div', 'margin-top:4px;padding:8px;background:#fefce8;border:1.5px dashed #eab308;border-radius:6px;display:grid;gap:5px;font-size:11px;');
          boxGoiY.append(el('div', 'font-weight:700;color:#854d0e;', '🔮 KỲ NGỘ ĐỘC HÀNH CHƯA XUẤT HIỆN (' + chuaMo.length + '/8) — GỢI Ý KÍCH HOẠT'));
          chuaMo.forEach(function (k) {
            var duCg = cgNow >= k.cg[0] && cgNow <= k.cg[1];
            var row = el('div', 'padding:5px 7px;background:#fff;border-left:3.5px solid ' + (duCg ? '#0d9488' : '#94a3b8') + ';border-radius:4px;display:grid;gap:2px;');
            row.append(
              el('div', 'font-weight:700;color:#0f172a;', k.ten + (duCg ? ' [✔ Đủ cảnh giới]' : ' [🔒 Cần ' + tenCanhGioiGoc(k.cg[0]) + ']')),
              el('div', 'color:#0f766e;font-weight:600;font-size:10.5px;', '📍 Nơi gặp: ' + k.noi),
              el('div', 'color:#475569;font-size:10.5px;', '🔑 Điều kiện: ' + k.dk)
            );
            boxGoiY.append(row);
          });
          listSkBox.append(boxGoiY);
        }
      };
      inpSk.placeholder = '🔍 Tìm tên sự kiện, địa danh (hỗ trợ không dấu)...'; inpSk.value = skKw; inpSk.oninput = function () { skKw = inpSk.value; veListSk(); };
      body.append(topR, fRow, inpSk, listSkBox); veListSk();
      return;
    }
    body.append(tipBox('Kho Bảo Vật Độc Lập: Nơi quản lý, ôn dưỡng và độ kiếp các kỳ trân dị bảo hữu duyên thu phục. Mỗi bảo vật có cơ duyên xuất thế, điều kiện khống chế và phản phệ riêng biệt.'));
                if (dk) {
      var bagMap = getTongBag(run, nv), itemMap = TT.content && TT.content.items;
      var bagItems = Object.keys(bagMap).filter(function (id) { return bagMap[id] > 0 && itemMap && itemMap.get(id); }).map(function (id) { return itemMap.get(id); });
      var bagIt = {
        tb: bagItems.filter(function (it) { return it && it.loai === 'tran_ban'; }).sort(function (a, b) { return ((a.tran_phap && a.tran_phap.kieu === 'phong_ho') ? -1 : 0) - ((b.tran_phap && b.tran_phap.kieu === 'phong_ho') ? -1 : 0) || (b.pham_cap || 1) - (a.pham_cap || 1); }).shift() || null,
        dan: bagItems.filter(function (it) { return it && it.loai === 'dan_duoc' && ((Array.isArray(it.dung) && it.dung.some(function (ef) { return ef && ef.heal; })) || (it.hoi_phuc && it.hoi_phuc.khi_huyet) || it.khi_huyet); }).sort(function (a, b) { return (b.pham_cap || 1) - (a.pham_cap || 1); }).shift() || null
      };
            ensureKvFxCss();
      var hpPct = Math.max(0, Math.min(100, Math.round((dk.hp / Math.max(1, dk.maxHp)) * 100)));
      var box = el('div', 'display:grid;gap:7px;position:relative;overflow:hidden;'); box.id = 'td-dh-trib-arena'; box.className = 'td-dh-trib-arena';
      var daoBar = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;text-align:center;font-size:10px;font-weight:700;');
      new Array('I · Sơ Lôi', 'II · Tử Lôi', 'III · Diệt Thế Lôi').forEach(function (lb, idx) {
        var dCur = idx + 1, done = dCur < dk.dao, actv = dCur === dk.dao;
        daoBar.append(el('div', 'padding:3px 2px;border-radius:4px;border:1px solid ' + (actv ? '#fef08a' : (done ? '#34d399' : '#475569')) + ';background:' + (actv ? 'rgba(245,158,11,.35)' : (done ? 'rgba(16,185,129,.25)' : 'rgba(15,23,42,.6)')) + ';color:' + (actv ? '#fef08a' : (done ? '#6ee7b7' : '#94a3b8')) + ';', (done ? '✔ ' : (actv ? '⚡ ' : '')) + lb));
      });
      var hpBar = el('div', 'height:14px;background:rgba(0,0,0,.65);border:1px solid #f87171;border-radius:7px;overflow:hidden;position:relative;');
      hpBar.append(el('div', 'height:100%;width:' + hpPct + '%;background:linear-gradient(90deg,#991b1b,#ef4444);transition:width .25s;'),
        el('div', 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#fff;text-shadow:0 1px 2px #000;', '❤ Khí Huyết Hộ Thể: ' + num(dk.hp) + ' / ' + num(dk.maxHp) + ' (' + hpPct + '%)'));
      box.append(el('div', 'text-align:center;font-size:10.5px;letter-spacing:1px;color:#e9d5ff;font-weight:700;', '🌩 KIẾP VÂN CUỘN TRÀO · LÔI TRÌ HỘ PHÁP 🌩'),
        el('div', 'text-align:center;font-weight:700;font-size:14px;color:#fef08a;text-shadow:0 0 8px rgba(250,204,21,.8);', '⚡ ' + dk.ten + ' → ' + PHAM_NAMES[dk.phamMoi]),
        daoBar, hpBar, el('div', 'text-align:center;font-size:11px;color:#fca5a5;font-weight:700;', 'Uy lực lôi kiếp đạo ' + dk.dao + '/3: ' + num(dk.dmg[dk.dao - 1] || 0) + ' sát thương'));
      var rA = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      var tbLbl = dk.tranCut ? ('🛡 Đã bày [' + dk.tranTen + ']') : (bagIt.tb ? ('🛡 Bày [' + bagIt.tb.ten + ']') : '🛡 Bày Trận (Túi trống)');
      var danLbl = dk.dan >= 2 ? '💊 Uống Đan (2/2)' : (bagIt.dan ? ('💊 [' + bagIt.dan.ten + '] (' + dk.dan + '/2)') : '💊 Uống Đan (Túi trống)');
      rA.append(btn(tbLbl, function () { TT.game.modAction(MOD_ID, 'dh_do_kiep_tb', { act: 'tran' }); redraw(); }, false, Boolean(dk.tranCut) || !bagIt.tb),
        btn(danLbl, function () { TT.game.modAction(MOD_ID, 'dh_do_kiep_tb', { act: 'dan' }); redraw(); }, false, dk.dan >= 2 || !bagIt.dan));
      var rB = el('div', 'display:grid;grid-template-columns:' + (dk.dao >= 2 ? '1fr 1fr' : '1fr') + ';gap:4px;');
      rB.append(btn('🔥 Đốt ' + (dk.phamMoi * 5) + ' Năm Thọ (-35% ST)', function () { TT.game.modAction(MOD_ID, 'dh_do_kiep_tb', { act: 'dot_tho' }); redraw(); }, false, dk.dotTho));
      if (dk.dao >= 2) rB.append(btn('🏃 Thu Công Rút Lui (Đạo ' + dk.dao + ')', function () { TT.game.modAction(MOD_ID, 'dh_do_kiep_tb', { act: 'rut_lui' }); redraw(); }, false));
      var bDon = btn('⚡ ĐÓN LÔI KIẾP NGAY ⚡', function () { fxLoiKiepGiang(dk.dao, function () { TT.game.modAction(MOD_ID, 'dh_do_kiep_tb', { act: 'don_loi' }); redraw(); }); }, true);
      bDon.style.cssText += 'background:linear-gradient(90deg,#b91c1c,#d97706);border-color:#fef08a;color:#fef08a;font-size:12.5px;padding:8px;box-shadow:0 0 12px rgba(245,158,11,.7);';
      box.append(rA, rB, bDon);
      var logWrap = el('div', 'padding:6px 8px;background:rgba(0,0,0,.55);border:1px solid rgba(248,250,252,.18);border-radius:6px;display:grid;gap:3px;');
      dk.log.slice(-3).forEach(function (l) { logWrap.append(el('div', 'font-size:11px;color:#e2e8f0;line-height:1.35;', l)); });
      box.append(logWrap); body.append(box); return;
    }
                var kgNam = Number(d.khongGietNam) || 0, truyNaN = Object.values(run.thuOan || {}).filter(function (x) { return x && x.muc >= 3; }).length;
    var dtCur = Number(nv && nv.chiSo && nv.chiSo.dao_tam) || 0, ipNow = (nv && nv.intentPoints) || {};
    var nhDesc = {
      nh_kim_cp: ['⚔', 'Kim', 'Phá thuẫn lập tức xé giáp địch; tích lũy linh tính theo Ý Cảnh Kim (+2%/điểm).'],
      nh_kim_pk: ['🛡', 'Kim', 'Đòn trọng binh xuyên thuẫn & kích nổ phá giáp; tích lũy linh tính theo Ý Cảnh Kim.'],
      nh_moc_cp: ['🌿', 'Mộc', 'Chuyển hồi máu dư thành sát thương chuẩn; tích lũy linh tính theo Ý Cảnh Mộc (+2%/điểm).'],
      nh_moc_pk: ['🏺', 'Mộc', 'Hồi sinh cơ diện rộng & thanh tẩy hiệu ứng xấu; tích lũy linh tính theo Ý Cảnh Mộc.'],
      nh_thuy_cp: ['🌊', 'Thủy', 'Chịu đòn tích Thủy Thế phản kích; tích lũy linh tính theo Ý Cảnh Thủy (+2%/điểm).'],
      nh_thuy_pk: ['🗺', 'Thủy', 'Sóng triều diện rộng làm chậm & xé giáp; tích lũy linh tính theo Ý Cảnh Thủy.'],
      nh_hoa_cp: ['🔥', 'Hỏa', 'Kích nổ thiêu đốt/độc tự hồi 6% linh lực; tích lũy linh tính theo Ý Cảnh Hỏa (+2%/điểm).'],
      nh_hoa_pk: ['🍯', 'Hỏa', 'Oanh tạc toàn sân, kích nổ DoT & gieo lửa mới; tích lũy linh tính theo Ý Cảnh Hỏa.'],
      nh_tho_cp: ['⛰', 'Thổ', 'Đầu lượt tự tạo thuẫn theo % HP tối đa; tích lũy linh tính theo Ý Cảnh Thổ (+2%/điểm).'],
      nh_tho_pk: ['🗿', 'Thổ', 'Làm choáng diện rộng kèm hộ thể phản chấn; tích lũy linh tính theo Ý Cảnh Thổ.'],
      bd_loi_cp: ['⚡', 'Lôi', 'Kích nổ Lôi Ấn gây phá giáp; tích lũy linh tính theo Ý Cảnh Lôi (+2%/điểm).'],
      bd_loi_pk: ['🔱', 'Lôi', 'Đòn thần kích kích nổ Lôi Ấn & gieo Lôi Ấn; tích lũy linh tính theo Ý Cảnh Lôi.'],
      bd_bang_cp: ['❄', 'Băng', 'Đánh trúng mục tiêu ≥ 2 tầng Hàn khí tự phá giáp; tích lũy theo Ý Cảnh Băng (+2%/điểm).'],
      bd_bang_pk: ['🗡', 'Băng', 'Đao băng gieo Hàn khí, bạo kích khi địch đóng băng; tích lũy theo Ý Cảnh Băng.'],
      bd_phong_cp: ['🌪', 'Phong', 'Đầu trận tăng +35% uy lực chiêu đầu; tích lũy linh tính theo Ý Cảnh Phong (+2%/điểm).'],
      bd_phong_pk: ['🪭', 'Phong', 'Quạt cương phong đánh lan làm chậm địch; tích lũy linh tính theo Ý Cảnh Phong.'],
      bd_am_cp: ['👁', 'Ám', 'Đánh trúng địch dính cấm hồi máu tự kéo dài hiệu ứng; tích lũy theo Ý Cảnh Ám (+2%/điểm).'],
      bd_am_pk: ['🌙', 'Ám', 'Liềm u minh gây cấm hồi máu & tăng uy lực theo Hồn Ấn; tích lũy theo Ý Cảnh Ám.']
    };
    var ALL_BV = new Array(
      { k: 'kiem', grp: 'ma', ic: '⚔', desc: 'Khảm mạch: Kết liễu nuốt hồn hồi ' + Math.round(6 + (d.tb.kiem.pham || 1) * 1.5) + '% HP & tích linh tính.', src: 'Kỳ ngộ [Tàn Hồn Ma Tôn], Tâm Ma ≥ 15 / Ma đạo hoặc [Ma Thần Giáng Thế].' },
      { k: 'giap', grp: 'ma', ic: '🛡', desc: 'Khảm mạch: Chịu đòn tích Sát Khí (giảm tới ' + Math.round((12 + (d.tb.giap.pham || 1) * 1.5) * 10) / 10 + '% ST); Kết liễu tích linh tính.', src: 'Kỳ ngộ [Ma Uyên Long Cốt], Tâm Ma ≥ 15 / Ma đạo hoặc [Ma Thần Giáng Thế].' },
      { k: 'cp', grp: 'ma', ic: '📖', desc: 'Khảm mạch: Cộng linh lực, kết liễu thôn phệ tu vi địch & tích linh tính.', src: 'Kỳ ngộ [Huyết Ngọc Ma Điển], Tâm Ma ≥ 15 / Ma đạo hoặc [Ma Thần Giáng Thế].' },
      { k: 'chau', grp: 'dao', ic: '🔮', desc: 'Mỗi năm +' + (8 + (d.tb.chau.pham || 1) * 3.5) + '% Tu vi & thúc chín đan (≤P' + Math.min(7, (d.tb.chau.pham || 1) + 1) + '); -1 Khí vận/năm.', src: 'Kỳ ngộ [Hạt Châu Nứt Vỡ Thời Gian] tại Bí cảnh / Di tích.' },
      { k: 'kinh', grp: 'dao', ic: '🪞', desc: 'Trong trận nhân bản đan/phù (≤P' + Math.min(6, (d.tb.kinh.pham || 1) + 1) + ') hoặc phản ' + (10 + (d.tb.kinh.pham || 1) * 3) + '% ST chuẩn.', src: 'Kỳ ngộ [Chiếc Gương Đồng Ở Quỷ Thị] tại Thành / Trấn / Phường thị.' },
      { k: 'but', grp: 'dao', ic: '✒', desc: 'Tăng +' + (10 + (d.tb.but.pham || 1) * 4) + '% uy lực bí tịch Tự Sáng; gạch sửa Hậu Thiên Khí Vận.', src: 'Kỳ ngộ [Cây Bút Không Mực Nơi Tịnh Thổ] tại Bí cảnh / Thiên Cơ Các.' }
    ).concat(NH_BAO_KEYS.map(function (k) {
      var m = nhDesc[k], heKey = k.split('_')[1];
            var laBd = k.indexOf('bd_') === 0;
      return { k: k, grp: 'nh', he: heKey, ic: m[0], desc: m[2], src: (laBd ? 'Biến Dị Linh Căn' : 'Thiên Linh Căn') + ' đơn hệ ' + m[1] + ' cảm ứng đầu kiếp / Tẩy Tủy (Ý Cảnh ' + m[1] + ': ' + (Number(ipNow[heKey]) || 0) + ' điểm).' };
    }));
    var fGrp = window.__TD_BV_GRP || 'all', fSt = window.__TD_BV_ST || 'all', kwBv = window.__TD_BV_KW || '';
    var bar1 = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
    new Array(new Array('all', 'Tất cả (24)'), new Array('ma', 'Ma Bảo (3)'), new Array('dao', 'Đạo Bảo (3)'), new Array('nh', 'Đơn Hệ (18)')).forEach(function (x) {
      var b = btn(x[1], function () { window.__TD_BV_GRP = x[0]; redraw(); }, fGrp === x[0]); b.style.cssText += 'padding:4px 2px;font-size:10px;'; bar1.append(b);
    });
    var bar2 = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
    new Array(new Array('all', 'Mọi TT'), new Array('own', 'Đang có'), new Array('ready', 'Đủ Độ Kiếp'), new Array('none', 'Chưa nhận')).forEach(function (x) {
      var b = btn(x[1], function () { window.__TD_BV_ST = x[0]; redraw(); }, fSt === x[0]); b.style.cssText += 'padding:4px 2px;font-size:10px;'; bar2.append(b);
    });
    var inpBv = el('input', 'width:100%;padding:5px 7px;border:1px solid #0f766e;border-radius:5px;background:#fff;font-size:11px;box-sizing:border-box;');
    inpBv.placeholder = '🔍 Tìm tên bảo vật, hệ (Kim, Mộc, Thủy, Hỏa, Thổ...)'; inpBv.value = kwBv;
    var listBvBox = el('div', 'display:grid;gap:6px;');
    var veListBv = function () {
      listBvBox.innerHTML = '';
      var q = dhBoDau(window.__TD_BV_KW || '').trim();
      var shown = ALL_BV.filter(function (it) {
        var o = d.tb[it.k] || {}, ow = hasMaBao(nv, TB_ID_MAP[it.k]), duStat = it.grp === 'ma' ? (tm >= reqTamMaTb(o.pham)) : (dtCur >= reqDaoTamTb(o.pham));
        var canDk = ow && !o.lost && (o.pham || 1) < 8 && (o.exp || 0) >= 100 && duStat;
        if (fGrp !== 'all' && it.grp !== fGrp) return false;
        if (fSt === 'own' && (!ow || o.lost)) return false;
        if (fSt === 'ready' && !canDk) return false;
        if (fSt === 'none' && (ow || o.lost)) return false;
        return !q || dhBoDau(TB_TEN[it.k] + ' ' + it.desc + ' ' + it.src).indexOf(q) !== -1;
      });
      if (!shown.length) { listBvBox.append(el('div', 'text-align:center;color:#64748b;padding:12px;border:1px dashed #cbd5e1;border-radius:6px;', 'Không có bảo vật nào khớp bộ lọc hiện tại.')); return; }
      shown.forEach(function (it) {
        var k = it.k, o = d.tb[k], ow = hasMaBao(nv, TB_ID_MAP[k]), eq = isMaBaoEquipped(nv, TB_ID_MAP[k]);
        var isMa = it.grp === 'ma', reqV = isMa ? reqTamMaTb(o.pham) : reqDaoTamTb(o.pham), curV = isMa ? tm : dtCur, duDk = curV >= reqV;
        var bgC = !ow ? '#f8fafc' : (isMa ? '#fff1f2' : (it.grp === 'nh' ? '#fefce8' : '#f0fdfa'));
        var bdC = !ow ? '#64748b' : (isMa ? '#be123c' : (it.grp === 'nh' ? '#d97706' : '#0f766e'));
        var c = el('div', 'padding:8px;background:' + bgC + ';border:1px solid ' + bdC + ';border-left:4px solid ' + bdC + ';border-radius:6px;display:grid;gap:4px;');
                var plusStr = (ow && !o.lost && (o.plus || 0) > 0) ? (' [+' + o.plus + ' · +' + (PLUS_PCT[o.plus] || 0) + '%]') : '';
        var stTxt = o.lost ? ' (Đã vỡ)' : (ow ? (' (' + PHAM_NAMES[o.pham] + plusStr + ' · ' + o.exp + '%' + (isMa ? (eq ? ' · Khảm mạch' : ' · Phong ấn') : '') + ')') : ' (Chưa hữu duyên)');
        c.append(el('div', 'font-weight:700;color:' + bdC + ';', it.ic + ' ' + TB_TEN[k] + stTxt),
          el('div', 'font-size:10.5px;color:#334155;', '• Công năng: ' + it.desc),
          el('div', 'font-size:10.5px;color:#0f766e;', '• Nguồn gốc: ' + it.src),
          el('div', 'font-size:10.5px;font-weight:600;color:' + (duDk ? '#047857' : '#b91c1c') + ';', '• Trấn áp Lôi kiếp: ' + (isMa ? 'Tâm Ma ' : 'Đạo Tâm ') + curV + '/' + reqV + (duDk ? ' (Đủ sức)' : ' (Chưa đủ)') + (isMa ? (' · Khát hồn: ' + (eq ? kgNam : 0) + ' năm · Truy nã: ' + truyNaN) : '')));
        var r = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
        r.append(btn('⚡ Độ Kiếp Thăng Phẩm', function () { TT.game.modAction(MOD_ID, 'dh_do_kiep_tb', { act: 'bat_dau', key: k }); redraw(); }, true, !ow || !duDk || o.lost || o.pham >= 8 || o.exp < 100),
          btn((o.pham || 1) >= 6 ? '☯ Ấn Ký Luân Hồi' : '🔒 Ấn Ký (Tiên Phẩm)', function () { TT.game.modAction(MOD_ID, 'dh_luan_hoi_tb', { act: 'an_ky', key: k }); }, false, !ow || o.lost || (o.pham || 1) < 6));
                var rOn = el('div', 'display:grid;grid-template-columns:' + (isDaoBaoKey(k) ? '1fr 1fr' : '1fr') + ';gap:4px;');
        rOn.append(btn('🔥 Tế Luyện (' + num(200 * (o.pham || 1)) + ' LT)', function () { TT.game.modAction(MOD_ID, 'dh_te_luyen_ban_menh', { key: k }); redraw(); }, false, !ow || o.lost || o.pham >= 8 || o.exp >= 100));
        if (isDaoBaoKey(k)) rOn.append(btn('☯ Tham Ngộ (' + num(150 * (o.pham || 1)) + ' TV)', function () { TT.game.modAction(MOD_ID, 'dh_tham_ngo_dao_bao', { key: k }); redraw(); }, false, !ow || o.lost || o.pham >= 8 || o.exp >= 100));
        c.append(r, rOn);
        if (k === 'but' && ow && !o.lost && getKvList(run).length > 1) {
          var htLast = getKvList(run).slice().pop(), soSua = Number(d.butSuaCount) || 0, hetLuot = soSua >= 10, phiTv = Math.max(50, Math.round((Number(nv.tuVi) || 0) * 0.15));
          c.append(btn(hetLuot ? '✒ Hết Lượt Sửa Mệnh (10/10)' : ('✒ Gạch [' + htLast.ten + '] (-15% Tu vi, -5 Thọ · ' + soSua + '/10)'), function () {
            var dB = getData(run); if ((Number(dB.butSuaCount) || 0) >= 10) return toast('✒ Đã đạt cực hạn 10 lần sửa mệnh!');
            if ((Number(nv.tuVi) || 0) < phiTv) return toast('✒ Không đủ Tu vi!');
            dB.butSuaCount = (Number(dB.butSuaCount) || 0) + 1; nv.tuVi = Math.max(0, Math.floor((Number(nv.tuVi) || 0) - phiTv));
            nv.lifespanLost = (Number(nv.lifespanLost) || 0) + 5; dB.kvList.pop(); applyKhiVanEffect(run);
            dB.tb.but.exp = Math.min(100, (dB.tb.but.exp || 0) + 25); TT.game.modAction(MOD_ID, 'dh_them_kv_ht', {}); redraw();
          }, false, hetLuot));
        }
        listBvBox.append(c);
      });
    };
    inpBv.oninput = function () { window.__TD_BV_KW = inpBv.value; veListBv(); };
    body.append(bar1, bar2, inpBv, listBvBox); veListBv();
  }
            // --- [KHỐI 10/11] ---
    var htDao = 'kiem';
    var KV_BY_GROUP = {
    the: ['hon_nguyen', 'bat_diet_kim_than', 'van_phap', 'tao_hoa_bat_diet', 'hau_tho_tran_nhac'],
    dan: ['thien_menh', 'dan_thanh', 'thai_at_luyen_dan', 'tue_can_khai_minh', 'sinh_sinh_tao_moc'],
    hoa_phap: ['hon_nguyen', 'phan_thien_hoa_pho', 'huyet_te_tu_linh', 'thien_cong_luyen_khi', 'cuu_chuyen_linh_thai'],
    phat: ['hon_nguyen', 'dai_tu_dai_bi', 'hao_nhien_chinh_khi', 'bat_diet_kim_than', 'dao_tam_ban_thach'],
    nho: ['hon_nguyen', 'hao_nhien_chinh_khi', 'dai_tu_dai_bi', 'dao_tam_ban_thach', 'ngo_tinh'],
    am: ['thien_luan', 'thien_am_tran_hon', 'vong_nga_nhap_dinh', 'cuu_chuyen_linh_thai', 'van_phap_quy_nguyen'],
    khi: ['thien_menh', 'thien_cong_luyen_khi', 'luyen_khi', 'tue_can_khai_minh', 'co_quan_khoi_loi'],
    phu: ['hon_nguyen', 'van_phu_quy_nhat', 'thien_cong_luyen_khi', 'cuu_cung_bo_tran', 'vong_nga_nhap_dinh'],
    tran: ['hon_nguyen', 'cuu_cung_bo_tran', 'thien_cong_luyen_khi', 'van_phu_quy_nhat', 'dao_tam_ban_thach'],
    ngu_thu: ['thien_menh', 'ngu_thu_thong_linh', 'co_quan_khoi_loi', 'tu_bao_tich_linh', 'van_phap_quy_nguyen'],
    khoi_loi: ['thien_menh', 'co_quan_khoi_loi', 'ngu_thu_thong_linh', 'thien_cong_luyen_khi', 'bat_diet_kim_than'],
    loi_phap: ['hon_nguyen', 'cuu_thien_loi_phat', 'huyet_te_tu_linh', 'than_phap_ngu_phong', 'cuu_chuyen_linh_thai'],
    bang_phap: ['hon_nguyen', 'huyen_thuy_nhu_luu', 'cuu_chuyen_linh_thai', 'vong_nga_nhap_dinh', 'linh_khi_ho_the'],
    phong_phap: ['hon_nguyen', 'canh_kim_liet_phong', 'u_anh_doat_menh', 'than_phap_ngu_phong', 'nhat_kich_tat_sat'],
    ma: ['ma_than', 'pha_gioi_cuong_ma', 'u_minh_phe_hon', 'huyet_te_tu_linh', 'sat_phat_quyet_doan'],
    ma_huyet: ['ma_than', 'u_minh_phe_hon', 'pha_gioi_cuong_ma', 'huyet_te_tu_linh', 'cuu_chuyen_linh_thai'],
    thi: ['ma_than', 'van_doc_cuu_thi', 'ngu_thu_thong_linh', 'u_minh_phe_hon', 'bat_diet_kim_than'],
    quy: ['ma_than', 'van_doc_cuu_thi', 'ngu_thu_thong_linh', 'u_minh_phe_hon', 'vong_nga_nhap_dinh'],
    doc: ['ma_than', 'van_doc_cuu_thi', 'sinh_sinh_tao_moc', 'tham_lam_vo_do', 'linh_khi_ho_the'],
    hop_hoan: ['thien_luan', 'u_anh_doat_menh', 'tham_lam_vo_do', 'than_phap_ngu_phong', 'cuu_chuyen_linh_thai'],
    am_phap: ['ma_than', 'u_minh_phe_hon', 'u_anh_doat_menh', 'van_doc_cuu_thi', 'nhat_kich_tat_sat'],
    am_sat: ['thien_luan', 'u_anh_doat_menh', 'nhat_kich_tat_sat', 'than_phap_ngu_phong', 'co_doc_doc_hanh'],
    kim_phap: ['hon_nguyen', 'phan_thien_hoa_pho', 'canh_kim_liet_phong', 'sat_phat_quyet_doan', 'nhat_kich_tat_sat'],
    moc_phap: ['hon_nguyen', 'sinh_sinh_tao_moc', 'van_doc_cuu_thi', 'truong_sinh', 'cuu_chuyen_linh_thai'],
    thuy_phap: ['hon_nguyen', 'huyen_thuy_nhu_luu', 'cuu_chuyen_linh_thai', 'vong_nga_nhap_dinh', 'linh_khi_ho_the'],
    tho_phap: ['hon_nguyen', 'hau_tho_tran_nhac', 'bat_diet_kim_than', 'tao_hoa_bat_diet', 'van_phap']
  };
        var ltSub = 'dong_bo';
  function tenLinhThu(f) {
    if (!f) return 'Ngự Linh';
    var famMod = dhGet(TT.core, 'familiar/familiar');
    if (famMod && typeof famMod.familiarName === 'function' && TT.content) { var nm = safe(function () { return famMod.familiarName(TT.content, f); }, ''); if (nm) return nm; }
    if (f.name || f.ten) return f.name || f.ten;
    var ed = TT.content && TT.content.enemies && TT.content.enemies.get(f.template || f.id);
    return (ed && ed.ten) || f.template || f.id || 'Ngự Linh';
  }
                        function renderLinhThuTab(body, run, redraw) {
    var d = getData(run), nv = run && run.nhanVat, list = (nv && Array.isArray(nv.familiars)) ? nv.familiars : new Array();
    var rits = (nv && Array.isArray(nv.rituals)) ? nv.rituals : new Array(), cd = TT && TT.content && TT.content.chieuDich;
    var sub = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
    new Array(new Array('dong_bo', '🐉 Đồng Bộ Ngự Linh (' + list.length + ')'), new Array('nhat_ky', '📜 Nhật Ký (' + ((d.ltLogs && d.ltLogs.length) || 0) + ')')).forEach(function (s) {
      var k = s.shift(), lb = s.shift(), b = btn(lb, function () { ltSub = k; redraw(); }, ltSub === k); b.style.fontSize = '11px'; sub.append(b);
    });
    body.append(sub);
    if (ltSub === 'nhat_ky') {
      var logs = Array.isArray(d.ltLogs) ? d.ltLogs : new Array();
      body.append(btn('🗑 Xóa Nhật Ký Linh Thú', function () { TT.game.modAction(MOD_ID, 'dh_linh_thu', { act: 'clear_log' }); redraw(); }, false, !logs.length));
      if (!logs.length) { body.append(el('div', 'text-align:center;color:#64748b;padding:12px;border:1px dashed #cbd5e1;border-radius:6px;', 'Chưa có nhật ký hoạt động của ngự linh.')); return; }
      logs.forEach(function (l) { body.append(el('div', 'padding:6px 8px;background:#f0fdfa;border-left:3.5px solid #0f766e;border-radius:5px;font-size:11px;', l)); });
      return;
    }
    body.append(btn(d.autoNguLinh ? '🤖 Auto Đồng Bộ & Lịch Luyện: ĐANG BẬT' : '⏸ Auto Đồng Bộ & Lịch Luyện: ĐANG TẮT', function () { TT.game.modAction(MOD_ID, 'dh_linh_thu', { act: 'toggle_auto' }); redraw(); }, Boolean(d.autoNguLinh)));
    if (rits.length) body.append(el('div', 'padding:6px 8px;background:#fefce8;border:1px solid #facc15;border-radius:5px;font-size:11px;color:#854d0e;', '🥚 Đang chạy ' + rits.length + ' lò Ấp · Luyện (Auto sẽ tự thu hoạch khi đến hạn).'));
    if (!list.length) { body.append(el('div', 'text-align:center;color:#64748b;padding:12px;border:1px dashed #cbd5e1;border-radius:6px;', 'Ngự linh đại đang trống. Hãy bắt hoặc ấp ngự linh trong mục Ngự linh của game.')); return; }
        list.forEach(function (f) {
      var hm = dhGet(HUYET_MACH_TEN, Math.max(0, Math.min(5, (Number(f.aptitude) || 1) - 1))) || 'Phàm huyết';
      var skNames = (Array.isArray(f.skills) ? f.skills : new Array()).map(function (sid) { var def = cd && cd.get && cd.get(sid); return (def && def.ten) || sid; }).join(', ') || 'Chưa có';
      var isOut = nv.petSlot === f.id || (Array.isArray(nv.familiarSlots) && nv.familiarSlots.indexOf(f.id) !== -1);
      var dangLl = Boolean(f._dhLichLuyen), namDi = dangLl ? Math.max(0, Math.floor((Number(run.nam) || 1000) - (Number(f._dhStartYear) || Number(run.nam) || 1000))) : 0;
      var card = el('div', 'padding:8px;background:' + (dangLl ? '#fefce8' : '#f0fdfa') + ';border:1.5px solid ' + (dangLl ? '#f59e0b' : (isOut ? '#0d9488' : '#99f6e4')) + ';border-left:4px solid ' + (dangLl ? '#d97706' : '#0f766e') + ';border-radius:6px;display:grid;gap:4px;font-size:11px;');
      var stBadge = dangLl ? (' [⏳ Đang lịch luyện · ' + namDi + ' năm]') : (isOut ? ' [⚔ Đang xuất chiến]' : '');
      card.append(el('div', 'font-weight:700;color:' + (dangLl ? '#b45309' : '#0f766e') + ';font-size:12px;', '🐉 ' + tenLinhThu(f) + ' · ' + tenGiaiKyLt(f) + stBadge),
        el('div', 'color:#134e4a;', '• Huyết mạch: ' + hm + ' (' + (f.aptitude || 1) + '/6) · Tu vi: ' + Math.round(f.exp || 0) + (f.kind === 'linh_thu' ? (' · Thân thiết: ' + (f.bond || 0)) : '')),
        el('div', 'color:#475569;font-size:10.5px;', '• Tuyệt kỹ (' + ((f.skills && f.skills.length) || 0) + '/4): ' + skNames));
      var rAct = el('div', 'display:grid;grid-template-columns:' + (dangLl ? '1fr 1fr' : '1fr') + ';gap:4px;');
      rAct.append(btn(dangLl ? '🔒 Đang Lịch Luyện' : '🧭 Phái Đi Lịch Luyện (150 LT)', function () { TT.game.modAction(MOD_ID, 'dh_linh_thu', { act: 'lich_luyen', famId: f.id }); redraw(); }, !dangLl, dangLl));
            if (dangLl) rAct.append(btn('📯 Triệu Hồi Về', function () { TT.game.modAction(MOD_ID, 'dh_linh_thu', { act: 'trieu_hoi', famId: f.id }); redraw(); }, true));
      var isPt = d.phuTheId === f.id;
      card.append(rAct, btn(isPt ? '🔥 Đang Phụ Thể (Giải Trừ)' : '👻 Thú Hồn Phụ Thể (Giữ Độc Hành)', function () { TT.game.modAction(MOD_ID, 'dh_phu_the', { famId: f.id }); redraw(); }, isPt, dangLl));
      body.append(card);
    });
  }
    var ctFilter = 'all', ctKw = '';
  function tenCanhGioiGoc(cg) {
    var idx = Math.max(0, Math.floor(Number(cg) || 0)), rm = dhGet(TT.core, 'kernel/realms');
    if (rm && Array.isArray(rm.CANH_GIOI) && rm.CANH_GIOI[idx]) return rm.CANH_GIOI[idx].ten;
    var fb = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần'];
    return fb[idx] || ('Cảnh Giới ' + idx);
  }
  function tinhThucLucTuSi(u, isPlayer) {
    if (!u) return 0;
    var cg = Number(u.canhGioi) || 0, tcg = Number(u.tieuCanhGioi) || 0, tv = Number(u.tuVi) || 0;
    var cs = u.chiSo || {}, sumCs = (Number(cs.than_thuc) || 0) + (Number(cs.ngo_tinh) || 0) + (Number(cs.can_cot) || 0) + (Number(cs.than_phap) || 0) + (Number(cs.dao_tam) || 0);
    return cg * 1000000 + tcg * 100000 + Math.min(99999, Math.round(tv)) + sumCs * 120 + (isPlayer ? 50 : 0);
  }
      function layKhuonGocNpc(u) {
    var gid = u && u.goc, ct = TT && TT.content;
    if (!gid || !ct) return null;
    return (ct.npcs && ct.npcs.get && ct.npcs.get(gid)) || (ct.enemies && ct.enemies.get && ct.enemies.get(gid)) || null;
  }
  function xacDinhHuongTuSi(u) {
    if (!u) return 'kiem';
    var ip = u.intentPoints, tpl = layKhuonGocNpc(u);
    if (ip && typeof ip === 'object') {
      var bestId = '', bestVal = 0;
      Object.keys(ip).forEach(function (k) {
        var cid = String(k).replace(/^huong\./, ''), val = Number(Reflect.get(ip, k)) || 0;
        if (val > bestVal && HUONG_TU_27.some(function (h) { return h.id === cid; })) { bestVal = val; bestId = cid; }
      });
      if (bestId) return bestId;
    }
    var raw = String(u.huongTu || u.huong_tu || u.daoLo || (tpl && (tpl.huong || tpl.dao)) || '').replace(/^huong\./, '');
    if (HUONG_TU_27.some(function (h) { return h.id === raw; })) return raw;
    var tgs = Array.isArray(u.tag) ? u.tag : (tpl && Array.isArray(tpl.tag) ? tpl.tag : new Array());
    var byTag = HUONG_TU_27.find(function (h) { return h.tags.some(function (t) { return tgs.indexOf(t) !== -1; }); });
    if (byTag) return byTag.id;
    var lc = u.linhCan || {}, hes = Array.isArray(lc.he) && lc.he.length ? lc.he : (tpl && Array.isArray(tpl.he) ? tpl.he : new Array());
    if (isHonDonLc(lc) || hes.length >= 5) return 'hon_don';
    var h0 = hes.slice().shift() || '', mapH = { kim: 'kiem', moc: 'moc_phap', thuy: 'thuy_phap', hoa: 'hoa_phap', tho: 'the', bang: 'bang_phap', loi: 'loi_phap', phong: 'phong_phap', am: 'ma' };
    if (mapH[h0]) return mapH[h0];
    var seedStr = String(u.goc || u.id || u.ten || ''), acc = 0;
    for (var i = 0; i < seedStr.length; i++) acc = (acc * 31 + seedStr.charCodeAt(i)) % 28;
    return HUONG_TU_27[acc] ? HUONG_TU_27[acc].id : 'kiem';
  }
  function xacDinhQuocGia(u, run) {
    var tpl = layKhuonGocNpc(u), q = String((u && (u.quocGia || u.quoc || u.nuoc)) || (tpl && (tpl.quoc || tpl.nuoc)) || '').toLowerCase();
    if (TEN_NUOC[q]) return q;
    var tmId = u && (u.tongMon || u.faction), fl = run && run.factionLive;
    var fObj = tmId && fl && Reflect.get(fl, tmId);
    if (fObj && TEN_NUOC[String(fObj.nuoc || fObj.quoc || '').toLowerCase()]) return String(fObj.nuoc || fObj.quoc).toLowerCase();
    var sl = String((u && (u.viTri || u.noiO)) || (fObj && fObj.slot) || (run && run.viTri) || '');
    var nc = sl && TT && TT.content && TT.content.noiChon && TT.content.noiChon.get && TT.content.noiChon.get(sl);
    var nq = nc && String(nc.nuoc || nc.quoc || '').toLowerCase();
    return TEN_NUOC[nq] ? nq : '';
  }
  function thongKeCaoThuTheGioi(run) {
    var nv = run && run.nhanVat, pool = new Array(), meSrc = nv ? Object.assign({}, nv, { tongMon: run.tongMon, viTri: run.viTri }) : null;
    if (meSrc) pool.push({ id: 'player', ten: (nv.ten || 'Đạo Hữu') + ' (Bạn)', cg: Number(nv.canhGioi) || 0, tcg: Number(nv.tieuCanhGioi) || 0, huong: xacDinhHuongTuSi(meSrc), quoc: xacDinhQuocGia(meSrc, run), diem: tinhThucLucTuSi(nv, true), isMe: true });
      var beaten = (getData(run).beatenFirst) || {};
    var npcs = run && (run.npc || run.npcs), arrNpc = !npcs ? new Array() : (typeof npcs.values === 'function' ? Array.from(npcs.values()) : Object.values(npcs));
    arrNpc.forEach(function (n, idx) {
      var nk = String((n && (n._key || n.id)) || ('npc_' + idx));
      if (!n || n.chet || n.daChet || n.ketThuc || beaten[nk]) return;
      pool.push({ id: nk, ten: n.ten || ('Tu Sĩ #' + idx), cg: Number(n.canhGioi) || 0, tcg: Number(n.tieuCanhGioi) || 0, huong: xacDinhHuongTuSi(n), quoc: xacDinhQuocGia(n, run), diem: tinhThucLucTuSi(n, false), isMe: false });
    });
        var claimed = getData(run).claimedTitles || {}, meObj = pool.find(function (u) { return u && u.isMe; });
    var mapWinner = {}, regWin = function (u, title, loai) {
      var owner = (claimed[title] && meObj) ? meObj : u;
      if (!owner) return;
      if (!mapWinner[owner.id]) mapWinner[owner.id] = Object.assign({}, owner, { titles: new Array() });
      if (!mapWinner[owner.id].titles.some(function (x) { return x.label === title; })) mapWinner[owner.id].titles.push({ label: title, loai: loai });
    };
    HUONG_TU_27.forEach(function (h) { var top = pool.filter(function (u) { return u.huong === h.id; }).sort(function (a, b) { return b.diem - a.diem; }).shift(); if (top) regWin(top, 'Đệ Nhất ' + h.ten.replace(/^[✦★]\s*/, ''), 'huong'); });
    new Array('ung', 'thinh', 'luong', 'viem', 'minh').forEach(function (qk) { var topQ = pool.filter(function (u) { return u.quoc === qk; }).sort(function (a, b) { return b.diem - a.diem; }).shift(); if (topQ) regWin(topQ, 'Đệ Nhất ' + TEN_NUOC[qk], 'quoc'); });
    return Object.values(mapWinner).sort(function (a, b) { return b.titles.length - a.titles.length || b.diem - a.diem; });
  }
                var THANH_TUU_LIST = new Array(
    { id: 'tt_so_nhap', ten: 'Sơ Nhập Tiên Đồ', moTa: 'Sở hữu từ 3 Khí Vận trở lên trong cùng một kiếp.', rewardTxt: '+200 Linh Thạch & +3% Sát thương', lt: 200, dmg: 1.03, loiBinh: 'Thế nhân chỉ thấy hoa nở dưới ánh dương, nào hay dưới lớp bùn sâu là vạn dặm xương khô lót đường. Ngươi gom ba luồng khí vận vào thân, bước chân đầu tiên đạp lên hồng trần này — từ đây, thiên địa rộng lớn, nhưng lối đi của ngươi, vĩnh viễn chỉ có một bóng người.', check: function (r) { return getKvList(r).length >= 3; } },
    { id: 'tt_thien_menh', ten: 'Thiên Mệnh Chi Tử', moTa: 'Sở hữu ít nhất 1 Khí Vận Tiên Phẩm.', rewardTxt: '+500 Linh Thạch & +5% Sát thương', lt: 500, dmg: 1.05, loiBinh: 'Cửu thiên hạ chiếu, kim liên nở rộ giữa hư không, vạn vật cúi đầu xưng tụng một chữ Mệnh. Thế nhưng, mệnh do trời ban cũng là xiềng xích trời trói; mang trên vai luồng khí vận Tiên Phẩm ấy, ngươi rốt cuộc là kẻ được Thiên Đạo sủng ái, hay là quân cờ lớn nhất trên bàn cờ vạn cổ?', check: function (r) { return getKvList(r).some(function (x) { return x.tier === 'tien'; }); } },
    { id: 'tt_ma_chu', ten: 'Huyết Sát Ma Chủ', moTa: 'Thu phục trọn bộ Tam Ma Bảo (Kiếm · Giáp · Điển).', rewardTxt: '+10 Tâm Ma & +6% Sát thương', tm: 10, dmg: 1.06, loiBinh: 'Huyết kiếm rít gào, long giáp gầm vang, ma điển bốc cháy tử viêm thiêu rụi cả bầu trời. Tam Ma Bảo quy về một chủ, sát khí ngút tận cửu tiêu. Nếu thế gian này dung không nổi một kẻ độc hành, vậy thì... hóa thân thành Ma, lấy máu của chư thiên để tế cho con đường của chính mình!', check: function (r) { return TB_IDS.every(function (id) { return hasMaBao(r && r.nhanVat, id); }); } },
    { id: 'tt_do_kiep', ten: 'Nghịch Thiên Độ Kiếp', moTa: 'Ôn dưỡng ít nhất 1 Ma Bảo đạt Tiên Phẩm (Phẩm 6+).', rewardTxt: '+8% Kháng sát thương & +6% Sát thương', def: 0.92, dmg: 1.06, loiBinh: 'Ba đạo diệt thế thần lôi xé toạc thương khung, kiếp vân cuồn cuộn như muốn nghiền nát cả thần hồn lẫn ma khu. Ngươi đứng thẳng lưng giữa lôi trì, lấy máu thịt phàm thai tôi luyện ma bảo thành Tiên. Trời muốn diệt ta, ta liền nuốt luôn thiên kiếp của trời!', check: function (r) { var tb = getData(r).tb; return new Array('kiem', 'giap', 'cp').some(function (k) { return tb[k] && !tb[k].lost && (tb[k].pham || 1) >= 6; }); } },
    { id: 'tt_doc_hanh', ten: 'Độc Hành Cô Kiếm', moTa: 'Đột phá từ Nguyên Anh (CG 3) trở lên mà không gia nhập tông môn hay giữ chức Tông Chủ/Lão Tổ.', rewardTxt: '+1.500 Linh Thạch & +10% Sát thương', lt: 1500, dmg: 1.10, loiBinh: 'Không tông môn che chở, không tộc nhân làm hậu thuẫn, không một ngọn đèn nào thắp sáng chờ ngươi quay về. Giữa biển người mênh mông của tu chân giới, một người, một kiếm, ngươi tự mình chém vỡ bình cảnh bước vào Nguyên Anh. Cô độc thì đã sao? Đỉnh cao của đại đạo, vốn dĩ chưa từng có chỗ cho hai người đứng chung!', check: function (r) { var adm = r && r.admin, hasAdm = Boolean(adm && Object.keys(adm).some(function (k) { var rl = Reflect.get(adm, k) && Reflect.get(adm, k).role; return rl === 'head' || rl === 'ancestor'; })); return Boolean(r && r.nhanVat && (Number(r.nhanVat.canhGioi) || 0) >= 3 && !r.tongMon && !hasAdm); } },
    { id: 'tt_de_nhat', ten: 'Thiên Hạ Đệ Nhất', moTa: 'Giữ ít nhất 1 ngôi vị Đệ Nhất Hướng Tu hoặc Đệ Nhất Quốc Gia.', rewardTxt: '+1.000 Linh Thạch & +8% Sát thương', lt: 1000, dmg: 1.08, loiBinh: 'Một danh hiệu Đệ Nhất vang danh khắp cõi, đổi lại là bao nhiêu đêm trường đẫm máu không người hay biết. Đứng trên đỉnh cao nhìn xuống chúng sinh cúi đầu, ngươi bỗng nhận ra: thứ lạnh lẽo nhất trên đời không phải là hàn băng vạn năm, mà là ngọn gió trên đỉnh núi không có đối thủ.', check: function (r) { return thongKeCaoThuTheGioi(r).some(function (u) { return u.isMe && u.titles.length >= 1; }); } },
    { id: 'tt_van_phap', ten: 'Vạn Pháp Quy Tông', moTa: 'Khảm từ 12 mảnh công pháp hoặc pháp khí trở lên vào kinh mạch.', rewardTxt: '+800 Linh Thạch & +6% Sát thương', lt: 800, dmg: 1.06, loiBinh: 'Mười hai mảnh bảo vật khảm sâu vào kinh mạch, vạn đạo thần thông luân chuyển như tinh hà cuộn chảy trong huyết quản. Không cần mượn sức ngoại vật, bản thân ngươi lúc này đã là một tòa bảo khố di động, giơ tay nhấc chân đều mang theo pháp tắc của trời đất.', check: function (r) { var m = r && r.nhanVat && r.nhanVat.kinhMach && r.nhanVat.kinhMach.manh; return Array.isArray(m) && m.length >= 12; } },
    { id: 'tt_ngu_linh', ten: 'Ngự Linh Chí Tôn', moTa: 'Sở hữu ít nhất 1 ngự linh đạt Thần huyết hoặc Thánh huyết (Tư chất 5+).', rewardTxt: '+1.000 Linh Thạch & +6% Sát thương', lt: 1000, dmg: 1.06, loiBinh: 'Dị thú thức tỉnh Thần huyết, gầm một tiếng chấn động bát hoang, cúi đầu thần phục dưới chân chủ nhân. Trên con đường độc hành lạnh lẽo không bóng người, ít ra vẫn còn tiếng thú rống vang vọng bên tai, cùng ngươi đạp nát muôn trùng kiếp nạn.', check: function (r) { var f = r && r.nhanVat && r.nhanVat.familiars; return Array.isArray(f) && f.some(function (x) { return x && (Number(x.aptitude) || 1) >= 5; }); } },
    { id: 'tt_vo_cau', ten: 'Vô Cấu Phản Phác', moTa: 'Thức tỉnh Hỗn Độn Thần Thể hoặc Vô Cấu Linh Thể.', rewardTxt: '+8% Kháng sát thương & +6% Sát thương', def: 0.92, dmg: 1.06, loiBinh: 'Trần ai lắng đọng, vạn pháp quy chân. Dù là Hỗn Độn Thần Thể dung nạp cửu thiên nguyên tố, hay Vô Cấu Linh Thể thân bất nhiễm bụi trần, ngươi đã rũ bỏ hoàn toàn xiềng xích của phàm thai tục cốt. Từ khoảnh khắc này, ngươi bước đi giữa hồng trần mà chẳng còn thuộc về hồng trần nữa.', check: function (r) { var tc = r && r.nhanVat && r.nhanVat.theChat; return tc === TC_HON_DON || tc === TC_VO_CAU; } },
    { id: 'tt_dao_tam', ten: 'Đạo Tâm Bất Diệt', moTa: 'Phá giải từ 3 Đạo Chướng trở lên hoặc sở hữu khí vận Đạo Pháp Tự Nhiên.', rewardTxt: '+1.200 Linh Thạch & +8% Sát thương', lt: 1200, dmg: 1.08, loiBinh: 'Sát chướng, Tham chướng, Tình chướng, Ngã chướng... tầng tầng tâm ma bủa vây như muốn kéo ngươi chìm xuống vực sâu vạn kiếp. Thế nhưng, đạo tâm của ngươi tựa như bàn thạch giữa biển lớn: sóng dữ vỗ ngàn năm không mòn, lôi đình giáng vạn lần không vỡ!', check: function (r) { var seen = r && r.nhanVat && r.nhanVat.obstaclesSeen; return (Array.isArray(seen) && seen.length >= 3) || getKvList(r).some(function (x) { return x.id === 'dao_tu_nhien'; }); } },
    { id: 'tt_duy_nga', ten: 'Duy Ngã Độc Tôn', moTa: 'Thực lực đứng đầu thiên hạ, vượt qua toàn bộ tu sĩ còn sống trên thế gian.', rewardTxt: '+3.000 Linh Thạch, +15% Sát thương & -10% Sát thương nhận', lt: 3000, dmg: 1.15, def: 0.90, loiBinh: 'Ngoảnh đầu nhìn lại, quần hùng một thời đều đã hóa thành tro bụi dưới bánh xe thời gian; ngẩng đầu nhìn lên, chư thiên vạn giới chẳng còn ai đủ tư cách làm đối thủ của ngươi. Đứng ở tận cùng của cô độc và đỉnh cao của sức mạnh, giữa trời đất mênh mông này — Duy Ngã Độc Tôn!', check: function (r) { return laNguoiManhNhatToanCoi(r); } }
  );
  function laNguoiManhNhatToanCoi(run) {
    var nv = run && run.nhanVat; if (!nv) return false;
    var myPw = tinhThucLucTuSi(nv, true), npcs = run && (run.npc || run.npcs);
    var arr = !npcs ? [] : (typeof npcs.values === 'function' ? Array.from(npcs.values()) : Object.values(npcs));
    return arr.every(function (n) { return !n || n.chet || n.daChet || n.ketThuc || myPw >= tinhThucLucTuSi(n, false); });
  }
    var dhCatFilter = 'all';
    var _DH_POOL_CACHE = null;
  function getDanhHieuPool() {
    if (_DH_POOL_CACHE) return _DH_POOL_CACHE;
    var base = THANH_TUU_LIST.map(function (x) { return Object.assign({ cat: 'tt' }, x); });
    var quocList = new Array('ung', 'thinh', 'luong', 'viem', 'minh').map(function (qk) {
      var lb = 'Đệ Nhất ' + Reflect.get(TEN_NUOC, qk);
      return {
        id: 'dn_q_' + qk, cat: 'quoc', ten: lb, moTa: 'Thực lực đứng đầu toàn bộ tu sĩ thuộc ' + Reflect.get(TEN_NUOC, qk) + '.',
        rewardTxt: '+1.000 Linh Thạch & +8% Sát thương', lt: 1000, dmg: 1.08,
        check: function (r) {
          var mw = getCachedWinners(r).find(function (w) { return w && w.isMe; });
          if (mw && mw.titles.some(function (t) { return t.label === lb; })) return true;
          return laNguoiManhNhatToanCoi(r) && xacDinhQuocGia(Object.assign({}, r.nhanVat, { tongMon: r.tongMon, viTri: r.viTri }), r) === qk;
        }
      };
    });
    var huongList = HUONG_TU_27.map(function (h) {
      var tenH = h.ten.replace(/^[✦★]\s*/, ''), lb = 'Đệ Nhất ' + tenH;
      return {
        id: 'dn_h_' + h.id, cat: 'huong', ten: lb, moTa: 'Thực lực đứng đầu toàn bộ tu sĩ theo đạo lộ ' + tenH + '.',
        rewardTxt: '+800 Linh Thạch & +6% Sát thương', lt: 800, dmg: 1.06,
        check: function (r) {
          var mw = getCachedWinners(r).find(function (w) { return w && w.isMe; });
          if (mw && mw.titles.some(function (t) { return t.label === lb; })) return true;
          return laNguoiManhNhatToanCoi(r) && xacDinhHuongTuSi(r.nhanVat) === h.id;
        }
      };
    });
    _DH_POOL_CACHE = base.concat(quocList, huongList);
    return _DH_POOL_CACHE;
  }
  function getEquippedTitleObj(run) {
    if (!CFG.equipTitle || CFG.equipTitle === 'none') return null;
    var t = getDanhHieuPool().find(function (x) { return x.id === CFG.equipTitle; });
    return (t && (!run || safe(function () { return t.check(run); }, false))) ? t : null;
  }
  function getActiveTitleBonus(run) {
    return getEquippedTitleObj(run || safe(function () { return TT.state().run; }, null)) || { dmg: 1, def: 1 };
  }
  var _CT_WIN_CACHE = { sig: '', list: new Array() };
  function getCachedWinners(run) {
    if (!run || !run.nhanVat) return new Array();
    var sig = String(run.seed || '') + '_' + (run.kiep || 1) + '_' + Math.floor(run.nam || 1000) + '_' + (run.nhanVat.canhGioi || 0) + '_' + (run.nhanVat.tieuCanhGioi || 0);
    if (_CT_WIN_CACHE.sig !== sig) { _CT_WIN_CACHE.sig = sig; _CT_WIN_CACHE.list = thongKeCaoThuTheGioi(run); }
    return _CT_WIN_CACHE.list;
  }
    function getDaoStyleAndSvg(huongId, hasQuoc, multi) {
    var st = { bd: '#f59e0b', bg: 'linear-gradient(135deg,#451a03,#92400e,#b45309)', glow: 'rgba(245,158,11,.65)', ic: '#fef08a', svg: '<polygon points="12,1 15,8 22,9 17,14 18,22 12,18 6,22 7,14 2,9 9,8"/>' };
    if (/kiem|kim_phap|khi/.test(huongId)) st = { bd: '#38bdf8', bg: 'linear-gradient(135deg,#0c4a6e,#0369a1,#1e3a8a)', glow: 'rgba(56,189,248,.7)', ic: '#e0f2fe', svg: '<path d="M21 3l-5 1-8.5 8.5-2.5-2.5-1.5 1.5 3 3-3.5 3.5 2 2 3.5-3.5 3 3 1.5-1.5-2.5-2.5L19 8l2-5z"/>' };
    else if (/hoa|dan/.test(huongId)) st = { bd: '#fb923c', bg: 'linear-gradient(135deg,#7c2d12,#c2410c,#b45309)', glow: 'rgba(251,146,60,.7)', ic: '#fed7aa', svg: '<path d="M12 2c2 4 6 6 6 11a6 6 0 1 1-12 0c0-3 2-5 3-7 0 2 1 3 3 3-1-2-1-5 0-7z"/>' };
    else if (/loi|phong/.test(huongId)) st = { bd: '#e879f9', bg: 'linear-gradient(135deg,#4a044e,#7e22ce,#3730a3)', glow: 'rgba(232,121,249,.72)', ic: '#f5d0fe', svg: '<polygon points="13,1 3,14 11,14 9,23 21,10 13,10"/>' };
    else if (/thuy|bang/.test(huongId)) st = { bd: '#7dd3fc', bg: 'linear-gradient(135deg,#083344,#0e7490,#1d4ed8)', glow: 'rgba(125,211,252,.68)', ic: '#cffafe', svg: '<path d="M12 2L14 8l6-2-4 5 6 1-6 1 4 5-6-2-2 6-2-6-6 2 4-5-6-1 6-1-4-5 6 2z"/>' };
    else if (/the|tho|tran|phu/.test(huongId)) st = { bd: '#fbbf24', bg: 'linear-gradient(135deg,#422006,#78350f,#854d0e)', glow: 'rgba(251,191,36,.68)', ic: '#fef08a', svg: '<path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"/>' };
    else if (/moc|ngu_thu|khoi_loi/.test(huongId)) st = { bd: '#4ade80', bg: 'linear-gradient(135deg,#052e16,#15803d,#0f766e)', glow: 'rgba(74,222,128,.65)', ic: '#dcfce7', svg: '<path d="M12 3c4 3 7 7 7 11a7 7 0 0 1-14 0c0-4 3-8 7-11zm0 5v10"/>' };
    else if (/phat|am|nho/.test(huongId)) st = { bd: '#fde047', bg: 'linear-gradient(135deg,#713f12,#a16207,#0f766e)', glow: 'rgba(253,224,71,.72)', ic: '#fef9c3', svg: '<path d="M12 3c2 3 3 6 3 9 3-1 5 0 6 2-3 3-6 5-9 5s-6-2-9-5c1-2 3-3 6-2 0-3 1-6 3-9z"/>' };
    else if (/ma|thi|quy|doc|hop_hoan|am_phap|am_sat/.test(huongId)) st = { bd: '#f43f5e', bg: 'linear-gradient(135deg,#4c0519,#881337,#581c87)', glow: 'rgba(244,63,94,.75)', ic: '#ffe4e6', svg: '<path d="M15 3a9 9 0 1 0 6 15.5A7.5 7.5 0 0 1 15 3z"/>' };
    if (multi || hasQuoc || huongId === 'hon_don') st = Object.assign({}, st, { bd: '#fde047', bg: 'repeating-linear-gradient(45deg,rgba(254,240,138,.07) 0 4px,transparent 4px 10px),linear-gradient(135deg,#6b1414,#991b1b,#b45309)', glow: 'rgba(250,204,21,.85)', ic: '#fef08a' });
    return st;
  }
    function taoKhungTenDanhHieu(tenGoc, badges, huongId, isMain, isSupreme) {
    var b1 = Array.isArray(badges) && badges.length ? [badges[0]] : [];
    var hasQuoc = b1.some(function (b) { return b.loai === 'quoc'; }), st = getDaoStyleAndSvg(huongId, hasQuoc, Boolean(isSupreme));
    var box = el('div', 'display:inline-flex;flex-direction:column;gap:2px;padding:' + (isMain ? '3px 7px' : '4px 8px') + ';border-radius:7px;border:1.5px solid ' + st.bd + ';background:' + st.bg + ';box-shadow:0 2px 7px rgba(0,0,0,.55),0 0 10px ' + st.glow + ',inset 0 0 0 1px rgba(255,255,255,.22);max-width:100%;box-sizing:border-box;');
    if (isSupreme) { ensureKvFxCss(); box.className = 'td-dh-supreme'; }
    var topR = el('div', 'display:flex;align-items:center;gap:5px;flex-wrap:wrap;');
    var ic = document.createElementNS('http://' + 'www.' + 'w3.org' + '/2000/svg', 'svg'); ic.setAttribute('viewBox', '0 0 24 24'); ic.style.cssText = 'width:14px;height:14px;fill:' + st.ic + ';flex-shrink:0;filter:drop-shadow(0 0 3px ' + st.glow + ');'; ic.innerHTML = st.svg;
    topR.append(ic, el('span', 'font-weight:700;font-size:' + (isMain ? '13.5px' : '14.5px') + ';color:#fff;text-shadow:0 1px 2px #000;', tenGoc));
    var bRow = el('div', 'display:flex;flex-wrap:wrap;gap:3px;');
    b1.forEach(function (b) { bRow.append(el('span', 'padding:1px 5px;border-radius:4px;background:rgba(0,0,0,.45);border:1px solid ' + st.bd + ';color:' + st.ic + ';font-size:9.5px;font-weight:700;letter-spacing:.2px;', (isSupreme ? '👑 ' : '✦ ') + b.label)); });
    box.append(topR, bRow); return box;
  }
  function renderThanhTuuTab(body, run, redraw) {
    var d = getData(run), nv = run.nhanVat;
    if (!d.ttClaimed) d.ttClaimed = {};
    var sub = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
    new Array(new Array('danh_hieu', '🎖 Danh Hiệu'), new Array('cao_thu', '⚔ Cao Thủ (28 Đạo · 5 Quốc)')).forEach(function (s) {
      var k = s.shift(), lb = s.shift();
      var b = btn(lb, function () { CFG.ttSub = k; saveCfg(); redraw(); }, CFG.ttSub === k);
      b.style.fontSize = '10.5px'; sub.append(b);
    });
    body.append(sub);
        if (CFG.ttSub === 'danh_hieu') {
            var poolDh = getDanhHieuPool(), eqObj = getEquippedTitleObj(run);
      body.append(tipBox('Danh hiệu đang đeo (chỉ chọn 1 lên tên): ' + (eqObj ? ('【' + eqObj.ten + '】 (' + eqObj.rewardTxt + ')') : 'Chưa trang bị.')));
      var catBar = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
      new Array(new Array('all', 'Tất Cả (44)'), new Array('tt', 'Thành Tựu (11)'), new Array('quoc', '5 Quốc Gia'), new Array('huong', '28 Đạo Lộ')).forEach(function (c) {
        var ck = c.shift(), clb = c.shift(), b = btn(clb, function () { dhCatFilter = ck; redraw(); }, dhCatFilter === ck);
        b.style.padding = '4px 2px'; b.style.fontSize = '10px'; catBar.append(b);
      });
      body.append(catBar);
      poolDh.filter(function (x) { return dhCatFilter === 'all' || x.cat === dhCatFilter; }).forEach(function (ttItem) {
        var ok = safe(function () { return ttItem.check(run); }, false), claimed = Boolean(Reflect.get(d.ttClaimed, ttItem.id)), isEq = Boolean(eqObj && eqObj.id === ttItem.id);
        var card = el('div', 'padding:8px;background:' + (ok ? '#ecfdf5' : '#f8fafc') + ';border:1.5px solid ' + (isEq ? '#d97706' : (ok ? '#10b981' : '#cbd5e1')) + ';border-left:4px solid ' + (isEq ? '#d97706' : (ok ? '#059669' : '#64748b')) + ';border-radius:6px;display:grid;gap:4px;');
        card.append(el('div', 'font-weight:700;color:' + (ok ? '#047857' : '#475569') + ';', (ok ? '🏆 ' : '🔒 ') + ttItem.ten + (isEq ? ' [ĐANG ĐEO]' : '')),
          el('div', 'font-size:11px;color:#334155;', ttItem.moTa),
          el('div', 'font-size:10.5px;font-weight:700;color:#b45309;', '🎁 Thưởng: ' + ttItem.rewardTxt));
        if (ok && ttItem.loiBinh) {
          card.append(el('div', 'padding:6px 8px;background:rgba(15,41,46,.94);border-left:3px solid #fbbf24;border-radius:4px;font-size:10.5px;line-height:1.45;font-style:italic;color:#ccfbf1;', '“' + ttItem.loiBinh + '”'));
        }
        var rAct = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
        rAct.append(btn(claimed ? '✔ Đã Nhận Thưởng' : '🎁 Nhận Thưởng', function () {
          if (!ok || claimed) return;
          Reflect.set(d.ttClaimed, ttItem.id, true);
          if (ttItem.lt) nv.linhThach = (Number(nv.linhThach) || 0) + ttItem.lt;
          if (ttItem.tm && nv.chiSo) nv.chiSo.tam_ma = (Number(nv.chiSo.tam_ma) || 0) + ttItem.tm;
          toast('🏆 Đạt thành tựu [' + ttItem.ten + ']! Đã nhận thưởng!'); redraw();
        }, ok && !claimed, !ok || claimed),
                    btn(isEq ? '✖ Tháo Danh Hiệu' : '🎖 Đeo Danh Hiệu', function () {
            CFG.equipTitle = isEq ? 'none' : ttItem.id; saveCfg();
            window.__TD_DH_FORCE_UI = true;
            if (window.__TD_DH_REFRESH_UI) window.__TD_DH_REFRESH_UI();
            toast(CFG.equipTitle !== 'none' ? ('🎖 Đã trang bị danh hiệu 【' + ttItem.ten + '】!') : '✖ Đã tháo danh hiệu khỏi tên.'); redraw();
          }, isEq, !ok));
        card.append(rAct); body.append(card);
      });
       } else {
      var winners = thongKeCaoThuTheGioi(run);
      body.append(tipBox('Bảng Phong Thần Đệ Nhất 28 Hướng Tu & 5 Quốc Gia: 1 cao thủ mạnh nhất nhiều lĩnh vực có thể đồng thời giữ 2+ danh hiệu Đệ Nhất!'));
      var fRow = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;');
      new Array(new Array('all', 'Tất Cả (' + winners.length + ')'), new Array('huong', '28 Hướng Tu'), new Array('quoc', '5 Quốc Gia')).forEach(function (f) {
        var fk = f.shift(), flb = f.shift();
        var fb = btn(flb, function () { ctFilter = fk; redraw(); }, ctFilter === fk); fb.style.padding = '4px 2px'; fb.style.fontSize = '10.5px'; fRow.append(fb);
      });
            var inpCt = el('input', 'width:100%;padding:5px;border:1px solid #0f766e;border-radius:4px;background:#fff;box-sizing:border-box;font-size:11px;');
      var listCtBox = el('div', 'display:grid;gap:6px;');
      var veListCt = function () {
        listCtBox.innerHTML = '';
        var qCt = dhBoDau(ctKw).trim();
        var shown = winners.filter(function (u) {
          var mType = ctFilter === 'all' || u.titles.some(function (t) { return t.loai === ctFilter; });
          var mKw = !qCt || dhBoDau(u.ten).indexOf(qCt) !== -1 || u.titles.some(function (t) { return dhBoDau(t.label).indexOf(qCt) !== -1; });
          return mType && mKw;
        });
        if (!shown.length) { listCtBox.append(el('div', 'text-align:center;color:#64748b;padding:12px;', 'Chưa có cao thủ phù hợp bộ lọc.')); return; }
        shown.slice(0, 35).forEach(function (u) {
          var multi = u.titles.length >= 2;
          var card = el('div', 'padding:7px 8px;background:' + (u.isMe ? '#fefce8' : (multi ? '#faf5ff' : '#fff')) + ';border:1.5px solid ' + (u.isMe ? '#f59e0b' : (multi ? '#a855f7' : '#cbd5e1')) + ';border-left:4px solid ' + (u.isMe ? '#d97706' : (multi ? '#7e22ce' : '#0f766e')) + ';border-radius:6px;display:grid;gap:4px;');
          var topR = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;');
          topR.append(el('span', 'font-weight:700;font-size:12px;color:' + (u.isMe ? '#b45309' : '#0f172a') + ';', (multi ? '👑 ' : '⚔ ') + u.ten),
            el('span', 'font-size:10px;font-weight:700;color:#0f766e;', tenCanhGioiGoc(u.cg) + ' · ' + (TEN_NUOC[u.quoc] || '')));
          var tagWrap = el('div', 'display:flex;flex-wrap:wrap;gap:4px;');
          u.titles.forEach(function (t) {
            var bg = t.loai === 'quoc' ? 'background:#fef3c7;color:#92400e;border:1px solid #f59e0b;' : 'background:#ccfbf1;color:#115e59;border:1px solid #14b8a6;';
            tagWrap.append(el('span', 'padding:2px 6px;border-radius:4px;font-size:10px;font-weight:700;' + bg, '🏅 ' + t.label));
          });
          card.append(topR, tagWrap);
                    if (!u.isMe && run.npc && Reflect.get(run.npc, u.id)) {
            var npcObj = Reflect.get(run.npc, u.id), npMod = TT.core && dhGet(TT.core, 'character/npc_place');
            var slNpc = (npMod && typeof npMod.npcLocation === 'function' ? safe(function () { return npMod.npcLocation(TT.game.readCtx(), npcObj); }, '') : '') || npcObj.oHienTai || npcObj.noiGap || npcObj.que || '';
            var khacCho = Boolean(slNpc && slNpc.indexOf('slot.') === 0 && slNpc !== run.viTri);
            if (slNpc) card.append(el('div', 'font-size:10px;font-weight:600;color:' + (khacCho ? '#0369a1' : '#047857') + ';', '📍 Vị trí: ' + dhTenDiaDanh(run, slNpc) + (khacCho ? '' : ' (Cùng địa danh)')));
                    var laNguoiNha = new Array('dao_lu', 'concubine', 'con', 'con_cai', 'chau', 'do_de', 'de_tu', 'dong_mon').indexOf(npcObj.danhPhan) !== -1;
            var actRow = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:2px;');
            actRow.append(btn('🤝 Luận Đạo (50 LT)', function () { TT.game.modAction(MOD_ID, 'dh_luan_dao', { npcKey: u.id }); redraw(); }, false));
            if (laNguoiNha) {
              actRow.append(btn('💞 Chỉ Điểm Song Tu', function () {
                var tvAdd = ((Number(npcObj.canhGioi) || 0) + 1) * 55;
                nv.tuVi = (Number(nv.tuVi) || 0) + tvAdd; npcObj.tuVi = (Number(npcObj.tuVi) || 0) + tvAdd;
                npcObj.haoCam = Math.min(100, (Number(npcObj.haoCam) || 0) + 6);
                toast('💞 Song tu chỉ điểm cùng người nhà [' + u.ten + ']: Cả hai +' + num(tvAdd) + ' Tu vi & +6♥!'); redraw();
              }, true));
            } else if (khacCho) {
              actRow.append(btn('📍 Chỉ Đường Tới Đấu', function () {
                if (npcObj.chuaGap) npcObj.chuaGap = false;
                if (WIN) { WIN.remove(); WIN = null; }
                safe(function () { TT.hud.setState(function (s) { return { focusNpc: u.id, bayToi: { slot: slNpc, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: slNpc, label: u.ten } }; }); });
                toast('📍 Đã ghim chỉ đường tới [' + u.ten + '] tại ' + dhTenDiaDanh(run, slNpc) + '!');
              }, false));
            } else {
              actRow.append(btn('⚔ Thách Đấu Đoạt Vị', function () { if (WIN) { WIN.remove(); WIN = null; } TT.game.modAction(MOD_ID, 'dh_thach_dau', { npcKey: u.id }); }, true));
            }
            card.append(actRow);
          }
          listCtBox.append(card);
        });
      };
      inpCt.placeholder = '🔍 Tìm tên cao thủ hoặc danh hiệu đệ nhất...'; inpCt.value = ctKw; inpCt.oninput = function () { ctKw = inpCt.value; veListCt(); };
      body.append(fRow, inpCt, listCtBox); veListCt();
    }
  }
        var bkLoai = 'all', bkTag = 'all', bkKw = '';
    function nguonChiTietVatPham(it) {
      if (!it) return 'Phường thị · Kỳ ngộ du phương';
      var base = giaiMaNguonGoc(it), pm = Number(it.pham_cap) || 1, gia = Number(it.gia) || 0;
      var kenh = pm >= 5 ? 'Đấu giá hội · Bí cảnh cao giai · Tông môn bảo khố' : (pm >= 3 ? 'Phường thị lớn · Đấu giá · Tông môn' : 'Phường thị mua trực tiếp · Luyện chế · Du phương');
      return base + ' | Kênh: ' + kenh + (gia > 0 ? (' (~' + num(gia) + ' LT)') : '');
    }
        function moTaHieuUngDan(it) {
      var dung = Array.isArray(it && it.dung) ? it.dung : new Array(), p = new Array();
      dung.forEach(function (ef) {
        if (!ef || typeof ef !== 'object') return;
        if (ef.pha_binh_canh) p.push('Phá ' + Math.round((Number(ef.pha_binh_canh.phan) || 0) * 100) + '% bình cảnh');
        if (ef.duong_pham) p.push('Ôn dưỡng +1 bậc phẩm chất (' + (ef.duong_pham.nam || 1) + ' năm, 1 lần/cảnh giới)');
        if (ef.heal_breakthrough_scar) p.push('Chữa chấn tổn đạo cơ (tới ' + tenCanhGioiGoc(ef.heal_breakthrough_scar) + ')');
        if (ef.stat) Object.keys(ef.stat).forEach(function (k) { p.push('+' + ef.stat[k] + ' ' + k); });
        if (ef.recolor_cell) { var b = typeof ef.recolor_cell === 'object' ? ef.recolor_cell.bac : 1; p.push('Tẩy tủy đổi hệ ô mạch (Bậc ' + b + ')'); }
        if (ef.unlock_cell) { var b2 = typeof ef.unlock_cell === 'object' ? ef.unlock_cell.bac : 1; p.push('Đả thông 1 ô mạch tắc (' + (b2 === 1 ? '≤Trúc Cơ' : (b2 === 2 ? '≤Nguyên Anh' : 'Tới Hóa Thần')) + ')'); }
        if (ef.heal_cell) { var b3 = typeof ef.heal_cell === 'object' ? ef.heal_cell.bac : 1; p.push('Nối 1 ô mạch tổn (' + (b3 === 1 ? '≤Trúc Cơ' : (b3 === 2 ? '≤Nguyên Anh' : 'Tới Hóa Thần')) + ')'); }
        if (ef.tu_luyen) p.push('Tu luyện ×' + ef.tu_luyen.he_so + ' trong ' + ef.tu_luyen.nam + ' năm');
        if (ef.tu_vi) p.push('+' + ef.tu_vi + ' năm tu vi');
        if (ef.tam_ma) p.push((ef.tam_ma > 0 ? '+' : '') + ef.tam_ma + ' Tâm ma');
      });
      return p.join(' · ');
    }
                function phanTichLoTrinhMain(run, huongId) {
      var nv = run && run.nhanVat, dpM = dhGet(TT.core, 'progress/dot_pha'), ccM = dhGet(TT.core, 'character/character');
      var ctx = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content });
      var prepFn = dpM && (dpM.prepareBreakthrough || dpM.chuanBiDotPha);
      var cb = typeof prepFn === 'function' ? safe(function () { return prepFn(ctx); }, null) : null;
      var cg = Number(nv && nv.canhGioi) || 0, tcg = Number(nv && nv.tieuCanhGioi) || 0, nextCg = cg + 1;
      var tvCur = Math.floor(Number(nv && nv.tuVi) || 0), tvNeed = (ccM && typeof ccM.tuViCan === 'function') ? Math.floor(Number(ccM.tuViCan(cg, tcg)) || 0) : 0;
      var bcLeft = (dpM && typeof dpM.peakBottleneckLeft === 'function') ? Math.round(Number(dpM.peakBottleneckLeft(nv)) * 100) : 0;
      var mp = TT.content && TT.content.items, allIt = mp ? Array.from(mp.values()).filter(Boolean) : new Array(), bag = (nv && nv.tuiDo) || {};
      var maxBac = cg <= 2 ? 1 : (cg === 3 ? 2 : 3);
      var danCanCo = allIt.filter(function (it) {
        if (!it || it.loai !== 'dan_duoc' || !Array.isArray(it.dung) || (Number(it.canh_gioi) || 0) > cg) return false;
        return it.dung.some(function (ef) {
          if (!ef || typeof ef !== 'object') return false;
          if (ef.pha_binh_canh) return Number(ef.pha_binh_canh.canh_gioi) === cg;
          if (ef.duong_pham) return Number(ef.duong_pham.canh_gioi) === cg;
          if (ef.heal_breakthrough_scar) return Number(ef.heal_breakthrough_scar) === cg || Number(ef.heal_breakthrough_scar) === nextCg;
          if (ef.stat || ef.recolor_cell) { var b = typeof ef.recolor_cell === 'object' ? (ef.recolor_cell.bac || 1) : 1; return b === maxBac || it.id === 'item.tay_tuy_dan'; }
          if (ef.unlock_cell || ef.heal_cell) { var obj = ef.unlock_cell || ef.heal_cell, b2 = typeof obj === 'object' ? (obj.bac || 1) : 1; return b2 === maxBac; }
          return Boolean((ef.tu_luyen || ef.tu_vi) && (Number(it.pham_cap) || 1) >= Math.max(2, cg + 1) && (Number(it.pham_cap) || 1) <= cg + 3);
        });
      }).sort(function (a, b) { return (Number(a.pham_cap) || 1) - (Number(b.pham_cap) || 1); });
      var danDp = allIt.filter(function (it) {
        var dp = it && it.dot_pha; if (!dp) return false;
        if (dp.canh_gioi !== undefined && Number(dp.canh_gioi) !== nextCg) return false;
        return !(dp.canh_gioi_toi_da !== undefined && nextCg > Number(dp.canh_gioi_toi_da) + 1);
      }).sort(function (a, b) { return ((Number(b.dot_pha && b.dot_pha.ti_le) || 0) + (Number(b.dot_pha && b.dot_pha.pham) || 0) * 0.1) - ((Number(a.dot_pha && a.dot_pha.ti_le) || 0) + (Number(a.dot_pha && a.dot_pha.pham) || 0) * 0.1); }).slice(0, 4);
      var tranBan = allIt.filter(function (it) { return it && it.loai === 'tran_ban'; }).sort(function (a, b) { return (Number(b.pham_cap) || 1) - (Number(a.pham_cap) || 1); }).slice(0, 2);
      var g = HUONG_TU_27.find(function (x) { return x.id === huongId; }) || HUONG_TU_27.slice().shift();
      var eqSet = new Set(((nv && nv.kinhMach && nv.kinhMach.manh) || new Array()).map(function (m) { return m && m.item; }));
      var goiYGear = allIt.filter(function (it) {
        if (!it || (it.loai !== 'cong_phap' && it.loai !== 'phap_khi') || eqSet.has(it.id)) return false;
        var pm = Number(it.pham_cap) || 1; if (pm < Math.max(1, cg) || pm > Math.min(6, cg + 2)) return false;
        var tgs = Array.isArray(it.tag) ? it.tag : new Array(), hes = Array.isArray(it.he) ? it.he : new Array();
        return g.tags.some(function (t) { return tgs.indexOf(t) !== -1; }) || g.he.some(function (h) { return hes.indexOf(h) !== -1; });
      }).sort(function (a, b) { return (Number(b.pham_cap) || 1) - (Number(a.pham_cap) || 1); }).slice(0, 3);
                  var kvs = getKvList(run), tc = (nv && nv.theChat) || '';
      var modBonus = kvs.reduce(function (a, x) { return a + (x.dp || 0); }, 0) + (tc === TC_VO_CAU ? 0.1 : 0) + (tc === TC_HON_DON ? 0.15 : 0);
      var baseRate = cb ? (Number(cb.tiLe) || 0) : 0, realRate = Math.min(1, Math.max(0, baseRate + modBonus));
      var lcPham = (nv && nv.linhCan && nv.linhCan.pham) || 'song', lcDef = TT.content && TT.content.linhCan && TT.content.linhCan.get('linh_can.' + lcPham);
      var lcBac = Number(lcDef && lcDef.bac_dot_pha) || 0;
      var phatSom = (cb && Number(cb.som) > 0) ? 1 : 0, phatChuaPha = (cb && cb.chuaPhaAi) ? 1 : 0;
      var bagDanPham = danDp.filter(function (it) { return (Number(dhGet(bag, it.id)) || 0) > 0 && it.dot_pha && Number(it.dot_pha.pham) > 0; });
      var maxDanAdd = bagDanPham.reduce(function (m, it) { return Math.max(m, Number(it.dot_pha.pham) || 0); }, 0);
      var bacBase = 1 + lcBac - (phatSom || phatChuaPha ? 1 : 0), bacWithBag = bacBase + maxDanAdd;
      return { cb: cb, cg: cg, tcg: tcg, nextCg: nextCg, tvCur: tvCur, tvNeed: tvNeed, bcLeft: bcLeft, danCanCo: danCanCo, danDp: danDp, tranBan: tranBan, goiYGear: goiYGear, bag: bag, g: g, mp: mp, baseRate: baseRate, modBonus: modBonus, realRate: realRate, lcBac: lcBac, phatSom: phatSom, phatChuaPha: phatChuaPha, maxDanAdd: maxDanAdd, bagDanPham: bagDanPham, bacBase: bacBase, bacWithBag: bacWithBag };
    }
    function tuXepKinhMachTheoHuong(run, huongId) {
    var nv = run && run.nhanVat, km = TT.core && TT.core['character/kinh_mach'], mp = TT.content && TT.content.items;
    if (!nv || !nv.kinhMach || !km || !mp) return 0;
    var g = HUONG_TU_27.find(function (x) { return x.id === huongId; }) || HUONG_TU_27[0];
    var kwDao = g.ten.replace(/^[✦★]\s*/, '').replace(/\s*\(.*\)$/, '').replace(/\s*Tu$/i, '').trim().toLowerCase();
    var bag = nv.tuiDo || {}, cands = new Array();
    Object.keys(bag).forEach(function (id) {
      var qty = Math.floor(Number(bag[id]) || 0); if (qty <= 0) return;
      var it = mp.get(id); if (!it || (it.loai !== 'cong_phap' && it.loai !== 'phap_khi')) return;
      var tgs = Array.isArray(it.tag) ? it.tag : new Array(), hes = Array.isArray(it.he) ? it.he : new Array();
      var tagHits = g.tags.filter(function (t) { return tgs.indexOf(t) !== -1; }).length;
      var heHits = g.he.filter(function (h) { return hes.indexOf(h) !== -1; }).length;
      var txt = (String(it.ten || '') + ' ' + String(it.mo_ta || '')).toLowerCase();
      var kwHit = kwDao.length >= 2 && txt.indexOf(kwDao) !== -1 ? 1 : 0;
      var power = (Number(it.pham_cap) || 1) * 80 + Math.round((Number(it.linh_luc) || 0) * 100) + (it.chieu ? 35 : 0) + (it.bi_dong ? 25 : 0);
      var score = tagHits * 1200 + heHits * 450 + kwHit * 300 + power;
      cands.push({ id: id, qty: qty, score: score });
    });
        cands.sort(function (a, b) { return b.score - a.score; });
    nv.kinhMach.manh = new Array();
    var placed = 0, ctxKm = safe(function () { return TT.game.readCtx(); }, { run: run, content: TT.content });
    cands.forEach(function (c) {
      for (var i = 0; i < c.qty; i++) { if (!dhPlacePiece(ctxKm, c.id)) placed++; else break; }
    });
    return placed;
  }
    function moChonHeTuSang(opts, onDone) {
    if (!document.body || document.getElementById('td-dh-he-pick')) return;
        var pm = opts.pmMoi, reqO = new Array(0, 2, 3, 4, 5, 6, 7, 8, 8)[pm] || 2, cho2He = pm >= 3 && reqO >= 2, SIZE = 4;
    var selHes = opts.defHe.slice(0, cho2He ? 2 : 1), grid = new Array(SIZE).fill(0).map(function () { return new Array(SIZE).fill('.'); });
    var coords = new Array(new Array(1, 1), new Array(1, 2), new Array(2, 1), new Array(2, 2), new Array(1, 0), new Array(1, 3), new Array(2, 0), new Array(2, 3));
    for (var i = 0; i < reqO; i++) { var pt = coords[i]; grid[pt[0]][pt[1]] = (selHes.length >= 2 && i >= Math.ceil(reqO / 2)) ? 'B' : 'A'; }
    var cntAct = function () { var c = 0; grid.forEach(function (r) { r.forEach(function (v) { if (v !== '.') c++; }); }); return c; };
    var isConn = function () {
      var pts = new Array(); grid.forEach(function (r, ri) { r.forEach(function (v, ci) { if (v !== '.') pts.push(new Array(ri, ci)); }); });
      if (pts.length <= 1) return pts.length === 1;
      var vis = new Set(['0']), q = [0];
      while (q.length) { var cur = q.shift(), p1 = pts[cur]; pts.forEach(function (p2, ix) { if (!vis.has(String(ix)) && Math.abs(p1[0] - p2[0]) + Math.abs(p1[1] - p2[1]) === 1) { vis.add(String(ix)); q.push(ix); } }); }
      return vis.size === pts.length;
    };
    var trimHinh = function (la2) {
      var r0 = SIZE, r1 = -1, c0 = SIZE, c1 = -1;
      grid.forEach(function (r, ri) { r.forEach(function (v, ci) { if (v !== '.') { if (ri < r0) r0 = ri; if (ri > r1) r1 = ri; if (ci < c0) c0 = ci; if (ci > c1) c1 = ci; } }); });
      var res = new Array(); for (var r = r0; r <= r1; r++) { var s = ''; for (var c = c0; c <= c1; c++) s += (grid[r][c] === '.' ? '.' : (la2 ? grid[r][c] : 'X')); res.push(s); }
      return res;
    };
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(6,18,22,.86);display:flex;align-items:center;justify-content:center;padding:12px;'); ov.id = 'td-dh-he-pick';
    var box = el('div', 'width:min(94vw,400px);background:linear-gradient(180deg,#f0fdfa,#ccfbf1);border:2px solid #0f766e;border-radius:12px;padding:12px;box-shadow:0 12px 34px rgba(0,0,0,.75);color:#134e4a;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;');
    var heGrid = el('div', 'display:grid;grid-template-columns:repeat(5,1fr);gap:4px;'), cellWrap = el('div', 'display:grid;gap:5px;justify-items:center;padding:8px;background:#0f363c;border:1.5px solid #d4af37;border-radius:8px;'), foot = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px;');
    var allHe = new Array(new Array('kim', 'Kim'), new Array('moc', 'Mộc'), new Array('thuy', 'Thủy'), new Array('hoa', 'Hỏa'), new Array('tho', 'Thổ'), new Array('bang', 'Băng'), new Array('loi', 'Lôi'), new Array('phong', 'Phong'), new Array('am', 'Ám'), new Array('vo_sac', 'Vô sắc'));
    var mauO = { '.': { bg: 'rgba(255,255,255,.07)', bd: '#334155', txt: '#64748b' }, A: { bg: '#0f766e', bd: '#2dd4bf', txt: '#fef08a' }, B: { bg: '#991b1b', bd: '#f87171', txt: '#fde047' } };
    function veLai() {
      heGrid.innerHTML = ''; cellWrap.innerHTML = '';
      var la2 = cho2He && selHes.length >= 2 && selHes.indexOf('vo_sac') === -1, cntNow = cntAct(), duO = cntNow === reqO;
      allHe.forEach(function (h) {
        var ix = selHes.indexOf(h[0]), on = ix !== -1, b = btn((on ? ((la2 ? (ix === 0 ? '① ' : '② ') : '✓ ')) : '') + h[1], function () {
          var pos = selHes.indexOf(h[0]); if (pos !== -1) { if (selHes.length > 1) selHes.splice(pos, 1); } else if (!cho2He || h[0] === 'vo_sac') selHes = new Array(h[0]); else { selHes = selHes.filter(function (x) { return x !== 'vo_sac'; }); if (selHes.length >= 2) selHes.shift(); selHes.push(h[0]); }
          if (selHes.length < 2) grid.forEach(function (r, ri) { r.forEach(function (c, ci) { if (c === 'B') grid[ri][ci] = 'A'; }); }); veLai();
        }, on); b.style.padding = '5px 2px'; b.style.fontSize = '10.5px'; heGrid.append(b);
      });
      var t1 = (allHe.find(function (x) { return x[0] === selHes[0]; }) || new Array('', 'Kim'))[1], t2 = la2 ? (allHe.find(function (x) { return x[0] === selHes[1]; }) || new Array('', 'Mộc'))[1] : '';
      cellWrap.append(el('div', 'font-size:10.5px;font-weight:700;color:' + (duO ? '#6ee7b7' : '#fef08a') + ';', (la2 ? ('① ' + t1 + ' · ② ' + t2) : ('Đơn Hệ: ' + t1)) + ' — Số ô: ' + cntNow + '/' + reqO + (duO ? ' ✔' : ' (Chưa đủ)')));
      var bd = el('div', 'display:grid;gap:4px;');
      grid.forEach(function (row, ri) {
        var rEl = el('div', 'display:flex;gap:4px;justify-content:center;');
        row.forEach(function (ch, ci) {
          var tg = ch === '.' ? '.' : (la2 ? ch : 'A'), st = mauO[tg], cb = el('button', 'width:36px;height:36px;border-radius:6px;border:1.5px solid ' + st.bd + ';background:' + st.bg + ';color:' + st.txt + ';font-weight:700;font-size:13px;cursor:pointer;', tg === '.' ? '+' : (la2 ? (tg === 'A' ? '①' : '②') : '✦'));
          cb.type = 'button'; cb.onclick = function () { if (ch === '.') { if (cntAct() >= reqO) return toast('⚠ Phẩm ' + pm + ' cố định tối đa ' + reqO + ' ô!'); grid[ri][ci] = 'A'; } else if (la2 && ch === 'A') grid[ri][ci] = 'B'; else grid[ri][ci] = '.'; veLai(); }; rEl.append(cb);
        }); bd.append(rEl);
      }); cellWrap.append(bd);
    }
    foot.append(btn('✕ Hủy Bỏ', function () { ov.remove(); }, false), btn('✨ Hoàn Tất Khai Sáng', function () {
      if (cntAct() !== reqO) return toast('⚠ Phẩm ' + pm + ' bắt buộc vẽ đúng ' + reqO + ' ô!');
      if (!isConn()) return toast('⚠ Các ô phải nằm liền cạnh nhau!');
      var la2 = cho2He && selHes.length >= 2 && selHes.indexOf('vo_sac') === -1, hinhGui = trimHinh(la2);
      if (la2 && (hinhGui.join('').indexOf('A') === -1 || hinhGui.join('').indexOf('B') === -1)) return toast('⚠ Song hệ cần có ít nhất 1 ô Hệ ① và 1 ô Hệ ②!');
      ov.remove(); onDone(selHes.slice(0, la2 ? 2 : 1), hinhGui);
    }, true));
    veLai(); box.append(el('div', 'text-align:center;font-weight:700;font-size:13px;color:#0f766e;border-bottom:1px solid #5eead4;padding-bottom:5px;', '✨ TỰ TẠO HÌNH & ĐỊNH HỆ · ' + PHAM_NAMES[pm].toUpperCase() + ' (' + reqO + ' Ô)'), el('div', 'font-size:10.5px;color:#115e59;text-align:center;', 'Chạm ô trống để vẽ ' + reqO + ' ô liền mạch; chạm ô đã bật để đổi hệ ① / ② hoặc xóa:'), heGrid, cellWrap, foot); ov.append(box); document.body.appendChild(ov);
  }
    function dhBoDau(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function renderCamNangTab(body, run, redraw) {
    var nv = run && run.nhanVat, g = HUONG_TU_27.find(function (x) { return x.id === htDao; }) || HUONG_TU_27[0];
    var sub = el('div', 'display:flex;gap:4px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:2px;');
    new Array(
      new Array('dao_lo', '🧭 Đạo Lộ'),
      new Array('lo_trinh', '📈 Lộ Trình'),
      new Array('cong_thuc', '⚗️ Công Thức'),
      new Array('bo_trang_bi', '🛡️ Bộ Trang Bị'),
      new Array('tu_sang', '📜 Tự Sáng'),
      new Array('bach_khoa', '📚 Bách Khoa')
    ).forEach(function (s) {
      var k = s.shift(), lb = s.shift(), b = btn(lb, function () { CFG.cnSub = k; saveCfg(); redraw(); }, CFG.cnSub === k);
      b.style.cssText += 'flex:0 0 auto;padding:5px 8px;font-size:10.5px;'; sub.append(b);
    });
        var hRow = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
    var selH = el('select', 'width:100%;padding:6px;border:1px solid #0f766e;border-radius:5px;background:#fff;font-weight:700;font-size:11.5px;');
    HUONG_TU_27.forEach(function (h) { var o = el('option', '', '🧭 Đạo lộ (28 Đạo): ' + h.ten); o.value = h.id; selH.append(o); });
    selH.value = htDao; selH.onchange = function () { htDao = selH.value; redraw(); };
    hRow.append(selH, btn('🎯 Hướng Của Ta', function () { htDao = xacDinhHuongTuSi(nv); redraw(); }, false));
    body.append(sub, hRow);
    var LC_PHAM_TEN = { doc_hanh_hon_don: 'Hỗn Độn Linh Căn', hon_don: 'Hỗn Độn Linh Căn', thien: 'Thiên Linh Căn', bien_di: 'Biến Dị Linh Căn', song: 'Song Linh Căn', tap: 'Tạp Linh Căn', ngu_hanh: 'Ngũ Hành Linh Căn', vo: 'Vô Linh Căn' };
    var HE_TEN = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', bang: 'Băng', loi: 'Lôi', phong: 'Phong', am: 'Ám', vo_sac: 'Vô sắc' };
    var fmtHe = function (arr) { return (Array.isArray(arr) && arr.length) ? arr.map(function (h) { return HE_TEN[h] || h; }).join(', ') : 'Không hệ'; };
    if (CFG.cnSub === 'dao_lo') {
      var ownedKvSet = new Set(getKvList(run).map(function (x) { return x.id; }));
      var tenTcGoiY = safe(function () { var def = TT.content && TT.content.theChat && TT.content.theChat.get(g.tc); return (def && def.ten) || g.tc; }, g.tc);
      var kvIds = g.kvGoiY || KV_BY_GROUP[g.id] || new Array('hon_nguyen', 'van_phap_quy_nguyen', 'dao_tam_ban_thach');
      var kvTen = kvIds.map(function (id) { var k = KHI_VAN.find(function (x) { return x.id === id; }); return (ownedKvSet.has(id) ? '✔ ' : '') + (k ? k.ten : id); }).join(' · ');
      var cG = el('div', 'padding:8px;background:#f0fdfa;border:1.5px solid #0f766e;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      cG.append(el('div', 'font-weight:700;color:#0f766e;', '📜 ' + g.ten + ' · Nơi tu hành: ' + (g.tong || 'Tự do')),
        el('div', 'color:#0f766e;font-weight:600;', '🧬 Chuẩn đề xuất: ' + (LC_PHAM_TEN[g.pham] || g.pham) + ' (' + (g.pham === 'hon_don' ? 'Roll 5–9 hệ' : fmtHe(g.he)) + ') + ' + tenTcGoiY),
        el('div', '', '• Lối đánh: ' + g.loi), el('div', 'color:#b45309;font-weight:600;', '⚔ ' + (KHAC_CHE_28[g.id] || 'Cân bằng đa hệ')),
        el('div', 'color:#7e22ce;font-weight:600;', '✦ Combo Khí Vận: ' + kvTen),
                btn('⚡ Áp Dụng Combo Căn Thể (' + g.ten.replace(/^[✦★]\s*/, '') + ')', function () { TT.game.modAction(MOD_ID, 'dh_combo_huong', { pham: g.pham, he: g.he, tc: g.tc }); redraw(); }, true),
        btn('🧩 Tự Xếp Đồ Kinh Mạch Theo ' + g.ten.replace(/^[✦★]\s*/, ''), function () { var n = tuXepKinhMachTheoHuong(run, htDao); toast('⚡ Đã tự động xếp ' + n + ' công pháp/pháp khí ưu tiên [' + g.ten.replace(/^[✦★]\s*/, '') + '] vào kinh mạch!'); redraw(); }, false));
      body.append(cG);
    } else if (CFG.cnSub === 'cong_thuc') {
      var ct = TT.content || {}, mp = ct.items, bag = (nv && nv.tuiDo) || {}, fCt = window.__TD_CT_TYPE || 'all', kwCt = window.__TD_CT_KW || '';
      var fRow = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:3px;');
      new Array(new Array('all', 'Tất cả'), new Array('luyen_dan', 'Luyện Đan'), new Array('khi_phu', 'Khí & Phù'), new Array('tuu', 'Nấu Rượu')).forEach(function (x) {
        var b = btn(x[1], function () { window.__TD_CT_TYPE = x[0]; redraw(); }, fCt === x[0]); b.style.cssText += 'padding:4px 2px;font-size:10px;'; fRow.append(b);
      });
            var inpCt = el('input', 'width:100%;padding:5px 7px;border:1px solid #0f766e;border-radius:4px;background:#fff;box-sizing:border-box;font-size:11px;');
      var listRecipeBox = el('div', 'display:grid;gap:6px;');
      var dpArr = ct.donPhuong ? Array.from(ct.donPhuong.values()) : [], brArr = ct.brewRecipes ? Array.from(ct.brewRecipes.values()) : [];
      var tenIt = function (id) { var it = mp && mp.get(id); return (it && it.ten) || id; };
      var veListRecipe = function () {
        listRecipeBox.innerHTML = '';
        var q = dhBoDau(window.__TD_CT_KW || '').trim(), cards = [];
        dpArr.forEach(function (dp) {
          if (!dp) return;
          var grp = dp.nghe === 'luyen_dan' ? 'luyen_dan' : 'khi_phu';
          if (fCt !== 'all' && fCt !== grp) return;
          var outTen = tenIt(dp.ra), duAll = (nv.linhThach || 0) >= (dp.linh_thach || 0);
          var reqTxt = (dp.chu || []).map(function (c) { var co = Number(bag[c.id]) || 0; if (co < c.so) duAll = false; return tenIt(c.id) + ' (' + co + '/' + c.so + ')'; }).join(' + ');
          if (q && dhBoDau(dp.ten + ' ' + outTen + ' ' + reqTxt).indexOf(q) === -1) return;
          cards.push({ ok: duAll, title: (dp.nghe === 'luyen_dan' ? '💊 ' : '⚒ ') + (dp.ten || outTen), sub: '• Nguyên liệu: ' + (reqTxt || 'Cơ bản') + ' · Phí: ' + num(dp.linh_thach || 0) + ' LT', desc: dp.mo_ta || '' });
        });
        brArr.forEach(function (br) {
          if (!br || (fCt !== 'all' && fCt !== 'tuu')) return;
                    var outTen = tenIt(br.output && br.output.item), inpTxt = (br.inputs || []).map(function (i) {
            var heStr = Array.isArray(i.herb_element) ? i.herb_element.join('/').toUpperCase() : (i.herb_element ? String(i.herb_element).toUpperCase() : '');
            var grStr = Array.isArray(i.herb_grade) ? i.herb_grade.join('-') : (i.herb_grade || '');
            return (i.count || 1) + '× ' + (i.kind || 'Linh dược') + (heStr ? (' hệ ' + heStr) : '') + (grStr ? (' (P' + grStr + ')') : '');
          }).join(' + ');
          if (q && dhBoDau(outTen + ' ' + inpTxt).indexOf(q) === -1) return;
          cards.push({ ok: false, title: '🍶 Tửu Phương: ' + outTen + ' (x' + ((br.output && br.output.count) || 1) + ')', sub: '• Ủ ' + (br.brew_years || 1) + ' năm · Cần: ' + inpTxt, desc: '' });
        });
        cards.sort(function (a, b) { return (b.ok ? 1 : 0) - (a.ok ? 1 : 0); });
        listRecipeBox.append(el('div', 'font-size:10.5px;font-weight:700;color:#0f766e;', '📋 Tìm thấy ' + cards.length + ' công thức (hiển thị tối đa 30):'));
        cards.slice(0, 30).forEach(function (c) {
          var box = el('div', 'padding:6px 8px;background:' + (c.ok ? '#ecfdf5' : '#fff') + ';border-left:3.5px solid ' + (c.ok ? '#10b981' : '#0f766e') + ';border-radius:4px;font-size:11px;display:grid;gap:2px;');
          box.append(el('div', 'font-weight:700;color:' + (c.ok ? '#047857' : '#0f766e') + ';', c.title + (c.ok ? ' [✅ ĐỦ ĐỒ]' : '')), el('div', 'color:#134e4a;', c.sub));
          if (c.desc) box.append(el('div', 'color:#475569;font-size:10px;', c.desc));
          listRecipeBox.append(box);
        });
      };
      inpCt.placeholder = '🔍 Tìm công thức, nguyên liệu (không dấu)...'; inpCt.value = kwCt; inpCt.oninput = function () { window.__TD_CT_KW = inpCt.value; veListRecipe(); };
      body.append(fRow, inpCt, listRecipeBox); veListRecipe();
                                } else if (CFG.cnSub === 'tu_sang') {
      var mp = TT.content && TT.content.items, bag = getTongBag(run, nv), bkTs = getBaoKhoTt(run), lsTs = getData(run).tuSangList || new Array();
      var daoLbl = { chinh: 'Chính Đạo', ta: 'Tà Đạo', trung: 'Trung Lập' };
      var cpTag = function (it, id) { return (it.chieu ? 'Chiêu' : 'Tâm Pháp') + ' · ' + daoLbl[getCpDaoType(it)] + (bkTs && (bkTs.items[id] || 0) > 0 ? ' · 🏛Kho' : ''); };
      var cpList = Object.keys(bag).filter(function (id) { var it = bag[id] > 0 && mp && mp.get(id); return it && it.loai === 'cong_phap' && !it.ngu_linh && !TB_SET.has(id); }).map(function (id) { return { id: id, qty: bag[id], it: mp.get(id), pm: Number(mp.get(id).pham_cap) || 1 }; });
      body.append(tipBox('Tự Sáng (' + lsTs.length + '/15): Ghép 2 cuốn CÙNG PHẨM, CÙNG NHÓM (Tâm Pháp/Chiêu) và không xung khắc Chính–Tà (Trung Lập ghép được cả hai).'));
      if (!cpList.length) { body.append(el('div', 'text-align:center;color:#64748b;padding:12px;border:1px dashed #cbd5e1;border-radius:6px;', 'Trong túi chưa có Công pháp thông thường nào.')); }
      else {
        if (!window.__TD_DH_CP1 || !bag[window.__TD_DH_CP1]) window.__TD_DH_CP1 = cpList[0].id;
        var itA = mp.get(window.__TD_DH_CP1), pmChon = Number(itA && itA.pham_cap) || 1, isChieu = Boolean(itA && itA.chieu);
        var subList = cpList.filter(function (c) { return isCpCompatible(itA, c.it) && (c.id !== window.__TD_DH_CP1 || c.qty >= 2); });
        if (!subList.some(function (c) { return c.id === window.__TD_DH_CP2; })) window.__TD_DH_CP2 = (subList[0] && subList[0].id) || '';
        var boxDh = el('div', 'padding:8px;background:#f0fdfa;border:1.5px solid #0f766e;border-radius:6px;display:grid;gap:6px;font-size:11px;');
        var sel1 = el('select', 'width:100%;padding:6px;border:1px solid #0f766e;border-radius:4px;background:#fff;font-weight:700;font-size:11px;');
                cpList.forEach(function (c) { var o = el('option', '', 'Chính: [P' + c.pm + ' · ' + cpTag(c.it, c.id) + '] ' + c.it.ten + ' (x' + c.qty + ')'); o.value = c.id; sel1.append(o); });
        sel1.value = window.__TD_DH_CP1; sel1.onchange = function () { window.__TD_DH_CP1 = sel1.value; window.__TD_DH_CP2 = ''; redraw(); };
        var sel2 = el('select', 'width:100%;padding:6px;border:1px solid #0f766e;border-radius:4px;background:#fff;font-weight:700;font-size:11px;');
        if (!subList.length) sel2.append(el('option', '', '⚠ Cần 1 cuốn P' + pmChon + ' [' + cpTag(itA, window.__TD_DH_CP1) + '] tương thích'));
        else subList.forEach(function (c) { var o = el('option', '', 'Phụ: [P' + c.pm + ' · ' + cpTag(c.it, c.id) + '] ' + c.it.ten + ' (x' + c.qty + ')'); o.value = c.id; sel2.append(o); });
        sel2.value = window.__TD_DH_CP2; sel2.onchange = function () { window.__TD_DH_CP2 = sel2.value; redraw(); };
                var selLock = el('select', 'width:100%;padding:6px;border:1px solid #d97706;border-radius:4px;background:#fffbeb;font-weight:700;font-size:11px;color:#92400e;');
        var lockOpts = getCpLockOptions(itA, mp.get(sel2.value));
        lockOpts.forEach(function (x) { var o = el('option', '', x[1]); o.value = x[0]; selLock.append(o); });
        if (!lockOpts.some(function (x) { return x[0] === window.__TD_DH_LOCK; })) window.__TD_DH_LOCK = lockOpts[0][0];
        selLock.value = window.__TD_DH_LOCK; selLock.onchange = function () { window.__TD_DH_LOCK = selLock.value; };
        var nameRow = el('div', 'display:grid;grid-template-columns:1fr auto;gap:4px;');
        var inpName = el('input', 'width:100%;padding:6px;border:1px solid #0f766e;border-radius:4px;background:#fff;font-weight:700;font-size:11.5px;box-sizing:border-box;');
        inpName.placeholder = 'Nhập tên công pháp tự sáng...'; inpName.value = window.__TD_DH_CP_NAME || ''; inpName.oninput = function () { window.__TD_DH_CP_NAME = inpName.value; };
        var bGoiY = btn('🎲 Gợi Ý', function () { var t1 = (itA && itA.ten) || 'Thái Cổ', t2 = (mp.get(sel2.value) && mp.get(sel2.value).ten) || 'Vô Cực'; window.__TD_DH_CP_NAME = t1.split(/\s+/).slice(0, 2).join(' ') + ' ' + t2.split(/\s+/).slice(0, 2).join(' ') + ' ' + (new Array('Chân Kinh', 'Đạo Điển', 'Tâm Quyết', 'Thần Công'))[Math.floor(Math.random() * 4)]; redraw(); }, false);
        nameRow.append(inpName, bGoiY);
        var phiDh = (new Array(0, 300, 600, 1200, 2500, 5000, 9000, 14000, 20000))[pmChon] || 500, namTon = (new Array(0, 1, 2, 4, 7, 11, 16, 22, 30))[pmChon] || 1;
        var upRates = new Array(0, 50, 40, 32, 24, 18, 12, 8, 0), ntCur = Number(nv.chiSo && nv.chiSo.ngo_tinh) || 0, dtCur = Number(nv.chiSo && nv.chiSo.dao_tam) || 0;
        var upPct = pmChon < 8 ? Math.min(75, (upRates[pmChon] || 0) + Math.min(10, Math.round(ntCur * 0.4))) : 0, dnPct = pmChon > 1 ? Math.max(5, 22 - Math.min(12, Math.round(dtCur * 0.5))) : 0;
        var rateBox = el('div', 'padding:5px 7px;background:#fff;border:1px dashed #0d9488;border-radius:4px;font-size:10.5px;display:flex;justify-content:space-between;font-weight:700;', '');
        rateBox.append(el('span', 'color:#047857;', '⬆ Tăng: ' + upPct + '%'), el('span', 'color:#0369a1;', '➡ Giữ: ' + Math.max(0, 100 - upPct - dnPct) + '%'), el('span', 'color:#b91c1c;', '⬇ Giảm: ' + dnPct + '% · ⏳ ' + namTon + 'n'));
        var canFuse = subList.length > 0 && lsTs.length < 15;
        boxDh.append(el('div', 'font-weight:700;color:#0f766e;', '⚗️ KHAI LÒ [' + cpTag(itA).toUpperCase() + ' · ' + PHAM_NAMES[pmChon] + ']'), sel1, sel2, selLock, nameRow, rateBox,
          btn('✨ Khai Sáng (' + num(phiDh) + ' LT · ' + namTon + ' Năm)', function () {
            var tenNhap = String(inpName.value || '').trim().slice(0, 32), itB = mp.get(sel2.value);
            if (!tenNhap) { toast('⚠ Hãy nhập tên bí tịch trước!'); return; }
            if ((nv.linhThach || 0) < phiDh) { toast('⚠ Cần ' + num(phiDh) + ' LT!'); return; }
            var rl = Math.random() * 100, pmRes = rl < upPct ? (pmChon + 1) : (rl < upPct + dnPct ? (pmChon - 1) : pmChon);
            toast(pmRes > pmChon ? ('🌟 ĐẠI NGỘ THĂNG PHẨM LÊN P' + pmRes + '! Hãy vẽ ' + ((new Array(0, 2, 3, 4, 5, 6, 7, 8, 8))[pmRes]) + ' ô mạch:') : (pmRes < pmChon ? ('💥 XUNG ĐỘT TỤT VỀ P' + pmRes + '! Hãy vẽ ' + ((new Array(0, 2, 3, 4, 5, 6, 7, 8, 8))[pmRes]) + ' ô mạch:') : ('📜 Giữ nguyên P' + pmRes + '! Hãy vẽ ô mạch:')));
            var heMacDinh = Array.from(new Set(new Array().concat((itA && itA.he) || new Array(), (itB && itB.he) || new Array()).filter(function (x) { return x && x !== 'vo_sac'; })));
            moChonHeTuSang({ pmMoi: pmRes, defHe: heMacDinh.length ? heMacDinh : new Array('kim') }, function (heChon, hinhChon) { TT.game.modAction(MOD_ID, 'dh_dung_hop_cp', { id1: sel1.value, id2: sel2.value, ten: tenNhap, pmMoi: pmRes, lockStat: selLock.value, he: heChon, hinh: hinhChon }); window.__TD_DH_CP_NAME = ''; redraw(); });
          }, canFuse, !canFuse));
        body.append(boxDh);
      }
      var lsTs = (getData(run).tuSangList) || [];
      if (lsTs.length) {
        var boxLs = el('div', 'padding:7px 8px;background:#fff;border:1px solid #99f6e4;border-radius:6px;display:grid;gap:4px;font-size:11px;');
        boxLs.append(el('div', 'font-weight:700;color:#0f766e;', '📚 Tàng Kinh Tự Sáng Kiếp Này (' + lsTs.length + ')'));
        lsTs.forEach(function (x) {
          boxLs.append(el('div', 'padding:4px 6px;background:#f0fdfa;border-left:3px solid #d97706;border-radius:4px;', '★ [P' + x.pham + '] ' + x.ten + ' (Dung hợp: ' + x.goc1 + ' + ' + x.goc2 + ')'));
        });
                body.append(boxLs);
      }
    } else if (CFG.cnSub === 'bo_trang_bi') {
      var ct = TT.content || {}, mp = ct.items, bag = (nv && nv.tuiDo) || {}, kwSet = window.__TD_SET_KW || '';
      var eqSet = new Set(((nv && nv.kinhMach && nv.kinhMach.manh) || []).map(function (m) { return m && m.item; }));
            var inpS = el('input', 'width:100%;padding:5px 7px;border:1px solid #0f766e;border-radius:4px;background:#fff;box-sizing:border-box;font-size:11px;');
      var listSetBox = el('div', 'display:grid;gap:6px;'), sets = ct.itemSets ? Array.from(ct.itemSets.values()) : [];
      var veListSet = function () {
        listSetBox.innerHTML = '';
        var qS = dhBoDau(window.__TD_SET_KW || '').trim();
        var shownSets = sets.filter(function (s) {
          if (!s) return false;
          var monNames = (s.mon || []).map(function (id) { return (mp && mp.get(id) && mp.get(id).ten) || id; }).join(' ');
          return !qS || dhBoDau((s.ten || '') + ' ' + (s.mo_ta || '') + ' ' + monNames).indexOf(qS) !== -1;
        });
        listSetBox.append(el('div', 'font-size:10.5px;font-weight:700;color:#0f766e;', '🛡️ Danh sách Bộ Trang Bị / Công Pháp (' + shownSets.length + ' bộ):'));
        shownSets.slice(0, 30).forEach(function (s) {
          var coCnt = 0, monStr = (s.mon || []).map(function (id) {
            var it = mp && mp.get(id), has = eqSet.has(id) || (bag[id] || 0) > 0; if (has) coCnt++;
            return (has ? '✔ ' : '• ') + ((it && it.ten) || id);
          }).join(' · ');
          var bacTxt = Object.keys(s.bac || {}).map(function (b) {
            var v = s.bac[b] || {}, cs = v.bi_dong && v.bi_dong.chi_so ? Object.keys(v.bi_dong.chi_so).map(function (k) { return '+' + v.bi_dong.chi_so[k] + ' ' + k; }).join(', ') : '';
            return '[' + b + ' món]: ' + (cs || (v.chieu_bo ? ('Tăng ' + Math.round((v.chieu_bo.uy || 0) * 100) + '% uy lực chiêu bộ') : 'Kích hoạt hiệu ứng bộ'));
          }).join(' | ');
          var c = el('div', 'padding:7px 8px;background:' + (coCnt >= 2 ? '#ecfdf5' : '#fff') + ';border-left:4px solid ' + (coCnt >= 2 ? '#10b981' : '#7e22ce') + ';border-radius:5px;font-size:11px;display:grid;gap:3px;');
          c.append(el('div', 'font-weight:700;color:#0f766e;', '🛡️ ' + (s.ten || s.id) + ' (' + coCnt + '/' + (s.mon ? s.mon.length : 0) + ' món)'),
            el('div', 'color:#134e4a;font-size:10.5px;', monStr),
            el('div', 'color:#b45309;font-weight:600;font-size:10.5px;', '✨ Kích hoạt: ' + bacTxt));
          if (s.mo_ta) c.append(el('div', 'color:#475569;font-size:10px;', s.mo_ta));
          listSetBox.append(c);
        });
      };
      inpS.placeholder = '🔍 Tìm tên bộ trang bị hoặc tên món đồ (không dấu)...'; inpS.value = kwSet; inpS.oninput = function () { window.__TD_SET_KW = inpS.value; veListSet(); };
      body.append(inpS, listSetBox); veListSet();
        } else if (CFG.cnSub === 'lo_trinh') {
      var pt = phanTichLoTrinhMain(run, htDao), cb = pt.cb, tenCg = tenCanhGioiGoc(pt.cg), tenNext = pt.cg >= 5 ? 'Đỉnh Phong (Hóa Thần)' : tenCanhGioiGoc(pt.nextCg);
      var curPct = Math.round(pt.realRate * 100), missPct = Math.max(0, 100 - curPct);
      var b1 = el('div', 'padding:8px;background:#f0fdfa;border:1.5px solid #0f766e;border-radius:6px;display:grid;gap:5px;font-size:11px;');
      var bar = el('div', 'height:14px;background:#cbd5e1;border-radius:7px;overflow:hidden;position:relative;');
      bar.append(el('div', 'height:100%;width:' + curPct + '%;background:linear-gradient(90deg,#0d9488,#10b981);'), el('div', 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#0f172a;', 'Xác suất thực tế: ' + curPct + '% ' + (missPct > 0 ? ('(Còn thiếu ' + missPct + '%)') : '(✔ ĐẠT 100%)')));
      var ngStr = ((cb && cb.nguon) || new Array()).map(function (x) { return x.ten + ' ' + (x.gt >= 0 ? '+' : '') + Math.round(x.gt * 100) + '%'; }).join(' · ');
      b1.append(el('div', 'font-weight:700;color:#0f766e;', '🔍 QUÉT THIÊN CƠ: ' + tenCg + ' → ' + tenNext), bar,
        el('div', 'font-size:10px;color:#334155;', '• Chi tiết nguồn: ' + (ngStr || 'Gốc') + (pt.modBonus > 0 ? (' · Mod Độc Hành +' + Math.round(pt.modBonus * 100) + '%') : '')),
        el('div', 'font-weight:700;color:' + (cb && cb.chan ? '#b91c1c' : '#047857') + ';', '• Điều kiện xung kích: ' + ((cb && cb.chan) ? ('⛔ ' + cb.chan) : '✅ Đã mở khóa xung kích!')));
      if (cb && cb.cho && cb.cho.quay > 0 && cb.tiLeBiQuay !== undefined) b1.append(el('div', 'color:#b91c1c;font-size:10.5px;', '⚠ Nơi đứng [' + cb.cho.ten + '] dễ bị quấy (' + Math.round(cb.cho.quay * 100) + '%), nếu bị quấy tỷ lệ tụt còn ' + Math.round(cb.tiLeBiQuay * 100) + '%!'));
      var todo100 = new Array();
      if (pt.bcLeft > 0) todo100.push('1. Phá bình cảnh: Còn kẹt ' + pt.bcLeft + '% bình cảnh (bế quan hoặc uống đan phá bình cảnh).');
      if (nv && nv.obstacle && nv.obstacle.id) { var dcD = DAO_CHUONG_INFO['chuong.' + nv.obstacle.id]; todo100.push('2. Phá Đạo Chướng [' + ((dcD && dcD.ten) || nv.obstacle.id) + '] tại tab Bản Nguyên.'); }
      if (nv && (Number(nv.thuongThe) || 0) > 0) todo100.push('3. Trị dứt thương thế (' + nv.thuongThe + '/3) để gỡ phạt trừ tỷ lệ.');
      var bagPills = ((cb && cb.pillOptions) || new Array()).map(function (o) { var it = pt.mp && pt.mp.get(o.id || o); return it ? (it.ten + ' (+' + Math.round(((it.dot_pha && it.dot_pha.ti_le) || 0) * 100) + '%)') : ''; }).filter(Boolean);
      if (bagPills.length) todo100.push('✔ Trong túi đang có sẵn đan đột phá: ' + bagPills.join(', ') + ' — nhớ chọn dùng khi xung kích!');
      else if (missPct > 0 && pt.danDp.length) todo100.push('• Tìm mua/luyện đan đột phá: ' + pt.danDp.slice(0, 2).map(function (x) { return x.ten + ' (+' + Math.round(((x.dot_pha && x.dot_pha.ti_le) || 0) * 100) + '%)'; }).join(' hoặc ') + '.');
            if (missPct > 0) todo100.push('• Lập Động Phủ & đặt Trận Bàn Tụ Linh vào Trận Nhãn để tích tụ linh khí đậm dần theo năm.');
      if (missPct > 0 && nv.theChat !== TC_HON_DON && nv.theChat !== TC_VO_CAU) todo100.push('• Tẩy Tủy thức tỉnh Hỗn Độn Linh Căn + Thần Thể (+30%) hoặc Vô Cấu Linh Thể (+10%).');
      if (missPct > 0 && cb && Array.isArray(cb.thieuDot) && cb.thieuDot.some(function (t) { return t.duoc; })) todo100.push('• Có thể thiêu đốt thọ nguyên khi đột phá để bù thêm +' + Math.round((cb.thieuDot.slice().pop().tiLe || 0) * 100) + '%.');
      if (todo100.length) {
        var boxTodo = el('div', 'padding:6px 8px;background:#fff;border-left:3.5px solid ' + (missPct > 0 ? '#f59e0b' : '#10b981') + ';border-radius:4px;display:grid;gap:2px;font-size:10.5px;');
        boxTodo.append(el('div', 'font-weight:700;color:#b45309;', missPct > 0 ? ('📋 VIỆC CẦN LÀM ĐỂ CHẠM MỐC 100% (BÙ ' + missPct + '%):') : '🎉 ĐÃ ĐẠT NGƯỠNG 100% ĐỘT PHÁ:'));
        todo100.forEach(function (t) { boxTodo.append(el('div', 'color:#1e293b;', t)); });
        b1.append(boxTodo);
      }
                  var ctxW = safe(function () { return TT.game.readCtx().world; }, null), wSlots = (ctxW && Array.isArray(ctxW.slots)) ? ctxW.slots : new Array();
      var havens = TT.content && TT.content.havens ? Array.from(TT.content.havens.values()) : new Array(), hv0 = havens.slice().shift(), hvSlot = '';
      if (hv0) {
        hvSlot = hv0.slot || hv0.vi_tri || '';
        if (!hvSlot && wSlots.length) {
          var slFound = wSlots.find(function (s) { return s && (s.id === hv0.neo || s.dia_danh === hv0.neo || (Array.isArray(hv0.cua) && (hv0.cua.indexOf(s.id) !== -1 || hv0.cua.indexOf(s.dia_danh) !== -1))); });
          if (slFound && slFound.id) hvSlot = slFound.id;
        }
      }
      if (missPct > 0 && hvSlot && hvSlot.indexOf('slot.') === 0) b1.append(btn('📍 Chỉ Đường Tới Phúc Địa [' + (hv0.ten || 'Linh Mạch') + '] (Tăng Linh Khí)', function () { if (WIN) { WIN.remove(); WIN = null; } safe(function () { TT.hud.setState(function (s) { return { bayToi: { slot: hvSlot, n: ((s && s.bayToi && s.bayToi.n) || 0) + 1 }, guide: { slot: hvSlot, label: hv0.ten || 'Phúc Địa' } }; }); }); }, false));
              var tenBac = { ha: 'Hạ phẩm', trung: 'Trung phẩm', thuong: 'Thượng phẩm', hoan_my: 'Hoàn Mỹ' }, idxToBac = new Array('Hạ phẩm', 'Trung phẩm', 'Thượng phẩm', 'Hoàn Mỹ');
      var maxScore = pt.nextCg === 1 ? 1 : (pt.bacWithBag + 1), maxCapTen = pt.nextCg === 1 ? 'Trung phẩm (Lõi game khóa cứng tại Luyện Khí)' : (idxToBac[Math.max(0, Math.min(3, maxScore))] || 'Hoàn Mỹ');
      var bPm = el('div', 'padding:8px;background:#faf5ff;border:1.5px solid #9333ea;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      bPm.append(
        el('div', 'font-weight:700;color:#6b21a8;', '👑 CHẨN ĐOÁN CĂN CƠ & GIỚI HẠN ĐẠO CƠ (' + tenNext + ')'),
        el('div', 'font-size:10.5px;color:#4c1d95;font-weight:600;', '• Ngưỡng chắc chắn thành công: Lõi game roll ngẫu nhiên theo xác suất thực tế — chỉ mốc 100% mới chắc thắng tuyệt đối (hiện tại: ' + curPct + '%).'),
        el('div', 'font-size:10.5px;color:#4c1d95;', '• Điểm bậc đạo cơ: 1 (Nền) ' + (pt.lcBac >= 0 ? '+' : '') + pt.lcBac + ' (Linh căn) + ' + pt.maxDanAdd + ' (Đan trong túi)' + ((pt.phatSom || pt.phatChuaPha) ? ' − 1 (Phạt sớm/bình cảnh)' : '') + ' = ' + pt.bacWithBag + ' điểm (Roll: 20% +1 · 60% giữ · 20% −1).'),
        el('div', 'font-weight:700;color:' + (maxScore >= 3 ? '#047857' : '#b91c1c') + ';', '• Giới hạn tối đa hiện tại: ' + maxCapTen + (maxScore >= 3 ? ' (✔ Đủ điểm chạm Hoàn Mỹ!)' : ' (Chưa thể đạt Hoàn Mỹ)'))
      );
      if (pt.cg >= 3 && (nv.theChat === TC_VO_CAU || nv.theChat === TC_HON_DON)) bPm.append(el('div', 'font-weight:700;color:#b45309;', '✨ Dị tượng Hoàn Mỹ đặc biệt: ' + (nv.theChat === TC_VO_CAU ? 'Vô Cấu Lưu Ly Anh / Vô Cấu Quy Chân' : 'Hỗn Độn Nguyên Anh / Hỗn Độn Khai Thiên')));
      var tipPm = new Array();
      if (pt.nextCg === 1) tipPm.push('🔒 Cảnh giới Luyện Khí (CG 1) bị lõi game cố định ở Trung phẩm; từ Trúc Cơ (CG 2) trở lên mới mở khóa Thượng phẩm & Hoàn Mỹ.');
      else {
        if (pt.phatSom > 0) tipPm.push('⛔ Nguyên nhân tụt phẩm (1): Đang đột phá sớm (mức ' + cb.som + ') bị trừ thẳng −1 bậc! Hãy tu đủ tu vi viên mãn.');
        if (pt.phatChuaPha) tipPm.push('⛔ Nguyên nhân tụt phẩm (2): Chưa phá vách bình cảnh bị trừ −1 bậc! Hãy bế quan phá ải trước.');
        if (pt.lcBac <= 0) tipPm.push('⚠ Hạn chế Linh Căn (bậc ' + pt.lcBac + '): Linh căn hiện tại không cộng bậc nền; cần Tẩy Tủy sang Thiên / Biến Dị / Hỗn Độn Linh Căn (+1 bậc) hoặc dùng đan nâng bậc.');
        var danTangPham = pt.danDp.filter(function (it) { return it.dot_pha && Number(it.dot_pha.pham) > 0; });
        if (maxScore < 3) tipPm.push('💡 Cách chạm Hoàn Mỹ: Đẩy điểm bậc lên ≥ 2 (để có 20% nhảy Hoàn Mỹ) hoặc ≥ 3 (80%–100% Hoàn Mỹ) bằng cách dùng đan nâng bậc' + (danTangPham.length ? (': ' + danTangPham.map(function (it) { return it.ten + ' (+' + it.dot_pha.pham + ' bậc)'; }).join(', ')) : '') + ', không thiêu đốt 2 lần (−1 bậc) và không Ghim Phẩm thấp.');
        else tipPm.push('✅ Lộ trình Hoàn Mỹ tối ưu: Uống ' + (pt.bagDanPham.length ? pt.bagDanPham[0].ten : 'đan nâng bậc') + ' khi xung kích, tuyệt đối KHÔNG thiêu đốt thọ nguyên lần 2 (bị −1 bậc) và KHÔNG bật Ghim Phẩm ở mức Trung/Thượng!');
      }
      tipPm.push('🌿 Cứu vãn sau đột phá: Nếu roll trượt xuống Thượng phẩm, có thể dùng đan [Ôn dưỡng phẩm chất] (1 lần/cảnh giới) để nâng +1 bậc lên Hoàn Mỹ.');
      tipPm.forEach(function (t) { bPm.append(el('div', 'font-size:10.5px;color:#3b0764;', t)); });
          var bCc = el('div', 'padding:8px;background:#fff;border:1.5px solid #0d9488;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      bCc.append(el('div', 'font-weight:700;color:#0f766e;', '🌿 ĐAN DƯỢC CỦNG CỐ CĂN CƠ & TU LUYỆN (' + tenCg + ')'));
      if (!pt.danCanCo.length) bCc.append(el('div', 'color:#475569;', '• Cảnh giới hiện tại chưa có đan dược chuyên biệt, ưu tiên tích lũy linh thạch và tu vi.'));
      pt.danCanCo.forEach(function (it) {
        var co = Number(dhGet(pt.bag, it.id)) || 0, efTxt = moTaHieuUngDan(it);
        bCc.append(el('div', 'padding:4px 6px;background:' + (co > 0 ? '#ecfdf5' : '#f8fafc') + ';border-left:3px solid ' + (co > 0 ? '#10b981' : '#0d9488') + ';border-radius:4px;',
          (co > 0 ? ('✔ [Có ' + co + '] ') : '• ') + '[P' + (it.pham_cap || 1) + '] ' + it.ten + (efTxt ? (' (' + efTxt + ')') : '') + ' → ' + nguonChiTietVatPham(it)));
      });
      var b2 = el('div', 'padding:8px;background:#fff;border:1.5px solid #14b8a6;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      b2.append(el('div', 'font-weight:700;color:#0f766e;', '💊 ĐAN DƯỢC & TRẬN BÀN TĂNG XÁC SUẤT / PHẨM CHẤT (' + tenNext + ')'));
      if (!pt.danDp.length) b2.append(el('div', 'color:#475569;', '• Cửa ải ' + tenNext + ' không bắt buộc đan dược riêng; ưu tiên chọn linh mạch/tông môn linh khí cao để tăng xác suất.'));
      pt.danDp.forEach(function (it) { var co = Number(dhGet(pt.bag, it.id)) || 0, dp = it.dot_pha || {}; b2.append(el('div', 'padding:4px 6px;background:' + (co > 0 ? '#ecfdf5' : '#f8fafc') + ';border-left:3px solid ' + (co > 0 ? '#10b981' : '#f59e0b') + ';border-radius:4px;', (co > 0 ? ('✔ [Có ' + co + '] ') : '❗ [Chưa có] ') + it.ten + ' (+' + Math.round((Number(dp.ti_le) || 0) * 100) + '% TL' + (dp.pham ? (', +' + dp.pham + ' bậc phẩm') : '') + ') → ' + nguonChiTietVatPham(it))); });
      pt.tranBan.forEach(function (it) { var co = Number(dhGet(pt.bag, it.id)) || 0; b2.append(el('div', 'padding:4px 6px;background:' + (co > 0 ? '#ecfdf5' : '#f8fafc') + ';border-left:3px solid ' + (co > 0 ? '#10b981' : '#0284c7') + ';border-radius:4px;', (co > 0 ? ('✔ [Có ' + co + '] ') : '🛡 [Nên có] ') + it.ten + ' (Chống quấy nhiễu khi bế quan) → ' + nguonChiTietVatPham(it))); });
      var b3 = el('div', 'padding:8px;background:#f0fdfa;border:1.5px solid #0f766e;border-radius:6px;display:grid;gap:4px;font-size:11px;');
      b3.append(el('div', 'font-weight:700;color:#0f766e;', '⚔ CÔNG PHÁP & PHÁP KHÍ GỢI Ý CHO [' + g.ten.replace(/^[✦★]\s*/, '') + ']'));
            pt.goiYGear.forEach(function (it) { var co = Number(dhGet(pt.bag, it.id)) || 0; b3.append(el('div', 'padding:4px 6px;background:#fff;border-left:3px solid #7e22ce;border-radius:4px;', (co > 0 ? '✔ [Trong túi] ' : '★ [Cần tìm] ') + '[P' + (it.pham_cap || 1) + '] ' + it.ten + ' (' + (it.loai === 'cong_phap' ? 'Công pháp' : 'Pháp khí') + ') → ' + nguonChiTietVatPham(it))); });
      body.append(b1, bPm, bCc, b2, b3);
    } else {
            var allIt = (TT.content && TT.content.items) ? Array.from(TT.content.items.values()).filter(Boolean) : new Array();
      var tagSet = new Set(); allIt.forEach(function (it) { if (Array.isArray(it.tag)) it.tag.forEach(function (t) { if (t) tagSet.add(String(t)); }); });
      var allTags = Array.from(tagSet).sort();
      var fBar = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:4px;');
      var selL = el('select', 'padding:5px;border:1px solid #0f766e;border-radius:4px;background:#fff;font-size:11px;font-weight:700;');
      new Array(new Array('all', 'Loại: Tất cả (' + allIt.length + ')'), new Array('cong_phap', 'Công Pháp'), new Array('phap_khi', 'Pháp Khí'), new Array('dan_duoc', 'Đan Dược'), new Array('tran_ban', 'Trận Bàn'), new Array('nguyen_lieu', 'Nguyên Liệu')).forEach(function (x) { var k = x.shift(), lb = x.shift(), o = el('option', '', lb); o.value = k; selL.append(o); });
      selL.value = bkLoai; selL.onchange = function () { bkLoai = selL.value; redraw(); };
      var selT = el('select', 'padding:5px;border:1px solid #0f766e;border-radius:4px;background:#fff;font-size:11px;font-weight:700;');
      var oAll = el('option', '', 'Tag: Tất cả (' + allTags.length + ' tag)'); oAll.value = 'all'; selT.append(oAll);
      allTags.forEach(function (tg) { var o = el('option', '', 'Tag: #' + tg); o.value = tg; selT.append(o); });
      selT.value = bkTag; selT.onchange = function () { bkTag = selT.value; redraw(); };
      var selHe = el('select', 'padding:5px;border:1px solid #0f766e;border-radius:4px;background:#fff;font-size:11px;font-weight:700;');
      new Array(new Array('all', 'Hệ: Tất cả'), new Array('kim', 'Kim'), new Array('moc', 'Mộc'), new Array('thuy', 'Thủy'), new Array('hoa', 'Hỏa'), new Array('tho', 'Thổ'), new Array('bang', 'Băng'), new Array('loi', 'Lôi'), new Array('phong', 'Phong'), new Array('am', 'Ám'), new Array('vo_sac', 'Vô sắc')).forEach(function (x) { var k = x.shift(), lb = x.shift(), o = el('option', '', lb); o.value = k; selHe.append(o); });
      selHe.value = window.__TD_BK_HE || 'all'; selHe.onchange = function () { window.__TD_BK_HE = selHe.value; redraw(); };
      var selPm = el('select', 'padding:5px;border:1px solid #0f766e;border-radius:4px;background:#fff;font-size:11px;font-weight:700;');
      new Array(new Array('all', 'Phẩm: Tất cả'), new Array('1', 'Phẩm 1'), new Array('2', 'Phẩm 2'), new Array('3', 'Phẩm 3'), new Array('4', 'Phẩm 4'), new Array('5', 'Phẩm 5'), new Array('6', 'Phẩm 6+')).forEach(function (x) { var k = x.shift(), lb = x.shift(), o = el('option', '', lb); o.value = k; selPm.append(o); });
      selPm.value = window.__TD_BK_PM || 'all'; selPm.onchange = function () { window.__TD_BK_PM = selPm.value; redraw(); };
      fBar.append(selL, selT, selHe, selPm);
            var inpB = el('input', 'width:100%;padding:5px;border:1px solid #0f766e;border-radius:4px;background:#fff;box-sizing:border-box;font-size:11px;');
      var listBkBox = el('div', 'display:grid;gap:6px;');
      var veListBk = function () {
        listBkBox.innerHTML = '';
        var qB = dhBoDau(bkKw).trim(), fHe = window.__TD_BK_HE || 'all', fPm = window.__TD_BK_PM || 'all', bagBk = (nv && nv.tuiDo) || {};
        var resIt = allIt.filter(function (it) {
          var hes = Array.isArray(it.he) ? it.he : (it.he ? new Array(it.he) : new Array('vo_sac')), pm = Number(it.pham_cap) || 1;
          var okL = bkLoai === 'all' || it.loai === bkLoai, okT = bkTag === 'all' || (Array.isArray(it.tag) && it.tag.indexOf(bkTag) !== -1);
          var okH = fHe === 'all' || hes.indexOf(fHe) !== -1, okP = fPm === 'all' || (fPm === '6' ? pm >= 6 : pm === Number(fPm));
          var okK = !qB || dhBoDau(String(it.ten || '') + ' ' + String(it.mo_ta || '')).indexOf(qB) !== -1;
          return okL && okT && okH && okP && okK;
        });
        listBkBox.append(el('div', 'font-size:10.5px;font-weight:700;color:#0f766e;', '📋 Tìm thấy ' + resIt.length + ' vật phẩm (hiển thị tối đa 25):'));
        resIt.slice(0, 25).forEach(function (it) {
          var coN = Number(bagBk[it.id]) || 0, tgs = Array.isArray(it.tag) && it.tag.length ? it.tag.map(function (t) { return '#' + t; }).join(' ') : '#co_ban';
          var b = el('div', 'padding:6px 8px;background:' + (coN > 0 ? '#ecfdf5' : '#fff') + ';border-left:3.5px solid ' + (coN > 0 ? '#10b981' : '#0f766e') + ';border-radius:4px;font-size:11px;display:grid;gap:2px;');
          b.append(el('div', 'font-weight:700;color:#0f766e;', '[P' + (it.pham_cap || 1) + '] ' + (it.ten || it.id) + (coN > 0 ? (' [✔ Có x' + coN + ']') : '')),
            el('div', 'font-size:10px;color:#7e22ce;font-weight:600;', '🏷 Tags: ' + tgs + ' · 📍 ' + giaiMaNguonGoc(it)),
            el('div', 'color:#334155;', it.mo_ta || ''));
          listBkBox.append(b);
        });
      };
      inpB.placeholder = '🔍 Tra cứu tên vật phẩm, mô tả, tag...'; inpB.value = bkKw; inpB.oninput = function () { bkKw = inpB.value; veListBk(); };
      body.append(fBar, inpB, listBkBox); veListBk();
    }
  }
    // --- [KHỐI 11/12] ---
  function caroCheckWin7(bd, p) {
    var dirs = [[1, 0], [0, 1], [1, 1], [1, -1]];
    for (var y = 0; y < 7; y++) for (var x = 0; x < 7; x++) {
      if (bd[y * 7 + x] !== p) continue;
      for (var d = 0; d < 4; d++) {
        var cnt = 1;
        for (var s = 1; s < 4; s++) {
          var nx = x + dirs[d][0] * s, ny = y + dirs[d][1] * s;
          if (nx < 0 || nx > 6 || ny < 0 || ny > 6 || bd[ny * 7 + nx] !== p) break;
          cnt++;
        }
        if (cnt >= 4) return true;
      }
    }
    return false;
  }
    function caroAiMove7(bd, lv) {
    var empty = [], smart = lv === 1 ? 0.35 : (lv === 2 ? 0.65 : 0.95);
    for (var i = 0; i < 49; i++) if (!bd[i]) empty.push(i);
    if (!empty.length) return -1;
    if (Math.random() > smart) return empty[Math.floor(Math.random() * empty.length)];
    var best = -1, bestSc = -1, dirs = [[1, 0], [0, 1], [1, 1], [1, -1]];
    empty.forEach(function (idx) {
      bd[idx] = 2; if (caroCheckWin7(bd, 2)) { best = idx; bestSc = 999999; bd[idx] = 0; return; } bd[idx] = 0;
      bd[idx] = 1; if (caroCheckWin7(bd, 1) && bestSc < 500000) { best = idx; bestSc = 500000; bd[idx] = 0; return; } bd[idx] = 0;
      var x = idx % 7, y = Math.floor(idx / 7), sc = (6 - (Math.abs(x - 3) + Math.abs(y - 3))) * 3;
      dirs.forEach(function (dr) {
        [2, 1].forEach(function (who) {
          var line = 1, open = 0;
          [-1, 1].forEach(function (sg) {
            for (var s = 1; s <= 3; s++) {
              var nx = x + dr[0] * s * sg, ny = y + dr[1] * s * sg;
              if (nx < 0 || nx > 6 || ny < 0 || ny > 6) break;
              if (bd[ny * 7 + nx] === who) line++;
              else { if (bd[ny * 7 + nx] === 0) open++; break; }
            }
          });
          if (line >= 3 && open >= 2) sc += who === 2 ? 40000 : (lv >= 2 ? 35000 : 1200);
          else if (line >= 3 && open === 1) sc += who === 2 ? 2500 : (lv >= 2 ? 1800 : 400);
          else if (line === 2 && open >= 2) sc += who === 2 ? 450 : 320;
          else sc += line * line * (who === 2 ? 25 : 18);
        });
      });
      if (sc > bestSc) { bestSc = sc; best = idx; }
    });
    return best !== -1 ? best : empty[0];
  }
  function moMiniGameCaro(baoKey) {
    if (!document.body || document.getElementById('td-dh-caro')) return;
    var lv = 1, bd = new Array(49).fill(0), over = false, tenBao = TB_TEN[baoKey] || 'Ma Bảo';
    var lvInfo = ['', 'Ải 1/3 · Dễ (AI 35%) — Thưởng: +150 LT, +1 Ngộ tính', 'Ải 2/3 · Vừa (AI 65%) — Thưởng: +350 LT, +1 Thần thức, +20% Tu vi', 'Ải 3/3 · Khó (AI 95%) — Thưởng: Thu phục [' + tenBao + ']'];
    var ov = el('div', 'position:fixed;inset:0;z-index:2147483647;background:rgba(6,18,22,.86);display:flex;align-items:center;justify-content:center;padding:12px;'); ov.id = 'td-dh-caro';
    var box = el('div', 'width:min(94vw,380px);border:2px solid #d4af37;border-radius:12px;padding:12px;box-shadow:0 12px 34px rgba(0,0,0,.75);color:#134e4a;font-family:"Noto Serif",Georgia,serif;display:grid;gap:8px;');
    box.className = 'td-dh-nc-bg';
    var hdr = el('div', 'text-align:center;font-weight:700;font-size:13.5px;color:#0f766e;border-bottom:1px solid #5eead4;padding-bottom:5px;', '♟ CỔ KỲ TRẬN · TRẤN BẢO 7×7 (4 QUÂN THẮNG)');
    var sub = el('div', 'text-align:center;font-size:11px;font-weight:700;color:#b45309;', lvInfo[lv]);
    var grid = el('div', 'display:grid;grid-template-columns:repeat(7,1fr);gap:3px;background:#0f363c;padding:5px;border-radius:8px;border:1.5px solid #d4af37;');
    var foot = el('div', 'display:grid;grid-template-columns:1fr;gap:5px;');
    function veBan() {
      grid.innerHTML = ''; foot.innerHTML = ''; sub.textContent = lvInfo[lv];
      for (var i = 0; i < 49; i++) (function (idx) {
        var v = bd[idx], cell = el('button', 'aspect-ratio:1/1;border-radius:4px;border:1px solid #2dd4bf;background:' + (v === 1 ? '#0f766e' : (v === 2 ? '#991b1b' : '#f0fdfa')) + ';color:' + (v === 1 ? '#fef08a' : '#fecaca') + ';font-weight:700;font-size:15px;display:grid;place-items:center;padding:0;cursor:pointer;', v === 1 ? '✦' : (v === 2 ? '❖' : ''));
        cell.type = 'button'; cell.disabled = over || v !== 0;
        cell.onclick = function () {
          if (over || bd[idx]) return;
          bd[idx] = 1;
          if (caroCheckWin7(bd, 1)) {
            over = true; TT.game.modAction(MOD_ID, 'dh_caro_reward', { stage: lv, key: baoKey });
            veBan(); return;
          }
          var ai = caroAiMove7(bd, lv);
          if (ai === -1) { over = true; sub.textContent = '⚖ Hòa cờ! Trận pháp bất phân thắng bại.'; veBan(); return; }
          bd[ai] = 2;
          if (caroCheckWin7(bd, 2)) { over = true; sub.textContent = '💀 Thất bại tại Ải ' + lv + '! Bạn giữ nguyên phần thưởng các ải đã qua.'; }
          veBan();
        };
        grid.append(cell);
      })(i);
      if (over && caroCheckWin7(bd, 1) && lv < 3) {
        foot.style.gridTemplateColumns = '1fr 1fr';
        foot.append(btn('🎁 Nhận & Dừng', function () { ov.remove(); }, false), btn('⚔ Đánh Tiếp Ải ' + (lv + 1), function () { lv++; bd = new Array(49).fill(0); over = false; veBan(); }, true));
      } else foot.append(btn(over ? '✦ Rời Kỳ Trận' : '🏳 Rút Lui (Giữ Thưởng Đã Đạt)', function () { ov.remove(); }, over));
    }
    veBan(); box.append(hdr, sub, grid, foot); ov.append(box); document.body.appendChild(ov);
  }
 
                    function toggleWindow() {
    if (WIN) {
      if (Date.now() - (WIN._openedAt || 0) < 600) return;
      var daMo = document.body && document.body.contains(WIN); WIN.remove(); WIN = null; if (daMo) return;
    }
    if (!document.body) return;
    ensureKvFxCss();
    var isMob = window.innerWidth <= 768;
    WIN = el('div', isMob ? 'position:fixed;inset:0;width:100vw;height:100dvh;box-sizing:border-box;z-index:2147482310;color:#134e4a;display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;padding-top:env(safe-area-inset-top);'
      : 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(94vw,720px);height:min(86vh,700px);box-sizing:border-box;z-index:2147482310;color:#134e4a;border:2px solid #d4af37;outline:1px solid #0f766e;outline-offset:-4px;border-radius:12px;box-shadow:0 14px 36px rgba(0,0,0,.68),0 0 18px rgba(45,212,191,.28);display:flex;flex-direction:column;font-family:"Noto Serif",Georgia,serif;overflow:hidden;');
    WIN.id = 'td-dh-win'; WIN._openedAt = Date.now(); WIN.className = 'td-dh-nc-bg';
    var head = el('div', 'display:flex;align-items:center;gap:7px;padding:8px 10px;border-bottom:1.5px solid #d4af37;background:linear-gradient(90deg,#06181b 0%,#0f363c 55%,#134e4a 100%);flex-shrink:0;box-shadow:0 2px 8px rgba(0,0,0,.35);');
    var logoBox = el('div', 'display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 0 4px rgba(45,212,191,.65));');
    logoBox.innerHTML = taoLogoNhiCanSvg(22);
                head.append(logoBox, el('span', 'flex:1;font-weight:700;font-size:13.5px;color:#fef08a;text-shadow:0 1px 2px #000;letter-spacing:.3px;', 'Thiên Đạo : Độc Hành Tu Tiên v' + MOD_VER), btn('🔄', function () { checkUpdate(true); }, false), btn('✕', function () { if (WIN) WIN.remove(); WIN = null; if (window.__TD_DH_REFRESH_UI) window.__TD_DH_REFRESH_UI(); }, false));
    var tabBar = el('div', 'display:flex;gap:4px;padding:6px;border-bottom:1px solid #5eead4;background:rgba(204,251,241,.82);backdrop-filter:blur(4px);flex-shrink:0;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;position:relative;z-index:2;');
    var body = el('div', 'flex:1;min-height:0;overflow-y:auto;padding:10px 10px calc(68px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;font-size:12px;-webkit-overflow-scrolling:touch;background:transparent;');
    body.id = 'td-dh-win-body';
    function redraw() {
      tabBar.innerHTML = ''; body.innerHTML = '';
      var st = safe(function () { return TT.state(); }, null), run = st && st.run;
      if (!run || !run.nhanVat || run.ketThuc) { body.append(el('div', 'text-align:center;color:#64748b;padding:14px;', 'Hãy vào kiếp tu luyện rồi mở lại.')); return; }
      if (CFG.mainTab === 'linh_thu_cam_nang') CFG.mainTab = 'linh_thu';
      var tabs = new Array(
        new Array('ban_nguyen', '✦ Bản Nguyên'),
        new Array('bao_vat', '⚔ Bảo Vật'),
        new Array('linh_thu', '🐉 Linh Thú'),
        new Array('thanh_tuu', '🏆 Thành Tựu'),
        new Array('cam_nang', '📖 Cẩm Nang')
      );
      tabs.forEach(function (t) {
        var k = t.shift(), lbl = t.shift();
        var b = btn(lbl, function () { CFG.mainTab = k; saveCfg(); redraw(); }, CFG.mainTab === k);
        b.style.cssText += isMob ? 'flex:0 0 auto;padding:6px 9px;font-size:11px;' : 'flex:1;padding:6px 6px;font-size:11.5px;text-align:center;'; tabBar.append(b);
      });
      if (CFG.mainTab === 'bao_vat') renderBaoVatTab(body, run, redraw);
      else if (CFG.mainTab === 'linh_thu') renderLinhThuTab(body, run, redraw);
      else if (CFG.mainTab === 'thanh_tuu') renderThanhTuuTab(body, run, redraw);
      else if (CFG.mainTab === 'cam_nang') renderCamNangTab(body, run, redraw);
      else renderBanNguyenTab(body, run, redraw);
    }
    WIN.append(head, tabBar, body); document.body.appendChild(WIN); redraw();
  }
  // --- [KHỐI 12/13] ---
    function mountFab() {
    if (!document.body) return;
    if (FAB && document.body.contains(FAB)) return;
    var old = document.getElementById('td-dh-fab'); if (old) old.remove();
    var b = el('button', 'position:fixed;z-index:2147482180;width:50px;height:50px;padding:0;border-radius:14px;border:2px solid #d4af37;background:linear-gradient(145deg,#07191d,#042f2e);display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.68),0 0 10px rgba(45,212,191,.38),inset 0 0 0 1.5px rgba(45,212,191,.55);touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent;cursor:pointer;', '');
    b.id = 'td-dh-fab'; b.type = 'button';
    var seal = el('div', 'width:38px;height:38px;border-radius:10px;border:1px solid rgba(212,175,55,.65);background:radial-gradient(circle at 50% 35%,#134e4a,#031918);display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;line-height:1;', '');
    var icWrap = el('div', 'display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 0 3px rgba(45,212,191,.65));');
    icWrap.innerHTML = taoLogoNhiCanSvg(23);
    seal.append(icWrap, el('span', 'font-size:6.8px;font-weight:700;color:#fef08a;text-shadow:0 1px 2px #000;letter-spacing:.35px;margin-top:1px;', 'ĐỘC HÀNH'));
    b.appendChild(seal);
        var clamp = function (x, y) { return { x: Math.min(Math.max(4, x), window.innerWidth - 52), y: Math.min(Math.max(4, y), window.innerHeight - 52) }; };
    var pos = clamp(CFG.fabPos ? CFG.fabPos.x : 10, CFG.fabPos ? CFG.fabPos.y : Math.round(window.innerHeight * 0.15)), drag = null;
    var apply = function () { b.style.left = pos.x + 'px'; b.style.top = pos.y + 'px'; }; apply();
        b.addEventListener('pointerdown', function (e) { if (e.isPrimary === false) return; e.stopPropagation(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false }; safe(function () { b.setPointerCapture(e.pointerId); }); });
    b.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 8) drag.moved = true; if (drag.moved) { pos = clamp(drag.px + dx, drag.py + dy); apply(); } });
    var finishDrag = function (e) { if (!drag || e.pointerId !== drag.id) return; e.preventDefault(); e.stopPropagation(); var m = drag.moved; drag = null; if (m) { CFG.fabPos = pos; saveCfg(); } else toggleWindow(); };
    b.addEventListener('pointerup', finishDrag);
    window.addEventListener('resize', function () { pos = clamp(pos.x, pos.y); apply(); });
    document.body.appendChild(b); FAB = b;
  }
    function setupBootContentAndHooks(tt, mod) {
                safe(function () {
      MA_BAO_KEYS.concat(DAO_BAO_KEYS, NH_BAO_KEYS).forEach(function (k) { tt.assets.set('item', TB_ID_MAP[k], getBaoImgUrl(k)); });
    });
    var mauGoc = mod.original('the_chat.pham_the') || mod.original('the_chat.linh_the');
    if (mauGoc) {
      var kVoCau = '. . 5 4 f 4 5 . .\n. 4 3 2 1 2 3 4 .\n5 3 2 1 0 1 2 3 5\n4 2 1 0 0 0 1 2 4\ne 1 0 0 D 0 0 1 c\n4 2 1 0 0 0 1 2 4\n5 3 2 1 b 1 2 3 5\n. 4 3 2 1 2 3 4 .\n. . 5 4 d 4 5 . .';
      var kHonDon = '. . 5 5 4 f 4 5 5 . .\n. 4 3 3 2 1 2 3 3 4 .\n5 3 2 2 1 0 1 2 2 3 5\n5 3 2 1 0 0 0 1 2 3 5\n4 2 1 0 0 0 0 0 1 2 4\ne 1 0 0 0 D 0 0 0 1 c\n4 2 1 0 0 0 0 0 1 2 4\n5 3 2 1 0 0 0 1 2 3 5\n5 3 2 2 1 b 1 2 2 3 5\n. 4 3 3 2 1 2 3 3 4 .\n. . 5 5 4 d 4 5 5 . .';
       safe(function () {
        var mc = JSON.parse(localStorage.getItem('tu-tien:mods.check') || 'null');
        if (mc && Array.isArray(mc.entries)) {
          mc.entries = mc.entries.filter(function (e) { return !e || e[0] !== MOD_ID; });
          localStorage.setItem('tu-tien:mods.check', JSON.stringify(mc));
        }
      });
            var objVoCau = Object.assign({}, mauGoc, {
        id: TC_VO_CAU, ten: 'Vô Cấu Linh Thể', golden_core: 'Vô Cấu Lưu Ly Đan',
        ti_le: 3, gia_chon: 80, khuon: kVoCau,
        dac_tinh: { toc_do: 0, khang_tam_ma: 0.2, khang_hieu_ung: 0.25, duoc_khang: 0.25, phan_phe: 0.5 },
        mo_ta: 'Cơ thể thanh tịnh vô cấu: không gặp bình cảnh & đạo chướng, tu luyện 150% (500% với Vô Linh Căn), linh lực +20%, đột phá +10%, giảm 50% phản phệ, mỗi lượt hồi 3% khí huyết.'
      });
      var objHonDon = Object.assign({}, mauGoc, {
        id: TC_HON_DON, ten: 'Hỗn Độn Thần Thể', golden_core: 'Hỗn Độn Nguyên Đan',
        ti_le: 3, gia_chon: 200, khuon: kHonDon,
        dac_tinh: { toc_do: 0.4, khi_huyet: 2.0, ho_the: 0.1, khang_tam_ma: 0.3, khang_hieu_ung: 0.15, uy_luc_he: { kim: 0.15, moc: 0.15, thuy: 0.15, hoa: 0.15, tho: 0.15, bang: 0.15, loi: 0.15, phong: 0.15, am: 0.15 } },
        mo_ta: 'Bản nguyên Hỗn Độn, kinh mạch 11×11, khí huyết +200%, linh lực +35%, đột phá +15%, uy lực 9 hệ +15%, hộ thể tạo thuẫn & đánh trúng tăng uy lực chiêu kế.'
      });
      delete objVoCau.vung; delete objHonDon.vung;
      mod.addContent({ 'the_chat/doc_hanh.yaml': new Array(objVoCau, objHonDon) });
    }
    var lcMau = mod.original('linh_can.ngu_hanh') || mod.original('linh_can.song');
    if (lcMau) {
      mod.addContent({ 'linh_can/doc_hanh.yaml': [
        Object.assign({}, lcMau, {
          id: LC_HON_DON,
          ten: 'Hỗn Độn linh căn',
          mo_ta: 'Dung hợp ngẫu nhiên 5–9 hệ nguyên tố từ thuở sơ khai: tu luyện ×1,45, đột phá +15%. Điều kiện tiên quyết để thức tỉnh Hỗn Độn Thần Thể.',
          xam: 0.08,
          toc_do: 1.45,
          dot_pha: 0.15,
          bac_dot_pha: 1,
           gia_chon: 250,
          ti_le_nac: new Array(0, 0, 3, 5, 7),
          so_he: new Array(5, 5),
          hat_moi_he: 2,
          he_bien_di: ['loi', 'bang', 'phong', 'am'],
          hat_bien_di: 2
        })
      ] });
    }
               mod.addContent({ 'vat_pham/doc_hanh_tam_bao.yaml': new Array(
      { id: KIEM_ID, ten: 'Huyết Ngục Ma Kiếm', loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('am'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('kiem', 'ma'), bi_dong: { an_tuc: 8 }, chieu: { ten: 'Huyết Ảnh Ma Trảm', phi: 1, hoi: 0, uy: 1, dang: 'cong' }, mo_ta: 'Ma bảo sát phạt: Chỉ khi Kết liễu sau trận mới nuốt tàn hồn hồi HP & tích linh tính.' },
      { id: GIAP_ID, ten: 'Huyền U Ma Long Giáp', loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('am'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('the', 'ma'), bi_dong: { an_tuc: 8 }, chieu: { ten: 'Ma Long Hộ Thể', phi: 1, hoi: 0, uy: 1, dang: 'thu' }, mo_ta: 'Ma bảo hộ thân: Chịu đòn tích tầng Sát Khí giảm thương & phản kích; Kết liễu mới luyện hóa linh tính.' },
      { id: CP_ID, ten: 'Tử Viêm Ma Điển', loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('am'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('ma'), linh_luc: 0.46, toc_do: 0.06, bi_dong: { an_tuc: 8 }, mo_ta: 'Thái cổ ma điển: Kết liễu địch sau trận sẽ thôn phệ tu vi địch theo chênh lệch cảnh giới & tích linh tính.' }
    ) });
          mod.addContent({ 'vat_pham/doc_hanh_tam_dao.yaml': new Array(
      { id: CHAU_ID, ten: 'Thiên Nghịch Châu', loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('vo_sac'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('dao_bao'), bi_dong: { an_tuc: 14 }, mo_ta: 'Chí bảo nghịch chuyển thời gian (P1–P8): Mỗi năm tăng tu vi & thúc chín đan dược cấp thấp, tích linh tính. Đánh đổi: -1 Khí vận/năm.' },
      { id: KINH_ID, ten: 'Sơn Hải Đồng Kính', loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('kim'), hinh: new Array('X', 'X'), gia: 25, tag: new Array('dao_bao'), bi_dong: { an_tuc: 8 }, chieu: { ten: 'Nhân Quả Chiếu Mệnh', phi: 1, hoi: 0, uy: 1, dang: 'cong' }, mo_ta: 'Cổ kính soi chiếu nhân quả (P1–P8): Trong trận kích hoạt để nhân bản đan/phù hoặc phản sát thương chuẩn (Tiêu hao Linh thạch).' },
            { id: BUT_ID, ten: 'Vô Tự Nhân Quả Bút', loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('vo_sac'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('nho', 'dao_bao'), linh_luc: 0.5, toc_do: 0.07, bi_dong: { an_tuc: 8 }, mo_ta: 'Bút khắc nhân quả (P1–P8): Tăng uy lực bí tịch Tự Sáng; tiêu hao Tu vi & Thọ nguyên để gạch sửa Hậu Thiên Khí Vận.' }
    ) });
        mod.addContent({ 'vat_pham/doc_hanh_ngu_hanh.yaml': new Array(
      { id: TB_ID_MAP.nh_kim_cp, ten: TB_TEN.nh_kim_cp, loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('kim'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('kim_phap', 'ngu_hanh_bao'), linh_luc: 0.5, toc_do: 0.08, bi_dong: { an_tuc: 8 }, net: new Array({ on: 'breakShield', do: 'effect', effect: { kind: 'sunder', turns: 2, ratio: 0.15, chance: 0.85 } }), mo_ta: 'Trấn đạo công pháp đơn hệ Kim (P1–P8): Phá thuẫn lập tức xé giáp địch, trưởng thành theo phẩm cấp.' },
      { id: TB_ID_MAP.nh_kim_pk, ten: TB_TEN.nh_kim_pk, loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('kim'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('trong_binh', 'ngu_hanh_bao'), chieu: { ten: 'Canh Kim Lạc Bảo', phi: 1, hoi: 0, uy: 0.75, dang: 'cong', consume: { status: 'sunder', ratio: 0.35 }, effects: new Array({ kind: 'shieldBreak', turns: 2, ratio: 0.45, chance: 0.75 }) }, mo_ta: 'Trấn đạo pháp khí đơn hệ Kim (P1–P8): Đòn trọng binh xuyên thuẫn & kích nổ phá giáp.' },
      { id: TB_ID_MAP.nh_moc_cp, ten: TB_TEN.nh_moc_cp, loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('moc'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('dan', 'moc_phap', 'ngu_hanh_bao'), linh_luc: 0.5, toc_do: 0.08, bi_dong: { an_tuc: 8 }, net: new Array({ on: 'healOverflow', do: 'damage', base: 'overflow', ratio: 0.9, to: 'otherFoe' }), mo_ta: 'Trấn đạo công pháp đơn hệ Mộc (P1–P8): Chuyển hóa lượng hồi máu dư thành sát thương chuẩn lên địch.' },
      { id: TB_ID_MAP.nh_moc_pk, ten: TB_TEN.nh_moc_pk, loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('moc'), hinh: new Array('X', 'X'), gia: 25, tag: new Array('dan', 'ngu_hanh_bao'), chieu: { ten: 'Tạo Hóa Cam Lộ', phi: 1, hoi: 0, uy: 1.05, dang: 'hoi_phuc', scope: 'allies', effects: new Array({ kind: 'regen', turns: 3, ratio: 0.28, chance: 1 }, { kind: 'cleanse', turns: 1, chance: 1, count: 2 }) }, mo_ta: 'Trấn đạo pháp khí đơn hệ Mộc (P1–P8): Hồi sinh cơ mạnh mẽ & thanh tẩy hiệu ứng xấu.' },
      { id: TB_ID_MAP.nh_thuy_cp, ten: TB_TEN.nh_thuy_cp, loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('thuy'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('thuy_phap', 'ngu_hanh_bao'), linh_luc: 0.5, toc_do: 0.08, bi_dong: { an_tuc: 8 }, net: new Array({ on: 'struck', do: 'momentum', momentum: 'thuy', max: 5, ratio: 0.16, release: { he: new Array('thuy') } }), mo_ta: 'Trấn đạo công pháp đơn hệ Thủy (P1–P8): Lấy nhu thắng cương, chịu đòn tích Thủy Thế phản kích.' },
      { id: TB_ID_MAP.nh_thuy_pk, ten: TB_TEN.nh_thuy_pk, loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('thuy'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('thuy_phap', 'ngu_hanh_bao'), chieu: { ten: 'Sơn Hải Phiên Ba', phi: 1, hoi: 0, uy: 0.53, dang: 'cong', scope: 'spread', effects: new Array({ kind: 'slow', turns: 2, chance: 0.7 }, { kind: 'sunder', turns: 2, ratio: 0.12, chance: 0.6 }) }, mo_ta: 'Trấn đạo pháp khí đơn hệ Thủy (P1–P8): Sóng triều diện rộng làm chậm tốc độ & xé giáp địch.' },
      { id: TB_ID_MAP.nh_hoa_cp, ten: TB_TEN.nh_hoa_cp, loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('hoa'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('dan', 'hoa_phap', 'ngu_hanh_bao'), linh_luc: 0.5, toc_do: 0.08, bi_dong: { an_tuc: 8 }, net: new Array({ on: 'detonate', do: 'spirit', ratio: 0.06 }), mo_ta: 'Trấn đạo công pháp đơn hệ Hỏa (P1–P8): Mỗi lần kích nổ thiêu đốt/độc tự hồi 6% linh lực.' },
      { id: TB_ID_MAP.nh_hoa_pk, ten: TB_TEN.nh_hoa_pk, loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('hoa'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('dan', 'hoa_phap', 'ngu_hanh_bao'), chieu: { ten: 'Cửu Long Phần Thiên', phi: 1, hoi: 0, uy: 0.3, dang: 'cong', scope: 'all', effects: new Array({ kind: 'detonate', turns: 1, ratio: 0.9, chance: 0.9, kinds: new Array('burn', 'poison') }, { kind: 'burn', turns: 3, ratio: 0.3, chance: 0.75 }) }, mo_ta: 'Trấn đạo pháp khí đơn hệ Hỏa (P1–P8): Oanh tạc toàn sân, kích nổ thiêu đốt & gieo lửa mới.' },
      { id: TB_ID_MAP.nh_tho_cp, ten: TB_TEN.nh_tho_cp, loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('tho'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('tho_phap', 'ngu_hanh_bao'), linh_luc: 0.5, toc_do: 0.08, bi_dong: { an_tuc: 8 }, net: new Array({ on: 'turnStart', do: 'shield', ratio: 0.05, base: 'maxHp' }), mo_ta: 'Trấn đạo công pháp đơn hệ Thổ (P1–P8): Đầu mỗi hiệp tự ngưng kết thuẫn hộ thân theo % khí huyết tối đa.' },
      { id: TB_ID_MAP.nh_tho_pk, ten: TB_TEN.nh_tho_pk, loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('tho'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('tho_phap', 'ngu_hanh_bao'), chieu: { ten: 'Bất Chu Trấn Thế', phi: 1, hoi: 1, uy: 0.56, dang: 'khong_che', scope: 'spread', controlChance: 0.75, effects: new Array({ kind: 'shieldBreak', turns: 2, ratio: 0.4, chance: 0.75 }) }, mo_ta: 'Trấn đạo pháp khí đơn hệ Thổ (P1–P8): Trấn áp làm choáng diện rộng kết hợp phá tan thuẫn hộ thể của địch.' }
    ) });
        mod.addContent({ 'vat_pham/doc_hanh_bien_di.yaml': new Array(
      { id: TB_ID_MAP.bd_loi_cp, ten: TB_TEN.bd_loi_cp, loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('loi'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('loi_phap', 'ngu_hanh_bao'), linh_luc: 0.5, toc_do: 0.08, bi_dong: { an_tuc: 8 }, net: new Array({ on: 'markTriggered', do: 'effect', effect: { kind: 'sunder', turns: 2, ratio: 0.12, chance: 0.75 } }), mo_ta: 'Trấn đạo công pháp đơn hệ Lôi (P1–P8): Mỗi khi kích nổ Lôi Ấn tự động xé giáp địch.' },
      { id: TB_ID_MAP.bd_loi_pk, ten: TB_TEN.bd_loi_pk, loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('loi'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('loi_phap', 'ngu_hanh_bao'), chieu: { ten: 'Tử Tiêu Lôi Kích', phi: 1, hoi: 0, uy: 0.66, dang: 'cong', markTriggers: new Array({ mark: 'loi_an', ratio: 0.5 }), effects: new Array({ kind: 'mark', mark: 'loi_an', turns: 2, ratio: 0.3, chance: 0.65 }) }, mo_ta: 'Trấn đạo thần kích đơn hệ Lôi (P1–P8): Giáng thiên lôi kích nổ Lôi Ấn & gieo Lôi Ấn mới.' },
      { id: TB_ID_MAP.bd_bang_cp, ten: TB_TEN.bd_bang_cp, loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('bang'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('bang_phap', 'ngu_hanh_bao'), linh_luc: 0.5, toc_do: 0.08, bi_dong: { an_tuc: 8 }, net: new Array({ on: 'hit', when: { targetStatus: 'chill', minStacks: 2 }, do: 'effect', effect: { kind: 'sunder', turns: 2, ratio: 0.12, chance: 0.75 } }), mo_ta: 'Trấn đạo công pháp đơn hệ Băng (P1–P8): Đánh trúng mục tiêu mang ≥ 2 tầng Hàn khí tự động phá giáp.' },
      { id: TB_ID_MAP.bd_bang_pk, ten: TB_TEN.bd_bang_pk, loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('bang'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('dao', 'bang_phap', 'ngu_hanh_bao'), chieu: { ten: 'Huyền Minh Băng Trảm', phi: 1, hoi: 0, uy: 0.78, dang: 'cong', bonusIf: { when: { targetFrozen: true }, add: 0.4 }, effects: new Array({ kind: 'chill', turns: 2, ratio: 0.1, chance: 0.65 }) }, mo_ta: 'Trấn đạo bảo đao đơn hệ Băng (P1–P8): Chém ra hàn khí, bạo kích nặng khi địch bị đóng băng.' },
      { id: TB_ID_MAP.bd_phong_cp, ten: TB_TEN.bd_phong_cp, loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('phong'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('phong_phap', 'ngu_hanh_bao'), linh_luc: 0.5, toc_do: 0.08, bi_dong: { an_tuc: 8 }, net: new Array({ on: 'battleStart', do: 'nextUy', ratio: 0.35 }), mo_ta: 'Trấn đạo công pháp đơn hệ Phong (P1–P8): Đầu trận tự tụ phong thế tăng +35% uy lực chiêu đầu.' },
      { id: TB_ID_MAP.bd_phong_pk, ten: TB_TEN.bd_phong_pk, loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('phong'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('phong_phap', 'ngu_hanh_bao'), chieu: { ten: 'Cương Phong Tịch Quyển', phi: 1, hoi: 0, uy: 0.58, dang: 'cong', scope: 'spread', effects: new Array({ kind: 'slow', turns: 2, chance: 0.7 }) }, mo_ta: 'Trấn đạo chiến phiến đơn hệ Phong (P1–P8): Quạt ra cương phong diện rộng làm chậm tốc độ địch.' },
      { id: TB_ID_MAP.bd_am_cp, ten: TB_TEN.bd_am_cp, loai: 'cong_phap', pham_cap: 1, canh_gioi: 0, he: new Array('am'), hinh: new Array('XX', 'XX'), gia: 25, tag: new Array('am_phap', 'ngu_hanh_bao'), linh_luc: 0.5, toc_do: 0.08, bi_dong: { an_tuc: 8 }, net: new Array({ on: 'hit', when: { targetStatus: 'decay' }, chance: 0.65, do: 'extend', status: 'decay', turns: 1 }), mo_ta: 'Trấn đạo công pháp đơn hệ Ám (P1–P8): Đánh trúng mục tiêu đang dính cấm hồi máu tự kéo dài hiệu ứng.' },
      { id: TB_ID_MAP.bd_am_pk, ten: TB_TEN.bd_am_pk, loai: 'phap_khi', pham_cap: 1, canh_gioi: 0, he: new Array('am'), hinh: new Array('X', 'X', 'X'), gia: 25, tag: new Array('am_phap', 'ngu_hanh_bao'), chieu: { ten: 'Đoạt Phách U Trảm', phi: 1, hoi: 0, uy: 0.83, dang: 'cong', bonusIf: { when: { targetMark: 'hon_an' }, add: 0.3 }, effects: new Array({ kind: 'decay', turns: 2, ratio: 0.2, chance: 0.6 }) }, mo_ta: 'Trấn đạo chiến liềm đơn hệ Ám (P1–P8): Gieo cấm hồi máu & bạo kích mục tiêu mang Hồn Ấn.' }
    ) });
        mod.addContent({ 'su_kien/doc_hanh_tam_dao_ev.yaml': new Array(
      { id: 'ev.doc_hanh_nghich_chau', kind: 'su_kien', ten: 'Hạt Châu Nứt Vỡ Thời Gian', tags: { noi: new Array('bi_canh', 'di_tich'), canh_gioi: new Array(0, 5), tinh_chat: new Array('co_duyen') }, weight: 3, limits: { moi_run: 1 }, requires: { not_flag: 'dh_ev_chau_done' }, text: 'Dưới đáy giếng cạn tại {dia_danh}, một hạt châu xám phủ vết nứt Thái Cực xoay ngược dòng thời gian, cỏ dại quanh giếng héo úa rồi đâm chồi trong chớp mắt.\n', choices: [{ text: 'Nhỏ máu nhận chủ Thiên Nghịch Châu', effects: new Array({ flag: 'dh_ev_chau_done' }, { add_item: CHAU_ID }, { log: 'Thiên Nghịch Châu dung nhập đan điền, dòng chảy thời gian quanh thân ngươi bỗng chậm lại!' }) }, { text: 'Tĩnh tâm quan sát rồi đi', effects: new Array({ flag: 'dh_ev_chau_done' }, { tu_vi: 0.25 }, { log: 'Ngươi lĩnh ngộ chút ý cảnh tuế nguyệt rồi rời đi.' }) }] },
      { id: 'ev.doc_hanh_son_hai_kinh', kind: 'su_kien', ten: 'Chiếc Gương Đồng Ở Quỷ Thị', tags: { noi: new Array('thanh', 'tran', 'phuong_thi'), canh_gioi: new Array(2, 5), tinh_chat: new Array('co_duyen') }, weight: 3, limits: { moi_run: 1 }, requires: { not_flag: 'dh_ev_kinh_done' }, text: 'Trên sạp hàng cổ tại {dia_danh}, một chiếc gương đồng khắc đồ đằng Sơn Hải bỗng chiếu ra bóng dáng viên đan dược trong túi ngươi.\n', choices: [{ text: 'Chi 300 Linh thạch mua đứt Sơn Hải Đồng Kính', requires: { linh_thach: 300 }, effects: new Array({ flag: 'dh_ev_kinh_done' }, { linh_thach: -300 }, { add_item: KINH_ID }, { log: 'Gương đồng phát sáng thu lấy linh thạch rồi bay vào tay ngươi!' }) }, { text: 'Lắc đầu bỏ đi', effects: new Array({ log: 'Ngươi cho rằng chỉ là ảo giác nên bước đi.' }) }] },
      { id: 'ev.doc_hanh_nhan_qua_but', kind: 'su_kien', ten: 'Cây Bút Không Mực Nơi Tịnh Thổ', tags: { noi: new Array('bi_canh', 'di_tich'), canh_gioi: new Array(1, 5), tinh_chat: new Array('co_duyen') }, weight: 3, limits: { moi_run: 1 }, requires: { not_flag: 'dh_ev_but_done' }, text: 'Giữa tàn tích cổ tự ở {dia_danh}, cây bút bạch ngọc lơ lửng giữa hư không, đầu bút vạch ra những sợi tơ nhân quả lấp lánh.\n', choices: [{ text: 'Dùng Đạo Tâm cảm ứng Vô Tự Nhân Quả Bút', check: { chi_so: 'dao_tam', do_kho: '+4' }, success: new Array({ flag: 'dh_ev_but_done' }, { add_item: BUT_ID }, { log: 'Cây bút ngọc khẽ rung lên, nhận ngươi làm chủ nhân đời này!' }), failure: new Array({ flag: 'dh_ev_but_done' }, { tu_vi: -0.15 }, { log: 'Nhân quả phản phệ khiến ngươi hao tổn tu vi, cây bút biến mất.' }) }, { text: 'Chắp tay bái biệt rồi rời đi', effects: new Array({ log: 'Ngươi không dám mạo hiểm chạm vào sợi tơ nhân quả, lặng lẽ rời khỏi cổ tự.' }) }] }
    ) });

        mod.addContent({ 'su_kien/doc_hanh_ky_ngo.yaml': [
           {
        id: 'ev.doc_hanh_bia_da_co', kind: 'su_kien', ten: 'Cổ Bi Vô Tự',
        tags: { noi: new Array('bi_canh', 'di_tich'), canh_gioi: new Array(0, 5), tinh_chat: new Array('co_duyen') },
        weight: 4, limits: { moi_run: 1 }, requires: { not_flag: 'dh_ev_bia_da_done' },
        text: 'Bên vách núi phủ sương tại {dia_danh} dựng một tấm bia đá rêu phong, mặt bia không khắc tên nhưng ẩn hiện những đường đạo văn cổ xưa tự xoay chuyển theo nhịp thở của ngươi.\n',
        choices: [
          { text: 'Tĩnh tâm tham ngộ đạo văn', check: { chi_so: 'than_thuc', do_kho: '+5' },
            success: [{ flag: 'dh_ev_bia_da_done' }, { flag: 'dh_kn_bia_da' }, { tu_vi: 0.5 }, { time: 0.02 }, { log: 'Đạo văn hóa thành lưu quang nhập thẳng vào thức hải, ngươi lĩnh ngộ được một luồng khí vận mới!' }],
            failure: [{ flag: 'dh_ev_bia_da_done' }, { injury: 1 }, { time: 0.02 }, { log: 'Đạo văn quá thâm sâu, thần thức chấn động khiến ngươi hộc một ngụm máu.' }] },
          { text: 'Dùng khí vận cảm ứng cơ duyên', check: { chi_so: 'khi_van', do_kho: '+4' },
            success: [{ flag: 'dh_ev_bia_da_done' }, { flag: 'dh_kn_bia_da' }, { time: 0.01 }, { log: 'Khí vận hộ thân hòa nhịp cùng cổ bi, một luồng linh quang giáng xuống bản nguyên!' }],
            failure: [{ flag: 'dh_ev_bia_da_done' }, { linh_thach: 80 }, { log: 'Cổ bi lặng im, chỉ rơi ra vài viên linh thạch cổ từ khe đá dưới chân.' }] },
          { text: 'Chắp tay bái biệt rồi đi', effects: [{ log: 'Ngươi cúi đầu trước cổ bi rồi tiếp tục hành trình.' }] }
        ]
      },
      {
        id: 'ev.doc_hanh_tan_hon_ma_ton', kind: 'su_kien', ten: 'Tàn Hồn Ma Tôn',
        tags: { noi: new Array('bi_canh', 'di_tich'), canh_gioi: new Array(0, 5), tinh_chat: new Array('co_duyen', 'nguy_hiem') },
        weight: 2, limits: { moi_run: 1 }, requires: { not_flag: 'dh_ev_ma_kiem_done' },
        vars: { thu_hon: { from: 'enemy', tag: new Array('ta_vat'), canh_gioi: new Array(0, 0), theo_dia_hinh: false } },
        text: 'Sâu trong khe núi đỏ thẫm ở {dia_danh}, một thanh huyết kiếm cắm ngập vào tảng đá đen, sát khí ngút trời. Một luồng tàn hồn gầm lên: “Kẻ phàm tục, dám chạm vào Huyết Ngục Ma Kiếm của bản tôn?”\n',
        choices: [
          { text: 'Chịu ma khí ăn mòn, rút kiếm nhận chủ', check: { chi_so: 'dao_tam', do_kho: '+4' },
            success: [{ flag: 'dh_ev_ma_kiem_done' }, { add_item: KIEM_ID }, { nghiep: 1 }, { log: 'Đạo tâm vững vàng trấn áp sát khí, Huyết Ngục Ma Kiếm phát tiếng rít trầm đục rồi nhận chủ!' }],
            failure: [{ flag: 'dh_ev_ma_kiem_done' }, { add_item: KIEM_ID }, { injury: 1 }, { nghiep: 1 }, { log: 'Ma khí xộc ngược làm kinh mạch tổn thương, nhưng thanh huyết kiếm đã nằm gọn trong tay ngươi!' }] },
                   { text: 'Đánh tan tàn hồn, cướp lấy ma bảo', effects: [{ flag: 'dh_ev_ma_kiem_done' }, { combat: '{thu_hon}' }, { add_item: KIEM_ID, if: 'won' }, { tu_vi: 0.4, if: 'won' }, { nghiep: 1, if: 'won' }, { log: 'Tàn hồn tan biến, ngươi thu lấy Huyết Ngục Ma Kiếm.', if: 'won' }] },
          { text: '♟ Phá Cờ Trận Trấn Kiếm (Caro 7×7 · 3 Ải)', effects: [{ flag: 'dh_ev_ma_kiem_done' }, { flag: 'dh_caro_kiem' }, { log: 'Kiếm trận chuyển hóa thành bàn cờ cổ, ngươi bước vào phá giải tam trọng kỳ trận!' }] },
          { text: 'Lui khỏi hang động', effects: [{ log: 'Ngươi lặng lẽ rút lui khỏi luồng sát khí lạnh lẽo.' }] }
        ]
      },
      {
        id: 'ev.doc_hanh_long_cot_ma_uyen', kind: 'su_kien', ten: 'Ma Uyên Long Cốt',
        tags: { noi: new Array('bi_canh', 'di_tich'), canh_gioi: new Array(0, 5), tinh_chat: new Array('co_duyen', 'nguy_hiem') },
        weight: 2, limits: { moi_run: 1 }, requires: { not_flag: 'dh_ev_ma_giap_done' },
        vars: { yeu_thu: { from: 'enemy', tag: new Array('ta_vat'), canh_gioi: new Array(0, 0), theo_dia_hinh: false } },
        text: 'Dưới đáy vực sâu tại {dia_danh} nằm vắt ngang bộ hài cốt Hắc Long dài trăm trượng. Giữa xương ức rồng còn khảm bộ Huyền U Ma Long Giáp tỏa hắc khí cuồn cuộn.\n',
        choices: [
          { text: 'Dùng tinh huyết tế luyện long giáp', check: { chi_so: 'can_cot', do_kho: '+4' },
            success: [{ flag: 'dh_ev_ma_giap_done' }, { add_item: GIAP_ID }, { nghiep: 1 }, { log: 'Hắc giáp nuốt giọt tinh huyết, hóa thành lưu quang đen tuyền nhập vào túi trữ vật!' }],
            failure: [{ flag: 'dh_ev_ma_giap_done' }, { injury: 1 }, { log: 'Long uy phản chấn hất văng ngươi ra xa, bộ giáp chìm sâu vào bùn đen.' }] },
          { text: 'Trảm yêu thú thủ mộ, đoạt lấy giáp', effects: [{ flag: 'dh_ev_ma_giap_done' }, { combat: '{yeu_thu}' }, { add_item: GIAP_ID, if: 'won' }, { nghiep: 1, if: 'won' }, { log: 'Yêu thú ngã xuống, ngươi gỡ được Huyền U Ma Long Giáp khỏi hài cốt rồng.', if: 'won' }] },
          { text: '♟ Phá Cờ Trận Trấn Giáp (Caro 7×7 · 3 Ải)', effects: [{ flag: 'dh_ev_ma_giap_done' }, { flag: 'dh_caro_giap' }, { log: 'Long văn trên giáp hóa thành bàn cờ cổ, ngươi bắt đầu phá giải tam trọng kỳ trận!' }] },
          { text: 'Không trêu vào ma vật', effects: [{ log: 'Ngươi quay đầu rời khỏi đáy vực âm u.' }] }
        ]
      },
            {
        id: 'ev.doc_hanh_huyet_ngoc_gian', kind: 'su_kien', ten: 'Huyết Ngọc Ma Điển',
        tags: { noi: new Array('thanh', 'tran', 'bi_canh'), canh_gioi: new Array(0, 5), tinh_chat: new Array('co_duyen') },
        weight: 2, limits: { moi_run: 1 }, requires: { not_flag: 'dh_ev_ma_dien_done' },
        text: 'Tại góc khuất ở {dia_danh}, một kẻ áo choàng đen bày ra quyển ngọc giản nhuốm máu, chữ cổ trên bìa ánh lên tia lửa tím: “Tử Viêm Ma Điển — thôn tu vi thiên hạ, ngươi dám tu không?”\n',
        choices: [
          { text: 'Cưỡng ép đọc tâm pháp trên ngọc giản', check: { chi_so: 'ngo_tinh', do_kho: '+4' },
            success: [{ flag: 'dh_ev_ma_dien_done' }, { add_item: CP_ID }, { tu_vi: 0.3 }, { nghiep: 1 }, { log: 'Ngộ tính siêu phàm giúp ngươi khắc trọn ma quyết vào tâm, kẻ áo đen cười lớn rồi biến mất, để lại Tử Viêm Ma Điển.' }],
            failure: [{ flag: 'dh_ev_ma_dien_done' }, { injury: 1 }, { log: 'Tâm pháp ma đạo rối loạn khiến khí huyết nghịch hành, kẻ áo đen đã biến mất tự lúc nào.' }] },
                              { text: 'Bỏ 200 linh thạch mua đứt ma điển', requires: { linh_thach: 200 },
            effects: new Array({ flag: 'dh_ev_ma_dien_done' }, { linh_thach: -200 }, { add_item: CP_ID }, { nghiep: 1 }, { log: 'Kẻ áo đen nhận linh thạch, ném Tử Viêm Ma Điển vào tay ngươi rồi hòa vào bóng tối.' }) },
          { text: '♟ Đấu Cờ Trận Đoạt Ma Điển (Caro 7×7 · 3 Ải)', effects: [{ flag: 'dh_ev_ma_dien_done' }, { flag: 'dh_caro_cp' }, { log: 'Ngọc giản tỏa tử quang bày ra bàn cờ cổ, kẻ áo đen cười khẩy mời ngươi phá trận!' }] },
          { text: 'Phủi áo bỏ đi', effects: [{ log: 'Ngươi không ngoái đầu, bước nhanh khỏi góc tối.' }] }
        ]
      },
      {
        id: 'ev.doc_hanh_thien_co_lao_nhan', kind: 'su_kien', ten: 'Lão Giả Quán Trà Thiên Cơ',
        tags: { noi: new Array('thanh', 'tran', 'kinh_do'), canh_gioi: new Array(0, 5), tinh_chat: new Array('co_duyen') },
        weight: 4, limits: { moi_run: 1 }, requires: { not_flag: 'dh_ev_thien_co_done' },
        vars: { lao: { from: 'ten', goi: 'lao' } },
        text: 'Bên quán trà ven đường tại {dia_danh}, {lao.hoa} mắt mù gõ nhẹ chén sứ, gọi trúng đạo hiệu của ngươi: “Độc hành trên con đường nghịch thiên này, tiểu hữu muốn xin một quẻ cải mệnh chăng?”\n',
        choices: [
          { text: 'Mời lão một chén linh trà (50 LT), cầu xin chỉ điểm', requires: { linh_thach: 50 },
            effects: [{ flag: 'dh_ev_thien_co_done' }, { flag: 'dh_kn_thien_co' }, { linh_thach: -50 }, { say: { ai: '{lao}', text: 'Thiên cơ đã mở, một tia khí vận mới đã gieo vào mệnh cách của ngươi rồi.' } }, { log: 'Uống cạn chén trà, ngươi cảm thấy khí vận quanh thân bỗng sáng rực lên!' }] },
          { text: 'Chắp tay chào rồi rời đi', effects: [{ log: 'Ngươi gật đầu chào lão giả rồi hòa vào dòng người.' }] }
        ]
      }
    ] });
 }
  // --- [KHỐI 13/14] ---
    window.__TD_DH_CORE_DEF = {
    id: MOD_ID, name: 'Thiên Đạo : Độc Hành Tu Tiên', version: MOD_VER, author: 'Thiên Đạo', apiVersion: 1,
        boot: function (tt, mod) {
                  TT = tt; MOD = mod; registerBanNguyenActions(mod); registerTienIchActions(mod); registerTamMaActions(mod); registerPhapTuongActions(mod); registerBaoVatLinhThuActions(mod); registerLinhThuCamNangActions(mod); setupBootContentAndHooks(tt, mod);
                  var getRunInp = function (i) { return (i && (i.run || (i.ctx && i.ctx.run))) || safe(function () { return TT.state().run; }, null); };
      var sumKv = function (r, fn) { return getKvList(r).reduce(fn, 0); }, mulKv = function (r, fn) { return getKvList(r).reduce(fn, 1); };
            mod.modify('breakthroughChance', function (i) {
        var v = (i && typeof i === 'object') ? Number(i.value || 0) : Number(i || 0), r = getRunInp(i), tc = (r && r.nhanVat && r.nhanVat.theChat) || '';
        var addDh = sumKv(r, function (a, x) { return a + (x.dp || 0); }) + (tc === TC_VO_CAU ? 0.1 : 0) + (tc === TC_HON_DON ? 0.15 : 0);
        var hasTt = Boolean(r && r.admin && Object.keys(r.admin).some(function (k) { var a = r.admin[k]; return a && (a.role === 'head' || a.role === 'ancestor' || a.isPlayer); }));
        if (hasTt) addDh = Math.min(0.20, addDh);
        return Math.min(1, Math.max(0, v + addDh));
      });
      mod.modify('spiritQi', function (i) {
        var base = (i && typeof i === 'object') ? Number(i.value || 0) : Number(i || 0);
        var r = getRunInp(i), sl = i && i.slot;
        var nc = r && sl && r.noiChon && Reflect.get(r.noiChon, sl);
        var bonus = (nc && nc.dongPhu && Number(nc.dongPhu._tuLinhTichLuy)) || 0;
        return +(base + bonus).toFixed(2);
      });
      var isKiemSk = function (sk, it) {
        var tags = [].concat((sk && sk.tag) || [], (it && it.tag) || []);
        if (tags.indexOf('kiem') !== -1 || (sk && sk.id && String(sk.id).indexOf('kiem') !== -1) || (sk && sk.ten && /kiếm/i.test(String(sk.ten)))) return true;
        var sid = String((sk && sk.id) || (it && it.id) || ''), def = sid && tt.content && tt.content.items && tt.content.items.get(sid.split('#')[0]);
        return Boolean(def && Array.isArray(def.tag) && def.tag.indexOf('kiem') !== -1);
      };
            var getTbObj = function (id) {
        var d = getData(), k = Object.keys(TB_ID_MAP).find(function (x) { return TB_ID_MAP[x] === id; });
        return k ? d.tb[k] : null;
      };
                        mod.modify('damage', function (c) {
        if (!c) return 0; var v = Number(c.value) || 0, r = safe(function () { return TT.state().run; }, null), kvs = getKvList(r), h1 = r && r.tran && r.tran.hiep === 1;
        var famArr = (r && r.nhanVat && Array.isArray(r.nhanVat.familiars)) ? r.nhanVat.familiars : ((r && Array.isArray(r.nguLinh)) ? r.nguLinh : []);
        var petN = Math.min(5, famArr.length + (getData(r).petSlots ? getData(r).petSlots.length : 0));
        if (c.attacker && c.attacker.ma === 'ta') {
          var hes = [].concat((c.skill && c.skill.he) || [], (c.item && c.item.he) || []), tgs = [].concat((c.skill && c.skill.tag) || [], (c.item && c.item.tag) || []);
                    var tHe = (c.target && c.target.he) || new Array(), isTa = new Array('am', 'ma', 'quy', 'thi').indexOf(c.target && c.target.chung) !== -1 || tHe.indexOf('am') !== -1;
          var adm = r && r.admin, hasAdm = Boolean(adm && Object.keys(adm).some(function (k) { var rl = adm[k] && adm[k].role; return rl === 'head' || rl === 'ancestor'; }));
          var fSlots = r && r.nhanVat && r.nhanVat.familiarSlots, hasPetOut = Boolean((Array.isArray(fSlots) && fSlots.some(Boolean)) || (getData(r).petSlots && getData(r).petSlots.length));
          var isSolo = Boolean(r && r.nhanVat && !r.tongMon && !hasAdm && !hasPetOut);
          var faster = (Number(c.attacker.toc) || 0) > (Number(c.target && c.target.toc) || 0);
                    var atkM = 1;
          kvs.forEach(function (kv) {
            if (kv.dmgMul) atkM *= kv.dmgMul; if (kv.maScale && r && r.nhanVat && r.nhanVat.chiSo) atkM *= 1 + Math.min(0.35, Math.floor((Number(r.nhanVat.chiSo.tam_ma) || 0) / 10) * 0.05); if (kv.kiemMul && isKiemSk(c.skill, c.item)) atkM *= kv.kiemMul;
            if (kv.firstTurnMul && h1) atkM *= kv.firstTurnMul; if (kv.soloDmgMul && isSolo) atkM *= kv.soloDmgMul; if (kv.speedCrit && faster) atkM *= kv.speedCrit;
            if (kv.petBond && petN > 0) atkM *= 1 + petN * 0.06; if (kv.taDaoMul && isTa) atkM *= kv.taDaoMul;
            if (kv.heMul) hes.forEach(function (h) { if (kv.heMul[h]) atkM *= kv.heMul[h]; });
            if (kv.tagMul) tgs.forEach(function (t) { if (kv.tagMul[t]) atkM *= kv.tagMul[t]; });
          });
                var dDmg = getData(r), tbDmg = dDmg.tb || {};
          var tmNow = Number(r && r.nhanVat && r.nhanVat.chiSo && r.nhanVat.chiSo.tam_ma) || 0, satKhi = (r && r.tran && Number(r.tran._dhSatKhi)) || 0, titleB = getActiveTitleBonus(r);
          if (titleB.dmg) atkM *= titleB.dmg;
                    if (dDmg.phuTheId) atkM *= 1.15;
                    if (dDmg.maTamStack > 0) atkM *= 1 + Math.min(5, Number(dDmg.maTamStack) || 0) * 0.04;
          if (r && r.tran && r.tran._dhPtTurns > 0) {
            var ptA = PHAP_TUONG_LIST.find(function (x) { return x.id === r.tran._dhPtId; });
            if (ptA && ptA.atk) atkM *= 1 + ptA.atk + ((r.tran._dhPtLv || 1) - 1) * 0.1;
          }
          if (hasMaBao(r && r.nhanVat, BUT_ID) && tbDmg.but && !tbDmg.but.lost && c.item && Array.isArray(c.item.tag) && c.item.tag.indexOf('tu_sang') !== -1) atkM *= 1 + (10 + (tbDmg.but.pham || 1) * 4) / 100;
          if (satKhi > 0 && tbDmg.giap && isMaBaoEquipped(r && r.nhanVat, GIAP_ID) && tmNow >= reqTamMaTb(tbDmg.giap.pham)) atkM *= 1 + satKhi * 0.015;
          v = Math.round(v * Math.min(2.8, atkM));
        }
        if (c.target && c.target.ma === 'ta') {
          var dDef = getData(r), tbDef = dDef.tb || {};
          var aHe = (c.attacker && c.attacker.he) || new Array(), isATa = new Array('am', 'ma', 'quy', 'thi').indexOf(c.attacker && c.attacker.chung) !== -1 || aHe.indexOf('am') !== -1, thorns = 0, defM = (getActiveTitleBonus(r).def || 1) * (dDef.phuTheId ? 0.88 : 1);
          kvs.forEach(function (kv) {
            if (kv.defMul) defM *= kv.defMul; if (kv.enemyDmgMul) defM *= kv.enemyDmgMul; if (kv.antiTaDefMul && isATa) defM *= kv.antiTaDefMul;
            if (kv.petBond && petN > 0) defM *= Math.max(0.75, 1 - petN * 0.05); if (kv.iceThorns) thorns += kv.iceThorns;
          });
          var tmDef = Number(r && r.nhanVat && r.nhanVat.chiSo && r.nhanVat.chiSo.tam_ma) || 0, dGiap = tbDef.giap;
          if (isMaBaoEquipped(r && r.nhanVat, GIAP_ID) && dGiap && !dGiap.lost && tmDef >= reqTamMaTb(dGiap.pham)) {
            var skCur = (r && r.tran && Number(r.tran._dhSatKhi)) || 0, perSk = 0.012 + (dGiap.pham || 1) * 0.0015;
            defM *= Math.max(0.74, 1 - skCur * perSk);
            if (!c.isPreview && r && r.tran) r.tran._dhSatKhi = Math.min(10, skCur + 1);
          }
                    v = Math.max(1, Math.round(v * Math.max(0.45, defM)));
                    if (r && r.tran && r.tran._dhPtTurns > 0) {
            var ptD = PHAP_TUONG_LIST.find(function (x) { return x.id === r.tran._dhPtId; });
            if (ptD && ptD.def) v = Math.max(1, Math.round(v * Math.max(0.45, 1 - ptD.def - ((r.tran._dhPtLv || 1) - 1) * 0.08)));
            if (!c.isPreview && r.tran._dhPtId === 'bat_chu' && c.attacker && c.attacker.khiHuyet > 1) c.attacker.khiHuyet = Math.max(1, c.attacker.khiHuyet - Math.max(1, Math.round(v * 0.25)));
          }
          if (thorns > 0 && !c.isPreview && c.attacker && c.attacker.khiHuyet > 1) { c.attacker.khiHuyet = Math.max(1, c.attacker.khiHuyet - Math.max(1, Math.round(v * thorns))); c.attacker.linhLuc = Math.max(0, (c.attacker.linhLuc || 0) - 1); }
          var curHpTa = Number(c.target && c.target.khiHuyet) || 0;
          if (!c.isPreview && curHpTa > 0 && v >= curHpTa && kvs.some(function (x) { return x.theMenh; })) {
            v = Math.max(0, Math.floor(curHpTa - 1));
            if (r && r.tran && !r.tran._dhTheMenhWarned) { r.tran._dhTheMenhWarned = true; setTimeout(function () { toast('✨ Thiên Mệnh Chi Tử hộ mệnh! Chặn đòn chí tử giữ lại 1 HP — hãy dùng [⚡ Thiên Uy] thoát thân!'); }, 40); }
          }
        }
        return v;
      });
      mod.modify('extraMeridianSlots', function (i) { var r = safe(function () { return TT.state().run; }, null), tc = (r && r.nhanVat && r.nhanVat.theChat) || ''; return ((i && typeof i === 'object') ? Number(i.value || 0) : Number(i || 0)) + sumKv(r, function (a, x) { return a + (x.extraSlot || 0); }) + (tc === TC_HON_DON ? 2 : 0); });
       mod.modify('price', function (i) { var m = mulKv(null, function (a, x) { return a * (x.sellMul || 1); }); return (i && i.side === 'sell' && m !== 1) ? Math.round(i.value * m) : (i && i.value); });
      mod.modify('craftDistribution', function (i) { if (!i || !i.value) return i && i.value; var nx = Object.assign({}, i.value), dM = mulKv(null, function (a, x) { return a * (x.danCucMul || 1); }), cM = mulKv(null, function (a, x) { return a * (x.craftMul || 1); }); if (i.profession === 'luyen_dan' && dM !== 1) { nx.thuong = (nx.thuong || 0) * dM; nx.cuc = (nx.cuc || 0) * dM + 0.05; } else if (i.profession !== 'luyen_dan' && cM !== 1) { nx.thuong = (nx.thuong || 0) * cM; nx.cuc = (nx.cuc || 0) * cM; } return nx; });
            mod.modify('itemTile', function (i) {
        var t = i && getTbObj(i.item);
        if (!t) return i && i.value;
        var pInt = Math.min(8, Math.max(1, Math.floor(Number(t.pham) || 1)));
        return Object.assign({}, i.value, { pham: pInt });
      });
      mod.modify('itemCard', function (i) { var t = i && getTbObj(i.item); return t ? Object.assign({}, i.value, { pham: { label: PHAM_NAMES[t.pham || 1] || 'Phàm phẩm' } }) : i.value; });
            mod.modify('playerSheet', function (i) {
        var r = safe(function () { return TT.state().run; }, null); if (!i || !i.value || !r) return i && i.value;
        var hd = (r.nhanVat && r.nhanVat.theChat) === TC_HON_DON, hpM = mulKv(r, function (a, x) { return a * (x.hpMul || 1); });
                return Object.assign({}, i.value, { maxHp: Math.round((i.value.maxHp || 100) * hpM) + (hd ? 350 : 0), spiritMax: (i.value.spiritMax || 10) + (hd ? 20 : 0), spellPower: Math.round((i.value.spellPower || 10) * (hd ? 1.2 : 1)) });
      });
      mod.modify('enemySheet', function (i) {
        if (!i || !i.value || !i.ally) return i && i.value;
        var r = safe(function () { return TT.state().run; }, null), pM = mulKv(r, function (a, x) { return a * (x.petMul || 1); });
        if (pM === 1) return i.value;
        return Object.assign({}, i.value, { maxHp: Math.round((i.value.maxHp || 50) * pM), spellPower: Math.round((i.value.spellPower || 10) * pM) });
      });
      mod.modify('meridians', function (i) {
        var o = Object.assign({}, (i && i.value) || {}), r = safe(function () { return TT.state().run; }, null); if (!i || i.owner !== 'player' || !r) return o;
        var d = getData(r), tc = (r.nhanVat && r.nhanVat.theChat) || '', mul = mulKv(r, function (a, x) { return a * (x.linhLucMul || 1); }) * (tc === TC_VO_CAU ? 1.2 : 1) * (tc === TC_HON_DON ? 1.35 : 1);
        if (mul !== 1) o.linhLuc = Math.max(0, Math.round((Number(o.linhLuc) || 0) * mul));
        var manh = (r.nhanVat && r.nhanVat.kinhMach && r.nhanVat.kinhMach.manh) || [], eq = new Set(manh.map(function (m) { return m.item; }));
             o.chieu = (Array.isArray(o.chieu) ? o.chieu : new Array()).map(function (c) {
          var nx = Object.assign({}, c), kPk = Object.keys(TB_ID_MAP).find(function (k) { return TB_ID_MAP[k] === nx.item; });
          if (kPk && d.tb[kPk]) {
                        var baseUy = nx.scope === 'all' ? 1.15 : (nx.scope === 'spread' ? 1.35 : 1.6);
            nx.uy = Math.round(baseUy * (PHAM_MULT[d.tb[kPk].pham] || 1) * (1 + plusBonusOf(d.tb[kPk])) * 100) / 100;
          }
          return nx;
        });
        new Array('cp', 'but').concat(NH_BAO_KEYS.filter(function (k) { return k.indexOf('_cp') !== -1; })).forEach(function (k) {
          if (eq.has(TB_ID_MAP[k]) && d.tb[k] && !d.tb[k].lost) {
            o.linhLuc = (o.linhLuc || 0) + Math.round(0.5 * (PHAM_MULT[d.tb[k].pham] || 1) * (1 + plusBonusOf(d.tb[k])) * 100) / 100;
          }
        });
        return o;
      });
                  mod.ui.addSlot('combatActions', { id: 'dh_thien_luan_slot', mount: function (elSlot) {
        var rC = safe(function () { return TT.state().run; }, null), kvsC = getKvList(rC);
        if (kvsC.some(function (x) { return x.thienUy; })) {
          elSlot.append(tt.ui.kit.button({ text: '⚡ Thiên Uy', kind: 'nho', onClick: function () { tt.game.modAction(MOD_ID, 'dh_thien_uy', {}); } }));
        }
        if (kvsC.some(function (x) { return x.copySkill; })) {
          elSlot.append(tt.ui.kit.button({ text: '👁️ Thiên Luân', kind: 'nho', onClick: function () { tt.game.modAction(MOD_ID, 'dh_thien_luan', {}); } }));
        }
                if (hasMaBao(rC && rC.nhanVat, KINH_ID)) {
          elSlot.append(tt.ui.kit.button({ text: '🪞 Đồng Kính', kind: 'nho', onClick: function () { tt.game.modAction(MOD_ID, 'dh_son_hai_kinh', {}); } }));
        }
        if (getData(rC).phapTuong) {
          elSlot.append(tt.ui.kit.button({ text: '🌌 Pháp Tướng', kind: 'nho', onClick: function () { tt.game.modAction(MOD_ID, 'dh_phap_tuong', { act: 'trieu_hoan' }); } }));
        }
      } });
    },
        ready: function (tt) {
      TT = tt; mountFab();
               tt.on('runStart', function () {
        var r = safe(function () { return TT.state().run; }, null), nv = r && r.nhanVat, d = getData(r);
        if (nv && !d.initDone) {
          if (nv.theChat === TC_HON_DON && !isHonDonLc(nv.linhCan)) { nv.linhCan = { pham: LC_HD_PHAM, he: rollHonDonHe() }; refreshMeridians({ run: r, content: TT.content }); }
          else if (isHonDonLc(nv.linhCan) && nv.theChat !== TC_HON_DON && Math.random() < 0.5) { nv.theChat = TC_HON_DON; refreshMeridians({ run: r, content: TT.content }); }
          else if (nv.linhCan && nv.linhCan.pham === 'vo' && nv.theChat !== TC_VO_CAU && Math.random() < 0.5) { nv.theChat = TC_VO_CAU; refreshMeridians({ run: r, content: TT.content }); }
        }
        if (nv && isHonDonLc(nv.linhCan) && (nv.linhCan.pham !== LC_HD_PHAM || nv.linhCan.he.length < 5)) tt.game.modAction(MOD_ID, 'dh_doi_lc', { pham: LC_HD_PHAM });
        else if (nv && syncHonDonLock(nv)) { refreshMeridians({ run: r, content: TT.content }); toast('🔒 Hỗn Độn Thần Thể cần Hỗn Độn Linh Căn mới có thể duy trì, tạm phong ấn về Phàm thể!'); }
                        if (!d.initDone) {
          d.initDone = true;
          var poolTt = rollPool5Kv(new Array(), true);
          d.pendingTienThien = poolTt.map(function (x) { return x.id; });
          if (poolTt[0]) { d.kvList = new Array(poolTt[0].id); d.kvId = poolTt[0].id; }
                    tt.game.modAction(MOD_ID, 'dh_mo_tui', {}); tt.game.modAction(MOD_ID, 'dh_luan_hoi_tb', { act: 'ke_thua' }); tt.game.modAction(MOD_ID, 'dh_nhan_ngu_hanh', {});
        }
        var kv0 = getKv(r), kvTien0 = (d.tienThienLocked && kv0 && kv0.tier === 'tien') ? kv0 : null;
        if (nv && isHonDonLc(nv.linhCan) && nv.theChat === TC_HON_DON) setTimeout(function () { moDiTuongCapDoi('hon_don', d, kvTien0); }, 450);
        else if (nv && nv.linhCan && nv.linhCan.pham === 'vo' && nv.theChat === TC_VO_CAU) setTimeout(function () { moDiTuongCapDoi('vo_cau', d, kvTien0); }, 450);
        if (d.tienThienLocked) tt.game.modAction(MOD_ID, 'dh_doi_kv', { kvId: kv0.id });
        else if (Array.isArray(d.pendingTienThien) && d.pendingTienThien.length) setTimeout(function () { moBangChon5KhiVan(r, 'tien_thien'); }, 650);
        if (d.tienThienLocked && getKvList(r).some(function (x) { return x.id === 'ma_than'; })) tt.game.modAction(MOD_ID, 'dh_nhan_ma_bao', { all: true });
      });
                           var dpMod = dhGet(TT.core, 'progress/dot_pha'), tpcKey = dpMod && (typeof dpMod.breakthroughGradeName === 'function' ? 'breakthroughGradeName' : (typeof dpMod.tenPhamChat === 'function' ? 'tenPhamChat' : ''));
      if (dpMod && tpcKey && !window.__TD_DH_TPC_PATCHED) {
        window.__TD_DH_TPC_PATCHED = true;
        var origTpc = dpMod[tpcKey];
                safe(function () {
          dpMod[tpcKey] = function (nv, cg, pham) {
            var rlv = Number(cg) || 0, p = pham || (nv && nv.phamChat && Reflect.get(nv.phamChat, rlv));
            if (nv && p === 'hoan_my') {
              if (nv.theChat === TC_VO_CAU) {
                if (rlv === 4) return 'Dị anh: Vô Cấu Lưu Ly Anh';
                if (rlv === 5) return 'Vô Cấu Quy Chân hóa thần';
              } else if (nv.theChat === TC_HON_DON) {
                if (rlv === 4) return 'Dị anh: Hỗn Độn Nguyên Anh';
                if (rlv === 5) return 'Hỗn Độn Khai Thiên hóa thần';
              }
            }
            return origTpc.apply(this, arguments);
          };
        });
      }
      var syncVoCauHonDonRealm = function (nv, realmEv, gradeEv) {
        if (!nv || (nv.theChat !== TC_VO_CAU && nv.theChat !== TC_HON_DON)) return;
        var isVc = nv.theChat === TC_VO_CAU, cgNow = Number(nv.canhGioi) || 0, pc = nv.phamChat || {};
        var g4 = (realmEv === 4 && gradeEv) ? gradeEv : Reflect.get(pc, 4);
        var g5 = (realmEv === 5 && gradeEv) ? gradeEv : Reflect.get(pc, 5);
        if (cgNow >= 4 && g4 === 'hoan_my' && !nv.diTuong) nv.diTuong = isVc ? 'vo_cau' : 'vo_sac';
        if (cgNow >= 5 && g5 === 'hoan_my') {
          var ycName = isVc ? 'Vô Cấu Quy Chân' : 'Hỗn Độn Khai Thiên';
          if (nv.yCanh !== ycName) nv.yCanh = ycName;
        }
      };
      tt.on('breakthrough', function (ev) {
        if (!ev || !ev.success) return;
        tt.game.modAction(MOD_ID, 'dh_them_kv_ht', { openPicker: true });
        var r = safe(function () { return TT.state().run; }, null), nv = r && r.nhanVat;
        if (!nv) return;
        syncVoCauHonDonRealm(nv, Number(ev.realm) || 0, ev.grade);
        if (ev.grade === 'hoan_my' && (nv.theChat === TC_VO_CAU || nv.theChat === TC_HON_DON)) {
          var isVc = nv.theChat === TC_VO_CAU;
          if (Number(ev.realm) === 4) toast('✨ Đột phá Hoàn Mỹ! Ngưng tụ ' + (isVc ? 'Vô Cấu Lưu Ly Anh' : 'Hỗn Độn Nguyên Anh') + '!');
          if (Number(ev.realm) === 5) toast('🌌 Ngộ đạo Hóa Thần! Chứng đắc [' + (isVc ? 'Vô Cấu Quy Chân' : 'Hỗn Độn Khai Thiên') + ' Hóa Thần]!');
        }
      });
                  tt.on('encounterEnd', function (ev) {
        if (!ev || ev.id !== 'ev.thach_dau') return;
        var rE = safe(function () { return TT.state().run; }, null), dE = getData(rE);
        if (dE && dE.challengingNpc && !(rE && rE.tran)) delete dE.challengingNpc;
      });
      tt.on('combatEnd', function (ev) {
        var r0 = safe(function () { return TT.state().run; }, null), d0 = getData(r0);
                if (d0.slayingDemon) {
          var sdInfo = d0.slayingDemon; delete d0.slayingDemon;
          var isWinDm = Boolean(ev && ev.result === 'win');
          var hdMod = TT.core && dhGet(TT.core, 'progress/heartDemon');
          var ctxDm = safe(function () { return TT.game.readCtx(); }, { run: r0, content: TT.content });
          if (r0 && r0.nhanVat) r0.nhanVat.slayDemonYear = Number(r0.nam) || 1000;
                    if (!sdInfo.laMa) {
            if (hdMod && typeof hdMod.slayDemonOutcome === 'function') safe(function () { hdMod.slayDemonOutcome(ctxDm, isWinDm); });
          } else if (r0 && r0.nhanVat) {
            r0.tamMa = undefined;
            var nvM = r0.nhanVat;
            if (isWinDm) {
              var tmGain = 5 + Math.min(5, Number(nvM.canhGioi) || 0);
              if (nvM.chiSo) { nvM.chiSo.tam_ma = (Number(nvM.chiSo.tam_ma) || 0) + tmGain; nvM.chiSo.than_thuc = (Number(nvM.chiSo.than_thuc) || 0) + 2; }
              nvM.thuongThe = 0; d0.maTamStack = Math.min(5, (Number(d0.maTamStack) || 0) + 1);
              toast('🩸 Thôn phệ Tâm Ma thành công! Giữ trọn & +' + tmGain + ' Tâm ma, +2 Thần thức, Ma Tâm đạt ' + d0.maTamStack + '/5 tầng!');
            } else {
              if (nvM.chiSo) nvM.chiSo.tam_ma = (Number(nvM.chiSo.tam_ma) || 0) + 8;
              nvM.thuongThe = Math.max(Number(nvM.thuongThe) || 0, 2);
              toast('💥 Thôn phệ thất bại, Tâm Ma phản phệ! +8 Tâm ma & trọng thương!');
            }
          }
        }
        if (d0.challengingNpc) {
          var ch = d0.challengingNpc; delete d0.challengingNpc;
          if (ev && ev.result === 'win') {
            if (!d0.beatenFirst) d0.beatenFirst = {};
            d0.beatenFirst[ch.key] = true; _CT_WIN_CACHE.sig = '';
            var rwLt = (ch.cg + 1) * 250;
            if (r0 && r0.nhanVat) r0.nhanVat.linhThach = (Number(r0.nhanVat.linhThach) || 0) + rwLt;
            if (r0 && Array.isArray(r0.dauMoc)) r0.dauMoc.push({ loai: 'ky_luc', tuoi: Math.floor((r0.nhanVat && r0.nhanVat.tuoi) || 18), ten: 'Khiêu chiến đánh bại [' + ch.ten + '], đoạt ngôi Đệ Nhất Bảng Phong Thần.', muc: 4 });
            toast('🏆 Đánh bại [' + ch.ten + ']! Soán ngôi Đệ Nhất thành công (+' + num(rwLt) + ' LT)!');
          } else toast('⚔ Bại dưới tay [' + ch.ten + '], hẹn ngày tái đấu!');
        }
        if (!ev || ev.result !== 'win') return;
        var r = r0, nv = r && r.nhanVat, d = d0, kvs = getKvList(r), pCg = Number(nv && nv.canhGioi) || 0, eCg = pCg;
        if (Array.isArray(ev.enemies) && ev.enemies.length) eCg = ev.enemies.reduce(function (m, e) { var def = e && TT.content && TT.content.enemies && TT.content.enemies.get(typeof e === 'string' ? e : e.id); return Math.max(m, Number((def && def.canh_gioi) || (e && e.canhGioi) || 0)); }, 0);
                var coMaBao = TB_IDS.some(function (id) { return isMaBaoEquipped(nv, id); }), tm = Number(nv && nv.chiSo && nv.chiSo.tam_ma) || 0;
        var laKetLieu = !ev.xuTri || ev.xuTri === 'ket_lieu';
        if (coMaBao) {
          if (laKetLieu) {
            d.khongGietNam = 0;
            if (nv && nv.chiSo) nv.chiSo.tam_ma = tm + 2;
               var expM = kvs.reduce(function (a, x) { return a * (x.expMul || 1); }, 1), gain = Math.round(Math.max(8, 12 + (eCg - pCg) * 6) * expM);
            tt.game.modAction(MOD_ID, 'dh_tich_luy_tb', { gain: gain });
            if (isMaBaoEquipped(nv, KIEM_ID) && !d.tb.kiem.lost && tm >= reqTamMaTb(d.tb.kiem.pham) && r && r.tran && r.tran.ta && r.tran.ta.khiHuyetToiDa) {
              var hPct = (6 + (d.tb.kiem.pham || 1) * 1.5) / 100;
              r.tran.ta.khiHuyet = Math.min(r.tran.ta.khiHuyetToiDa, Math.round((r.tran.ta.khiHuyet || 0) + r.tran.ta.khiHuyetToiDa * hPct));
            }
            if (isMaBaoEquipped(nv, CP_ID) && !d.tb.cp.lost && tm >= reqTamMaTb(d.tb.cp.pham) && nv) {
              var gap = eCg - pCg, tvGain = Math.max(4, Math.round((14 + pCg * 18) * (PHAM_MULT[d.tb.cp.pham] || 1) * (gap > 0 ? (1 + gap * 0.45) : Math.max(0.25, 1 + gap * 0.25))));
              nv.tuVi = (Number(nv.tuVi) || 0) + tvGain;
              toast('📖 Tử Viêm Ma Điển thôn phệ tu vi địch: +' + num(tvGain) + ' Tu vi!');
            }
          } else if (nv && nv.chiSo && tm > 0) {
            nv.chiSo.tam_ma = Math.max(0, tm - 3);
            toast('⚠ Không kết liễu địch! Ma bảo đói khát cắn nuốt -3 Tâm Ma!');
          }
          if (Math.random() < (laKetLieu ? 0.28 : 0.12)) {
            safe(function () {
              var ex = TT.core['world/exposure'], to = TT.core['combat/thu_oan'], ctx0 = { run: r, content: TT.content, world: TT.world };
              var site = ex && ex.exposureSite && ex.exposureSite(ctx0, r.viTri), fid = (site && site.faction) || Object.keys(r.thuOan || {})[0];
              if (fid && ex && ex.expose) ex.expose(ctx0, r.viTri, { faction: fid });
              var recFn = to && (to.recordHostility || to.ghiThu);
              if (fid && typeof recFn === 'function') { recFn(ctx0, fid, 3, 'ma_bao'); toast('📜 Ma khí bại lộ! Thế lực chính đạo đã phát lệnh TRUY NÃ toàn cõi!'); }
            });
          }
        }
        var healR = kvs.reduce(function (a, x) { return a + (x.postHeal || 0); }, 0);
        if (healR > 0 && r && r.tran && r.tran.ta && r.tran.ta.khiHuyetToiDa) r.tran.ta.khiHuyet = Math.min(r.tran.ta.khiHuyetToiDa, Math.round((r.tran.ta.khiHuyet || 0) + r.tran.ta.khiHuyetToiDa * healR));
        if (healR > 0 && r && r.nhanVat && r.nhanVat.thuongThe > 0 && Math.random() < Math.min(0.95, healR * 2.5)) r.nhanVat.thuongThe = Math.max(0, r.nhanVat.thuongThe - 1);
        if (kvs.some(function (x) { return x.maScale; }) && r && r.nhanVat && r.nhanVat.path === 'ta' && r.nhanVat.chiSo) r.nhanVat.chiSo.tam_ma = (Number(r.nhanVat.chiSo.tam_ma) || 0) + 2;
      });
            tt.on('craft', function (ev) { if (ev && ev.profession === 'luyen_dan' && getKvList().some(function (x) { return x.id === 'dan_thanh'; })) tt.game.modAction(MOD_ID, 'dh_dan_linh_ngo', { res: ev.result }); });
            var syncVoCauSpeed = function (r, nv) {
        if (!nv) return;
        var d = getData(r), oldAdd = Number(d.voCauBonus) || 0, ccM = TT.core && TT.core['character/character'];
        if (oldAdd) { nv.tucTue = Math.max(0, Math.round(((Number(nv.tucTue) || 0) - oldAdd) * 1e4) / 1e4); d.voCauBonus = 0; }
        var spdFn = ccM && (ccM.cultivationSpeed || ccM.tocDoTuLuyen);
        if (nv.theChat !== TC_VO_CAU || typeof spdFn !== 'function' || !TT.content) return;
        var cur = Number(spdFn(nv, TT.content)) || 0;
        var target = (nv.linhCan && nv.linhCan.pham === 'vo') ? 5.0 : 1.5;
        if (cur > 0 && Math.abs(cur - target) > 0.005) {
          var newAdd = Math.max(0, Math.round(((target / cur) * (1 + (Number(nv.tucTue) || 0)) - 1 - (Number(nv.tucTue) || 0)) * 1e4) / 1e4);
          if (newAdd > 0) { nv.tucTue = Math.round(((Number(nv.tucTue) || 0) + newAdd) * 1e4) / 1e4; d.voCauBonus = newAdd; }
        }
      };
                  var syncVoCauBinhCanhChuong = function (r, nv, kvs) {
        if (!nv) return;
        var list = kvs || getKvList(r), laVoCau = nv.theChat === TC_VO_CAU;
        var noBc = laVoCau || list.some(function (x) { return x.noBottleneck; });
        var noCh = laVoCau || list.some(function (x) { return x.noObstacle; });
        if (laVoCau && r) {
          if (!r.flags) r.flags = {};
          if (!r.flags.co_cong_phap) r.flags.co_cong_phap = true;
                              var dpM = dhGet(TT.core, 'progress/dot_pha'), srcKey = dpM && (typeof dpM.chanceSources === 'function' ? 'chanceSources' : (typeof dpM.nguonTiLe === 'function' ? 'nguonTiLe' : ''));
          if (dpM && srcKey && !window.__TD_VO_CAU_PATCHED) {
            window.__TD_VO_CAU_PATCHED = true; var origNt = dpM[srcKey];
            safe(function () {
              dpM[srcKey] = function (e, n, t) {
                var arr = origNt.apply(this, arguments), curNv = e && e.run && e.run.nhanVat;
                if (curNv && curNv.theChat === TC_VO_CAU && Array.isArray(arr)) {
                  arr = arr.filter(function (x) { return !x || String(x.ten || '').indexOf('Không linh căn') === -1; });
                  var sum = arr.reduce(function (a, x) { return a + (Number(x && x.gt) || 0); }, 0);
                  if (sum < 1) arr.push({ ma: 'vo_cau', ten: 'Vô Cấu Linh Thể (Phản phác quy chân)', gt: +(1 - sum).toFixed(4) });
                }
                return arr;
              };
            });
          }
        }
        var ccBc = dhGet(TT.core, 'character/character'), bcFn = ccBc && (ccBc.bottleneckThreshold || ccBc.binhCanhThreshold);
        if (noBc && typeof bcFn === 'function') {
          var need = Number(bcFn(nv)) || 0;
          if (need > 0 && (Number(nv.binhCanh) || 0) < need) nv.binhCanh = need;
          if (nv.canhGioi === 1 && (Number(nv.tieuCanhGioi) || 0) >= 3) nv.peakCleared = true;
        }
        if (noCh) {
          if (!Array.isArray(nv.obstacleRealms) || nv.obstacleRealms.length < 10) nv.obstacleRealms = new Array(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);
          if (nv.obstacle && !nv.pendingEnlightenment) nv.obstacle = undefined;
        }
      };
                  var prevSeed = '', prevLt = null, prevTm = null, prevSyncSig = '';
      tt.subscribe(function (st) {
        var r = st && st.run, nv = r && r.nhanVat; if (!nv || r.ketThuc) { prevLt = null; prevTm = null; prevSyncSig = ''; return; }
        var dIp = getData(r), ipMap = nv.intentPoints || {};
        if (!dIp.lastIntentPts) dIp.lastIntentPts = Object.assign({}, ipMap);
        var nhGainMsgs = new Array(), expMultNh = getKvList(r).reduce(function (a, x) { return a * (x.expMul || 1); }, 1);
        Object.keys(NH_PAIR).forEach(function (he) {
          var curIp = Number(ipMap[he]) || 0, oldIp = Number(dIp.lastIntentPts[he]) || 0;
          if (curIp > oldIp) {
            var addExp = Math.max(1, Math.round((curIp - oldIp) * 2 * expMultNh));
            NH_PAIR[he].forEach(function (k) {
              var o = dIp.tb[k];
              if (hasMaBao(nv, TB_ID_MAP[k]) && o && !o.lost && o.pham < 8 && o.exp < 100) {
                o.exp = Math.min(100, o.exp + addExp); nhGainMsgs.push(TB_TEN[k] + ' (+' + addExp + '% → ' + o.exp + '%)');
              }
            });
          }
          dIp.lastIntentPts[he] = curIp;
        });
        if (nhGainMsgs.length) toast('💠 Lĩnh ngộ Ý Cảnh cảm ứng: ' + nhGainMsgs.join(' · '));
        var sd = String(r.seed || '') + '_k' + (r.kiep || 1), kvs = getKvList(r), d = getData(r);
                var pc4 = (nv.phamChat && Reflect.get(nv.phamChat, 4)) || '', pc5 = (nv.phamChat && Reflect.get(nv.phamChat, 5)) || '';
        var syncSig = sd + '|' + (nv.canhGioi || 0) + '|' + (nv.tieuCanhGioi || 0) + '|' + (nv.theChat || '') + '|' + ((nv.linhCan && nv.linhCan.pham) || '') + '|' + pc4 + '|' + pc5 + '|' + (nv.tucTue || 0) + '|' + (nv.binhCanh || 0) + '|' + ((nv.obstacle && nv.obstacle.id) || '') + '|' + ((d.kvList && d.kvList.join(',')) || '');
        if (syncSig !== prevSyncSig) {
          prevSyncSig = syncSig;
          syncVoCauSpeed(r, nv);
          syncVoCauBinhCanhChuong(r, nv, kvs);
          syncVoCauHonDonRealm(nv);
        }
        var llIds = new Set((Array.isArray(nv.familiars) ? nv.familiars : new Array()).filter(function (f) { return f && f._dhLichLuyen; }).map(function (f) { return f.id; }));
        if (llIds.size) {
          if (nv.petSlot && llIds.has(nv.petSlot)) { nv.petSlot = null; toast('🔒 Ngự linh đang đi lịch luyện bên ngoài, hãy triệu hồi về trước khi xuất chiến!'); }
          if (Array.isArray(nv.familiarSlots) && nv.familiarSlots.some(function (id) { return llIds.has(id); })) { nv.familiarSlots = nv.familiarSlots.filter(function (id) { return !llIds.has(id); }); toast('🔒 Ngự linh đang đi lịch luyện bên ngoài, hãy triệu hồi về trước khi xuất chiến!'); }
        }

        var curLt = Number(nv.linhThach) || 0, curTm = Number(nv.chiSo && nv.chiSo.tam_ma) || 0;
        if (sd !== prevSeed || prevLt === null) { prevSeed = sd; prevLt = curLt; prevTm = curTm; return; }
        var ltM = kvs.reduce(function (a, x) { return a * (x.ltMul || 1); }, 1);
        if (ltM > 1 && curLt > prevLt) { var addLt = Math.round((curLt - prevLt) * (ltM - 1)); if (addLt > 0) { nv.linhThach = curLt + addLt; curLt = nv.linhThach; } }
        var antiTm = Math.min(0.8, kvs.reduce(function (a, x) { return a + (x.antiTamMa || 0); }, 0));
        if (antiTm > 0 && nv.chiSo && curTm > prevTm) { var cutTm = Math.floor((curTm - prevTm) * antiTm); if (cutTm > 0) { nv.chiSo.tam_ma = Math.max(0, curTm - cutTm); curTm = nv.chiSo.tam_ma; } }
                var fl = r.flags || {};
        if (fl.dh_kn_bia_da && !d.knBiaDaDone) { d.knBiaDaDone = true; tt.game.modAction(MOD_ID, 'dh_them_kv_ht', {}); }
        if (fl.dh_kn_thien_co && !d.knThienCoDone) { d.knThienCoDone = true; tt.game.modAction(MOD_ID, 'dh_them_kv_ht', {}); }
                if (fl.dh_kn_nghich_thien && !d.knNghichThienDone) {
          d.knNghichThienDone = true;
          if (nv.chiSo) { nv.chiSo.dao_tam = (Number(nv.chiSo.dao_tam) || 0) + 2; nv.chiSo.khi_van = (Number(nv.chiSo.khi_van) || 0) + 2; }
          toast('✨ Lão Giả Thiên Cơ tán thưởng: Đạo tâm +2, Khí vận +2 vĩnh viễn!');
        }
        ['kiem', 'giap', 'cp'].forEach(function (ck) {
          var fk = 'dh_caro_' + ck, dk = 'caroDone_' + ck;
          if (fl[fk] && !d[dk]) { d[dk] = true; setTimeout(function () { moMiniGameCaro(ck); }, 180); }
        });
        prevLt = curLt; prevTm = curTm;
      });
      tt.on('timePass', function () {
        var r = safe(function () { return TT.state().run; }, null), nv = r && r.nhanVat, kvs = getKvList(r), d = getData(r); if (!nv) return;
                if (r.tran && Array.isArray(r.tran.dich)) {
          var hCur = Number(r.tran.hiep) || 1;
          if (hCur === 1 && !r.tran._dhInit) {
            r.tran._dhInit = true;
            if (kvs.some(function (x) { return x.thienUy; })) { r.tran.dich.forEach(function (u) { if (u && u.khiHuyet > 0) { u.khiHuyet = Math.max(1, Math.round(u.khiHuyet * 0.85)); u.linhLuc = Math.max(0, (u.linhLuc || 0) - 1); } }); toast('⚡ Thiên Uy bộc phát! Phe địch -15% HP & -1 Linh lực!'); }
            var sac = kvs.reduce(function (a, x) { return a + (x.bloodSacrifice || 0); }, 0);
            if (sac > 0 && r.tran.ta && r.tran.ta.khiHuyet > 1) r.tran.ta.khiHuyet = Math.max(1, Math.round(r.tran.ta.khiHuyet * (1 - sac)));
          }
          if (r.tran._dhLastHiep !== hCur) {
            r.tran._dhLastHiep = hCur;
            var dot = kvs.reduce(function (a, x) { return a + (x.poisonDot || 0); }, 0);
            if (dot > 0) r.tran.dich.forEach(function (u) { if (u && u.khiHuyet > 1) u.khiHuyet = Math.max(1, Math.round(u.khiHuyet * (1 - dot))); });
                        var reg = kvs.reduce(function (a, x) { return a + (x.combatRegen || 0); }, 0);
            if (reg > 0 && r.tran.ta && r.tran.ta.khiHuyet > 0 && r.tran.ta.khiHuyetToiDa && r.tran.ta.khiHuyet < r.tran.ta.khiHuyetToiDa * 0.65) r.tran.ta.khiHuyet = Math.min(r.tran.ta.khiHuyetToiDa, Math.round(r.tran.ta.khiHuyet + r.tran.ta.khiHuyetToiDa * reg));
            if (nv.theChat === TC_VO_CAU && r.tran.ta && r.tran.ta.khiHuyet > 0 && r.tran.ta.khiHuyetToiDa) r.tran.ta.khiHuyet = Math.min(r.tran.ta.khiHuyetToiDa, Math.round(r.tran.ta.khiHuyet + r.tran.ta.khiHuyetToiDa * 0.03));
            if (nv.theChat === TC_HON_DON && r.tran.ta && r.tran.ta.khiHuyetToiDa && Math.random() < 0.3) r.tran.ta.thuon = (Number(r.tran.ta.thuon) || 0) + Math.max(5, Math.round(r.tran.ta.khiHuyetToiDa * 0.03));
            if (r.tran._dhPtTurns > 0) {
              r.tran._dhPtTurns -= 1;
              var ptId = r.tran._dhPtId, lvPt = r.tran._dhPtLv || 1, taU = r.tran.ta;
              var foe = r.tran.dich.find(function (u) { return u && u.khiHuyet > 0; });
              if (ptId === 'kiem_ton' && foe) { var stK = Math.max(25, Math.round((taU.khiHuyetToiDa || 120) * (0.14 + lvPt * 0.04))); foe.khiHuyet = Math.max(1, foe.khiHuyet - stK); toast('⚔ Kiếm Tôn Pháp Tướng trảm ra ' + num(stK) + ' ST chuẩn!'); }
              else if (ptId === 'ma_than' && foe && taU) { var hut = Math.max(20, Math.round((foe.khiHuyetToiDa || 100) * (0.06 + lvPt * 0.015))); foe.khiHuyet = Math.max(1, foe.khiHuyet - hut); taU.khiHuyet = Math.min(taU.khiHuyetToiDa || 120, (taU.khiHuyet || 0) + hut); toast('🩸 Ma Thần Pháp Tướng thôn phệ ' + num(hut) + ' khí huyết!'); }
              else if (ptId === 'thanh_lien' && taU) { var hoi = Math.max(20, Math.round((taU.khiHuyetToiDa || 120) * (0.08 + lvPt * 0.02))); taU.khiHuyet = Math.min(taU.khiHuyetToiDa || 120, (taU.khiHuyet || 0) + hoi); taU.linhLuc = (taU.linhLuc || 0) + 1; toast('🌿 Thanh Liên Pháp Tướng hồi ' + num(hoi) + ' HP & +1 Linh lực!'); }
              else if (ptId === 'loi_de') { var stL = Math.max(20, Math.round((taU.khiHuyetToiDa || 120) * (0.1 + lvPt * 0.03))); r.tran.dich.forEach(function (u) { if (u && u.khiHuyet > 1) u.khiHuyet = Math.max(1, u.khiHuyet - stL); }); if (foe) foe.linhLuc = Math.max(0, (foe.linhLuc || 0) - 1); toast('⚡ Lôi Đế Pháp Tướng giáng ' + num(stL) + ' thiên lôi toàn sân!'); }
            }
          }
        }
                        var yr = Math.floor(r.nam || 1000);
        if (d.dongPhu) delete d.dongPhu;
        if (d.lastTuLinhYear !== yr) {
          var buocNam = Math.max(1, yr - (typeof d.lastTuLinhYear === 'number' ? d.lastTuLinhYear : yr - 1));
          d.lastTuLinhYear = yr;
          var mpTl = TT.content && TT.content.items;
          Object.keys(r.noiChon || {}).forEach(function (sl) {
            var nc = Reflect.get(r.noiChon, sl), dp = nc && nc.chuNhan === 'nguoi_choi' && nc.dongPhu;
            if (!dp || !mpTl) return;
            var candIds = new Array(dp.tranNhan, dp.nhan, dp.array, nc.tranNhan).filter(function (x) { return typeof x === 'string'; });
            if (dp.tranNhan && typeof dp.tranNhan === 'object') candIds.push(dp.tranNhan.item || dp.tranNhan.id || '');
            var tlItem = candIds.map(function (id) { return mpTl.get(id); }).find(function (it) { return it && (it.loai === 'tran_ban' || /tu_linh|tụ linh/i.test((it.id || '') + ' ' + (it.ten || ''))); });
            if (!tlItem) return;
            var pm = Math.max(1, Number(tlItem.pham_cap) || 1), maxCap = +(1.2 + pm * 0.7).toFixed(2);
            var curTl = Number(dp._tuLinhTichLuy) || 0, addTl = +(0.08 * pm * buocNam).toFixed(2);
            if (curTl < maxCap) {
              dp._tuLinhTichLuy = Math.min(maxCap, +(curTl + addTl).toFixed(2));
              if (r.viTri === sl) toast('🌀 [' + tlItem.ten + '] tại Trận Nhãn tụ linh +' + addTl + ' (Linh khí tích tụ: +' + dp._tuLinhTichLuy + '/' + maxCap + ')!');
            }
          });
        }
        if (kvs.some(function (x) { return x.id === 'ma_than'; }) && TB_IDS.some(function (id) { return !hasMaBao(nv, id); })) tt.game.modAction(MOD_ID, 'dh_nhan_ma_bao', { all: true });
                if (hasMaBao(nv, CHAU_ID) && !d.tb.chau.lost && d.lastChauYear !== yr) {
          d.lastChauYear = yr;
          var pChau = d.tb.chau.pham || 1, pctTv = 0.08 + pChau * 0.035;
          var tvGain = Math.max(15, Math.round((Number(nv.tuVi) || 0) * pctTv));
          nv.tuVi = (Number(nv.tuVi) || 0) + tvGain;
          if (nv.chiSo) nv.chiSo.khi_van = Math.max(0, (Number(nv.chiSo.khi_van) || 0) - 1);
          if (d.tb.chau.exp < 100) d.tb.chau.exp = Math.min(100, (d.tb.chau.exp || 0) + 15);
          var mpC = TT.content && TT.content.items, bagC = nv.tuiDo || {}, maxDanP = Math.min(7, pChau + 1);
          var danThap = mpC ? Object.keys(bagC).filter(function (id) { var it = bagC[id] > 0 && mpC.get(id); return it && it.loai === 'dan_duoc' && (it.pham_cap || 1) < maxDanP; }).sort(function (a, b) { return (mpC.get(a).pham_cap || 1) - (mpC.get(b).pham_cap || 1); })[0] : '';
          var msgChau = '🔮 Thiên Nghịch Châu: +' + num(tvGain) + ' Tu vi, +15% linh tính (-1 Khí vận)';
          if (danThap) {
            var dIt = mpC.get(danThap), nextDan = Array.from(mpC.values()).find(function (x) { return x && x.loai === 'dan_duoc' && (x.pham_cap || 1) === (dIt.pham_cap || 1) + 1; });
            if (nextDan) { bagC[danThap]--; if (bagC[danThap] <= 0) delete bagC[danThap]; bagC[nextDan.id] = (bagC[nextDan.id] || 0) + 1; msgChau += ' & thúc chín [' + dIt.ten + '] → [' + nextDan.ten + ']!'; }
          }
          toast(msgChau);
        }
                       if (d.lastMaYear !== yr) {
          var stepY = Math.max(1, yr - (typeof d.lastMaYear === 'number' ? d.lastMaYear : yr - 1)); d.lastMaYear = yr;
          if (TB_IDS.some(function (id) { return isMaBaoEquipped(nv, id); })) {
            d.khongGietNam = (Number(d.khongGietNam) || 0) + stepY;
            if (d.khongGietNam > 3 && nv.chiSo && (Number(nv.chiSo.tam_ma) || 0) > 0) {
              var tmMat = Math.min(Number(nv.chiSo.tam_ma) || 0, stepY);
              nv.chiSo.tam_ma = Math.max(0, (Number(nv.chiSo.tam_ma) || 0) - tmMat);
              toast('🩸 Ma Bảo khát hồn (' + d.khongGietNam + ' năm chưa thấy máu): Hao tán -' + tmMat + ' Tâm Ma.');
            }
          } else d.khongGietNam = 0;
        }
                if (d.autoNguLinh && d.lastAutoPetYear !== yr) {
          d.lastAutoPetYear = yr;
          var ctxP = safe(function () { return TT.game.readCtx(); }, { run: r, content: TT.content });
                    var ritM = dhGet(TT.core, 'familiar/ritual') || dhGet(TT.core, 'familiar/index'), famM = dhGet(TT.core, 'familiar/familiar');
          var bagP = nv.tuiDo || {}, itMp = TT.content && TT.content.items;
          if (ritM && typeof ritM.completeDueRituals === 'function' && Array.isArray(nv.rituals) && nv.rituals.some(function (x) { return x && x.doneAt <= (r.nam || 1000); })) {
            safe(function () { ritM.completeDueRituals(ctxP); }); ghiNhatKyLt(r, '🥚 Auto thu hoạch hoàn tất nghi thức Ấp · Luyện trong lò!');
          }
          if (ritM && typeof ritM.startRitual === 'function' && itMp) {
            var maxRit = typeof ritM.ritualMax === 'function' ? ritM.ritualMax(nv) : 3;
            var eggs = Object.keys(bagP).filter(function (k) { var df = itMp.get && itMp.get(k); return dhGet(bagP, k) > 0 && df && df.loai === 'trung_thu'; }).sort(function (a, b) { return ((itMp.get(b) && itMp.get(b).pham_cap) || 1) - ((itMp.get(a) && itMp.get(a).pham_cap) || 1); });
            while (eggs.length && (Array.isArray(nv.rituals) ? nv.rituals.length : 0) < maxRit) {
              var eid = eggs.shift(), eDef = itMp.get(eid), qE = Number(dhGet(bagP, eid)) || 0;
              if (qE <= 0) continue;
              var err1 = ritM.startRitual(ctxP, 'nghi_thuc.ap_linh_thu', { main: eid, aux: new Array() });
              var err2 = err1 ? ritM.startRitual(ctxP, 'nghi_thuc.ap_thu', { main: eid, aux: new Array() }) : '';
              if (!err1 || !err2) { ghiNhatKyLt(r, '🥚 Auto bỏ [' + ((eDef && eDef.ten) || eid) + '] vào lò ' + (!err1 ? 'Ấp linh thú.' : 'Ấp thú.')); if (qE > 1) eggs.unshift(eid); }
            }
          }
          var fams = Array.isArray(nv.familiars) ? nv.familiars : new Array();
          fams.forEach(function (f) {
            if (!f) return;
            var inj = famM && typeof famM.injuryLevel === 'function' ? famM.injuryLevel(f) : ((f.injury && f.injury.level) || 0);
            if (inj > 0 && famM && typeof famM.treatFamiliar === 'function' && itMp) {
              var trId = Object.keys(bagP).find(function (k) { return dhGet(bagP, k) > 0 && (!famM.isTreatItem || famM.isTreatItem(itMp, f, k)); });
              if (trId) { safe(function () { famM.treatFamiliar(ctxP, f, trId, 0); }); ghiNhatKyLt(r, '💊 Auto trị thương cho ' + tenLinhThu(f) + '.'); }
            }
                 if (itMp) {
              var fdId = Object.keys(bagP).find(function (k) { var df = itMp.get && itMp.get(k); return dhGet(bagP, k) > 0 && df && (df.cho_an || k.indexOf('item.yeu_dan_') === 0); });
              if (fdId) { var qF = Number(dhGet(bagP, fdId)) || 0; if (qF <= 1) delete bagP[fdId]; else bagP[fdId] = qF - 1; f.exp = (Number(f.exp) || 0) + 60; if (f.kind === 'linh_thu') f.bond = Math.min(100, (Number(f.bond) || 0) + 3); ghiNhatKyLt(r, '🍖 ' + tenLinhThu(f) + ' tự ăn [' + ((itMp.get(fdId) && itMp.get(fdId).ten) || fdId) + '] (+60 tu vi).'); }
            }
            var upEvs = dongBoCanhGioiLt(r, f);
            if (upEvs.length) ghiNhatKyLt(r, '✨ ' + tenLinhThu(f) + ' tự tu luyện ' + upEvs.join(', ') + '.');
          });
        }
        if (d.lastLlPetYear !== yr) {
          d.lastLlPetYear = yr;
          (Array.isArray(nv.familiars) ? nv.familiars : new Array()).forEach(function (f) { if (f && f._dhLichLuyen) lichLuyenNguLinh(r, f); });
        }
        if (kvs.some(function (x) { return x.id === 'tai_than'; }) && d.lastTaiThanYear !== yr) { var soN = Math.max(1, yr - (typeof d.lastTaiThanYear === 'number' ? d.lastTaiThanYear : yr - 1)); d.lastTaiThanYear = yr; var ltM = kvs.reduce(function (a, x) { return a * (x.ltMul || 1); }, 1), lt = Math.round((new Array(300, 800, 2000, 4500, 9000, 15000).slice(Math.min(5, Number(nv.canhGioi) || 0)).shift() || 300) * soN * ltM); nv.linhThach = (Number(nv.linhThach) || 0) + lt; toast('💰 Tài Thần Giáng Thế: +' + num(lt) + ' LT!'); }
        var pos = String(r.viTri || '') + '_' + Math.floor((r.nam || 0) * 12), rate = kvs.reduce(function (m, x) { return Math.max(m, x.kyNgoRate || (x.kyNgo ? 0.35 : 0)); }, 0);
        if (!r.tran && pos !== d.lastPos) {
          d.lastPos = pos;
          var encId = String((r.active && r.active.id) || (r.nodes && r.nodes[r.viTri] && r.nodes[r.viTri].encounter) || '');
                    var laSkMa = nv.path === 'ta' || (Number(nv.chiSo && nv.chiSo.tam_ma) || 0) >= 15 || /ma_|huyet|quy_|thi_|doc_|hop_hoan|ta_/.test(encId);
          if (laSkMa && TB_IDS.some(function (id) { return !hasMaBao(nv, id); }) && Math.random() < (encId ? 0.04 : 0.012)) tt.game.modAction(MOD_ID, 'dh_nhan_ma_bao', {});
          if (kvs.length < 10 && Math.random() < 0.08) tt.game.modAction(MOD_ID, 'dh_them_kv_ht', {});
          if (rate > 0 && Math.random() < rate && TT.content && TT.content.items) { var cg = Math.min(5, Number(nv.canhGioi) || 0), pool = Array.from(TT.content.items.values()).filter(function (it) { return it && !TB_SET.has(it.id) && ['dan_duoc', 'nguyen_lieu', 'phu_luc', 'phap_khi', 'cong_phap'].indexOf(it.loai) !== -1 && (it.pham_cap || 1) >= Math.max(1, cg) && (it.pham_cap || 1) <= Math.min(6, cg + 2); }); if (pool.length) { var pk = pool[Math.floor(Math.random() * pool.length)]; nv.tuiDo[pk.id] = (nv.tuiDo[pk.id] || 0) + 1; toast('✦ Khí vận cảm ứng! Nhặt được [' + pk.ten + ']!'); } }
        }
      });
        var initUiObserver = function () {
        if (!document.body) { setTimeout(initUiObserver, 150); return; }
        if (window.__TD_DH_UI_OBS) return;
        window.__TD_DH_UI_OBS = true;
        var dhObsTimer = null, isHdLcOn = function (skip) {
          return Array.from(document.querySelectorAll('button, [role="button"], .selected, .active')).some(function (x) {
            return x !== skip && (x.textContent || '').indexOf('Hỗn Độn linh căn') !== -1 && (x.getAttribute('aria-pressed') === 'true' || x.classList.contains('active') || x.classList.contains('selected'));
          });
                }, taoLoiBinhNhiCan = function (r) {
          var nv = r.nhanVat || {}, kvs = getKvList(r);
          var tenKv = (kvs[0] && kvs[0].ten) || 'Phàm Mệnh', isVoCau = nv.theChat === TC_VO_CAU;
          var isVoLc = nv.linhCan && nv.linhCan.pham === 'vo', isHonDon = isHonDonLc(nv.linhCan) && nv.theChat === TC_HON_DON;
          var isMaThan = kvs.some(function (x) { return x.id === 'ma_than'; }) || TB_IDS.every(function (id) { return hasMaBao(nv, id); });
          var isTuNhien = kvs.some(function (x) { return x.id === 'dao_tu_nhien'; });
          var isThienMenh = kvs.some(function (x) { return x.id === 'thien_menh'; });
          var datList = THANH_TUU_LIST.filter(function (t) { return safe(function () { return t.check(r); }, false); });
          var moDau = '';
          if (isVoCau && isVoLc) {
            moDau = 'Lọt lòng đã dẫn động tử khí đông lai, lưu ly giáng thế, gánh trên vai bao nỗi trông mong của thế nhân. Nào ngờ mười hai tuổi trắc linh lại là Vô Linh Căn — từ đỉnh cao kỳ vọng rơi thẳng xuống vực sâu chê cười. Thế nhân chỉ biết đo lòng trời bằng một viên đá trắc linh, nào hay đại đạo chí giản, không có linh căn lại dung nạp được cả thiên địa! Thân bất nhiễm bụi trần, tu hành không gặp bình cảnh, bước đi không vướng tâm ma.';
          } else if (isHonDon) {
            moDau = 'Ngày ngươi lọt lòng, thái sơ hỗn mang phá giới nhi xuất, ngũ hành cửu sắc quán triệt thiên khung khiến chư thiên chấn động! Mười hai tuổi khai mở kinh mạch 11×11, mang trên vai Hỗn Độn Chi Thể nghịch thiên, cả một đời lấy thân phàm dung nạp vạn đạo, lấy cô độc làm lò rèn, bước qua muôn trùng kiếp nạn của trời đất.';
          } else if (isMaThan) {
            moDau = 'Huyết nguyệt hoành không từ thuở khai sinh, vạn ma triều bái trong đêm tối. Mười hai tuổi bước chân lên tiên lộ, ngươi không cầu chính đạo dung thứ, chỉ lấy máu chư thiên tế cho Tam Ma Bảo, lấy tâm ma làm lửa đốt cháy thần hồn — nếu trời đã định ngươi là Ma, vậy thì nghịch thiên mà đi, giết ra một con đường độc tôn!';
          } else if (isTuNhien) {
            moDau = 'Tử khí tràn đầy cửu tiêu, thanh liên mọc lên từ hư không ngày ngươi chào đời. Mười hai tuổi nhập đạo, người khác cả đời chật vật húc đầu vào vách bình cảnh, còn ngươi nước chảy thành sông, đạo pháp tự nhiên — không vướng đạo chướng, chẳng nhiễm trần ai, tiêu dao tự tại giữa muôn trùng gió sương.';
          } else if (isThienMenh) {
            moDau = 'Lọt lòng đã có tử khí đông lai ba vạn dặm, kim liên nở rộ giữa hư không, mang trên vai mệnh cách Thiên Mệnh Chi Tử được vạn dân kỳ vọng. Mười hai tuổi bước vào tu chân giới, đi đường gặp kỳ trân, đối địch có Thiên Uy hộ đạo — cả một đời rực rỡ như ánh dương, nhưng tận sâu trong mắt vẫn là nỗi cô độc của kẻ đứng trên đỉnh cao.';
          } else {
            moDau = 'Mười hai tuổi rời thôn bước chân lên tiên lộ, mang trên mình mệnh cách [' + tenKv + ']. Không có chỗ dựa vững chắc, giữa chốn tu chân giới cá lớn nuốt cá bé này, ngươi một mình độc hành qua sương gió, tự tay viết nên nhân quả của chính mình.';
          }
          var ketThuc = '';
          if (datList.length) {
            var topTt = datList[datList.length - 1];
            var dsTen = datList.map(function (x) { return x.ten; }).join(', ');
            ketThuc = 'Một đời chứng đắc ' + datList.length + ' dấu ấn đại đạo (' + dsTen + '). ' + (topTt.loiBinh || 'Ngoảnh đầu nhìn lại, những kẻ từng quay lưng với ngươi năm xưa đều đã hóa thành tro bụi, chỉ còn tên ngươi khắc sâu vào thiên địa!');
          } else {
            ketThuc = 'Ngoảnh đầu nhìn lại một kiếp phù du, công tội thị phi đều đã theo gió bay xa — kiếp này tuy khép lại, nhưng chấp niệm trường sinh vẫn chưa từng tắt!';
          }
          return { title: '📜 LỜI BÌNH ĐỘC HÀNH · MỆNH CÁCH [' + tenKv.toUpperCase() + ']', body: moDau + '\n\n' + ketThuc };
        }, capNhatUiGoc = function () {
          dhObsTimer = null;
          var r = safe(function () { return TT.state().run; }, null);
          if (r && r.ketThuc && r.nhanVat && !document.getElementById('td-dh-nhi-can-summary')) {
            var btnLh = Array.from(document.getElementsByTagName('button')).find(function (b) { return b.textContent && b.textContent.trim() === 'Luân hồi'; });
            if (btnLh && btnLh.parentElement && btnLh.parentElement.parentElement) {
              var lb = taoLoiBinhNhiCan(r);
              var boxLb = el('div', 'margin:10px 0;padding:11px 13px;background:linear-gradient(180deg,rgba(15,41,46,.96),rgba(9,30,34,.98));border:1.5px solid #2dd4bf;border-left:4px solid #fbbf24;border-radius:8px;color:#ccfbf1;font-family:"Noto Serif",Georgia,serif;display:grid;gap:6px;text-align:left;box-shadow:0 4px 16px rgba(0,0,0,.45);');
              boxLb.id = 'td-dh-nhi-can-summary';
              boxLb.append(el('div', 'font-weight:700;font-size:12px;color:#fef08a;letter-spacing:.4px;', lb.title), el('div', 'font-size:11.5px;line-height:1.55;font-style:italic;white-space:pre-line;color:#e0f2fe;', '“' + lb.body + '”'));
              btnLh.parentElement.parentElement.insertBefore(boxLb, btnLh.parentElement);
            }
          }
          if (!r || !r.nhanVat) {
            document.querySelectorAll('button, [role="button"]').forEach(function (btnEl) {
              if ((btnEl.textContent || '').indexOf('Hỗn Độn Thần Thể') !== -1) {
                var ok = isHdLcOn(btnEl); btnEl.style.opacity = ok ? '1' : '0.45';
                if (!ok && !btnEl.dataset.dhLockHd) { btnEl.dataset.dhLockHd = '1'; btnEl.addEventListener('click', function (ev) { if (!isHdLcOn(btnEl)) { ev.stopImmediatePropagation(); ev.preventDefault(); toast('🔒 Cần chọn Hỗn Độn linh căn trước mới mở khóa Hỗn Độn Thần Thể!'); } }, true); }
              }
            });
            return;
          }
                    var kvs = getKvList(r), kv = kvs[0] || getKv(r), tr = KV_TIER[kv.tier] || KV_TIER.thanh;
          var winners = getCachedWinners(r), winMap = {};
          winners.forEach(function (w) { if (w && w.ten) winMap[w.ten] = w; });
                              var meWin = winners.find(function (w) { return w && w.isMe; }), eqTt = getEquippedTitleObj(r);
          var isSupreme = Boolean(eqTt && eqTt.id === 'tt_duy_nga') || (!CFG.equipTitle && laNguoiManhNhatToanCoi(r));
          var meBadges = eqTt ? new Array({ label: eqTt.ten, loai: eqTt.cat === 'huong' ? 'huong' : 'quoc' }) : (CFG.equipTitle === 'none' ? new Array() : (meWin && meWin.titles && meWin.titles.length ? meWin.titles.slice(0, 1) : new Array()));
          var applyFrameToNode = function (txtNode, tenStr, badges, huongId, isMain, frameId, sup) {
            var host = txtNode && txtNode.parentElement, par = host && host.parentElement;
            if (!par || host.closest('.td-dh-name-frame, #td-dh-win, #td-dh-dev, #td-dh-di-tuong, #td-dh-caro')) return;
            var b1 = Array.isArray(badges) && badges.length ? [badges[0]] : [];
            var olds = par.querySelectorAll('#' + frameId);
            if (!b1.length) { olds.forEach(function (x) { x.remove(); }); host.style.display = ''; return; }
            var sig = tenStr + '|' + b1[0].label + '|' + (sup ? '1' : '0');
            if (olds.length === 1 && olds[0].dataset.dhSig === sig) { host.style.display = 'none'; return; }
            olds.forEach(function (x) { x.remove(); });
            var fr = taoKhungTenDanhHieu(tenStr, b1, huongId, isMain, sup); fr.id = frameId; fr.classList.add('td-dh-name-frame'); fr.dataset.dhSig = sig;
            host.style.display = 'none'; par.insertBefore(fr, host);
          };
                     mountFab();
          var dockEl = document.getElementById('td-mod-dock'), fabDh = document.getElementById('td-dh-fab');
          if (dockEl && fabDh && dockEl.style.opacity === '0.45') fabDh.style.display = 'none';
          if (document.getElementById('td-tt-quanchien') || document.getElementById('td-tt-thiet-trieu') || document.getElementById('td-tt-xuat-chinh') || document.getElementById('td-tt-fx-overlay')) return;
          if (WIN && document.body.contains(WIN) && !window.__TD_DH_FORCE_UI) return;
          window.__TD_DH_FORCE_UI = false;
                              var scanRoot = document.getElementById('root') || document.querySelector('main') || document.body;
          var wFilter = { acceptNode: function (nd) { var p = nd.parentElement, tg = p && p.tagName; return (!p || tg === 'SCRIPT' || tg === 'STYLE' || tg === 'SVG' || p.closest('.td-dh-name-frame, #td-dh-win, #td-dh-dev, #td-dh-di-tuong, #td-dh-caro, #td-tt-win, #td-tt-dev')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } };
          var wAll = document.createTreeWalker(scanRoot, NodeFilter.SHOW_TEXT, wFilter, false), tn = null, didMain = false;
          while ((tn = wAll.nextNode())) {
            var tv = (tn.nodeValue || '').trim(); if (!tv) continue;
            var hostEl = tn.parentElement;
            if (!didMain && r.nhanVat.ten && tv === r.nhanVat.ten && !hostEl.closest('button, p, li')) {
              didMain = true; applyFrameToNode(tn, r.nhanVat.ten, meBadges, xacDinhHuongTuSi(r.nhanVat), true, 'td-dh-main-frame', isSupreme);
            } else if (winMap[tv]) {
              var boxNpc = hostEl.parentElement && hostEl.parentElement.parentElement;
              if (boxNpc && (boxNpc.textContent || '').indexOf('Cảnh giới') !== -1) applyFrameToNode(tn, tv, winMap[tv].titles.slice(0, 1), winMap[tv].huong, false, 'td-dh-npc-frame-' + tv.replace(/\s+/g, '_'), false);
            }
          }
                 var boxBc = document.querySelector('.tran-bo-chay-lua-chon');
          if (boxBc && kvs.some(function (x) { return x.thienUy; }) && !document.getElementById('td-dh-thien-uy-btn')) {
            var bUy = el('button', 'width:100%;padding:9px 10px;margin-bottom:6px;background:linear-gradient(90deg,#0f766e,#115e59);color:#fef08a;border:1.5px solid #2dd4bf;border-radius:5px;font-weight:700;font-size:12px;text-align:left;cursor:pointer;', '⚡ Phóng thích Thiên Uy: Uy áp kinh thiên, chấn nhiếp kẻ địch tự lui (100%)');
            bUy.id = 'td-dh-thien-uy-btn'; bUy.type = 'button'; bUy.className = 'nut-phu';
            bUy.onclick = function () { tt.game.modAction(MOD_ID, 'dh_thien_uy', {}); };
            boxBc.insertBefore(bUy, boxBc.firstChild);
          }
                   var rootSheet = document.getElementById('root') || document.querySelector('main') || document.body;
          if (r.nhanVat.ten && (rootSheet.textContent || '').indexOf(r.nhanVat.ten) !== -1 && (rootSheet.textContent || '').indexOf('Thể chất') !== -1) {
            var walker = document.createTreeWalker(rootSheet, NodeFilter.SHOW_TEXT, null, false), node = null, rowTc = null;
            var laVoCau = r.nhanVat.theChat === TC_VO_CAU, laVoCauVoLc = laVoCau && r.nhanVat.linhCan && r.nhanVat.linhCan.pham === 'vo';

            while ((node = walker.nextNode())) {
              var txtN = (node.nodeValue || '').trim();
              if (laVoCauVoLc && txtN.indexOf('×0,5') !== -1 && node.parentElement && node.parentElement.parentElement && (node.parentElement.parentElement.textContent || '').indexOf('Vô linh căn') !== -1) {
                node.nodeValue = node.nodeValue.replace('×0,5', '×5 (Vô Cấu)');
              }
              if (laVoCau && txtN.indexOf('Kháng hiệu ứng 15%') === 0 && node.parentElement && node.parentElement.parentElement && !node.parentElement.parentElement.querySelector('.td-dh-vocau-tip')) {
                var tipVc = el('div', 'margin-top:6px;padding-top:6px;border-top:1px dashed #2dd4bf;color:#5eead4;font-size:11.5px;line-height:1.45;', '✦ Đặc tính Vô Cấu: Tốc độ tu luyện đạt 150% (500% khi Vô Linh Căn), tự xung kích Luyện Khí không cần công pháp, miễn nhiễm bình cảnh & đạo chướng, linh lực +20%, đột phá +10%, kháng tâm ma +20%.');
                tipVc.className = 'td-dh-vocau-tip'; node.parentElement.parentElement.appendChild(tipVc);
              }
              if (txtN === 'Thể chất') {
                var p = node.parentElement;
                while (p && p !== rootSheet && p.children.length < 2) p = p.parentElement;
                if (p && p !== rootSheet && p.children.length === 2 && (p.textContent || '').indexOf('Linh căn') === -1) { rowTc = p; break; }
              }
            }
            if (rowTc && rowTc.parentElement) {
              ensureKvFxCss();
              var rowKv = document.getElementById('td-dh-kv-row');
              if (!rowKv || rowKv.parentElement !== rowTc.parentElement) {
                if (rowKv) rowKv.remove();
                rowKv = rowTc.cloneNode(true); rowKv.id = 'td-dh-kv-row';
                rowTc.parentElement.insertBefore(rowKv, rowTc);
              }
              rowKv.className = (rowTc.className ? rowTc.className + ' ' : '') + (tr.cls || '');
              rowKv.style.cssText = 'cursor:pointer;padding:5px 8px;margin:4px 0;border-radius:6px;border:1.5px solid ' + tr.vien + ';border-left:4px solid ' + tr.vien + ';background:' + tr.nen + ';' + (tr.bong ? 'box-shadow:' + tr.bong + ';' : '');
              var c0 = rowKv.firstElementChild, c1 = rowKv.lastElementChild;
              if (c0) { c0.textContent = 'Tiên thiên khí vận'; c0.style.color = tr.sub || '#f8fafc'; c0.style.fontWeight = '600'; c0.style.textShadow = '0 1px 2px rgba(0,0,0,.75)'; }
              if (c1 && c1 !== c0) { c1.textContent = '✦ ' + kv.ten; c1.className = tr.txtCls || ''; c1.style.color = tr.mau; c1.style.fontWeight = '700'; }
              rowKv.onclick = function () { toast('✦ ' + kv.ten + ' (' + tr.ten + '): ' + kv.moTa); };
            }
          }
        };
                                window.__TD_DH_REFRESH_UI = capNhatUiGoc;
                        var dhLastDomMod = 0;
        new MutationObserver(function (muts) {
          if ((WIN && document.body.contains(WIN)) || document.getElementById('td-tt-win')) return;
          if (document.querySelector('.tran-bo-chay-lua-chon') && !document.getElementById('td-dh-thien-uy-btn')) {
            dhLastDomMod = Date.now(); capNhatUiGoc(); return;
          }
          if (Date.now() - dhLastDomMod < 450) return;
          for (var i = 0; i < muts.length; i++) {
            var nd = muts[i].addedNodes && muts[i].addedNodes[0];
            if (nd && (!nd.id || (nd.id.indexOf('td-dh-') !== 0 && nd.id.indexOf('td-tt-') !== 0))) {
              if (!dhObsTimer) dhObsTimer = setTimeout(function () { dhLastDomMod = Date.now(); capNhatUiGoc(); }, 650);
              break;
            }
          }
        }).observe(document.body, { childList: true, subtree: true });
        capNhatUiGoc();
      };
      initUiObserver();
         tt.on('combatEnd', function (ev) {
        if (ev && ev.result === 'win') {
          var rW = safe(function () { return TT.state().run; }, null), dW = rW && getData(rW);
          if (dW && dW.beatenFirst && Object.keys(dW.beatenFirst).length > (dW._lastBeatenCnt || 0)) {
            dW._lastBeatenCnt = Object.keys(dW.beatenFirst).length;
            congUyDanhTongToc(rW, 6, '🏆 Đạo hữu đánh bại cao thủ Bảng Phong Thần, làm rạng danh tông tộc (+6 Uy danh)!');
          }
        }
      });
      var doiAnToanCheckUpdate = function () {
        var isBusy = document.getElementById('td-tt-ngoc-gian') || document.getElementById('td-tt-anky-modal') || document.getElementById('td-tt-doat-dich') || document.getElementById('td-tt-fx-overlay') || document.getElementById('td-tt-quanchien') || document.getElementById('td-tt-thiet-trieu') || document.getElementById('td-tt-xuat-chinh');
        if (isBusy) { setTimeout(doiAnToanCheckUpdate, 2500); return; }
        checkUpdate(false);
      };
      setTimeout(doiAnToanCheckUpdate, 4800);
    }
  };
})();

