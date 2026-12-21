import { canvas2d, loop, plane, drawAxes, pointer } from '../lib.js';

// Elliptic curve y² = x³ + ax + b: chord-and-tangent group law, and the same curve over a finite field.
export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let a = -1, b = 1, mode = 'Real numbers', pmod = 97;
  ui.select('Field', ['Real numbers', 'Finite field 𝔽ₚ'], mode, v => { mode = v; });
  ui.slider('a', -3, 3, 0.05, a, v => { a = v; }, v => v.toFixed(2));
  ui.slider('b', -3, 3, 0.05, b, v => { b = v; }, v => v.toFixed(2));
  ui.select('Prime p (finite field)', ['23', '47', '97', '211', '401'], String(pmod), v => { pmod = +v; });
  const out = ui.readout();
  const view = { cx: 0.5, cy: 0, scale: 60 };
  let P = { x: -1.1, up: true }, Q = { x: 0.4, up: true }, drag = null;
  const f = x => x * x * x + a * x + b;
  const yOf = pt => { const v = f(pt.x); return v < 0 ? NaN : (pt.up ? 1 : -1) * Math.sqrt(v); };
  canvas.addEventListener('pointerdown', e => {
    if (mode !== 'Real numbers') return;
    const pp = pointer(canvas, e), Pl = plane(size, view);
    drag = [P, Q].find(pt => Math.hypot(Pl.X(pt.x) - pp.x, Pl.Y(yOf(pt)) - pp.y) < 18) || null;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag) return; const pp = pointer(canvas, e), w = plane(size, view).toWorld(pp.x, pp.y);
    if (f(w.x) >= 0) { drag.x = w.x; drag.up = w.y >= 0; }
  });
  canvas.addEventListener('pointerup', () => { drag = null; });

  loop(() => {
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    const disc = -16 * (4 * a ** 3 + 27 * b ** 2);
    if (mode === 'Real numbers') {
      view.scale = Math.min(size.w / 8, size.h / 7);
      const Pl = plane(size, view);
      drawAxes(ctx, size, Pl);
      // curve: plot both branches by scanning x
      ctx.strokeStyle = '#ff7ab6'; ctx.lineWidth = 3;
      for (const sgn of [1, -1]) {
        ctx.beginPath(); let pen = false;
        for (let i = 0; i <= 1200; i++) { const x = Pl.xMin() + (Pl.xMax() - Pl.xMin()) * i / 1200, v = f(x); if (v < 0) { pen = false; continue; } const y = sgn * Math.sqrt(v); pen ? ctx.lineTo(Pl.X(x), Pl.Y(y)) : ctx.moveTo(Pl.X(x), Pl.Y(y)); pen = true; }
        ctx.stroke();
      }
      // fix points that fell off the curve after a/b change
      [P, Q].forEach(pt => { let k = 0; while (f(pt.x) < 0 && k++ < 400) pt.x += 0.01; });
      const p1 = [P.x, yOf(P)], p2 = [Q.x, yOf(Q)];
      let m;
      if (Math.abs(p1[0] - p2[0]) < 1e-6) { if (Math.abs(p1[1] + p2[1]) < 1e-9) m = Infinity; else m = (3 * p1[0] ** 2 + a) / (2 * p1[1]); }
      else m = (p2[1] - p1[1]) / (p2[0] - p1[0]);
      let txt = `y² = x³ + ${a.toFixed(2)}x + ${b.toFixed(2)}\nΔ = ${disc.toFixed(2)} ${Math.abs(disc) < 1e-9 ? '(singular!)' : ''}\n\nP = (${p1[0].toFixed(3)}, ${p1[1].toFixed(3)})\nQ = (${p2[0].toFixed(3)}, ${p2[1].toFixed(3)})\n`;
      if (isFinite(m)) {
        const x3 = m * m - p1[0] - p2[0], y3 = m * (p1[0] - x3) - p1[1];
        // line
        ctx.strokeStyle = '#f5c46b'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(Pl.X(Pl.xMin()), Pl.Y(p1[1] + m * (Pl.xMin() - p1[0]))); ctx.lineTo(Pl.X(Pl.xMax()), Pl.Y(p1[1] + m * (Pl.xMax() - p1[0]))); ctx.stroke();
        // third intersection (-R) and reflection R = P + Q
        ctx.setLineDash([5, 5]); ctx.strokeStyle = '#5ed3a0'; ctx.beginPath(); ctx.moveTo(Pl.X(x3), Pl.Y(-y3)); ctx.lineTo(Pl.X(x3), Pl.Y(y3)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#8a93ad'; ctx.beginPath(); ctx.arc(Pl.X(x3), Pl.Y(-y3), 6, 0, 7); ctx.fill();
        ctx.fillStyle = '#5ed3a0'; ctx.beginPath(); ctx.arc(Pl.X(x3), Pl.Y(y3), 8, 0, 7); ctx.fill();
        ctx.font = '600 15px Space Grotesk, sans-serif'; ctx.fillText('P + Q', Pl.X(x3) + 12, Pl.Y(y3) + 5);
        ctx.fillStyle = '#8a93ad'; ctx.fillText('−(P + Q)', Pl.X(x3) + 12, Pl.Y(-y3) + 5);
        txt += `P + Q = (${x3.toFixed(3)}, ${y3.toFixed(3)})\nslope λ = ${m.toFixed(3)}`;
      } else txt += 'Q = −P: the line is vertical,\nso P + Q = O (point at infinity).';
      [[p1, 'P'], [p2, 'Q']].forEach(([p, l]) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(Pl.X(p[0]), Pl.Y(p[1]), 8, 0, 7); ctx.fill(); ctx.fillStyle = '#e8ebf5'; ctx.font = '600 16px Space Grotesk'; ctx.fillText(l, Pl.X(p[0]) - 22, Pl.Y(p[1]) - 10); });
      out.set(txt + '\n\nDrag P and Q along the curve.');
    } else {
      const p = pmod, A = ((Math.round(a) % p) + p) % p, Bc = ((Math.round(b) % p) + p) % p;
      const pad = 40, cell = Math.min((size.w - 2 * pad) / p, (size.h - 2 * pad) / p);
      const ox = (size.w - cell * p) / 2, oy = (size.h + cell * p) / 2;
      ctx.strokeStyle = '#141a2c'; ctx.strokeRect(ox, oy - cell * p, cell * p, cell * p);
      const sq = new Map(); for (let y = 0; y < p; y++) { const k = y * y % p; if (!sq.has(k)) sq.set(k, []); sq.get(k).push(y); }
      let count = 1;
      for (let x = 0; x < p; x++) {
        const r = ((x * x % p) * x + A * x + Bc) % p;
        for (const y of sq.get(r) || []) { count++; ctx.fillStyle = `hsl(${330 - 140 * y / p} 80% 65%)`; ctx.beginPath(); ctx.arc(ox + (x + 0.5) * cell, oy - (y + 0.5) * cell, Math.max(1.5, cell * 0.38), 0, 7); ctx.fill(); }
      }
      ctx.strokeStyle = '#ffffff22'; ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.moveTo(ox, oy - cell * p / 2); ctx.lineTo(ox + cell * p, oy - cell * p / 2); ctx.stroke(); ctx.setLineDash([]);
      out.set(`y² ≡ x³ + ${A}x + ${Bc}  (mod ${p})\n(a, b rounded to integers)\n\nPoints including ∞: #E = ${count}\nHasse bound: |#E − (p+1)| ≤ 2√p\n|${count} − ${p + 1}| = ${Math.abs(count - p - 1)} ≤ ${(2 * Math.sqrt(p)).toFixed(1)}\n\nThe points are symmetric about\ny = p/2 (since −y ≡ p − y).\nThis is the setting of elliptic-\ncurve cryptography.`);
    }
  });
}
