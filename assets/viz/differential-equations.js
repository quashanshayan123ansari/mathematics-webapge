import { THREE, scene3d, loop } from '../lib.js';

// Lorenz attractor: two nearby trajectories diverge.
export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [0, 0, 90], target: [0, 0, 25], fov: 45 });
  let sigma = 10, rho = 28, beta = 8 / 3, speed = 1, eps = 1e-5;
  ui.slider('σ (sigma)', 1, 20, 0.1, sigma, v => { sigma = v; });
  ui.slider('ρ (rho)', 0.5, 60, 0.1, rho, v => { rho = v; });
  ui.slider('β (beta)', 0.5, 5, 0.01, beta, v => { beta = v; }, v => v.toFixed(2));
  ui.slider('Speed', 0.2, 4, 0.1, speed, v => { speed = v; });
  ui.select('Starting gap between the two', ['1e-2', '1e-5', '1e-9'], '1e-5', v => { eps = parseFloat(v); reset(); });
  ui.buttons([['Restart', () => reset()]]);
  const out = ui.readout();

  const MAX = 6000;
  const makeTrail = color => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX * 3), 3));
    g.setDrawRange(0, 0);
    const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color }));
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 16), new THREE.MeshBasicMaterial({ color }));
    const holder = new THREE.Group(); holder.add(line, head); holder.rotation.x = -Math.PI / 2;
    S.scene.add(holder);
    return { g, head, n: 0, p: [0, 0, 0] };
  };
  const A = makeTrail(0x7aa2ff), B = makeTrail(0xff7ab6);
  S.camera.position.set(60, 40, 60); S.controls.target.set(0, 25, 0);
  function reset() {
    A.p = [1, 1, 1]; B.p = [1 + eps, 1, 1];
    [A, B].forEach(T => { T.n = 0; T.g.setDrawRange(0, 0); });
  }
  reset();
  const deriv = ([x, y, z]) => [sigma * (y - x), x * (rho - z) - y, x * y - beta * z];
  const rk4 = (p, h) => {
    const k1 = deriv(p), k2 = deriv(p.map((v, i) => v + h / 2 * k1[i])), k3 = deriv(p.map((v, i) => v + h / 2 * k2[i])), k4 = deriv(p.map((v, i) => v + h * k3[i]));
    return p.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
  };
  let time = 0;
  loop(() => {
    const steps = Math.round(4 * speed);
    for (let s = 0; s < steps; s++) {
      time += 0.005;
      [A, B].forEach(T => {
        T.p = rk4(T.p, 0.005);
        const arr = T.g.attributes.position.array;
        if (T.n >= MAX) { arr.copyWithin(0, 3); T.n = MAX - 1; }
        arr.set(T.p, T.n * 3); T.n++;
      });
    }
    [A, B].forEach(T => { T.g.attributes.position.needsUpdate = true; T.g.setDrawRange(0, T.n); T.head.position.set(...T.p); });
    const gap = Math.hypot(...A.p.map((v, i) => v - B.p[i]));
    out.set(`Blue and pink start ${eps} apart.\nCurrent distance: ${gap.toExponential(2)}\n\nx = ${A.p[0].toFixed(2)}\ny = ${A.p[1].toFixed(2)}\nz = ${A.p[2].toFixed(2)}`);
    S.render();
  });
}
