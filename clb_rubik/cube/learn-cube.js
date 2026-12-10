import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { SVGRenderer } from 'three/addons/renderers/SVGRenderer.js';
import { Cube, NORMALS, tokenize, inverse, parseMove } from '../cube-engine.js';
import { CubeView, CUBE_COLORS, CUBE_COLOR_VI, cubeFrame, mapCubeToken, invertMap } from './cube-view.js';
import { topEdge, topCorner, CORNER_SLOTS, RING4 } from './cube-metrics.js';

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? '' : v); } for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.append(k.nodeType ? k : document.createTextNode(k)); return e; };
const FACE_VI = { U: 'trên', D: 'dưới', F: 'trước', B: 'sau', R: 'phải', L: 'trái' };
const FACES = ['U', 'D', 'F', 'B', 'R', 'L'];

export function start(cfg) {
  const { n, STEPS, GRIPS, DATA, metrics, PROGRESS, DRILLS, hint, storeKey, intro } = cfg;
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(storeKey + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(storeKey + k, JSON.stringify(v)); } catch { /* */ } } };
  const caseData = Object.fromEntries(DATA.steps.flatMap((s) => s.cases.map((c) => [c.id, c])));
  const S = { tab: 'intro', stepIndex: store.get('step', 0), learned: new Set(store.get('learned', [])), drillCount: store.get('drills', {}), gripKey: 'G', front: 'F', map: null, inv: null, puzzle: new Cube(n), highlight: null, context: null, dim: true, labels: true, seq: null, anim: null, queue: [], playing: false, speed: 1, mode: 'view', dirCcw: false, history: [], practice: null, activeCase: null };

  // ---------- 3D ----------
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#eef1eb');
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const view = new CubeView(n); scene.add(view.root);
  const HALF = 1.35; const host = $('view'); let renderer, mode, controls;
  function makeRenderer(forceSVG = false) {
    renderer?.domElement?.remove(); controls?.dispose();
    if (!forceSVG) { try { renderer = new THREE.WebGLRenderer({ antialias: true }); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace; mode = 'webgl'; } catch { forceSVG = true; } }
    if (forceSVG) { renderer = new SVGRenderer(); mode = 'svg'; }
    renderer.domElement.classList.add('puzzle-renderer'); host.prepend(renderer.domElement);
    renderer.domElement.addEventListener?.('webglcontextlost', (e) => { e.preventDefault(); makeRenderer(true); redraw(); }, { once: true });
    makeControls(); resize();
  }
  function makeControls() { controls?.dispose(); controls = new OrbitControls(camera, renderer.domElement); controls.enablePan = false; controls.enableDamping = true; controls.minDistance = 4; controls.maxDistance = 16; }
  const dist = () => Math.max(8.8, 8.8 / Math.min(1, camera.aspect * 0.95));
  function setGripCamera(flip = false) {
    const m = S.map, u = new THREE.Vector3(...NORMALS[m.U]), f = new THREE.Vector3(...NORMALS[m.F]), r = new THREE.Vector3(...NORMALS[m.R]);
    const dir = flip ? f.clone().sub(u.clone().multiplyScalar(0.9)).add(r.clone().multiplyScalar(0.6)) : f.clone().add(u.clone().multiplyScalar(0.75)).add(r.clone().multiplyScalar(0.62));
    camera.up.copy(u); camera.position.copy(dir.normalize().multiplyScalar(dist())); camera.lookAt(0, 0, 0); makeControls(); controls.update();
  }
  function resize() { const r = host.getBoundingClientRect(); renderer.setSize(Math.max(1, r.width), Math.max(1, r.height)); camera.aspect = Math.max(1, r.width) / Math.max(1, r.height); camera.updateProjectionMatrix(); }
  new ResizeObserver(() => renderer && resize()).observe(host);
  function redraw() { view.setState(S.puzzle, { highlight: S.highlight, context: S.context, dim: S.dim }); }

  // Nhãn tên mặt theo cách cầm
  const labelEls = new Map();
  function updateLabels() {
    const box = $('faceLabels'); box.hidden = !S.labels; if (!S.labels) return;
    const r = host.getBoundingClientRect(), eye = camera.position.clone();
    const active = S.anim ? activeFace(S.anim.token) : null;
    for (const f of FACES) {
      let e = labelEls.get(f); if (!e) { e = el('span', { class: 'face-label' }); labelEls.set(f, e); box.append(e); }
      const nrm = new THREE.Vector3(...NORMALS[f]), c = nrm.clone().multiplyScalar(HALF * 1.08);
      const facing = nrm.dot(eye.clone().sub(c).normalize());
      if (facing < 0.12) { e.hidden = true; continue; }
      const p = c.clone().project(camera); e.hidden = false;
      e.innerHTML = `<i style="background:${CUBE_COLORS[f]}"></i>${S.inv[f]}`;
      e.style.left = ((p.x + 1) / 2 * r.width) + 'px'; e.style.top = ((1 - p.y) / 2 * r.height) + 'px'; e.classList.toggle('active', f === active);
    }
  }
  const activeFace = (tok) => { const m = /^\d*([URFDLBurfdlb])/.exec(tok); return m ? m[1].toUpperCase() : null; };

  // Hoạt ảnh
  let last = performance.now();
  function loop(t) {
    const dt = Math.min(64, t - last); last = t;
    if (S.anim) { S.anim.t += dt * S.speed * S.anim.rate; const p = Math.min(1, S.anim.t / S.anim.dur), e = p * p * (3 - 2 * p); view.previewMove(S.anim.token, e); if (p >= 1) { const a = S.anim; S.anim = null; S.puzzle = S.puzzle.clone().move(a.token); redraw(); a.done?.(); pump(); } } else pump();
    controls?.update(); renderer?.render(scene, camera); updateLabels(); requestAnimationFrame(loop);
  }
  const animate = (token, { done, rate = 1 } = {}) => S.queue.push({ token, done, rate });
  function pump() { if (S.anim || !S.queue.length) return; const q = S.queue.shift(); const k = Math.abs(parseMove(q.token, n).q); S.anim = { token: q.token, t: 0, dur: 330 + 150 * (k - 1), rate: q.rate, done: q.done }; }
  function stopAll() { S.queue = []; if (S.anim) { S.puzzle = S.puzzle.clone().move(S.anim.token); S.anim = null; } S.playing = false; }

  // Cách cầm
  function setGrip(key, front = null, { camera: cam = true } = {}) {
    S.gripKey = key; const g = GRIPS[key]; S.front = front || g.F;
    S.map = cubeFrame(g.U, S.front); S.inv = invertMap(S.map);
    $('gripName').textContent = `${g.name} · trước là ${CUBE_COLOR_VI[S.map.F]}`; $('gripTop').style.background = CUBE_COLORS[S.map.U];
    if (cam) setGripCamera(); buildFaces();
  }
  const toWorld = (t) => mapCubeToken(t, S.map), toLocal = (t) => mapCubeToken(t, S.inv);
  function toast(msg, kind = '') { const t = $('toast'); t.textContent = msg; t.className = 'toast show ' + kind; clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 2800); }

  // Trình phát
  const topIds = () => new Set(S.puzzle.stickers.filter((s) => s.pos[1] === n - 1).map((s) => s.id));
  function loadCase(caseId, { practice = false } = {}) {
    const c = caseData[caseId], step = STEPS.find((s) => s.cases.some((x) => x.id === caseId)), def = step.cases.find((x) => x.id === caseId);
    stopAll(); clearInterval(S.practice?.tick); setGrip(def.grip || step.grip);
    const tokens = [], groupOf = []; c.groups.forEach((g, gi) => { for (const t of tokenize(g.world)) { tokens.push(t); groupOf.push(gi); } });
    S.seq = { setup: c.setup, tokens, groupOf, groups: c.groups, index: 0, caseId, def, step };
    S.puzzle = new Cube(n).apply(c.setup);
    if (c.moved === 'top') { S.highlight = topIds(); S.context = new Set(S.puzzle.stickers.map((s) => s.id)); }
    else { S.highlight = new Set(c.moved); S.context = contextFor(step); }
    S.activeCase = caseId;
    if (practice) startPractice(); else { S.mode = 'view'; S.practice = null; $('pad').hidden = true; $('player').hidden = false; }
    redraw(); renderPlayer();
    document.querySelectorAll('.case').forEach((x) => x.classList.toggle('active', x.dataset.id === caseId));
  }
  function contextFor(step) { // phần đã xong trước bước này: tầng dưới (y âm), tâm
    const set = new Set(); const goalIdx = STEPS.indexOf(step);
    for (const s of S.puzzle.stickers) { const isCenter = s.pos.filter((v) => Math.abs(v) === n - 1).length === 1; const low = s.pos[1] === -(n - 1); if (isCenter || (goalIdx > 0 && low)) set.add(s.id); }
    return set;
  }
  function seekTo(i) { const q = S.seq; stopAll(); q.index = Math.max(0, Math.min(q.tokens.length, i)); S.puzzle = new Cube(n).apply(q.setup); if (q.index) S.puzzle.apply(q.tokens.slice(0, q.index).join(' ')); redraw(); renderPlayer(); }
  function stepFwd(after) { const q = S.seq; if (!q || q.index >= q.tokens.length) { S.playing = false; renderPlayer(); return; } const tok = q.tokens[q.index]; q.index++; renderPlayer(); animate(tok, { done: () => { renderPlayer(); after?.(); } }); }
  function stepBack() { const q = S.seq; if (!q || q.index <= 0) return; q.index--; renderPlayer(); animate(inverse(q.tokens[q.index]), { done: renderPlayer }); }
  function play() { const q = S.seq; if (!q) return; if (q.index >= q.tokens.length) seekTo(0); S.playing = true; renderPlayer(); const go = () => { if (!S.playing) return; if (S.seq.index >= S.seq.tokens.length) { S.playing = false; renderPlayer(); toast(S.seq.def?.next || 'Xong! Bấm “Tự làm” để tự bấm lại.', 'ok'); return; } setTimeout(() => S.playing && stepFwd(go), 160 / S.speed); }; stepFwd(go); }
  function describe(tok) {
    const local = toLocal(tok), m = /^(\d*)([URFDLBurfdlbxyz])(w?)(2'?|'?)$/.exec(local); if (!m) return '';
    const [, pre, f, w, end] = m, F = f.toUpperCase(), amount = end.startsWith('2') ? 'nửa vòng (180°)' : 'một phần tư vòng (90°)', dir = end.endsWith("'") ? 'ngược chiều kim đồng hồ' : 'theo chiều kim đồng hồ';
    if ('xyz'.includes(f)) return `Xoay <b>cả khối</b> ${amount}, ${dir} khi nhìn từ mặt ${f === 'x' ? 'R' : f === 'y' ? 'U' : 'F'}.`;
    const what = pre ? `<b>lát thứ ${pre}</b> tính từ mặt ${F}` : w ? `<b>hai lát ngoài</b> phía mặt ${F}` : `mặt <b>${F}</b> (${FACE_VI[F]}, tâm ${CUBE_COLOR_VI[S.map[F]]})`;
    return `Xoay ${what} ${amount}, ${dir} khi nhìn thẳng vào mặt ${F}.`;
  }
  function renderPlayer() {
    const q = S.seq; if (!q) return; const cur = q.tokens[q.index];
    $('nowMove').textContent = cur ? toLocal(cur) : '✓';
    $('nowText').innerHTML = cur ? describe(cur) : `<b>Hoàn thành thế này.</b> ${q.def?.next || ''}`;
    const box = $('formula'); box.replaceChildren(); let k = 0;
    q.groups.forEach((g, gi) => { const moves = el('div', { class: 'moves' }); for (const t of tokenize(g.world)) { const i = k++; moves.append(el('button', { type: 'button', class: 'mv' + (i < q.index ? ' done' : '') + (i === q.index ? ' cur' : ''), onclick: () => seekTo(i) }, toLocal(t))); } box.append(el('div', { class: 'fgroup' + (q.groupOf[q.index] === gi ? ' cur' : '') }, el('small', {}, g.label), moves)); });
    $('pPlay').textContent = S.playing ? '⏸ Dừng' : q.index >= q.tokens.length ? '↺ Xem lại' : '▶ Xem xoay';
    $('pPrev').disabled = q.index === 0; $('pNext').disabled = q.index >= q.tokens.length;
  }
  $('pPlay').onclick = () => { if (S.playing) { S.playing = false; renderPlayer(); } else play(); };
  $('pNext').onclick = () => { S.playing = false; if (!S.anim) stepFwd(); };
  $('pPrev').onclick = () => { S.playing = false; if (!S.anim) stepBack(); };
  $('pStart').onclick = () => seekTo(0);
  $('pSpeed').onchange = (e) => { S.speed = Number(e.target.value); };

  // Bàn phím xoay
  const PAD = n === 4 ? ['U', 'F', 'R', 'L', 'D', 'B', '2U', '2R', '2L', 'Rw', 'Lw', 'Uw', 'x'] : ['U', 'F', 'R', 'L', 'D', 'B'];
  function buildFaces() {
    const box = $('faces'); box.replaceChildren();
    for (const lt of PAD) { const f = activeFace(lt); const wf = f ? S.map[f] : null; box.append(el('button', { type: 'button', style: wf ? `--c:${CUBE_COLORS[wf]}` : '--c:#8a958f', title: wf ? `${lt}: ${FACE_VI[f]}, tâm ${CUBE_COLOR_VI[wf]}` : 'Xoay cả khối', onclick: () => userMove(lt) }, lt + (S.dirCcw ? "'" : ''), el('small', {}, wf ? CUBE_COLOR_VI[wf] : 'cả khối'))); }
  }
  function setDir(ccw) { S.dirCcw = ccw; $('dirCw').setAttribute('aria-pressed', String(!ccw)); $('dirCcw').setAttribute('aria-pressed', String(ccw)); buildFaces(); }
  $('dirCw').onclick = () => setDir(false); $('dirCcw').onclick = () => setDir(true);
  function userMove(lt) { if (S.queue.length > 1) return; const tok = toWorld(lt + (S.dirCcw ? "'" : '')); if (S.mode === 'practice') return practiceMove(tok); S.history.push(tok); animate(tok, { rate: 1.4, done: refreshFree }); }
  const padActions = (list) => $('padActions').replaceChildren(...list.map(([label, fn, cls]) => el('button', { type: 'button', class: cls || '', onclick: fn }, label)));
  const units = (tokens) => tokens.flatMap((t) => { const m = /^(.*?)(2)?('?)$/.exec(t); return Array(m[2] ? 2 : 1).fill(m[1] + m[3]); });

  // Tự làm
  function startPractice() {
    const q = S.seq; S.mode = 'practice'; $('player').hidden = true; $('pad').hidden = false; setDir(false);
    S.practice = { expected: units(q.tokens), pos: 0, wrong: null, t0: null, errors: 0 };
    q.index = 0; S.puzzle = new Cube(n).apply(q.setup); redraw();
    padActions([['↶ Hoàn tác', practiceUndo], ['Gợi ý nước tiếp', () => { const e = S.practice.expected[S.practice.pos]; if (e) toast('Nước tiếp: ' + toLocal(e)); }], ['Bắt đầu lại', () => loadCase(q.caseId, { practice: true })], ['Xem mẫu', () => loadCase(q.caseId)]]);
    renderPracticeBar();
  }
  function renderPracticeBar() {
    const p = S.practice, q = S.seq, bar = $('practiceBar'); bar.hidden = false;
    const alg = q.groups.map((g) => tokenize(g.world).map(toLocal).join(' ')).join('  ·  '), sec = p.t0 ? ((performance.now() - p.t0) / 1000).toFixed(1) : '0.0';
    bar.innerHTML = `<b>Tự làm:</b> <span style="font-family:ui-monospace,monospace;font-weight:700">${alg}</span><span class="spacer"></span> Đã đúng <b>${p.pos}/${p.expected.length}</b> · <span class="timer">${sec}s</span>`;
  }
  function practiceMove(tok) {
    const p = S.practice; if (p.wrong) { toast('Bấm “Hoàn tác” trước đã.', 'bad'); return; }
    if (!p.t0) { p.t0 = performance.now(); p.tick = setInterval(renderPracticeBar, 200); }
    const exp = p.expected[p.pos];
    if (tok === exp) { p.pos++; animate(tok, { rate: 1.5, done: () => { renderPracticeBar(); if (p.pos === p.expected.length) practiceDone(); } }); }
    else { p.wrong = tok; p.errors++; animate(tok, { rate: 1.5 }); toast(`Chưa đúng: cần ${toLocal(exp)}. Bấm Hoàn tác.`, 'bad'); }
    renderPracticeBar();
  }
  function practiceUndo() { const p = S.practice; if (S.anim || S.queue.length) return; if (p.wrong) { animate(inverse(p.wrong), { rate: 1.6 }); p.wrong = null; } else if (p.pos > 0) { p.pos--; animate(inverse(p.expected[p.pos]), { rate: 1.6 }); } renderPracticeBar(); }
  function practiceDone() {
    const p = S.practice; clearInterval(p.tick); const sec = ((performance.now() - p.t0) / 1000).toFixed(1), id = S.seq.caseId;
    S.drillCount[id] = (S.drillCount[id] || 0) + 1; store.set('drills', S.drillCount); S.learned.add(S.seq.step.id); store.set('learned', [...S.learned]);
    toast(`Đúng hết! ${sec} giây${p.errors ? `, ${p.errors} lần bấm nhầm` : ''}. Lần luyện thứ ${S.drillCount[id]}.`, 'ok'); renderPracticeBar(); if (S.tab === 'drill') renderDrill();
  }

  // Tự xoay
  function enterFree() {
    stopAll(); S.mode = 'free'; S.seq = null; S.highlight = null; S.activeCase = null; $('player').hidden = true; $('pad').hidden = false; $('practiceBar').hidden = true;
    padActions([['↶ Hoàn tác', () => { if (S.anim || S.queue.length || !S.history.length) return; animate(inverse(S.history.pop()), { rate: 1.6, done: refreshFree }); }], ['Xáo trộn', scramble, 'primary'], ['Về khối đã giải', () => { stopAll(); S.puzzle = new Cube(n); S.history = []; redraw(); refreshFree(); }]]);
    redraw(); refreshFree();
  }
  function scramble() {
    stopAll(); const pool = n === 4 ? ['U', 'D', 'F', 'B', 'R', 'L', '2R', '2U', '2F', 'Rw', 'Uw', 'Fw'] : ['U', 'D', 'F', 'B', 'R', 'L']; let prev = null; const toks = [];
    for (let i = 0; i < (n === 4 ? 40 : 25); i++) { let f; do f = pool[Math.floor(Math.random() * pool.length)]; while (f === prev); prev = f; toks.push(f + ['', '2', "'"][Math.floor(Math.random() * 3)]); }
    S.puzzle = new Cube(n).apply(toks.join(' ')); S.history = []; redraw(); refreshFree(); toast('Đã xáo trộn. Bắt đầu thôi!');
  }
  function refreshFree() {
    if (S.mode !== 'free' || S.tab !== 'free') return; const list = $('progressList'); if (!list) return;
    const m = metrics(S.puzzle); const firstNot = PROGRESS.findIndex(([k]) => !m[k]);
    list.replaceChildren(...PROGRESS.map(([k, label], i) => el('li', { class: (m[k] ? 'ok' : '') + (i === firstNot ? ' now' : '') }, `${i + 1}. ${label}`)));
    $('hintBox').innerHTML = hint({ m, stage: firstNot, puzzle: S.puzzle, S, toLocal, STEPS });
  }
  window.__goStep = (i) => { S.stepIndex = i; switchTab('learn'); };
  window.__front = (x) => { setGrip('G', x); refreshFree(); toast(`Mặt ${CUBE_COLOR_VI[x]} đã ở trước.`); };
  window.__grip = (k) => { setGrip(k); refreshFree(); };

  // Phần học
  const panel = $('panel');
  const fill = (...kids) => panel.replaceChildren(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false));
  function switchTab(tab) {
    S.tab = tab; document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab))); panel.setAttribute('aria-labelledby', 'tab-' + tab);
    ({ intro: renderIntro, learn: renderLearn, free: renderFree, drill: renderDrill })[tab]();
  }
  document.querySelectorAll('.tabs button').forEach((b) => (b.onclick = () => switchTab(b.dataset.tab)));
  function demo(tokens) { stopAll(); S.mode = 'view'; S.highlight = null; S.seq = null; $('player').hidden = true; $('pad').hidden = true; S.puzzle = new Cube(n); redraw(); tokens.forEach((t) => animate(t, { rate: 0.7 })); }
  function renderIntro() {
    setGrip('G'); stopAll(); S.mode = 'view'; S.seq = null; S.highlight = null; S.puzzle = new Cube(n); $('player').hidden = true; $('pad').hidden = true; redraw();
    const notes = intro.notation.map(([t, s]) => el('button', { type: 'button', onclick: () => demo(tokenize(t).map(toWorld)) }, el('b', {}, t), el('small', {}, s)));
    const road = STEPS.map((s, i) => el('button', { type: 'button', onclick: () => { S.stepIndex = i; switchTab('learn'); } }, el('b', {}, String(i + 1)), el('span', {}, s.short, el('small', {}, s.tier))));
    fill(el('h2', {}, intro.title), ...intro.paragraphs.map((p) => el('p', {}, p)), el('div', { class: 'box idea' }, el('b', {}, intro.boxTitle), intro.box),
      el('h3', {}, 'Ký hiệu: bấm để xem'), el('div', { class: 'notation' }, notes), el('p', {}, intro.notationNote),
      el('h3', {}, 'Lộ trình'), el('div', { class: 'roadmap' }, road),
      intro.extra ? el('div', { class: 'box check' }, el('b', {}, intro.extra[0]), intro.extra[1]) : null);
  }
  function renderLearn() {
    const step = STEPS[S.stepIndex]; store.set('step', S.stepIndex); const g = GRIPS[step.grip];
    const stepper = el('div', { class: 'stepper' }, STEPS.map((s, i) => el('button', { type: 'button', class: S.learned.has(s.id) ? 'learned' : '', 'aria-current': i === S.stepIndex ? 'step' : false, onclick: () => { S.stepIndex = i; renderLearn(); } }, el('b', {}, String(i + 1)), s.short)));
    const cases = step.cases.map((c) => { const d = caseData[c.id]; return el('article', { class: 'case' + (S.activeCase === c.id ? ' active' : ''), 'data-id': c.id },
      el('div', { class: 'case-head' }, el('h4', {}, c.name), el('span', { class: 'tag alt' }, c.tag)), el('p', {}, c.recog),
      el('code', { class: 'alg' }, c.groups.map(([, a]) => a).join('  '), ' ', el('span', {}, `(${d.moves} nước)`)),
      el('div', { class: 'case-actions' }, el('button', { type: 'button', class: 'primary', onclick: () => { loadCase(c.id); scrollToViewer(); } }, '▶ Xem'), el('button', { type: 'button', onclick: () => { loadCase(c.id, { practice: true }); scrollToViewer(); } }, '✋ Tự làm'), S.drillCount[c.id] ? el('span', { class: 'tag' }, `Đã luyện ${S.drillCount[c.id]} lần`) : null)); });
    fill(stepper, el('p', { class: 'eyebrow' }, step.tier), el('h2', {}, step.title), el('div', { class: 'box idea' }, el('b', {}, 'Ý chính'), step.idea),
      el('div', { class: 'grip-row' }, el('span', {}, '✋ Cách cầm: ', el('b', {}, g.name), '. ', g.text), el('button', { type: 'button', class: 'pill', onclick: () => { setGrip(step.grip); toast('Đã xoay mô hình về cách cầm này'); } }, 'Xem cách cầm')),
      el('h3', {}, 'Làm thế nào'), el('ol', {}, step.how.map((h) => el('li', {}, h))), step.link ? el('p', {}, el('a', { href: step.link[0] }, step.link[1])) : null,
      el('h3', {}, `Các thế cần nhận dạng (${step.cases.length})`), el('div', { class: 'cases' }, cases),
      el('div', { class: 'box check' }, el('b', {}, 'Tự kiểm khi xong bước'), step.check), el('div', { class: 'box warn' }, el('b', {}, 'Lỗi hay gặp'), el('ul', {}, step.mistakes.map((m) => el('li', {}, m)))),
      el('div', { class: 'step-nav' }, el('button', { type: 'button', disabled: S.stepIndex === 0, onclick: () => { S.stepIndex--; renderLearn(); } }, '← Bước trước'), el('button', { type: 'button', class: 'primary', onclick: () => { S.learned.add(step.id); store.set('learned', [...S.learned]); if (S.stepIndex < STEPS.length - 1) { S.stepIndex++; renderLearn(); } else switchTab('free'); } }, S.stepIndex < STEPS.length - 1 ? 'Đã hiểu, bước tiếp →' : 'Đã hiểu, sang Tự xoay →')));
    if (!S.activeCase || !step.cases.some((c) => c.id === S.activeCase)) loadCase(step.cases[0].id);
  }
  const scrollToViewer = () => { if (innerWidth <= 980) $('viewerCard').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  function renderFree() {
    setGrip('G', S.gripKey === 'G' ? S.front : null);
    const input = el('input', { type: 'text', class: 'alg-input', placeholder: "Ví dụ: R U R' U'", 'aria-label': 'Nhập công thức' });
    const run = () => { try { const toks = tokenize(input.value).map(toWorld); new Cube(n).apply(toks.join(' ')); S.history.push(...toks); toks.forEach((t) => animate(t, { done: refreshFree })); } catch (e) { toast('Công thức chưa hợp lệ: ' + e.message, 'bad'); } };
    fill(el('h2', {}, 'Tự xoay và giải cả khối'), el('p', {}, 'Kéo trên mô hình để nhìn quanh; bấm nút tên mặt bên dưới mô hình để xoay. Trang tự kiểm em đang ở bước nào và gợi ý.'),
      el('div', { class: 'grip-row' }, el('span', {}, 'Mặt trước (vàng trên):'), ...RING4.map((x) => el('button', { type: 'button', class: 'pill', onclick: () => { setGrip('G', x); refreshFree(); } }, CUBE_COLOR_VI[x])), GRIPS.W ? el('button', { type: 'button', class: 'pill', onclick: () => { setGrip('W'); refreshFree(); } }, 'Trắng trên') : null, GRIPS.Y ? el('button', { type: 'button', class: 'pill', onclick: () => { setGrip('Y'); refreshFree(); } }, 'Lật ngược: vàng dưới') : null),
      el('h3', {}, 'Tiến độ'), el('ul', { class: 'progress-list', id: 'progressList' }), el('h3', {}, 'Gợi ý'), el('div', { class: 'hint-box', id: 'hintBox' }),
      el('h3', {}, 'Chạy một công thức'), el('div', { class: 'row' }, input, el('button', { type: 'button', class: 'primary', onclick: run }, 'Chạy')));
    enterFree();
  }
  function renderDrill() {
    fill(el('h2', {}, 'Luyện công thức cho quen tay'), el('p', {}, 'Bấm “Luyện”, rồi tự bấm từng nước trên bàn phím xoay. Trang kiểm đúng sai và bấm giờ. Làm đúng 5 lần liền rồi mới tăng tốc trên khối thật.'),
      el('div', { class: 'drills' }, DRILLS.map(([name, alg, use, caseId]) => el('div', { class: 'drill' }, el('div', {}, el('h4', {}, name), el('p', {}, use), S.drillCount[caseId] ? el('span', { class: 'count' }, `Đã luyện ${S.drillCount[caseId]} lần`) : null),
        el('div', { class: 'row' }, el('button', { type: 'button', onclick: () => { loadCase(caseId); scrollToViewer(); } }, 'Xem'), el('button', { type: 'button', class: 'primary', onclick: () => { loadCase(caseId, { practice: true }); scrollToViewer(); } }, 'Luyện')), el('div', { class: 'alg' }, alg)))),
      el('div', { class: 'box idea' }, el('b', {}, 'Mẹo nâng tốc'), cfg.speedTip));
    if (!S.seq) loadCase(DRILLS[0][3]);
  }

  // Nút chung
  $('camGrip').onclick = () => setGripCamera(false); $('camFlip').onclick = () => setGripCamera(true);
  $('labelsBtn').onclick = (e) => { S.labels = !S.labels; e.currentTarget.setAttribute('aria-pressed', String(S.labels)); };
  $('dimBtn').onclick = (e) => { S.dim = !S.dim; e.currentTarget.setAttribute('aria-pressed', String(S.dim)); redraw(); };
  $('collapseBtn').onclick = (e) => { const c = $('viewerCard').classList.toggle('collapsed'); e.currentTarget.setAttribute('aria-expanded', String(!c)); e.currentTarget.textContent = c ? 'Mở rộng' : 'Thu gọn'; };
  $('presentBtn').onclick = (e) => { const on = document.body.classList.toggle('present'); e.currentTarget.setAttribute('aria-pressed', String(on)); setTimeout(() => { resize(); setGripCamera(); }, 60); };
  $('fullBtn').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); };
  document.addEventListener('keydown', (e) => { if (e.target.closest('input,select,textarea')) return; if (e.key === ' ' && S.seq && S.mode === 'view') { e.preventDefault(); $('pPlay').click(); } if (e.key === 'ArrowRight' && S.mode === 'view') $('pNext').click(); if (e.key === 'ArrowLeft' && S.mode === 'view') $('pPrev').click(); });

  setGrip('G', null, { camera: false }); makeRenderer(false); setGripCamera(); redraw();
  const startTab = new URLSearchParams(location.search).get('tab') || 'intro';
  switchTab(['intro', 'learn', 'free', 'drill'].includes(startTab) ? startTab : 'intro');
  requestAnimationFrame(loop);
  window.__cube = { S, loadCase };
}

