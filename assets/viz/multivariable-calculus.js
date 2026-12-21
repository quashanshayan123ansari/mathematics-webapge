import { THREE, scene3d, loop } from '../lib.js';

const FNS = {
  'sin(x)·cos(y)': (x, y) => Math.sin(x) * Math.cos(y),
  'Saddle x² − y²': (x, y) => (x * x - y * y) / 6,
  'Gaussian hill': (x, y) => 2 * Math.exp(-(x * x + y * y) / 4),
  'Ripple sin(r)/r': (x, y) => { const r = Math.hypot(x, y) + 1e-6; return 3 * Math.sin(r * 1.5) / (r * 1.5); },
  'Two peaks': (x, y) => 2 * Math.exp(-((x - 1.5) ** 2 + y * y)) + 1.5 * Math.exp(-((x + 1.5) ** 2 + (y - 1) ** 2)) - 1.2 * Math.exp(-((y + 1.5) ** 2 + x * x)),
  'Monkey saddle': (x, y) => (x ** 3 - 3 * x * y * y) / 12,
};

export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [7, 6, 7] });
  let name = 'Two peaks', mesh, contours, gradients;
  const holder = new THREE.Group(); S.scene.add(holder);
  S.scene.add(new THREE.GridHelper(8, 16, 0x2d3a66, 0x151a2b));
  ui.select('f(x, y)', Object.keys(FNS), name, v => { name = v; build(); });
  const showC = ui.checkbox('Contour lines (level sets)', true, build);
  const showG = ui.checkbox('Gradient arrows on the floor', true, build);
  const spin = ui.checkbox('Auto-rotate', false);
  const out = ui.readout();
  const N = 120, L = 4;

  function build() {
    holder.clear();
    const f = FNS[name], pos = [], col = [], idx = [];
    let zmin = Infinity, zmax = -Infinity;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const z = f(-L + 2 * L * i / N, -L + 2 * L * j / N); zmin = Math.min(zmin, z); zmax = Math.max(zmax, z); }
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
      const x = -L + 2 * L * i / N, y = -L + 2 * L * j / N, z = f(x, y);
      pos.push(x, z, y);
      const c = new THREE.Color().setHSL(0.7 - 0.7 * (z - zmin) / (zmax - zmin || 1), 0.75, 0.55); col.push(c.r, c.g, c.b);
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.55 }));
    holder.add(mesh);
    if (showC.value) {
      // marching squares for 12 levels, drawn on the surface and projected on the floor
      const seg = [], segFloor = [], levels = 12;
      for (let k = 1; k < levels; k++) {
        const c = zmin + (zmax - zmin) * k / levels;
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
          const x0 = -L + 2 * L * i / N, y0 = -L + 2 * L * j / N, d = 2 * L / N;
          const P = [[x0, y0], [x0 + d, y0], [x0 + d, y0 + d], [x0, y0 + d]], V = P.map(p => f(...p) - c);
          const cross = [];
          for (let e = 0; e < 4; e++) { const a = e, b = (e + 1) % 4; if ((V[a] > 0) !== (V[b] > 0)) { const t = V[a] / (V[a] - V[b]); cross.push([P[a][0] + t * (P[b][0] - P[a][0]), P[a][1] + t * (P[b][1] - P[a][1])]); } }
          for (let q = 0; q + 1 < cross.length; q += 2) { seg.push(cross[q][0], c + 0.01, cross[q][1], cross[q + 1][0], c + 0.01, cross[q + 1][1]); segFloor.push(cross[q][0], -2.5, cross[q][1], cross[q + 1][0], -2.5, cross[q + 1][1]); }
        }
      }
      const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
      holder.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })));
      const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(segFloor, 3));
      holder.add(new THREE.LineSegments(fg, new THREE.LineBasicMaterial({ color: 0x7aa2ff })));
    }
    if (showG.value) {
      const h = 1e-3;
      for (let x = -L + 0.5; x < L; x += 0.8) for (let y = -L + 0.5; y < L; y += 0.8) {
        const gx = (f(x + h, y) - f(x - h, y)) / (2 * h), gy = (f(x, y + h) - f(x, y - h)) / (2 * h), m = Math.hypot(gx, gy);
        if (m < 1e-3) continue;
        const dir = new THREE.Vector3(gx, 0, gy).normalize();
        holder.add(new THREE.ArrowHelper(dir, new THREE.Vector3(x, -2.5, y), Math.min(0.7, 0.2 + m * 0.4), 0xffd36e, 0.15, 0.1));
      }
    }
    out.set(`z = ${name}\nmin z ≈ ${zmin.toFixed(2)}, max z ≈ ${zmax.toFixed(2)}\nYellow arrows: ∇f (uphill)\nBlue lines on floor: contour map`);
  }
  build();
  loop((t, dt) => { if (spin.value) holder.rotation.y += dt * 0.2; S.render(); });
}
