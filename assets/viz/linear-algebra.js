import { canvas2d, loop, plane, fmt } from '../lib.js';

// 2×2 matrix as a transformation of the grid, with eigenvectors and determinant.
const PRESETS = {
  'Identity': [1, 0, 0, 1], 'Rotation 45°': [0.707, -0.707, 0.707, 0.707], 'Shear': [1, 1, 0, 1],
  'Stretch': [2, 0, 0, 0.5], 'Reflection': [1, 0, 0, -1], 'Projection': [1, 0, 0, 0], 'Symmetric': [2, 1, 1, 2],
};
export default function ({ stage, panel, ui }) {
  const { ctx, size } = canvas2d(stage);
  let target = [2, 1, 1, 2], M = [1, 0, 0, 1];
  const sliders = ['a (î → x)', 'c (î → y)', 'b (ĵ → x)', 'd (ĵ → y)'].map((l, i) =>
    ui.slider(l, -3, 3, 0.05, target[[0, 2, 1, 3][i]], v => { target[[0, 2, 1, 3][i]] = v; }, v => v.toFixed(2)));
  ui.select('Preset', Object.keys(PRESETS), 'Symmetric', v => {
    target = PRESETS[v].slice();
    sliders.forEach((s, i) => s.set(target[[0, 2, 1, 3][i]]));
  });
  const out = ui.readout();
  const view = { cx: 0, cy: 0, scale: 50 };

  loop(() => {
    M = M.map((m, i) => m + (target[i] - m) * 0.12);
    const [a, b, c, d] = M;
    view.scale = Math.min(size.w, size.h) / 12;
    const P = plane(size, view);
    const T = (x, y) => [a * x + b * y, c * x + d * y];
    const L = (p, q) => { ctx.moveTo(P.X(p[0]), P.Y(p[1])); ctx.lineTo(P.X(q[0]), P.Y(q[1])); };
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    // original grid faint
    ctx.strokeStyle = '#151a2b'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = -20; i <= 20; i++) { L([i, -20], [i, 20]); L([-20, i], [20, i]); }
    ctx.stroke();
    // transformed grid
    ctx.strokeStyle = '#2d3a66'; ctx.beginPath();
    for (let i = -20; i <= 20; i++) { L(T(i, -20), T(i, 20)); L(T(-20, i), T(20, i)); }
    ctx.stroke();
    ctx.strokeStyle = '#5b6aa0'; ctx.lineWidth = 2; ctx.beginPath(); L(T(-20, 0), T(20, 0)); L(T(0, -20), T(0, 20)); ctx.stroke();
    // unit square image
    const det = a * d - b * c;
    ctx.fillStyle = det >= 0 ? 'rgba(255,211,110,.35)' : 'rgba(255,92,122,.35)';
    ctx.beginPath(); [[0, 0], [1, 0], [1, 1], [0, 1]].map(p => T(...p)).forEach((p, i) => i ? ctx.lineTo(P.X(p[0]), P.Y(p[1])) : ctx.moveTo(P.X(p[0]), P.Y(p[1]))); ctx.fill();
    const arrow = (v, color, label) => {
      ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 3;
      const x = P.X(v[0]), y = P.Y(v[1]), ox = P.X(0), oy = P.Y(0);
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x, y); ctx.stroke();
      const ang = Math.atan2(y - oy, x - ox);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 12 * Math.cos(ang - .4), y - 12 * Math.sin(ang - .4)); ctx.lineTo(x - 12 * Math.cos(ang + .4), y - 12 * Math.sin(ang + .4)); ctx.fill();
      if (label) { ctx.font = 'bold 16px system-ui'; ctx.fillText(label, x + 6, y - 6); }
    };
    // eigenvectors
    const tr = a + d, disc = tr * tr / 4 - det;
    let eig = 'Eigenvalues: complex (pure rotation part)';
    if (disc >= -1e-9) {
      const s = Math.sqrt(Math.max(0, disc)), l1 = tr / 2 + s, l2 = tr / 2 - s;
      eig = `Eigenvalues: λ₁ = ${fmt(l1)}, λ₂ = ${fmt(l2)}`;
      [l1, l2].forEach((l, i) => {
        let v = Math.abs(b) > 1e-6 ? [b, l - a] : Math.abs(c) > 1e-6 ? [l - d, c] : (i ? [0, 1] : [1, 0]);
        const n = Math.hypot(...v); v = [v[0] / n, v[1] / n];
        ctx.setLineDash([6, 6]); ctx.strokeStyle = '#5ed3a088'; ctx.lineWidth = 2; ctx.beginPath(); L([-v[0] * 30, -v[1] * 30], [v[0] * 30, v[1] * 30]); ctx.stroke(); ctx.setLineDash([]);
        arrow([v[0] * l, v[1] * l], '#5ed3a0');
      });
    }
    arrow(T(1, 0), '#ff7ab6', 'î');
    arrow(T(0, 1), '#7aa2ff', 'ĵ');
    out.set(`M = [ ${fmt(a)}  ${fmt(b)} ]\n    [ ${fmt(c)}  ${fmt(d)} ]\ndet(M) = ${fmt(det)}  (area ×${fmt(Math.abs(det))}${det < 0 ? ', flipped' : ''})\n${eig}`);
  });
}