// ---------- Gợi ý tầng cuối 3×3 (dùng chung cho phần 3×3 của 4×4) ----------
export function hint3({ m, stage, puzzle, S, toLocal, STEPS }) {
  if (stage < 0) return '<b>Khối đã được giải!</b> Bấm “Xáo trộn” để luyện tiếp.';
  const go = (i) => `<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__goStep(${i})">Xem bài: ${STEPS[i].title}</button></div>`;
  if (stage < 3) return `Em đang ở <b>${STEPS[stage].title}</b>. ${STEPS[stage].idea}${go(stage)}`;
  if (stage === 6) {
    const pick = '<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__grip(\'Y\')">Cách 1: lật ngược (vàng dưới)</button><button type="button" class="pill" onclick="window.__grip(\'G\')">Cách 2: giữ vàng trên</button></div>';
    if (S.gripKey === 'W') return 'Bước lật góc: chọn một trong hai cách cầm.' + pick;
    const flip = S.gripKey === 'Y', k = topCorner(puzzle, S.map.F, S.map.R), slot = flip ? 'dưới-trước-phải' : 'trên-trước-phải', alg = flip ? "R U R' U'" : "R' D' R D", turn = flip ? 'D' : 'U';
    if (k.up.color === 'U') return `Góc ${slot} đã đúng hướng. <b>Chỉ xoay ${turn}</b> để đưa góc chưa đúng tới ${slot} (hoặc xoay ${turn} cho khớp nếu xong hết).` + pick;
    return `Ô vàng của góc ${slot} nhìn ${k.a.color === 'U' ? 'ra trước: làm <b>4 lần</b>' : 'sang phải: làm <b>2 lần</b>'} ${alg}.` + pick;
  }
  if (S.gripKey !== 'G') return 'Đổi sang cách cầm vàng trên để làm tầng cuối. <div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__grip(\'G\')">Cầm vàng trên</button></div>';
  const UP = ['', 'U', 'U2', "U'"];
  const rel = (arr) => arr.map((_, j) => arr[(j + RING4.indexOf(S.front)) % 4]);
  const forU = (fn, want) => { for (let k = 0; k < 4; k++) { const t = puzzle.clone(); if (k) t.apply(UP[k]); if (want(rel(fn(t)))) return k; } return -1; };
  const eo = (c) => RING4.map((f) => topEdge(c, f).up.color === 'U');
  const ep = (c) => RING4.map((f) => topEdge(c, f).side.color === f);
  const front = (X) => X === S.front ? '' : `<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__front('${X}')">Xoay khối để mặt ${CUBE_COLOR_VI[X]} ở trước</button></div>`;
  if (stage === 3) {
    const c = eo(puzzle).filter(Boolean).length;
    if (c % 2) return 'Số cạnh vàng ngửa là số lẻ: đây là <b>parity</b> của 4×4 (hoặc khối bị tháo lắp sai). Xem bước Parity lật cạnh.';
    if (c === 0) return 'Thế <b>Chấm</b>: làm <b>F R U R\' U\' F\'</b> ở đâu cũng được.' + go(3);
    const k = forU(eo, (p) => !p[0] && !p[1] && p[2] && p[3]); if (k >= 0) return `Thế <b>Chữ L</b>. ${k ? `Xoay <b>${toLocal(UP[k])}</b> để L ở sau – trái, rồi` : 'L đã ở sau – trái:'} làm <b>F R U R' U' F'</b>.`;
    const k2 = forU(eo, (p) => !p[0] && p[1] && !p[2] && p[3]); if (k2 >= 0) return `Thế <b>Đường thẳng</b>. ${k2 ? `Xoay <b>${toLocal(UP[k2])}</b> cho đường nằm ngang, rồi` : 'Đường đã nằm ngang:'} làm <b>F R U R' U' F'</b>.`;
  }
  if (stage === 4) {
    let best = { c: -1 }; for (let k = 0; k < 4; k++) { const t = puzzle.clone(); if (k) t.apply(UP[k]); const p = ep(t); const c = p.filter(Boolean).length; if (c > best.c) best = { c, k, p }; }
    if (best.k) return `Xoay <b>${toLocal(UP[best.k])}</b> để có ${best.c} cạnh khớp tâm, rồi xem lại gợi ý.`;
    if (best.c === 2 && (best.p[0] === best.p[2])) return 'Hai cạnh khớp <b>đối diện</b>: làm <b>R U R\' U R U2 R\' U</b> một lần, rồi xoay U khớp lại.';
    const X = RING4.find((x) => { const r = best.p.map((_, j) => best.p[(j + RING4.indexOf(x)) % 4]); return r[1] && r[2]; });
    return `Hai cạnh khớp <b>kề nhau</b>: cầm để chúng ở phải và sau, làm <b>R U R' U R U2 R' U</b>.${front(X)}`;
  }
  if (stage === 5) {
    const placed = (c, [a, b]) => { const k = topCorner(c, a, b); return [k.up.color, k.a.color, k.b.color].sort().join() === ['U', a, b].sort().join(); };
    const X = RING4.find((x, i) => placed(puzzle, CORNER_SLOTS[i]));
    return X ? `Góc ở khe trước-phải của mặt ${CUBE_COLOR_VI[X]} đã đúng vị trí. Cầm mặt đó ở trước rồi làm <b>U R U' L' U R' U' L</b> (1–2 lần).${front(X)}` : 'Chưa có góc nào đúng vị trí: làm <b>U R U\' L\' U R\' U\' L</b> một lần ở đâu cũng được.';
  }
  return go(Math.max(0, stage));
}
