import { canvas2d, loop } from '../lib.js';

// ε–N definition of the limit of a sequence.
const SEQ = {
  'aₙ = 1/n → 0': [n => 1 / n, 0],
  'aₙ = (−1)ⁿ/n → 0': [n => (-1) ** n / n, 0],
  'aₙ = (1 + 1/n)ⁿ → e': [n => (1 + 1 / n) ** n, Math.E],
  'Σ 1/k² → π²/6': [n => { let s = 0; for (let k = 1; k <= n; k++) s += 1 / (k * k); return s; }, Math.PI ** 2 / 6],
  'Σ (−1)ᵏ⁺¹/k → ln 2': [n => { let s = 0; for (let k = 1; k <= n; k++) s += (-1) ** (k + 1) / k; return s; }, Math.LN2],
  'aₙ = sin(n)/√n → 0': [n => Math.sin(n) / Math.sqrt(n), 0],
  'aₙ = n·sin(1/n) → 1': [n => n * Math.sin(1 / n), 1],
  'aₙ = (−1)ⁿ (diverges)': [n => (-1) ** n, null],
};

export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let name = 'Σ (−1)ᵏ⁺¹/k → ln 2', logEps = -1, terms = 80;
  ui.select('Sequence', Object.keys(SEQ), name, v => { name = v; });
  ui.slider('ε (tolerance)', -3, 0, 0.01, logEps, v => { logEps = v; }, v => (10 ** v).toPrecision(2));
  ui.slider('Terms shown', 10, 400, 1, terms, v => { terms = v; });
  const out = ui.readout();

  loop(() => {
    const [a, L] = SEQ[name], eps = 10 ** logEps;
    const vals = Array.from({ length: terms }, (_, i) => a(i + 1));
    let lo = Math.min(...vals), hi = Math.max(...vals);
    if (L != null) { lo = Math.min(lo, L - eps); hi = Math.max(hi, L + eps); }
    const padY = (hi - lo) * 0.12 || 1; lo -= padY; hi += padY;
    const left = 60, right = size.w - 20, top = 30, bot = size.h - 40;
    const X = n => left + (n - 1) / (terms - 1) * (right - left), Y = v => bot - (v - lo) / (hi - lo) * (bot - top);
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    // N: last index outside the band
    let N = 0;
    if (L != null) vals.forEach((v, i) => { if (Math.abs(v - L) >= eps) N = i + 1; });
    if (L != null) {
      ctx.fillStyle = 'rgba(94,211,160,.12)'; ctx.fillRect(left, Y(L + eps), right - left, Y(L - eps) - Y(L + eps));
      ctx.strokeStyle = '#5ed3a0'; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(left, Y(L)); ctx.lineTo(right, Y(L)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(94,211,160,.5)'; ctx.beginPath(); ctx.moveTo(left, Y(L + eps)); ctx.lineTo(right, Y(L + eps)); ctx.moveTo(left, Y(L - eps)); ctx.lineTo(right, Y(L - eps)); ctx.stroke();
      if (N < terms) { ctx.fillStyle = 'rgba(245,196,107,.08)'; ctx.fillRect(X(N + 1) - 3, top, right - X(N + 1) + 3, bot - top); ctx.strokeStyle = '#f5c46b'; ctx.beginPath(); ctx.moveTo(X(N + 1) - 3, top); ctx.lineTo(X(N + 1) - 3, bot); ctx.stroke(); ctx.fillStyle = '#f5c46b'; ctx.font = '13px JetBrains Mono'; ctx.fillText(`N = ${N}`, X(N + 1) + 4, top + 14); }
      ctx.fillStyle = '#5ed3a0'; ctx.font = '13px JetBrains Mono'; ctx.fillText('L', left - 18, Y(L) + 4);
    }
    // axes
    ctx.strokeStyle = '#232a40'; ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(left, bot); ctx.lineTo(right, bot); ctx.stroke();
    ctx.fillStyle = '#5b6488'; ctx.font = '11px JetBrains Mono'; ctx.textAlign = 'right';
    for (let k = 0; k <= 4; k++) { const v = lo + (hi - lo) * k / 4; ctx.fillText(v.toFixed(3), left - 6, Y(v) + 4); }
    ctx.textAlign = 'center'; for (let k = 0; k <= 5; k++) { const n = Math.round(1 + (terms - 1) * k / 5); ctx.fillText(n, X(n), bot + 16); }
    ctx.textAlign = 'left';
    // points and connecting line
    ctx.strokeStyle = 'rgba(122,162,255,.35)'; ctx.lineWidth = 1; ctx.beginPath(); vals.forEach((v, i) => i ? ctx.lineTo(X(i + 1), Y(v)) : ctx.moveTo(X(1), Y(v))); ctx.stroke();
    vals.forEach((v, i) => { const inside = L != null && Math.abs(v - L) < eps; ctx.fillStyle = inside && i + 1 > N ? '#5ed3a0' : '#ff7ab6'; ctx.beginPath(); ctx.arc(X(i + 1), Y(v), terms > 150 ? 2 : 3.5, 0, 7); ctx.fill(); });
    out.set(L != null ? `ε = ${eps.toPrecision(3)}\nL = ${L.toFixed(8)}\nLast term outside the band: n = ${N}\nSo for all n > N = ${N}:\n  |aₙ − L| < ε  ✓\n${N >= terms ? '(need more terms to see N)' : ''}\n\naₙ at n = ${terms}: ${vals[terms - 1].toFixed(8)}` : `This sequence has no limit:\nno L works for ε < 1, because\nthe terms keep jumping by 2.`);
  });
}
