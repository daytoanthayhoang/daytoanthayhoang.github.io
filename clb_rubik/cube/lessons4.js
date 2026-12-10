// 4×4 theo cách rút gọn về 3×3: ghép tâm → ghép cạnh → giải như 3×3 → sửa parity.
// 2R là lát trong thứ hai (chỉ lát đó), Rw là hai lát ngoài cùng. Mọi công thức đã kiểm.
export const GRIPS = {
  G: { name: 'Vàng trên', U: 'U', F: 'F', text: 'Mặt có tâm vàng ở trên, tâm xanh lá ở trước (khi đã có tâm).' },
};
export const STEPS = [
  {
    id: 'tam', short: 'Ghép tâm', title: 'Bước 1 · Ghép 6 tâm', grip: 'G', goal: 'centers', tier: 'Rút gọn',
    idea: 'Mỗi mặt 4×4 có 4 ô tâm. Ghép đủ 6 tâm một màu, đúng thứ tự màu như 3×3 (vàng đối trắng, xanh lá đối xanh dương, cam đối đỏ). Hai tâm đầu làm trực giác; các tâm sau dùng một chu trình 8 nước không phá tâm đã xong.',
    how: ['Làm tâm trắng trước, rồi tâm vàng ở mặt đối diện.', 'Các tâm còn lại: cầm mặt đang làm ở F, một mặt CHƯA xong ở U.', 'Xoay F để ô cần sửa nằm ở trên-phải của F; xoay U để ô đúng màu nằm ở sau-phải của U.', 'Làm chu trình. Mỗi lần thêm được ít nhất một ô đúng.'],
    check: '6 mặt có tâm 2×2 một màu, đúng cặp đối diện.',
    mistakes: ['Lấy ô từ một tâm đã xong ở U: chu trình đổi ô ở U, nên U phải là mặt chưa xong.', 'Nhầm 2R với Rw: 2R chỉ xoay lát trong.'],
    cases: [
      { id: 'k1', name: 'Đưa một ô tâm từ U xuống F', recog: 'Ô đúng màu ở U, góc sau-phải của tâm U. Ô cần sửa ở F, góc trên-phải; ô trên-trái của F đã đúng.', groups: [['Nửa đầu', "2R U' 2L' U"], ['Nửa sau', "2R' U' 2L U"]], tag: '8 nước, không phá tâm khác' },
    ],
  },
  {
    id: 'canh', short: 'Ghép cạnh', title: 'Bước 2 · Ghép 12 cặp cạnh', grip: 'G', goal: 'edges', tier: 'Rút gọn',
    idea: 'Mỗi cạnh 4×4 gồm hai nửa. Đặt hai nửa cùng màu ở cạnh trước-trái và trước-phải, xoay lát trong để chúng gặp nhau, cất cặp mới lên trên, rồi trả lát để tâm về như cũ: "lát – cất – trả".',
    how: ['Cầm để hai nửa cùng màu nằm ở FL và FR, một nửa ở hàng trên, nửa kia ở hàng dưới.', 'Xoay lát 2U\' để chúng ghép lại ở FR.', 'Cất cặp: R U R\' đưa nó lên tầng trên, thay bằng một cạnh chưa ghép.', 'Trả lát 2U để tâm trở lại.', 'Hai cạnh cuối: dùng công thức có F R\' F\' R để vừa ghép vừa lật.'],
    check: 'Đủ 12 cạnh, mỗi cạnh hai nửa cùng màu, tâm vẫn nguyên.',
    mistakes: ['Quên trả lát: tâm bị lệch.', 'Cất cặp vào chỗ đang có một cặp đã ghép: luôn đưa một cạnh CHƯA ghép vào FR trước khi cất.'],
    cases: [
      { id: 'e1', name: 'Ghép một cặp', recog: 'Nửa vàng–xanh lá ở FR hàng dưới, nửa còn lại ở FL hàng trên.', groups: [['Lát', "2U'"], ['Cất cặp', "R U R'"], ['Trả lát', '2U']], tag: 'Lát – cất – trả' },
      { id: 'e2', name: 'Hai cạnh cuối', recog: 'Chỉ còn FR và FL chưa ghép: mỗi cạnh mang hai nửa khác nhau.', groups: [['Lát', "2U'"], ['Cất', "R U R'"], ['Lật', "F R' F' R"], ['Trả lát', '2U']], tag: 'Có thêm F R\' F\' R' },
    ],
  },
  {
    id: 'nhu-3x3', short: 'Như 3×3', title: 'Bước 3 · Giải như 3×3', grip: 'G', goal: 'f2l', tier: 'Như 3×3',
    link: ['../3x3/?tab=learn', 'Mở bài 3×3 từng bước →'],
    idea: 'Tâm và cạnh đã ghép: coi 4×4 như một khối 3×3 lớn và chỉ xoay các mặt ngoài. Làm dấu cộng trắng, góc trắng, tầng 2, dấu cộng vàng, ... đúng như trang 3×3.',
    how: ['Chỉ dùng nước mặt ngoài (U, R, F, ...) để không phá tâm và cạnh.', 'Làm theo các bước 1–7 ở trang 3×3.', 'Có hai thế 3×3 không bao giờ gặp (parity): xem hai bước sau.'],
    check: 'Hai tầng dưới xong như 3×3.',
    mistakes: ['Dùng nước lát trong trong phần 3×3: sẽ phá tâm.'],
    cases: [
      { id: 'n1', name: 'Tầng 2: chèn sang phải', recog: 'Y như 3×3: cạnh ở trên-trước khớp tâm F, ô trên trùng tâm R.', groups: [['Nhịp đi', "U R U' R'"], ['Nhịp về', "U' F' U F"]], tag: 'Như 3×3' },
    ],
  },
  {
    id: 'parity-oll', short: 'Parity lật cạnh', title: 'Bước 4 · Parity: một cạnh bị lật', grip: 'G', goal: 'yellowCross', tier: 'Parity',
    idea: 'Khi làm dấu cộng vàng mà còn 1 hoặc 3 cạnh lật (điều không thể có ở 3×3), đó là parity lật cạnh. Đặt cạnh lật ở trước rồi làm công thức dài; sau đó tiếp tục như 3×3.',
    how: ['Đếm số cạnh vàng ngửa: lẻ (1 hoặc 3) là có parity.', 'Xoay U để một cạnh lật nằm ở trước (UF).', 'Làm công thức (chia 4 cụm để nhớ).'],
    check: 'Số cạnh vàng ngửa trở thành chẵn; làm tiếp dấu cộng vàng như 3×3.',
    mistakes: ['Nhầm Rw (hai lát) với R.', 'Nước x giữa công thức là xoay cả khối.'],
    cases: [
      { id: 'po', name: 'Một cạnh lật ở trước', recog: 'Cạnh trên-trước có ô vàng nhìn ra trước, các cạnh khác ngửa.', groups: [['Mở', 'Rw U2 x'], ['Cụm phải', "Rw U2 Rw U2 Rw' U2"], ['Cụm trái – phải', "Lw U2 Rw' U2"], ['Cụm kết', "Rw U2 Rw' U2 Rw'"]], tag: '25 nước' },
    ],
  },
  {
    id: 'parity-pll', short: 'Parity đổi cạnh', title: 'Bước 5 · Parity: hai cạnh đổi chỗ', grip: 'G', goal: 'solved', tier: 'Parity',
    idea: 'Ở cuối, nếu còn đúng hai cạnh đối diện đổi chỗ cho nhau, đó là parity hoán vị. Đặt hai cạnh đó ở trái và phải rồi làm công thức 7 nước.',
    how: ['Xoay U để hai cạnh đổi chỗ nằm ở trái (UL) và phải (UR).', 'Làm công thức, rồi xoay U cho khớp.'],
    check: 'Sáu mặt một màu.',
    mistakes: ['Dùng R2 thay cho 2R2: 2R2 chỉ là lát trong.'],
    cases: [
      { id: 'pp', name: 'Hai cạnh trái – phải đổi chỗ', recog: 'Cạnh trên-trái mang màu của cạnh trên-phải và ngược lại.', groups: [['Lát và U2', "2R2 U2"], ['Lát và Uw2', "2R2 Uw2"], ['Lát và Uw2', "2R2 Uw2"]], tag: '6 nước' },
    ],
  },
];
