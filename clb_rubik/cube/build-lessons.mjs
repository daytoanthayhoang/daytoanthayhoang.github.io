// Sinh trạng thái mẫu và KIỂM mọi công thức 3×3 / 4×4 bằng cube-engine chính xác.
// Chạy: node cube/build-lessons.mjs → cube/lessons3.data.json, cube/lessons4.data.json
import { writeFileSync } from 'node:fs';
import { Cube, NORMALS, tokenize, inverse } from '../cube-engine.js';
import { analyzeReduction } from '../reduction.js';
import { metrics3, metrics4, topEdge, topCorner, CORNER_SLOTS, RING4, pieces3, homeOf } from './cube-metrics.js';
import { cubeFrame, mapCubeToken } from './cube-view.js';
import * as L3 from './lessons3.js';
import * as L4 from './lessons4.js';
import * as L2 from './lessons2.js';
import { metrics2, headlights } from './cube-metrics.js';

let seed = 4242;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const mapAlg = (alg, map) => tokenize(alg).map((t) => mapCubeToken(t, map)).join(' ');
const yRot = (alg) => mapAlg(alg, cubeFrame('U', pick(RING4)));
const gen = (list, n) => () => Array.from({ length: n }, () => yRot(pick(list))).join(' ');
const key = (v) => v.join(',');
const US = ['', 'U', 'U2', "U'"];
const count = (a) => a.filter(Boolean).length;

const eo = (c) => RING4.map((f) => topEdge(c, f).up.color === 'U');
const ep = (c) => RING4.map((f) => topEdge(c, f).side.color === f);
const best = (c, fn) => { let b = null; for (const u of US) { const t = c.clone(); if (u) t.apply(u); const p = fn(t); if (!b || count(p) > count(b.p)) b = { u, p, t }; } return b; };
const shape = (p) => { const n = count(p); if (n === 4) return 'cross'; if (n === 0) return 'dot'; const i = p.map((x, k) => (x ? k : -1)).filter((k) => k >= 0); return i[1] - i[0] === 2 ? 'line' : 'L'; };
const anyRot = (c, fn, want) => US.some((u) => { const t = c.clone(); if (u) t.apply(u); return want(fn(t)); });
const placed = (c, [a, b]) => { const k = topCorner(c, a, b); return [k.up.color, k.a.color, k.b.color].sort().join() === ['U', a, b].sort().join(); };
const cpPat = (c) => CORNER_SLOTS.map((s) => placed(c, s));

const N3 = {
  'cong-trang': gen(["R U R'", "R U' R'", "F' U F", 'U', 'U2', "R' U R"], 14),
  'goc-trang': gen(['U', L3.ALG3.RIGHT, L3.ALG3.LEFT, L3.ALG3.SUNE, 'U2'], 10),
  'tang-2': gen(['U', L3.ALG3.SUNE, L3.ALG3.EO, L3.ALG3.CP, 'U2'], 10),
  'cong-vang': gen(['U', L3.ALG3.SUNE, L3.ALG3.EO, L3.ALG3.CP], 10),
  'canh-vang': gen(['U', L3.ALG3.SUNE, L3.ALG3.CP], 10),
  'dat-goc': gen([L3.ALG3.CP, 'U2'], 6), 'lat-goc': () => '', 'nang-toc': gen(['U', L3.ALG3.SUNE, L3.ALG3.EO, L3.ALG3.CP], 8),
};
const OUTER = () => Array.from({ length: 30 }, () => pick(['U', 'D', 'F', 'B', 'R', 'L']) + pick(['', "'", '2'])).join(' ');
const N4 = { tam: OUTER, canh: OUTER, 'nhu-3x3': gen(['U', L3.ALG3.SUNE, L3.ALG3.EO, L3.ALG3.CP], 8), 'parity-oll': gen(['U', L3.ALG3.SUNE, L3.ALG3.CP], 6), 'parity-pll': () => '' };

const COND3 = {
  o1: { P: (c) => count(eo(c)) === 0, Q: (c) => anyRot(c, eo, (p) => shape(p) === 'L') },
  o2: { P: (c) => eo(c).join() === [false, false, true, true].join(), Q: (c) => anyRot(c, eo, (p) => shape(p) === 'line') },
  o3: { P: (c) => eo(c).join() === [false, true, false, true].join(), Q: (c) => count(eo(c)) === 4 },
  p1: { P: (c) => ep(c).join() === [false, true, true, false].join() && count(best(c, ep).p) === 2, Q: (c) => count(ep(c)) === 4 },
  p2: { P: (c) => ep(c).join() === [true, false, true, false].join() && count(best(c, ep).p) === 2, Q: (c) => { const b = best(c, ep).p; return count(b) === 2 && shape(b) === 'L'; }, align: true },
  q1: { P: (c) => cpPat(c).join() === [true, false, false, false].join(), Q: (c) => count(cpPat(c)) === 4 },
  q2: { P: (c) => cpPat(c).join() === [true, false, false, false].join() && count(cpPat(c.clone().apply(L3.ALG3.CP))) !== 4, Q: (c) => count(cpPat(c)) === 4 },
};
const TOP = new Set(['mat-vang', 'doi-goc', 'cong-vang', 'canh-vang', 'dat-goc', 'lat-goc', 'parity-oll', 'parity-pll']);
const PREV3 = { 'cong-vang': 'f2l', 'canh-vang': 'yellowCross', 'dat-goc': 'yellowEdges', 'lat-goc': 'cornersPlaced' };
const PREV4 = { 'parity-oll': 'f2l' };

