import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Megaminx, FACE_ORDER, NORMALS, COLORS, PIECES, frameMap, tokenize, parseMove, inverse } from './megaminx-engine.js';
import { MegaminxView } from './megaminx-three.js';
import { createRenderer } from './puzzle-view.js';
import { visibleFaceLabels } from './label-layout.js';
import { STEPS, GRIPS, COLOR_VI, FACE_VI, ALGS } from './lessons.js';
import DATA from './lessons.data.json';

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? '' : v); } for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.append(k.nodeType ? k : document.createTextNode(k)); return e; };
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('mmx:' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('mmx:' + k, JSON.stringify(v)); } catch { /* bỏ qua */ } } };
const RING = ['F', 'R', 'BR', 'BL', 'L'];
const LOCAL_FACES = ['U', 'F', 'R', 'L', 'BR', 'BL', 'DL', 'DR', 'DBL', 'DBR', 'DB', 'D'];
const WORLD_SCALE = 1.45;
const caseData = Object.fromEntries(DATA.steps.flatMap((s) => s.cases.map((c) => [c.id, c])));
const units = (tokens) => tokens.flatMap((t) => { const d = parseMove(t); const n = Math.abs(d.power); return Array(n).fill(d.face + (d.power < 0 ? "'" : '')); });
const invertToken = (t) => inverse(t);

// ---------- Trạng thái ----------
const S = {
  tab: 'intro', stepIndex: store.get('step', 0), learned: new Set(store.get('learned', [])), drillCount: store.get('drills', {}),
  gripKey: 'G', front: 'F', map: null, inv: null,
  puzzle: new Megaminx(), highlight: [], dim: true, labels: true,
  seq: null, // {setup, tokens, groupOf, groups, index, caseId}
  anim: null, queue: [], playing: false, speed: 1,
  mode: 'view', // view | free | practice
  dirCcw: false, history: [], practice: null, activeCase: null,
};

// ---------- 3D ----------
const scene = new THREE.Scene(); scene.background = new THREE.Color('#eef1eb');
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
const view = new MegaminxView({ scale: WORLD_SCALE }); scene.add(view.root);
const host = $('view'); let renderer, mode, controls;
function makeRenderer(forceSVG = false) {
  renderer?.domElement?.remove(); controls?.dispose();
  const r = createRenderer(host, { forceSVG }); renderer = r.renderer; mode = r.mode; view.mode = mode;
  host.prepend(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); makeRenderer(true); redraw(); }, { once: true });
  makeControls(); resize();
}
function makeControls() {
  controls?.dispose(); controls = new OrbitControls(camera, renderer.domElement); controls.enablePan = false; controls.enableDamping = true; controls.minDistance = 4.6; controls.maxDistance = 16; controls.rotateSpeed = 0.8;
}
function dist() { const a = camera.aspect; return Math.max(7.2, 7.2 / Math.min(1, a * 0.95)); }
function setGripCamera(flip = false) {
  const m = S.map, u = new THREE.Vector3(...NORMALS[m.U]), f = new THREE.Vector3(...NORMALS[m.F]), r = new THREE.Vector3(...NORMALS[m.R]);
  const dir = flip ? f.clone().multiplyScalar(0.9).sub(u.clone().multiplyScalar(0.95)).add(r.clone().multiplyScalar(0.2)) : f.clone().multiplyScalar(1).add(u.clone().multiplyScalar(0.82)).add(r.clone().multiplyScalar(0.3));
  camera.up.copy(u); camera.position.copy(dir.normalize().multiplyScalar(dist())); camera.lookAt(0, 0, 0);
  makeControls(); controls.target.set(0, 0, 0); controls.update();
}
function resize() { const r = host.getBoundingClientRect(); const w = Math.max(1, r.width), h = Math.max(1, r.height); renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }
new ResizeObserver(() => { if (renderer) { resize(); } }).observe(host);

const GRAY = new THREE.Color('#d7dbd6');
// Vùng đã xong của từng bước: hiện rõ vừa phải, giúp học sinh thấy "phần cần giữ".
const LOWS = ['DB', 'DBL', 'DL', 'DR', 'DBR'], RINGS = ['F', 'R', 'BR', 'BL', 'L'];
const REGION = {
  star: (p) => p.kind === 'center' || (p.kind === 'edge' && p.faces.includes('D')),
  firstLayer: (p) => REGION.star(p) || p.faces.includes('D'),
  lowerRing: (p) => REGION.firstLayer(p) || (p.kind === 'edge' && p.faces.every((f) => LOWS.includes(f))),
  triangles: (p) => REGION.lowerRing(p) || (p.faces.some((f) => LOWS.includes(f)) && p.faces.filter((f) => RINGS.includes(f)).length === 1),
  belowTop: (p) => !p.faces.includes('U') || p.kind === 'center',
};
const PREV_GOAL = { 'sao-trang': null, 'goc-trang': 'star', 'vanh-duoi': 'firstLayer', 'tam-giac': 'lowerRing', 'cap-cuoi': 'triangles', 'sao-xam': 'belowTop', 'canh-xam': 'belowTop', 'dat-goc': 'belowTop', 'lat-goc': 'belowTop' };
function contextFor(stepId) { const g = PREV_GOAL[stepId]; return new Set(PIECES.filter((p) => p.kind === 'center' || (g && REGION[g](p))).map((p) => p.id)); }
function applyDim() {
  const hi = new Set(S.highlight); if (!S.dim || !hi.size) return;
  const ctx = S.context || new Set();
  view.root.traverse((o) => { if (o.userData?.kind === 'sticker' && !hi.has(o.userData.pieceId)) o.material.color.lerp(GRAY, ctx.has(o.userData.pieceId) ? 0.22 : 0.68); });
}
function redraw(next = null) { view.setState(S.puzzle, { highlightPieceIds: S.highlight, nextMove: next }); if (!next && view.arrow) { view.root.remove(view.arrow); view.arrow = null; } applyDim(); }

