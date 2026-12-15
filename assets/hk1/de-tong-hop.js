/* Đề tổng hợp: mỗi câu của ma trận lấy một bài (ngẫu nhiên từ ngân hàng hoặc bộ sinh) */
(function () {
  const Q = HK1.thamSo(), C = HK1.cauHinh(Q.nam, Q.lop), $ = (id) => document.getElementById(id);
  let de = [], dem = null, conLai = C.thoiGian * 60, chonTN = {};
  function tao() {
    de = []; chonTN = {};
    C.nhom.filter((g) => !g.ngoai).forEach((g) => g.cau.forEach((c) => { const B = HK1.bank[c.slot] || [], ok = B.map((x, i) => i).filter((i) => B[i].chuan !== false); const dungGen = HK1.coGen(c.slot) && (ok.length < 4 || Math.random() < 0.5); const b = HK1.layBai(c.slot, !dungGen && ok.length ? ok[Math.floor(Math.random() * ok.length)] : null); if (b) de.push({ cau: c, bai: b }); }));
    veDe(); $('dapan').innerHTML = ''; $('dapan').style.display = 'none'; datGio();
  }
  function veDe() {
    let h = '', ktn = 0, ktl = 0;
    C.nhom.filter((g) => !g.ngoai).forEach((g, gi) => {
      h += `<h3 class="phan">${g.ten.replace('·', ':').toUpperCase()}</h3>`;
      de.filter((d) => g.cau.includes(d.cau)).forEach((d) => {
        const b = d.bai;
        if (b.lua_chon) {
          ktn++;
          h += `<div class="cau"><b>Câu ${ktn}.</b> ${b.de}${b.hinh ? '<div class="hinh">' + b.hinh + '</div>' : ''}<div class="lc">` +
            b.lua_chon.map((x, i) => `<button data-s="${d.cau.slot}" data-i="${i}"><b>${'ABCD'[i]}.</b> ${x}</button>`).join('') + '</div></div>';
        } else {
          ktl++;
          const ten = d.cau.ten.split('·')[0].trim();
          h += `<div class="cau"><div class="de-hinh"><div class="de"><b>${ten}. (${HK1.diem(d.cau.diem)} điểm)</b> ${b.de}</div>${b.hinh ? '<div class="hinh">' + b.hinh + '</div>' : ''}</div></div>`;
        }
      });
    });
    $('baide').innerHTML = h; HK1.toan($('baide'));
    $('baide').querySelectorAll('.lc button').forEach((bt) => bt.onclick = () => {
      const s = bt.dataset.s; chonTN[s] = +bt.dataset.i;
      bt.parentNode.querySelectorAll('button').forEach((x) => x.classList.remove('chon')); bt.classList.add('chon');
    });
  }
  function nop() {
    clearInterval(dem);
    let h = '<h3 class="phan">HƯỚNG DẪN CHẤM</h3><p><b>PHẦN 1: TRẮC NGHIỆM</b> – mỗi câu đúng 0,25 điểm</p><table class="hdc"><tr><th>Câu</th>';
    const tn = de.filter((d) => d.bai.lua_chon); let diemTN = 0;
    tn.forEach((d, i) => h += `<th>${i + 1}</th>`); h += '</tr><tr><td>Đáp án</td>';
    tn.forEach((d) => { const ok = chonTN[d.cau.slot] === 'ABCD'.indexOf(d.bai.dap_an); if (ok) diemTN += d.cau.diem; h += `<td style="text-align:center;${chonTN[d.cau.slot] == null ? '' : ok ? 'background:#dcfce7' : 'background:#fee2e2'}"><b>${d.bai.dap_an}</b></td>`; });
    h += `</tr></table><p>Em đúng <b>${HK1.diem(diemTN)}</b> / 2 điểm trắc nghiệm.</p><p><b>PHẦN 2: TỰ LUẬN</b></p><table class="hdc"><tr><th>Bài</th><th>Lời giải</th><th>Điểm</th></tr>`;
    de.filter((d) => !d.bai.lua_chon).forEach((d) => {
      const ten = d.cau.ten.split('·')[0].replace('Bài', '').trim();
      (d.bai.y || []).forEach((y) => y.buoc.forEach((b, k) => { h += `<tr><td class="y">${k === 0 ? ten + (y.nhan || '') : ''}</td><td>${b.t}${b.note ? '<span class="note">⚠ ' + b.note + '</span>' : ''}</td><td class="d">${b.d ? HK1.diem(b.d) : ''}</td></tr>`; }));
    });
    h += '</table><p class="nguonde"><b>Nguồn các bài:</b> ' + de.map((d) => `${d.cau.ten.split('·')[0].trim()}: ${(d.bai.nguon && (d.bai.nguon.tai_lieu + (d.bai.nguon.vi_tri ? ' – ' + d.bai.nguon.vi_tri : ''))) || ''}`).join('; ') + '</p>';
    $('dapan').innerHTML = h; $('dapan').style.display = 'block'; HK1.toan($('dapan')); $('dapan').scrollIntoView({ behavior: 'smooth' });
  }
  function datGio() { clearInterval(dem); conLai = C.thoiGian * 60; hienGio(); dem = setInterval(() => { conLai--; hienGio(); if (conLai <= 0) { clearInterval(dem); alertHet(); } }, 1000); }
  function hienGio() { $('gio').textContent = String(Math.floor(conLai / 60)).padStart(2, '0') + ':' + String(conLai % 60).padStart(2, '0'); }
  function alertHet() { $('gio').textContent = 'HẾT GIỜ'; }
  $('tieude').textContent = 'ĐỀ ÔN TẬP CUỐI HỌC KÌ I – ' + C.tieuDe.split('·')[0].trim().toUpperCase();
  $('phu').textContent = HK1.nam[Q.nam].ten + ' · Thời gian làm bài: ' + C.thoiGian + ' phút';
  $('bt-moi').onclick = tao; $('bt-nop').onclick = nop; $('bt-in').onclick = () => window.print();
  $('bt-indapan').onclick = () => { nop(); setTimeout(() => window.print(), 400); };
  tao();
})();
