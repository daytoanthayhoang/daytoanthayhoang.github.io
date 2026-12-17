/* Tài liệu in (PDF) – dùng cho menu, khung nguồn của bài luyện và trang xem tài liệu */
window.HK1 = window.HK1 || {};
HK1.taiLieu = {
  6: [
    ['Đề minh họa CK I Toán 6 (2026–2027)', 'assets/hk1/pdf/toan6-de-minh-hoa-ck1.pdf'],
    ['Đề cương ôn tập CK I Toán 6 (bản in)', 'assets/hk1/pdf/toan6-de-cuong-ck1-2026-2027.pdf'],
    ['Chuyên đề Toán thực tế số nguyên và hình học – Toán 6', 'assets/hk1/pdf/toan6-chuyen-de-thuc-te.pdf'],
    ['Bổ trợ thực tế tổng hợp nâng cao Toán 6 (2026–2027)', 'assets/hk1/pdf/toan6-bo-tro-thuc-te-nang-cao.pdf'],
    ['Bổ trợ thực tế nâng cao Toán 6 – bản có lời giải', 'assets/hk1/pdf/toan6-bo-tro-thuc-te-nang-cao-loi-giai.pdf']
  ],
  8: [
    ['Đề minh họa CK I Toán 8 (2026–2027)', 'assets/hk1/pdf/toan8-de-minh-hoa-ck1.pdf'],
    ['Đề khảo sát ôn tập cuối HK I lần 1 – Toán 8', 'assets/hk1/pdf/toan8-khao-sat-lan1.pdf'],
    ['Phiếu bổ trợ KTCK I Toán 8 (bản 2)', 'assets/hk1/pdf/toan8-phieu-bo-tro-ck1.pdf'],
    ['Đề cương ôn tập CK I Toán 8 (bản in)', 'assets/hk1/pdf/toan8-de-cuong-ck1-2026-2027.pdf'],
    ['Chuyên đề Thalès – Đường trung bình – Phân giác (Toán 8)', 'assets/hk1/pdf/toan8-chuyen-de-thales.pdf'],
    ['Bổ trợ hình nâng cao HK1 Toán 8 (2026–2027)', 'assets/hk1/pdf/toan8-bo-tro-hinh-nang-cao.pdf'],
    ['Bổ trợ hình nâng cao Toán 8 – bản có lời giải', 'assets/hk1/pdf/toan8-bo-tro-hinh-nang-cao-loi-giai.pdf']
  ]
};
HK1.timPdf = function (tenTaiLieu, viTri) {
  for (const k in HK1.taiLieu) for (const [ten, f] of HK1.taiLieu[k]) if (ten === tenTaiLieu) {
    const m = /trang\s+(\d+)/i.exec(viTri || ''); return { f, trang: m ? +m[1] : 1, ten };
  }
  return null;
};
HK1.linkXem = (f, trang, ten) => 'xem-tai-lieu.html?f=' + encodeURIComponent(f) + '&p=' + (trang || 1) + '&t=' + encodeURIComponent(ten || '');