// ---------- Nhãn mặt ----------
const labelEls = new Map();
function updateLabels() {
  const box = $('faceLabels'); if (!S.labels) { box.hidden = true; return; } box.hidden = false;
  const r = host.getBoundingClientRect();
  const active = S.anim ? parseMove(S.anim.token).face : null;
  const shown = visibleFaceLabels(camera, r.width, r.height, { worldScale: WORLD_SCALE, activeFace: active });
  const seen = new Set();
  for (const p of shown) {
    let e = labelEls.get(p.face); if (!e) { e = el('span', { class: 'face-label' }); labelEls.set(p.face, e); box.append(e); }
    const local = S.inv[p.face]; e.innerHTML = `<i style="background:${COLORS[p.face].hex}"></i>${local}`;
    e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; e.classList.toggle('active', p.face === active); e.hidden = false; seen.add(p.face);
  }
  for (const [f, e] of labelEls) if (!seen.has(f)) e.hidden = true;
}

// ---------- Hoạt ảnh ----------
let last = performance.now();
function loop(t) {
  const dt = Math.min(64, t - last); last = t;
  if (S.anim) {
    S.anim.t += dt * S.speed * S.anim.rate; const p = Math.min(1, S.anim.t / S.anim.dur), e = p * p * (3 - 2 * p);
    view.previewMove(S.anim.token, e);
    if (p >= 1) { const a = S.anim; S.anim = null; S.puzzle = S.puzzle.clone().move(a.token); redraw(a.nextArrow || null); a.done?.(); pump(); }
  } else pump();
  controls?.update(); if (mode === 'svg') view.updateForCamera(camera);
  renderer?.render(scene, camera); updateLabels();
  requestAnimationFrame(loop);
}
function animate(token, { done, rate = 1, nextArrow = null } = {}) { S.queue.push({ token, done, rate, nextArrow }); }
function pump() { if (S.anim || !S.queue.length) return; const q = S.queue.shift(); const n = Math.abs(parseMove(q.token).power); S.anim = { token: q.token, t: 0, dur: 420 + 160 * (n - 1), rate: q.rate, done: q.done, nextArrow: q.nextArrow }; if (view.arrow) { view.root.remove(view.arrow); view.arrow = null; } }
function stopAll() { S.queue = []; if (S.anim) { S.puzzle = S.puzzle.clone().move(S.anim.token); S.anim = null; } S.playing = false; }

// ---------- Cách cầm ----------
function setGrip(key, front = null, { camera: cam = true } = {}) {
  S.gripKey = key; const g = GRIPS[key]; S.front = front || g.F;
  S.map = key === 'G' ? frameMap('U', 'F', 'U', S.front) : frameMap('U', 'F', g.U, g.F);
  S.inv = Object.fromEntries(Object.entries(S.map).map(([a, b]) => [b, a]));
  $('gripName').textContent = `${g.name} · F là mặt ${COLOR_VI[S.map.F]}`; $('gripTop').style.background = COLORS[S.map.U].hex;
  if (cam) setGripCamera(); buildFaces();
}
const toWorld = (tok) => { const d = parseMove(tok); return S.map[d.face] + (Math.abs(d.power) > 1 ? Math.abs(d.power) : '') + (d.power < 0 ? "'" : ''); };
const toLocal = (tok) => { const d = parseMove(tok); return S.inv[d.face] + (Math.abs(d.power) > 1 ? Math.abs(d.power) : '') + (d.power < 0 ? "'" : ''); };

function toast(msg, kind = '') { const t = $('toast'); t.textContent = msg; t.className = 'toast show ' + kind; clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 2600); }

