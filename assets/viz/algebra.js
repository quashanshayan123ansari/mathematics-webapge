import { canvas2d, loop, plane, drawAxes, plotFn, fmt } from '../lib.js';

// Cubic y = ax³ + bx² + cx + d with real roots marked.
export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  const k = { a: 1, b: 0, c: -3, d: 0 };
  ['a', 'b', 'c', 'd'].forEach(n => ui.slider(n, -5, 5, 0.1, k[n], v => { k[n] = v; }, v => v.toFixed(1)));
  const animate = ui.checkbox('Animate d (watch roots merge)', false);
  const out = ui.readout();
  const view = { cx: 0, cy: 0, scale: 60 };

  loop(t => {
    if (animate.value) k.d = 3 * Math.sin(t * 0.8);
    const f = x => ((k.a * x + k.b) * x + k.c) * x + k.d;
    view.scale = Math.min(size.w, size.h) / 10;
    const P = plane(size, view);
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    drawAxes(ctx, size, P);
    plotFn(ctx, P, f, '#7aa2ff', 3);
    // find roots by sign change + bisection
    const roots = [];
    const x0 = -20, x1 = 20, n = 4000;
    let px = x0, py = f(px);
    for (let i = 1; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, y = f(x);
      if (py === 0) roots.push(px);
      else if (py * y < 0) {
        let lo = px, hi = x;
        for (let j = 0; j < 50; j++) { const m = (lo + hi) / 2; (f(lo) * f(m) <= 0) ? hi = m : lo = m; }
        roots.push((lo + hi) / 2);
      }
      px = x; py = y;
    }
    // double roots (touching) — local minima of |f| near zero
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n, h = (x1 - x0) / n;
      if (Math.abs(f(x)) < 1e-3 && Math.abs(f(x)) <= Math.abs(f(x - h)) && Math.abs(f(x)) <= Math.abs(f(x + h)) && !roots.some(r => Math.abs(r - x) < 0.05)) roots.push(x);
    }
    ctx.fillStyle = '#ff5c7a';
    roots.forEach(r => { ctx.beginPath(); ctx.arc(P.X(r), P.Y(0), 7, 0, 7); ctx.fill(); });
    ctx.fillStyle = '#e8ebf5'; ctx.font = '13px monospace';
    roots.forEach(r => ctx.fillText(fmt(r), P.X(r) + 8, P.Y(0) - 10));
    out.set(`p(x) = ${fmt(k.a, 1)}x³ + ${fmt(k.b, 1)}x² + ${fmt(k.c, 1)}x + ${fmt(k.d, 1)}\nReal roots: ${roots.length}\n${roots.map(r => 'x = ' + fmt(r, 3)).join('\n')}`);
  });
}
