import { canvas2d, loop, pointer } from '../lib.js';

// Poincaré disk: hyperbolic triangle with draggable vertices and a {p,q} background tiling of geodesics.
// Complex helpers
const C = (re, im) => ({ re, im });
const add = (a, b) => C(a.re + b.re, a.im + b.im), sub = (a, b) => C(a.re - b.re, a.im - b.im);
const mul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const conj = a => C(a.re, -a.im), abs = a => Math.hypot(a.re, a.im);
const div = (a, b) => { const d = b.re * b.re + b.im * b.im; return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
// Möbius map sending a to 0: (z − a) / (1 − conj(a) z)
const toOrigin = (z, a) => div(sub(z, a), sub(C(1, 0), mul(conj(a), z)));
const fromOrigin = (z, a) => div(add(z, a), add(C(1, 0), mul(conj(a), z)));

export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  const showFan = ui.checkbox('Show many parallels through C', true);
  const showGrid = ui.checkbox('Show geodesic web', true);
  const out = ui.readout();
  const V = [C(-0.5, -0.35), C(0.55, -0.3), C(0.05, 0.55)];
  let drag = -1;
  const R = () => Math.min(size.w, size.h) * 0.46;
  const toS = z => [size.w / 2 + z.re * R(), size.h / 2 - z.im * R()];
  const toZ = (x, y) => C((x - size.w / 2) / R(), -(y - size.h / 2) / R());

  canvas.addEventListener('pointerdown', e => { const p = pointer(canvas, e); drag = V.findIndex(v => { const s = toS(v); return Math.hypot(s[0] - p.x, s[1] - p.y) < 18; }); canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (drag < 0) return; const p = pointer(canvas, e); let z = toZ(p.x, p.y); const r = abs(z); if (r > 0.97) z = C(z.re / r * 0.97, z.im / r * 0.97); V[drag] = z; });
  canvas.addEventListener('pointerup', () => { drag = -1; });

  // geodesic from a to b: map a to origin, straight segment, map back (sampled).
  function geodesic(a, b, full = false) {
    const bb = toOrigin(b, a);
    const r = abs(bb), dir = C(bb.re / r, bb.im / r);
    const pts = [];
    const t0 = full ? -0.999 : 0, t1 = full ? 0.999 : r, n = 120;
    for (let i = 0; i <= n; i++) {
      const t = t0 + (t1 - t0) * i / n;
      pts.push(fromOrigin(C(dir.re * t, dir.im * t), a));
    }
    return pts;
  }
  function stroke(pts, color, w) {
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath();
    pts.forEach((p, i) => { const s = toS(p); i ? ctx.lineTo(...s) : ctx.moveTo(...s); }); ctx.stroke();
  }
  // hyperbolic angle at vertex a between geodesics to b and c (conformal → angle after moving a to 0)
  function angleAt(a, b, c) {
    const B = toOrigin(b, a), Cc = toOrigin(c, a);
    let d = Math.abs(Math.atan2(B.im, B.re) - Math.atan2(Cc.im, Cc.re));
    return d > Math.PI ? 2 * Math.PI - d : d;
  }

  loop(t => {
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    const cx = size.w / 2, cy = size.h / 2;
    ctx.fillStyle = '#0f1424'; ctx.beginPath(); ctx.arc(cx, cy, R(), 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R(), 0, 7); ctx.clip();
    if (showGrid.value) {
      // web of geodesics: rotate a family of diameters through a moving centre
      for (let k = 0; k < 18; k++) {
        const a = C(0.6 * Math.cos(k * 2.4 + t * 0.05), 0.6 * Math.sin(k * 2.4 + t * 0.05));
        const ang = k * 0.9;
        stroke(geodesic(a, fromOrigin(C(0.5 * Math.cos(ang), 0.5 * Math.sin(ang)), a), true), `hsla(${200 + k * 8},60%,55%,.25)`, 1);
      }
    }
    // the line AB extended, and parallels through C
    stroke(geodesic(V[0], V[1], true), '#7aa2ff88', 2);
    if (showFan.value) {
      const ab = geodesic(V[0], V[1], true);
      const e1 = ab[0], e2 = ab[ab.length - 1];
      // ideal endpoints: geodesics from C to each end are limiting parallels; draw the fan between them
      const P1 = toOrigin(e1, V[2]), P2 = toOrigin(e2, V[2]);
      const a1 = Math.atan2(P1.im, P1.re), a2 = Math.atan2(P2.im, P2.re);
      // AB cuts off a short boundary arc [s, s+L] (L < π) as seen from C. Diameters through C with
      // directions in [s+L, s+π] never meet AB: those are the parallels (the two ends are limiting parallels).
      let span = a2 - a1; if (span < 0) span += 2 * Math.PI;
      const st = span < Math.PI ? a1 : a2, L = span < Math.PI ? span : 2 * Math.PI - span;
      for (let i = 0; i <= 8; i++) {
        const ang = st + L + (Math.PI - L) * i / 8;
        const q = fromOrigin(C(0.9 * Math.cos(ang), 0.9 * Math.sin(ang)), V[2]);
        stroke(geodesic(V[2], q, true), i === 0 || i === 8 ? '#ffd36e' : '#ffd36e55', i === 0 || i === 8 ? 2 : 1.2);
      }
    }
    // triangle
    ctx.fillStyle = 'rgba(255,122,182,.15)';
    const tri = [...geodesic(V[0], V[1]), ...geodesic(V[1], V[2]), ...geodesic(V[2], V[0])];
    ctx.beginPath(); tri.forEach((p, i) => { const s = toS(p); i ? ctx.lineTo(...s) : ctx.moveTo(...s); }); ctx.fill();
    stroke(geodesic(V[0], V[1]), '#ff7ab6', 3); stroke(geodesic(V[1], V[2]), '#ff7ab6', 3); stroke(geodesic(V[2], V[0]), '#ff7ab6', 3);
    ctx.restore();
    ctx.strokeStyle = '#7aa2ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R(), 0, 7); ctx.stroke();
    'ABC'.split('').forEach((l, i) => { const s = toS(V[i]); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s[0], s[1], 8, 0, 7); ctx.fill(); ctx.fillStyle = '#e8ebf5'; ctx.font = 'bold 16px system-ui'; ctx.fillText(l, s[0] + 10, s[1] - 10); });
    const A = angleAt(V[0], V[1], V[2]), B = angleAt(V[1], V[2], V[0]), Cg = angleAt(V[2], V[0], V[1]);
    const deg = x => (x * 180 / Math.PI).toFixed(1) + '°';
    out.set(`∠A = ${deg(A)}\n∠B = ${deg(B)}\n∠C = ${deg(Cg)}\nSum = ${deg(A + B + Cg)}  (< 180°)\nArea = π − sum = ${(Math.PI - A - B - Cg).toFixed(3)}`);
  });
}