// ---------- Trình phát công thức ----------
function loadCase(caseId, { practice = false } = {}) {
  const c = caseData[caseId]; const step = STEPS.find((s) => s.cases.some((x) => x.id === caseId)); const def = step.cases.find((x) => x.id === caseId);
  stopAll(); clearInterval(S.practice?.tick); setGrip(step.grip);
  const tokens = [], groupOf = []; c.groups.forEach((g, gi) => { for (const t of tokenize(g.world)) { tokens.push(t); groupOf.push(gi); } });
  S.seq = { setup: c.setup, tokens, groupOf, groups: c.groups, index: 0, caseId, def, step };
  S.puzzle = new Megaminx().apply(c.setup); S.highlight = c.target.length ? c.target : upperIds(step.id); S.context = contextFor(step.id);
  S.activeCase = caseId;
  if (practice) startPractice(); else { S.mode = 'view'; S.practice = null; $('pad').hidden = true; $('player').hidden = false; }
  redraw(practice ? null : tokens[0]); renderPlayer();
  document.querySelectorAll('.case').forEach((x) => x.classList.toggle('active', x.dataset.id === caseId));
}
function upperIds(stepId) { if (['sao-xam', 'canh-xam', 'dat-goc', 'lat-goc'].includes(stepId)) return PIECES.filter((p) => p.faces.includes('U') && p.kind !== 'center').map((p) => p.id); return []; }
function seekTo(i) { const q = S.seq; stopAll(); q.index = Math.max(0, Math.min(q.tokens.length, i)); S.puzzle = new Megaminx().apply(q.setup).apply(q.tokens.slice(0, q.index)); redraw(q.tokens[q.index] || null); renderPlayer(); }
function stepFwd(after) { const q = S.seq; if (!q || q.index >= q.tokens.length) { S.playing = false; renderPlayer(); return; } const tok = q.tokens[q.index]; q.index++; renderPlayer(); animate(tok, { nextArrow: q.tokens[q.index] || null, done: () => { renderPlayer(); after?.(); } }); }
function stepBack() { const q = S.seq; if (!q || q.index <= 0) return; q.index--; renderPlayer(); animate(invertToken(q.tokens[q.index]), { nextArrow: q.tokens[q.index], done: renderPlayer }); }
function play() { const q = S.seq; if (!q) return; if (q.index >= q.tokens.length) seekTo(0); S.playing = true; renderPlayer(); const go = () => { if (!S.playing) return; if (S.seq.index >= S.seq.tokens.length) { S.playing = false; renderPlayer(); finishedCase(); return; } setTimeout(() => S.playing && stepFwd(go), 180 / S.speed); }; stepFwd(go); }
function finishedCase() { const def = S.seq?.def; if (def?.next) toast(def.next, 'ok'); else toast('Xong! Thử tự làm lại bằng nút “Tự làm”.', 'ok'); }
function describe(tok) {
  const d = parseMove(tok), f = S.inv[d.face], n = Math.abs(d.power);
  const dir = d.power > 0 ? 'theo chiều kim đồng hồ' : 'ngược chiều kim đồng hồ';
  return `Xoay mặt <b>${f}</b> (${FACE_VI[f]}, tâm ${COLOR_VI[d.face]}) <b>${n === 1 ? 'một nấc 72°' : 'hai nấc 144°'}</b> ${dir} khi nhìn thẳng vào mặt đó.`;
}
function renderPlayer() {
  const q = S.seq; if (!q) return;
  const cur = q.tokens[q.index];
  $('nowMove').textContent = cur ? toLocal(cur) : '✓';
  $('nowText').innerHTML = cur ? describe(cur) : `<b>Hoàn thành thế này.</b> ${q.def?.next || ''}`;
  const box = $('formula'); box.replaceChildren();
  let k = 0;
  q.groups.forEach((g, gi) => {
    const moves = el('div', { class: 'moves' });
    for (const t of tokenize(g.world)) { const i = k++; moves.append(el('button', { type: 'button', class: 'mv' + (i < q.index ? ' done' : '') + (i === q.index ? ' cur' : ''), onclick: () => seekTo(i), 'aria-label': `Nhảy tới nước ${i + 1}` }, toLocal(t))); }
    box.append(el('div', { class: 'fgroup' + (q.groupOf[q.index] === gi ? ' cur' : '') }, el('small', {}, g.label), moves));
  });
  $('pPlay').textContent = S.playing ? '⏸ Dừng' : q.index >= q.tokens.length ? '↺ Xem lại' : '▶ Xem xoay';
  $('pPrev').disabled = q.index === 0; $('pNext').disabled = q.index >= q.tokens.length;
}
$('pPlay').onclick = () => { if (S.playing) { S.playing = false; renderPlayer(); } else play(); };
$('pNext').onclick = () => { S.playing = false; if (!S.anim) stepFwd(); };
$('pPrev').onclick = () => { S.playing = false; if (!S.anim) stepBack(); };
$('pStart').onclick = () => seekTo(0);
$('pSpeed').onchange = (e) => { S.speed = Number(e.target.value); };

// ---------- Bàn phím xoay ----------
function buildFaces() {
  const box = $('faces'); box.replaceChildren();
  for (const lf of LOCAL_FACES) {
    const wf = S.map[lf];
    box.append(el('button', { type: 'button', style: `--c:${COLORS[wf].hex}`, title: `${lf}: mặt ${FACE_VI[lf]}, tâm ${COLOR_VI[wf]}`, onclick: () => userMove(lf) }, lf + (S.dirCcw ? "'" : ''), el('small', {}, COLOR_VI[wf])));
  }
}
function setDir(ccw) { S.dirCcw = ccw; $('dirCw').setAttribute('aria-pressed', String(!ccw)); $('dirCcw').setAttribute('aria-pressed', String(ccw)); buildFaces(); }
$('dirCw').onclick = () => setDir(false); $('dirCcw').onclick = () => setDir(true);
function userMove(lf) {
  if (S.queue.length > 1) return;
  const tok = S.map[lf] + (S.dirCcw ? "'" : '');
  if (S.mode === 'practice') return practiceMove(tok);
  S.history.push(tok); animate(tok, { rate: 1.4, done: refreshFree });
}
function padActions(list) { const box = $('padActions'); box.replaceChildren(...list.map(([label, fn, cls]) => el('button', { type: 'button', class: cls || '', onclick: fn }, label))); }

