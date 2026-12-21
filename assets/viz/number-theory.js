import { canvas2d } from '../lib.js';

// Ulam spiral with primes / twin primes / divisor counts highlighted.
export default function ({ stage, ui }) {
  const { ctx, size, onResize } = canvas2d(stage);
  let cellPx = 4, mode = 'Primes';
  ui.slider('Cell size (zoom)', 1, 20, 1, cellPx, v => { cellPx = v; draw(); });
  ui.select('Highlight', ['Primes', 'Twin primes', 'Divisor count (heat)', 'Primes ≡ 1 mod 4 vs 3 mod 4'], mode, v => { mode = v; draw(); });
  const out = ui.readout();

  const N = 1_100_000;
  const sieve = new Uint8Array(N + 3).fill(1); sieve[0] = sieve[1] = 0;
  for (let i = 2; i * i <= N + 2; i++) if (sieve[i]) for (let j = i * i; j <= N + 2; j += i) sieve[j] = 0;
  const divs = new Uint16Array(N + 1);
  for (let i = 1; i <= N; i++) for (let j = i; j <= N; j += i) divs[j]++;

  function draw() {
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    const cols = Math.ceil(size.w / cellPx) + 2, rows = Math.ceil(size.h / cellPx) + 2;
    const side = Math.max(cols, rows);
    const count = Math.min(N, side * side);
    let x = 0, y = 0, dx = 1, dy = 0, segLen = 1, segPassed = 0, turns = 0, primes = 0;
    const cx = size.w / 2, cy = size.h / 2;
    for (let n = 1; n <= count; n++) {
      let color = null;
      if (mode === 'Primes' && sieve[n]) color = '#ffd36e';
      else if (mode === 'Twin primes' && sieve[n] && (sieve[n + 2] || (n > 2 && sieve[n - 2]))) color = '#ff7ab6';
      else if (mode === 'Twin primes' && sieve[n]) color = '#3a4466';
      else if (mode.startsWith('Divisor')) { const d = Math.min(1, (divs[n] - 1) / 40); color = `hsl(${250 - 250 * d} 80% ${15 + 55 * d}%)`; }
      else if (mode.startsWith('Primes ≡') && sieve[n]) color = n % 4 === 1 ? '#5ed3a0' : n % 4 === 3 ? '#7aa2ff' : '#fff';
      if (sieve[n]) primes++;
      if (color) { ctx.fillStyle = color; ctx.fillRect(cx + x * cellPx - cellPx / 2, cy - y * cellPx - cellPx / 2, Math.max(1, cellPx - (cellPx > 4 ? 1 : 0)), Math.max(1, cellPx - (cellPx > 4 ? 1 : 0))); }
      if (cellPx >= 16) { ctx.fillStyle = '#0008'; ctx.font = `${cellPx * 0.4}px monospace`; ctx.textAlign = 'center'; if (color) ctx.fillText(n, cx + x * cellPx, cy - y * cellPx + cellPx * 0.15); }
      x += dx; y += dy; segPassed++;
      if (segPassed === segLen) { segPassed = 0; [dx, dy] = [-dy, dx]; turns++; if (turns % 2 === 0) segLen++; }
    }
    out.set(`Numbers shown: 1 … ${count.toLocaleString()}\nPrimes among them: ${primes.toLocaleString()}\nn / ln n ≈ ${Math.round(count / Math.log(count)).toLocaleString()}`);
  }
  onResize(draw);
  draw();
}
