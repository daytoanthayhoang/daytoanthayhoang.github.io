// Nội dung bài học Megaminx (phương pháp tầng – nhịp quen tay từ 3×3).
// Mọi công thức viết theo TÊN MẶT KHI CẦM (cách cầm = grip). Trạng thái mẫu
// (setup) được sinh và kiểm bằng build-lessons.mjs, lưu trong lessons.data.json.

export const COLOR_VI = {
  U: 'xám', D: 'trắng', F: 'cam', R: 'xanh non', BR: 'hồng', BL: 'kem', L: 'xanh nhạt',
  DB: 'đỏ', DBL: 'xanh lá', DL: 'tím', DR: 'vàng', DBR: 'xanh dương',
};

export const FACE_VI = {
  U: 'trên', F: 'trước', R: 'phải', L: 'trái', BR: 'sau-phải', BL: 'sau-trái',
  D: 'đáy', DR: 'dưới-phải', DL: 'dưới-trái', DB: 'dưới-sau', DBR: 'dưới-sau-phải', DBL: 'dưới-sau-trái',
};

export const GRIPS = {
  G: { name: 'Xám trên', U: 'U', F: 'F', text: 'Mặt xám ở trên, mặt trắng ở dưới. Mặt nằm ngay trước mặt em gọi là F.' },
  W: { name: 'Trắng trên', U: 'D', F: 'DB', text: 'Mặt trắng ở trên, mặt xám ở dưới. Mặt nằm ngay trước mặt em gọi là F.' },
};

const SUNE = "R U R' U R U2' R'";
const CPA = "L' U2 R U2' L U2 R' U2'";
const EO = "F R U R' U' F'";
const TWIST = "R' DR' R DR";
const rep = (alg, n) => Array(n).fill(alg).join(' ');
const nhip = (n, alg = TWIST, label = 'Nhịp góc') => Array.from({ length: n }, (_, i) => [`${label} ${i + 1}`, alg]);

