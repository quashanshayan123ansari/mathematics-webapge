import { canvas2d, loop } from '../lib.js';

// Cantor set construction, and Riemann vs Lebesgue slicing of an integral.
export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let mode = 'Cantor set', depth = 5, n = 8, fat = false;
  ui.select('Scene', ['Cantor set', 'Riemann vs Lebesgue'], mode, v => { mode = v; });
  ui.slider('Construction steps', 0, 9, 1, depth, v => { depth = v; });
  ui.checkbox('Fat Cantor set (remove 1/4ⁿ, not 1/3)', false, v => { fat = v; });
  ui.slider('Slices (Riemann/Lebesgue)', 2, 40, 1, n, v => { n = v; });
  const out = ui.readout();
  const f = x => 0.55 + 0.3 * Math.sin(6 * x) * Math.exp(-x) + 0.12 * Math.sin(17 * x);

  loop(t => {
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    if (mode === 'Cantor set') {
      const left = 50, W = size.w - 100, rowH = Math.min(70, (size.h - 80) / (depth + 1)), top0 = (size.h - rowH * (depth + 1)) / 2;
      let segs = [[0, 1]], removed = 0;
      for (let k = 0; k <= depth; k++) {
        const y = top0 + k * rowH;
        ctx.fillStyle = `hsl(${200 + k * 14} 80% ${62 - k * 2}%)`;
        segs.forEach(([a, b]) => ctx.fillRect(left + a * W, y, Math.max(0.6, (b - a) * W), rowH * 0.55));
        ctx.fillStyle = '#8a93ad'; ctx.font = '12px JetBrains Mono'; ctx.fillText(`C${k}`, 14, y + rowH * 0.45);
        if (k === depth) break;
        const next = [];
        segs.forEach(([a, b]) => {
          const L = b - a, gap = fat ? Math.min(L * 0.9, 1 / 4 ** (k + 1)) : L / 3;
          const m1 = a + (L - gap) / 2, m2 = m1 + gap; removed += gap;
          next.push([a, m1], [m2, b]);
        });
        segs = next;
      }
      const remaining = segs.reduce((s, [a, b]) => s + b - a, 0);
      out.set(`Step ${depth}: ${segs.length} intervals\nTotal length left: ${remaining.toFixed(6)}\nLength removed:   ${removed.toFixed(6)}\n\n${fat ? 'Fat Cantor set: total removed is\nΣ 2ⁿ/4ⁿ⁺¹ = 1/2, so the limit set\nhas measure 1/2 yet contains\nno interval at all.' : 'Classic Cantor set: (2/3)ⁿ → 0.\nThe limit has measure 0, yet it is\nuncountable: as many points as\nthe whole interval [0, 1].'}`);
    } else {
      const half = size.w / 2, pad = 40, H = size.h - 2 * pad;
      const panel = (ox, lebesgue) => {
        const W = half - 2 * pad, X = x => ox + pad + x * W, Y = y => pad + H - y * H;
        ctx.strokeStyle = '#232a40'; ctx.beginPath(); ctx.moveTo(X(0), Y(1)); ctx.lineTo(X(0), Y(0)); ctx.lineTo(X(1), Y(0)); ctx.stroke();
        let sum = 0;
        if (!lebesgue) {
          for (let i = 0; i < n; i++) { const x0 = i / n, y = f((i + 0.5) / n); sum += y / n; ctx.fillStyle = `hsla(${150 + i * 4},70%,55%,.55)`; ctx.fillRect(X(x0), Y(y), W / n - 1, Y(0) - Y(y)); }
        } else {
          // horizontal slices: for each level band, measure {x : f(x) > y}
          const M = 600;
          for (let j = 0; j < n; j++) {
            const y0 = j / n, y1 = (j + 1) / n;
            ctx.fillStyle = `hsla(${260 + j * 4},70%,62%,.55)`;
            let meas = 0, run = -1;
            for (let i = 0; i <= M; i++) {
              const x = i / M, inside = i < M && f(x) > y1 - 1e-9;
              if (inside) { meas++; if (run < 0) run = i; }
              if (!inside && run >= 0) { ctx.fillRect(X(run / M), Y(y1), (i - run) / M * W, Y(y0) - Y(y1) - 1); run = -1; }
            }
            sum += (meas / M) * (y1 - y0);
          }
        }
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let i = 0; i <= 300; i++) { const x = i / 300; i ? ctx.lineTo(X(x), Y(f(x))) : ctx.moveTo(X(x), Y(f(x))); } ctx.stroke(); ctx.lineWidth = 1;
        ctx.fillStyle = '#e8ebf5'; ctx.font = '600 16px Space Grotesk'; ctx.fillText(lebesgue ? 'Lebesgue: slice the range' : 'Riemann: slice the domain', ox + pad, pad - 12);
        return sum;
      };
      const r = panel(0, false), l = panel(half, true);
      let exact = 0; for (let i = 0; i < 20000; i++) exact += f((i + 0.5) / 20000) / 20000;
      out.set(`∫₀¹ f(x) dx ≈ ${exact.toFixed(5)}\n\nRiemann sum (${n} columns):\n  ${r.toFixed(5)}\nLebesgue sum (${n} layers):\n  ${l.toFixed(5)}  (lower sum)\n\nLebesgue asks “how much of the\ndomain has f above y?”, which works\neven for very wild functions.`);
    }
  });
}