// ---------- Luyện tập (tự làm theo công thức) ----------
function startPractice() {
  const q = S.seq; S.mode = 'practice'; $('player').hidden = true; $('pad').hidden = false; setDir(false);
  S.practice = { expected: units(q.tokens), pos: 0, wrong: null, t0: null, errors: 0 };
  q.index = 0; S.puzzle = new Megaminx().apply(q.setup); redraw();
  padActions([['↶ Hoàn tác', practiceUndo], ['Gợi ý nước tiếp', () => { const e = S.practice.expected[S.practice.pos]; if (e) { toast('Nước tiếp: ' + toLocal(e)); view.setArrow(e); } }], ['Bắt đầu lại', () => loadCase(q.caseId, { practice: true })], ['Xem mẫu', () => loadCase(q.caseId)]]);
  renderPracticeBar();
}
function renderPracticeBar() {
  const p = S.practice, q = S.seq, bar = $('practiceBar'); bar.hidden = false;
  const alg = q.groups.map((g) => tokenize(g.world).map(toLocal).join(' ')).join('  ·  ');
  const sec = p.t0 ? ((performance.now() - p.t0) / 1000).toFixed(1) : '0.0';
  bar.innerHTML = `<b>Tự làm:</b> <span style="font-family:ui-monospace,monospace;font-weight:700">${alg}</span><span class="spacer"></span> Đã đúng <b>${p.pos}/${p.expected.length}</b> nấc · <span class="timer">${sec}s</span>`;
}
function practiceMove(tok) {
  const p = S.practice; if (p.wrong) { toast('Bấm “Hoàn tác” trước đã.', 'bad'); return; }
  if (!p.t0) { p.t0 = performance.now(); p.tick = setInterval(renderPracticeBar, 200); }
  const exp = p.expected[p.pos];
  if (tok === exp) {
    p.pos++; animate(tok, { rate: 1.5, done: () => { renderPracticeBar(); if (p.pos === p.expected.length) practiceDone(); } });
  } else { p.wrong = tok; p.errors++; animate(tok, { rate: 1.5 }); toast(`Chưa đúng: cần ${toLocal(exp)}. Bấm Hoàn tác.`, 'bad'); }
  renderPracticeBar();
}
function practiceUndo() { const p = S.practice; if (S.anim || S.queue.length) return; if (p.wrong) { animate(invertToken(p.wrong), { rate: 1.6 }); p.wrong = null; } else if (p.pos > 0) { p.pos--; animate(invertToken(p.expected[p.pos]), { rate: 1.6 }); } renderPracticeBar(); }
function practiceDone() {
  const p = S.practice; clearInterval(p.tick); const sec = ((performance.now() - p.t0) / 1000).toFixed(1);
  const id = S.seq.caseId; S.drillCount[id] = (S.drillCount[id] || 0) + 1; store.set('drills', S.drillCount);
  S.learned.add(S.seq.step.id); store.set('learned', [...S.learned]);
  toast(`Đúng hết! ${sec} giây${p.errors ? `, ${p.errors} lần bấm nhầm` : ''}. Lần luyện thứ ${S.drillCount[id]}.`, 'ok');
  renderPracticeBar(); if (S.tab === 'drill') renderDrill();
}

// ---------- Tự xoay ----------
const PROGRESS = [['star', 'Sao trắng'], ['firstLayer', 'Góc trắng'], ['lowerRing', 'Vành dưới'], ['triangles', 'Năm tam giác'], ['belowTop', 'Năm cặp dưới xám'], ['topEdgesOriented', 'Sao xám'], ['topEdgesSolved', 'Cạnh xám đúng chỗ'], ['topCornersPlaced', 'Góc xám đúng chỗ'], ['solved', 'Hoàn thành']];
function enterFree() {
  stopAll(); S.mode = 'free'; S.seq = null; S.highlight = []; S.activeCase = null; $('player').hidden = true; $('pad').hidden = false; $('practiceBar').hidden = true;
  padActions([['↶ Hoàn tác', () => { if (S.anim || S.queue.length || !S.history.length) return; animate(invertToken(S.history.pop()), { rate: 1.6, done: refreshFree }); }], ['Xáo trộn', scramble, 'primary'], ['Về khối đã giải', () => { stopAll(); S.puzzle = new Megaminx(); S.history = []; redraw(); refreshFree(); }]]);
  redraw(); refreshFree();
}
function scramble() {
  stopAll(); const faces = FACE_ORDER; let prev = null; const toks = [];
  for (let i = 0; i < 70; i++) { let f; do f = faces[Math.floor(Math.random() * faces.length)]; while (f === prev); prev = f; toks.push(f + ['', '2', "2'", "'"][Math.floor(Math.random() * 4)]); }
  S.puzzle = new Megaminx().apply(toks); S.history = []; redraw(); refreshFree(); toast('Đã xáo trộn. Bắt đầu từ ngôi sao trắng!');
}
function refreshFree() {
  if (S.mode !== 'free' || S.tab !== 'free') return;
  const m = S.puzzle.metrics(); const list = $('progressList'); if (!list) return;
  let firstNot = PROGRESS.findIndex(([k]) => !m[k]);
  list.replaceChildren(...PROGRESS.map(([k, label], i) => el('li', { class: (m[k] ? 'ok' : '') + (i === firstNot ? ' now' : '') }, `${i + 1}. ${label}`)));
  $('hintBox').innerHTML = hintFor(S.puzzle, firstNot);
}

