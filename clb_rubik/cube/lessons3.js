// 3×3 theo cách của thầy: giải từng tầng bằng các nhóm động tác quen tay.
// Công thức viết theo tên mặt KHI CẦM. Trạng thái mẫu do build-lessons.mjs sinh và kiểm.
export const GRIPS = {
  G: { name: 'Vàng trên', U: 'U', F: 'F', text: 'Mặt vàng ở trên, mặt trắng ở dưới, mặt xanh lá ở trước.' },
  W: { name: 'Trắng trên', U: 'D', F: 'F', text: 'Mặt trắng ở trên, mặt vàng ở dưới, mặt xanh lá vẫn ở trước.' },
  Y: { name: 'Lật ngược · vàng dưới', U: 'D', F: 'F', text: 'Lật ngược khối: mặt vàng xuống dưới, mặt xanh lá vẫn ở trước. Nhờ vậy dùng lại đúng nhịp R U R\' U\'.' },
};
const rep = (alg, n, label = 'Nhịp') => Array.from({ length: n }, (_, i) => [`${label} ${i + 1}`, alg]);
export const ALG3 = { SEXY: "R U R' U'", TWIST: "R' D' R D", RIGHT: "U R U' R' U' F' U F", LEFT: "U' L' U L U F U' F'", EO: "F R U R' U' F'", SUNE: "R U R' U R U2 R'", CP: "U R U' L' U R' U' L" };

