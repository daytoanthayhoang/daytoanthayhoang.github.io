/* Hàm dùng chung cho các bộ sinh đề */
window.HK1 = window.HK1 || {};
HK1.sinh = HK1.sinh || {};
(function (S) {
  S.R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  S.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  S.shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  S.Rnz = (a, b) => { let x; do { x = S.R(a, b); } while (x === 0); return x; };
  /* số trong TeX: nhóm nghìn bằng \, ; số âm có dấu trừ */
  S.n = (x) => { const s = Math.abs(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); return (x < 0 ? '-' : '') + s; };
  /* số âm đặt trong ngoặc khi đứng sau phép toán */
  S.p = (x) => (x < 0 ? '(' + S.n(x) + ')' : S.n(x));
  S.vn = (x) => { /* số thập phân kiểu Việt Nam */
    const s = (Math.round(x * 100) / 100).toString().replace('.', '{,}');
    return s;
  };
  S.diem = (d) => d.toString().replace('.', ',');
  /* trắc nghiệm: đúng + 3 nhiễu -> trộn, trả {lua_chon, dap_an} */
  S.tn = (dung, nhieu) => {
    const all = S.shuffle([dung].concat(nhieu.slice(0, 3)));
    return { lua_chon: all, dap_an: 'ABCD'[all.indexOf(dung)] };
  };
  S.uid = () => Math.random().toString(36).slice(2, 8);
})(HK1.sinh);
