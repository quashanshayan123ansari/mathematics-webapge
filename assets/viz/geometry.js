import { THREE, scene3d, loop } from '../lib.js';

// The five Platonic solids with V − E + F readout.
const SOLIDS = {
  Tetrahedron: () => new THREE.TetrahedronGeometry(1.6),
  Cube: () => new THREE.BoxGeometry(2, 2, 2),
  Octahedron: () => new THREE.OctahedronGeometry(1.7),
  Dodecahedron: () => new THREE.DodecahedronGeometry(1.6),
  Icosahedron: () => new THREE.IcosahedronGeometry(1.7),
};
const COUNTS = { Tetrahedron: [4, 6, 4, 'triangles'], Cube: [8, 12, 6, 'squares'], Octahedron: [6, 12, 8, 'triangles'], Dodecahedron: [20, 30, 12, 'pentagons'], Icosahedron: [12, 30, 20, 'triangles'] };
const DUAL = { Tetrahedron: 'Tetrahedron', Cube: 'Octahedron', Octahedron: 'Cube', Dodecahedron: 'Icosahedron', Icosahedron: 'Dodecahedron' };

export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [3.5, 2.5, 4.5] });
  let group = new THREE.Group();
  S.scene.add(group);
  let name = 'Dodecahedron';
  ui.select('Solid', Object.keys(SOLIDS), name, v => { name = v; build(); });
  const showDual = ui.checkbox('Show dual (inside)', false, build);
  const spin = ui.checkbox('Auto-rotate', true);
  const out = ui.readout();

  function solid(n, scale, color, opacity) {
    const g = new THREE.Group();
    const geo = SOLIDS[n]();
    geo.scale(scale, scale, scale);
    g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, flatShading: true, transparent: opacity < 1, opacity, metalness: 0.1, roughness: 0.45, side: THREE.DoubleSide })));
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0xffffff })));
    const pos = geo.attributes.position, seen = new Set();
    const dotGeo = new THREE.SphereGeometry(0.05 * scale + 0.02, 12, 12), dotMat = new THREE.MeshBasicMaterial({ color: 0xffd36e });
    for (let i = 0; i < pos.count; i++) {
      const key = [pos.getX(i), pos.getY(i), pos.getZ(i)].map(v => v.toFixed(3)).join();
      if (seen.has(key)) continue; seen.add(key);
      const m = new THREE.Mesh(dotGeo, dotMat); m.position.set(pos.getX(i), pos.getY(i), pos.getZ(i)); g.add(m);
    }
    return g;
  }
  function build() {
    S.scene.remove(group);
    group = new THREE.Group();
    group.add(solid(name, 1, 0x7aa2ff, showDual.value ? 0.35 : 0.9));
    if (showDual.value) group.add(solid(DUAL[name], 0.55, 0xff7ab6, 1));
    S.scene.add(group);
    const [V, E, F, faces] = COUNTS[name];
    out.set(`${name}\nFaces: ${F} ${faces}\nV − E + F = ${V} − ${E} + ${F} = ${V - E + F}\nDual: ${DUAL[name]}`);
  }
  build();
  loop((t, dt) => { if (spin.value) { group.rotation.y += dt * 0.4; group.rotation.x += dt * 0.15; } S.render(); });
}
