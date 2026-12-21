import { canvas2d, loop, fmt } from '../lib.js';

// Unit circle unrolled into sine and cosine waves.
export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let theta = 0.8, speed = 0.8;
  const play = ui.checkbox('Animate', true);
  const angle = ui.slider('Angle θ (radians)', 0, 6.283, 0.01, theta, v => { theta = v; }, v => `${v.toFixed(2)} (${(v * 180 / Math.PI).toFixed(0)}°)`);
  ui.slider('Speed', 0.1, 3, 0.1, speed, v => { speed = v; });
  const showTan = ui.checkbox('Show tangent', false);
  const out = ui.readout();

  loop((t, dt) => {
    if (play.value) { theta = (theta + dt * speed) % (Math.PI * 2); angle.set(theta); }
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    const R = Math.min(size.h * 0.33, size.w * 0.16);
    const cx = R * 1.5 + 20, cy = size.h / 2;
    const waveX0 = cx + R * 1.6, waveW = size.w - waveX0 - 20, pxPerRad = waveW / (Math.PI * 2);
    // axes
    ctx.strokeStyle = '#252c45'; ctx.lineWidth = 1; ctx.beginPath();
    ctx.moveTo(cx - R * 1.3, cy); ctx.lineTo(size.w, cy); ctx.moveTo(cx, cy - R * 1.3); ctx.lineTo(cx, cy + R * 1.3);
    ctx.moveTo(waveX0, cy - R * 1.2); ctx.lineTo(waveX0, cy + R * 1.2);
    for (let k = 1; k <= 4; k++) { const x = waveX0 + k * Math.PI / 2 * pxPerRad; ctx.moveTo(x, cy - 5); ctx.lineTo(x, cy + 5); }
    ctx.stroke();
    ctx.fillStyle = '#5b6488'; ctx.font = '12px monospace'; ctx.textAlign = 'center';
    ['π/2', 'π', '3π/2', '2π'].forEach((l, k) => ctx.fillText(l, waveX0 + (k + 1) * Math.PI / 2 * pxPerRad, cy + 18));
    // circle
    ctx.strokeStyle = '#3a4466'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    // waves
    const wave = (fn, color) => {
      ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let x = 0; x <= waveW; x += 2) { const a = x / pxPerRad, y = cy - fn(a) * R; x ? ctx.lineTo(waveX0 + x, y) : ctx.moveTo(waveX0 + x, y); }
      ctx.stroke();
    };
    wave(Math.sin, '#ff7ab6'); wave(Math.cos, '#7aa2ff');
    if (showTan.value) {
      ctx.save(); ctx.beginPath(); ctx.rect(waveX0, cy - R * 1.4, waveW, R * 2.8); ctx.clip();
      ctx.strokeStyle = '#ffd36e'; ctx.lineWidth = 2; ctx.beginPath(); let pen = false;
      for (let x = 0; x <= waveW; x += 1) { const a = x / pxPerRad, v = Math.tan(a); if (Math.abs(v) > 3) { pen = false; continue; } const y = cy - v * R; pen ? ctx.lineTo(waveX0 + x, y) : ctx.moveTo(waveX0 + x, y); pen = true; }
      ctx.stroke(); ctx.restore();
    }
    const px = cx + R * Math.cos(theta), py = cy - R * Math.sin(theta);
    // angle arc
    ctx.strokeStyle = '#ffd36e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R * 0.22, 0, -theta, true); ctx.stroke();
    // radius, sin, cos segments
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#e8ebf5'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
    ctx.strokeStyle = '#7aa2ff'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, cy); ctx.stroke();
    ctx.strokeStyle = '#ff7ab6'; ctx.beginPath(); ctx.moveTo(px, cy); ctx.lineTo(px, py); ctx.stroke();
    if (showTan.value) { ctx.strokeStyle = '#ffd36e'; const tx = cx + R, ty = cy - R * Math.tan(theta); if (Math.abs(Math.tan(theta)) < 4) { ctx.beginPath(); ctx.moveTo(tx, cy); ctx.lineTo(tx, ty); ctx.stroke(); ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.stroke(); ctx.setLineDash([]); } }
    // connector to wave
    const wx = waveX0 + theta * pxPerRad;
    ctx.setLineDash([4, 5]); ctx.strokeStyle = '#ff7ab688'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(wx, py); ctx.stroke(); ctx.setLineDash([]);
    [[wx, py, '#ff7ab6'], [wx, cy - Math.cos(theta) * R, '#7aa2ff'], [px, py, '#fff']].forEach(([x, y, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); });
    ctx.textAlign = 'left'; ctx.font = '14px system-ui';
    ctx.fillStyle = '#ff7ab6'; ctx.fillText('sin θ', waveX0 + 8, cy - R * 1.1);
    ctx.fillStyle = '#7aa2ff'; ctx.fillText('cos θ', waveX0 + 60, cy - R * 1.1);
    out.set(`θ = ${fmt(theta)} rad = ${(theta * 180 / Math.PI).toFixed(1)}°\nsin θ = ${fmt(Math.sin(theta), 3)}\ncos θ = ${fmt(Math.cos(theta), 3)}\ntan θ = ${Math.abs(Math.cos(theta)) < 1e-3 ? 'undefined' : fmt(Math.tan(theta), 3)}\nsin² + cos² = ${fmt(Math.sin(theta) ** 2 + Math.cos(theta) ** 2, 3)}`);
  });
}