// Gợi ý cho tầng cuối: tính từ trạng thái thật của khối.
const CSLOT = { F: 'U-F-R', R: 'U-R-BR', BR: 'U-BR-BL', BL: 'U-BL-L', L: 'U-F-L' };
function edgeAt(m, f) { return PIECES.find((q) => q.kind === 'edge' && m.piece(q.id).place === 'U-' + f); }
const eoPat = (m) => RING.map((f) => m.piece(edgeAt(m, f).id).stickers.find((s) => s.color === 'U').face === 'U');
const epPat = (m) => RING.map((f) => m.piece(edgeAt(m, f).id).stickers.find((s) => s.color !== 'U').color === f);
const cpPerm = (m) => RING.map((f) => { const p = PIECES.find((q) => q.kind === 'corner' && m.piece(q.id).place === CSLOT[f]); return RING.find((g) => CSLOT[g] === p.home); });
const rotate = (arr, k) => arr.map((_, j) => arr[(j + k) % 5]);
const UPOW = ['', 'U', 'U2', "U2'", "U'"]; // xoay U k nấc thuận: nội dung dịch đi
function hintFor(m, stage) {
  if (stage < 0) return '<b>Khối đã được giải!</b> Bấm “Xáo trộn” để luyện tiếp.';
  const step = STEPS[stage]; const go = `<button type="button" class="pill" onclick="window.__goStep(${stage})">Xem bài: ${step.title}</button>`;
  if (stage < 5) return `Em đang ở <b>${step.title}</b>. ${step.idea}<div class="row" style="margin-top:8px">${go}</div>`;
  if (S.gripKey !== 'G') return `Đổi sang cách cầm <b>Xám trên</b> để làm các bước mặt xám. <div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__grip('G')">Cầm xám trên</button></div>`;
  const tryU = (fn, want) => { for (let k = 0; k < 5; k++) { const t = m.clone(); if (k) t.apply(UPOW[k]); const p = fn(t); if (want(p, t)) return { k, p }; } return null; };
  const rel = (p) => rotate(p, RING.indexOf(S.front));
  if (stage === 5) {
    const targets = [['Chấm', (p) => p.filter(Boolean).length === 1 && p[3]], ['Chữ L', (p) => !p[0] && !p[1] && p[2] && p[3] && p[4]], ['Đường', (p) => !p[0] && p[1] && !p[2] && p[3] && p[4]]];
    for (const [name, want] of targets) { const r = tryU((t) => rel(eoPat(t)), want); if (r) return `Thế <b>${name}</b>. ${r.k ? `Xoay <b>${toLocal(UPOW[r.k])}</b> trước, rồi` : 'Giữ nguyên và'} làm <b>F R U R' U' F'</b>.<div class="row" style="margin-top:8px">${go}</div>`; }
    return `Thử xoay cả khối để mặt khác ở trước (nút bên dưới), rồi nhận dạng lại.<div class="row" style="margin-top:8px">${frontButtons()}</div>`;
  }
  if (stage === 6) {
    let best = { c: -1 }; for (let k = 0; k < 5; k++) { const t = m.clone(); if (k) t.apply(UPOW[k]); const p = epPat(t); const c = p.filter(Boolean).length; if (c > best.c) best = { c, k, p }; }
    if (best.k) return `Xoay <b>${toLocal(UPOW[best.k])}</b> để có ${best.c} cạnh khớp tâm, rồi nhận dạng lại.`;
    let name, want;
    const adjPair = best.p.some((x, i) => x && best.p[(i + 1) % 5]);
    if (best.c === 2 && adjPair) { name = 'Hai cạnh khớp liền nhau'; want = (r) => r[1] && r[2]; }
    else if (best.c === 2) { name = 'Hai cạnh khớp cách nhau'; want = (r) => r[0] && r[2]; }
    else { name = 'Một cạnh khớp'; want = (r) => r[1]; }
    const X = RING.find((x) => want(rotate(best.p, RING.indexOf(x)))) || S.front;
    return `Thế <b>${name}</b>. ${X === S.front ? 'Giữ nguyên cách cầm' : `Xoay cả khối để mặt <b>${COLOR_VI[X]}</b> ở trước`}, rồi làm <b>R U R' U R U2' R'</b> và xoay U cho khớp lại. ${X === S.front ? '' : `<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__front('${X}')">Xoay khối giúp em</button></div>`}`;
  }
  if (stage === 7) {
    const X = cpBestFront(cpPerm(m));
    return `${X === S.front ? 'Giữ nguyên cách cầm' : `Xoay cả khối để mặt <b>${COLOR_VI[X]}</b> ở trước`}, rồi làm <b>L' U2 R U2' L U2 R' U2'</b>. Không xoay U ở bước này. ${X === S.front ? '' : `<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__front('${X}')">Xoay khối giúp em</button></div>`}`;
  }
  if (stage === 8) {
    const fr = PIECES.find((q) => q.kind === 'corner' && m.piece(q.id).place === CSLOT[S.front]); const g = m.piece(fr.id).stickers.find((s) => s.color === 'U').face;
    if (g === 'U') { const anyBad = RING.some((f) => { const c = PIECES.find((q) => q.kind === 'corner' && m.piece(q.id).place === CSLOT[f]); return m.piece(c.id).stickers.find((s) => s.color === 'U').face !== 'U'; }); return anyBad ? 'Góc trước-phải đã ngửa. <b>Chỉ xoay U</b> để đưa góc chưa ngửa tiếp theo tới trước-phải.' : 'Mọi góc đã ngửa. Xoay <b>U</b> cho các mặt khớp là xong!'; }
    return `Góc trước-phải có ô xám nhìn ${S.inv[g] === 'R' ? 'sang phải: làm <b>2 nhịp</b>' : 'ra trước: làm <b>4 nhịp</b>'} R' DR' R DR. Phần dưới sẽ rối tạm, đừng lo.`;
  }
  return go;
}
function frontButtons() { return RING.map((x) => `<button type="button" class="pill" onclick="window.__front('${x}')">${COLOR_VI[x]} ở trước</button>`).join(''); }
// BFS trên 60 hoán vị chẵn của 5 góc (thuật toán đặt góc giữ khe F,R; đổi vòng BR←BL, BL←L, L←BR).
const CP_SRC = [0, 1, 3, 4, 2];
const applyCP = (p, k) => { const q = p.slice(); for (let j = 0; j < 5; j++) q[(j + k) % 5] = p[(CP_SRC[j] + k) % 5]; return q; };
let CPDIST = null;
function cpDist() {
  if (CPDIST) return CPDIST; const key = (p) => p.join(''); const id = [0, 1, 2, 3, 4]; CPDIST = new Map([[key(id), 0]]); const all = []; const perm = (a, l) => { if (l === 5) { all.push(a.slice()); return; } for (let i = l; i < 5; i++) { [a[l], a[i]] = [a[i], a[l]]; perm(a, l + 1); [a[l], a[i]] = [a[i], a[l]]; } }; perm(id.slice(), 0);
  let changed = true; while (changed) { changed = false; for (const p of all) { const kp = key(p); if (CPDIST.has(kp)) continue; let best = Infinity; for (let k = 0; k < 5; k++) { const d = CPDIST.get(key(applyCP(p, k))); if (d !== undefined) best = Math.min(best, d + 1); } if (best < Infinity) { CPDIST.set(kp, best); changed = true; } } }
  return CPDIST;
}
function cpBestFront(p) { const D = cpDist(); const idx = p.map((f) => RING.indexOf(f)); let best = { d: Infinity, k: 0 }; for (let k = 0; k < 5; k++) { const d = D.get(applyCP(idx, k).join('')); if (d < best.d) best = { d, k }; } return RING[best.k]; }
window.__goStep = (i) => { S.stepIndex = i; switchTab('learn'); };
window.__grip = (k) => { setGrip(k); refreshFree(); };
window.__front = (x) => { setGrip('G', x); refreshFree(); toast(`Mặt ${COLOR_VI[x]} đã ở trước.`); };

