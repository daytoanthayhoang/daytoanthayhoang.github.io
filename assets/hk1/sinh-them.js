/* Bổ sung biến thể cho bộ sinh (Toán 6, Toán 8) – phủ đủ dạng trong đề cương */
(function (S) {
  const G = HK1.gen;
  const { R, pick, shuffle, n, p } = S;
  const MH6 = (c) => ({ tai_lieu: 'Bài sinh tự động theo dạng đề cương', vi_tri: 'Đối chiếu: Đề cương Toán 6 – ' + c });
  const MH8 = (c) => ({ tai_lieu: 'Bài sinh tự động theo dạng đề cương', vi_tri: 'Đối chiếu: Đề cương Toán 8 – ' + c });
  const tron = (cu, moi) => () => (Math.random() < 0.35 ? cu() : pick(moi)());

  /* ---------- Toán 6 · Bài 2: thêm dấu ngoặc, cộng nhiều số, tính hợp lí ---------- */
  const B2cu = G['L6-B2'];
  const yA = [
    () => { const a = R(11, 60), b = R(5, 40), c = R(5, 40), d = R(5, 40);
      const de = `-(${n(-a)}+${n(b)})+(${n(c)}-${n(a)})`; // -(-a+b)+(c-a) = a-b+c-a = c-b
      return [de, [{ t: `$${de}=${n(a)}-${n(b)}+${n(c)}-${n(a)}$`, d: 0.25, note: 'Bỏ ngoặc có dấu “−” đằng trước: đổi dấu mọi số hạng trong ngoặc.' }, { t: `$=(${n(a)}-${n(a)})+${n(c)}-${n(b)}=${n(c - b)}$`, d: 0.25 }]]; },
    () => { const a = R(11, 70), b = R(11, 70), c = R(11, 70); const d = a + R(-9, 9);
      const de = `${p(-a)}+${n(b)}+${p(-c)}+${n(d)}`; return [de, [{ t: `$${de}=\\left[${p(-a)}+${n(d)}\\right]+\\left[${n(b)}+${p(-c)}\\right]$`, d: 0.25, note: 'Nhóm các số hạng có tổng tròn hoặc dễ tính.' }, { t: `$=${p(d - a)}+${p(b - c)}=${n(d - a + b - c)}$`, d: 0.25 }]]; },
    () => { const a = R(100, 400), b = R(10, 99), c = R(10, 99);
      const de = `${n(a)}-(${n(b)}+${n(a)})+(${n(b)}-${n(c)})`; return [de, [{ t: `$${de}=${n(a)}-${n(b)}-${n(a)}+${n(b)}-${n(c)}$`, d: 0.25 }, { t: `$=(${n(a)}-${n(a)})+(${n(b)}-${n(b)})-${n(c)}=${n(-c)}$`, d: 0.25 }]]; }
  ];
  const yB = [
    () => { const k = R(12, 89), m = R(11, 89), nn = 100 - m; const de = `${n(k)}\\cdot${p(-m)}+${n(k)}\\cdot${p(-nn)}`;
      return [de, [{ t: `$${de}=${n(k)}\\cdot\\left[${p(-m)}+${p(-nn)}\\right]$`, d: 0.25, note: 'Tính chất phân phối: $a\\cdot b+a\\cdot c=a\\cdot(b+c)$.' }, { t: `$=${n(k)}\\cdot${p(-100)}=${n(-100 * k)}$`, d: 0.25 }]]; },
    () => { const a = R(11, 99), b = pick([4, 8, 2]), c = 100 / (b === 4 ? 4 : b === 8 ? 8 : 2) * (b === 8 ? 1 : 1); const cc = b === 4 ? 25 : b === 8 ? 125 : 50;
      const de = `${p(-cc)}\\cdot${n(a)}\\cdot${p(-b)}`; return [de, [{ t: `$${de}=\\left[${p(-cc)}\\cdot${p(-b)}\\right]\\cdot${n(a)}$`, d: 0.25, note: 'Giao hoán, kết hợp để nhân thành số tròn.' }, { t: `$=${n(cc * b)}\\cdot${n(a)}=${n(cc * b * a)}$`, d: 0.25 }]]; },
    () => { const k = R(12, 60), m = R(105, 160), nn = m - 100; const de = `${n(k)}\\cdot${n(m)}-${n(k)}\\cdot${n(nn)}`;
      return [de, [{ t: `$${de}=${n(k)}\\cdot(${n(m)}-${n(nn)})$`, d: 0.25 }, { t: `$=${n(k)}\\cdot100=${n(100 * k)}$`, d: 0.25 }]]; }
  ];
  G['L6-B2'] = tron(B2cu, [() => {
    const A = pick(yA)(), B = pick(yB)();
    return { slot: 'L6-B2', muc: 'TH', nguon: MH6('Quy tắc dấu ngoặc, tính hợp lí'), hinh: '',
      de: `Thực hiện phép tính (tính hợp lí nếu có thể)<br>a) $${A[0]}$ &nbsp;&nbsp;&nbsp; b) $${B[0]}$`,
      tu_khoa: ['tính hợp lí'], cho_hoi: { cho: 'Hai biểu thức', hoi: 'Giá trị, tính nhanh' },
      y: [{ nhan: 'a)', buoc: A[1] }, { nhan: 'b)', buoc: B[1] }],
      tru_diem: ['Bỏ ngoặc có dấu “−” mà không đổi dấu các số hạng.', 'Tính đúng kết quả nhưng không thể hiện bước nhóm/tính chất: vẫn đủ điểm nếu các bước đúng.'] };
  }]);

  /* ---------- Toán 6 · Bài 4: thêm tìm số hạng, các biểu thức K khác ---------- */
  const B4cu = G['L6-B4'];
  G['L6-B4'] = tron(B4cu, [() => {
    const x = -R(5, 40), a = R(10, 60), y = R(-30, -4), c = R(2, 9);
    const b = x + a, d = c * y;
    const kieu = R(0, 2); let K, KS, Kv;
    if (kieu === 0) { const m = R(2, 5), k = R(2, 5); K = `${m}x+${k}y`; Kv = m * x + k * y; KS = [`${m}\\cdot${p(x)}+${k}\\cdot${p(y)}`, `${p(m * x)}+${p(k * y)}`]; }
    else if (kieu === 1) { K = 'x\\cdot y-(x+y)'; Kv = x * y - (x + y); KS = [`${p(x)}\\cdot${p(y)}-\\left[${p(x)}+${p(y)}\\right]`, `${n(x * y)}-${p(x + y)}`]; }
    else { const m = R(2, 4); K = `${m}(x-y)`; Kv = m * (x - y); KS = [`${m}\\cdot\\left[${p(x)}-${p(y)}\\right]`, `${m}\\cdot${p(x - y)}`]; }
    return { slot: 'L6-B4', muc: 'TH', nguon: MH6('Tìm số hạng, thừa số chưa biết'), hinh: '',
      de: `Cho $x,\\ y$ là hai số nguyên thỏa mãn $x+${n(a)}=${n(b)}$ và $${c}\\cdot y=${n(d)}$.<br>a) Tìm số nguyên $x$ và $y$.<br>b) Tính giá trị biểu thức $K=${K}$.`,
      tu_khoa: ['số nguyên $x$ và $y$', 'giá trị biểu thức'], cho_hoi: { cho: 'Hai đẳng thức', hoi: 'Tìm x (số hạng), y (thừa số); tính K' },
      y: [{ nhan: 'a)', buoc: [{ t: `$x+${n(a)}=${n(b)}$<br>$x=${n(b)}-${n(a)}$<br>$x=${n(x)}$`, d: 0.25, note: 'Số hạng = Tổng − Số hạng đã biết.' },
        { t: `$${c}\\cdot y=${n(d)}$<br>$y=${p(d)}:${c}$<br>$y=${n(y)}$<br>Vậy $x=${n(x)},\\ y=${n(y)}$`, d: 0.25, note: 'Thừa số = Tích : Thừa số đã biết.' }] },
      { nhan: 'b)', buoc: [{ t: `$K=${KS[0]}$`, d: 0.25 }, { t: `$K=${KS[1]}=${n(Kv)}$`, d: 0.25 }] }],
      tru_diem: ['Thay số âm vào biểu thức phải đặt trong ngoặc.'] };
  }]);

  /* ---------- Toán 6 · Bài 5: thêm dạng ước/bội có điều kiện ---------- */
  const B5cu = G['L6-B5'];
  const uoc = (N) => { const o = []; for (let i = 1; i <= N; i++) if (N % i === 0) o.push(i); return o; };
  G['L6-B5'] = tron(B5cu, [() => {
    const N = pick([6, 8, 10, 12, 15, 18, 20]), U = uoc(N), am = Math.random() < 0.5;
    const ds = am ? U.map((u) => -u) : U.flatMap((u) => [u, -u]);
    const pb = pick([3, 4, 5, 6, 7]), lo = -R(15, 30), hi = R(10, 30);
    const B = []; for (let v = Math.ceil((lo + 1) / pb) * pb; v < hi; v += pb) B.push(v);
    return { slot: 'L6-B5', muc: 'VD', nguon: MH6('Ước và bội'), hinh: '',
      de: `a) Tìm các số nguyên $x$ biết $x\\in Ư(${N})$${am ? ' và $x\\lt 0$' : ''}.<br>b) Tìm các số nguyên $x$ là bội của $${pb}$ thỏa mãn $${n(lo)}\\lt x\\lt ${n(hi)}$.`,
      tu_khoa: am ? ['$x\\lt 0$', 'bội của'] : ['bội của'], cho_hoi: { cho: 'Điều kiện ước, bội', hoi: 'Liệt kê các số nguyên x' },
      y: [{ nhan: 'a)', buoc: [{ t: `Các ước nguyên dương của $${N}$ là: $${U.join(';\\ ')}$`, d: 0.25 }, { t: `Vậy $x\\in\\{${ds.map(n).join(';')}\\}$`, d: 0.25, note: am ? 'Chỉ lấy các ước âm.' : 'Ước nguyên gồm cả ước âm.' }] },
      { nhan: 'b)', buoc: [{ t: `Các bội của $${pb}$ là $0;\\ \\pm${pb};\\ \\pm${2 * pb};\\ \\ldots$`, d: 0.25 }, { t: `Vì $${n(lo)}\\lt x\\lt ${n(hi)}$ nên $x\\in\\{${B.map(n).join(';')}\\}$`, d: 0.25, note: 'Số 0 là bội của mọi số nguyên khác 0.' }] }],
      tru_diem: ['Quên số 0 hoặc quên các bội âm.'] };
  }]);

  /* ---------- Toán 6 · Bổ trợ: ước, bội (tự luận ngắn) ---------- */
  G['L6-BT-UB'] = () => { const b = G['L6-B5'](); return Object.assign(b, { slot: 'L6-BT-UB' }); };
  /* ---------- Toán 6 · Bổ trợ: số học trắc nghiệm ---------- */
  G['L6-BT-SO'] = () => {
    const k = R(0, 2);
    if (k === 0) { const a = -R(11, 60), b = -R(11, 60), s = a + b; return Object.assign({ slot: 'L6-BT-SO', muc: 'TH', nguon: MH6('Cộng hai số nguyên âm'), hinh: '', de: `Kết quả của phép tính $${p(a)}+${p(b)}$ là`, tu_khoa: [], giai_thich: `Cộng hai số nguyên âm: cộng hai phần số tự nhiên rồi đặt dấu “−”: $${n(s)}$.` }, S.tn(`$${n(s)}$`, [`$${n(-s)}$`, `$${n(a - b)}$`, `$${n(b - a)}$`])); }
    if (k === 1) { const a = -R(2, 12), b = -R(2, 12), t = a * b; return Object.assign({ slot: 'L6-BT-SO', muc: 'TH', nguon: MH6('Nhân hai số nguyên'), hinh: '', de: `Kết quả của phép tính $${p(a)}\\cdot${p(b)}$ là`, tu_khoa: [], giai_thich: `Tích hai số nguyên cùng dấu là số dương: $${n(t)}$.` }, S.tn(`$${n(t)}$`, [`$${n(-t)}$`, `$${n(a + b)}$`, `$${n(-(a + b))}$`])); }
    const N = pick([12, 18, 20, 24, 30]); const c = uoc(N).length * 2;
    return Object.assign({ slot: 'L6-BT-SO', muc: 'TH', nguon: MH6('Ước của số nguyên'), hinh: '', de: `Số nguyên $${N}$ có bao nhiêu ước nguyên?`, tu_khoa: ['ước nguyên'], giai_thich: `$${N}$ có ${c / 2} ước nguyên dương, mỗi ước dương có một ước âm tương ứng nên có ${c} ước nguyên.` }, S.tn(String(c), [String(c / 2), String(c + 2), String(c - 1)]));
  };

  /* ---------- Toán 8 · Bổ trợ: rút gọn biểu thức bằng hằng đẳng thức ---------- */
  const mono = (c, v, dau) => { if (c === 0) return ''; const a = Math.abs(c); const cs = (a === 1 && v) ? '' : String(a); return (c < 0 ? '-' : (dau ? '+' : '')) + cs + v; };
  const poly = (ts) => { const t = ts.filter((x) => x[0] !== 0); return t.length ? t.map((x, i) => mono(x[0], x[1], i > 0)).join('') : '0'; };
  const rg = (k) => {
    const a = R(1, 6), b = R(1, 6);
    let de, b1, b2, kq;
    if (k === 0) { // (x+a)^2 - (x-b)(x+b) = 2ax + a^2 + b^2
      de = `(x+${a})^2-(x-${b})(x+${b})`; b1 = `x^2+${2 * a}x+${a * a}-(x^2-${b * b})`; b2 = `x^2+${2 * a}x+${a * a}-x^2+${b * b}`; kq = poly([[2 * a, 'x'], [a * a + b * b, '']]);
    } else if (k === 1) { // (2x-a)^2 - 4x(x-b) = (-4a+4b)x + a^2
      de = `(2x-${a})^2-4x(x-${b})`; b1 = `4x^2-${4 * a}x+${a * a}-(4x^2-${4 * b}x)`; b2 = `4x^2-${4 * a}x+${a * a}-4x^2+${4 * b}x`; kq = poly([[4 * b - 4 * a, 'x'], [a * a, '']]);
    } else if (k === 2) { // (x+a)(x^2-ax+a^2) - x^3 = a^3
      de = `(x+${a})(x^2-${a === 1 ? '' : a}x+${a * a})-x^3`; b1 = `x^3+${a ** 3}-x^3`; b2 = `(x^3-x^3)+${a ** 3}`; kq = String(a ** 3);
    } else if (k === 3) { // (x-a)^3 - x(x^2 - 3a x) = 3a^2 x - a^3
      de = `(x-${a})^3-x(x^2-${3 * a}x)`; b1 = `x^3-${3 * a}x^2+${3 * a * a}x-${a ** 3}-(x^3-${3 * a}x^2)`; b2 = `x^3-${3 * a}x^2+${3 * a * a}x-${a ** 3}-x^3+${3 * a}x^2`; kq = poly([[3 * a * a, 'x'], [-(a ** 3), '']]);
    } else { // (x+a)^2 + (x-a)^2 - 2x^2 = 2a^2
      de = `(x+${a})^2+(x-${a})^2-2x^2`; b1 = `x^2+${2 * a}x+${a * a}+x^2-${2 * a}x+${a * a}-2x^2`; b2 = `(x^2+x^2-2x^2)+(${2 * a}x-${2 * a}x)+(${a * a}+${a * a})`; kq = String(2 * a * a);
    }
    return { de, b1, b2, kq, kn: !/x/.test(kq) };
  };
  G['L8-BT-RG'] = () => {
    const { de, b1, b2, kq, kn } = rg(R(0, 4));
    return { slot: 'L8-BT-RG', muc: 'TH', nguon: MH8('Dạng 4: Rút gọn biểu thức bằng hằng đẳng thức'), hinh: '',
      de: `Rút gọn biểu thức $A=${de}$.` + (kn ? ' Chứng tỏ giá trị của $A$ không phụ thuộc vào giá trị của biến $x$.' : ''),
      tu_khoa: kn ? ['Rút gọn', 'không phụ thuộc'] : ['Rút gọn'], cho_hoi: { cho: 'Biểu thức có hằng đẳng thức', hoi: kn ? 'Rút gọn, kết luận không phụ thuộc x' : 'Biểu thức thu gọn' },
      y: [{ nhan: '', buoc: [{ t: `$A=${b1}$`, d: 0.25, note: 'Khai triển từng hằng đẳng thức, giữ ngoặc khi phía trước có dấu “−”.' }, { t: `$A=${b2}$`, d: 0.25 }, { t: `$A=${kq}$` + (kn ? `. Vậy giá trị của $A$ không phụ thuộc vào giá trị của biến $x$.` : ''), d: 0.25 }] }],
      tru_diem: ['Bỏ ngoặc có dấu “−” đằng trước mà không đổi dấu: sai kết quả.'] };
  };
  G['L8-B1'] = () => {
    const ks = shuffle([0, 1, 2, 3, 4]).slice(0, 3), Y = ks.map(rg);
    return { slot: 'L8-B1', muc: 'TH', nguon: { tai_lieu: 'Bài sinh tự động theo dạng đề minh họa', vi_tri: 'Đối chiếu: Đề minh họa Toán 8 – Bài 1' }, hinh: '',
      de: 'Rút gọn các biểu thức sau:<br>' + Y.map((y, i) => `${'abc'[i]}) $${y.de}$`).join(' &nbsp;&nbsp;&nbsp; '),
      tu_khoa: ['Rút gọn'], cho_hoi: { cho: 'Ba biểu thức có hằng đẳng thức', hoi: 'Biểu thức thu gọn' },
      y: Y.map((y, i) => ({ nhan: 'abc'[i] + ')', buoc: [{ t: `$${y.de}=${y.b1}$`, d: 0.25, note: 'Khai triển hằng đẳng thức và nhân đơn thức với đa thức; giữ ngoặc khi phía trước có dấu “−”.' }, { t: `$=${y.b2}=${y.kq}$`, d: 0.25 }] })),
      tru_diem: ['Bỏ ngoặc có dấu “−” đằng trước mà không đổi dấu: sai kết quả.', 'Thu gọn chưa hết các hạng tử đồng dạng: chưa đủ điểm.'] };
  };
})(HK1.sinh);
