// 2×2: như 3×3 nhưng chỉ có góc. Tầng 1 bằng R U R' U', mặt vàng bằng cách lật góc
// (hai cách như 3×3), cuối cùng đổi chỗ góc bằng một công thức mở đầu bằng R U R' U'.
export const GRIPS = {
  G: { name: 'Vàng trên', U: 'U', F: 'F', text: 'Mặt vàng ở trên, mặt trắng ở dưới.' },
  Y: { name: 'Lật ngược · vàng dưới', U: 'D', F: 'F', text: 'Lật ngược khối: vàng xuống dưới, trắng lên trên, giữ nguyên mặt trước.' },
};
const SEXY = "R U R' U'", TWIST = "R' D' R D";
const rep = (alg, n, label) => Array.from({ length: n }, (_, i) => [`${label} ${i + 1}`, alg]);
export const STEPS = [
  {
    id: 'tang-1', short: 'Tầng trắng', title: 'Bước 1 · Tầng trắng', grip: 'G', goal: 'firstLayer', tier: 'Tầng 1',
    idea: '2×2 không có tâm, nên góc trắng đầu tiên đặt đâu cũng được; các góc sau phải khớp màu bên với góc đã có. Dùng đúng nhịp góc trắng của 3×3: R U R\' U\' (lên – qua – xuống – về).',
    how: ['Làm góc trắng đầu tiên ở mặt dưới (trắng nhìn xuống), coi đó là mốc.', 'Góc tiếp theo: tìm góc có trắng và có màu bên trùng với góc mốc, xoay U để nó nằm ngay trên khe của nó (trên-trước-phải).', 'Lặp R U R\' U\' theo số lần ở thế dưới đây.', 'Kiểm: mặt trắng đủ 4 ô, hàng dưới của mỗi mặt bên cùng một màu.'],
    check: 'Mặt dưới trắng hết, hàng dưới mỗi mặt bên cùng màu.',
    mistakes: ['Mặt trắng đủ nhưng màu bên lệch: phải tháo góc sai ra làm lại.', 'Ngắt nhịp giữa chừng.'],
    cases: [
      { id: 'b1', name: 'Trắng nhìn sang phải', recog: 'Góc ở trên-trước-phải, ô trắng nằm ở mặt R.', groups: rep(SEXY, 1, 'Lên – qua – xuống – về'), tag: '1 lần' },
      { id: 'b2', name: 'Trắng nhìn lên', recog: 'Góc ở trên-trước-phải, ô trắng nằm ở mặt trên.', groups: rep(SEXY, 3, 'Lên – qua – xuống – về'), tag: '3 lần' },
      { id: 'b3', name: 'Trắng nhìn ra trước', recog: 'Góc ở trên-trước-phải, ô trắng nằm ở mặt F.', groups: rep(SEXY, 5, 'Lên – qua – xuống – về'), tag: '5 lần' },
      { id: 'b4', name: 'Kẹt dưới, trắng nhìn sang phải', recog: 'Góc ở khe dưới-trước-phải nhưng ô trắng nhìn sang R.', groups: rep(SEXY, 2, 'Lên – qua – xuống – về'), tag: '2 lần' },
      { id: 'b5', name: 'Kẹt dưới, trắng nhìn ra trước', recog: 'Góc ở khe dưới-trước-phải nhưng ô trắng nhìn ra F.', groups: rep(SEXY, 4, 'Lên – qua – xuống – về'), tag: '4 lần' },
    ],
  },
  {
    id: 'mat-vang', short: 'Mặt vàng', title: 'Bước 2 · Mặt vàng (lật góc)', grip: 'Y', goal: 'yellowFace', tier: 'Tầng cuối',
    idea: 'Lật từng góc cho vàng về đúng mặt, y như bước lật góc của 3×3. Có hai cách, chọn theo sở thích: Cách 1 lật ngược khối và dùng lại R U R\' U\'; Cách 2 giữ vàng trên và dùng R\' D\' R D. Ở 2×2 làm bước này TRƯỚC khi đổi chỗ góc.',
    how: ['Cách 1: lật ngược (vàng dưới). Góc cần lật ở dưới-trước-phải, lặp R U R\' U\' đến khi vàng nhìn xuống; chỉ xoay D để đưa góc kế tới.', 'Cách 2: giữ vàng trên. Góc cần lật ở trên-trước-phải, lặp R\' D\' R D đến khi vàng ngửa; chỉ xoay U để đưa góc kế tới.', 'Mỗi góc 2 hoặc 4 nhịp. Giữ nguyên cách cầm suốt bước.'],
    check: 'Mặt vàng đủ 4 ô (các mặt bên có thể chưa khớp).',
    mistakes: ['Xoay cả khối giữa chừng.', 'Dừng khi thấy tầng trắng rối: làm đủ nhịp, nó sẽ tự về.'],
    cases: [
      { id: 'r1', name: 'Cách 1 · vàng nhìn sang phải trước', recog: 'Lật ngược khối. Góc ở dưới-trước-phải, ô vàng nằm ở mặt R: 2 lần; góc kế tiếp cần 4 lần.', groups: [...rep(SEXY, 2, 'Lên – qua – xuống – về'), ['Đưa góc kế tới', "D'"], ...rep(SEXY, 4, 'Lên – qua – xuống – về'), ['Xoay D về', 'D']], tag: '2 → D\' → 4' },
      { id: 'r2', name: 'Cách 1 · vàng nhìn ra trước trước', recog: 'Lật ngược khối. Góc ở dưới-trước-phải, ô vàng nằm ở mặt F: 4 lần; góc kế tiếp cần 2 lần.', groups: [...rep(SEXY, 4, 'Lên – qua – xuống – về'), ['Đưa góc kế tới', "D'"], ...rep(SEXY, 2, 'Lên – qua – xuống – về'), ['Xoay D về', 'D']], tag: '4 → D\' → 2' },
      { id: 'r3', grip: 'G', name: 'Cách 2 · vàng nhìn sang phải trước', recog: 'Giữ vàng trên. Góc ở trên-trước-phải, ô vàng nằm ở mặt R: 2 nhịp; góc kế tiếp cần 4 nhịp.', groups: [...rep(TWIST, 2, 'Nhịp'), ['Đưa góc kế tới', "U'"], ...rep(TWIST, 4, 'Nhịp'), ['Xoay U về', 'U']], tag: 'R\' D\' R D' },
      { id: 'r4', grip: 'G', name: 'Cách 2 · vàng nhìn ra trước trước', recog: 'Giữ vàng trên. Góc ở trên-trước-phải, ô vàng nằm ở mặt F: 4 nhịp; góc kế tiếp cần 2 nhịp.', groups: [...rep(TWIST, 4, 'Nhịp'), ['Đưa góc kế tới', "U'"], ...rep(TWIST, 2, 'Nhịp'), ['Xoay U về', 'U']], tag: 'R\' D\' R D' },
    ],
  },
  {
    id: 'doi-goc', short: 'Đổi chỗ góc', title: 'Bước 3 · Đổi chỗ góc, hoàn thành', grip: 'G', goal: 'solved', tier: 'Tầng cuối',
    idea: 'Mặt vàng đã đủ; giờ nhìn hàng trên của các mặt bên. Hai ô cùng màu ở một mặt gọi là "đèn pha". Đặt đèn pha bên trái rồi làm một công thức mở đầu bằng chính nhịp R U R\' U\'.',
    how: ['Xoay U, tìm mặt bên có hàng trên hai ô cùng màu (đèn pha).', 'Có đèn pha: cầm để đèn pha ở mặt trái (L), làm công thức, rồi xoay U cho khớp.', 'Không có đèn pha (hai góc chéo nhau cần đổi): làm công thức một lần ở đâu cũng được, sẽ xuất hiện đèn pha.'],
    check: 'Sáu mặt một màu.',
    mistakes: ['Đặt đèn pha ở bên phải: công thức sẽ phá đúng đèn pha đó.'],
    cases: [
      { id: 'h1', name: 'Có đèn pha', recog: 'Mặt trái (L) có hàng trên hai ô cùng màu.', groups: [['Lên – qua – xuống – về', "R U R' U'"], ['Giữa', "R' F R2 U' R'"], ['Kết', "U' R U R' F'"]], tag: 'Xong luôn' },
      { id: 'h2', name: 'Không có đèn pha', recog: 'Không mặt bên nào có hàng trên cùng màu: hai góc chéo nhau cần đổi.', groups: [['Lên – qua – xuống – về', "R U R' U'"], ['Giữa', "R' F R2 U' R'"], ['Kết', "U' R U R' F'"]], tag: 'Thành có đèn pha' },
    ],
  },
];