export const STEPS = [
  {
    id: 'sao-trang', short: 'Sao trắng', title: 'Bước 1 · Ngôi sao trắng', grip: 'W', goal: 'star',
    layerOf3x3: 'Giống dấu cộng trắng trên 3×3',
    idea: 'Ghép 5 cạnh trắng quanh tâm trắng thành ngôi sao 5 cánh. Mỗi cánh phải khớp cả màu bên với tâm bên cạnh, y như kiểm dấu cộng trắng trên 3×3.',
    how: [
      'Chọn một cạnh có màu trắng. Nhìn màu còn lại của nó (ví dụ đỏ).',
      'Giữ trắng ở trên, xoay cả khối để tâm đỏ nằm ở mặt trước (F).',
      'Xoay các mặt phía dưới để đưa cạnh đó vào mặt F, rồi nhận dạng một trong các thế bên dưới.',
      'Xong một cánh, xoay cả khối sang tâm của cánh tiếp theo. Không xoay mặt trắng (U) mà quên trả lại.',
    ],
    check: 'Nhìn từ trên: 5 ô trắng quanh tâm trắng. Nhìn quanh: màu bên của mỗi cạnh trùng với tâm ngay dưới nó.',
    mistakes: [
      'Ghép đủ 5 ô trắng nhưng màu bên không khớp tâm: phải tháo ra làm lại cánh đó.',
      'Xoay U để tìm chỗ rồi quên xoay trả: các cánh đã đúng bị lệch khỏi tâm.',
    ],
    cases: [
      { id: 's1', name: 'Dưới-trái, trắng không ở mặt trước', recog: 'Cạnh nằm ở mép dưới-trái của mặt F, ô trắng nằm ở mặt dưới (không nhìn ra trước).', groups: [['Đưa lên', 'F2']], target: ['edge', 'D', 'DB'], tag: 'Hai nấc' },
      { id: 's2', name: 'Dưới-phải, trắng không ở mặt trước', recog: 'Cạnh ở mép dưới-phải của mặt F, ô trắng nằm ở mặt dưới.', groups: [['Đưa lên', "F2'"]], target: ['edge', 'D', 'DB'], tag: 'Hai nấc' },
      { id: 's3', name: 'Giữa bên phải, trắng nhìn sang phải', recog: 'Cạnh ở mép phải của mặt F (giữa F và R), ô trắng nằm ở mặt R.', groups: [['Đưa lên', "F'"]], target: ['edge', 'D', 'DB'], tag: 'Một nấc' },
      { id: 's4', name: 'Giữa bên trái, trắng nhìn sang trái', recog: 'Cạnh ở mép trái của mặt F, ô trắng nằm ở mặt L.', groups: [['Đưa lên', 'F']], target: ['edge', 'D', 'DB'], tag: 'Một nấc' },
      { id: 's5', name: 'Giữa bên phải, trắng nhìn ra trước', recog: 'Cạnh ở mép phải của mặt F nhưng ô trắng nằm ở mặt F.', groups: [['Tránh', "U'"], ['Đưa lên', 'R'], ['Trả', 'U']], target: ['edge', 'D', 'DB'], tag: 'Tránh – đưa – trả' },
      { id: 's6', name: 'Giữa bên trái, trắng nhìn ra trước', recog: 'Cạnh ở mép trái của mặt F, ô trắng nằm ở mặt F.', groups: [['Tránh', 'U'], ['Đưa lên', "L'"], ['Trả', "U'"]], target: ['edge', 'D', 'DB'], tag: 'Tránh – đưa – trả' },
      { id: 's7', name: 'Đúng chỗ nhưng bị lật', recog: 'Cạnh đã nằm ở khe trên-trước nhưng ô trắng nhìn ra trước, màu đỏ lại nằm ở trên.', groups: [['Hạ xuống', 'F'], ['Tránh', "U'"], ['Đưa lên', 'R'], ['Trả', 'U']], target: ['edge', 'D', 'DB'], tag: 'Giống 3×3: F U\' R U' },
    ],
  },
  {
    id: 'goc-trang', short: 'Góc trắng', title: 'Bước 2 · Năm góc trắng', grip: 'W', goal: 'firstLayer',
    layerOf3x3: 'Giống góc trắng trên 3×3 (nhịp R\' D\' R D)',
    idea: 'Lắp 5 góc trắng vào giữa các cánh sao. Chỉ cần một nhịp 4 nước, lặp lại đến khi góc vào đúng.',
    how: [
      'Chọn một góc trắng, đọc hai màu còn lại (ví dụ đỏ – xanh dương).',
      'Giữ trắng ở trên, xoay cả khối để tâm đỏ ở F và tâm xanh dương ở R. Khe cần lắp là góc trên-trước-phải.',
      'Xoay các mặt dưới để đưa góc tới ngay dưới khe: góc giữa F, R và mặt DR.',
      'Lặp nhịp R\' DR\' R DR. Mặt DR ở đây đóng vai mặt D của 3×3.',
    ],
    check: 'Mặt trắng đầy đủ; nhìn quanh, mỗi góc khớp hai tâm bên và các cánh sao vẫn đúng.',
    mistakes: [
      'Dừng giữa nhịp vì thấy khối rối: phải làm đủ 4 nước mới tính một nhịp.',
      'Xoay cả khối giữa các nhịp: giữ nguyên cách cầm cho đến khi góc vào khe.',
    ],
    cases: [
      { id: 'g1', name: 'Trắng nhìn sang phải', recog: 'Góc nằm dưới khe, ô trắng nằm ở mặt R.', groups: nhip(1), target: ['corner', 'D', 'DB', 'DBR'], tag: '1 nhịp' },
      { id: 'g2', name: 'Trắng nhìn xuống', recog: 'Góc nằm dưới khe, ô trắng nằm ở mặt dưới (DR).', groups: nhip(3), target: ['corner', 'D', 'DB', 'DBR'], tag: '3 nhịp' },
      { id: 'g3', name: 'Trắng nhìn ra trước', recog: 'Góc nằm dưới khe, ô trắng nằm ở mặt F.', groups: nhip(5), target: ['corner', 'D', 'DB', 'DBR'], tag: '5 nhịp' },
      { id: 'g4', name: 'Kẹt trong khe, trắng nhìn sang phải', recog: 'Góc đã ở khe nhưng ô trắng nhìn sang R.', groups: nhip(2), target: ['corner', 'D', 'DB', 'DBR'], tag: '2 nhịp' },
      { id: 'g5', name: 'Kẹt trong khe, trắng nhìn ra trước', recog: 'Góc đã ở khe nhưng ô trắng nhìn ra F.', groups: nhip(4), target: ['corner', 'D', 'DB', 'DBR'], tag: '4 nhịp' },
    ],
  },
  {
    id: 'vanh-duoi', short: 'Vành dưới', title: 'Bước 3 · Năm cạnh vành dưới', grip: 'G', goal: 'lowerRing',
    layerOf3x3: 'Giống tầng 2 của 3×3 (chèn trái / chèn phải)',
    idea: 'Lật khối: xám lên trên, trắng xuống dưới. Lắp 5 cạnh nằm giữa hai mặt kề mặt trắng (đỏ, xanh lá, tím, vàng, xanh dương). Dùng đúng hai công thức chèn tầng 2 của 3×3, chỉ khác là mặt F đóng vai mặt U.',
    how: [
      'Tìm cạnh có cả hai màu thuộc nhóm đỏ, xanh lá, tím, vàng, xanh dương (không có xám, không có màu nhạt).',
      'Giữ xám ở trên, xoay cả khối để khe cần lắp nằm ngay dưới mặt F (giữa DL và DR).',
      'Xoay F để đưa cạnh tới mép dưới của mặt F. Ô nằm ở mặt dưới phải trùng màu tâm mặt đó.',
      'Màu còn lại (nằm trên mặt F) cho biết chèn sang trái hay sang phải.',
    ],
    check: 'Nhìn từ dưới: mặt trắng nguyên vẹn, quanh nó là 5 "bông" màu đều kín đến hết vành.',
    mistakes: [
      'Quên rằng F lúc này là "mặt trên" của công thức: F, DR, DL là ba mặt dùng trong công thức.',
      'Cạnh nằm sai trong khe: làm công thức chèn phải một lần để kéo nó ra, rồi chèn lại.',
    ],
    cases: [
      { id: 'v1', name: 'Chèn sang phải', recog: 'Cạnh ở mép dưới-trái của F, ô tím khớp tâm tím (DL), ô vàng nằm trên mặt F → khe bên phải (vàng).', groups: [['Nhịp đi', "F DR F' DR'"], ['Nhịp về', "F' DL' F DL"]], target: ['edge', 'DL', 'DR'], tag: '3×3: U R U\' R\' U\' F\' U F' },
      { id: 'v2', name: 'Chèn sang trái', recog: 'Cạnh ở mép dưới-phải của F, ô vàng khớp tâm vàng (DR), ô tím nằm trên mặt F → khe bên trái (tím).', groups: [['Nhịp đi', "F' DL' F DL"], ['Nhịp về', "F DR F' DR'"]], target: ['edge', 'DL', 'DR'], tag: '3×3: U\' L\' U L U F U\' F\'' },
    ],
  },
  {
    id: 'tam-giac', short: 'Tam giác', title: 'Bước 4 · Năm tam giác', grip: 'G', goal: 'triangles',
    layerOf3x3: 'Mở – chèn – đóng: dùng lại công thức tầng 2',
    idea: 'Mỗi mặt quanh xám (cam, xanh non, hồng, kem, xanh nhạt) có một "tam giác" ở mép dưới: một góc và hai cạnh. Mở mặt F để đưa khe lên chỗ quen thuộc, chèn như tầng 2 của 3×3, rồi đóng lại.',
    how: [
      'Xoay cả khối để mặt có tam giác cần làm nằm ở F (ví dụ mặt cam).',
      'Làm lần lượt: cạnh trái → góc → cạnh phải.',
      'Mở: xoay F (hoặc F\') để khe trống lên mép bên của F. Xoay U để đưa mảnh tới trên-trước.',
      'Chèn bằng công thức quen tay, rồi Đóng bằng nước ngược với nước Mở.',
    ],
    check: 'Nhìn mặt F: phần dưới của mặt kín màu cam thành hình chữ V, và các mặt phía dưới vẫn đúng.',
    mistakes: [
      'Quên nước Đóng: cả tam giác bị kéo lệch.',
      'Làm góc trước cạnh trái: công thức góc giả sử cạnh trái đã nằm sẵn.',
    ],
    cases: [
      { id: 't1', name: 'Cạnh trái của tam giác', recog: 'Sau khi Mở bằng F, cạnh cam–tím nằm ở trên-trước: ô cam nhìn ra trước, ô tím nhìn lên.', groups: [['Mở', 'F'], ['Chèn trái', "U' L' U L U F U' F'"], ['Đóng', "F'"]], target: ['edge', 'F', 'DL'], tag: 'Mở – chèn trái – đóng' },
      { id: 't2', name: 'Góc của tam giác · 1 nhịp', recog: 'Sau khi Mở bằng F\', góc cam–tím–vàng ở trên-phải, ô tím nhìn sang phải.', groups: [['Mở', "F'"], ...nhip(1, "R U R' U'", 'Nhịp'), ['Đóng', 'F']], target: ['corner', 'F', 'DL', 'DR'], tag: '1 nhịp R U R\' U\'' },
      { id: 't3', name: 'Góc của tam giác · 3 nhịp', recog: 'Sau khi Mở, ô tím của góc nhìn lên trên.', groups: [['Mở', "F'"], ...nhip(3, "R U R' U'", 'Nhịp'), ['Đóng', 'F']], target: ['corner', 'F', 'DL', 'DR'], tag: '3 nhịp' },
      { id: 't4', name: 'Góc của tam giác · 5 nhịp', recog: 'Sau khi Mở, ô tím của góc nhìn ra trước.', groups: [['Mở', "F'"], ...nhip(5, "R U R' U'", 'Nhịp'), ['Đóng', 'F']], target: ['corner', 'F', 'DL', 'DR'], tag: '5 nhịp' },
      { id: 't5', name: 'Cạnh phải của tam giác', recog: 'Sau khi Mở bằng F\', cạnh cam–vàng nằm ở trên-trước: ô cam nhìn ra trước, ô vàng nhìn lên.', groups: [['Mở', "F'"], ['Chèn phải', "U R U' R' U' F' U F"], ['Đóng', 'F']], target: ['edge', 'F', 'DR'], tag: 'Mở – chèn phải – đóng' },
    ],
  },
  {
    id: 'cap-cuoi', short: 'Cặp dưới xám', title: 'Bước 5 · Năm cặp dưới mặt xám', grip: 'G', goal: 'belowTop',
    layerOf3x3: 'Y hệt góc trắng + tầng 2 của 3×3, mặt xám là U',
    idea: 'Còn 5 góc và 5 cạnh nằm ngay dưới mặt xám. Đây chính là 3×3: góc dùng R U R\' U\', cạnh dùng chèn trái/phải, mặt U là mặt xám.',
    how: [
      'Góc trước: tìm góc không có xám, xoay cả khối để hai màu bên của nó là F và R, xoay U đưa góc lên trên khe.',
      'Lặp R U R\' U\' theo số nhịp (nhìn màu của mặt dưới-phải DR trên góc).',
      'Rồi cạnh: tìm cạnh không có xám, khớp màu ở mặt F rồi chèn trái hoặc phải.',
    ],
    check: 'Mọi thứ đã xong trừ mặt xám: các mặt bên chỉ còn sai ở hàng sát mặt xám.',
    mistakes: [
      'Chọn nhầm cạnh có màu xám: cạnh có xám thuộc mặt cuối, để sau.',
    ],
    cases: [
      { id: 'c1', name: 'Góc · 1 nhịp', recog: 'Góc ở trên-trước-phải, ô màu vàng (màu mặt DR) nhìn sang phải.', groups: nhip(1, "R U R' U'", 'Nhịp'), target: ['corner', 'F', 'R', 'DR'], tag: '1 nhịp' },
      { id: 'c2', name: 'Góc · 3 nhịp', recog: 'Ô vàng của góc nhìn lên trên.', groups: nhip(3, "R U R' U'", 'Nhịp'), target: ['corner', 'F', 'R', 'DR'], tag: '3 nhịp' },
      { id: 'c3', name: 'Góc · 5 nhịp', recog: 'Ô vàng của góc nhìn ra trước.', groups: nhip(5, "R U R' U'", 'Nhịp'), target: ['corner', 'F', 'R', 'DR'], tag: '5 nhịp' },
      { id: 'c4', name: 'Cạnh chèn phải', recog: 'Cạnh ở trên-trước, ô cam khớp tâm cam (F), ô trên là xanh non (màu R).', groups: [['Nhịp đi', "U R U' R'"], ['Nhịp về', "U' F' U F"]], target: ['edge', 'F', 'R'], tag: 'Như 3×3' },
      { id: 'c5', name: 'Cạnh chèn trái', recog: 'Cạnh ở trên-trước, ô cam khớp tâm cam, ô trên là xanh nhạt (màu L).', groups: [['Nhịp đi', "U' L' U L"], ['Nhịp về', "U F U' F'"]], target: ['edge', 'F', 'L'], tag: 'Như 3×3' },
    ],
  },
  {
    id: 'sao-xam', short: 'Sao xám', title: 'Bước 6 · Ngôi sao xám', grip: 'G', goal: 'topEdgesOriented',
    layerOf3x3: 'Như chấm → L → đường → dấu cộng của 3×3',
    idea: 'Lật 5 cạnh để ô xám hướng lên, tạo ngôi sao xám. Chỉ một công thức F R U R\' U\' F\'. Chỉ nhìn ô xám, chưa cần màu bên khớp.',
    how: [
      'Đếm số cạnh có ô xám hướng lên (luôn là 1, 3 hoặc 5).',
      'Xoay U để đặt hình đúng như thế mẫu, làm công thức, rồi nhận dạng lại.',
    ],
    check: 'Năm ô xám quanh tâm xám tạo thành ngôi sao.',
    mistakes: ['Đặt sai hướng hình: công thức vẫn chạy nhưng không tiến thêm bước nào.'],
    cases: [
      { id: 'x1', name: 'Chấm (1 cạnh xám)', recog: 'Chỉ một cạnh có ô xám hướng lên. Xoay U để cạnh đó ở sau-trái (BL).', groups: [['Mở', 'F'], ['Nhịp quen tay', "R U R' U'"], ['Đóng', "F'"]], tag: 'Chấm → đường', next: 'Ra hình "đường", làm tiếp thế Đường.' },
      { id: 'x2', name: 'Chữ L (3 cạnh liền nhau)', recog: 'Ba cạnh xám liền nhau ở sau-phải, sau-trái, trái; hai cạnh chưa đúng ở trước và phải.', groups: [['Mở', 'F'], ['Nhịp quen tay', "R U R' U'"], ['Đóng', "F'"]], tag: 'L → đường', next: 'Ra hình "đường", làm tiếp thế Đường.' },
      { id: 'x3', name: 'Đường (3 cạnh, có một đường ngang)', recog: 'Ba cạnh xám ở trái, phải và sau-trái tạo một đường ngang trái–phải; cạnh trước chưa đúng.', groups: [['Mở', 'F'], ['Nhịp quen tay', "R U R' U'"], ['Đóng', "F'"]], tag: 'Đường → sao', next: 'Xong ngôi sao xám.' },
    ],
  },
  {
    id: 'canh-xam', short: 'Đổi cạnh', title: 'Bước 7 · Đưa cạnh xám về đúng chỗ', grip: 'G', goal: 'topEdgesSolved',
    layerOf3x3: 'Như hoán vị cạnh tầng cuối của 3×3',
    idea: 'Ngôi sao đã có, giờ cho màu bên của 5 cạnh khớp tâm. Dùng một công thức R U R\' U R U2\' R\' (giống "Sune"), làm theo từng bậc.',
    how: [
      'Xoay U để có nhiều cạnh khớp tâm nhất.',
      'Xoay cả khối (giữ xám trên) để đặt các cạnh khớp như thế mẫu, làm công thức.',
      'Xoay U cho khớp lại rồi nhận dạng tiếp. Tối đa 4 lần.',
    ],
    check: 'Cả 5 cạnh: ô xám ở trên và màu bên khớp tâm ngay dưới.',
    mistakes: ['U2\' là hai nấc ngược chiều, khác với U2.'],
    cases: [
      { id: 'e1', name: 'Hai cạnh khớp liền nhau', recog: 'Đặt hai cạnh khớp ở phải (R) và sau-phải (BR).', groups: [['Công thức', SUNE]], tag: 'Xong hoặc làm thêm 1 lần', next: 'Xoay U cho khớp; nếu chưa xong, làm lại công thức ở cùng chỗ.' },
      { id: 'e2', name: 'Hai cạnh khớp cách nhau', recog: 'Đặt một cạnh khớp ở trước (F), cạnh kia ở sau-phải (BR).', groups: [['Công thức', SUNE]], tag: 'Thành hai cạnh liền', next: 'Xoay U cho khớp lại: thường thành thế "hai cạnh liền nhau".' },
      { id: 'e3', name: 'Chỉ một cạnh khớp', recog: 'Đặt cạnh khớp ở phải (R).', groups: [['Công thức', SUNE]], tag: 'Thành hai cạnh', next: 'Xoay U cho khớp lại rồi xét tiếp.' },
    ],
  },
  {
    id: 'dat-goc', short: 'Đặt góc', title: 'Bước 8 · Đưa góc xám về đúng chỗ', grip: 'G', goal: 'topCornersPlaced',
    layerOf3x3: 'Như đưa góc về đúng vị trí của 3×3',
    idea: 'Đưa 5 góc về đúng khe theo ba màu. Góc đúng chỗ CHƯA cần ô xám ngửa lên — đó là việc của bước cuối.',
    how: [
      'Một góc đúng chỗ khi ba màu của nó trùng ba tâm quanh khe (dù xoay lệch).',
      'Không xoay U ở bước này (các cạnh đã khớp). Xoay cả khối để đặt góc đúng như thế mẫu.',
      'Công thức chỉ đổi chỗ 3 góc, giữ yên góc trước-phải và sau-phải.',
    ],
    check: 'Mỗi góc nằm giữa đúng ba tâm của nó. Các cạnh vẫn khớp.',
    mistakes: ['Thấy ô xám chưa ngửa rồi cho là sai: chỉ cần ba màu đúng khe.'],
    cases: [
      { id: 'p1', name: 'Hai góc đúng liền nhau', recog: 'Đặt hai góc đúng ở trước-phải và sau-phải.', groups: [['Công thức', CPA]], tag: 'Làm 1–2 lần', next: 'Nếu ba góc còn lại chưa đúng, làm thêm đúng một lần ở cùng chỗ.' },
      { id: 'p2', name: 'Hai góc đúng cách nhau', recog: 'Đặt một góc đúng ở sau-phải, góc kia ở trước-trái.', groups: [['Công thức', CPA]], tag: 'Rồi xét lại', next: 'Kiểm lại số góc đúng và đặt theo thế mẫu.' },
      { id: 'p3', name: 'Một hoặc không góc đúng', recog: 'Có một góc đúng: đặt nó ở trước-phải. Không có góc nào đúng: làm ở đâu cũng được.', groups: [['Công thức', CPA]], tag: 'Rồi xét lại', next: 'Kiểm lại; trong phần Tự xoay có nút Gợi ý vị trí.' },
    ],
  },
  {
    id: 'lat-goc', short: 'Lật góc', title: 'Bước 9 · Lật góc, hoàn thành', grip: 'G', goal: 'solved',
    layerOf3x3: 'Như lật góc tầng cuối của 3×3 (R\' D\' R D)',
    idea: 'Lật từng góc cho ô xám ngửa lên bằng nhịp R\' DR\' R DR — đúng nhịp đã dùng ở bước góc trắng. Giữa chừng phần dưới trông như bị phá, đừng lo.',
    how: [
      'Cầm khối cố định suốt bước này. Đưa một góc chưa ngửa tới trước-phải.',
      'Lặp nhịp R\' DR\' R DR đến khi ô xám của góc ngửa lên (2 hoặc 4 nhịp).',
      'Chỉ xoay U để đưa góc chưa ngửa tiếp theo tới trước-phải. Không xoay cả khối.',
      'Khi mọi góc ngửa, xoay U cho khớp: khối được giải.',
    ],
    check: 'Cả 12 mặt một màu.',
    mistakes: [
      'Xoay cả khối giữa chừng: phần dưới sẽ không tự trở về.',
      'Thấy phần dưới rối nên dừng: phải làm đủ nhịp cho góc đang lật.',
    ],
    cases: [
      { id: 'o1', name: 'Góc đầu: xám nhìn sang phải', recog: 'Góc ở trước-phải có ô xám nằm ở mặt R: 2 nhịp. Sau đó xoay U đưa góc chưa ngửa tiếp theo tới trước-phải.', groups: [...nhip(2), ['Đưa góc kế tới', "U'"], ...nhip(4), ['Xoay U về', 'U']], tag: '2 nhịp → U\' → 4 nhịp', next: 'Mọi góc ngửa, xoay U cho khớp là xong.' },
      { id: 'o2', name: 'Góc đầu: xám nhìn ra trước', recog: 'Góc ở trước-phải có ô xám nằm ở mặt F: 4 nhịp. Sau đó xoay U đưa góc tiếp theo tới.', groups: [...nhip(4), ['Đưa góc kế tới', "U'"], ...nhip(2), ['Xoay U về', 'U']], tag: '4 nhịp → U\' → 2 nhịp', next: 'Mọi góc ngửa, xoay U cho khớp là xong.' },
    ],
  },
];

export const ALGS = { SUNE, CPA, EO, TWIST, rep };
