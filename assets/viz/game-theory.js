import { canvas2d, loop } from '../lib.js';

// 2×2 games: mixed strategies on the unit square, best responses, Nash equilibria and learning dynamics.
const GAMES = {
  'Prisoner’s Dilemma': { rows: ['Cooperate', 'Defect'], cols: ['Cooperate', 'Defect'], A: [[3, 0], [5, 1]], B: [[3, 5], [0, 1]] },
  'Matching Pennies': { rows: ['Heads', 'Tails'], cols: ['Heads', 'Tails'], A: [[1, -1], [-1, 1]], B: [[-1, 1], [1, -1]] },
  'Stag Hunt': { rows: ['Stag', 'Hare'], cols: ['Stag', 'Hare'], A: [[4, 0], [3, 3]], B: [[4, 3], [0, 3]] },
  'Chicken': { rows: ['Swerve', 'Straight'], cols: ['Swerve', 'Straight'], A: [[0, -1], [1, -10]], B: [[0, 1], [-1, -10]] },
  'Battle of the Sexes': { rows: ['Opera', 'Football'], cols: ['Opera', 'Football'], A: [[3, 0], [0, 2]], B: [[2, 0], [0, 3]] },
};

export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let name = 'Stag Hunt';
  ui.select('Game', Object.keys(GAMES), name, v => { name = v; seed(); });
  const showFlow = ui.checkbox('Learning dynamics (replicator)', true);
  ui.buttons([['New particles', () => seed()]]);
  const out = ui.readout();
  let parts = [];
  const seed = () => { parts = Array.from({ length: 160 }, () => ({ p: Math.random(), q: Math.random(), trail: [] })); };
  seed();

  loop((t, dt) => {
    const G = GAMES[name], { A, B } = G;
    // p = prob row player plays row 0; q = prob column player plays col 0
    const uRow = (r, q) => A[r][0] * q + A[r][1] * (1 - q);
    const uCol = (c, p) => B[0][c] * p + B[1][c] * (1 - p);
    // indifference points
    const qStar = (A[1][1] - A[0][1]) / (A[0][0] - A[0][1] - A[1][0] + A[1][1]);
    const pStar = (B[1][1] - B[1][0]) / (B[0][0] - B[1][0] - B[0][1] + B[1][1]);
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    const S = Math.min(size.w - 80, size.h - 110), ox = (size.w - S) / 2 + 20, oy = 40;
    const X = q => ox + q * S, Y = p => oy + (1 - p) * S;
    ctx.fillStyle = '#0a0e1a'; ctx.fillRect(ox, oy, S, S); ctx.strokeStyle = '#3a4466'; ctx.strokeRect(ox, oy, S, S);
    // particles
    if (showFlow.value) {
      for (const pt of parts) {
        const dp = pt.p * (1 - pt.p) * (uRow(0, pt.q) - uRow(1, pt.q));
        const dq = pt.q * (1 - pt.q) * (uCol(0, pt.p) - uCol(1, pt.p));
        pt.p = Math.min(1, Math.max(0, pt.p + dp * dt * 0.6)); pt.q = Math.min(1, Math.max(0, pt.q + dq * dt * 0.6));
        pt.trail.push([pt.q, pt.p]); if (pt.trail.length > 40) pt.trail.shift();
        ctx.strokeStyle = 'rgba(199,146,255,.35)'; ctx.lineWidth = 1; ctx.beginPath(); pt.trail.forEach(([q, p], i) => i ? ctx.lineTo(X(q), Y(p)) : ctx.moveTo(X(q), Y(p))); ctx.stroke();
        ctx.fillStyle = '#c792ff'; ctx.beginPath(); ctx.arc(X(pt.q), Y(pt.p), 2, 0, 7); ctx.fill();
        if (Math.random() < 0.003) { pt.p = Math.random(); pt.q = Math.random(); pt.trail = []; }
      }
    }
    // best response of row player to q: p=1 if uRow(0)>uRow(1)
    const brRow = [], brCol = [];
    for (let i = 0; i <= 400; i++) { const q = i / 400, d = uRow(0, q) - uRow(1, q); brRow.push([q, d > 0 ? 1 : d < 0 ? 0 : 0.5]); }
    for (let i = 0; i <= 400; i++) { const p = i / 400, d = uCol(0, p) - uCol(1, p); brCol.push([d > 0 ? 1 : d < 0 ? 0 : 0.5, p]); }
    const stepLine = (pts, color) => { ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); pts.forEach(([q, p], i) => i ? ctx.lineTo(X(q), Y(p)) : ctx.moveTo(X(q), Y(p))); ctx.stroke(); };
    stepLine(brRow, '#ff7ab6'); stepLine(brCol, '#5ed3a0');
    // Nash equilibria
    const NE = [];
    for (const r of [0, 1]) for (const c of [0, 1]) { if (A[r][c] >= A[1 - r][c] && B[r][c] >= B[r][1 - c]) NE.push([c === 0 ? 1 : 0, r === 0 ? 1 : 0, `(${G.rows[r]}, ${G.cols[c]})`]); }
    if (qStar > 0 && qStar < 1 && pStar > 0 && pStar < 1) NE.push([qStar, pStar, `mixed: p = ${pStar.toFixed(2)}, q = ${qStar.toFixed(2)}`]);
    NE.forEach(([q, p]) => { ctx.fillStyle = '#f5c46b'; ctx.shadowColor = '#f5c46b'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(X(q), Y(p), 9, 0, 7); ctx.fill(); ctx.shadowBlur = 0; });
    ctx.fillStyle = '#c3c9dc'; ctx.font = '13px JetBrains Mono'; ctx.textAlign = 'center';
    ctx.fillText(`q = P(column plays ${G.cols[0]})`, ox + S / 2, oy + S + 26);
    ctx.save(); ctx.translate(ox - 16, oy + S / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(`p = P(row plays ${G.rows[0]})`, 0, 0); ctx.restore();
    ctx.textAlign = 'left'; ctx.fillStyle = '#ff7ab6'; ctx.fillText('row best response', ox, oy - 12); ctx.fillStyle = '#5ed3a0'; ctx.fillText('column best response', ox + S - 170, oy - 12);
    const cell = (r, c) => `${String(A[r][c]).padStart(3)},${String(B[r][c]).padEnd(3)}`;
    out.set(`Payoffs (row, column)\n${''.padEnd(10)}${G.cols[0].slice(0, 8).padEnd(9)}${G.cols[1].slice(0, 8)}\n${G.rows[0].slice(0, 9).padEnd(10)}${cell(0, 0)}  ${cell(0, 1)}\n${G.rows[1].slice(0, 9).padEnd(10)}${cell(1, 0)}  ${cell(1, 1)}\n\nNash equilibria (gold):\n${NE.map(n => '• ' + n[2]).join('\n') || 'none in pure strategies'}`);
  });
}
