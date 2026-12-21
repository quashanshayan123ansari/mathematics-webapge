import { THREE, scene3d, loop } from '../lib.js';

// Surfaces z = f(x, y) or parametric, coloured by Gaussian curvature (numerical).
const SURF = {
  'Sphere (K > 0)': (u, v) => { const a = u * 2 * Math.PI, b = 0.02 + v * (Math.PI - 0.04); return [1.6 * Math.sin(b) * Math.cos(a), 1.6 * Math.cos(b), 1.6 * Math.sin(b) * Math.sin(a)]; },
  'Saddle (K < 0)': (u, v) => { const x = (u - 0.5) * 4, y = (v - 0.5) * 4; return [x, (x * x - y * y) * 0.3, y]; },
  'Cylinder (K = 0)': (u, v) => { const a = u * 2 * Math.PI; return [1.2 * Math.cos(a), (v - 0.5) * 4, 1.2 * Math.sin(a)]; },
  'Torus (both signs)': (u, v) => { const a = u * 2 * Math.PI, b = v * 2 * Math.PI; return [(2 + 0.8 * Math.cos(b)) * Math.cos(a), 0.8 * Math.sin(b), (2 + 0.8 * Math.cos(b)) * Math.sin(a)]; },
  'Pseudosphere (K = −1)': (u, v) => { const a = u * 2 * Math.PI, t = 0.05 + v * 2.6; return [Math.cos(a) / Math.cosh(t) * 1.4, (t - Math.tanh(t)) * 1.4 - 1.5, Math.sin(a) / Math.cosh(t) * 1.4]; },
  'Monkey saddle': (u, v) => { const x = (u - 0.5) * 3, y = (v - 0.5) * 3; return [x, (x * x * x - 3 * x * y * y) * 0.15, y]; },
};

function curvature(f, u, v) {
  const h = 1e-3, P = (a, b) => new THREE.Vector3(...f(a, b));
  const p = P(u, v);
  const fu = P(u + h, v).sub(P(u - h, v)).multiplyScalar(1 / (2 * h));
  const fv = P(u, v + h).sub(P(u, v - h)).multiplyScalar(1 / (2 * h));
  const fuu = P(u + h, v).add(P(u - h, v)).sub(p.clone().multiplyScalar(2)).multiplyScalar(1 / (h * h));
  const fvv = P(u, v + h).add(P(u, v - h)).sub(p.clone().multiplyScalar(2)).multiplyScalar(1 / (h * h));
  const fuv = P(u + h, v + h).sub(P(u + h, v - h)).sub(P(u - h, v + h)).add(P(u - h, v - h)).multiplyScalar(1 / (4 * h * h));
  const n = fu.clone().cross(fv); const len = n.length(); if (len < 1e-9) return 0; n.multiplyScalar(1 / len);
  const E = fu.dot(fu), F = fu.dot(fv), G = fv.dot(fv), L = fuu.dot(n), M = fuv.dot(n), N = fvv.dot(n);
  return (L * N - M * M) / (E * G - F * F);
}

export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [4, 3.5, 5] });
  let mesh, name = 'Torus (both signs)';
  ui.select('Surface', Object.keys(SURF), name, v => { name = v; build(); });
  const spin = ui.checkbox('Auto-rotate', true);
  const out = ui.readout();
  const holder = new THREE.Group(); S.scene.add(holder);
  function build() {
    if (mesh) holder.remove(mesh);
    const f = SURF[name], nu = 120, nv = 60, pos = [], col = [], idx = [];
    let kmin = Infinity, kmax = -Infinity;
    const Ks = [];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const u = Math.min(0.999, Math.max(0.001, i / nu)), v = Math.min(0.999, Math.max(0.001, j / nv));
      pos.push(...f(i / nu, j / nv));
      const K = curvature(f, u, v); Ks.push(K); kmin = Math.min(kmin, K); kmax = Math.max(kmax, K);
    }
    const scale = Math.max(Math.abs(kmin), Math.abs(kmax), 1e-6);
    Ks.forEach(K => {
      const t = Math.max(-1, Math.min(1, K / scale)), c = new THREE.Color();
      if (Math.abs(t) < 0.02) c.set(0xffffff);
      else if (t > 0) c.setRGB(1, 1 - t * 0.75, 1 - t * 0.8); else c.setRGB(1 + t * 0.75, 1 + t * 0.5, 1);
      col.push(c.r, c.g, c.b);
    });
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }));
    holder.add(mesh);
    out.set(`${name}\nGaussian curvature K\nmin ≈ ${kmin.toFixed(3)}\nmax ≈ ${kmax.toFixed(3)}\nred: K > 0, blue: K < 0, white: K = 0`);
  }
  build();
  loop((t, dt) => { if (spin.value) holder.rotation.y += dt * 0.3; S.render(); });
}
