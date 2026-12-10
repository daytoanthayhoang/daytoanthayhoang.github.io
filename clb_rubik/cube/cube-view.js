import * as THREE from 'three';
import { NORMALS, parseMove } from '../cube-engine.js';

/** Hiển thị khối N×N từ trạng thái nhãn dán nguyên (cube-engine). Mỗi nước chỉ
 * xoay tạm các khối nhỏ được chọn; khi xong, dựng lại từ trạng thái chính xác. */
export const CUBE_COLORS = { U: '#ffd500', D: '#f6f6f2', F: '#14a04a', B: '#1f5fd6', R: '#ff7f1a', L: '#e02a2f' };
export const CUBE_COLOR_VI = { U: 'vàng', D: 'trắng', F: 'xanh lá', B: 'xanh dương', R: 'cam', L: 'đỏ' };
const key = (v) => v.join(',');
const AXES = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)];

export class CubeView {
  constructor(n, { size = 2.7 } = {}) {
    this.n = n; this.root = new THREE.Group(); this.root.scale.setScalar(size / (2 * n)); this.groups = new Map(); this.cube = null;
    this.bodyMat = new THREE.MeshBasicMaterial({ color: '#1a2220' });
    this.bodyGeo = new THREE.BoxGeometry(1.96, 1.96, 1.96);
    this.stickerGeo = new THREE.PlaneGeometry(1.72, 1.72);
  }
  dispose() { for (const g of this.groups.values()) { g.traverse((o) => { if (o.material && o.material !== this.bodyMat) o.material.dispose(); }); this.root.remove(g); } this.groups.clear(); }
  setState(cube, { highlight = null, context = null, dim = true } = {}) {
    this.dispose(); this.cube = cube.clone();
    const gray = new THREE.Color('#d6dad4');
    const byPos = new Map();
    for (const s of this.cube.stickers) { const k = key(s.pos); if (!byPos.has(k)) byPos.set(k, []); byPos.get(k).push(s); }
    for (const [k, list] of byPos) {
      const g = new THREE.Group(); g.userData.pos = list[0].pos; this.groups.set(k, g); this.root.add(g);
      const body = new THREE.Mesh(this.bodyGeo, this.bodyMat); body.position.set(...list[0].pos); g.add(body);
      for (const s of list) {
        const n = new THREE.Vector3(...s.normal);
        const shade = 0.86 + 0.14 * Math.max(0, n.x * 0.3 + n.y * 0.8 + n.z * 0.52);
        const col = new THREE.Color(CUBE_COLORS[s.color]).multiplyScalar(shade);
        if (dim && highlight && highlight.size && !highlight.has(s.id)) col.lerp(gray, context && context.has(s.id) ? 0.22 : 0.68);
        const m = new THREE.Mesh(this.stickerGeo, new THREE.MeshBasicMaterial({ color: col, side: THREE.FrontSide }));
        m.position.set(...s.pos).addScaledVector(n, 1.0);
        m.lookAt(m.position.clone().add(n));
        m.userData = { kind: 'sticker', id: s.id, normal: s.normal };
        g.add(m);
        if (highlight && highlight.has(s.id)) {
          const edges = new THREE.LineSegments(new THREE.EdgesGeometry(this.stickerGeo), new THREE.LineBasicMaterial({ color: '#111111' }));
          edges.position.copy(m.position).addScaledVector(n, 0.01); edges.quaternion.copy(m.quaternion); edges.scale.setScalar(1.04); g.add(edges);
        }
      }
    }
    return this;
  }
  previewMove(token, p) {
    const d = parseMove(token, this.n), angle = (d.q * Math.PI / 2) * p;
    for (const g of this.groups.values()) { g.quaternion.identity(); if (d.selected(g.userData.pos)) g.quaternion.setFromAxisAngle(AXES[d.axis], angle); }
  }
  turnSize(token) { return Math.abs(parseMove(token, this.n).q); }
}

/** Ánh xạ tên mặt khi cầm → tên mặt cố định, cho mọi kiểu nước (U, 2R, Rw, x...). */
export function cubeFrame(worldU, worldF) {
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const face = (v) => Object.keys(NORMALS).find((f) => NORMALS[f].every((x, i) => x === v[i]));
  const u = NORMALS[worldU], f = NORMALS[worldF], r = cross(u, f);
  const neg = (v) => v.map((x) => -x || 0);
  return { U: worldU, F: worldF, R: face(r), D: face(neg(u)), B: face(neg(f)), L: face(neg(r)) };
}
const AXIS_FACE = { x: 'R', y: 'U', z: 'F' }, FACE_AXIS = { R: ['x', 1], L: ['x', -1], U: ['y', 1], D: ['y', -1], F: ['z', 1], B: ['z', -1] };
export function mapCubeToken(tok, map) {
  const m = /^(\d*)([URFDLBurfdlbxyz])(w?)(2'?|'?)$/.exec(tok); if (!m) throw new Error('Nước không hợp lệ: ' + tok);
  const [, pre, f, w, end] = m;
  if ('xyz'.includes(f)) { const [ax, sign] = FACE_AXIS[map[AXIS_FACE[f]]]; let e = end; if (sign < 0) e = end === "'" ? '' : end === '' ? "'" : end === '2' ? '2' : "2'"; return ax + e; }
  const up = f.toUpperCase(), mf = map[up]; return pre + (f === up ? mf : mf.toLowerCase()) + w + end;
}
export function invertMap(map) { return Object.fromEntries(Object.entries(map).map(([a, b]) => [b, a])); }
