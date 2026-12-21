import { canvas2d, loop } from '../lib.js';

// Fourier series as epicycles; plus a 2D closed curve drawn by complex Fourier coefficients.
const WAVES = {
  'Square wave': k => (k % 2 ? 4 / (Math.PI * k) : 0),
  'Sawtooth': k => 2 * (k % 2 ? 1 : -1) / (Math.PI * k),
  'Triangle': k => (k % 2 ? 8 / (Math.PI ** 2 * k * k) * (((k - 1) / 2) % 2 ? -1 : 1) : 0),
};
function heartPoints(n) { const p = []; for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI; p.push([16 * Math.sin(t) ** 3 / 17, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17]); } return p; }
function starPoints(n) { const p = []; for (let i = 0; i < n; i++) { const t = i / n, k = Math.floor(t * 10), f = t * 10 - k; const r = a => (a % 2 ? 0.4 : 1); const a0 = k / 10 * 2 * Math.PI, a1 = (k + 1) / 10 * 2 * Math.PI; const P0 = [r(k) * Math.sin(a0), r(k) * Math.cos(a0)], P1 = [r(k + 1) * Math.sin(a1), r(k + 1) * Math.cos(a1)]; p.push([P0[0] + (P1[0] - P0[0]) * f, P0[1] + (P1[1] - P0[1]) * f]); } return p; }
function dft(pts) {
  const N = pts.length, out = [];
  for (let k = -N / 2; k < N / 2; k++) {
    let re = 0, im = 0;
    for (let n = 0; n < N; n++) { const a = -2 * Math.PI * k * n / N; re += pts[n][0] * Math.cos(a) - pts[n][1] * Math.sin(a); im += pts[n][0] * Math.sin(a) + pts[n][1] * Math.cos(a); }
    out.push({ k, re: re / N, im: im / N, amp: Math.hypot(re, im) / N });
  }
  return out.sort((a, b) => b.amp - a.amp);
}
const SHAPES = { 'Heart (2D curve)': dft(heartPoints(256)), 'Star (2D curve)': dft(starPoints(256)) };

export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let wave = 'Square wave', terms = 5, speed = 1;
  ui.select('Signal', [...Object.keys(WAVES), ...Object.keys(SHAPES)], wave, v => { wave = v; trail = []; });
  ui.slider('Number of circles', 1, 100, 1, terms, v => { terms = v; trail = []; });
  ui.slider('Speed', 0.1, 3, 0.1, speed, v => { speed = v; });
  const out = ui.readout();
  let time = 0, trail = [];

  loop((t, dt) => {
    time += dt * speed * 0.8;
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    const isShape = wave in SHAPES;
    const R0 = Math.min(size.h * 0.22, size.w * 0.13);
    let x = isShape ? size.w / 2 : R0 * 1.8, y = size.h / 2;
    const circles = [];
    if (isShape) {
      const co = SHAPES[wave].slice(0, terms), sc = Math.min(size.w, size.h) * 0.38;
      for (const c of co) {
        const a = c.k * time + Math.atan2(c.im, c.re), r = c.amp * sc;
        circles.push([x, y, r]);
        x += r * Math.cos(a); y -= r * Math.sin(a);
      }
      trail.push([x, y]); if (trail.length > 2 * Math.PI / (dt * speed * 0.8 || 1) * 1.02) trail.shift();
    } else {
      let n = 0;
      for (let k = 1; n < terms; k++) {
        const b = WAVES[wave](k); if (!b) continue; n++;
        const r = b * R0, a = k * time;
        circles.push([x, y, Math.abs(r)]);
        x += r * Math.cos(a - Math.PI / 2 + Math.PI / 2); y -= r * Math.sin(a);
      }
      trail.unshift(y); if (trail.length > size.w) trail.pop();
    }
    ctx.lineWidth = 1;
    for (const [cx, cy, r] of circles) { ctx.strokeStyle = 'rgba(122,162,255,.35)'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); }
    ctx.strokeStyle = '#e8ebf5'; ctx.beginPath(); circles.forEach(([cx, cy], i) => i ? ctx.lineTo(cx, cy) : ctx.moveTo(cx, cy)); ctx.lineTo(x, y); ctx.stroke();
    ctx.fillStyle = '#ffd36e'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
    ctx.strokeStyle = '#ff7ab6'; ctx.lineWidth = 2.5; ctx.beginPath();
    if (isShape) { trail.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); }
    else {
      const wx = R0 * 4.2;
      ctx.stroke(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#ff7ab688'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(wx, trail[0]); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#ff7ab6'; ctx.lineWidth = 2.5; ctx.beginPath();
      trail.forEach((py, i) => { const px = wx + i * 1.2; if (px < size.w) i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
    }
    ctx.stroke();
    out.set(isShape ? `${terms} rotating circles (frequencies −N…N)\nthe tip traces the closed curve.` : `${wave}\n${terms} non-zero terms of\nf(t) = Σ bₖ sin(k t)`);
  });
}
