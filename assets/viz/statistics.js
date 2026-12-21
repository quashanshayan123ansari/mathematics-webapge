import { canvas2d, loop, plane, drawAxes, pointer } from '../lib.js';

// Least-squares regression with draggable points and visible squared residuals.
export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let pts = [];
  const randomize = () => { pts = Array.from({ length: 14 }, () => { const x = Math.random() * 8 - 4; return { x, y: 0.6 * x + 0.5 + (Math.random() - 0.5) * 2.5 }; }); };
  randomize();
  const squares = ui.checkbox('Show squared residuals', true);
  const manual = ui.checkbox('Try your own line instead', false);
  let m = 0, b = 0;
  ui.slider('Your slope m', -3, 3, 0.01, m, v => { m = v; }, v => v.toFixed(2));
  ui.slider('Your intercept b', -4, 4, 0.01, b, v => { b = v; }, v => v.toFixed(2));
  ui.buttons([['New random data', randomize], ['Clear', () => { pts = []; }]]);
  const out = ui.readout();
  const view = { cx: 0, cy: 0, scale: 50 };
  let drag = null;
  canvas.addEventListener('pointerdown', e => {
    const p = pointer(canvas, e), P = plane(size, view);
    drag = pts.find(q => Math.hypot(P.X(q.x) - p.x, P.Y(q.y) - p.y) < 12);
    if (!drag) { const w = P.toWorld(p.x, p.y); drag = { x: w.x, y: w.y }; pts.push(drag); }
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => { if (!drag) return; const p = pointer(canvas, e), w = plane(size, view).toWorld(p.x, p.y); drag.x = w.x; drag.y = w.y; });
  canvas.addEventListener('pointerup', () => { drag = null; });

  loop(() => {
    view.scale = Math.min(size.w / 11, size.h / 8);
    const P = plane(size, view);
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    drawAxes(ctx, size, P);
    const n = pts.length;
    let fm = 0, fb = 0, r = 0;
    if (n >= 2) {
      const mx = pts.reduce((s, p) => s + p.x, 0) / n, my = pts.reduce((s, p) => s + p.y, 0) / n;
      let sxy = 0, sxx = 0, syy = 0; pts.forEach(p => { sxy += (p.x - mx) * (p.y - my); sxx += (p.x - mx) ** 2; syy += (p.y - my) ** 2; });
      fm = sxx ? sxy / sxx : 0; fb = my - fm * mx; r = sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
    }
    const lm = manual.value ? m : fm, lb = manual.value ? b : fb;
    let sse = 0, bestSse = 0;
    pts.forEach(p => {
      const yhat = lm * p.x + lb, res = p.y - yhat; sse += res * res; bestSse += (p.y - fm * p.x - fb) ** 2;
      if (squares.value) {
        const s = Math.abs(P.Y(p.y) - P.Y(yhat));
        ctx.fillStyle = 'rgba(255,122,182,.15)'; ctx.strokeStyle = 'rgba(255,122,182,.5)';
        ctx.fillRect(P.X(p.x), Math.min(P.Y(p.y), P.Y(yhat)), s, s); ctx.strokeRect(P.X(p.x), Math.min(P.Y(p.y), P.Y(yhat)), s, s);
      }
      ctx.strokeStyle = '#ff7ab6'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(p.x), P.Y(p.y)); ctx.lineTo(P.X(p.x), P.Y(yhat)); ctx.stroke();
    });
    ctx.strokeStyle = manual.value ? '#ffd36e' : '#5ed3a0'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(P.X(P.xMin()), P.Y(lm * P.xMin() + lb)); ctx.lineTo(P.X(P.xMax()), P.Y(lm * P.xMax() + lb)); ctx.stroke();
    if (manual.value && n >= 2) { ctx.setLineDash([5, 5]); ctx.strokeStyle = '#5ed3a088'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(P.xMin()), P.Y(fm * P.xMin() + fb)); ctx.lineTo(P.X(P.xMax()), P.Y(fm * P.xMax() + fb)); ctx.stroke(); ctx.setLineDash([]); }
    pts.forEach(p => { ctx.fillStyle = '#7aa2ff'; ctx.beginPath(); ctx.arc(P.X(p.x), P.Y(p.y), 6, 0, 7); ctx.fill(); });
    out.set(`n = ${n}\nBest fit: y = ${fm.toFixed(3)}x + ${fb.toFixed(3)}\nr = ${r.toFixed(3)}, r² = ${(r * r).toFixed(3)}\n${manual.value ? 'Your line' : 'Best line'} SSE = ${sse.toFixed(3)}\nMinimum SSE = ${bestSse.toFixed(3)}`);
  });
}
