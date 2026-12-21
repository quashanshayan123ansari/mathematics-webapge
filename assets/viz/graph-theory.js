import { THREE, scene3d, loop } from '../lib.js';

// Force-directed 3D layout of famous graphs.
function cycle(n) { return { n, e: Array.from({ length: n }, (_, i) => [i, (i + 1) % n]) }; }
function complete(n) { const e = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) e.push([i, j]); return { n, e }; }
function petersen() { const e = []; for (let i = 0; i < 5; i++) { e.push([i, (i + 1) % 5], [i, i + 5], [5 + i, 5 + (i + 2) % 5]); } return { n: 10, e }; }
function hypercube(d) { const n = 1 << d, e = []; for (let i = 0; i < n; i++) for (let k = 0; k < d; k++) { const j = i ^ (1 << k); if (i < j) e.push([i, j]); } return { n, e }; }
function grid(a, b) { const e = []; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const v = i * b + j; if (j + 1 < b) e.push([v, v + 1]); if (i + 1 < a) e.push([v, v + b]); } return { n: a * b, e }; }
function torusGrid(a, b) { const e = []; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const v = i * b + j; e.push([v, i * b + (j + 1) % b], [v, ((i + 1) % a) * b + j]); } return { n: a * b, e }; }
function bipartite(a, b) { const e = []; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) e.push([i, a + j]); return { n: a + b, e }; }
function tree(depth) { const e = []; let n = 1; const go = (v, d) => { if (d === depth) return; for (let k = 0; k < 2; k++) { const c = n++; e.push([v, c]); go(c, d + 1); } }; go(0, 0); return { n, e }; }
function dodeca() { const g = new THREE.DodecahedronGeometry(1); const p = g.attributes.position, keys = [], idx = []; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(3)).join(); let j = keys.indexOf(k); if (j < 0) { keys.push(k); j = keys.length - 1; } idx.push(j); } const set = new Set(); const eg = new THREE.EdgesGeometry(g).attributes.position; const find = (x, y, z) => keys.indexOf([x, y, z].map(v => v.toFixed(3)).join()); for (let i = 0; i < eg.count; i += 2) { const a = find(eg.getX(i), eg.getY(i), eg.getZ(i)), b = find(eg.getX(i + 1), eg.getY(i + 1), eg.getZ(i + 1)); set.add([Math.min(a, b), Math.max(a, b)].join()); } return { n: keys.length, e: [...set].map(s => s.split(',').map(Number)) }; }

const GRAPHS = {
  'Petersen graph': petersen, 'Complete graph K₇': () => complete(7), '4D hypercube graph Q₄': () => hypercube(4),
  'Complete bipartite K₃,₃': () => bipartite(3, 3), 'Torus grid 8×8': () => torusGrid(8, 8), 'Grid 6×6': () => grid(6, 6),
  'Binary tree': () => tree(5), 'Dodecahedron graph': dodeca, 'Cycle C₁₂': () => cycle(12),
};

export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [0, 0, 9] });
  let name = 'Petersen graph', G, pos, vel, nodes, edgeGeo;
  ui.select('Graph', Object.keys(GRAPHS), name, v => { name = v; build(); });
  const colorize = ui.checkbox('Greedy vertex colouring', true, () => paint());
  ui.buttons([['Shake', () => pos.forEach(p => p.add(new THREE.Vector3().randomDirection().multiplyScalar(2))) ]]);
  const out = ui.readout();
  const holder = new THREE.Group(); S.scene.add(holder);
  const palette = [0x7aa2ff, 0xff7ab6, 0x5ed3a0, 0xffd36e, 0xc792ff, 0xff9f5a, 0x6ee7ff];

  function paint() {
    const adj = Array.from({ length: G.n }, () => []);
    G.e.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    const col = new Array(G.n).fill(-1);
    const order = [...Array(G.n).keys()].sort((a, b) => adj[b].length - adj[a].length);
    for (const v of order) { const used = new Set(adj[v].map(u => col[u])); let c = 0; while (used.has(c)) c++; col[v] = c; }
    nodes.forEach((m, i) => m.material.color.setHex(colorize.value ? palette[col[i] % palette.length] : 0xe8ebf5));
    const degs = adj.map(a => a.length), odd = degs.filter(d => d % 2).length;
    out.set(`${name}\nVertices: ${G.n}, edges: ${G.e.length}\nSum of degrees: ${degs.reduce((a, b) => a + b, 0)} = 2 × ${G.e.length}\nOdd-degree vertices: ${odd} → Euler ${odd === 0 ? 'circuit exists' : odd === 2 ? 'path exists' : 'path impossible'}\nGreedy colours used: ${Math.max(...col) + 1}`);
  }
  function build() {
    holder.clear();
    G = GRAPHS[name]();
    pos = Array.from({ length: G.n }, () => new THREE.Vector3().randomDirection().multiplyScalar(2));
    vel = pos.map(() => new THREE.Vector3());
    const sg = new THREE.SphereGeometry(0.14, 20, 20);
    nodes = pos.map(() => { const m = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 })); holder.add(m); return m; });
    edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(G.e.length * 6), 3));
    holder.add(new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: 0x5b6aa0 })));
    paint();
  }
  build();
  const tmp = new THREE.Vector3();
  loop((t, dt) => {
    // forces
    const k = 1.1;
    for (let i = 0; i < G.n; i++) for (let j = i + 1; j < G.n; j++) {
      tmp.subVectors(pos[i], pos[j]); const d2 = Math.max(tmp.lengthSq(), 0.01);
      tmp.multiplyScalar(0.8 / d2 * 0.02); vel[i].add(tmp); vel[j].sub(tmp);
    }
    for (const [a, b] of G.e) {
      tmp.subVectors(pos[b], pos[a]); const d = tmp.length(); tmp.multiplyScalar((d - k) * 0.02 / (d || 1));
      vel[a].add(tmp); vel[b].sub(tmp);
    }
    for (let i = 0; i < G.n; i++) { vel[i].addScaledVector(pos[i], -0.002); vel[i].multiplyScalar(0.85); pos[i].add(vel[i]); nodes[i].position.copy(pos[i]); }
    const arr = edgeGeo.attributes.position.array;
    G.e.forEach(([a, b], i) => { arr.set([pos[a].x, pos[a].y, pos[a].z, pos[b].x, pos[b].y, pos[b].z], i * 6); });
    edgeGeo.attributes.position.needsUpdate = true;
    holder.rotation.y += dt * 0.15;
    S.render();
  });
}