export const STEPS = [
  {
    id: 'cong-trang', short: 'Dấu cộng trắng', title: 'Bước 1 · Dấu cộng trắng', grip: 'W', goal: 'cross', tier: 'Tầng 1',
    idea: 'Ghép 4 cạnh trắng quanh tâm trắng thành dấu cộng. Không chỉ 4 ô trắng: màu bên của mỗi cạnh phải trùng với tâm bên dưới.',
    how: ['Cầm trắng ở trên. Chọn một cạnh trắng, nhìn màu còn lại của nó.', 'Xoay cả khối (giữ trắng trên) để tâm cùng màu ra phía trước (F).', 'Đưa cạnh vào mặt F rồi dùng một trong các thế dưới đây.', 'Kiểm: màu bên của cạnh trùng tâm F. Sang cạnh kế tiếp.'],
    check: 'Nhìn từ trên: dấu cộng trắng. Nhìn quanh: 4 màu bên trùng 4 tâm.',
    mistakes: ['Có dấu cộng trắng nhưng màu bên lệch tâm: xoay U thử; nếu vẫn lệch phải tháo cạnh sai ra.', 'Xoay U để tránh rồi quên trả U.'],
    cases: [
      { id: 'a1', name: 'Cạnh ở tầng dưới, trắng nhìn xuống', recog: 'Cạnh nằm ngay dưới mặt F (tầng dưới cùng), ô trắng nằm ở mặt đáy.', groups: [['Đưa lên', 'F2']], tag: 'F2' },
      { id: 'a2', name: 'Tầng giữa bên phải, trắng nhìn sang phải', recog: 'Cạnh ở mép phải của F, ô trắng nằm ở mặt R.', groups: [['Đưa lên', "F'"]], tag: 'Một nước' },
      { id: 'a3', name: 'Tầng giữa bên trái, trắng nhìn sang trái', recog: 'Cạnh ở mép trái của F, ô trắng nằm ở mặt L.', groups: [['Đưa lên', 'F']], tag: 'Một nước' },
      { id: 'a4', name: 'Tầng giữa bên phải, trắng nhìn ra trước', recog: 'Cạnh ở mép phải của F nhưng ô trắng nằm ở mặt F.', groups: [['Tránh', "U'"], ['Đưa lên', 'R'], ['Trả', 'U']], tag: 'Tránh – đưa – trả' },
      { id: 'a5', name: 'Tầng giữa bên trái, trắng nhìn ra trước', recog: 'Cạnh ở mép trái của F, ô trắng nằm ở mặt F.', groups: [['Tránh', 'U'], ['Đưa lên', "L'"], ['Trả', "U'"]], tag: 'Tránh – đưa – trả' },
      { id: 'a6', name: 'Tầng dưới, trắng nhìn ra trước', recog: 'Cạnh ở ngay dưới mặt F, ô trắng nằm ở mặt F.', groups: [['Đưa lên giữa', "F'"], ['Tránh', "U'"], ['Đưa lên', 'R'], ['Trả', 'U']], tag: '4 nước' },
      { id: 'a7', name: 'Đúng chỗ nhưng bị lật', recog: 'Cạnh ở trên-trước nhưng ô trắng nhìn ra trước.', groups: [['Hạ xuống', 'F'], ['Tránh', "U'"], ['Đưa lên', 'R'], ['Trả', 'U']], tag: 'F U\' R U' },
    ],
  },
  {
    id: 'goc-trang', short: 'Góc trắng', title: 'Bước 2 · Bốn góc trắng', grip: 'G', goal: 'firstLayer', tier: 'Tầng 1',
    idea: 'Lật khối: trắng xuống dưới. Đưa từng góc trắng lên ngay trên khe của nó rồi lặp nhịp R U R\' U\' (lên – qua – xuống – về) đến khi góc vào đúng.',
    how: ['Tìm góc có màu trắng ở tầng trên, đọc hai màu còn lại.', 'Xoay U để góc nằm ngay trên khe giữa hai tâm cùng màu; xoay cả khối để khe đó ở trước-phải.', 'Lặp R U R\' U\' theo số lần ở thế bên dưới.', 'Góc kẹt sai ở tầng dưới: làm 1 nhịp để kéo nó lên trước.'],
    check: 'Mặt trắng đầy đủ; hàng dưới của 4 mặt bên khớp tâm.',
    mistakes: ['Ngắt nhịp giữa chừng: luôn làm đủ 4 nước.', 'Xoay cả khối giữa các nhịp của cùng một góc.'],
    cases: [
      { id: 'b1', name: 'Trắng nhìn sang phải', recog: 'Góc ở trên-trước-phải, ô trắng nằm ở mặt R.', groups: rep(ALG3.SEXY, 1), tag: '1 nhịp' },
      { id: 'b2', name: 'Trắng nhìn lên', recog: 'Góc ở trên-trước-phải, ô trắng nằm ở mặt trên.', groups: rep(ALG3.SEXY, 3), tag: '3 nhịp' },
      { id: 'b3', name: 'Trắng nhìn ra trước', recog: 'Góc ở trên-trước-phải, ô trắng nằm ở mặt F.', groups: rep(ALG3.SEXY, 5), tag: '5 nhịp' },
      { id: 'b4', name: 'Kẹt trong khe, trắng nhìn sang phải', recog: 'Góc đã ở khe dưới nhưng ô trắng nhìn sang R.', groups: rep(ALG3.SEXY, 2), tag: '2 nhịp' },
      { id: 'b5', name: 'Kẹt trong khe, trắng nhìn ra trước', recog: 'Góc đã ở khe dưới nhưng ô trắng nhìn ra F.', groups: rep(ALG3.SEXY, 4), tag: '4 nhịp' },
    ],
  },
  {
    id: 'tang-2', short: 'Tầng 2', title: 'Bước 3 · Tầng giữa', grip: 'G', goal: 'f2l', tier: 'Tầng 2',
    idea: 'Tìm cạnh KHÔNG có màu vàng ở tầng trên. Xoay U để màu trước của cạnh khớp tâm trước mặt, rồi nhìn màu trên của cạnh để biết chèn sang trái hay sang phải.',
    how: ['Tìm cạnh ở tầng trên không có màu vàng.', 'Xoay U cho ô ở mặt bên trùng màu tâm mặt đó; xoay cả khối để mặt đó ở trước.', 'Ô trên trùng tâm phải → chèn phải. Trùng tâm trái → chèn trái.', 'Cạnh kẹt sai trong tầng giữa: chèn một cạnh bất kỳ vào khe đó để kéo nó ra.'],
    check: 'Hai tầng dưới hoàn chỉnh, chỉ còn mặt vàng.',
    mistakes: ['Chọn cạnh có màu vàng: cạnh đó thuộc tầng cuối.', 'Nhầm hướng chèn: nhìn màu trên của cạnh, không nhìn màu trước.'],
    cases: [
      { id: 'm1', name: 'Chèn sang phải', recog: 'Cạnh ở trên-trước, ô trước khớp tâm F, ô trên trùng màu tâm R.', groups: [['Nhịp đi', "U R U' R'"], ['Nhịp về', "U' F' U F"]], tag: 'U R U\' R\' U\' F\' U F' },
      { id: 'm2', name: 'Chèn sang trái', recog: 'Cạnh ở trên-trước, ô trước khớp tâm F, ô trên trùng màu tâm L.', groups: [['Nhịp đi', "U' L' U L"], ['Nhịp về', "U F U' F'"]], tag: 'U\' L\' U L U F U\' F\'' },
    ],
  },
  {
    id: 'cong-vang', short: 'Dấu cộng vàng', title: 'Bước 4 · Dấu cộng vàng', grip: 'G', goal: 'yellowCross', tier: 'Tầng cuối',
    idea: 'Nhìn mặt vàng theo chuỗi chấm → L → đường thẳng → dấu cộng. Chỉ một công thức F R U R\' U\' F\'. Chưa cần màu bên khớp.',
    how: ['Chỉ đếm các cạnh có ô vàng hướng lên (bỏ qua góc).', 'Chấm: làm ở đâu cũng được.', 'Chữ L: xoay U để L nằm ở sau và trái (như kim đồng hồ chỉ 9 giờ 12 giờ).', 'Đường thẳng: xoay U cho đường nằm ngang (trái – phải).'],
    check: 'Dấu cộng vàng trên mặt trên.',
    mistakes: ['Đặt L sai hướng: công thức vẫn chạy nhưng quay về chữ L khác.'],
    cases: [
      { id: 'o1', name: 'Chấm', recog: 'Không cạnh nào có vàng hướng lên.', groups: [['Mở', 'F'], ['Nhịp quen tay', "R U R' U'"], ['Đóng', "F'"]], tag: 'Chấm → L' },
      { id: 'o2', name: 'Chữ L', recog: 'Hai cạnh vàng ở sau và trái tạo chữ L.', groups: [['Mở', 'F'], ['Nhịp quen tay', "R U R' U'"], ['Đóng', "F'"]], tag: 'L → đường' },
      { id: 'o3', name: 'Đường thẳng', recog: 'Hai cạnh vàng ở trái và phải tạo đường ngang.', groups: [['Mở', 'F'], ['Nhịp quen tay', "R U R' U'"], ['Đóng', "F'"]], tag: 'Đường → dấu cộng' },
    ],
  },
  {
    id: 'canh-vang', short: 'Hoán vị cạnh', title: 'Bước 5 · Hoán vị cạnh vàng', grip: 'G', goal: 'yellowEdges', tier: 'Tầng cuối',
    idea: 'Có dấu cộng rồi thì cho màu bên của 4 cạnh khớp tâm. Xoay U tìm nhiều cạnh khớp nhất, rồi dùng R U R\' U R U2 R\' U.',
    how: ['Xoay U đến khi có ít nhất 2 cạnh khớp tâm.', 'Hai cạnh khớp kề nhau: cầm để chúng ở phải và sau, làm công thức.', 'Hai cạnh khớp đối diện: làm công thức một lần ở đâu cũng được, rồi thành thế kề nhau.'],
    check: 'Dấu cộng vàng và 4 màu bên khớp tâm.',
    mistakes: ['Quên nước U cuối công thức.'],
    cases: [
      { id: 'p1', name: 'Hai cạnh khớp kề nhau', recog: 'Hai cạnh khớp tâm nằm ở phải (R) và sau (B).', groups: [['Công thức', "R U R' U R U2 R'"], ['Trả', 'U']], tag: 'Xong luôn' },
      { id: 'p2', name: 'Hai cạnh khớp đối diện', recog: 'Hai cạnh khớp tâm nằm đối diện nhau (trước – sau).', groups: [['Công thức', "R U R' U R U2 R'"], ['Trả', 'U']], tag: 'Thành kề nhau' },
    ],
  },
  {
    id: 'dat-goc', short: 'Đưa góc về chỗ', title: 'Bước 6 · Đưa góc về đúng vị trí', grip: 'G', goal: 'cornersPlaced', tier: 'Tầng cuối',
    idea: 'Góc đúng vị trí là góc có đủ ba màu của khe, CHƯA cần vàng ngửa — đó là việc của bước cuối. Công thức U R U\' L\' U R\' U\' L giữ yên góc trước-phải, đổi vòng ba góc còn lại.',
    how: ['Tìm một góc đã đúng vị trí. Cầm để nó ở trên-trước-phải.', 'Làm công thức 1 hoặc 2 lần đến khi cả 4 góc đúng vị trí.', 'Chưa có góc nào đúng: làm một lần ở đâu cũng được, rồi tìm lại.'],
    check: 'Mỗi góc nằm đúng khe theo ba màu (có thể còn xoay lệch).',
    mistakes: ['Cho rằng góc sai vì vàng chưa ngửa.'],
    cases: [
      { id: 'q1', name: 'Một góc đúng ở trước-phải · 1 lần', recog: 'Góc trên-trước-phải đúng vị trí; ba góc còn lại đổi vòng.', groups: [['Công thức', "U R U' L' U R' U' L"]], tag: '1 lần' },
      { id: 'q2', name: 'Một góc đúng ở trước-phải · 2 lần', recog: 'Như trên nhưng ba góc kia quay vòng chiều ngược lại.', groups: [['Lần 1', "U R U' L' U R' U' L"], ['Lần 2', "U R U' L' U R' U' L"]], tag: '2 lần' },
    ],
  },
  {
    id: 'lat-goc', short: 'Lật góc', title: 'Bước 7 · Lật góc, hoàn thành', grip: 'Y', goal: 'solved', tier: 'Tầng cuối',
    idea: 'Có hai cách, chọn theo sở thích — bản chất là một. Cách 1 (khuyên dùng cho người mới): lật ngược khối cho vàng xuống dưới, dùng lại nhịp R U R\' U\' (lên – qua – xuống – về) như góc trắng, lặp 2 hoặc 4 lần; chỉ xoay D để chuyển góc. Cách 2: giữ vàng trên, dùng R\' D\' R D, chỉ xoay U để chuyển góc. Giữa chừng các tầng khác trông như bị phá: làm tiếp, đừng dừng.',
    how: ['Cách 1: lật ngược khối (vàng dưới), góc cần lật ở dưới-trước-phải, lặp R U R\' U\' đến khi vàng nhìn xuống; chỉ xoay D để đưa góc kế tới.', 'Cách 2: giữ vàng trên, góc cần lật ở trên-trước-phải, lặp R\' D\' R D đến khi vàng ngửa; chỉ xoay U để đưa góc kế tới.', 'Cả hai cách: giữ nguyên cách cầm suốt bước, mỗi góc 2 hoặc 4 nhịp.', 'Xong hết thì xoay D (cách 1) hoặc U (cách 2) cho khớp.'],
    check: 'Sáu mặt một màu.',
    mistakes: ['Xoay cả khối giữa chừng: phần trên sẽ không tự trở về.', 'Xoay U thay vì D để chuyển góc.', 'Dừng khi thấy phần trên rối: phải làm đủ nhịp cho góc đang lật.'],
    cases: [
      { id: 'r1', name: 'Cách 1 · vàng nhìn sang phải trước', recog: 'Lật ngược khối. Góc ở dưới-trước-phải, ô vàng nằm ở mặt R: 2 lần; góc kế tiếp cần 4 lần.', groups: [...rep(ALG3.SEXY, 2, 'Lên – qua – xuống – về'), ['Đưa góc kế tới', "D'"], ...rep(ALG3.SEXY, 4, 'Lên – qua – xuống – về'), ['Xoay D về', 'D']], tag: '2 → D\' → 4' },
      { id: 'r2', name: 'Cách 1 · vàng nhìn ra trước trước', recog: 'Lật ngược khối. Góc ở dưới-trước-phải, ô vàng nằm ở mặt F: 4 lần; góc kế tiếp cần 2 lần.', groups: [...rep(ALG3.SEXY, 4, 'Lên – qua – xuống – về'), ['Đưa góc kế tới', "D'"], ...rep(ALG3.SEXY, 2, 'Lên – qua – xuống – về'), ['Xoay D về', 'D']], tag: '4 → D\' → 2' },
      { id: 'r3', grip: 'G', name: 'Cách 2 · vàng nhìn sang phải trước', recog: 'Giữ vàng trên. Góc ở trên-trước-phải, ô vàng nằm ở mặt R: 2 nhịp; góc kế tiếp cần 4 nhịp.', groups: [...rep(ALG3.TWIST, 2), ['Đưa góc kế tới', "U'"], ...rep(ALG3.TWIST, 4), ['Xoay U về', 'U']], tag: 'R\' D\' R D' },
      { id: 'r4', grip: 'G', name: 'Cách 2 · vàng nhìn ra trước trước', recog: 'Giữ vàng trên. Góc ở trên-trước-phải, ô vàng nằm ở mặt F: 4 nhịp; góc kế tiếp cần 2 nhịp.', groups: [...rep(ALG3.TWIST, 4), ['Đưa góc kế tới', "U'"], ...rep(ALG3.TWIST, 2), ['Xoay U về', 'U']], tag: 'R\' D\' R D' },
    ],
  },
  {
    id: 'nang-toc', short: 'Nâng tốc', title: 'Nâng tốc · F2L trực giác', grip: 'G', goal: 'f2l', tier: 'Nâng tốc',
    idea: 'Ghép góc trắng với cạnh tầng 2 thành một cặp rồi đưa vào cùng lúc, thay vì làm góc rồi mới làm cạnh. Bắt đầu từ 4 thế dễ nhận ra; tất cả đều là biến thể "lên – qua – xuống – về". Mục tiêu: 45–55 giây → dưới 20 giây, rồi mới tính dưới 10.',
    how: ['Làm dấu cộng trắng ở mặt dưới ngay từ đầu (tập quan sát trước khi xoay).', 'Nhìn cặp góc trắng + cạnh cùng màu ở tầng trên.', 'Nếu cặp đã ở thế dễ: đưa vào bằng 3–4 nước.', 'Xoay chậm mà không dừng; vừa xoay vừa tìm cặp tiếp theo.'],
    check: 'Hai tầng dưới xong với ít nước hơn cách cũ.',
    mistakes: ['Tập nhanh khi chưa nhận dạng chắc: nên chậm và liên tục trước.'],
    cases: [
      { id: 'f1', name: 'Góc trắng nhìn phải, cạnh ở sau', recog: 'Góc ở trên-trước-phải, trắng nhìn sang phải. Cạnh cùng cặp ở trên-sau, màu xanh lá nhìn lên.', groups: [['Lên – qua – xuống', "R U R'"]], tag: '3 nước' },
      { id: 'f2', name: 'Góc trắng nhìn trước, cạnh ở trái', recog: 'Góc ở trên-trước-phải, trắng nhìn ra trước. Cạnh cùng cặp ở trên-trái, màu cam nhìn lên.', groups: [['Lên – qua – xuống', "F' U' F"]], tag: '3 nước' },
      { id: 'f3', name: 'Góc trắng nhìn trước, cạnh ở phải', recog: 'Góc ở trên-trước-phải, trắng nhìn ra trước. Cạnh cùng cặp ở trên-phải, màu cam nhìn sang phải.', groups: [['Đẩy', 'U'], ['Lên – qua – xuống', "R U' R'"]], tag: 'U R U\' R\'' },
      { id: 'f4', name: 'Góc trắng nhìn phải, cạnh ở trước', recog: 'Góc ở trên-trước-phải, trắng nhìn sang phải. Cạnh cùng cặp ở trên-trước, màu xanh lá nhìn ra trước.', groups: [['Đẩy', "U'"], ['Lên – qua – xuống', "F' U F"]], tag: 'U\' F\' U F' },
    ],
  },
];