function build(n, L, NOISE, COND, PREV, metrics, out) {
  const data = { n, grips: {}, steps: [] }; let fails = 0;
  for (const [k, g] of Object.entries(L.GRIPS)) data.grips[k] = { ...g, map: cubeFrame(g.U, g.F) };
  for (const step of L.STEPS) {
    const cases = [];
    for (const c of step.cases) {
      const gk = c.grip || step.grip, map = cubeFrame(L.GRIPS[gk].U, L.GRIPS[gk].F);
      const groups = c.groups.map(([label, a]) => ({ label, local: a, world: mapAlg(a, map) }));
      const world = groups.map((g) => g.world).join(' ');
      const cond = COND[c.id]; let found = null;
      for (let t = 0; t < 6000 && !found; t++) {
        const nz = NOISE[step.id]();
        const base = new Cube(n).apply(nz || 'U U\'');
        const mb = metrics(base);
        if (!cond && !mb[step.goal]) continue;
        if (PREV[step.id] && !mb[PREV[step.id]]) continue;
        const setup = [nz, inverse(world)].filter(Boolean).join(' ');
        const s = new Cube(n).apply(setup);
        if (cond && !cond.P(s)) continue;
        const after = s.clone().apply(world);
        if (cond ? !cond.Q(after) : !metrics(after)[step.goal]) continue;
        if (PREV[step.id] && !metrics(after)[PREV[step.id]]) continue;
        found = { setup };
      }
      if (!found) { console.error('KHÔNG TÌM ĐƯỢC THẾ MẪU', n, step.id, c.id); fails++; continue; }
      if (cond?.alignSolve) { const a0 = new Cube(n).apply(found.setup).apply(world); const u = US.find((x) => { const t = a0.clone(); if (x) t.apply(x); return t.isUniform(); }); if (u) groups.push({ label: 'Xoay U cho khớp', local: u, world: u }); }
      const s0 = new Cube(n).apply(found.setup), s1 = s0.clone().apply(groups.map((g) => g.world).join(' '));
      const before = new Map(s0.stickers.map((x) => [x.id, key(x.pos) + key(x.normal)]));
      const isHome = (x) => key(x.pos) === key(x.home) && key(x.normal) === key(x.homeNormal);
      const home0 = new Set(s0.stickers.filter(isHome).map((x) => x.id));
      let moved;
      if (TOP.has(step.id)) moved = 'top';
      else if (step.id === 'tam') moved = s1.stickers.filter((x) => before.get(x.id) !== key(x.pos) + key(x.normal)).map((x) => x.id);
      else if (step.id === 'canh') { const p0 = new Set(analyzeReduction(s0).edges.filter((e) => e.paired).flatMap((e) => e.stickerIds)); moved = analyzeReduction(s1).edges.filter((e) => e.paired).flatMap((e) => e.stickerIds).filter((id) => !p0.has(id)); }
      else moved = s1.stickers.filter((x) => isHome(x) && !home0.has(x.id)).map((x) => x.id);
      if (n === 3 && ['nang-toc', 'tang-2', 'goc-trang', 'cong-trang', 'lat-goc'].includes(step.id)) {
        const inv = Object.fromEntries(Object.entries(map).map(([a, b]) => [b, a])), FS = Object.keys(NORMALS);
        const desc = (faces) => { const st = s0.stickers.filter((x) => key(x.home) === homeOf(faces)); const at = FS.filter((f) => st[0].pos.some((v, i) => NORMALS[f][i] && v === 2 * NORMALS[f][i])).map((f) => inv[f]).join(''); return at + ' ' + st.map((x) => `${x.color}→${inv[FS.find((f) => key(NORMALS[f]) === key(x.normal))]}`).join(','); };
        console.log('      ', step.id === 'cong-trang' ? desc(['D', 'F']) : step.id === 'tang-2' ? desc(['F', 'R']) + ' | ' + desc(['F', 'L']) : step.id === 'goc-trang' ? desc(['D', 'F', 'R']) : step.id === 'lat-goc' ? desc(['U', 'F', 'L']) : 'góc ' + desc(['D', 'F', 'R']) + ' | cạnh ' + desc(['F', 'R']));
      }
      cases.push({ id: c.id, setup: tokenize(found.setup).join(' '), groups, moved, moves: tokenize(groups.map((g) => g.world).join(' ')).length });
      console.log(n + 'x' + n, step.id.padEnd(11), c.id, c.name.padEnd(40), '| nổi', moved === 'top' ? 'tầng trên' : moved.length);
    }
    data.steps.push({ id: step.id, cases });
  }
  writeFileSync(new URL(out, import.meta.url), JSON.stringify(data));
  return fails;
}
const T = "R U R' U' R' F R2 U' R' U' R U R' F'";
const N2 = { 'tang-1': gen(['U', T, "R U R' U R U2 R'", 'U2'], 8), 'mat-vang': gen(['U', T, 'U2'], 6), 'doi-goc': gen(['U', T, 'U2'], 3) };
const solvedAfterU = (c) => US.some((u) => { const t = c.clone(); if (u) t.apply(u); return t.isUniform(); });
const COND2 = {
  h1: { P: (c) => { const h = headlights(c); return h.length === 1 && h[0] === 'L' && !solvedAfterU(c); }, Q: solvedAfterU, alignSolve: true },
  h2: { P: (c) => headlights(c).length === 0, Q: (c) => headlights(c).length >= 1 },
};
const PREV2 = { 'doi-goc': 'yellowFace' };
const f = build(2, L2, N2, COND2, PREV2, metrics2, './lessons2.data.json') + build(3, L3, N3, COND3, PREV3, metrics3, './lessons3.data.json') + build(4, L4, N4, {}, PREV4, metrics4, './lessons4.data.json');
console.log(f ? `LỖI: ${f} thế` : 'Tất cả thế 3×3 và 4×4 đã được kiểm.');
process.exit(f ? 1 : 0);
