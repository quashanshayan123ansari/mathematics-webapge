import { canvas2d, loop } from '../lib.js';

// Galton board with binomial / normal overlay.
export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let rows = 12, p = 0.5, rate = 6;
  ui.slider('Rows of pegs n', 4, 20, 1, rows, v => { rows = v; reset(); });
  ui.slider('Probability of bouncing right p', 0.05, 0.95, 0.01, p, v => { p = v; reset(); }, v => v.toFixed(2));
  ui.slider('Balls per frame', 1, 30, 1, rate, v => { rate = v; });
  const curve = ui.checkbox('Overlay theoretical distribution', true);
  ui.buttons([['Reset', () => reset()]]);
  const out = ui.readout();
  let bins, balls, total;
  function reset() { bins = new Array(rows + 1).fill(0); balls = []; total = 0; }
  reset();
  const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };

  loop(() => {
    const top = 40, boardH = size.h * 0.5, gap = Math.min(size.w * 0.8 / (rows + 1), boardH / rows), cx = size.w / 2;
    const rowY = r => top + r * (boardH / rows);
    const pegX = (r, i) => cx + (i - r / 2) * gap;
    for (let i = 0; i < rate; i++) balls.push({ r: 0, k: 0, t: 0, dir: Math.random() < p ? 1 : 0 });
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    ctx.fillStyle = '#3a4466';
    for (let r = 0; r < rows; r++) for (let i = 0; i <= r; i++) { ctx.beginPath(); ctx.arc(pegX(r, i), rowY(r), 3, 0, 7); ctx.fill(); }
    // move balls: each step goes from row r to r+1
    ctx.fillStyle = '#ffd36e';
    const keep = [];
    for (const b of balls) {
      b.t += 0.12;
      if (b.t >= 1) { b.t = 0; b.k += b.dir; b.r++; b.dir = Math.random() < p ? 1 : 0; if (b.r >= rows) { bins[b.k]++; total++; continue; } }
      const x0 = pegX(b.r, b.k), y0 = rowY(b.r);
      const x1 = b.r + 1 < rows ? pegX(b.r + 1, b.k + b.dir) : cx + (b.k + b.dir - rows / 2) * gap;
      const x = x0 + (x1 - x0) * b.t, y = y0 + (rowY(b.r + 1) - y0) * b.t - Math.sin(b.t * Math.PI) * 6;
      ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
      keep.push(b);
    }
    balls = keep.slice(-3000);
    // histogram
    const base = size.h - 30, maxH = size.h - boardH - top - 70, binW = gap * 0.85;
    const mx = Math.max(1, ...bins);
    bins.forEach((c, k) => {
      const x = cx + (k - rows / 2) * gap, h = c / mx * maxH;
      ctx.fillStyle = '#7aa2ff'; ctx.fillRect(x - binW / 2, base - h, binW, h);
    });
    if (curve.value && total > 0) {
      const probs = bins.map((_, k) => C(rows, k) * p ** k * (1 - p) ** (rows - k));
      const pm = Math.max(...probs), empMax = mx / total;
      ctx.strokeStyle = '#ff7ab6'; ctx.lineWidth = 2.5; ctx.beginPath();
      probs.forEach((q, k) => { const x = cx + (k - rows / 2) * gap, y = base - q / empMax * maxH; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.stroke(); void pm;
    }
    ctx.strokeStyle = '#3a4466'; ctx.beginPath(); ctx.moveTo(0, base); ctx.lineTo(size.w, base); ctx.stroke();
    const mean = bins.reduce((s, c, k) => s + c * k, 0) / (total || 1);
    const variance = bins.reduce((s, c, k) => s + c * (k - mean) ** 2, 0) / (total || 1);
    out.set(`Balls: ${total}\nSample mean: ${mean.toFixed(3)}  (n·p = ${(rows * p).toFixed(3)})\nSample var: ${variance.toFixed(3)}  (n·p·(1−p) = ${(rows * p * (1 - p)).toFixed(3)})`);
  });
}
