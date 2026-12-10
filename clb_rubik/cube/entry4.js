import { start } from './learn-cube.js';
import { STEPS, GRIPS } from './lessons4.js';
import { metrics4 } from './cube-metrics.js';
import DATA from './lessons4.data.json';
function hint4({ m, stage, STEPS: steps }) {
  if (stage < 0) return '<b>Khối đã được giải!</b> Bấm “Xáo trộn” để luyện tiếp.';
  const go = (i) => `<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__goStep(${i})">Xem bài: ${steps[i].title}</button></div>`;
  if (stage === 0) return `Đang ghép tâm: <b>${m.centerCount}/6</b> mặt có tâm một màu. ${go(0)}`;
  if (stage === 1) return `Đang ghép cạnh: <b>${m.pairedCount}/12</b> cặp đã ghép. Nhớ: lát – cất – trả. ${go(1)}`;
  const up = m.raw.upperEdgeOrientationCount;
  if (stage === 5 && up % 2 === 1) return `Có <b>${up}</b> cạnh vàng ngửa — số lẻ, tức là <b>parity lật cạnh</b>. ${go(3)}`;
  if (stage < 5) return `Giải như 3×3, chỉ xoay mặt ngoài. Đang ở: ${['', '', 'dấu cộng trắng', 'góc trắng', 'tầng giữa'][stage]}. <a href="../3x3/?tab=learn">Xem bài 3×3</a>.`;
  return `Làm tầng cuối như 3×3. Nếu cuối cùng còn đúng hai cạnh đối diện đổi chỗ, dùng parity hoán vị. ${go(4)}`;
}
start({
  n: 4, STEPS, GRIPS, DATA, metrics: metrics4, hint: hint4, storeKey: 'c4:',
  PROGRESS: [['centers', 'Sáu tâm'], ['edges', '12 cặp cạnh'], ['cross', 'Dấu cộng trắng'], ['firstLayer', 'Góc trắng'], ['f2l', 'Tầng giữa'], ['yellowCross', 'Dấu cộng vàng'], ['solved', 'Hoàn thành']],
  DRILLS: [['Chu trình tâm', "2R U' 2L' U 2R' U' 2L U", 'Ghép tâm', 'k1'], ['Lát – cất – trả', "2U' R U R' 2U", 'Ghép cạnh', 'e1'], ['Hai cạnh cuối', "2U' R U R' F R' F' R 2U", 'Ghép cạnh', 'e2'], ['Parity lật cạnh', "Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'", 'Một cạnh lật', 'po'], ['Parity đổi cạnh', "2R2 U2 2R2 Uw2 2R2 Uw2", 'Hai cạnh đổi chỗ', 'pp']],
  speedTip: 'Hai công thức parity dài: chia thành các cụm như trên nút “Xem” và nói to từng cụm khi luyện. Phần 3×3 của 4×4 luyện ở trang 3×3.',
  intro: {
    title: 'Làm quen với 4×4',
    paragraphs: ['4×4 không có tâm cố định: mỗi mặt có 4 ô tâm rời, mỗi cạnh gồm 2 nửa. Cách dễ nhất là "rút gọn": ghép tâm, ghép cạnh, rồi giải như một khối 3×3 lớn.', 'Khi giải như 3×3 có thể gặp 2 thế 3×3 không có (parity). Mỗi thế chỉ cần một công thức.'],
    boxTitle: 'Ký hiệu riêng của 4×4', box: '2R: chỉ lát thứ hai tính từ phải. Rw: hai lát bên phải cùng lúc. x: xoay cả khối theo trục R. Trên trang này 2R KHÁC r để tránh nhầm.',
    notation: [['2R', 'Lát trong'], ['Rw', 'Hai lát'], ['2U\'', 'Lát trên trong'], ['x', 'Cả khối']],
    notationNote: 'Mọi nước vẫn tính chiều khi nhìn thẳng vào mặt có tên đó.',
    extra: ['Cách học trên trang', 'Mỗi bước: đọc ý chính → “Xem” → “Tự làm”. Phần 3×3 của 4×4 học ở trang 3×3.'],
  },
});
