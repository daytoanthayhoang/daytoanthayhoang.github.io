/* Trang chủ ôn tập theo khối: menu sinh từ cấu hình năm học */
(function () {
  const lop = document.body.dataset.lop, q = new URLSearchParams(location.search), nam = q.get('nam') || HK1.namMacDinh;
  const C = HK1.cauHinh(nam, lop), $ = (id) => document.getElementById(id);
  document.title = C.tieuDe + ' · Dạy Toán Thầy Hoàng';
  $('tieude').textContent = C.tieuDe; $('nam').textContent = HK1.nam[nam].ten;
  const qn = nam === HK1.namMacDinh ? '' : '&nam=' + nam;
  let h = `<a class="mon tong" href="#" data-url="de-tong-hop-hk1.html?lop=${lop}${qn}">🧾 Đề tổng hợp 90 phút (ghép đúng ma trận)</a>`;
  C.nhom.forEach((g) => {
    h += `<div class="nhom">${g.ten}</div>`;
    g.cau.forEach((c) => { h += `<a class="mon" href="#" data-url="luyen-hk1.html?lop=${lop}&slot=${c.slot}${qn}"><span>${c.ten}</span><small>${c.diem != null ? HK1.diem(c.diem) + " đ · " : ""}${c.muc}</small></a>`; });
  });
  if (HK1.taiLieu && HK1.taiLieu[lop]) { h += '<div class="nhom">📄 Tài liệu in (xem trực tiếp)</div>' + HK1.taiLieu[lop].map((d) => `<a class="mon" href="#" data-url="${HK1.linkXem(d[1], 1, d[0])}"><span>${d[0]}</span></a>`).join(''); }
  if (C.khoCu) { h += `<details class="kho"><summary>${C.khoCu.ten}</summary>` + C.khoCu.ds.map((d) => `<a class="mon cu" href="#" data-url="${d[1]}">${d[0]}</a>`).join('') + '</details>'; }
  const khac = Object.keys(HK1.nam).filter((k) => k !== nam);
  if (khac.length) h += '<div class="nhom">Năm học khác</div>' + khac.map((k) => `<a class="mon cu" href="?nam=${k}">${HK1.nam[k].ten}</a>`).join('');
  $('menu').innerHTML = h;
  $('menu').addEventListener('click', (e) => {
    const a = e.target.closest('a.mon'); if (!a || !a.dataset.url) return; e.preventDefault();
    document.querySelectorAll('a.mon').forEach((x) => x.classList.remove('active')); a.classList.add('active');
    $('chao').style.display = 'none'; const f = $('khung'); f.style.display = 'block'; f.src = a.dataset.url;
    if (innerWidth < 800) document.body.classList.add('dong');
  });
  $('bat').onclick = () => document.body.classList.toggle('dong');
})();
