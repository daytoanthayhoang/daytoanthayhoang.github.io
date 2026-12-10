// Sinh trạng thái mẫu cho từng thế và KIỂM mọi công thức bằng engine chính xác.
// Chạy: node megaminx/build-lessons.mjs  → ghi megaminx/lessons.data.json
import { writeFileSync } from 'node:fs';
import { Megaminx, PIECES, frameMap, mapAlgorithm, inverse, tokenize, pieceId } from './megaminx-engine.js';
import { STEPS, GRIPS, ALGS } from './lessons.js';

let seed = 20261210;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const ROT = ['F', 'R', 'BR', 'BL', 'L'];
const rotated = (alg) => mapAlgorithm(alg, frameMap('U', 'F', 'U', pick(ROT)));
const noise = (gens, n) => { const out = []; for (let i = 0; i < n; i++) out.push(typeof gens === 'function' ? gens() : pick(gens)); return out.join(' '); };

const gripMap = (g) => frameMap('U', 'F', GRIPS[g].U, GRIPS[g].F);
const POS = ['F', 'R', 'BR', 'BL', 'L'];
const CSLOT = { F: 'U-F-R', R: 'U-R-BR', BR: 'U-BR-BL', BL: 'U-BL-L', L: 'U-F-L' };
const edgeAt = (m, f) => PIECES.find((q) => q.kind === 'edge' && m.piece(q.id).place === 'U-' + f);
const eoPat = (m) => POS.map((f) => m.piece(edgeAt(m, f).id).stickers.find((s) => s.color === 'U').face === 'U' ? 'o' : 'x').join('');
const epPat = (m) => POS.map((f) => m.piece(edgeAt(m, f).id).stickers.find((s) => s.color !== 'U').color === f ? 'o' : 'x').join('');
const cpPat = (m) => POS.map((f) => { const p = PIECES.find((q) => q.kind === 'corner' && m.piece(q.id).place === CSLOT[f]); return p.home === CSLOT[f] ? 'o' : 'x'; }).join('');
const count = (p) => [...p].filter((c) => c === 'o').length;
const US = ['', 'U', 'U2', "U2'", "U'"];
const bestAlign = (m, fn) => { let b = null; for (const u of US) { const t = m.clone(); if (u) t.apply(u); const p = fn(t); if (!b || count(p) > count(b.p)) b = { u, p, t }; } return b; };
const eoClass = (p) => { const c = count(p); if (c === 5) return 'star'; if (c === 1) return 'dot'; const bad = [...p].map((x, i) => (x === 'x' ? i : -1)).filter((i) => i >= 0); const d = bad[1] - bad[0]; return d === 1 || d === 4 ? 'L' : 'line'; };
const pairClass = (p) => { const c = count(p); if (c === 2) { const i = [...p].map((x, k) => (x === 'o' ? k : -1)).filter((k) => k >= 0); const d = i[1] - i[0]; return d === 1 || d === 4 ? 'adj' : 'sep'; } return 'c' + c; };

const UPPER = ['U', 'F', 'R', 'BR', 'BL', 'L', 'U2', "F2'", "R'", "BL2"];
const TW = ALGS.rep(ALGS.TWIST, 2) + " U' " + ALGS.rep(ALGS.TWIST, 4) + ' U';
const S2L = () => rotated(pick(["R U R' U'", "U R U' R' U' F' U F", "U' L' U L U F U' F'", 'U', 'U2', ALGS.SUNE]));
const LL = () => rotated(pick([ALGS.SUNE, ALGS.CPA, 'U', ALGS.EO, 'U2', TW]));
const LLnoEO = () => rotated(pick([ALGS.SUNE, ALGS.CPA, 'U', 'U2', TW]));
const CPN = () => rotated(pick([ALGS.CPA, TW]));

const NOISE = {
  'sao-trang': () => noise(UPPER, 30), 'goc-trang': () => noise(UPPER, 30), 'vanh-duoi': () => noise(UPPER, 30),
  'tam-giac': () => noise(S2L, 14), 'cap-cuoi': () => noise(LL, 10),
  'sao-xam': () => noise(LL, 10), 'canh-xam': () => noise(LLnoEO, 10), 'dat-goc': () => noise(CPN, 6), 'lat-goc': () => '',
};

