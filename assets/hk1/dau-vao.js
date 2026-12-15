/* Điểm vào chung: đọc tham số, nạp bộ đề của năm, cung cấp hàm lấy bài */
window.HK1 = window.HK1 || {};
HK1.namMacDinh = '2026-2027';
HK1.bank = HK1.bank || {};
HK1.themBank = function (ds) { ds.forEach((it) => { (HK1.bank[it.slot] = HK1.bank[it.slot] || []).push(it); }); };
HK1.thamSo = function () { const q = new URLSearchParams(location.search); return { lop: q.get('lop') || '6', slot: q.get('slot'), nam: q.get('nam') || HK1.namMacDinh, i: q.get('i') }; };
HK1.cauHinh = function (nam, lop) { const N = HK1.nam[nam] || HK1.nam[HK1.namMacDinh]; return N.lop[lop]; };
HK1.timCau = function (nam, lop, slot) { for (const g of HK1.cauHinh(nam, lop).nhom) for (const c of g.cau) if (c.slot === slot) return c; return null; };
HK1.coBank = (slot) => (HK1.bank[slot] || []).length > 0;
HK1.coGen = (slot) => !!(HK1.gen && HK1.gen[slot]);
HK1.layBai = function (slot, chiSo) {
  const B = HK1.bank[slot] || [];
  if (chiSo != null && B.length) return Object.assign({ _i: chiSo % B.length, _tong: B.length }, B[chiSo % B.length]);
  if (HK1.coGen(slot)) return Object.assign({ _gen: true }, HK1.gen[slot]());
  if (B.length) { const i = Math.floor(Math.random() * B.length); return Object.assign({ _i: i, _tong: B.length }, B[i]); }
  return null;
};
HK1.diem = (d) => (Math.round(d * 100) / 100).toString().replace('.', ',');
HK1.toan = function (el) {
  if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
};
HK1.danhDau = function (html, tuKhoa) {
  // tô các cụm từ khóa trong phần chữ (không chạm vào thẻ HTML)
  let out = html;
  (tuKhoa || []).forEach((k) => {
    if (!k) return;
    const esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(^|>)([^<]*?)(' + esc + ')', 'i');
    out = out.replace(re, (m, a, b, c) => a + b + '<mark class="kw">' + c + '</mark>');
  });
  return out;
};
