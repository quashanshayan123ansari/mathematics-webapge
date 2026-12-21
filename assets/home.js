import { BRANCHES, CATEGORIES, catById } from './branches.js';
import { chrome, card, reveal } from './chrome.js';
import { THREE } from './lib.js';
import { OrbitControls } from '../vendor/OrbitControls.js';

chrome('./');
document.getElementById('count').textContent = BRANCHES.length;

/* ---------------- stats ---------------- */
const stats = document.getElementById('stats');
const stat = (n, label) => { const d = document.createElement('div'); const b = document.createElement('b'); b.textContent = n; const s = document.createElement('span'); s.textContent = label; d.append(b, s); stats.appendChild(d); return b; };
stat(BRANCHES.length, 'branches of mathematics');
stat(CATEGORIES.length, 'major areas');
const fStat = stat('…', 'key formulas, typeset');
stat(BRANCHES.filter(b => b.dim !== '2D').length, 'live 3D and 4D scenes');
Promise.all(CATEGORIES.map(c => import(`./content/${c.id}.js`).then(m => m.default).catch(() => ({}))))
  .then(all => { let n = 0; all.forEach(o => Object.values(o).forEach(x => { n += (x.formulas || []).length; })); fStat.textContent = n; });

/* ---------------- dimension cards ---------------- */
const DIMS = [
  ['1D', 'The number line', 'Every branch starts with numbers: points on a line, ordered and measured.', 'line'],
  ['2D', 'The plane', `${BRANCHES.filter(b => b.dim === '2D').length} branches drawn as interactive diagrams, graphs and colourings.`, 'plane'],
  ['3D', 'Space', `${BRANCHES.filter(b => b.dim === '3D').length} branches rendered in WebGL that you can orbit and zoom.`, 'cube'],
  ['4D', 'Beyond', `Four-dimensional shapes rotated in 4D and projected as shadows into 3D.`, 'tess'],
];
const dimsEl = document.getElementById('dims');
const minis = [];
DIMS.forEach(([n, t, p, kind]) => {
  const d = document.createElement('div'); d.className = 'dim-card reveal';
  d.innerHTML = '<canvas width="280" height="280"></canvas><div class="n"></div><h3></h3><p></p>';
  d.querySelector('.n').textContent = n; d.querySelector('h3').textContent = t; d.querySelector('p').textContent = p;
  dimsEl.appendChild(d); minis.push([d.querySelector('canvas').getContext('2d'), kind]);
});
const rot = (p, a, b, t) => { const c = Math.cos(t), s = Math.sin(t), x = p[a], y = p[b]; p[a] = c * x - s * y; p[b] = s * x + c * y; };
const cube = []; for (let i = 0; i < 16; i++) cube.push([0, 1, 2, 3].map(k => (i >> k & 1) ? 1 : -1));
const cubeE = []; for (let i = 0; i < 16; i++) for (let k = 0; k < 4; k++) { const j = i ^ (1 << k); if (i < j) cubeE.push([i, j, k]); }
function drawMini(ctx, kind, t) {
  ctx.clearRect(0, 0, 280, 280);
  ctx.lineWidth = 2; ctx.lineCap = 'round';
  if (kind === 'line') {
    ctx.strokeStyle = '#f5c46b'; ctx.beginPath(); ctx.moveTo(30, 140); ctx.lineTo(250, 140); ctx.stroke();
    for (let i = 0; i <= 10; i++) { const x = 30 + i * 22; ctx.beginPath(); ctx.moveTo(x, 134); ctx.lineTo(x, 146); ctx.stroke(); }
    const x = 140 + Math.sin(t) * 100; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, 140, 6, 0, 7); ctx.fill();
  } else if (kind === 'plane') {
    ctx.strokeStyle = '#5ed3a0'; ctx.beginPath(); ctx.arc(90, 140, 55, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#ff7ab6'; ctx.beginPath();
    for (let x = 0; x <= 110; x += 2) { const y = 140 - 55 * Math.sin(t * 1.5 - x / 18); x ? ctx.lineTo(150 + x, y) : ctx.moveTo(150 + x, y); } ctx.stroke();
    const px = 90 + 55 * Math.cos(t * 1.5), py = 140 - 55 * Math.sin(t * 1.5);
    ctx.setLineDash([3, 4]); ctx.strokeStyle = '#ffffff55'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(150, py); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px, py, 5, 0, 7); ctx.fill();
  } else {
    const four = kind === 'tess';
    const pts = cube.filter(v => four || v[3] === 1).map(v0 => {
      const p = v0.slice(); if (!four) p[3] = 0;
      if (four) { rot(p, 0, 3, t * 0.6); rot(p, 2, 3, t * 0.4); }
      rot(p, 0, 2, t * 0.5); rot(p, 1, 2, 0.5);
      const w = four ? 1.6 / (2.6 - p[3]) : 0.75; const z = 3 / (4 - p[2] * w);
      return [140 + p[0] * w * z * 60, 140 + p[1] * w * z * 60, p[3]];
    });
    const idx = four ? [...Array(16).keys()] : cube.map((v, i) => v[3] === 1 ? i : -1).filter(i => i >= 0);
    ctx.strokeStyle = four ? '#c792ff' : '#7aa2ff';
    for (const [a, b] of cubeE) { const ia = idx.indexOf(a), ib = idx.indexOf(b); if (ia < 0 || ib < 0) continue; ctx.globalAlpha = four ? 0.45 + 0.4 * ((pts[ia][2] + pts[ib][2]) / 4 + 0.5) : 0.9; ctx.beginPath(); ctx.moveTo(pts[ia][0], pts[ia][1]); ctx.lineTo(pts[ib][0], pts[ib][1]); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
}

/* ---------------- cards ---------------- */
const cats = document.getElementById('cats');
const search = document.getElementById('search');
let dim = 'all';
function render() {
  const q = search.value.trim().toLowerCase();
  cats.innerHTML = '';
  for (const c of CATEGORIES) {
    const list = BRANCHES.filter(b => b.category === c.id && (dim === 'all' || b.dim === dim) && (!q || (b.name + ' ' + b.tagline + ' ' + c.name).toLowerCase().includes(q)));
    if (!list.length) continue;
    const sec = document.createElement('section'); sec.className = 'cat-block'; sec.id = 'cat-' + c.id;
    const head = document.createElement('div'); head.className = 'cat-head'; head.style.setProperty('--c', c.color);
    const h = document.createElement('h3'); h.textContent = c.name; const s = document.createElement('span'); s.textContent = c.blurb;
    head.append(document.createElement('i'), h, s);
    const grid = document.createElement('div'); grid.className = 'grid';
    list.forEach(b => grid.appendChild(card(b, './')));
    sec.append(head, grid); cats.appendChild(sec);
  }
  if (!cats.children.length) cats.innerHTML = '<p class="empty">No branches match that search.</p>';
}
search.addEventListener('input', render);
document.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(x => x.classList.remove('on')); ch.classList.add('on'); dim = ch.dataset.dim; render();
}));
render();
if (location.hash.startsWith('#cat-')) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 50);
reveal();