// ---------- Các phần học ----------
const panel = $('panel');
function switchTab(tab) {
  S.tab = tab; document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  panel.setAttribute('aria-labelledby', 'tab-' + tab);
  if (tab === 'intro') renderIntro(); if (tab === 'learn') renderLearn(); if (tab === 'free') renderFree(); if (tab === 'drill') renderDrill();
  panel.scrollTop = 0;
}
document.querySelectorAll('.tabs button').forEach((b) => (b.onclick = () => switchTab(b.dataset.tab)));

function demo(tokens, highlight = []) { stopAll(); S.mode = 'view'; S.highlight = highlight; S.seq = null; $('player').hidden = true; $('pad').hidden = true; S.puzzle = new Megaminx(); redraw(); tokens.forEach((t, i) => animate(t, { rate: 0.8, nextArrow: null })); }

function renderIntro() {
  setGrip('G'); stopAll(); S.mode = 'view'; S.seq = null; S.highlight = []; S.puzzle = new Megaminx(); $('player').hidden = true; $('pad').hidden = true; redraw();
  const pairs = [['D', 'U'], ['DB', 'F'], ['DBL', 'R'], ['DL', 'BR'], ['DR', 'BL'], ['DBR', 'L']];
  const sw = pairs.map(([a, b]) => el('div', { class: 'swatch' }, el('i', { style: `background:${COLORS[a].hex}` }), el('i', { style: `background:${COLORS[b].hex}` }), el('div', {}, `${COLOR_VI[a]} – ${COLOR_VI[b]}`)));
  const notes = [['R', 'Thuận 1 nấc'], ["R'", 'Ngược 1 nấc'], ['R2', 'Thuận 2 nấc'], ["R2'", 'Ngược 2 nấc']].map(([t, s]) => el('button', { type: 'button', onclick: () => demo([toWorld(t)]) }, el('b', {}, t), el('small', {}, s)));
  const faceBtns = ['U', 'F', 'R', 'L', 'BR', 'BL', 'DR', 'DL', 'D'].map((f) => el('button', { type: 'button', class: 'pill', onclick: () => { S.highlight = PIECES.filter((p) => p.faces.includes(S.map[f])).map((p) => p.id); redraw(); toast(`${f}: mặt ${FACE_VI[f]} (tâm ${COLOR_VI[S.map[f]]})`); } }, f));
  const road = STEPS.map((s, i) => el('button', { type: 'button', onclick: () => { S.stepIndex = i; switchTab('learn'); } }, el('b', {}, String(i + 1)), el('span', {}, s.short, el('small', {}, s.layerOf3x3))));
  panel.replaceChildren(
    el('h2', {}, 'Làm quen với Megaminx'),
    el('p', {}, 'Megaminx là "3×3 có 12 mặt". Mỗi mặt ngũ giác có 1 tâm, 5 cạnh và 5 góc. Tâm không bao giờ đổi chỗ, nên màu của tâm cho biết màu của cả mặt.'),
    el('div', { class: 'box idea' }, el('b', {}, 'Cấu tạo'), '12 tâm (1 màu) · 30 cạnh (2 màu) · 20 góc (3 màu). Mỗi nấc xoay là 72° (một phần năm vòng), không phải 90° như 3×3.'),
    el('h3', {}, 'Màu như khối GAN của thầy: 6 cặp đối diện'),
    el('div', { class: 'swatches' }, sw),
    el('p', {}, 'Quanh mặt trắng theo chiều kim đồng hồ: đỏ → xanh lá → tím → vàng → xanh dương. Năm màu này tươi; năm màu quanh mặt xám thì nhạt hơn (cam, xanh non, hồng, kem, xanh nhạt).'),
    el('h3', {}, 'Ký hiệu: thử bấm để xem'),
    el('div', { class: 'notation' }, notes),
    el('p', {}, 'Chiều kim đồng hồ luôn tính khi nhìn thẳng vào mặt đó. R2\' là hai nấc ngược chiều, khác với R2.'),
    el('h3', {}, 'Tên các mặt khi cầm (xám trên)'),
    el('p', {}, 'Bấm tên để làm nổi mặt đó trên mô hình. Trên mô hình luôn có nhãn tên mặt theo cách em đang cầm.'),
    el('div', { class: 'row' }, faceBtns),
    el('h3', {}, 'Lộ trình 9 bước'),
    el('p', {}, 'Mỗi bước giống một phần của cách giải 3×3 từng tầng mà em đã quen.'),
    el('div', { class: 'roadmap' }, road),
    el('div', { class: 'box check' }, el('b', {}, 'Cách học trên trang'), 'Ở mỗi bước: đọc ý chính → bấm “Xem” để thấy khối xoay từng nước → bấm “Tự làm” để chính em bấm từng nước, trang sẽ kiểm đúng sai → sang phần Tự xoay để giải cả khối, có gợi ý.'),
  );
}

