import { canvas2d, loop } from '../lib.js';

// Dihedral group Dₙ acting on a labelled regular polygon.
export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let n = 5;
  // state: element r^k s^f   (f = 0 or 1). Display angle animates.
  let k = 0, f = 0, angle = 0, flip = 1, history = [];
  const out = ui.readout();
  ui.slider('Number of sides n', 3, 10, 1, n, v => { n = v; reset(); });
  ui.buttons([
    ['Rotate r', () => apply('r')],
    ['Rotate r⁻¹', () => apply('r⁻¹')],
    ['Reflect s', () => apply('s')],
    ['Reset', reset],
  ]);
  function reset() { k = 0; f = 0; angle = 0; flip = 1; history = []; }
  function apply(g) {
    if (g === 's') { f ^= 1; k = (n - k) % n; }
    else { const d = g === 'r' ? 1 : -1; k = (k + (f ? -d : d) + n) % n; }
    history.push(g); if (history.length > 14) history.shift();
  }
  const name = () => (k === 0 && !f ? 'e' : (k ? (k === 1 ? 'r' : `r^${k}`) : '') + (f ? 's' : '')) ;

  loop(() => {
    const targetAngle = (2 * Math.PI * k) / n, targetFlip = f ? -1 : 1;
    let da = targetAngle - angle; da = Math.atan2(Math.sin(da), Math.cos(da));
    angle += da * 0.15; flip += (targetFlip - flip) * 0.15;
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    const R = Math.min(size.w, size.h) * 0.32, cx = size.w / 2, cy = size.h / 2;
    // reflection axis
    ctx.strokeStyle = '#3a4466'; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(cx, cy - R * 1.3); ctx.lineTo(cx, cy + R * 1.3); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#9aa3bf'; ctx.font = '13px system-ui'; ctx.fillText('axis of s', cx + 6, cy - R * 1.25);
    // fixed outline
    ctx.strokeStyle = '#1f2640'; ctx.lineWidth = 8; ctx.beginPath();
    for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 + 2 * Math.PI * i / n; ctx.lineTo(cx + R * Math.cos(t), cy + R * Math.sin(t)); }
    ctx.stroke();
    // moving polygon: apply reflection (x -> flip*x) after rotation
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = -Math.PI / 2 + 2 * Math.PI * i / n + angle;
      pts.push([cx + flip * R * Math.cos(t), cy + R * Math.sin(t)]);
    }
    ctx.fillStyle = 'rgba(122,162,255,.18)'; ctx.strokeStyle = '#7aa2ff'; ctx.lineWidth = 3;
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); ctx.fill(); ctx.stroke();
    // asymmetric marker to show orientation
    ctx.fillStyle = '#ff7ab6';
    const m = [(pts[0][0] * 2 + pts[1 % n][0] + cx * 2) / 5, (pts[0][1] * 2 + pts[1 % n][1] + cy * 2) / 5];
    ctx.beginPath(); ctx.arc(m[0], m[1], 9, 0, 7); ctx.fill();
    pts.forEach((p, i) => {
      ctx.fillStyle = `hsl(${i * 360 / n} 70% 60%)`;
      ctx.beginPath(); ctx.arc(p[0], p[1], 16, 0, 7); ctx.fill();
      ctx.fillStyle = '#000'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center'; ctx.fillText(i + 1, p[0], p[1] + 5);
    });
    ctx.textAlign = 'left';
    out.set(`Group: D${n}  (order ${2 * n})\nCurrent element: ${name()}\nMoves: ${history.join(' · ') || '—'}\n\nTry: r then s, versus s then r.`);
  });
}
