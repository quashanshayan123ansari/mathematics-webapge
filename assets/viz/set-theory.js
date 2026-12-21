import { canvas2d, loop, pointer } from '../lib.js';

// Three draggable circles; each pixel is shaded if it satisfies the chosen set expression.
const EXPR = {
  'A ∪ B': (a, b) => a || b,
  'A ∩ B': (a, b) => a && b,
  'A − B': (a, b) => a && !b,
  'A Δ B (symmetric difference)': (a, b) => a !== b,
  '(A ∪ B)ᶜ': (a, b) => !(a || b),
  'Aᶜ ∩ Bᶜ (De Morgan)': (a, b) => !a && !b,
  'A ∩ B ∩ C': (a, b, c) => a && b && c,
  '(A ∩ B) ∪ C': (a, b, c) => (a && b) || c,
  'A ∩ (B ∪ C)': (a, b, c) => a && (b || c),
  'Exactly one of A, B, C': (a, b, c) => (a + b + c) === 1,
};

export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let expr = 'A ∪ B';
  ui.select('Set expression', Object.keys(EXPR), expr, v => { expr = v; });
  const showC = ui.checkbox('Show set C', true, () => {});
  const out = ui.readout();

  const circles = [
    { name: 'A', x: -0.22, y: -0.08, color: '#ff7ab6' },
    { name: 'B', x: 0.22, y: -0.08, color: '#7aa2ff' },
    { name: 'C', x: 0, y: 0.26, color: '#5ed3a0' },
  ];
  let drag = null;
  const R = () => Math.min(size.w, size.h) * 0.27;
  const S = c => ({ x: size.w / 2 + c.x * Math.min(size.w, size.h), y: size.h / 2 + c.y * Math.min(size.w, size.h) });

  canvas.addEventListener('pointerdown', e => {
    const p = pointer(canvas, e);
    drag = circles.filter((c, i) => i < 2 || showC.value).find(c => { const s = S(c); return Math.hypot(p.x - s.x, p.y - s.y) < R() * 0.4; });
    if (!drag) drag = circles.filter((c, i) => i < 2 || showC.value).find(c => { const s = S(c); return Math.hypot(p.x - s.x, p.y - s.y) < R(); });
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag) return;
    const p = pointer(canvas, e), m = Math.min(size.w, size.h);
    drag.x = (p.x - size.w / 2) / m; drag.y = (p.y - size.h / 2) / m;
  });
  canvas.addEventListener('pointerup', () => { drag = null; });

  let img = null;
  const off = document.createElement('canvas'), octx = off.getContext('2d');
  loop(() => {
    const step = 3;
    const W = Math.ceil(size.w / step), H = Math.ceil(size.h / step);
    if (!img || img.width !== W || img.height !== H) img = new ImageData(W, H);
    const d = img.data, r = R(), sc = circles.map(S), useC = showC.value, f = EXPR[expr];
    let count = 0, inA = 0, inB = 0, inAB = 0;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const x = i * step, y = j * step;
      const a = Math.hypot(x - sc[0].x, y - sc[0].y) < r;
      const b = Math.hypot(x - sc[1].x, y - sc[1].y) < r;
      const c = useC && Math.hypot(x - sc[2].x, y - sc[2].y) < r;
      const on = f(a, b, c);
      if (on) count++;
      if (a) inA++; if (b) inB++; if (a && b) inAB++;
      const k = (j * W + i) * 4;
      d[k] = on ? 255 : 10; d[k + 1] = on ? 196 : 12; d[k + 2] = on ? 92 : 22; d[k + 3] = on ? 150 : 255;
    }
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    if (off.width !== W || off.height !== H) { off.width = W; off.height = H; }
    octx.putImageData(img, 0, 0);
    {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(off, 0, 0, W * step, H * step);
      // universe box
      ctx.strokeStyle = '#3a4466'; ctx.lineWidth = 1.5;
      ctx.strokeRect(8, 8, size.w - 16, size.h - 16);
      ctx.fillStyle = '#9aa3bf'; ctx.font = '14px system-ui'; ctx.fillText('U (universe)', 18, 30);
      circles.forEach((c, i) => {
        if (i === 2 && !useC) return;
        const s = sc[i];
        ctx.strokeStyle = c.color; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = c.color; ctx.font = 'bold 22px system-ui';
        const dx = s.x - size.w / 2, dy = s.y - size.h / 2, L = Math.hypot(dx, dy) || 1;
        ctx.fillText(c.name, s.x + dx / L * r * 0.6 - 7, s.y + dy / L * r * 0.6 + 8);
      });
    }
    const total = W * H;
    out.set(`Shaded: ${(100 * count / total).toFixed(1)}% of U\n|A| + |B| − |A∩B| = ${inA} + ${inB} − ${inAB}\n= ${inA + inB - inAB} cells = |A∪B|`);
  });
}