function renderLearn() {
  const step = STEPS[S.stepIndex]; store.set('step', S.stepIndex);
  const stepper = el('div', { class: 'stepper', role: 'list' }, STEPS.map((s, i) => el('button', { type: 'button', role: 'listitem', class: S.learned.has(s.id) ? 'learned' : '', 'aria-current': i === S.stepIndex ? 'step' : false, onclick: () => { S.stepIndex = i; renderLearn(); } }, el('b', {}, String(i + 1)), s.short)));
  const g = GRIPS[step.grip];
  const cases = step.cases.map((c) => {
    const d = caseData[c.id]; const algTxt = c.groups.map(([l, a]) => a).join('  ');
    return el('article', { class: 'case' + (S.activeCase === c.id ? ' active' : ''), 'data-id': c.id },
      el('div', { class: 'case-head' }, el('h4', {}, c.name), el('span', { class: 'tag alt' }, c.tag)),
      el('p', {}, c.recog),
      el('code', { class: 'alg' }, algTxt, ' ', el('span', {}, `(${d.moves} nước)`)),
      el('div', { class: 'case-actions' },
        el('button', { type: 'button', class: 'primary', onclick: () => { loadCase(c.id); scrollToViewer(); } }, '▶ Xem'),
        el('button', { type: 'button', onclick: () => { loadCase(c.id, { practice: true }); scrollToViewer(); } }, '✋ Tự làm'),
        S.drillCount[c.id] ? el('span', { class: 'tag' }, `Đã luyện ${S.drillCount[c.id]} lần`) : null));
  });
  panel.replaceChildren(
    stepper,
    el('p', { class: 'eyebrow' }, step.layerOf3x3),
    el('h2', {}, step.title),
    el('div', { class: 'box idea' }, el('b', {}, 'Ý chính'), step.idea),
    el('div', { class: 'grip-row' }, el('span', {}, '✋ Cách cầm: ', el('b', {}, g.name), '. ', g.text), el('button', { type: 'button', class: 'pill', onclick: () => { setGrip(step.grip); toast('Đã xoay mô hình về cách cầm này'); } }, 'Xem cách cầm')),
    el('h3', {}, 'Làm thế nào'), el('ol', {}, step.how.map((h) => el('li', {}, h))),
    el('h3', {}, `Các thế cần nhận dạng (${step.cases.length})`),
    el('div', { class: 'cases' }, cases),
    el('div', { class: 'box check' }, el('b', {}, 'Tự kiểm khi xong bước'), step.check),
    el('div', { class: 'box warn' }, el('b', {}, 'Lỗi hay gặp'), el('ul', {}, step.mistakes.map((m) => el('li', {}, m)))),
    el('div', { class: 'step-nav' },
      el('button', { type: 'button', disabled: S.stepIndex === 0, onclick: () => { S.stepIndex--; renderLearn(); } }, '← Bước trước'),
      el('button', { type: 'button', onclick: () => { S.learned.add(step.id); store.set('learned', [...S.learned]); if (S.stepIndex < STEPS.length - 1) { S.stepIndex++; renderLearn(); } else switchTab('free'); } , class: 'primary' }, S.stepIndex < STEPS.length - 1 ? 'Đã hiểu, bước tiếp →' : 'Đã hiểu, sang Tự xoay →')),
  );
  if (!S.activeCase || !step.cases.some((c) => c.id === S.activeCase)) loadCase(step.cases[0].id);
}
function scrollToViewer() { if (window.innerWidth <= 980) $('viewerCard').scrollIntoView({ behavior: 'smooth', block: 'start' }); }

