import { canvas2d, loop, plane, drawAxes, plotFn, fmt, pointer } from '../lib.js';

// Tangent line (derivative) and Riemann sum (integral).
const FNS = {
  'sin(x) + 0.3x': [x => Math.sin(x) + 0.3 * x, x => Math.cos(x) + 0.3],
  'x² / 4': [x => x * x / 4, x => x / 2],
  '0.1x³ − x': [x => 0.1 * x ** 3 - x, x => 0.3 * x * x - 1],
  'eˣ / 5': [x => Math.exp(x) / 5, x => Math.exp(x) / 5],
  '2 / (1 + x²)': [x => 2 / (1 + x * x), x => -4 * x / (1 + x * x) ** 2],
};
export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let fname = 'sin(x) + 0.3x', x0 = 1, n = 8, a = -2, b = 3, rule = 'Midpoint';
  ui.select('Function', Object.keys(FNS), fname, v => { fname = v; });
  const xs = ui.slider('Tangent point x', -5, 5, 0.01, x0, v => { x0 = v; }, v => v.toFixed(2));
  ui.slider('Rectangles n', 1, 200, 1, n, v => { n = v; });
  ui.select('Rule', ['Left', 'Midpoint', 'Right', 'Trapezoid'], rule, v => { rule = v; });
  ui.slider('Lower bound a', -5, 5, 0.1, a, v => { a = v; }, v => v.toFixed(1));
  ui.slider('Upper bound b', -5, 5, 0.1, b, v => { b = v; }, v => v.toFixed(1));
  const showSecant = ui.checkbox('Show secant line (h → 0)', true);
  const out = ui.readout();
  const view = { cx: 0, cy: 1, scale: 50 };
  let dragging = false;
  canvas.addEventListener('pointerdown', e => { dragging = true; canvas.setPointerCapture(e.pointerId); move(e); });
  canvas.addEventListener('pointermove', e => dragging && move(e));
  canvas.addEventListener('pointerup', () => { dragging = false; });
  function move(e) { const p = pointer(canvas, e); x0 = Math.max(-5, Math.min(5, plane(size, view).toWorld(p.x, p.y).x)); xs.set(x0); }

  loop(t => {
    const [f, df] = FNS[fname];
    view.scale = Math.min(size.w / 12, size.h / 7);
    const P = plane(size, view);
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    drawAxes(ctx, size, P);
    // Riemann sum
    const lo = Math.min(a, b), hi = Math.max(a, b), dx = (hi - lo) / n;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const L = lo + i * dx, R = L + dx;
      if (rule === 'Trapezoid') {
        const yl = f(L), yr = f(R); sum += (yl + yr) / 2 * dx;
        ctx.fillStyle = (yl + yr) >= 0 ? 'rgba(94,211,160,.35)' : 'rgba(255,92,122,.35)';
        ctx.beginPath(); ctx.moveTo(P.X(L), P.Y(0)); ctx.lineTo(P.X(L), P.Y(yl)); ctx.lineTo(P.X(R), P.Y(yr)); ctx.lineTo(P.X(R), P.Y(0)); ctx.fill();
      } else {
        const xs2 = rule === 'Left' ? L : rule === 'Right' ? R : (L + R) / 2, y = f(xs2); sum += y * dx;
        ctx.fillStyle = y >= 0 ? 'rgba(94,211,160,.35)' : 'rgba(255,92,122,.35)';
        ctx.fillRect(P.X(L), Math.min(P.Y(0), P.Y(y)), P.X(R) - P.X(L), Math.abs(P.Y(y) - P.Y(0)));
        if (n <= 60) { ctx.strokeStyle = '#5ed3a0'; ctx.lineWidth = 1; ctx.strokeRect(P.X(L), Math.min(P.Y(0), P.Y(y)), P.X(R) - P.X(L), Math.abs(P.Y(y) - P.Y(0))); }
      }
    }
    // exact integral via fine Simpson
    let exact = 0; const m = 2000, hh = (hi - lo) / m;
    for (let i = 0; i <= m; i++) exact += f(lo + i * hh) * (i === 0 || i === m ? 1 : i % 2 ? 4 : 2);
    exact *= hh / 3;
    plotFn(ctx, P, f, '#7aa2ff', 3);
    // tangent
    const y0 = f(x0), s = df(x0);
    plotFn(ctx, P, x => y0 + s * (x - x0), '#ffd36e', 2);
    if (showSecant.value) {
      const h = 2 * (0.5 + 0.5 * Math.cos(t * 0.8)) + 0.02;
      const s2 = (f(x0 + h) - y0) / h;
      ctx.setLineDash([6, 6]); plotFn(ctx, P, x => y0 + s2 * (x - x0), '#ff7ab6', 1.5); ctx.setLineDash([]);
      ctx.fillStyle = '#ff7ab6'; ctx.beginPath(); ctx.arc(P.X(x0 + h), P.Y(f(x0 + h)), 5, 0, 7); ctx.fill();
    }
    ctx.fillStyle = '#ffd36e'; ctx.beginPath(); ctx.arc(P.X(x0), P.Y(y0), 7, 0, 7); ctx.fill();
    out.set(`f'(${fmt(x0)}) = ${fmt(s, 4)}\n\n${rule} sum (n=${n}) = ${fmt(sum, 4)}\n∫ f dx from ${fmt(lo, 1)} to ${fmt(hi, 1)} = ${fmt(exact, 4)}\nError = ${(sum - exact).toExponential(2)}`);
  });
}