/* ---------------- constellation: the map of mathematics ---------------- */
const host = document.getElementById('constellation');
const labels = document.getElementById('labels');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
host.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
camera.position.set(0, 2, 23);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true; controls.autoRotate = true; controls.autoRotateSpeed = 0.45;
const world = new THREE.Group(); scene.add(world);

// seeded random for a stable layout
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const catDir = {}; CATEGORIES.forEach((c, i) => {
  const phi = Math.acos(1 - 2 * (i + 0.5) / CATEGORIES.length), th = Math.PI * (1 + Math.sqrt(5)) * i;
  catDir[c.id] = new THREE.Vector3(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)).multiplyScalar(4.6);
});
const nodes = BRANCHES.map(b => ({ b, p: catDir[b.category].clone().add(new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).multiplyScalar(3)), v: new THREE.Vector3() }));
const idx = Object.fromEntries(nodes.map((n, i) => [n.b.slug, i]));
const edges = []; const seen = new Set();
nodes.forEach((n, i) => (n.b.related || []).forEach(r => { const j = idx[r]; if (j == null) return; const k = Math.min(i, j) + ':' + Math.max(i, j); if (!seen.has(k)) { seen.add(k); edges.push([i, j]); } }));
for (let it = 0; it < 400; it++) {
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    const d = nodes[i].p.clone().sub(nodes[j].p), l2 = Math.max(d.lengthSq(), 0.05);
    d.multiplyScalar(0.6 / l2); nodes[i].v.add(d); nodes[j].v.sub(d);
  }
  for (const [i, j] of edges) { const d = nodes[j].p.clone().sub(nodes[i].p); const l = d.length(); d.multiplyScalar((l - 2.4) * 0.012 / l); nodes[i].v.add(d); nodes[j].v.sub(d); }
  nodes.forEach(n => { n.v.add(catDir[n.b.category].clone().sub(n.p).multiplyScalar(0.01)); n.v.multiplyScalar(0.8); n.p.add(n.v); });
}

// normalise the layout to a sphere of radius ~6.5
{ const c = new THREE.Vector3(); nodes.forEach(n => c.add(n.p)); c.multiplyScalar(1 / nodes.length);
  let r = 0; nodes.forEach(n => { n.p.sub(c); r = Math.max(r, n.p.length()); }); nodes.forEach(n => n.p.multiplyScalar(8 / r)); }

