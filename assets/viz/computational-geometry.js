import { canvas2d, loop, pointer } from '../lib.js';

// Voronoi diagram, Delaunay triangulation (Bowyer–Watson) and convex hull (monotone chain).
function delaunay(pts) {
  const big = 1e5, st = [{ x: -big, y: -big }, { x: big * 2, y: -big }, { x: -big, y: big * 2 }];
  const all = [...pts, ...st], n = pts.length;
  let tris = [[n, n + 1, n + 2]];
  const circ = t => {
    const [a, b, c] = t.map(i => all[i]);
    const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
    const ux = ((a.x * a.x + a.y * a.y) * (b.y - c.y) + (b.x * b.x + b.y * b.y) * (c.y - a.y) + (c.x * c.x + c.y * c.y) * (a.y - b.y)) / d;
    const uy = ((a.x * a.x + a.y * a.y) * (c.x - b.x) + (b.x * b.x + b.y * b.y) * (a.x - c.x) + (c.x * c.x + c.y * c.y) * (b.x - a.x)) / d;
    return { x: ux, y: uy, r2: (a.x - ux) ** 2 + (a.y - uy) ** 2 };
  };
  let cc = tris.map(circ);
  for (let i = 0; i < n; i++) {
    const p = all[i], bad = [], keep = [], keepC = [];
    tris.forEach((t, k) => { if ((p.x - cc[k].x) ** 2 + (p.y - cc[k].y) ** 2 < cc[k].r2) bad.push(t); else { keep.push(t); keepC.push(cc[k]); } });
    const edges = new Map();
    bad.forEach(t => [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]].forEach(([u, v]) => { const key = u < v ? u + ',' + v : v + ',' + u; edges.set(key, edges.has(key) ? null : [u, v]); }));
    tris = keep; cc = keepC;
    for (const e of edges.values()) if (e) { const t = [e[0], e[1], i]; tris.push(t); cc.push(circ(t)); }
  }
  return tris.map((t, k) => ({ t, c: cc[k] })).filter(o => o.t.every(i => i < n));
}
function hull(pts) {
  const P = [...pts].sort((a, b) => a.x - b.x || a.y - b.y); if (P.length < 3) return P;
  const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lo = [], up = [];
  for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of P.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let pts = [];
  const seed = n => { pts = Array.from({ length: n }, () => ({ x: Math.random() * size.w, y: Math.random() * size.h, vx: (Math.random() - .5) * 30, vy: (Math.random() - .5) * 30, h: Math.random() })); };
  seed(28);
  const vor = ui.checkbox('Voronoi regions', true);
  const del = ui.checkbox('Delaunay triangulation', true);
  const circ = ui.checkbox('Circumcircles (empty-circle property)', false);
  const hul = ui.checkbox('Convex hull', true);
  const move = ui.checkbox('Points drift', true);
  ui.buttons([['20 points', () => seed(20)], ['60 points', () => seed(60)], ['150 points', () => seed(150)]]);
  const out = ui.readout();
  let drag = null;
  canvas.addEventListener('pointerdown', e => {
    const p = pointer(canvas, e);
    drag = pts.find(q => Math.hypot(q.x - p.x, q.y - p.y) < 12);
    if (!drag) { drag = { x: p.x, y: p.y, vx: 0, vy: 0, h: Math.random() }; pts.push(drag); }
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => { if (drag) { const p = pointer(canvas, e); drag.x = p.x; drag.y = p.y; } });
  canvas.addEventListener('pointerup', () => { drag = null; });
  const off = document.createElement('canvas'), octx = off.getContext('2d');

  loop((t, dt) => {
    if (move.value) pts.forEach(p => { if (p === drag) return; p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < 0 || p.x > size.w) p.vx *= -1; if (p.y < 0 || p.y > size.h) p.vy *= -1; p.x = Math.max(0, Math.min(size.w, p.x)); p.y = Math.max(0, Math.min(size.h, p.y)); });
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    if (vor.value) {
      const s = 4, W = Math.ceil(size.w / s), H = Math.ceil(size.h / s);
      if (off.width !== W || off.height !== H) { off.width = W; off.height = H; }
      const img = octx.createImageData(W, H), d = img.data;
      const cols = pts.map(p => { const h = p.h; return [40 + 60 * Math.sin(h * 6.28) ** 2, 50 + 60 * Math.sin(h * 6.28 + 2) ** 2, 90 + 80 * Math.sin(h * 6.28 + 4) ** 2]; });
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
        const x = i * s, y = j * s; let best = 0, bd = Infinity, sd = Infinity;
        for (let k = 0; k < pts.length; k++) { const dd = (pts[k].x - x) ** 2 + (pts[k].y - y) ** 2; if (dd < bd) { sd = bd; bd = dd; best = k; } else if (dd < sd) sd = dd; }
        const edge = Math.sqrt(sd) - Math.sqrt(bd) < 2.2 * s;
        const c = cols[best] || [0, 0, 0], q = (j * W + i) * 4;
        d[q] = edge ? 200 : c[0] * 0.55; d[q + 1] = edge ? 210 : c[1] * 0.55; d[q + 2] = edge ? 255 : c[2] * 0.6; d[q + 3] = 255;
      }
      octx.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, W * s, H * s);
    }
    const tris = pts.length >= 3 ? delaunay(pts) : [];
    if (circ.value) { ctx.strokeStyle = 'rgba(245,196,107,.18)'; ctx.lineWidth = 1; tris.forEach(o => { ctx.beginPath(); ctx.arc(o.c.x, o.c.y, Math.sqrt(o.c.r2), 0, 7); ctx.stroke(); }); }
    if (del.value) { ctx.strokeStyle = 'rgba(255,122,182,.85)'; ctx.lineWidth = 1.3; ctx.beginPath(); tris.forEach(({ t }) => { const [a, b, c] = t.map(i => pts[i]); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.closePath(); }); ctx.stroke(); }
    const H = hull(pts);
    if (hul.value && H.length > 2) { ctx.strokeStyle = '#5ed3a0'; ctx.lineWidth = 3; ctx.beginPath(); H.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.stroke(); }
    pts.forEach(p => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fill(); });
    const E = tris.length ? (3 * tris.length + H.length) / 2 : 0;
    out.set(`n = ${pts.length} points\nDelaunay triangles: ${tris.length}\n  (= 2n − 2 − h = ${2 * pts.length - 2 - H.length})\nEdges: ${E}\nHull vertices h: ${H.length}\nEuler: V − E + F = ${pts.length} − ${E} + ${tris.length + 1} = ${pts.length - E + tris.length + 1}`);
  });
}
