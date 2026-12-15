/* Bộ sinh bài tự động – Toán 8 cuối HK I (bám đề minh họa) */
(function (S) {
  const G = HK1.gen = HK1.gen || {};
  const MH = (cau) => ({ tai_lieu: 'Bài sinh tự động theo dạng đề minh họa', vi_tri: 'Đối chiếu: Đề minh họa Toán 8 – ' + cau });
  const { R, pick, shuffle, tn } = S;
  const fr = (a, b) => `\\dfrac{${a}}{${b}}`;
  const tamGiac = () => pick([['A', 'B', 'C'], ['M', 'N', 'P'], ['D', 'E', 'F'], ['A', 'B', 'C'], ['H', 'I', 'K']]);

  G['L8-TN7'] = () => {
    const [A, B, C] = tamGiac(); const [M, N] = pick([['M', 'N'], ['E', 'F'], ['I', 'K'], ['Q', 'R']]).map((x) => (x === A || x === B || x === C ? x.toLowerCase() : x));
    const dungs = [`$${fr(A + M, M + B)}=${fr(A + N, N + C)}$`, `$${fr(A + M, A + B)}=${fr(A + N, A + C)}$`, `$${fr(M + B, A + B)}=${fr(N + C, A + C)}$`];
    const nh = [`$${fr(A + M, A + B)}=${fr(A + N, N + C)}$`, `$${fr(A + M, M + B)}=${fr(N + C, A + N)}$`, `$${fr(M + B, A + B)}=${fr(A + N, A + C)}$`, `$${fr(A + M, M + B)}=${fr(A + C, A + N)}$`];
    const r = tn(pick(dungs), shuffle(nh));
    return Object.assign({ slot: 'L8-TN7', muc: 'NB', nguon: MH('Câu 7'), hinh: '',
      de: `Cho tam giác $${A}${B}${C}$ có $${M}$ thuộc cạnh $${A}${B}$, $${N}$ thuộc cạnh $${A}${C}$ và $${M}${N}\\parallel ${B}${C}$. Khẳng định nào sau đây <b>đúng</b>?`,
      tu_khoa: ['song song', 'đúng'], cho_hoi: { cho: `$${M}${N}\\parallel ${B}${C}$`, hoi: 'Tỉ số đúng theo định lí Thalès' },
      giai_thich: `Định lí Thalès: đoạn trên cạnh $${A}${B}$ và đoạn tương ứng trên cạnh $${A}${C}$ lập thành tỉ lệ: $${fr(A + M, A + B)}=${fr(A + N, A + C)}$, $${fr(A + M, M + B)}=${fr(A + N, N + C)}$, $${fr(M + B, A + B)}=${fr(N + C, A + C)}$. Mẹo: tử và mẫu ở hai vế phải “cùng vị trí”.` }, r);
  };

  G['L8-TN8'] = () => {
    const [A, B, C] = tamGiac(); const D = pick(['D', 'E', 'I']);
    const dung = pick([`$${fr(D + B, D + C)}=${fr(A + B, A + C)}$`, `$${fr(D + C, D + B)}=${fr(A + C, A + B)}$`]);
    const r = tn(dung, shuffle([`$${fr(D + B, D + C)}=${fr(A + C, A + B)}$`, `$${fr(D + B, D + C)}=${fr(A + B, B + C)}$`, `$${fr(D + B, B + C)}=${fr(A + B, A + C)}$`]));
    return Object.assign({ slot: 'L8-TN8', muc: 'NB', nguon: MH('Câu 8'), hinh: '',
      de: `Cho tam giác $${A}${B}${C}$ có $${A}${D}$ là đường phân giác của góc $${A}$ $(${D}\\in ${B}${C})$. Khẳng định nào sau đây <b>đúng</b>?`,
      tu_khoa: ['đường phân giác', 'đúng'], cho_hoi: { cho: `$${A}${D}$ là phân giác`, hoi: 'Tỉ số đúng' },
      giai_thich: `Đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề: $${fr(D + B, D + C)}=${fr(A + B, A + C)}$ (đoạn kề $${B}$ ứng với cạnh $${A}${B}$).` }, r);
  };

  /* --- Bài 1: phân tích đa thức thành nhân tử --- */
  const mono = (c, v, dau) => { // c: hệ số (khác 0), v: phần biến; dau: có in dấu + khi dương
    if (c === 0) return '';
    const a = Math.abs(c); const cs = (a === 1 && v) ? '' : String(a);
    return (c < 0 ? '-' : (dau ? '+' : '')) + cs + v;
  };
  const poly = (terms) => terms.map((t, i) => mono(t[0], t[1], i > 0)).join('');
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  G['L8-B1'] = () => {
    // a) đặt nhân tử chung
    let g, u, v; do { g = R(2, 7); u = R(1, 5); v = R(1, 5); } while (gcd(u, v) !== 1 || u === v);
    const loaiA = R(0, 1);
    let ya, a1, a2;
    if (loaiA === 0) { ya = poly([[g * u, 'x^2y'], [-g * v, 'xy^2']]); a1 = `${g}xy\\cdot ${mono(u, 'x')}-${g}xy\\cdot ${mono(v, 'y')}`; a2 = `${g}xy(${poly([[u, 'x'], [-v, 'y']])})`; }
    else { ya = poly([[g * u, 'x^3'], [-g * v, 'x^2']]); a1 = `${g}x^2\\cdot ${mono(u, 'x')}-${g}x^2\\cdot ${v}`; a2 = `${g}x^2(${poly([[u, 'x'], [-v, '']])})`; }
    // b) hằng đẳng thức
    const m = R(1, 5), k = R(1, 7), sg = pick([1, -1]), loaiB = R(0, 2);
    let yb, b1, b2;
    if (loaiB < 2) { yb = poly([[m * m, 'x^2'], [2 * m * k * sg, 'x'], [k * k, '']]); b1 = `${m === 1 ? 'x' : '(' + m + 'x)'}^2${sg > 0 ? '+' : '-'}2\\cdot ${m === 1 ? '' : m}x\\cdot ${k}+${k}^2`; b2 = `(${poly([[m, 'x'], [sg * k, '']])})^2`; }
    else { yb = poly([[m * m, 'x^2'], [-k * k, '']]); b1 = `${m === 1 ? 'x' : '(' + m + 'x)'}^2-${k}^2`; b2 = `(${poly([[m, 'x'], [-k, '']])})(${poly([[m, 'x'], [k, '']])})`; }
    // c) nhóm: (x + s1 y)(x + s2 k)
    const s1 = pick([1, -1]), s2 = pick([1, -1]), kc = R(2, 9);
    const yc = poly([[1, 'x^2'], [s1, 'xy'], [s2 * kc, 'x'], [s1 * s2 * kc, 'y']]);
    const c1 = `(${poly([[1, 'x^2'], [s1, 'xy']])})+(${poly([[s2 * kc, 'x'], [s1 * s2 * kc, 'y']])})`;
    const xy = poly([[1, 'x'], [s1, 'y']]);
    const c2 = `x(${xy})${s2 > 0 ? '+' : '-'}${kc}(${xy})`;
    const c3 = `(${xy})(${poly([[1, 'x'], [s2 * kc, '']])})`;
    // d) phối hợp: (x ± k)^2 - (my)^2
    const kd = R(1, 6), sd = pick([1, -1]), md = R(1, 6);
    const yd = poly([[1, 'x^2'], [2 * kd * sd, 'x'], [kd * kd, ''], [-md * md, 'y^2']]);
    const xk = poly([[1, 'x'], [sd * kd, '']]);
    const d1 = `(${poly([[1, 'x^2'], [2 * kd * sd, 'x'], [kd * kd, '']])})-${md * md === 1 ? '' : md * md}y^2`;
    const d2 = `(${xk})^2-${md === 1 ? 'y' : '(' + md + 'y)'}^2`;
    const d3 = `(${xk}-${md === 1 ? '' : md}y)(${xk}+${md === 1 ? '' : md}y)`;
    return { slot: 'L8-B1', muc: 'TH', nguon: MH('Bài 1'), hinh: '',
      de: `Phân tích các đa thức sau thành nhân tử:<br>a) $${ya}$ &nbsp;&nbsp;&nbsp; b) $${yb}$<br>c) $${yc}$ &nbsp;&nbsp;&nbsp; d) $${yd}$`,
      tu_khoa: ['Phân tích các đa thức sau thành nhân tử'], cho_hoi: { cho: 'Bốn đa thức', hoi: 'Viết mỗi đa thức thành tích' },
      y: [{ nhan: 'a)', buoc: [{ t: `$${ya}=${a1}$`, d: 0.25 }, { t: `$=${a2}$`, d: 0.25 }] },
      { nhan: 'b)', buoc: [{ t: `$${yb}=${b1}$`, d: 0.25, note: loaiB < 2 ? 'Nhận dạng bình phương của một tổng/hiệu.' : 'Nhận dạng hiệu hai bình phương.' }, { t: `$=${b2}$`, d: 0.25 }] },
      { nhan: 'c)', buoc: [{ t: `$${yc}=${c1}$`, d: 0.25, note: 'Nhóm để mỗi nhóm có nhân tử chung, xuất hiện nhân tử giống nhau.' }, { t: `$=${c2}$`, d: 0.25 }, { t: `$=${c3}$`, d: 0.25 }] },
      { nhan: 'd)', buoc: [{ t: `$${yd}=${d1}$`, d: 0.25 }, { t: `$=${d2}$`, d: 0.25 }, { t: `$=${d3}$`, d: 0.25 }] }],
      tru_diem: ['Nhóm có dấu “−” trước ngoặc phải đổi dấu các hạng tử trong ngoặc.', 'Chưa phân tích triệt để (còn nhân tử phân tích tiếp được): chưa đủ điểm.'] };
  };

  /* --- Bài 2: biểu đồ hình quạt tròn --- */
  const quat = (ds) => {
    const W = 380, cx = 110, cy = 110, r = 95, mau = ['#5b9bd5', '#ed7d31', '#a5a5a5', '#ffc000', '#70ad47'];
    let a0 = -Math.PI / 2, s = `<svg viewBox="0 0 ${W} 230" class="hinh-svg">`;
    ds.forEach((d, i) => {
      const a1 = a0 + 2 * Math.PI * d[1] / 100, big = d[1] > 50 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      s += `<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${big} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${mau[i]}" stroke="#fff" stroke-width="2"/>`;
      const am = (a0 + a1) / 2, rr = d[1] < 9 ? 1.16 : 0.62; s += `<text x="${(cx + rr * r * Math.cos(am)).toFixed(1)}" y="${(cy + rr * r * Math.sin(am) + 5).toFixed(1)}" font-size="14" font-weight="bold" text-anchor="middle" fill="#000">${d[1]}%</text>`;
      s += `<rect x="232" y="${30 + i * 28}" width="14" height="14" fill="${mau[i]}"/><text x="252" y="${42 + i * 28}" font-size="13">${d[0]}</text>`;
      a0 = a1;
    });
    return s + '</svg>';
  };
  G['L8-B2'] = () => {
    const chuDe = pick([
      { ten: 'môn thể thao yêu thích nhất', ds: ['Bóng đá', 'Cầu lông', 'Bơi lội', 'Cờ vua', 'Bóng rổ'], dv: 'học sinh' },
      { ten: 'loại trái cây yêu thích nhất', ds: ['Xoài', 'Cam', 'Dưa hấu', 'Chuối', 'Ổi'], dv: 'học sinh' },
      { ten: 'phương tiện đến trường', ds: ['Xe đạp', 'Xe buýt', 'Đi bộ', 'Bố mẹ đưa', 'Xe đưa rước'], dv: 'học sinh' },
      { ten: 'thể loại sách yêu thích', ds: ['Truyện tranh', 'Khoa học', 'Văn học', 'Lịch sử', 'Kĩ năng sống'], dv: 'học sinh' }
    ]);
    const k = pick([4, 5]); let pc;
    do { pc = []; let con = 100; for (let i = 0; i < k - 1; i++) { const v = 5 * R(1, Math.min(9, Math.floor(con / 5) - (k - 1 - i))); pc.push(v); con -= v; } pc.push(con); }
    while (pc.some((v) => v <= 0) || new Set(pc).size < k || pc.filter((v) => v === Math.max(...pc)).length > 1);
    const ds = shuffle(chuDe.ds).slice(0, k).map((t, i) => [t, pc[i]]);
    const N = 20 * R(12, 30);
    const sx = ds.slice().sort((a, b) => b[1] - a[1]);
    const qb = pick(ds.filter((d) => d !== sx[0]));
    const [c1, c2] = [sx[0], pick(sx.slice(1).filter((d) => d !== qb))];
    const sl = (d) => N * d[1] / 100;
    return { slot: 'L8-B2', muc: 'TH', nguon: MH('Bài 2'), hinh: quat(ds),
      de: `Biểu đồ hình quạt tròn bên biểu diễn kết quả khảo sát về ${chuDe.ten} của học sinh khối 8 ở một trường THCS (mỗi học sinh chỉ chọn một phương án). Biết khối 8 của trường có $${S.n(N)}$ học sinh.<br>a) Phương án nào được chọn nhiều nhất? Phương án nào được chọn ít nhất?<br>b) Tính số học sinh khối 8 chọn “${qb[0]}”.<br>c) Số học sinh chọn “${c1[0]}” nhiều hơn số học sinh chọn “${c2[0]}” bao nhiêu em?`,
      tu_khoa: ['nhiều nhất', 'ít nhất', 'nhiều hơn'], cho_hoi: { cho: `Tỉ lệ phần trăm và tổng $${N}$ học sinh`, hoi: 'Lớn nhất, nhỏ nhất; số học sinh; hiệu' },
      y: [{ nhan: 'a)', buoc: [{ t: `Phương án được chọn nhiều nhất là “${sx[0][0]}” ($${sx[0][1]}\\%$).`, d: 0.25 }, { t: `Phương án được chọn ít nhất là “${sx[k - 1][0]}” ($${sx[k - 1][1]}\\%$).`, d: 0.25 }] },
      { nhan: 'b)', buoc: [{ t: `Số học sinh chọn “${qb[0]}” là: $${S.n(N)}\\cdot ${qb[1]}\\%=${S.n(sl(qb))}$ (học sinh).`, d: 0.5 }] },
      { nhan: 'c)', buoc: [{ t: `Số học sinh chọn “${c1[0]}”: $${S.n(N)}\\cdot ${c1[1]}\\%=${S.n(sl(c1))}$ (học sinh); chọn “${c2[0]}”: $${S.n(N)}\\cdot ${c2[1]}\\%=${S.n(sl(c2))}$ (học sinh).`, d: 0.25 },
        { t: `Số học sinh chọn “${c1[0]}” nhiều hơn chọn “${c2[0]}” là: $${S.n(sl(c1))}-${S.n(sl(c2))}=${S.n(sl(c1) - sl(c2))}$ (học sinh).`, d: 0.25 }] }],
      tru_diem: ['Thiếu đơn vị “(học sinh)”.', 'Có thể tính nhanh câu c: $N\\cdot(' + c1[1] + '\\%-' + c2[1] + '\\%)$, vẫn đủ điểm.'] };
  };
})(HK1.sinh);
