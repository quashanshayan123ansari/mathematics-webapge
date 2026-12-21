import { canvas2d, loop } from '../lib.js';

// Category of finite sets: functions f: A→B, g: B→C, h: C→D drawn as element maps; composition and associativity.
export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  const sizes = [4, 5, 4, 3];
  const names = ['A', 'B', 'C', 'D'];
  const colors = ['#f5c46b', '#ff7ab6', '#7aa2ff', '#5ed3a0'];
  const rnd = (n, m) => Array.from({ length: n }, () => Math.floor(Math.random() * m));
  let maps = [rnd(4, 5), rnd(5, 4), rnd(4, 3)];
  let show = 'g∘f';
  ui.buttons([['New f', () => { maps[0] = rnd(4, 5); }], ['New g', () => { maps[1] = rnd(5, 4); }], ['New h', () => { maps[2] = rnd(4, 3); }]]);
  ui.select('Highlight composite', ['none', 'g∘f', 'h∘g', 'h∘(g∘f)', '(h∘g)∘f'], show, v => { show = v; });
  const out = ui.readout();
  let tAnim = 0;

  loop((t, dt) => {
    tAnim += dt;
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    const top = 110, colX = k => size.w * (0.14 + k * 0.24), rowY = (k, i) => top + 40 + (i + 0.5) * Math.min(64, (size.h - top - 90) / 5);
    // abstract diagram at the top
    ctx.font = 'italic 600 22px Space Grotesk, serif'; ctx.textAlign = 'center';
    for (let k = 0; k < 4; k++) { ctx.fillStyle = colors[k]; ctx.fillText(names[k], colX(k), 48); }
    const arrow = (x1, y1, x2, y2, color, label, curve = 0) => {
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - curve;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx, my, x2, y2); ctx.stroke();
      const a = Math.atan2(y2 - my, x2 - mx);
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 10 * Math.cos(a - .4), y2 - 10 * Math.sin(a - .4)); ctx.lineTo(x2 - 10 * Math.cos(a + .4), y2 - 10 * Math.sin(a + .4)); ctx.fill();
      if (label) { ctx.font = 'italic 16px serif'; ctx.fillText(label, mx, my - 2 - (curve ? 4 : 6)); }
    };
    ['f', 'g', 'h'].forEach((l, k) => arrow(colX(k) + 16, 42, colX(k + 1) - 16, 42, '#8a93ad', l));
    const compEnd = { 'g∘f': [0, 2], 'h∘g': [1, 3], 'h∘(g∘f)': [0, 3], '(h∘g)∘f': [0, 3] }[show];
    if (compEnd) arrow(colX(compEnd[0]) + 12, 56, colX(compEnd[1]) - 12, 56, '#fff', show, -38);
    // sets
    for (let k = 0; k < 4; k++) {
      const n = sizes[k], x = colX(k), y0 = rowY(k, 0) - 30, y1 = rowY(k, n - 1) + 30;
      ctx.strokeStyle = colors[k] + '66'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, (y0 + y1) / 2, 34, (y1 - y0) / 2, 0, 0, 7); ctx.stroke();
      ctx.fillStyle = colors[k] + '14'; ctx.fill();
    }
    // element arrows
        for (let k = 0; k < 3; k++) for (let i = 0; i < sizes[k]; i++) {
      const j = maps[k][i];
      ctx.strokeStyle = '#3a4466'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(colX(k) + 10, rowY(k, i)); ctx.lineTo(colX(k + 1) - 10, rowY(k + 1, j)); ctx.stroke();
    }
    // trace one element at a time through the highlighted composite
    if (compEnd) {
      const [s0, s1] = compEnd;
      let cur = Math.floor(tAnim / 1.6) % sizes[s0];
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.shadowColor = '#fff'; ctx.shadowBlur = 10;
      for (let k = s0; k < s1; k++) { const nx = maps[k][cur]; ctx.beginPath(); ctx.moveTo(colX(k) + 10, rowY(k, cur)); ctx.lineTo(colX(k + 1) - 10, rowY(k + 1, nx)); ctx.stroke(); cur = nx; }
      ctx.shadowBlur = 0;
    }
    for (let k = 0; k < 4; k++) for (let i = 0; i < sizes[k]; i++) {
      ctx.fillStyle = colors[k]; ctx.beginPath(); ctx.arc(colX(k), rowY(k, i), 9, 0, 7); ctx.fill();
      ctx.fillStyle = '#05070d'; ctx.font = 'bold 11px JetBrains Mono, monospace'; ctx.fillText(i + 1, colX(k), rowY(k, i) + 4);
    }
    // associativity check
    let assoc = true; const gf = [], hg = [];
    for (let i = 0; i < sizes[0]; i++) gf.push(maps[1][maps[0][i]]);
    for (let i = 0; i < sizes[1]; i++) hg.push(maps[2][maps[1][i]]);
    for (let i = 0; i < sizes[0]; i++) if (maps[2][gf[i]] !== hg[maps[0][i]]) assoc = false;
    const fmtMap = (m, src, dst) => m.map((j, i) => `${src}${i + 1}→${dst}${j + 1}`).join(' ');
    const inj = m => new Set(m).size === m.length, surj = (m, n) => new Set(m).size === n;
    out.set(`f: ${fmtMap(maps[0], 'a', 'b')}\n   ${inj(maps[0]) ? 'injective' : 'not injective'}, ${surj(maps[0], 5) ? 'surjective' : 'not surjective'}\n\ng∘f: ${fmtMap(gf, 'a', 'c')}\nh∘g: ${fmtMap(hg, 'b', 'd')}\n\nh∘(g∘f) = (h∘g)∘f ? ${assoc ? 'yes ✓' : 'NO'}\n(always yes: composition is associative)`);
  });
}
