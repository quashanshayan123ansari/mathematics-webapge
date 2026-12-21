import { THREE, scene3d, loop } from '../lib.js';

// Torus knots T(p,q) and classic knots as glowing tubes.
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const KNOTS = {
  'Torus knot T(p, q)': null,
  'Unknot': t => [Math.cos(t) * 2, Math.sin(t) * 2, 0],
  'Trefoil (3₁)': t => [Math.sin(t) + 2 * Math.sin(2 * t), Math.cos(t) - 2 * Math.cos(2 * t), -Math.sin(3 * t)],
  'Figure-eight (4₁)': t => [(2 + Math.cos(2 * t)) * Math.cos(3 * t), (2 + Math.cos(2 * t)) * Math.sin(3 * t), Math.sin(4 * t)],
  'Cinquefoil (5₁)': t => { const r = 2 + 0.8 * Math.cos(5 * t); return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.8 * Math.sin(5 * t)]; },
  'Granny-like (8₁₈ style)': t => [Math.cos(t) * (2 + Math.cos(4 * t) * 0.8), Math.sin(t) * (2 + Math.cos(4 * t) * 0.8), Math.sin(4 * t) * 0.8 + Math.cos(3 * t) * 0.3],
};
const INFO = {
  'Unknot': 'Crossing number 0. The trivial knot: a plain circle.',
  'Trefoil (3₁)': 'Crossing number 3. The simplest non-trivial knot; it is chiral (not equal to its mirror image).',
  'Figure-eight (4₁)': 'Crossing number 4. Amphichiral: it can be deformed into its mirror image.',
  'Cinquefoil (5₁)': 'Crossing number 5. Also the torus knot T(2, 5).',
  'Granny-like (8₁₈ style)': 'A highly symmetric closed curve with many crossings.',
};

export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [0, 0, 9] });
  let kind = 'Torus knot T(p, q)', p = 3, q = 5, thick = 0.22;
  ui.select('Knot', Object.keys(KNOTS), kind, v => { kind = v; build(); });
  ui.slider('p (times around the axis)', 1, 9, 1, p, v => { p = v; build(); });
  ui.slider('q (times through the hole)', 1, 12, 1, q, v => { q = v; build(); });
  ui.slider('Tube thickness', 0.05, 0.45, 0.01, thick, v => { thick = v; build(); }, v => v.toFixed(2));
  const showTorus = ui.checkbox('Show the torus it winds around', true, build);
  const spin = ui.checkbox('Auto-rotate', true);
  const out = ui.readout();
  const holder = new THREE.Group(); S.scene.add(holder);
  const pt = new THREE.PointLight(0xffffff, 30, 30); pt.position.set(3, 4, 6); S.scene.add(pt);

  class Curve extends THREE.Curve { constructor(f) { super(); this.f = f; } getPoint(u, target = new THREE.Vector3()) { return target.set(...this.f(u * Math.PI * 2)); } }
  function build() {
    holder.clear();
    let f = KNOTS[kind], info;
    if (!f) {
      const R = 2.2, r = 0.9;
      f = t => [(R + r * Math.cos(q * t)) * Math.cos(p * t), (R + r * Math.cos(q * t)) * Math.sin(p * t), r * Math.sin(q * t)];
      const g = gcd(p, q);
      const cross = Math.min(p * (q - 1), q * (p - 1));
      info = g === 1 ? (p === 1 || q === 1 ? `T(${p},${q}) is the unknot (p or q = 1).` : `T(${p},${q}) is a knot.\nCrossing number = min(p(q−1), q(p−1)) = ${cross}`) : `gcd(p, q) = ${g}: this is a LINK of ${g} separate loops.`;
      if (showTorus.value) holder.add(new THREE.Mesh(new THREE.TorusGeometry(R, r, 32, 100), new THREE.MeshBasicMaterial({ color: 0x7aa2ff, wireframe: true, transparent: true, opacity: 0.06 })));
    } else info = INFO[kind];
    const curve = new Curve(f);
    const geo = new THREE.TubeGeometry(curve, 800, thick, 20, true);
    // colour along the length
    const cols = []; const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) { const seg = Math.floor(i / 21) / 800; const c = new THREE.Color().setHSL(0.55 + 0.45 * seg, 0.75, 0.58); cols.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    holder.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.35 })));
    out.set(info);
  }
  build();
  loop((t, dt) => { if (spin.value) { holder.rotation.y += dt * 0.3; holder.rotation.x = Math.sin(t * 0.2) * 0.4; } S.render(); });
}
