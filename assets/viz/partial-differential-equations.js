import { THREE, scene3d, loop } from '../lib.js';

// Wave and heat equations on a square membrane (finite differences), drawn as a live surface.
export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [5.5, 5, 6.5] });
  const N = 96;
  let eq = 'Wave equation', init = 'Off-centre pluck', c = 1, edges = 'Fixed (Dirichlet)';
  ui.select('Equation', ['Wave equation', 'Heat equation'], eq, v => { eq = v; reset(); });
  ui.select('Initial shape', ['Off-centre pluck', 'Two drops', 'Ring', 'Standing mode (2, 3)', 'Hot stripe'], init, v => { init = v; reset(); });
  ui.select('Boundary', ['Fixed (Dirichlet)', 'Free (Neumann)'], edges, v => { edges = v; });
  ui.slider('Speed / diffusivity', 0.2, 1.5, 0.05, c, v => { c = v; }, v => v.toFixed(2));
  ui.buttons([['Pluck', () => pluck(0.3 + Math.random() * 0.4, 0.3 + Math.random() * 0.4, 0.9)], ['Reset', () => reset()]]);
  const out = ui.readout();

  let u = new Float32Array(N * N), up = new Float32Array(N * N), un = new Float32Array(N * N);
  const geo = new THREE.PlaneGeometry(6, 6, N - 1, N - 1); geo.rotateX(-Math.PI / 2);
  const colors = new Float32Array(N * N * 3); geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.4, metalness: 0.1 }));
  S.scene.add(mesh);
  const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(6, 0.01, 6)), new THREE.LineBasicMaterial({ color: 0x3a4466 })); S.scene.add(frame);
  const id = (i, j) => i * N + j;
  function pluck(px, py, amp, w = 0.06) { for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = i / (N - 1), y = j / (N - 1); const d = (x - px) ** 2 + (y - py) ** 2; u[id(i, j)] += amp * Math.exp(-d / w / w * 2); up[id(i, j)] = u[id(i, j)]; } }
  function reset() {
    u.fill(0); up.fill(0);
    if (init === 'Off-centre pluck') pluck(0.35, 0.4, 1.2, 0.08);
    else if (init === 'Two drops') { pluck(0.3, 0.3, 1, 0.05); pluck(0.7, 0.65, 1, 0.05); }
    else if (init === 'Ring') for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const r = Math.hypot(i / (N - 1) - 0.5, j / (N - 1) - 0.5); u[id(i, j)] = up[id(i, j)] = Math.exp(-((r - 0.25) ** 2) / 0.002); }
    else if (init === 'Standing mode (2, 3)') for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) u[id(i, j)] = up[id(i, j)] = 0.8 * Math.sin(2 * Math.PI * i / (N - 1)) * Math.sin(3 * Math.PI * j / (N - 1));
    else for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) u[id(i, j)] = up[id(i, j)] = Math.abs(i / (N - 1) - 0.5) < 0.08 ? 1.2 : 0;
  }
  reset();
  let time = 0;
  loop(() => {
    const steps = eq === 'Wave equation' ? 3 : 12;
    for (let s = 0; s < steps; s++) {
      time += 1;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const k = id(i, j);
        const edge = i === 0 || j === 0 || i === N - 1 || j === N - 1;
        if (edge && edges.startsWith('Fixed')) { un[k] = 0; continue; }
        const g = (a, b) => u[id(Math.min(N - 1, Math.max(0, a)), Math.min(N - 1, Math.max(0, b)))];
        const lap = g(i + 1, j) + g(i - 1, j) + g(i, j + 1) + g(i, j - 1) - 4 * u[k];
        if (eq === 'Wave equation') un[k] = (2 * u[k] - up[k] + (0.45 * c) ** 2 * lap) * 0.9995;
        else un[k] = u[k] + 0.2 * Math.min(c, 1.2) * lap;
      }
      [up, u, un] = [u, un, up];
    }
    const pos = geo.attributes.position.array;
    let energy = 0, max = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const k = id(i, j), v = u[k]; energy += v * v; max = Math.max(max, Math.abs(v));
      pos[(j * N + i) * 3 + 1] = v * 2.2;
      const t = Math.max(-1, Math.min(1, v));
      const s = Math.min(1, Math.abs(t) * 1.4);
      const col = eq === 'Heat equation' ? new THREE.Color().setHSL(0.66 - 0.66 * Math.min(1, Math.max(0, t) * 1.5), 0.9, 0.28 + 0.35 * s) : (t >= 0 ? new THREE.Color(0.12, 0.16, 0.32).lerp(new THREE.Color(1, 0.48, 0.72), s) : new THREE.Color(0.12, 0.16, 0.32).lerp(new THREE.Color(0.37, 0.9, 1), s));
      colors.set([col.r, col.g, col.b], (j * N + i) * 3);
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.computeVertexNormals();
    out.set(eq === 'Wave equation' ? `∂²u/∂t² = c² ∇²u\nstep ${time}\nmax |u| = ${max.toFixed(3)}\nΣu² = ${energy.toFixed(1)}\n\nWaves reflect off the edges and\ninterfere. A standing mode keeps\nits shape and just oscillates.` : `∂u/∂t = α ∇²u\nstep ${time}\nmax u = ${max.toFixed(3)}\n\nHeat flows from hot to cold and\nsmooths every bump: sharp detail\n(high frequencies) dies fastest.`);
    S.render();
  });
}