// Điều kiện nhận dạng (P, trên trạng thái mẫu) và kết quả (Q, sau công thức) cho các thế cần kiểm thêm.
const COND = {
  x1: { P: (m) => eoPat(m) === 'xxxox', Q: (m) => eoClass(eoPat(m)) === 'line' || eoClass(bestAlign(m, eoPat).p) === 'line' },
  x2: { P: (m) => eoPat(m) === 'xxooo', Q: (m) => eoClass(eoPat(m)) === 'line' },
  x3: { P: (m) => eoPat(m) === 'xoxoo', Q: (m) => eoPat(m) === 'ooooo' },
  e1: { P: (m) => epPat(m) === 'xooxx' && count(bestAlign(m, epPat).p) === 2, Q: (m) => count(bestAlign(m, epPat).p) === 5, align: epPat },
  e2: { P: (m) => epPat(m) === 'oxoxx' && count(bestAlign(m, epPat).p) === 2, Q: (m) => pairClass(bestAlign(m, epPat).p) === 'adj', align: epPat },
  e3: { P: (m) => epPat(m) === 'xoxxx' && count(bestAlign(m, epPat).p) === 1, Q: (m) => count(bestAlign(m, epPat).p) >= 2, align: epPat },
  p1: { P: (m) => cpPat(m) === 'ooxxx', Q: (m) => cpPat(m) === 'ooooo' },
  p2: { P: (m) => cpPat(m) === 'xoxxo', Q: () => true },
  p3: { P: (m) => cpPat(m) === 'oxxxx', Q: () => true },
};
const LOWER_OK = { 'sao-xam': 'belowTop', 'canh-xam': 'topEdgesOriented', 'dat-goc': 'topEdgesSolved', 'lat-goc': 'topCornersPlaced' };

const out = { generated: 'build-lessons.mjs', grips: {}, steps: [] };
for (const [k, g] of Object.entries(GRIPS)) out.grips[k] = { ...g, map: gripMap(k) };
let failures = 0;
for (const step of STEPS) {
  const map = gripMap(step.grip);
  const cases = [];
  for (const c of step.cases) {
    const local = c.groups.map(([, a]) => a).join(' ');
    const world = mapAlgorithm(local, map);
    const cond = COND[c.id];
    let found = null;
    for (let tries = 0; tries < 4000 && !found; tries++) {
      const n = NOISE[step.id]();
      const base = new Megaminx().apply(n || []);
      if (!base.metrics()[step.goal] && !cond) continue;
      if (LOWER_OK[step.id] && !base.metrics()[LOWER_OK[step.id]]) continue;
      const setup = [n, inverse(world)].filter(Boolean).join(' ');
      const s = new Megaminx().apply(setup);
      if (cond && !cond.P(s)) continue;
      const after = s.clone().apply(world);
      if (cond && !cond.Q(after)) continue;
      if (!cond && !after.metrics()[step.goal]) continue;
      if (LOWER_OK[step.id] && !after.metrics()[LOWER_OK[step.id]]) continue;
      let alignMove = '';
      if (cond?.align) alignMove = bestAlign(after, cond.align).u;
      found = { setup, alignMove };
    }
    if (!found) { console.error('KHÔNG TÌM ĐƯỢC THẾ MẪU', step.id, c.id); failures++; continue; }
    const groups = c.groups.map(([label, a]) => ({ label, local: a, world: mapAlgorithm(a, map) }));
    if (found.alignMove) groups.push({ label: 'Xoay U cho khớp', local: found.alignMove, world: found.alignMove, after: true });
    const target = c.target ? [pieceId(c.target.slice(1))] : [];
    // Mô tả vị trí mảnh mục tiêu theo tên mặt khi cầm, để đối chiếu lời nhận dạng.
    let where = '';
    if (target[0]) {
      const inv = Object.fromEntries(Object.entries(map).map(([a, b]) => [b, a]));
      const s = new Megaminx().apply(found.setup), q = s.piece(target[0]);
      const keyColor = c.target[1];
      where = q.place.split('-').map((f) => inv[f]).join('-') + ` · ô ${keyColor}→${inv[q.stickers.find((x) => x.color === keyColor).face]}`;
    }
    const s0 = new Megaminx().apply(found.setup);
    const fin = s0.clone().apply(groups.map((g) => g.world).join(' '));
    cases.push({ id: c.id, setup: tokenize(found.setup).join(' '), groups, target, where, moves: tokenize(groups.map((g) => g.world).join(' ')).length, solvedAfter: fin.isSolved() });
    console.log(step.id.padEnd(10), c.id.padEnd(3), c.name.padEnd(42), '|', where, found.alignMove ? '| căn ' + found.alignMove : '');
  }
  out.steps.push({ id: step.id, cases });
}
writeFileSync(new URL('./lessons.data.json', import.meta.url), JSON.stringify(out));
console.log(failures ? `LỖI: ${failures} thế không kiểm được` : 'Tất cả thế đã được kiểm.');
process.exit(failures ? 1 : 0);
