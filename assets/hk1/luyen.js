/* Trang luyện một câu: đọc đề → tự làm → xem từng bước như hướng dẫn chấm → tự chấm */
(function () {
  const Q = HK1.thamSo();
  const cau = HK1.timCau(Q.nam, Q.lop, Q.slot);
  const $ = (id) => document.getElementById(id);
  if (!cau) { document.body.innerHTML = '<p style="padding:20px">Không tìm thấy câu luyện.</p>'; return; }
  let bai = null, chiSo = Q.i != null ? +Q.i : (HK1.coBank(Q.slot) ? 0 : null), daGach = false, dongHo = null, giay = 0, buocHien = 0, daChon = false;
  const KEY = 'hk1:' + Q.nam + ':' + Q.slot;
  const tk = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { lan: 0, dat: 0, toi: 0, chuoi: 0 }; } catch (e) { return { lan: 0, dat: 0, toi: 0, chuoi: 0 }; } };
  const luuTk = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} };
  // Chuỗi chung cho cả khối: đi qua dạng, câu khác vẫn giữ; chỉ mất khi làm sai; lưu trong trình duyệt nên F5 không mất
  const KEY_CHUOI = 'hk1:' + Q.nam + ':lop' + Q.lop + ':chuoi';
  const chuoiTk = () => { try { const o = JSON.parse(localStorage.getItem(KEY_CHUOI)); if (o) return o; } catch (e) {} return { chuoi: 0, kyLuc: 0 }; };
  const luuChuoi = (o) => { try { localStorage.setItem(KEY_CHUOI, JSON.stringify(o)); } catch (e) {} };

  $('ten').textContent = cau.ten;
  $('meta').innerHTML = `<span class="chip muc">${cau.muc}</span>${cau.diem != null ? '<span class="chip">' + HK1.diem(cau.diem) + ' điểm</span>' : ''}<span class="chip">Gợi ý ${cau.phut} phút</span><span class="chip">${HK1.nam[Q.nam].ten}</span>`;
  if (cau.ghiChu) $('meta').insertAdjacentHTML('afterend', `<div style="margin-top:8px;font-size:.88rem;background:rgba(255,255,255,.15);border-radius:8px;padding:6px 10px">📌 ${cau.ghiChu}</div>`);

  function veThongKe() { const t = tk(), c = chuoiTk(); $('thongke').innerHTML = `Dạng này: đã luyện <b>${t.lan}</b> lần · Điểm tự chấm <b>${HK1.diem(t.dat)}/${HK1.diem(t.toi)}</b> · Chuỗi dạng này <b>${t.chuoi || 0}</b> 🔥 · Kỷ lục <b>${t.kyLuc || 0}</b> 🏆<br>Chuỗi chung (mọi dạng) <b>${c.chuoi}</b> 🔥 · Kỷ lục <b>${c.kyLuc}</b> 🏆`; }

  function veChon() {
    const B = HK1.bank[Q.slot] || [];
    const sel = $('chon');
    if (!B.length) { sel.style.display = 'none'; return; }
    sel.innerHTML = B.map((b, i) => `<option value="${i}">Bài ${i + 1}/${B.length} · ${b.chuan === false ? 'Mở rộng' : '★ Chuẩn ma trận'} · ${b.muc || ''} · ${(b.nguon && b.nguon.tai_lieu) || ''}</option>`).join('') + (HK1.coGen(Q.slot) ? '<option value="gen">Bài sinh ngẫu nhiên (đổi số liệu)</option>' : '');
    sel.value = chiSo == null ? 'gen' : String(chiSo);
  }

  function moi() {
    bai = HK1.layBai(Q.slot, chiSo);
    if (!bai) { $('de').innerHTML = 'Chưa có bài cho câu này.'; return; }
    daGach = false; daChon = false; buocHien = 0; dungDongHo(); giay = 0; $('gio').textContent = '00:00';
    const ng = bai.nguon || {};
    $('nguon').innerHTML = `📘 <b>Nguồn:</b> ${ng.tai_lieu || ''}${ng.vi_tri ? ' — <b>' + ng.vi_tri + '</b>' : ''}` + (bai.luu_y ? `<br>⚠ <i>${bai.luu_y}</i>` : '');
    const pdf = HK1.timPdf && HK1.timPdf(ng.tai_lieu, ng.vi_tri);
    $('khung-pdf').style.display = 'none'; $('pdf').removeAttribute('src');
    if (pdf) {
      const b = document.createElement('button'); b.className = 'phu khong-in'; b.style.marginLeft = '8px';
      b.textContent = `📄 Xem trang ${pdf.trang} trong tài liệu gốc`;
      b.onclick = () => { const k = $('khung-pdf'); if (k.style.display === 'none') { $('ten-pdf').textContent = pdf.ten + ' – trang ' + pdf.trang; $('pdf').src = HK1.linkXem(pdf.f, pdf.trang, pdf.ten); k.style.display = ''; k.scrollIntoView({ behavior: 'smooth' }); } else k.style.display = 'none'; };
      $('nguon').appendChild(b);
    }
    veDe(); $('chohoi').style.display = 'none';
    $('chohoi').innerHTML = bai.cho_hoi ? `<b>Đề cho:</b> ${bai.cho_hoi.cho}<br><b>Đề hỏi:</b> ${bai.cho_hoi.hoi}` : '';
    const laTN = !!bai.lua_chon;
    $('khung-tn').style.display = laTN ? '' : 'none';
    $('khung-tl').style.display = laTN ? 'none' : '';
    if (laTN) veTN(); else veHDC();
    $('ketqua').innerHTML = ''; $('trudiem').innerHTML = '';
    HK1.toan(document.body); veThongKe(); window.scrollTo(0, 0);
  }

  function veDe() {
    const de = daGach ? HK1.danhDau(bai.de, bai.tu_khoa) : bai.de;
    $('de').innerHTML = de; $('hinh').innerHTML = bai.hinh || ''; $('hinh').style.display = bai.hinh ? '' : 'none';
    $('bt-gach').textContent = daGach ? '✏️ Bỏ gạch chân' : '✏️ Gạch chân từ khóa';
    HK1.toan($('de'));
  }

  function veTN() {
    const box = $('lc'); box.innerHTML = '';
    bai.lua_chon.forEach((c, i) => {
      const b = document.createElement('button'); b.innerHTML = `<b>${'ABCD'[i]}.</b> <span>${c}</span>`;
      b.onclick = () => chonTN(i, b); box.appendChild(b);
    });
    $('giaithich').style.display = 'none'; $('giaithich').innerHTML = bai.giai_thich ? '💡 ' + bai.giai_thich : '';
  }
  function chonTN(i, b) {
    if (daChon) return; daChon = true; dungDongHo();
    const dung = 'ABCD'.indexOf(bai.dap_an), btn = $('lc').children;
    btn[dung].classList.add('dung'); if (i !== dung) b.classList.add('sai');
    $('giaithich').style.display = 'block';
    $('ketqua').innerHTML = i === dung ? `✅ Chính xác! +${HK1.diem(cau.diem)} điểm` : `❌ Chưa đúng. Đáp án đúng là <b>${bai.dap_an}</b>.`;
    ghi(i === dung ? cau.diem : 0, cau.diem);
  }

  let dongTL = [];
  function veHDC() {
    const tb = $('hdc-body'); tb.innerHTML = ''; dongTL = [];
    (bai.y || []).forEach((y) => {
      y.buoc.forEach((b, k) => {
        const tr = document.createElement('tr'); tr.className = 'an';
        tr.innerHTML = `<td class="y">${k === 0 ? y.nhan || '' : ''}</td><td>${b.t}${b.note ? '<span class="note">⚠ ' + b.note + '</span>' : ''}</td><td class="d">${b.d ? HK1.diem(b.d) : ''}</td><td class="ck khong-in"><input type="checkbox" title="Em đã viết đúng bước này" ${b.d ? '' : 'disabled'}></td>`;
        tr._d = b.d || 0; tb.appendChild(tr); dongTL.push(tr);
      });
    });
    $('bt-buoc').disabled = false; $('bt-het').disabled = false;
  }
  function hienBuoc(tatCa) {
    if (!dongTL.length) return; dungDongHo();
    do { if (buocHien < dongTL.length) { dongTL[buocHien].classList.remove('an'); dongTL[buocHien].classList.add('moi'); buocHien++; } } while (tatCa && buocHien < dongTL.length);
    if (buocHien >= dongTL.length) { $('bt-buoc').disabled = true; $('bt-het').disabled = true; }
  }
  function cham() {
    hienBuoc(true);
    let dat = 0, toi = 0; dongTL.forEach((tr) => { toi += tr._d; const c = tr.querySelector('input'); if (c && c.checked) dat += tr._d; });
    $('ketqua').innerHTML = `Em tự chấm: <span style="color:var(--xanh)">${HK1.diem(dat)} / ${HK1.diem(toi)} điểm</span>` + (dat === toi ? ' 🎉 Trình bày đủ ý!' : ' — xem lại các bước chưa tích.');
    $('trudiem').innerHTML = (bai.tru_diem || []).map((t) => `<li>${t}</li>`).join('');
    HK1.toan($('trudiem')); ghi(dat, toi);
  }
  function ghi(dat, toi) {
    const t = tk(); t.lan++; t.dat += dat; t.toi += toi;
    t.chuoi = dat === toi ? (t.chuoi || 0) + 1 : 0; t.kyLuc = Math.max(t.kyLuc || 0, t.chuoi); luuTk(t);
    const c = chuoiTk(); c.chuoi = dat === toi ? c.chuoi + 1 : 0; c.kyLuc = Math.max(c.kyLuc || 0, c.chuoi); luuChuoi(c);
    veThongKe();
  }

  function batDongHo() { if (dongHo) { dungDongHo(); return; } dongHo = setInterval(() => { giay++; $('gio').textContent = String(Math.floor(giay / 60)).padStart(2, '0') + ':' + String(giay % 60).padStart(2, '0'); if (giay === cau.phut * 60) $('gio').style.color = '#b91c1c'; }, 1000); $('bt-gio').textContent = '⏸ Dừng giờ'; }
  function dungDongHo() { if (dongHo) clearInterval(dongHo); dongHo = null; $('bt-gio').textContent = '⏱ Bấm giờ'; }

  $('bt-gach').onclick = () => { daGach = !daGach; veDe(); };
  $('bt-chohoi').onclick = () => { const e = $('chohoi'); e.style.display = e.style.display === 'block' ? 'none' : 'block'; HK1.toan(e); };
  $('bt-gio').onclick = batDongHo;
  $('bt-buoc').onclick = () => hienBuoc(false);
  $('bt-het').onclick = () => hienBuoc(true);
  $('bt-cham').onclick = cham;
  $('bt-in').onclick = () => { hienBuoc(true); window.print(); };
  $('chon').onchange = (e) => { chiSo = e.target.value === 'gen' ? null : +e.target.value; moi(); };
  $('bt-sau').onclick = () => { const B = HK1.bank[Q.slot] || []; if (chiSo != null && B.length) { if (chiSo + 1 < B.length) chiSo++; else chiSo = HK1.coGen(Q.slot) ? null : 0; } veChon(); moi(); };
  $('bt-truoc').onclick = () => { const B = HK1.bank[Q.slot] || []; if (chiSo != null && B.length) chiSo = (chiSo - 1 + B.length) % B.length; veChon(); moi(); };
  veChon(); moi();
})();
