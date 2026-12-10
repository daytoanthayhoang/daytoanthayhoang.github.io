import { start, hint3 } from './learn-cube.js';
import { STEPS, GRIPS } from './lessons3.js';
import { metrics3 } from './cube-metrics.js';
import DATA from './lessons3.data.json';
start({
  n: 3, STEPS, GRIPS, DATA, metrics: metrics3, hint: hint3, storeKey: 'c3:',
  PROGRESS: [['cross', 'Dấu cộng trắng'], ['firstLayer', 'Góc trắng (xong tầng 1)'], ['f2l', 'Tầng giữa'], ['yellowCross', 'Dấu cộng vàng'], ['yellowEdges', 'Cạnh vàng đúng chỗ'], ['cornersPlaced', 'Góc vàng đúng vị trí'], ['solved', 'Hoàn thành']],
  DRILLS: [['Lên – qua – xuống – về', "R U R' U'", 'Góc trắng (bước 2) và lật góc khi lật ngược khối (bước 7)', 'b1'], ['Chèn phải', "U R U' R' U' F' U F", 'Tầng giữa', 'm1'], ['Chèn trái', "U' L' U L U F U' F'", 'Tầng giữa', 'm2'], ['Dấu cộng vàng', "F R U R' U' F'", 'Chấm → L → đường → dấu cộng', 'o3'], ['Hoán vị cạnh', "R U R' U R U2 R' U", 'Bước 5', 'p1'], ['Đưa góc về chỗ', "U R U' L' U R' U' L", 'Bước 6', 'q1'], ['Lật góc · cách 1 (lật ngược)', "R U R' U'", 'Bước 7: vàng dưới, dùng lại nhịp lên – qua – xuống – về', 'r1'], ['Lật góc · cách 2 (vàng trên)', "R' D' R D", 'Bước 7: không cần lật khối', 'r3'], ['F2L: lên – qua – xuống', "R U R'", 'Nâng tốc', 'f1']],
  speedTip: 'Đọc công thức thành nhịp: R U R\' U\' là "lên – qua – xuống – về". Xoay chậm mà không dừng, vừa xoay vừa tìm viên tiếp theo. Đi từ 45–55 giây xuống dưới 20 giây bằng F2L trực giác, rồi mới tính dưới 10.',
  intro: {
    title: 'Làm quen với 3×3',
    paragraphs: ['Khối 3×3 có 6 tâm (không đổi chỗ), 12 cạnh (2 màu) và 8 góc (3 màu). Màu của tâm quyết định màu của mặt.', 'Cách học ở đây: giải từng tầng, mỗi bước dùng một nhóm động tác quen tay. Chưa cần CFOP; phần Nâng tốc sẽ đi tiếp từ nền này.'],
    boxTitle: 'Ba tầng', box: 'Tầng 1: dấu cộng trắng → kiểm màu bên → bốn góc trắng. Tầng 2: cạnh không có vàng, chèn trái hoặc phải. Tầng cuối: chấm → L → đường → dấu cộng, rồi hoán vị cạnh → đưa góc về vị trí → lật ngược khối để lật góc bằng chính nhịp R U R\' U\'.',
    notation: [['R', 'Phải, thuận'], ["R'", 'Phải, ngược'], ['U', 'Trên, thuận'], ['R2', 'Nửa vòng']],
    notationNote: 'Chiều kim đồng hồ luôn tính khi nhìn thẳng vào mặt đó. Dấu phẩy (\') là ngược chiều; số 2 là xoay nửa vòng.',
    extra: ['Cách học trên trang', 'Mỗi bước: đọc ý chính → bấm “Xem” để thấy từng nước → bấm “Tự làm” để tự bấm, trang kiểm đúng sai → sang Tự xoay để giải cả khối, có gợi ý.'],
  },
});
