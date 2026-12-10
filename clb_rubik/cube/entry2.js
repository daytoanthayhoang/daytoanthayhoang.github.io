import { start } from './learn-cube.js';
import { STEPS, GRIPS } from './lessons2.js';
import { metrics2, headlights, topCorner, RING4 } from './cube-metrics.js';
import { cubeFrame, CUBE_COLOR_VI } from './cube-view.js';
import DATA from './lessons2.data.json';
function hint2({ m, stage, puzzle, S, STEPS: steps }) {
  if (stage < 0) return '<b>Khối đã được giải!</b> Bấm “Xáo trộn” để luyện tiếp.';
  const go = (i) => `<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__goStep(${i})">Xem bài: ${steps[i].title}</button></div>`;
  if (stage === 0) return `Em đang ở <b>${steps[0].title}</b>. ${steps[0].idea}${go(0)}`;
  if (stage === 1) {
    const pick = '<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__grip(\'Y\')">Cách 1: lật ngược (vàng dưới)</button><button type="button" class="pill" onclick="window.__grip(\'G\')">Cách 2: giữ vàng trên</button></div>';
    const flip = S.gripKey === 'Y', k = topCorner(puzzle, S.map.F, S.map.R), slot = flip ? 'dưới-trước-phải' : 'trên-trước-phải', alg = flip ? "R U R' U'" : "R' D' R D", turn = flip ? 'D' : 'U';
    if (k.up.color === 'U') return `Góc ${slot} đã đúng hướng. <b>Chỉ xoay ${turn}</b> để đưa góc chưa đúng tới ${slot}.` + pick;
    return `Ô vàng của góc ${slot} nhìn ${k.a.color === 'U' ? 'ra trước: làm <b>4 lần</b>' : 'sang phải: làm <b>2 lần</b>'} ${alg}.` + pick;
  }
  if (S.gripKey !== 'G') return 'Cầm vàng trên để đổi chỗ góc. <div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__grip(\'G\')">Cầm vàng trên</button></div>';
  const h = headlights(puzzle);
  if (h.length === 4) return 'Các góc đã đúng chỗ: chỉ cần <b>xoay U</b> cho khớp.';
  if (!h.length) return 'Không có đèn pha: làm <b>R U R\' U\' R\' F R2 U\' R\' U\' R U R\' F\'</b> một lần ở đâu cũng được.' + go(2);
  const X = RING4.find((x) => cubeFrame('U', x).L === h[0]);
  return `Đèn pha ở mặt ${CUBE_COLOR_VI[h[0]]}. Cầm để nó ở bên trái rồi làm công thức, sau đó xoay U cho khớp.` + (X === S.front ? '' : `<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__front('${X}')">Xoay khối giúp em</button></div>`);
}
start({
  n: 2, STEPS, GRIPS, DATA, metrics: metrics2, hint: hint2, storeKey: 'c2:',
  PROGRESS: [['firstLayer', 'Tầng trắng'], ['yellowFace', 'Mặt vàng'], ['solved', 'Hoàn thành']],
  DRILLS: [['Lên – qua – xuống – về', "R U R' U'", 'Tầng trắng, và lật góc khi lật ngược khối', 'b1'], ['Lật góc · cách 2 (vàng trên)', "R' D' R D", 'Mặt vàng không cần lật khối', 'r3'], ['Đổi chỗ góc', "R U R' U' R' F R2 U' R' U' R U R' F'", 'Bước 3: đèn pha bên trái', 'h1']],
  speedTip: 'Cả khối 2×2 chỉ cần một nhịp R U R\' U\' và một công thức đổi góc (mở đầu cũng bằng R U R\' U\'). Tập công thức đổi góc theo 3 cụm: lên – qua – xuống – về | R\' F R2 U\' R\' | U\' R U R\' F\'.',
  intro: {
    title: 'Làm quen với 2×2',
    paragraphs: ['2×2 chỉ có 8 góc, không có tâm và không có cạnh. Vì vậy không có tâm để so màu: các góc phải khớp màu với nhau.', 'Cách học giống 3×3 nhưng ngắn hơn: tầng trắng → mặt vàng (lật góc) → đổi chỗ góc.'],
    boxTitle: 'Ba bước', box: 'Tầng trắng bằng R U R\' U\'. Mặt vàng bằng lật góc (lật ngược khối dùng R U R\' U\', hoặc giữ vàng trên dùng R\' D\' R D). Đổi chỗ góc: đèn pha bên trái, một công thức.',
    notation: [['R', 'Phải, thuận'], ["R'", 'Phải, ngược'], ['U', 'Trên, thuận'], ['R2', 'Nửa vòng']],
    notationNote: 'Chiều kim đồng hồ luôn tính khi nhìn thẳng vào mặt đó.',
    extra: ['Cách học trên trang', 'Mỗi bước: đọc ý chính → “Xem” → “Tự làm” → sang Tự xoay để giải cả khối, có gợi ý.'],
  },
});
