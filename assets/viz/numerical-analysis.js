import { canvas2d, loop, plane, drawAxes, plotFn, pointer } from '../lib.js';

const FNS = {
  'x³ − 2x − 5': [x => x ** 3 - 2 * x - 5, x => 3 * x * x - 2],
  'cos x − x': [x => Math.cos(x) - x, x => -Math.sin(x) - 1],
  'x³ − 2x + 2 (cycles from 0)': [x => x ** 3 - 2 * x + 2, x => 3 * x * x - 2],
  'arctan x (diverges far out)': [x => Math.atan(x), x => 1 / (1 + x * x)],
  'x² − 2 (√2)': [x => x * x - 2, x => 2 * x],
};
export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let name = 'x³ − 2x − 5', x0 = 3.2, steps = 6;
  ui.select('f(x)', Object.keys(FNS), name, v => { name = v; });
  const xs = ui.slider('Starting point x₀', -4, 4, 0.01, x0, v => { x0 = v; }, v => v.toFixed(2));
  ui.slider('Newton steps', 1, 12, 1, steps, v => { steps = v; });
  const out = ui.readout();
  const view = { cx: 0, cy: 0, scale: 50 };
  let dragging = false;
  canvas.addEventListener('pointerdown', e => { dragging = true; canvas.setPointerCapture(e.pointerId); mv(e); });
  canvas.addEventListener('pointermove', e => dragging && mv(e));
  canvas.addEventListener('pointerup', () => { dragging = false; });
  function mv(e) { const p = pointer(canvas, e); x0 = Math.max(-4, Math.min(4, plane(size, view).toWorld(p.x, p.y).x)); xs.set(x0); }

  loop(t => {
    const [f, df] = FNS[name];
    view.scale = Math.min(size.w / 10, size.h / 8);
    const P = plane(size, view);
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    drawAxes(ctx, size, P);
    plotFn(ctx, P, f, '#7aa2ff', 3);
    let x = x0; const log = [];
    const shown = Math.min(steps, Math.floor(t * 1.5) % (steps + 3) + 1);
    for (let i = 0; i < steps; i++) {
      const y = f(x), s = df(x);
      if (Math.abs(s) < 1e-12) { log.push(`x${i} = ${x.toFixed(10)}  f' = 0, stop`); break; }
      const nx = x - y / s;
      if (i < shown) {
        const a = 1 - i / (steps + 1);
        ctx.strokeStyle = `rgba(255,211,110,${a})`; ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(P.X(x), P.Y(0)); ctx.lineTo(P.X(x), P.Y(y)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(255,122,182,${a})`; ctx.beginPath(); ctx.moveTo(P.X(x), P.Y(y)); ctx.lineTo(P.X(nx), P.Y(0)); ctx.stroke();
        ctx.fillStyle = i ? '#ffd36e' : '#5ed3a0'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(0), i ? 4 : 7, 0, 7); ctx.fill();
      }
      log.push(`x${i} = ${x.toFixed(10)}   |f| = ${Math.abs(y).toExponential(1)}`);
      x = nx;
      if (!isFinite(x)) break;
    }
    log.push(`x${steps} = ${isFinite(x) ? x.toFixed(10) : 'diverged'}`);
    out.set(log.join('\n'));
  });
}
