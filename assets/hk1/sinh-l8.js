/* Bộ sinh bài tự động – Toán 8 cuối HK I (bám đề minh họa) */
(function (S) {
  const G = HK1.gen = HK1.gen || {};
  const MH = (cau) => ({ tai_lieu: 'Bài sinh tự động theo dạng đề minh họa', vi_tri: 'Đối chiếu: Đề minh họa Toán 8 – ' + cau });
  const { R, pick, shuffle, tn } = S;
  const fr = (a, b) => `\\dfrac{${a}}{${b}}`;
  const tamGiac = () => pick([['A', 'B', 'C'], ['M', 'N', 'P'], ['D', 'E', 'F'], ['A', 'B', 'C'], ['H', 'I', 'K']]);

  const sx = (v) => S.vn(v);
  const ba = (dung, ds, du) => { const o = []; ds.concat(du).forEach((v) => { if (v !== dung && !o.includes(v)) o.push(v); }); return o.slice(0, 3); };
  const diem2 = (tg) => { const all = ['M', 'N', 'E', 'F', 'I', 'K', 'Q', 'R', 'P', 'H']; const f = all.filter((x) => !tg.includes(x)); const i = R(0, f.length - 2); return [f[i], f[i + 1]]; };
  G['L8-TN7'] = () => {
    const [A, B, C] = tamGiac(); const [M, N] = diem2([A, B, C]);
    const kieu = pick([0, 1, 2, 2, 2, 3, 3]);
    const base = { slot: 'L8-TN7', muc: 'NB', nguon: MH('Câu 7'), hinh: '' };
    const gt = `Cho tam giác $${A}${B}${C}$ có $${M}\\in ${A}${B}$, $${N}\\in ${A}${C}$ và $${M}${N}\\parallel ${B}${C}$.`;
    const dungs = [`$${fr(A + M, M + B)}=${fr(A + N, N + C)}$`, `$${fr(A + M, A + B)}=${fr(A + N, A + C)}$`, `$${fr(M + B, A + B)}=${fr(N + C, A + C)}$`];
    const sais = [`$${fr(A + M, A + B)}=${fr(A + N, N + C)}$`, `$${fr(A + M, M + B)}=${fr(N + C, A + N)}$`, `$${fr(M + B, A + B)}=${fr(A + N, A + C)}$`, `$${fr(A + M, M + B)}=${fr(A + C, A + N)}$`];
    const meo = `Định lí Thalès: $${fr(A + M, A + B)}=${fr(A + N, A + C)}$, $${fr(A + M, M + B)}=${fr(A + N, N + C)}$, $${fr(M + B, A + B)}=${fr(N + C, A + C)}$ — tử và mẫu hai vế phải ở “cùng vị trí”.`;
    if (kieu === 0) return Object.assign(base, { de: gt + ' Khẳng định nào sau đây <b>đúng</b>?', tu_khoa: ['song song', 'đúng'], cho_hoi: { cho: `$${M}${N}\\parallel ${B}${C}$`, hoi: 'Tỉ số đúng' }, giai_thich: meo }, tn(pick(dungs), shuffle(sais)));
    if (kieu === 1) return Object.assign(base, { de: gt + ' Khẳng định nào sau đây <b>sai</b>?', tu_khoa: ['song song', 'sai'], cho_hoi: { cho: `$${M}${N}\\parallel ${B}${C}$`, hoi: 'Tỉ số SAI' }, giai_thich: meo }, tn(pick(sais), shuffle(dungs)));
    if (kieu === 2) {
      let am, mb, an; do { am = R(2, 9); mb = R(2, 9); an = R(2, 12); } while ((an * mb) % am || am === mb);
      const nc = an * mb / am;
      return Object.assign(base, { muc: 'TH', de: gt + ` Biết $${A}${M}=${am}$ cm, $${M}${B}=${mb}$ cm, $${A}${N}=${an}$ cm. Độ dài $${N}${C}$ là`, tu_khoa: ['song song', `$${N}${C}$`], cho_hoi: { cho: 'AM, MB, AN', hoi: 'NC' },
        giai_thich: `$${fr(A + M, M + B)}=${fr(A + N, N + C)}\\Rightarrow ${N}${C}=${fr(an + '\\cdot' + mb, am)}=${nc}$ (cm).` }, tn(`$${nc}$ cm`, ba(`$${nc}$ cm`, shuffle([`$${sx(an * am / mb)}$ cm`, `$${an + mb - am}$ cm`, `$${nc + an}$ cm`, `$${sx(am * mb / an)}$ cm`]), [`$${nc + 1}$ cm`, `$${nc + 2}$ cm`, `$${nc + 3}$ cm`])));
    }
    const bc = 2 * R(3, 25);
    return Object.assign(base, { muc: 'TH', de: `Cho tam giác $${A}${B}${C}$ có $${M}$, $${N}$ lần lượt là trung điểm của $${A}${B}$, $${A}${C}$. Biết $${B}${C}=${bc}$ cm. Độ dài $${M}${N}$ là`, tu_khoa: ['trung điểm'], cho_hoi: { cho: 'Hai trung điểm, BC', hoi: 'MN' },
      giai_thich: `$${M}${N}$ là đường trung bình nên $${M}${N}=${fr(B + C, 2)}=${bc / 2}$ cm.` }, tn(`$${bc / 2}$ cm`, shuffle([`$${bc * 2}$ cm`, `$${bc}$ cm`, `$${bc / 2 + 2}$ cm`])));
  };

  G['L8-TN8'] = () => {
    const [A, B, C] = tamGiac(); const D = pick(['D', 'E', 'I'].filter((x) => ![A, B, C].includes(x)));
    const gt = `Cho tam giác $${A}${B}${C}$ có $${A}${D}$ là đường phân giác của góc $${A}$ $(${D}\\in ${B}${C})$.`;
    const base = { slot: 'L8-TN8', muc: 'NB', nguon: MH('Câu 8'), hinh: '' };
    const kieu = R(0, 2);
    if (kieu === 0) {
      const dung = pick([`$${fr(D + B, D + C)}=${fr(A + B, A + C)}$`, `$${fr(D + C, D + B)}=${fr(A + C, A + B)}$`, `$${fr(D + B, A + B)}=${fr(D + C, A + C)}$`]);
      return Object.assign(base, { de: gt + ' Khẳng định nào sau đây <b>đúng</b>?', tu_khoa: ['đường phân giác', 'đúng'], cho_hoi: { cho: 'AD phân giác', hoi: 'Tỉ số đúng' },
        giai_thich: `Phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề: $${fr(D + B, D + C)}=${fr(A + B, A + C)}$ (đoạn kề $${B}$ ứng với cạnh $${A}${B}$).` },
        tn(dung, shuffle([`$${fr(D + B, D + C)}=${fr(A + C, A + B)}$`, `$${fr(D + B, D + C)}=${fr(A + B, B + C)}$`, `$${fr(D + B, B + C)}=${fr(A + B, A + C)}$`])));
    }
    let ab, ac, bc; do { ab = R(3, 15); ac = R(3, 15); bc = R(4, 20); } while (ab === ac || (bc * ab) % (ab + ac) || bc >= ab + ac || bc <= Math.abs(ab - ac));
    const db = bc * ab / (ab + ac), dc = bc - db;
    if (kieu === 1) return Object.assign(base, { muc: 'TH', de: gt + ` Biết $${A}${B}=${ab}$ cm, $${A}${C}=${ac}$ cm, $${B}${C}=${bc}$ cm. Độ dài $${D}${B}$ là`, tu_khoa: ['đường phân giác', `$${D}${B}$`], cho_hoi: { cho: 'AB, AC, BC', hoi: 'DB' },
      giai_thich: `$${fr(D + B, D + C)}=${fr(ab, ac)}\\Rightarrow ${fr(D + B, ab)}=${fr(D + C, ac)}=${fr(D + B + '+' + D + C, ab + ac)}=${fr(bc, ab + ac)}$ nên $${D}${B}=${db}$ cm.` },
      tn(`$${db}$ cm`, ba(`$${db}$ cm`, shuffle([`$${dc}$ cm`, `$${sx(bc / 2)}$ cm`, `$${sx(bc * ac / ab)}$ cm`]), [`$${db + 1}$ cm`, `$${db + 2}$ cm`, `$${db + 3}$ cm`])));
    return Object.assign(base, { muc: 'TH', de: gt + ` Biết $${A}${B}=${ab}$ cm, $${A}${C}=${ac}$ cm. Tỉ số $${fr(D + B, D + C)}$ bằng`, tu_khoa: ['đường phân giác'], cho_hoi: { cho: 'AB, AC', hoi: 'DB : DC' },
      giai_thich: `$${fr(D + B, D + C)}=${fr(A + B, A + C)}=${fr(ab, ac)}$.` }, tn(`$${fr(ab, ac)}$`, shuffle([`$${fr(ac, ab)}$`, `$${fr(ab, ab + ac)}$`, `$${fr(ac, ab + ac)}$`])));
  };

  /* --- Bài 1: phân tích đa thức thành nhân tử --- */
  const mono = (c, v, dau) => { if (c === 0) return ''; const a = Math.abs(c); const cs = (a === 1 && v) ? '' : String(a); return (c < 0 ? '-' : (dau ? '+' : '')) + cs + v; };
  const poly = (terms) => terms.map((t, i) => mono(t[0], t[1], i > 0)).join('');
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const bp = (m, v) => (m === 1 ? v : '(' + m + v + ')');
  function yA() {
    let g, u, v; do { g = R(2, 7); u = R(1, 5); v = R(1, 5); } while (gcd(u, v) !== 1 || u === v);
    const k = R(0, 3);
    if (k === 0) return [poly([[g * u, 'x^2y'], [-g * v, 'xy^2']]), [`${g}xy\\cdot ${mono(u, 'x')}-${g}xy\\cdot ${mono(v, 'y')}`, `${g}xy(${poly([[u, 'x'], [-v, 'y']])})`]];
    if (k === 1) return [poly([[g * u, 'x^3'], [-g * v, 'x^2']]), [`${g}x^2\\cdot ${mono(u, 'x')}-${g}x^2\\cdot ${v}`, `${g}x^2(${poly([[u, 'x'], [-v, '']])})`]];
    if (k === 2) { const w = R(1, 5); return [poly([[g * u, 'x^2y'], [-g * v, 'xy^2'], [g * w, 'xy']]), [`${g}xy\\cdot ${mono(u, 'x')}-${g}xy\\cdot ${mono(v, 'y')}+${g}xy\\cdot ${w}`, `${g}xy(${poly([[u, 'x'], [-v, 'y'], [w, '']])})`]]; }
    const s = pick([1, -1]), xs = poly([[1, 'x'], [s, 'y']]); while (gcd(g, u) !== 1) u = R(1, 7);
    return [`${g}x(${xs})+${u === 1 ? '' : u}(${xs})`, [`(${xs})\\cdot ${g}x+(${xs})\\cdot ${u}`, `(${xs})(${g}x+${u})`]];
  }
  function yB() {
    let m, k; do { m = R(1, 5); k = R(1, 7); } while (gcd(m, k) !== 1); const sg = pick([1, -1]), loai = pick([0, 0, 1, 1, 2, 2, 3]);
    if (loai <= 1) return [poly([[m * m, 'x^2'], [2 * m * k * sg, 'x'], [k * k, '']]), [`${bp(m, 'x')}^2${sg > 0 ? '+' : '-'}2\\cdot ${m === 1 ? '' : m}x\\cdot ${k}+${k}^2`, `(${poly([[m, 'x'], [sg * k, '']])})^2`], 'Nhận dạng bình phương của một tổng/hiệu.'];
    if (loai === 2) { const ky = pick([['', k], ['y', k]]); const kk = ky[1]; return [poly([[m * m, 'x^2'], [-kk * kk, ky[0] ? 'y^2' : '']]), [`${bp(m, 'x')}^2-${ky[0] ? bp(kk, 'y') : kk}^2`, `(${poly([[m, 'x'], [-kk, ky[0]]])})(${poly([[m, 'x'], [kk, ky[0]]])})`], 'Nhận dạng hiệu hai bình phương.']; }
    const c = R(1, 4); return [`x^3${sg > 0 ? '+' : '-'}${c * c * c}`, [`x^3${sg > 0 ? '+' : '-'}${c}^3`, `(x${sg > 0 ? '+' : '-'}${c})(x^2${sg > 0 ? '-' : '+'}${c === 1 ? '' : c}x+${c * c})`], sg > 0 ? 'Tổng hai lập phương.' : 'Hiệu hai lập phương.'];
  }
  function yC() {
    const s1 = pick([1, -1]), s2 = pick([1, -1]), kc = R(2, 9);
    const T = [[1, 'x^2'], [s1, 'xy'], [s2 * kc, 'x'], [s1 * s2 * kc, 'y']];
    const thuTu = pick([[0, 1, 2, 3], [0, 2, 1, 3], [0, 3, 1, 2], [2, 0, 3, 1], [0, 2, 3, 1]]);
    const de = poly(thuTu.map((i) => T[i]));
    const xy = poly([[1, 'x'], [s1, 'y']]), xk = poly([[1, 'x'], [s2 * kc, '']]);
    if (Math.random() < 0.5) return [de, [`(${poly([T[0], T[1]])})+(${poly([T[2], T[3]])})`, `x(${xy})${s2 > 0 ? '+' : '-'}${kc}(${xy})`, `(${xy})(${xk})`]];
    return [de, [`(${poly([T[0], T[2]])})+(${poly([T[1], T[3]])})`, `x(${xk})${s1 > 0 ? '+' : '-'}y(${xk})`, `(${xk})(${xy})`]];
  }
  function yD() {
    const k = R(1, 6), sd = pick([1, -1]), m = R(1, 6), loai = R(0, 4);
    const xk = poly([[1, 'x'], [sd * k, '']]);
    if (loai === 0) return [poly([[1, 'x^2'], [2 * k * sd, 'x'], [k * k, ''], [-m * m, 'y^2']]), [`(${poly([[1, 'x^2'], [2 * k * sd, 'x'], [k * k, '']])})-${m * m === 1 ? '' : m * m}y^2`, `(${xk})^2-${bp(m, 'y')}^2`, `(${xk}-${m === 1 ? '' : m}y)(${xk}+${m === 1 ? '' : m}y)`]];
    if (loai === 1) { const my = m === 1 ? 'y' : m + 'y'; return [poly([[m * m, 'y^2'], [-1, 'x^2'], [-2 * k * sd, 'x'], [-k * k, '']]), [`${m * m === 1 ? '' : m * m}y^2-(${poly([[1, 'x^2'], [2 * k * sd, 'x'], [k * k, '']])})`, `${bp(m, 'y')}^2-(${xk})^2`, `(${my}${poly([[-1, 'x'], [-sd * k, '']])})(${my}+${xk})`]]; }
    if (loai === 2) { const kk = R(2, 9); return [poly([[1, 'x^2'], [-1, 'y^2'], [kk, 'x'], [-kk, 'y']]), [`(x^2-y^2)+(${kk}x-${kk}y)`, `(x-y)(x+y)+${kk}(x-y)`, `(x-y)(x+y+${kk})`]]; }
    if (loai === 3) { const a = R(1, 4), c = R(1, 6); return [poly([[a, 'x^3'], [-a * c * c, 'x']]), [`${a === 1 ? '' : a}x(x^2-${c * c})`, `${a === 1 ? '' : a}x(x^2-${c}^2)`, `${a === 1 ? '' : a}x(x-${c})(x+${c})`]]; }
    return [poly([[1, 'x^2'], [-2, 'xy'], [1, 'y^2'], [-m * m, '']]), [`(x^2-2xy+y^2)-${m * m}`, `(x-y)^2-${m}^2`, `(x-y-${m})(x-y+${m})`]];
  }
  G['L8-B2'] = () => {
    const a = yA(), b = Math.random() < 0.6 ? yC() : yB(), c = yD();
    const hai = (de, st, note) => (st.length === 2 ? [{ t: `$${de}=${st[0]}$`, d: 0.25, note }, { t: `$=${st[1]}$`, d: 0.25 }] : [{ t: `$${de}=${st[0]}$<br>$=${st[1]}$`, d: 0.25, note }, { t: `$=${st[2]}$`, d: 0.25 }]);
    return { slot: 'L8-B2', muc: 'TH', nguon: MH('Bài 2'), hinh: '',
      de: `Phân tích các đa thức sau thành nhân tử:<br>a) $${a[0]}$ &nbsp;&nbsp;&nbsp; b) $${b[0]}$<br>c) $${c[0]}$`,
      tu_khoa: ['Phân tích các đa thức sau thành nhân tử'], cho_hoi: { cho: 'Ba đa thức', hoi: 'Viết mỗi đa thức thành tích' },
      y: [{ nhan: 'a)', buoc: hai(a[0], a[1], 'Đặt nhân tử chung.') }, { nhan: 'b)', buoc: hai(b[0], b[1], b[2] || 'Nhóm các hạng tử để xuất hiện nhân tử chung.') }, { nhan: 'c)', buoc: hai(c[0], c[1], 'Phối hợp: nhóm để có hằng đẳng thức, rồi dùng hiệu hai bình phương (hoặc đặt nhân tử chung trước).') }],
      tru_diem: ['Nhóm có dấu “−” trước ngoặc phải đổi dấu các hạng tử trong ngoặc.', 'Chưa phân tích triệt để: chưa đủ điểm.'] };
  };
  G['L8-B2-4y'] = () => {
    const a = yA(), b = yB(), c = yC(), d = yD();
    const bA = [{ t: `$${a[0]}=${a[1][0]}$`, d: 0.25 }, { t: `$=${a[1][1]}$`, d: 0.25 }];
    return { slot: 'L8-B2', muc: 'TH', nguon: MH('Bài 2'), hinh: '',
      de: `Phân tích các đa thức sau thành nhân tử:<br>a) $${a[0]}$ &nbsp;&nbsp;&nbsp; b) $${b[0]}$<br>c) $${c[0]}$ &nbsp;&nbsp;&nbsp; d) $${d[0]}$`,
      tu_khoa: ['Phân tích các đa thức sau thành nhân tử'], cho_hoi: { cho: 'Bốn đa thức', hoi: 'Viết mỗi đa thức thành tích' },
      y: [{ nhan: 'a)', buoc: bA },
      { nhan: 'b)', buoc: [{ t: `$${b[0]}=${b[1][0]}$`, d: 0.25, note: b[2] }, { t: `$=${b[1][1]}$`, d: 0.25 }] },
      { nhan: 'c)', buoc: [{ t: `$${c[0]}=${c[1][0]}$`, d: 0.25, note: 'Đổi chỗ, nhóm các hạng tử để mỗi nhóm có nhân tử chung và xuất hiện nhân tử giống nhau.' }, { t: `$=${c[1][1]}$`, d: 0.25 }, { t: `$=${c[1][2]}$`, d: 0.25 }] },
      { nhan: 'd)', buoc: [{ t: `$${d[0]}=${d[1][0]}$`, d: 0.25 }, { t: `$=${d[1][1]}$`, d: 0.25 }, { t: `$=${d[1][2]}$`, d: 0.25 }] }],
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
  G['L8-B3'] = () => {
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
    return { slot: 'L8-B3', muc: 'VD', nguon: MH('Bài 3'), hinh: quat(ds),
      de: `Biểu đồ hình quạt tròn bên biểu diễn kết quả khảo sát về ${chuDe.ten} của học sinh khối 8 ở một trường THCS (mỗi học sinh chỉ chọn một phương án). Biết khối 8 của trường có $${S.n(N)}$ học sinh.<br>a) Phương án nào được chọn nhiều nhất? Phương án nào được chọn ít nhất?<br>b) Tính số học sinh khối 8 chọn “${qb[0]}”.<br>c) Số học sinh chọn “${c1[0]}” nhiều hơn số học sinh chọn “${c2[0]}” bao nhiêu em?`,
      tu_khoa: ['nhiều nhất', 'ít nhất', 'nhiều hơn'], cho_hoi: { cho: `Tỉ lệ phần trăm và tổng $${N}$ học sinh`, hoi: 'Lớn nhất, nhỏ nhất; số học sinh; hiệu' },
      y: [{ nhan: 'a)', buoc: [{ t: `Phương án được chọn nhiều nhất là “${sx[0][0]}” ($${sx[0][1]}\\%$).`, d: 0.25 }, { t: `Phương án được chọn ít nhất là “${sx[k - 1][0]}” ($${sx[k - 1][1]}\\%$).`, d: 0.25 }] },
      { nhan: 'b)', buoc: [{ t: `Số học sinh chọn “${qb[0]}” là: $${S.n(N)}\\cdot ${qb[1]}\\%=${S.n(sl(qb))}$ (học sinh).`, d: 0.5 }] },
      { nhan: 'c)', buoc: [{ t: `Số học sinh chọn “${c1[0]}”: $${S.n(N)}\\cdot ${c1[1]}\\%=${S.n(sl(c1))}$ (học sinh); chọn “${c2[0]}”: $${S.n(N)}\\cdot ${c2[1]}\\%=${S.n(sl(c2))}$ (học sinh).`, d: 0.25 },
        { t: `Số học sinh chọn “${c1[0]}” nhiều hơn chọn “${c2[0]}” là: $${S.n(sl(c1))}-${S.n(sl(c2))}=${S.n(sl(c1) - sl(c2))}$ (học sinh).`, d: 0.25 }] }],
      tru_diem: ['Thiếu đơn vị “(học sinh)”.', 'Có thể tính nhanh câu c: $N\\cdot(' + c1[1] + '\\%-' + c2[1] + '\\%)$, vẫn đủ điểm.'] };
  };
})(HK1.sinh);
