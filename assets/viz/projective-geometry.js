import { canvas2d, loop, pointer } from '../lib.js';

// Pascal's theorem on an ellipse, and a perspective (projective) grid with vanishing points.
const lineThrough = (a, b) => [a[1] - b[1], b[0] - a[0], a[0] * b[1] - a[1] * b[0]]; // homogeneous line
const meet = (l, m) => { const x = l[1] * m[2] - l[2] * m[1], y = l[2] * m[0] - l[0] * m[2], w = l[0] * m[1] - l[1] * m[0]; return [x / w, y / w, w]; };

export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let mode = 'Pascal’s theorem';
  ui.select('Scene', ['Pascal’s theorem', 'Perspective grid'], mode, v => { mode = v; });
  const spin = ui.checkbox('Animate points', true);
  const out = ui.readout();
  let angles = [5.8, 2.03, 2.81, 5.04, 4.44, 3.69];
  let horizon = 0.38, vpx = 0.5, tilt = 0.6;
  let drag = -1;
  const E = () => ({ cx: size.w / 2, cy: size.h / 2, a: size.w * 0.3, b: size.h * 0.3 });
  const ptOn = th => { const e = E(); return [e.cx + e.a * Math.cos(th), e.cy + e.b * Math.sin(th)]; };
  canvas.addEventListener('pointerdown', e => {
    const p = pointer(canvas, e);
    if (mode.startsWith('Pascal')) drag = angles.findIndex(a => { const q = ptOn(a); return Math.hypot(q[0] - p.x, q[1] - p.y) < 16; });
    else drag = 99;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (drag < 0) return; const p = pointer(canvas, e);
    if (drag === 99) { horizon = Math.max(0.1, Math.min(0.7, p.y / size.h)); vpx = Math.max(0.1, Math.min(0.9, p.x / size.w)); return; }
    const el = E(); angles[drag] = Math.atan2((p.y - el.cy) / el.b, (p.x - el.cx) / el.a);
  });
  canvas.addEventListener('pointerup', () => { drag = -1; });

  const fullLine = (l, color, w = 1.5, dash) => {
    // draw homogeneous line across the canvas
    ctx.strokeStyle = color; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    if (Math.abs(l[1]) > Math.abs(l[0])) { ctx.moveTo(-2000, -(l[0] * -2000 + l[2]) / l[1]); ctx.lineTo(4000, -(l[0] * 4000 + l[2]) / l[1]); }
    else { ctx.moveTo(-(l[1] * -2000 + l[2]) / l[0], -2000); ctx.lineTo(-(l[1] * 4000 + l[2]) / l[0], 4000); }
    ctx.stroke(); ctx.setLineDash([]);
  };

  loop((t, dt) => {
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    if (mode.startsWith('Pascal')) {
      if (spin.value && drag < 0) angles = angles.map((a, i) => a + dt * 0.05 * Math.sin(t * 0.5 + i * 1.7));
      const e = E();
      ctx.strokeStyle = '#7aa2ff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(e.cx, e.cy, e.a, e.b, 0, 0, 7); ctx.stroke();
      const P = angles.map(ptOn);
      // hexagon P0..P5
      const sides = [0, 1, 2, 3, 4, 5].map(i => lineThrough(P[i], P[(i + 1) % 6]));
      const cols = ['#ff7ab6', '#5ed3a0', '#f5c46b'];
      sides.forEach((l, i) => fullLine(l, cols[i % 3] + '55', 1.2));
      ctx.strokeStyle = '#e8ebf5'; ctx.lineWidth = 2; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); ctx.stroke();
      // opposite sides: (0,3), (1,4), (2,5)
      const X = [meet(sides[0], sides[3]), meet(sides[1], sides[4]), meet(sides[2], sides[5])];
      const pas = lineThrough(X[0], X[2]);
      fullLine(pas, '#ff5c7a', 2.5, [8, 6]);
      X.forEach(x => { if (isFinite(x[0]) && Math.abs(x[0]) < 1e5) { ctx.fillStyle = '#ff5c7a'; ctx.beginPath(); ctx.arc(x[0], x[1], 7, 0, 7); ctx.fill(); } });
      P.forEach((p, i) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 7); ctx.fill(); ctx.fillStyle = '#c3c9dc'; ctx.font = '13px JetBrains Mono'; ctx.fillText('P' + (i + 1), p[0] + 10, p[1] - 10); });
      const dev = Math.abs(pas[0] * X[1][0] + pas[1] * X[1][1] + pas[2]) / Math.hypot(pas[0], pas[1]);
      out.set(`Hexagon P1…P6 inscribed in a conic.\nOpposite sides meet in 3 points.\nDistance of the middle point from\nthe line through the other two:\n${dev < 1e-6 ? '0 (collinear ✓)' : dev.toExponential(2) + ' px'}\n\nPoints may fly off to infinity:\nin projective geometry that is fine.`);
    } else {
      const hy = size.h * horizon, vx = size.w * vpx;
      if (spin.value && drag < 0) tilt = 0.6 + 0.4 * Math.sin(t * 0.3);
      // two-point perspective: floor grid lines converge to VL and VR on the horizon
      const spread = size.w * (0.9 + tilt);
      const VL = [vx - spread, hy], VR = [vx + spread, hy];
      ctx.fillStyle = '#0a1020'; ctx.fillRect(0, hy, size.w, size.h - hy);
      const base = [vx, size.h * 1.6];
      ctx.lineWidth = 1;
      for (let i = -14; i <= 14; i++) {
        const g = [vx + i * 60, size.h * 1.6 + Math.abs(i) * 0];
        ctx.strokeStyle = i % 2 ? '#2d3a66' : '#5b6aa0';
        // lines from points on a far base line to each vanishing point
        ctx.beginPath(); ctx.moveTo(base[0] + i * 120, base[1]); ctx.lineTo(...VL); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(base[0] + i * 120, base[1]); ctx.lineTo(...VR); ctx.stroke();
        void g;
      }
      ctx.strokeStyle = '#ff7ab6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(size.w, hy); ctx.stroke();
      [VL, VR].forEach(v => { if (v[0] > -20 && v[0] < size.w + 20) { ctx.fillStyle = '#f5c46b'; ctx.beginPath(); ctx.arc(v[0], v[1], 7, 0, 7); ctx.fill(); } });
      ctx.fillStyle = '#c3c9dc'; ctx.font = '13px JetBrains Mono'; ctx.fillText('horizon = the line at infinity of the floor', 14, hy - 10);
      out.set(`Parallel lines on the floor meet at\nvanishing points on the horizon.\n\nDrag anywhere to move the horizon\nand the centre of view.\n\nA projective transformation maps\nlines to lines and preserves\ncross-ratios, but not lengths or angles.`);
    }
  });
}
