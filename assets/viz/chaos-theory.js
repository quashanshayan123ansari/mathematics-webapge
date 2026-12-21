import { canvas2d, loop, pointer } from '../lib.js';

// Logistic map: bifurcation diagram (left) and cobweb plot (right).
export default function ({ stage, ui }) {
  const { canvas, ctx, size, onResize } = canvas2d(stage);
  let r = 3.2, x0 = 0.2;
  const rs = ui.slider('Growth rate r', 2.5, 4, 0.001, r, v => { r = v; }, v => v.toFixed(3));
  ui.slider('Starting value x₀', 0.01, 0.99, 0.01, x0, v => { x0 = v; }, v => v.toFixed(2));
  ui.buttons([['r = 3.2 (period 2)', () => { r = 3.2; rs.set(r); }], ['r = 3.5 (period 4)', () => { r = 3.5; rs.set(r); }], ['r = 3.83 (period 3)', () => { r = 3.83; rs.set(r); }], ['r = 3.99 (chaos)', () => { r = 3.99; rs.set(r); }]]);
  const out = ui.readout();
  let bif = null;
  const split = () => size.w > 700 ? size.w * 0.58 : size.w;
  function buildBif() {
    const W = Math.floor(split()), H = Math.floor(size.w > 700 ? size.h : size.h * 0.5);
    bif = document.createElement('canvas'); bif.width = W; bif.height = H;
    const c = bif.getContext('2d'), img = c.createImageData(W, H), d = img.data;
    for (let i = 0; i < W; i++) {
      const rr = 2.5 + 1.5 * i / W; let x = 0.5;
      for (let k = 0; k < 300; k++) x = rr * x * (1 - x);
      for (let k = 0; k < 400; k++) { x = rr * x * (1 - x); const j = Math.floor((1 - x) * (H - 20)) + 10, q = (j * W + i) * 4; d[q] = Math.min(255, d[q] + 40); d[q + 1] = Math.min(255, d[q + 1] + 60); d[q + 2] = Math.min(255, d[q + 2] + 110); d[q + 3] = 255; }
    }
    for (let q = 3; q < d.length; q += 4) if (!d[q]) { d[q - 3] = 7; d[q - 2] = 9; d[q - 1] = 16; d[q] = 255; }
    c.putImageData(img, 0, 0);
  }
  onResize(buildBif); buildBif();
  let dragging = false;
  canvas.addEventListener('pointerdown', e => { dragging = true; canvas.setPointerCapture(e.pointerId); pick(e); });
  canvas.addEventListener('pointermove', e => dragging && pick(e));
  canvas.addEventListener('pointerup', () => { dragging = false; });
  function pick(e) { const p = pointer(canvas, e); if (p.x < bif.width && p.y < bif.height) { r = 2.5 + 1.5 * p.x / bif.width; rs.set(r); } }

  loop(() => {
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    ctx.drawImage(bif, 0, 0);
    const bx = (r - 2.5) / 1.5 * bif.width;
    ctx.strokeStyle = '#ff7ab6'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bx, 0); ctx.lineTo(bx, bif.height); ctx.stroke();
    ctx.fillStyle = '#9aa3bf'; ctx.font = '12px monospace'; ctx.fillText('r = 2.5', 6, bif.height - 4); ctx.fillText('4.0', bif.width - 26, bif.height - 4);
    // cobweb
    const wide = size.w > 700;
    const ox = wide ? bif.width + 30 : 40, oy = wide ? 30 : bif.height + 20;
    const S = wide ? Math.min(size.w - ox - 20, size.h - 60) : Math.min(size.w - 80, size.h - bif.height - 40);
    const X = x => ox + x * S, Y = y => oy + (1 - y) * S;
    ctx.strokeStyle = '#3a4466'; ctx.lineWidth = 1; ctx.strokeRect(ox, oy, S, S);
    ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(1), Y(1)); ctx.stroke();
    ctx.strokeStyle = '#7aa2ff'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 200; i++) { const x = i / 200; i ? ctx.lineTo(X(x), Y(r * x * (1 - x))) : ctx.moveTo(X(x), Y(0)); }
    ctx.stroke();
    let x = x0; const seq = [x];
    ctx.strokeStyle = 'rgba(255,211,110,.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(x), Y(0));
    for (let i = 0; i < 150; i++) { const y = r * x * (1 - x); ctx.lineTo(X(x), Y(y)); ctx.lineTo(X(y), Y(y)); x = y; seq.push(x); }
    ctx.stroke();
    ctx.fillStyle = '#9aa3bf'; ctx.fillText('cobweb: xₙ₊₁ = r·xₙ(1 − xₙ)', ox + 4, oy - 8);
    const tail = seq.slice(-64).map(v => v.toFixed(4)); const uniq = [...new Set(tail)];
    out.set(`r = ${r.toFixed(4)}\nLong-run values: ${uniq.length > 16 ? 'chaotic (no repeat)' : uniq.length + ' (period ' + uniq.length + ')'}\n${uniq.length <= 8 ? uniq.join(', ') : ''}`);
  });
}
