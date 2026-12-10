import { NORMALS } from '../cube-engine.js';
import { analyzeReduction } from '../reduction.js';

const key = (v) => v.join(',');
const FACES = Object.keys(NORMALS);
export const RING4 = ['F', 'R', 'B', 'L'];

/** Mảnh 3×3 theo vị trí nhà; một mảnh đúng khi mọi nhãn ở đúng chỗ và đúng hướng. */
export function pieces3(cube) { const m = new Map(); for (const s of cube.stickers) { const k = key(s.home); if (!m.has(k)) m.set(k, []); m.get(k).push(s); } return m; }
export const homeOf = (faces, n = 3) => { const v = [0, 0, 0]; for (const f of faces) NORMALS[f].forEach((x, i) => { if (x) v[i] = x * (n - 1); }); return key(v); };
const solvedList = (list) => list.every((s) => key(s.pos) === key(s.home) && key(s.normal) === key(s.homeNormal));
const facesOfHome = (h) => FACES.filter((f) => h.split(',').map(Number).some((x, i) => NORMALS[f][i] && x === 2 * NORMALS[f][i]));

/** Trạng thái tại một ô trên mặt U theo hướng f (cạnh) — cho nhận dạng tầng cuối. */
export function stickerAt(cube, pos, face) { return cube.stickers.find((s) => key(s.pos) === key(pos) && key(s.normal) === key(NORMALS[face])); }
const add = (...vs) => vs.reduce((a, v) => a.map((x, i) => x + v[i]), [0, 0, 0]);
const sc = (v, k) => v.map((x) => x * k);
export function topEdge(cube, f) { const s = cube.n - 1; const p = add(sc(NORMALS.U, s), sc(NORMALS[f], s)); return { up: stickerAt(cube, p, 'U'), side: stickerAt(cube, p, f) }; }
export function topCorner(cube, f, g) { const s = cube.n - 1; const p = add(sc(NORMALS.U, s), sc(NORMALS[f], s), sc(NORMALS[g], s)); return { up: stickerAt(cube, p, 'U'), a: stickerAt(cube, p, f), b: stickerAt(cube, p, g) }; }
export const CORNER_SLOTS = [['F', 'R'], ['R', 'B'], ['B', 'L'], ['L', 'F']]; // góc phải của mỗi mặt F,R,B,L

export function metrics3(cube) {
  const P = pieces3(cube), ok = (faces) => solvedList(P.get(homeOf(faces)));
  const cross = ['F', 'R', 'B', 'L'].every((f) => ok(['D', f]));
  const firstLayer = cross && CORNER_SLOTS.every(([a, b]) => ok(['D', a, b]));
  const f2l = firstLayer && CORNER_SLOTS.every(([a, b]) => ok([a, b]));
  const yellowCross = f2l && RING4.every((f) => topEdge(cube, f).up.color === 'U');
  const yellowEdges = yellowCross && RING4.every((f) => topEdge(cube, f).side.color === f);
  const cornersPlaced = yellowEdges && CORNER_SLOTS.every(([a, b]) => { const c = topCorner(cube, a, b); return [c.up.color, c.a.color, c.b.color].sort().join() === ['U', a, b].sort().join(); });
  return { cross, firstLayer, f2l, yellowCross, yellowEdges, cornersPlaced, solved: cube.isSolved() };
}

export function metrics4(cube) {
  const r = analyzeReduction(cube);
  const centers = r.centerFacesSolved === 6 && r.centersProperRotation && r.fixedHomeCenterFacesSolved === 6;
  const edges = centers && r.pairedEdgeCount === 12;
  return { centers, centerCount: r.centerFacesSolved, edges, pairedCount: r.pairedEdgeCount, cross: edges && r.lowerCrossSolved, firstLayer: edges && r.lowerCrossSolved && r.lowerCornersSolved, f2l: edges && r.firstTwoLayersSolved, yellowCross: edges && r.firstTwoLayersSolved && r.upperEdgeOrientationCount === 4, solved: cube.isSolved(), raw: r };
}
export { facesOfHome };

/** 2×2: không có tâm. Tầng 1 = mặt trắng ở dưới, hàng dưới mỗi mặt bên cùng màu. */
export function rowColors(cube, face, top) { const y = top ? 1 : -1; return cube.stickers.filter((s) => key(s.normal) === key(NORMALS[face]) && s.pos[1] === y).map((s) => s.color); }
export function metrics2(cube) {
  const D = cube.stickers.filter((s) => key(s.normal) === key(NORMALS.D));
  const firstLayer = D.every((s) => s.color === 'D') && RING4.every((f) => new Set(rowColors(cube, f, false)).size === 1);
  const yellowFace = firstLayer && cube.stickers.filter((s) => key(s.normal) === key(NORMALS.U)).every((s) => s.color === 'U');
  return { firstLayer, yellowFace, solved: cube.isUniform() };
}
export const headlights = (cube) => RING4.filter((f) => new Set(rowColors(cube, f, true)).size === 1);
