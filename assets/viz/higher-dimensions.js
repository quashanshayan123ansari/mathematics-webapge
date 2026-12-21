import { THREE, scene3d, loop } from '../lib.js';

// 4D polytopes rotated in 4D and projected to 3D.
function hypercube() {
  const v = []; for (let i = 0; i < 16; i++) v.push([0, 1, 2, 3].map(k => (i >> k & 1) ? 1 : -1));
  const e = []; for (let i = 0; i < 16; i++) for (let k = 0; k < 4; k++) { const j = i ^ (1 << k); if (i < j) e.push([i, j]); }
  return { v, e, info: '16 vertices, 32 edges, 24 squares, 8 cubes' };
}
function cell16() {
  const v = []; for (let k = 0; k < 4; k++) for (const s of [1, -1]) { const p = [0, 0, 0, 0]; p[k] = s * 1.5; v.push(p); }
  const e = []; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) if (Math.floor(i / 2) !== Math.floor(j / 2)) e.push([i, j]);
  return { v, e, info: '8 vertices, 24 edges, 32 triangles, 16 tetrahedra' };
}
function cell5() {
  const s5 = Math.sqrt(5);
  const v = [[1, 1, 1, -1 / s5], [1, -1, -1, -1 / s5], [-1, 1, -1, -1 / s5], [-1, -1, 1, -1 / s5], [0, 0, 0, 4 / s5]].map(p => p.map(x => x * 1.2));
  const e = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) e.push([i, j]);
  return { v, e, info: '5 vertices, 10 edges, 10 triangles, 5 tetrahedra (4D simplex)' };
}
function cell24() {
  const v = []; for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) for (const sa of [1, -1]) for (const sb of [1, -1]) { const p = [0, 0, 0, 0]; p[a] = sa; p[b] = sb; v.push(p); }
  const e = []; for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) { const d = v[i].reduce((s, x, k) => s + (x - v[j][k]) ** 2, 0); if (Math.abs(d - 2) < 1e-6) e.push([i, j]); }
  return { v, e, info: '24 vertices, 96 edges, 96 triangles, 24 octahedra' };
}
const SHAPES = { 'Tesseract (8-cell)': hypercube, '16-cell': cell16, '5-cell (simplex)': cell5, '24-cell': cell24 };
const PLANES = { XY: [0, 1], XZ: [0, 2], YZ: [1, 2], XW: [0, 3], YW: [1, 3], ZW: [2, 3] };

export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [0, 1.5, 6] });
  let shape, name = 'Tesseract (8-cell)';
  const on = { XW: true, YW: false, ZW: true, XY: false, XZ: false, YZ: false };
  ui.select('Shape', Object.keys(SHAPES), name, v => { name = v; build(); });
  Object.keys(PLANES).forEach(p => ui.checkbox(`Rotate in ${p} plane${p.includes('W') ? ' (4D)' : ''}`, on[p], v => { on[p] = v; }));
  let speed = 0.5;
  ui.slider('Speed', 0, 2, 0.05, speed, v => { speed = v; });
  const out = ui.readout();

  const group = new THREE.Group(); S.scene.add(group);
  let lines, points, edgeGeo, ptGeo;
  const angles = { XY: 0, XZ: 0, YZ: 0, XW: 0, YW: 0, ZW: 0 };
  function build() {
    group.clear();
    shape = SHAPES[name]();
    edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(shape.e.length * 6), 3));
    edgeGeo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(shape.e.length * 6), 3));
    lines = new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ vertexColors: true }));
    ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(shape.v.length * 3), 3));
    points = new THREE.Points(ptGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.12 }));
    group.add(lines, points);
    out.set(`${name}\n${shape.info}\n\nColour = w coordinate\ngreen: near (w < 0)  purple: far (w > 0)`);
  }
  build();
  const near = new THREE.Color(0x5ed3a0), far = new THREE.Color(0xc792ff), tmp = new THREE.Color();
  loop((t, dt) => {
    for (const p in PLANES) if (on[p]) angles[p] += dt * speed;
    const proj = shape.v.map(v0 => {
      const p = v0.slice();
      for (const k in PLANES) { const [a, b] = PLANES[k], th = angles[k], c = Math.cos(th), s = Math.sin(th); const x = p[a], y = p[b]; p[a] = c * x - s * y; p[b] = s * x + c * y; }
      const w = 2.6 / (3.2 - p[3]);
      return [p[0] * w, p[1] * w, p[2] * w, p[3]];
    });
    const pos = edgeGeo.attributes.position.array, col = edgeGeo.attributes.color.array;
    shape.e.forEach(([i, j], k) => {
      [i, j].forEach((vi, m) => {
        pos.set(proj[vi].slice(0, 3), k * 6 + m * 3);
        tmp.copy(near).lerp(far, (proj[vi][3] + 1.5) / 3);
        col.set([tmp.r, tmp.g, tmp.b], k * 6 + m * 3);
      });
    });
    edgeGeo.attributes.position.needsUpdate = true; edgeGeo.attributes.color.needsUpdate = true;
    const pp = ptGeo.attributes.position.array; proj.forEach((p, i) => pp.set(p.slice(0, 3), i * 3)); ptGeo.attributes.position.needsUpdate = true;
    S.render();
  });
}
