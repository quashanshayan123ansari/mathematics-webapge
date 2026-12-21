import { THREE, scene3d, loop } from '../lib.js';

// Many 3D random walks / Brownian paths from the origin, with the √t spreading sphere.
export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [16, 12, 18] });
  let walkers = 40, kind = 'Brownian motion', drift = 0;
  ui.select('Process', ['Brownian motion', 'Lattice random walk', 'Lévy flight (heavy tails)'], kind, v => { kind = v; reset(); });
  ui.slider('Walkers', 1, 200, 1, walkers, v => { walkers = v; reset(); });
  ui.slider('Drift (upward)', -0.1, 0.1, 0.005, drift, v => { drift = v; }, v => v.toFixed(3));
  const showSphere = ui.checkbox('Show √(3t) sphere', true);
  ui.buttons([['Restart', () => reset()]]);
  const out = ui.readout();
  const grid = new THREE.GridHelper(30, 30, 0x2d3a66, 0x121828); grid.position.y = -10; S.scene.add(grid);
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshBasicMaterial({ color: 0xc792ff, wireframe: true, transparent: true, opacity: 0.12 })); S.scene.add(sphere);
  const holder = new THREE.Group(); S.scene.add(holder);
  const MAX = 3000;
  let W = [], t = 0;
  function reset() {
    holder.clear(); W = []; t = 0;
    for (let k = 0; k < walkers; k++) {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX * 3), 3)); g.setDrawRange(0, 1);
      const col = new THREE.Color().setHSL(0.55 + 0.35 * k / walkers, 0.8, 0.6);
      const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.7 }));
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), new THREE.MeshBasicMaterial({ color: col }));
      holder.add(line, head);
      W.push({ p: new THREE.Vector3(), n: 1, g, head });
    }
  }
  reset();
  const gauss = () => Math.sqrt(-2 * Math.log(Math.random() + 1e-12)) * Math.cos(2 * Math.PI * Math.random());
  loop(() => {
    if (t < MAX - 1) {
      t++;
      for (const w of W) {
        if (kind === 'Brownian motion') w.p.add(new THREE.Vector3(gauss(), gauss(), gauss()).multiplyScalar(0.2));
        else if (kind === 'Lattice random walk') { const ax = Math.floor(Math.random() * 3), s = Math.random() < 0.5 ? -0.35 : 0.35; w.p.setComponent(ax, w.p.getComponent(ax) + s); }
        else { const r = 0.08 * Math.pow(Math.random() + 1e-6, -1 / 1.5); w.p.add(new THREE.Vector3().randomDirection().multiplyScalar(Math.min(r, 6))); }
        w.p.y += drift;
        w.g.attributes.position.array.set([w.p.x, w.p.y, w.p.z], w.n * 3); w.n++;
        w.g.setDrawRange(0, w.n); w.g.attributes.position.needsUpdate = true; w.head.position.copy(w.p);
      }
    }
    const rms = Math.sqrt(W.reduce((s, w) => s + w.p.lengthSq(), 0) / W.length);
    const theory = kind === 'Brownian motion' ? 0.2 * Math.sqrt(3 * t) : kind === 'Lattice random walk' ? 0.35 * Math.sqrt(t) : NaN;
    sphere.visible = showSphere.value && isFinite(theory); if (isFinite(theory)) sphere.scale.setScalar(Math.max(0.01, theory));
    sphere.position.y = drift * t;
    out.set(`steps t = ${t}\nRMS distance from start: ${rms.toFixed(2)}\n${isFinite(theory) ? `theory σ√(3t):          ${theory.toFixed(2)}` : 'Lévy flights have infinite variance:\nno √t law, rare huge jumps dominate.'}\n\nDistance grows like √t, not t:\nto go twice as far, wait 4× as long.`);
    S.render();
  });
}