// glow sprite texture
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,.85)'); r.addColorStop(0.35, 'rgba(255,255,255,.25)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
nodes.forEach(n => {
  const col = new THREE.Color(catById[n.b.category].color);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  const base = n.b.dim === '4D' ? 2 : n.b.dim === '3D' ? 1.6 : 1.35;
  s.scale.setScalar(base); n.base = base; n.sprite = s; s.position.copy(n.p); world.add(s);
  const a = document.createElement('a'); a.href = `branches/${n.b.slug}/`; a.textContent = n.b.name; labels.appendChild(a); n.label = a;
  a.addEventListener('mouseenter', () => { hover = n; }); a.addEventListener('mouseleave', () => { if (hover === n) hover = null; });
});
const epos = new Float32Array(edges.length * 6), ecol = new Float32Array(edges.length * 6);
edges.forEach(([i, j], k) => {
  epos.set([...nodes[i].p.toArray(), ...nodes[j].p.toArray()], k * 6);
  const a = new THREE.Color(catById[nodes[i].b.category].color), b = new THREE.Color(catById[nodes[j].b.category].color);
  ecol.set([a.r, a.g, a.b, b.r, b.g, b.b], k * 6);
});
const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.BufferAttribute(epos, 3)); eg.setAttribute('color', new THREE.BufferAttribute(ecol, 3));
const edgeMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false });
world.add(new THREE.LineSegments(eg, edgeMat));
const hiGeo = new THREE.BufferGeometry(); hiGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(24 * 6), 3));
const hiLines = new THREE.LineSegments(hiGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })); world.add(hiLines);
// starfield
const starPos = new Float32Array(1500 * 3); for (let i = 0; i < 1500; i++) { const v = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(40 + rnd() * 40); starPos.set(v.toArray(), i * 3); }
const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x8090c0, size: 0.12, transparent: true, opacity: 0.7 })));
// wireframe sphere shell
const shell = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(10, 2)), new THREE.LineBasicMaterial({ color: 0x7aa2ff, transparent: true, opacity: 0.045 }));
world.add(shell);

let hover = null, W = 1, H = 1;
const mouse = new THREE.Vector2(-9, -9);
renderer.domElement.addEventListener('pointermove', e => { const r = renderer.domElement.getBoundingClientRect(); mouse.set(e.clientX - r.left, e.clientY - r.top); });
renderer.domElement.addEventListener('pointerleave', () => mouse.set(-9, -9));
let downAt = null;
renderer.domElement.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', e => { if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 5 && hover) location.href = `branches/${hover.b.slug}/`; });
function resize() {
  const r = host.getBoundingClientRect(); W = r.width; H = r.height;
  renderer.setSize(W, H, false); camera.aspect = W / H;
  world.position.x = W > 900 ? 4.8 : 0; world.position.y = W > 900 ? 0 : 3.5;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(host); resize();

const v = new THREE.Vector3();
let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
function frame(ms) {
  requestAnimationFrame(frame);
  const t = ms / 1000;
  minis.forEach(([ctx, kind]) => drawMini(ctx, kind, t));
  if (!visible) return;
  controls.autoRotate = !hover;
  controls.update();
  world.updateMatrixWorld();
  // project, find hover by proximity
  let best = null, bestD = 18;
  const proj = nodes.map(n => { v.copy(n.p).applyMatrix4(world.matrixWorld); const depth = v.distanceTo(camera.position); v.project(camera); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; const d = Math.hypot(x - mouse.x, y - mouse.y); if (d < bestD && v.z < 1) { bestD = d; best = n; } return { x, y, depth, front: v.z < 1 }; });
  if (mouse.x > 0) hover = best || (hover && hover.label.matches(':hover') ? hover : null);
  renderer.domElement.style.cursor = hover ? 'pointer' : 'grab';
  const nb = new Set(); if (hover) { nb.add(hover); edges.forEach(([i, j]) => { if (nodes[i] === hover) nb.add(nodes[j]); if (nodes[j] === hover) nb.add(nodes[i]); }); }
  const dmin = 14, dmax = 28;
  nodes.forEach((n, k) => {
    const p = proj[k], near = 1 - Math.min(1, Math.max(0, (p.depth - dmin) / (dmax - dmin)));
    const pulse = 1 + 0.08 * Math.sin(t * 2 + k);
    n.sprite.scale.setScalar(n.base * pulse * (hover === n ? 1.9 : nb.has(n) ? 1.3 : 1));
    n.sprite.material.opacity = hover && !nb.has(n) ? 0.25 : 1;
    n.label.style.left = p.x + 'px'; n.label.style.top = p.y + 'px';
    n.label.style.opacity = hover ? (nb.has(n) ? 1 : 0.08) : Math.max(0.1, Math.min(1, near * 1.8 - 0.3)).toFixed(2);
    n.label.classList.toggle('hot', hover === n);
    n.label.style.display = p.front ? '' : 'none';
  });
  edgeMat.opacity = hover ? 0.08 : 0.22;
  const hp = hiGeo.attributes.position.array; let m = 0;
  if (hover) edges.forEach(([i, j]) => { if ((nodes[i] === hover || nodes[j] === hover) && m < 24) { hp.set([...nodes[i].p.toArray(), ...nodes[j].p.toArray()], m * 6); m++; } });
  hiGeo.setDrawRange(0, m * 2); hiGeo.attributes.position.needsUpdate = true;
  shell.rotation.y = t * 0.02;
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
