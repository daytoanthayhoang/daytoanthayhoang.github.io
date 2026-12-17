/* Bộ sinh bài tự động – Toán 6 cuối HK I (bám đề minh họa) */
(function (S) {
  const G = HK1.gen = HK1.gen || {};
  const MH = (cau) => ({ tai_lieu: 'Bài sinh tự động theo dạng đề minh họa', vi_tri: 'Đối chiếu: Đề minh họa Toán 6 – ' + cau });
  const { R, Rnz, pick, shuffle, n, p, tn } = S;

  // Câu 1: số không phải số nguyên âm / là số nguyên âm
  G['L6-TN1'] = () => {
    const am = shuffle([-R(1, 9), -R(10, 99), -R(100, 2027), -R(2, 30)]).slice(0, 3);
    const hoiKhong = Math.random() < 0.7;
    let dung, nhieu, de, gt;
    if (hoiKhong) {
      const a = R(1, 8), b = a + R(1, 6);
      dung = pick([`$-\\dfrac{${a}}{${b}}$`, '$0$', `$${R(1, 50)}$`]);
      nhieu = am.map((x) => `$${n(x)}$`);
      de = 'Số nào sau đây <b>không phải</b> là số nguyên âm?';
      gt = dung.includes('frac') ? 'Phân số $' + dung.slice(1, -1) + '$ không phải là số nguyên nên không phải số nguyên âm (dù có dấu “−”).'
        : (dung === '$0$' ? 'Số $0$ không phải số nguyên âm, cũng không phải số nguyên dương.' : 'Số nguyên dương không phải số nguyên âm.');
    } else {
      dung = `$${n(am[0])}$`;
      const a = R(1, 8), b = a + R(1, 6);
      nhieu = [`$-\\dfrac{${a}}{${b}}$`, '$0$', `$${R(1, 99)}$`];
      de = 'Số nào sau đây là số nguyên âm?';
      gt = 'Số nguyên âm là số tự nhiên khác 0 có dấu “−” đằng trước. Phân số âm, số 0, số dương đều không phải.';
    }
    return Object.assign({ slot: 'L6-TN1', muc: 'NB', nguon: MH('Câu 1'), de, hinh: '', tu_khoa: hoiKhong ? ['không phải'] : ['số nguyên âm'],
      cho_hoi: { cho: 'Bốn số', hoi: hoiKhong ? 'Số KHÔNG phải số nguyên âm' : 'Số là số nguyên âm' }, giai_thich: gt }, tn(dung, nhieu));
  };

  // Câu 2: số đối, gài đảo chữ số
  G['L6-TN2'] = () => {
    let a; do { a = R(102, 987); } while (new Set(String(a)).size < 3 || String(a).includes('0'));
    const rev = +String(a).split('').reverse().join('');
    const am = Math.random() < 0.6; const x = am ? -a : a;
    const r = tn(`$${n(-x)}$`, [`$${n(x)}$`, `$${n(am ? rev : -rev)}$`, `$${n(am ? -rev : rev)}$`]);
    return Object.assign({ slot: 'L6-TN2', muc: 'NB', nguon: MH('Câu 2'), de: `Số đối của $${n(x)}$ là`, hinh: '', tu_khoa: ['Số đối'],
      cho_hoi: { cho: `Số $${n(x)}$`, hoi: 'Số đối của nó' }, giai_thich: `Số đối của $${n(x)}$ là $${n(-x)}$: giữ nguyên các chữ số, chỉ đổi dấu. Cẩn thận phương án đảo thứ tự chữ số.` }, r);
  };

  // Câu 3: thứ tự tăng/giảm dần
  G['L6-TN3'] = () => {
    let d1, d2; do { d1 = R(1, 9); d2 = R(1, 9); } while (d1 === d2);
    const a = -(10 * d1 + d2), b = -(10 * d2 + d1), c = -R(1, 9), pos = R(1, 30);
    const arr = shuffle([a, b, c, 0, pos]);
    const tang = Math.random() < 0.6;
    const sorted = arr.slice().sort((u, v) => u - v); if (!tang) sorted.reverse();
    const f = (L) => L.map((v) => '$' + n(v) + '$').join('; ');
    const absSort = [a, b, c].sort((u, v) => Math.abs(u) - Math.abs(v)).concat([0, pos]);
    const sw = sorted.slice(); const i = sw.indexOf(a), j = sw.indexOf(b); [sw[i], sw[j]] = [sw[j], sw[i]];
    const nhieu = [f(tang ? absSort : absSort.slice().reverse()), f(sw), f(sorted.slice().reverse())];
    const r = tn(f(sorted), nhieu);
    return Object.assign({ slot: 'L6-TN3', muc: 'NB', nguon: MH('Câu 3'), de: `Cho các số nguyên ${f(arr)}. Các số trên được viết theo thứ tự <b>${tang ? 'tăng dần' : 'giảm dần'}</b> là`, hinh: '',
      tu_khoa: [tang ? 'tăng dần' : 'giảm dần'], cho_hoi: { cho: 'Năm số nguyên', hoi: tang ? 'Thứ tự từ nhỏ đến lớn' : 'Thứ tự từ lớn đến nhỏ' },
      giai_thich: `Số âm nhỏ hơn 0, 0 nhỏ hơn số dương. Hai số âm: số nào có phần số tự nhiên lớn hơn thì <i>nhỏ hơn</i>, ví dụ $${n(Math.min(a, b))}\\lt ${n(Math.max(a, b))}$.` }, r);
  };

  // Câu 4: bảng biểu diễn
  G['L6-TN4'] = () => {
    // Mỗi dòng: [tên, giá trị nhỏ nhất, lớn nhất] — dấu và độ lớn phải hợp thực tế
    const ctx = pick([
      { cot: ['Tháng', 'Kết quả kinh doanh', 'Số nguyên biểu diễn lợi nhuận (triệu đồng)'], hang: [['Tháng 9', -40, 40], ['Tháng 10', -40, 40], ['Tháng 11', -40, 40], ['Tháng 12', -40, 40]], duong: 'Lãi', am: 'Lỗ', dv: 'triệu đồng' },
      { cot: ['Vị trí', 'Độ cao so với mực nước biển', 'Số nguyên biểu diễn (m)'],
        nhom: [[['Đỉnh đồi', 60, 300], ['Khinh khí cầu', 200, 900], ['Con diều đang bay', 20, 80], ['Ngọn hải đăng', 20, 60]],
               [['Đáy hồ', -25, -4], ['Tàu ngầm', -300, -50], ['Thợ lặn', -40, -5], ['Rạn san hô', -60, -10]]],
        duong: 'Cao hơn mực nước biển', am: 'Thấp hơn mực nước biển', dv: 'm', mo: (d, v) => (d ? 'Cao hơn' : 'Thấp hơn') + ' mực nước biển ' + v + ' m' },
      { cot: ['Thành phố (một ngày mùa đông)', 'Nhiệt độ', 'Số nguyên biểu diễn (°C)'], hang: [['Mát-xcơ-va', -25, -3], ['Sa Pa', -2, 12], ['Bắc Kinh', -12, 6], ['Thành phố Hồ Chí Minh', 22, 32]], duong: 'Trên 0 °C', am: 'Dưới 0 °C', dv: '°C', mo: (d, v) => v + ' °C ' + (d ? 'trên' : 'dưới') + ' 0 °C' },
      { cot: ['Bạn', 'Tình trạng tài khoản', 'Số nguyên biểu diễn (nghìn đồng)'], hang: [['An', -90, 90], ['Bình', -90, 90], ['Chi', -90, 90], ['Dũng', -90, 90]], duong: 'Có', am: 'Nợ', dv: 'nghìn đồng', boi: 10 }
    ]);
    let hang = ctx.hang;
    if (ctx.nhom) { const [cao, thap] = ctx.nhom.map((g) => shuffle(g.slice())); hang = shuffle([cao[0], cao[1], thap[0], thap[1]]); }
    const lay = ([, lo, hi]) => { let v; do { v = R(lo, hi); } while (v === 0 || Math.abs(v) < 2); return ctx.boi ? Math.round(v / ctx.boi) * ctx.boi || ctx.boi : v; };
    const hoiDung = Math.random() < 0.6;
    const k = R(0, 3); const rows = [];
    for (let i = 0; i < 4; i++) {
      const dung = lay(hang[i]), duong = dung > 0, v = Math.abs(dung), mo = ctx.mo ? ctx.mo(duong, v) : (duong ? ctx.duong : ctx.am) + ' ' + v + ' ' + ctx.dv;
      const ok = hoiDung ? i === k : i !== k;
      const shown = ok ? dung : (Math.random() < 0.7 ? -dung : (duong ? -v : v + 10));
      rows.push([hang[i][0], mo, `$${n(shown)}$`]);
    }
    const tbl = '<table class="bang"><tr>' + ctx.cot.map((c) => `<th>${c}</th>`).join('') + '</tr>' + rows.map((r) => '<tr>' + r.map((c) => `<td>${c}</td>`).join('') + '</tr>').join('') + '</table>';
    const lc = hang.map((h) => `Dòng ${h[0]}.`);
    return { slot: 'L6-TN4', muc: 'NB', nguon: MH('Câu 4'), de: `Bảng sau ghi ${ctx.cot[1].toLowerCase()} và số nguyên biểu diễn tương ứng. Dòng biểu diễn <b>${hoiDung ? 'đúng' : 'sai'}</b> là<br>${tbl}`, hinh: '',
      tu_khoa: [hoiDung ? 'đúng' : 'sai'], cho_hoi: { cho: 'Bảng 4 dòng', hoi: `Dòng ${hoiDung ? 'đúng' : 'sai'}` }, lua_chon: lc, dap_an: 'ABCD'[k],
      giai_thich: `Quy ước: “${ctx.duong}” ứng với số dương, “${ctx.am}” ứng với số âm. Đối chiếu từng dòng cả dấu và con số.` };
  };

  // Bài 1: trục số, so sánh
  const trucSo = (pts) => {
    const lo = Math.min(...pts, 0) - 1, hi = Math.max(...pts, 0) + 1, W = 360, x = (v) => 20 + (v - lo) * (W - 40) / (hi - lo);
    let s = `<svg viewBox="0 0 ${W} 70" class="hinh-svg"><line x1="10" y1="35" x2="${W - 8}" y2="35" stroke="#000" stroke-width="1.5"/><path d="M${W - 8} 35 l-8 -4 v8z"/>`;
    for (let v = lo; v <= hi; v++) s += `<line x1="${x(v)}" y1="30" x2="${x(v)}" y2="40" stroke="#000"/><text x="${x(v)}" y="58" font-size="12" text-anchor="middle">${v}</text>`;
    pts.forEach((v) => { s += `<circle cx="${x(v)}" cy="35" r="4.5" fill="#d33"/>`; });
    return s + '</svg>';
  };
  G['L6-B1'] = () => {
    let pts; do { pts = shuffle([0, -R(1, 6), -R(1, 6), R(1, 6)]); } while (new Set(pts).size < 4);
    const a1 = -R(10, 60), b1 = R(1, 60);
    let d1, d2; do { d1 = R(1, 9); d2 = R(1, 9); } while (d1 === d2);
    const a2 = -(10 * d1 + d2), b2 = -(10 * d2 + d1);
    const L = shuffle([a1, b1]);
    return { slot: 'L6-B1', muc: 'NB', nguon: MH('Bài 1'),
      de: `a) Biểu diễn các số $${pts.map(n).join(';\\ ')}$ lên trục số.<br>b) So sánh các cặp số sau: $${n(L[0])}$ và $${n(L[1])}$; $\\ ${n(a2)}$ và $${n(b2)}$.`, hinh: '',
      tu_khoa: ['trục số', 'So sánh'], cho_hoi: { cho: 'Bốn số nguyên (có số 0) và hai cặp số', hoi: 'Biểu diễn trên trục số; so sánh' },
      y: [{ nhan: 'a)', buoc: [
        { t: 'Vẽ một đường thẳng nằm ngang, mũi tên chỉ chiều dương hướng sang phải, đánh dấu gốc $0$ và chia các vạch đúng đơn vị.', d: 0 },
        { t: 'Biểu diễn đúng 2 số đầu tiên.' + trucSo(pts), d: 0.25 },
        { t: 'Biểu diễn đúng 2 số còn lại.', d: 0.25 }] },
      { nhan: 'b)', buoc: [
        { t: `$${n(L[0])}$ và $${n(L[1])}$: $\\ ${n(a1)}\\lt ${n(b1)}$ (số nguyên âm luôn nhỏ hơn số nguyên dương).`, d: 0.25 },
        { t: `$${n(a2)}$ và $${n(b2)}$: Vì $${Math.abs(a2)}${Math.abs(a2) > Math.abs(b2) ? '\\gt ' : '\\lt '}${Math.abs(b2)}$ nên $${n(a2)}${a2 < b2 ? '\\lt ' : '\\gt '}${n(b2)}$.`, d: 0.25 }] }],
      tru_diem: ['Trục số thiếu mũi tên, thiếu gốc 0 hoặc chia vạch không đều: trừ 0,25.', 'So sánh hai số âm mà không nêu lí do (so sánh phần số tự nhiên): dễ bị trừ điểm.'] };
  };

  // Bài 2: phép tính
  G['L6-B2'] = () => {
    const a = -R(11, 60), b = R(5, 40), c = -R(5, 50);
    const r1 = a - b, r2 = r1 - c;
    const q = R(2, 12) * pick([1, -1]), k = R(2, 9), pa = q * k * -1;
    const m = R(2, 9), s = -R(2, 12);
    const t1 = pa / -k, t2 = m * s;
    return { slot: 'L6-B2', muc: 'TH', nguon: MH('Bài 2'),
      de: `Thực hiện phép tính<br>a) $${p(a)}-${n(b)}-${p(c)}$ &nbsp;&nbsp;&nbsp; b) $${p(pa)}:${p(-k)}+${n(m)}\\cdot${p(s)}$`, hinh: '',
      tu_khoa: ['Thực hiện phép tính'], cho_hoi: { cho: 'Hai biểu thức', hoi: 'Giá trị của mỗi biểu thức' },
      y: [{ nhan: 'a)', buoc: [
        { t: `$${p(a)}-${n(b)}-${p(c)}=${p(r1)}+${n(-c)}$`, d: 0.25 },
        { t: `$=${n(r2)}$`, d: 0.25 }] },
      { nhan: 'b)', buoc: [
        { t: `$${p(pa)}:${p(-k)}+${n(m)}\\cdot${p(s)}=${n(t1)}+${p(t2)}$`, d: 0.25 },
        { t: `$=${n(t1 + t2)}$`, d: 0.25 }] }],
      tru_diem: ['Trừ một số âm: $a-(-c)=a+c$ — quên đổi dấu là sai cả câu.', 'Làm phép nhân, chia trước phép cộng, trừ.'] };
  };

  // Bài 3: tập hợp, tổng
  G['L6-B3'] = () => {
    const lo = -R(4, 9), hi = R(2, 7); const s1 = pick(['\\lt ', '\\le ']), s2 = pick(['\\lt ', '\\le ']);
    const a = s1 === '\\lt ' ? lo + 1 : lo, b = s2 === '\\lt ' ? hi - 1 : hi;
    const L = []; for (let v = a; v <= b; v++) L.push(v);
    const S_ = L.reduce((u, v) => u + v, 0);
    const k = Math.min(-a, b);
    const conLai = L.filter((v) => Math.abs(v) > k);
    const cap = []; for (let v = k; v >= 1; v--) cap.push(`\\left[${p(-v)}+${v}\\right]`);
    const nhom = conLai.map(p).join('+') + (conLai.length ? '+' : '') + cap.join('+') + '+0';
    return { slot: 'L6-B3', muc: 'TH', nguon: MH('Bài 3'),
      de: `Cho tập hợp $A$ gồm những số nguyên $x$ thỏa mãn $${n(lo)}${s1}x${s2}${n(hi)}$.<br>a) Viết tập hợp $A$ bằng cách liệt kê các phần tử.<br>b) Tính tổng $S$ của các số nguyên $x$ trên.`, hinh: '',
      tu_khoa: ['liệt kê', 'tổng'], cho_hoi: { cho: `Điều kiện $${n(lo)}${s1}x${s2}${n(hi)}$`, hoi: 'Liệt kê; tính tổng' },
      y: [{ nhan: 'a)', buoc: [{ t: `$A=\\{${L.map(n).join(';')}\\}$`, d: 0.5, note: `Chú ý dấu “${s1 === '\\lt ' ? '&lt;' : '≤'}” ở đầu và “${s2 === '\\lt ' ? '&lt;' : '≤'}” ở cuối: ${s1 === '\\lt ' ? 'không' : 'có'} lấy $${n(lo)}$, ${s2 === '\\lt ' ? 'không' : 'có'} lấy $${n(hi)}$.` }] },
      { nhan: 'b)', buoc: [
        { t: `$S=${L.map(p).join('+')}$<br>$S=${nhom}$`, d: 0.25 },
        { t: `$S=${n(S_)}$`, d: 0.25 }] }],
      tru_diem: ['Thiếu hoặc thừa 1 số ở đầu, cuối dãy: trừ 0,25.', 'Nên nhóm các cặp số đối để tính nhanh, tránh cộng sai.'] };
  };

  // Bài 4: tìm số bị trừ, số trừ, tính ax - by
  G['L6-B4'] = () => {
    const x = -R(5, 40), a = R(10, 60), y = -R(5, 40), c = R(5, 40);
    const b = x - a, d = c - y;
    const m = R(2, 5), k = R(2, 5), K = m * x - k * y;
    return { slot: 'L6-B4', muc: 'TH', nguon: MH('Bài 4'),
      de: `Cho $x,\\ y$ là hai số nguyên thỏa mãn $x-${n(a)}=${n(b)}$ và $${n(c)}-y=${n(d)}$.<br>a) Tìm số nguyên $x$ và $y$.<br>b) Tính giá trị biểu thức $K=${m}x-${k}y$.`, hinh: '',
      tu_khoa: ['số nguyên $x$ và $y$', 'giá trị biểu thức'], cho_hoi: { cho: 'Hai đẳng thức', hoi: 'Tìm x (số bị trừ), y (số trừ); tính K' },
      y: [{ nhan: 'a)', buoc: [
        { t: `$x-${n(a)}=${n(b)}$<br>$x=${n(b)}+${n(a)}$<br>$x=${n(x)}$`, d: 0.25, note: 'Số bị trừ = Hiệu + Số trừ.' },
        { t: `$${n(c)}-y=${n(d)}$<br>$y=${n(c)}-${p(d)}$<br>$y=${n(y)}$<br>Vậy $x=${n(x)},\\ y=${n(y)}$`, d: 0.25, note: 'Số trừ = Số bị trừ − Hiệu.' }] },
      { nhan: 'b)', buoc: [
        { t: `Với $x=${n(x)},\\ y=${n(y)}$<br>$K=${m}x-${k}y=${m}\\cdot${p(x)}-${k}\\cdot${p(y)}$`, d: 0.25 },
        { t: `$K=${p(m * x)}+${n(-k * y)}$<br>$K=${n(K)}$`, d: 0.25 }] }],
      tru_diem: ['Tìm số trừ: $y=${n(c)}-${p(d)}$ chứ không phải ${n(d)}-${n(c)}.', 'Thay số âm vào phải đặt trong ngoặc.'] };
  };

  // Bài 5: chia hết, tìm x hai phép
  G['L6-B5'] = () => {
    const pr = pick([2, 3, 5, 7]), N = pr * pr, k = R(1, 9), cong = Math.random() < 0.5;
    const U = [1, -1, pr, -pr, N, -N];
    const X = U.map((u) => (cong ? u - k : u + k));
    const bt = cong ? `x+${k}` : `x-${k}`;
    // b) hai phép
    const loai = R(0, 2); let deb, b1, b2; const xx = Rnz(-12, 12);
    if (loai === 0) { const a = R(20, 60), m = R(2, 6), v = a - m * xx; deb = `${a}-${m}x=${n(v)}`; b1 = `$${m}x=${a}-${p(v)}$<br>$${m}x=${n(m * xx)}$`; b2 = `$x=${p(m * xx)}:${m}$<br>$x=${n(xx)}$`; }
    else if (loai === 1) { const m = R(2, 7), a = Rnz(-30, 30), v = m * xx + a; deb = `${m}x${a < 0 ? '-' : '+'}${Math.abs(a)}=${n(v)}`; b1 = `$${m}x=${n(v)}${a < 0 ? '+' : '-'}${Math.abs(a)}$<br>$${m}x=${n(m * xx)}$`; b2 = `$x=${p(m * xx)}:${m}$<br>$x=${n(xx)}$`; }
    else { const m = pick([-2, -3, 3, 4, 5, -5]), a = R(2, 20), v = xx; const X0 = v * m + a; deb = `(x-${a}):${p(m)}=${n(v)}`; b1 = `$x-${a}=${n(v)}\\cdot${p(m)}$<br>$x-${a}=${n(v * m)}$`; b2 = `$x=${n(v * m)}+${a}$<br>$x=${n(X0)}$`; }
    return { slot: 'L6-B5', muc: 'VD', nguon: MH('Bài 5'),
      de: `Tìm số nguyên $x$ biết<br>a) $-${N}$ chia hết cho $${bt}$ &nbsp;&nbsp;&nbsp; b) $${deb}$`, hinh: '',
      tu_khoa: ['chia hết cho', 'số nguyên $x$'], cho_hoi: { cho: 'Quan hệ chia hết; một đẳng thức', hoi: 'Tất cả số nguyên x' },
      y: [{ nhan: 'a)', buoc: [
        { t: `$-${N}$ chia hết cho $${bt}$ nên $${bt}\\in Ư(${N})$<br>Suy ra $${bt}\\in\\{${U.map(n).join(';')}\\}$`, d: 0.25, note: 'Ước nguyên gồm cả ước âm.' },
        { t: `Vậy $x\\in\\{${X.map(n).join(';')}\\}$`, d: 0.25 }] },
      { nhan: 'b)', buoc: [{ t: '$' + deb + '$<br>' + b1, d: 0.25 }, { t: b2, d: 0.25 }] }],
      tru_diem: ['Chỉ lấy ước dương: mất một nửa số giá trị của $x$.', 'Chuyển vế phải đổi dấu số hạng.'] };
  };
})(HK1.sinh);
