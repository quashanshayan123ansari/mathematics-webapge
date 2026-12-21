import { BRANCHES, CATEGORIES } from './branches.js';

// ---------- branch cards ----------
const cats = document.getElementById('cats');
const search = document.getElementById('search');
let dim = 'all';

function render() {
  const q = search.value.trim().toLowerCase();
  cats.innerHTML = '';
  for (const c of CATEGORIES) {
    const list = BRANCHES.filter(b => b.category === c.id
      && (dim === 'all' || b.dim === dim)
      && (!q || (b.name + ' ' + b.tagline + ' ' + b.about).toLowerCase().includes(q)));
    if (!list.length) continue;
    const sec = document.createElement('section');
    sec.className = 'cat';
    const h = document.createElement('h2');
    h.textContent = c.name;
    const grid = document.createElement('div');
    grid.className = 'grid';
    for (const b of list) {
      const a = document.createElement('a');
      a.className = 'card';
      a.href = `branches/${b.slug}/`;
      a.innerHTML = `<span class="badge d${b.dim[0]}"></span><h3></h3><p></p>`;
      a.querySelector('.badge').textContent = b.dim;
      a.querySelector('h3').textContent = b.name;
      a.querySelector('p').textContent = b.tagline;
      grid.appendChild(a);
    }
    sec.append(h, grid);
    cats.appendChild(sec);
  }
  if (!cats.children.length) cats.innerHTML = '<p style="color:var(--muted);margin-top:30px">No branches match.</p>';
}
search.addEventListener('input', render);
document.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
  ch.classList.add('on');
  dim = ch.dataset.dim;
  render();
}));
render();

// ---------- hero: a rotating tesseract (4D cube) ----------
const cv = document.getElementById('hero');
const ctx = cv.getContext('2d');
const verts = [];
for (let i = 0; i < 16; i++) verts.push([0, 1, 2, 3].map(k => (i >> k & 1) ? 1 : -1));
const edges = [];
for (let i = 0; i < 16; i++) for (let k = 0; k < 4; k++) { const j = i ^ (1 << k); if (i < j) edges.push([i, j]); }
function rot(p, a, b, t) { const c = Math.cos(t), s = Math.sin(t); const x = p[a], y = p[b]; p[a] = c * x - s * y; p[b] = s * x + c * y; }
function frame(ms) {
  const t = ms / 1000;
  const r = cv.getBoundingClientRect();
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (cv.width !== Math.floor(r.width * dpr)) { cv.width = r.width * dpr; cv.height = r.height * dpr; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, r.width, r.height);
  const s = Math.min(r.width, r.height) * 0.42;
  const cx = r.width > 800 ? r.width * 0.78 : r.width * 0.5, cy = r.height / 2;
  const pts = verts.map(v => {
    const p = v.slice();
    rot(p, 0, 3, t * 0.5); rot(p, 1, 2, t * 0.3); rot(p, 0, 2, t * 0.2);
    const w = 1 / (3 - p[3]);
    const q = [p[0] * w, p[1] * w, p[2] * w];
    const z = 1 / (3 - q[2] * 1.5);
    return [cx + q[0] * s * z * 2.2, cy + q[1] * s * z * 2.2, p[3]];
  });
  ctx.lineWidth = 1.5;
  for (const [i, j] of edges) {
    const g = ctx.createLinearGradient(pts[i][0], pts[i][1], pts[j][0], pts[j][1]);
    g.addColorStop(0, pts[i][2] > 0 ? '#c792ff' : '#5ed3a0');
    g.addColorStop(1, pts[j][2] > 0 ? '#c792ff' : '#5ed3a0');
    ctx.strokeStyle = g;
    ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
  }
  ctx.fillStyle = '#e8ebf5';
  for (const p of pts) { ctx.beginPath(); ctx.arc(p[0], p[1], 2.5, 0, 7); ctx.fill(); }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
