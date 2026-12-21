import { canvas2d, loop, pointer } from '../lib.js';

// Entropy of a distribution and its Huffman code, with draggable probabilities.
const SYMS = 'ABCDEFGH'.split('');
function huffman(probs) {
  let nodes = probs.map((p, i) => ({ p, sym: SYMS[i], leaf: true }));
  if (nodes.length === 1) return { root: nodes[0], codes: { [nodes[0].sym]: '0' } };
  while (nodes.length > 1) {
    nodes.sort((a, b) => a.p - b.p);
    const [a, b] = nodes.splice(0, 2);
    nodes.push({ p: a.p + b.p, l: a, r: b });
  }
  const codes = {};
  const walk = (n, c) => { if (n.leaf) codes[n.sym] = c || '0'; else { walk(n.l, c + '0'); walk(n.r, c + '1'); } };
  walk(nodes[0], '');
  return { root: nodes[0], codes };
}

export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let w = [40, 20, 12, 10, 8, 5, 3, 2];
  ui.buttons([['Uniform', () => { w = w.map(() => 10); }], ['Skewed', () => { w = [40, 20, 12, 10, 8, 5, 3, 2]; }], ['Powers of ½', () => { w = [64, 32, 16, 8, 4, 2, 1, 1]; }], ['Almost certain', () => { w = [95, 1, 1, 1, 0.5, 0.5, 0.5, 0.5]; }]]);
  const out = ui.readout();
  let drag = -1;
  const bars = () => { const left = 40, W = Math.min(size.w * 0.42, 460), bw = W / w.length; return { left, W, bw, top: 60, H: size.h - 140 }; };
  canvas.addEventListener('pointerdown', e => { const p = pointer(canvas, e), B = bars(); const i = Math.floor((p.x - B.left) / B.bw); if (i >= 0 && i < w.length) { drag = i; setH(p); } canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (drag >= 0) setH(pointer(canvas, e)); });
  canvas.addEventListener('pointerup', () => { drag = -1; });
  function setH(p) { const B = bars(); const tot = w.reduce((a, b) => a + b, 0) - w[drag]; const frac = Math.max(0.002, Math.min(0.98, (B.top + B.H - p.y) / B.H)); w[drag] = frac * tot / (1 - frac); }

  loop(() => {
    const tot = w.reduce((a, b) => a + b, 0), probs = w.map(x => x / tot);
    const H = -probs.reduce((s, p) => s + (p > 0 ? p * Math.log2(p) : 0), 0);
    const { root, codes } = huffman(probs);
    const L = probs.reduce((s, p, i) => s + p * codes[SYMS[i]].length, 0);
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    const B = bars();
    probs.forEach((p, i) => {
      const h = p * B.H, x = B.left + i * B.bw;
      const g = ctx.createLinearGradient(0, B.top + B.H - h, 0, B.top + B.H); g.addColorStop(0, `hsl(${190 + i * 18} 80% 65%)`); g.addColorStop(1, `hsl(${190 + i * 18} 80% 30%)`);
      ctx.fillStyle = g; ctx.fillRect(x + 4, B.top + B.H - h, B.bw - 8, h);
      ctx.fillStyle = '#e8ebf5'; ctx.font = '600 15px Space Grotesk'; ctx.textAlign = 'center'; ctx.fillText(SYMS[i], x + B.bw / 2, B.top + B.H + 20);
      ctx.font = '11px JetBrains Mono'; ctx.fillStyle = '#8a93ad'; ctx.fillText(p.toFixed(3), x + B.bw / 2, B.top + B.H - h - 22);
      ctx.fillStyle = '#f5c46b'; ctx.fillText(codes[SYMS[i]], x + B.bw / 2, B.top + B.H - h - 8);
    });
    ctx.textAlign = 'left'; ctx.fillStyle = '#8a93ad'; ctx.font = '13px JetBrains Mono'; ctx.fillText('drag bars to set probabilities · yellow = Huffman codeword', B.left, 30);
    // tree on the right
    const tx0 = B.left + B.W + 50, tx1 = size.w - 30;
    let leafX = 0; const leaves = [];
    const place = (n, d) => { n.d = d; if (n.leaf) { n.x = leafX++; leaves.push(n); } else { place(n.l, d + 1); place(n.r, d + 1); n.x = (n.l.x + n.r.x) / 2; } };
    place(root, 0);
    const maxD = Math.max(...leaves.map(n => n.d), 1);
    const X = n => tx0 + (n.x + 0.5) / leafX * (tx1 - tx0), Y = n => 70 + n.d / maxD * (size.h - 160);
    const draw = n => { if (n.leaf) return; [[n.l, '0'], [n.r, '1']].forEach(([c, bit]) => { ctx.strokeStyle = bit === '0' ? '#7aa2ff' : '#ff7ab6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(n), Y(n)); ctx.lineTo(X(c), Y(c)); ctx.stroke(); ctx.fillStyle = ctx.strokeStyle; ctx.font = '11px JetBrains Mono'; ctx.fillText(bit, (X(n) + X(c)) / 2 + (bit === '0' ? -12 : 5), (Y(n) + Y(c)) / 2); draw(c); }); };
    draw(root);
    const dot = n => { ctx.fillStyle = n.leaf ? '#f5c46b' : '#3a4466'; ctx.beginPath(); ctx.arc(X(n), Y(n), n.leaf ? 12 : 5, 0, 7); ctx.fill(); if (n.leaf) { ctx.fillStyle = '#05070d'; ctx.font = 'bold 12px Space Grotesk'; ctx.textAlign = 'center'; ctx.fillText(n.sym, X(n), Y(n) + 4); ctx.textAlign = 'left'; } else { dot(n.l); dot(n.r); } };
    dot(root);
    out.set(`Entropy H = −Σ p log₂ p\n        = ${H.toFixed(4)} bits/symbol\nHuffman average length\n      L = ${L.toFixed(4)} bits/symbol\nFixed-length code: 3 bits\n\nShannon: H ≤ L < H + 1  ✓\nEfficiency H/L = ${(100 * H / L).toFixed(1)}%`);
  });
}
