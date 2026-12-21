import { canvas2d, loop, plane, pointer } from '../lib.js';

const FIELDS = {
  'Rotation (curl, no divergence)': [(x, y) => [-y, x], () => 0, () => 2],
  'Source (divergence, no curl)': [(x, y) => [x, y], () => 2, () => 0],
  'Sink': [(x, y) => [-x, -y], () => -2, () => 0],
  'Saddle': [(x, y) => [x, -y], () => 0, () => 0],
  'Vortex + drift': [(x, y) => { const r2 = x * x + y * y + 0.3; return [-y / r2 * 3 + 0.5, x / r2 * 3]; }, null, null],
  'Shear flow': [(x, y) => [y, 0], () => 0, () => -1],
  'Dipole': [(x, y) => { const f = (px) => { const dx = x - px, dy = y, r3 = (dx * dx + dy * dy + 0.05) ** 1.5; return [dx / r3, dy / r3]; }; const a = f(-1.2), b = f(1.2); return [a[0] - b[0], a[1] - b[1]]; }, null, null],
  'Pendulum phase space': [(x, y) => [y, -Math.sin(x * 1.3) * 1.5], () => 0, () => null],
};
export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let name = 'Vortex + drift', count = 1500;
  ui.select('Vector field F(x, y)', Object.keys(FIELDS), name, v => { name = v; seed(); });
  ui.slider('Particles', 100, 4000, 100, count, v => { count = v; seed(); });
  const arrows = ui.checkbox('Show arrows', true);
  const out = ui.readout();
  const view = { cx: 0, cy: 0, scale: 60 };
  let parts = [];
  function seed() {
    const P = plane(size, view);
    parts = Array.from({ length: count }, () => ({ x: P.xMin() + Math.random() * (P.xMax() - P.xMin()), y: P.yMin() + Math.random() * (P.yMax() - P.yMin()), age: Math.random() * 200 }));
  }
  canvas.addEventListener('pointerdown', e => { const p = pointer(canvas, e), w = plane(size, view).toWorld(p.x, p.y); for (let i = 0; i < 80; i++) parts.push({ x: w.x + (Math.random() - .5) * .3, y: w.y + (Math.random() - .5) * .3, age: 0, hot: true }); });
  view.scale = Math.min(size.w, size.h) / 8;
  seed();
  ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);

  loop((t, dt) => {
    view.scale = Math.min(size.w, size.h) / 8;
    const P = plane(size, view), F = FIELDS[name][0];
    ctx.fillStyle = 'rgba(7,9,16,0.12)'; ctx.fillRect(0, 0, size.w, size.h);
    if (arrows.value) {
      ctx.strokeStyle = '#2d3a66'; ctx.lineWidth = 1.2;
      for (let x = Math.ceil(P.xMin() * 2) / 2; x <= P.xMax(); x += 0.5) for (let y = Math.ceil(P.yMin() * 2) / 2; y <= P.yMax(); y += 0.5) {
        const [u, v] = F(x, y), m = Math.hypot(u, v) || 1, L = 0.2;
        const x1 = P.X(x), y1 = P.Y(y), x2 = P.X(x + u / m * L), y2 = P.Y(y + v / m * L);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.beginPath(); ctx.arc(x2, y2, 1.6, 0, 7); ctx.stroke();
      }
    }
    for (const p of parts) {
      const [u, v] = F(p.x, p.y), m = Math.hypot(u, v);
      const s = dt * 0.6;
      const nx = p.x + u * s, ny = p.y + v * s;
      ctx.strokeStyle = p.hot ? '#ffd36e' : `hsl(${200 - Math.min(m, 4) * 40} 80% 65%)`;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(P.X(p.x), P.Y(p.y)); ctx.lineTo(P.X(nx), P.Y(ny)); ctx.stroke();
      p.x = nx; p.y = ny; p.age++;
      if (p.age > 250 || p.x < P.xMin() - 1 || p.x > P.xMax() + 1 || p.y < P.yMin() - 1 || p.y > P.yMax() + 1 || !isFinite(p.x)) {
        if (p.hot) { p.dead = true; continue; }
        p.x = P.xMin() + Math.random() * (P.xMax() - P.xMin()); p.y = P.yMin() + Math.random() * (P.yMax() - P.yMin()); p.age = 0;
      }
    }
    parts = parts.filter(p => !p.dead);
    // numeric div and curl at origin
    const h = 1e-3, f = F;
    const div = (f(h, 0)[0] - f(-h, 0)[0]) / (2 * h) + (f(0, h)[1] - f(0, -h)[1]) / (2 * h);
    const curl = (f(h, 0)[1] - f(-h, 0)[1]) / (2 * h) - (f(0, h)[0] - f(0, -h)[0]) / (2 * h);
    out.set(`At the origin:\ndiv F = ${div.toFixed(2)}\ncurl F = ${curl.toFixed(2)}\n\nClick to drop a yellow dye blob.`);
  });
}
