import { THREE, scene3d, loop, parametricGeometry } from '../lib.js';

const TAU = Math.PI * 2;
const SURFACES = {
  'Möbius strip': { f: (u, v) => { const a = u * TAU, w = (v - 0.5) * 1.2; return [(2 + w * Math.cos(a / 2)) * Math.cos(a), w * Math.sin(a / 2), (2 + w * Math.cos(a / 2)) * Math.sin(a)]; }, chi: 0, orient: 'No (one side)', edges: 1, genus: '—' },
  'Torus': { f: (u, v) => { const a = u * TAU, b = v * TAU; return [(2 + 0.8 * Math.cos(b)) * Math.cos(a), 0.8 * Math.sin(b), (2 + 0.8 * Math.cos(b)) * Math.sin(a)]; }, chi: 0, orient: 'Yes', edges: 0, genus: 1 },
  'Klein bottle': { f: (u, v) => {
      // classic "bottle" immersion
      const U = u * TAU, V = v * TAU, cu = Math.cos(U), su = Math.sin(U), cv = Math.cos(V), sv = Math.sin(V);
      const r = 4 * (1 - cu / 2);
      let x, y;
      if (U < Math.PI) { x = 6 * cu * (1 + su) + r * cu * cv; y = 16 * su + r * su * cv; }
      else { x = 6 * cu * (1 + su) + r * Math.cos(V + Math.PI); y = 16 * su; }
      const z = r * sv;
      return [x * 0.12, -y * 0.12 + 0.6, z * 0.12];
    }, chi: 0, orient: 'No', edges: 0, genus: '— (non-orientable genus 2)' },
  'Sphere': { f: (u, v) => { const a = u * TAU, b = v * Math.PI; return [2 * Math.sin(b) * Math.cos(a), 2 * Math.cos(b), 2 * Math.sin(b) * Math.sin(a)]; }, chi: 2, orient: 'Yes', edges: 0, genus: 0 },
  'Trefoil knot (tube)': { f: (u, v) => {
      const t = u * TAU, s = v * TAU;
      const p = k => [Math.sin(k) + 2 * Math.sin(2 * k), Math.cos(k) - 2 * Math.cos(2 * k), -Math.sin(3 * k)];
      const c = p(t), d = p(t + 1e-3), T = d.map((x, i) => x - c[i]); const tl = Math.hypot(...T); T.forEach((_, i) => T[i] /= tl);
      let N = [T[1], -T[0], 0.3]; const nl = Math.hypot(...N); N = N.map(x => x / nl);
      const B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]];
      const r = 0.35;
      return c.map((x, i) => (x + r * (Math.cos(s) * N[i] + Math.sin(s) * B[i])) * 0.65);
    }, chi: 0, orient: 'Yes', edges: 0, genus: '1 (a knotted torus)' },
};

export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [0, 3, 6] });
  let mesh, wire, name = 'Möbius strip';
  ui.select('Surface', Object.keys(SURFACES), name, v => { name = v; build(); });
  const wf = ui.checkbox('Show wireframe', false, build);
  const spin = ui.checkbox('Auto-rotate', true);
  const ant = ui.checkbox('Walk an ant along the surface', true);
  const out = ui.readout();
  const antMesh = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffd36e }));
  const holder = new THREE.Group(); S.scene.add(holder); holder.add(antMesh);

  function build() {
    if (mesh) { holder.remove(mesh); holder.remove(wire); }
    const s = SURFACES[name];
    const geo = parametricGeometry(s.f, 200, 40, (u) => new THREE.Color().setHSL(u, 0.65, 0.55));
    mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.05, transparent: name === 'Klein bottle', opacity: name === 'Klein bottle' ? 0.85 : 1 }));
    wire = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x000000, wireframe: true, transparent: true, opacity: wf.value ? 0.25 : 0 }));
    holder.add(mesh, wire);
    out.set(`${name}\nOrientable: ${s.orient}\nBoundary edges: ${s.edges}\nEuler characteristic χ = ${s.chi}\nGenus: ${s.genus}`);
  }
  build();
  loop((t, dt) => {
    if (spin.value) holder.rotation.y += dt * 0.3;
    antMesh.visible = ant.value;
    // Ant walks along the centre line u; for the Möbius strip it takes 2 laps to return, showing one side.
    const u = (t * 0.05) % 1, s = SURFACES[name];
    const p = s.f(u, name === 'Möbius strip' ? 0.5 : 0.25);
    const eps = 1e-3, pu = s.f(u + eps, 0.5), pv = s.f(u, (name === 'Möbius strip' ? 0.5 : 0.25) + eps);
    const du = new THREE.Vector3(...pu).sub(new THREE.Vector3(...p)), dv = new THREE.Vector3(...pv).sub(new THREE.Vector3(...p));
    const n = du.cross(dv).normalize();
    // On the Möbius strip the normal flips after one lap, so the ant ends up on the "other" side = same side.
    const lap = Math.floor(t * 0.05) % 2;
    const side = name === 'Möbius strip' && lap ? -1 : 1;
    antMesh.position.set(...p).addScaledVector(n, 0.1 * side);
    S.render();
  });
}
