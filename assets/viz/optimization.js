import { THREE, scene3d, loop } from '../lib.js';

const FNS = {
  'Bowl x² + 3y²': [(x, y) => (x * x + 3 * y * y) / 8, (x, y) => [x / 4, 3 * y / 4]],
  'Rosenbrock banana': [(x, y) => ((1 - x) ** 2 + 5 * (y - x * x) ** 2) / 12, (x, y) => [(-2 * (1 - x) - 20 * x * (y - x * x)) / 12, 10 * (y - x * x) / 12]],
  'Many local minima': [(x, y) => (x * x + y * y) / 10 - Math.cos(2 * x) * Math.cos(2 * y) * 0.6, (x, y) => [x / 5 + 1.2 * Math.sin(2 * x) * Math.cos(2 * y), y / 5 + 1.2 * Math.cos(2 * x) * Math.sin(2 * y)]],
  'Himmelblau (4 minima)': [(x, y) => ((x * x + y - 11) ** 2 + (x + y * y - 7) ** 2) / 60, (x, y) => [(4 * x * (x * x + y - 11) + 2 * (x + y * y - 7)) / 60, (2 * (x * x + y - 11) + 4 * y * (x + y * y - 7)) / 60]],
};
export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [7, 7, 8] });
  let name = 'Many local minima', lr = 0.15, momentum = 0;
  ui.select('Function', Object.keys(FNS), name, v => { name = v; build(); });
  ui.slider('Learning rate η', 0.01, 1.5, 0.01, lr, v => { lr = v; }, v => v.toFixed(2));
  ui.slider('Momentum', 0, 0.95, 0.05, momentum, v => { momentum = v; }, v => v.toFixed(2));
  ui.buttons([['Drop new balls', () => drop()]]);
  const out = ui.readout();
  const holder = new THREE.Group(); S.scene.add(holder);
  const L = 4; let balls = [];
  function build() {
    holder.clear();
    const f = FNS[name][0], N = 100, pos = [], col = [], idx = [];
    let zmin = Infinity, zmax = -Infinity;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const z = f(-L + 2 * L * i / N, -L + 2 * L * j / N); zmin = Math.min(zmin, z); zmax = Math.max(zmax, z); }
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
      const x = -L + 2 * L * i / N, y = -L + 2 * L * j / N, z = f(x, y);
      pos.push(x, Math.min(z, 6), y);
      const c = new THREE.Color().setHSL(0.66 - 0.6 * Math.min(1, (z - zmin) / Math.min(zmax - zmin, 6)), 0.6, 0.5); col.push(c.r, c.g, c.b);
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    holder.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7, transparent: true, opacity: 0.9 })));
    drop();
  }
  function drop() {
    balls.forEach(b => { holder.remove(b.mesh); holder.remove(b.line); });
    balls = Array.from({ length: 8 }, (_, i) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(i / 8, 0.9, 0.6), emissive: 0x222222 }));
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(600 * 3), 3)); geo.setDrawRange(0, 0);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: new THREE.Color().setHSL(i / 8, 0.9, 0.7) }));
      holder.add(mesh, line);
      return { x: (Math.random() * 2 - 1) * L * 0.9, y: (Math.random() * 2 - 1) * L * 0.9, vx: 0, vy: 0, n: 0, mesh, line, geo };
    });
  }
  build();
  let acc = 0;
  loop((t, dt) => {
    const [f, g] = FNS[name];
    acc += dt;
    if (acc > 0.08) {
      acc = 0;
      balls.forEach(b => {
        if (b.n >= 600) return;
        const [gx, gy] = g(b.x, b.y);
        b.vx = momentum * b.vx - lr * gx; b.vy = momentum * b.vy - lr * gy;
        b.x = Math.max(-L, Math.min(L, b.x + b.vx)); b.y = Math.max(-L, Math.min(L, b.y + b.vy));
        b.geo.attributes.position.array.set([b.x, Math.min(f(b.x, b.y), 6) + 0.05, b.y], b.n * 3); b.n++;
        b.geo.setDrawRange(0, b.n); b.geo.attributes.position.needsUpdate = true;
      });
    }
    balls.forEach(b => b.mesh.position.set(b.x, Math.min(f(b.x, b.y), 6) + 0.12, b.y));
    const best = balls.reduce((m, b) => Math.min(m, f(b.x, b.y)), Infinity);
    out.set(`Gradient descent\nxₙ₊₁ = xₙ − η ∇f(xₙ)\n\nLowest ball: f = ${best.toFixed(4)}\nSteps taken: ${balls[0]?.n ?? 0}`);
    S.render();
  });
}
