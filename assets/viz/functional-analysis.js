import { canvas2d, loop } from '../lib.js';

// Unit balls of p-norms, and orthogonal projection of a function onto finite-dimensional subspaces.
const TARGETS = {
  'Square wave': x => (x < 0 ? -1 : 1),
  '|x|': x => Math.abs(x),
  'eˣ': x => Math.exp(x),
  'Sawtooth x': x => x,
  'Bump e^(−10x²)': x => Math.exp(-10 * x * x),
};
function legendre(n, x) { if (n === 0) return 1; if (n === 1) return x; let p0 = 1, p1 = x; for (let k = 2; k <= n; k++) { const p2 = ((2 * k - 1) * x * p1 - (k - 1) * p0) / k; p0 = p1; p1 = p2; } return p1; }

export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let mode = 'Unit balls of ‖·‖ₚ', p = 1.5, target = 'Square wave', basis = 'Fourier', n = 5, animate = true;
  ui.select('Scene', ['Unit balls of ‖·‖ₚ', 'Projection onto a basis'], mode, v => { mode = v; });
  const ps = ui.slider('p', 0.3, 12, 0.01, p, v => { p = v; }, v => v.toFixed(2));
  ui.checkbox('Animate p', true, v => { animate = v; });
  ui.select('Function f', Object.keys(TARGETS), target, v => { target = v; });
  ui.select('Basis', ['Fourier', 'Legendre polynomials'], basis, v => { basis = v; });
  ui.slider('Basis functions n', 1, 40, 1, n, v => { n = v; });
  const out = ui.readout();

  loop((t, dt) => {
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    const cx = size.w / 2, cy = size.h / 2, S = Math.min(size.w, size.h) * 0.36;
    ctx.strokeStyle = '#1b2236'; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(size.w, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, size.h); ctx.stroke();
    if (mode.startsWith('Unit')) {
      if (animate) { p = 0.3 + (Math.sin(t * 0.4) * 0.5 + 0.5) ** 2 * 11.7; ps.set(p); }
      const ball = (pp, color, w) => {
        ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath();
        for (let i = 0; i <= 720; i++) {
          const th = i / 720 * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
          const r = 1 / Math.pow(Math.pow(Math.abs(c), pp) + Math.pow(Math.abs(s), pp), 1 / pp);
          const x = cx + r * c * S, y = cy - r * s * S; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      };
      ball(1, '#ff7ab655', 1.5); ball(2, '#5ed3a055', 1.5); ctx.strokeStyle = '#7aa2ff55'; ctx.strokeRect(cx - S, cy - S, 2 * S, 2 * S);
      ctx.fillStyle = 'rgba(245,196,107,.12)'; ball(p, '#f5c46b', 3); ctx.fill();
      ctx.font = '13px JetBrains Mono'; ctx.fillStyle = '#ff7ab6'; ctx.fillText('p = 1 (diamond)', cx + S * 0.55, cy - S * 0.55);
      ctx.fillStyle = '#5ed3a0'; ctx.fillText('p = 2 (circle)', cx + S * 0.72, cy + S * 0.8); ctx.fillStyle = '#7aa2ff'; ctx.fillText('p = ∞ (square)', cx + S + 6, cy - S + 14);
      out.set(`‖(x, y)‖ₚ = (|x|ᵖ + |y|ᵖ)^(1/p)\np = ${p.toFixed(2)}\n\nThe unit ball is convex exactly when\np ≥ 1, so ‖·‖ₚ is a true norm only\nfor p ≥ 1 (here ${p >= 1 ? 'yes' : 'no: not convex!'}).\n\nOnly p = 2 comes from an inner\nproduct: it is the Hilbert space case.`);
    } else {
      const f = TARGETS[target], M = 800;
      const xs = Array.from({ length: M }, (_, i) => -1 + 2 * (i + 0.5) / M);
      const funcs = [];
      if (basis === 'Fourier') { funcs.push(() => 1 / Math.SQRT2); for (let k = 1; funcs.length < n; k++) { funcs.push(x => Math.cos(k * Math.PI * x)); if (funcs.length < n) funcs.push(x => Math.sin(k * Math.PI * x)); } }
      else for (let k = 0; k < n; k++) funcs.push(x => legendre(k, x) * Math.sqrt((2 * k + 1) / 2));
      // coefficients <f, e_k> using L2 inner product on [-1,1] (orthonormal bases)
      const coef = funcs.map(e => xs.reduce((s, x) => s + f(x) * e(x), 0) * 2 / M);
      const proj = x => funcs.reduce((s, e, k) => s + coef[k] * e(x), 0);
      let err = 0, norm = 0; xs.forEach(x => { err += (f(x) - proj(x)) ** 2 * 2 / M; norm += f(x) ** 2 * 2 / M; });
      const X = x => cx + x * S * 1.2, Y = y => cy - y * S * 0.7;
      ctx.strokeStyle = '#ffffff88'; ctx.lineWidth = 2; ctx.beginPath(); xs.forEach((x, i) => i ? ctx.lineTo(X(x), Y(f(x))) : ctx.moveTo(X(x), Y(f(x)))); ctx.stroke();
      ctx.strokeStyle = '#f5c46b'; ctx.lineWidth = 3; ctx.beginPath(); xs.forEach((x, i) => i ? ctx.lineTo(X(x), Y(proj(x))) : ctx.moveTo(X(x), Y(proj(x)))); ctx.stroke();
      // coefficient bars
      const bw = Math.min(14, (size.w - 40) / n - 2);
      coef.forEach((c, k) => { const h = Math.max(-1, Math.min(1, c)) * 50; ctx.fillStyle = c >= 0 ? '#7aa2ff' : '#ff7ab6'; ctx.fillRect(20 + k * (bw + 2), size.h - 70 - Math.max(0, h), bw, Math.abs(h)); });
      ctx.fillStyle = '#8a93ad'; ctx.font = '12px JetBrains Mono'; ctx.fillText('coefficients ⟨f, eₖ⟩', 20, size.h - 135);
      out.set(`Pₙf = Σ ⟨f, eₖ⟩ eₖ  (n = ${n})\n\n‖f − Pₙf‖₂ = ${Math.sqrt(err).toFixed(5)}\n‖f‖₂ = ${Math.sqrt(norm).toFixed(5)}\nBessel: Σ ⟨f,eₖ⟩² = ${coef.reduce((s, c) => s + c * c, 0).toFixed(5)} ≤ ‖f‖² = ${norm.toFixed(5)}\n\nThe projection is the closest point\nto f in the span of e₁…eₙ.`);
    }
  });
}
