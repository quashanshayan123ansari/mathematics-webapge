import { canvas2d } from '../lib.js';

// Pascal's triangle coloured by C(n, k) mod m.
export default function ({ stage, ui }) {
  const { ctx, size, onResize } = canvas2d(stage);
  let rows = 64, mod = 2, numbers = false;
  ui.slider('Rows', 8, 256, 1, rows, v => { rows = v; draw(); });
  ui.slider('Modulus m', 2, 12, 1, mod, v => { mod = v; draw(); });
  ui.checkbox('Show the numbers (small row counts)', false, v => { numbers = v; draw(); });
  const out = ui.readout();
  function draw() {
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    const cell = Math.min(size.w / rows, (size.h - 20) / rows);
    const top = (size.h - cell * rows) / 2;
    let row = [1n], nonzero = 0;
    for (let n = 0; n < rows; n++) {
      for (let k = 0; k <= n; k++) {
        const r = Number(row[k] % BigInt(mod));
        const x = size.w / 2 + (k - n / 2) * cell - cell / 2, y = top + n * cell;
        if (r) { nonzero++; ctx.fillStyle = `hsl(${(r - 1) * 360 / (mod - 1 || 1) + 200} 75% 60%)`; ctx.fillRect(x, y, Math.max(1, cell - (cell > 6 ? 1 : 0)), Math.max(1, cell - (cell > 6 ? 1 : 0))); }
        else { ctx.fillStyle = '#121624'; ctx.fillRect(x, y, Math.max(1, cell - 1), Math.max(1, cell - 1)); }
        if (numbers && cell >= 22) { ctx.fillStyle = r ? '#000' : '#5b6488'; ctx.font = `${Math.min(13, cell * 0.38)}px monospace`; ctx.textAlign = 'center'; const s = row[k].toString(); ctx.fillText(s.length > 5 ? '…' : s, x + cell / 2, y + cell * 0.62); }
      }
      const next = [1n]; for (let k = 1; k <= n; k++) next.push(row[k - 1] + row[k]); next.push(1n); row = next;
    }
    out.set(`Rows 0 … ${rows - 1}\nEntries not divisible by ${mod}: ${nonzero} of ${rows * (rows + 1) / 2}\nC(n, k) = C(n−1, k−1) + C(n−1, k)\nRow sums: 2ⁿ`);
  }
  onResize(draw);
  draw();
}
