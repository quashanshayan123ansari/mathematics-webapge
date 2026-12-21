import { canvas2d, pointer, hsv } from '../lib.js';

// Domain colouring of complex functions.
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const cexp = a => { const e = Math.exp(a[0]); return [e * Math.cos(a[1]), e * Math.sin(a[1])]; };
const csin = a => [Math.sin(a[0]) * Math.cosh(a[1]), Math.cos(a[0]) * Math.sinh(a[1])];
const FNS = {
  'z': z => z,
  'z²': z => cmul(z, z),
  'z³ − 1': z => { const z3 = cmul(cmul(z, z), z); return [z3[0] - 1, z3[1]]; },
  '1 / z': z => cdiv([1, 0], z),
  '(z² − 1) / (z² + 1)': z => { const z2 = cmul(z, z); return cdiv([z2[0] - 1, z2[1]], [z2[0] + 1, z2[1]]); },
  'eᶻ': cexp,
  'sin z': csin,
  'e^(1/z) (essential singularity)': z => cexp(cdiv([1, 0], z)),
  '(z − 1)(z + i)² / z³': z => { const a = [z[0] - 1, z[1]], b = [z[0], z[1] + 1]; return cdiv(cmul(a, cmul(b, b)), cmul(cmul(z, z), z)); },
};
export default function ({ stage, ui }) {
  const { canvas, ctx, size, onResize } = canvas2d(stage);
  let name = 'z³ − 1', view = { x: 0, y: 0, w: 6 };
  ui.select('f(z)', Object.keys(FNS), name, v => { name = v; draw(); });
  const grid = ui.checkbox('Modulus rings & phase lines', true, () => draw());
  ui.slider('Zoom (width)', 0.5, 20, 0.1, view.w, v => { view.w = v; draw(); }, v => v.toFixed(1));
  ui.buttons([['Reset view', () => { view.x = 0; view.y = 0; draw(); }]]);
  const out = ui.readout();
  let drag = null;
  canvas.addEventListener('pointerdown', e => { drag = { p: pointer(canvas, e), x: view.x, y: view.y }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    const p = pointer(canvas, e), s = view.w / size.w;
    const zx = view.x + (p.x - size.w / 2) * s, zy = view.y - (p.y - size.h / 2) * s, f = FNS[name]([zx, zy]);
    out.set(`z = ${zx.toFixed(3)} ${zy < 0 ? '−' : '+'} ${Math.abs(zy).toFixed(3)}i\nf(z) = ${f[0].toFixed(3)} ${f[1] < 0 ? '−' : '+'} ${Math.abs(f[1]).toFixed(3)}i\n|f| = ${Math.hypot(...f).toFixed(3)}, arg f = ${(Math.atan2(f[1], f[0]) * 180 / Math.PI).toFixed(1)}°\n\nHue = argument, brightness = modulus`);
    if (!drag) return;
    view.x = drag.x - (p.x - drag.p.x) * s; view.y = drag.y + (p.y - drag.p.y) * s; draw();
  });
  canvas.addEventListener('pointerup', () => { drag = null; });

  let pending = false;
  function draw() {
    if (pending) return; pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const W = Math.floor(size.w * size.dpr / 1.5), H = Math.floor(size.h * size.dpr / 1.5);
      const img = new ImageData(W, H), d = img.data, s = view.w / W, f = FNS[name], g = grid.value;
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
        const z = [view.x + (i - W / 2) * s, view.y - (j - H / 2) * s];
        const w = f(z);
        const arg = Math.atan2(w[1], w[0]), mod = Math.hypot(w[0], w[1]);
        let v = 1, sat = 0.85;
        if (g) {
          const lm = Math.log2(mod); const fr = lm - Math.floor(lm); v = 0.6 + 0.4 * fr;
          const ph = (arg / (Math.PI / 6)); const pf = Math.abs(ph - Math.round(ph)); if (pf < 0.04) v *= 0.6;
        }
        if (!isFinite(mod)) { v = 1; sat = 0; }
        if (mod < 1e-9) v = 0;
        const c = hsv(arg / (2 * Math.PI), sat, v), k = (j * W + i) * 4;
        d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
      }
      const off = new OffscreenCanvas(W, H); off.getContext('2d').putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, 0, 0, size.w, size.h);
      // axes
      ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 1;
      const ox = size.w / 2 - view.x / (view.w / size.w), oy = size.h / 2 + view.y / (view.w / size.w);
      ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, size.h); ctx.moveTo(0, oy); ctx.lineTo(size.w, oy); ctx.stroke();
    });
  }
  out.set('Move the mouse over the plane to read f(z).');
  onResize(draw);
  draw();
}