function renderFree() {
  setGrip(S.gripKey === 'W' ? 'W' : 'G', S.gripKey === 'G' ? S.front : null);
  const input = el('input', { type: 'text', class: 'alg-input', placeholder: "Ví dụ: R U R' U'", 'aria-label': 'Nhập công thức theo tên mặt khi cầm' });
  const run = () => { try { const toks = tokenize(input.value).map(toWorld); S.history.push(...toks); toks.forEach((t) => animate(t, { done: refreshFree })); } catch (e) { toast('Công thức chưa hợp lệ: ' + e.message, 'bad'); } };
  panel.replaceChildren(
    el('h2', {}, 'Tự xoay và giải cả khối'),
    el('p', {}, 'Kéo trên mô hình để nhìn quanh. Bấm các nút tên mặt bên dưới mô hình để xoay. Trang tự kiểm em đang ở bước nào và gợi ý.'),
    el('div', { class: 'grip-row' }, el('span', {}, 'Cách cầm:'), el('button', { type: 'button', class: 'pill', onclick: () => { setGrip('G'); refreshFree(); } }, 'Xám trên'), el('button', { type: 'button', class: 'pill', onclick: () => { setGrip('W'); refreshFree(); } }, 'Trắng trên'), el('span', {}, 'Mặt trước:'), ...RING.map((x) => el('button', { type: 'button', class: 'pill', onclick: () => { setGrip('G', x); refreshFree(); } }, COLOR_VI[x]))),
    el('h3', {}, 'Tiến độ'), el('ul', { class: 'progress-list', id: 'progressList' }),
    el('h3', {}, 'Gợi ý'), el('div', { class: 'hint-box', id: 'hintBox' }),
    el('h3', {}, 'Chạy một công thức'), el('div', { class: 'row' }, input, el('button', { type: 'button', class: 'primary', onclick: run }, 'Chạy')),
    el('p', { class: 'lead' }, 'Tên mặt theo cách cầm hiện tại: U, F, R, L, BR, BL, DR, DL, DBR, DBL, DB, D. Ví dụ R2\' là hai nấc ngược.'),
  );
  enterFree();
}

const DRILLS = [
  ['Nhịp góc', "R' DR' R DR", 'Góc trắng (bước 2) và lật góc cuối (bước 9)', 'g1'],
  ['Nhịp quen tay', "R U R' U'", 'Góc tam giác (bước 4) và góc dưới xám (bước 5)', 'c1'],
  ['Chèn phải', "U R U' R' U' F' U F", 'Cạnh phải (bước 4, 5); bước 3 dùng phiên bản F–DR–DL', 'c4'],
  ['Chèn trái', "U' L' U L U F U' F'", 'Cạnh trái (bước 4, 5)', 'c5'],
  ['Vành dưới', "F DR F' DR' F' DL' F DL", 'Bước 3: chèn phải với F đóng vai U', 'v1'],
  ['Sao xám', "F R U R' U' F'", 'Bước 6', 'x3'],
  ['Đổi cạnh', "R U R' U R U2' R'", 'Bước 7', 'e1'],
  ['Đặt góc', "L' U2 R U2' L U2 R' U2'", 'Bước 8', 'p1'],
];
function renderDrill() {
  panel.replaceChildren(
    el('h2', {}, 'Luyện công thức cho quen tay'),
    el('p', {}, 'Cả trang chỉ dùng 8 công thức. Mỗi lần luyện, em tự bấm từng nước trên bàn phím xoay; trang kiểm đúng sai và bấm giờ. Mục tiêu: làm đúng 5 lần liền, rồi làm nhanh dần trên khối thật.'),
    el('div', { class: 'drills' }, DRILLS.map(([name, alg, use, caseId]) => el('div', { class: 'drill' },
      el('div', {}, el('h4', {}, name), el('p', {}, use), S.drillCount[caseId] ? el('span', { class: 'count' }, `Đã luyện ${S.drillCount[caseId]} lần`) : null),
      el('div', { class: 'row' }, el('button', { type: 'button', onclick: () => { loadCase(caseId); scrollToViewer(); } }, 'Xem'), el('button', { type: 'button', class: 'primary', onclick: () => { loadCase(caseId, { practice: true }); scrollToViewer(); } }, 'Luyện')),
      el('div', { class: 'alg' }, alg)))),
    el('div', { class: 'box idea' }, el('b', {}, 'Mẹo nâng tốc'), 'Đọc công thức thành nhịp: "R U R\' U\'" là lên – qua – xuống – trả. Nói nhịp thành tiếng khi xoay chậm; chỉ tăng tốc khi đã làm đúng mà không cần nhìn chữ.'),
  );
  if (!S.seq) loadCase('c1');
}

// ---------- Nút chung ----------
$('camGrip').onclick = () => setGripCamera(false);
$('camFlip').onclick = () => setGripCamera(true);
$('labelsBtn').onclick = (e) => { S.labels = !S.labels; e.currentTarget.setAttribute('aria-pressed', String(S.labels)); };
$('dimBtn').onclick = (e) => { S.dim = !S.dim; e.currentTarget.setAttribute('aria-pressed', String(S.dim)); redraw(S.seq && S.mode === 'view' ? S.seq.tokens[S.seq.index] : null); };
$('collapseBtn').onclick = (e) => { const c = $('viewerCard').classList.toggle('collapsed'); e.currentTarget.setAttribute('aria-expanded', String(!c)); e.currentTarget.textContent = c ? 'Mở rộng' : 'Thu gọn'; };
$('presentBtn').onclick = (e) => { const on = document.body.classList.toggle('present'); e.currentTarget.setAttribute('aria-pressed', String(on)); setTimeout(() => { resize(); setGripCamera(); }, 60); };
$('fullBtn').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); };
document.addEventListener('keydown', (e) => { if (e.target.closest('input,select,textarea')) return; if (e.key === ' ' && S.seq && S.mode === 'view') { e.preventDefault(); $('pPlay').click(); } if (e.key === 'ArrowRight' && S.mode === 'view') $('pNext').click(); if (e.key === 'ArrowLeft' && S.mode === 'view') $('pPrev').click(); });

// ---------- Khởi động ----------
setGrip('G', null, { camera: false }); makeRenderer(false); setGripCamera(); redraw();
const startTab = new URLSearchParams(location.search).get('tab') || (location.hash.slice(1) || 'intro');
switchTab(['intro', 'learn', 'free', 'drill'].includes(startTab) ? startTab : 'intro');
requestAnimationFrame(loop);
window.__mmx = { S, loadCase, seekTo };
