import { canvas2d, pointer, hsv } from '../lib.js';

// Mandelbrot and Julia sets with click-to-zoom.
export default function ({ stage, ui }) {
  const { canvas, ctx, size, onResize } = canvas2d(stage);
  let view = { x: -0.6, y: 0, w: 3.4 }, iters = 200, mode = 'Mandelbrot', jc = { re: -0.8, im: 0.156 };
  ui.select('Set', ['Mandelbrot', 'Julia'], mode, v => { mode = v; view = mode === 'Julia' ? { x: 0, y: 0, w: 3.4 } : { x: -0.6, y: 0, w: 3.4 }; draw(); });
  ui.slider('Iterations', 50, 2000, 50, iters, v => { iters = v; draw(); });
  ui.slider('Julia c (real)', -1.5, 0.5, 0.005, jc.re, v => { jc.re = v; if (mode === 'Julia') draw(); });
  ui.slider('Julia c (imag)', -1, 1, 0.005, jc.im, v => { jc.im = v; if (mode === 'Julia') draw(); });
  ui.buttons([['Reset view', () => { view = mode === 'Julia' ? { x: 0, y: 0, w: 3.4 } : { x: -0.6, y: 0, w: 3.4 }; draw(); }]]);
  const out = ui.readout();

  const zoom = (e, f) => {
    e.preventDefault();
    const p = pointer(canvas, e), scale = view.w / size.w;
    view.x += (p.x - size.w / 2) * scale; view.y -= (p.y - size.h / 2) * scale; view.w *= f; draw();
  };
  canvas.addEventListener('click', e => zoom(e, e.shiftKey ? 2.5 : 0.4));
  canvas.addEventListener('contextmenu', e => zoom(e, 2.5));

  let job = 0;
  function draw() {
    const my = ++job;
    const W = Math.floor(size.w * size.dpr), H = Math.floor(size.h * size.dpr);
    const img = ctx.createImageData(W, H), d = img.data;
    const scale = view.w / W;
    const pal = new Uint8Array(256 * 3);
    for (let i = 0; i < 256; i++) { const c = hsv(0.62 + i / 256 * 1.5, 0.75, Math.min(1, 0.25 + i / 120)); pal.set(c, i * 3); }
    let row = 0;
    const chunk = () => {
      if (my !== job) return;
      const end = Math.min(H, row + 40);
      for (; row < end; row++) {
        const ci = view.y - (row - H / 2) * scale;
        for (let col = 0; col < W; col++) {
          const cr = view.x + (col - W / 2) * scale;
          let zr, zi, ar, ai;
          if (mode === 'Mandelbrot') { zr = 0; zi = 0; ar = cr; ai = ci; } else { zr = cr; zi = ci; ar = jc.re; ai = jc.im; }
          let n = 0, zr2 = zr * zr, zi2 = zi * zi;
          while (n < iters && zr2 + zi2 < 256) { zi = 2 * zr * zi + ai; zr = zr2 - zi2 + ar; zr2 = zr * zr; zi2 = zi * zi; n++; }
          const k = (row * W + col) * 4;
          if (n >= iters) { d[k] = d[k + 1] = d[k + 2] = 0; }
          else { const sm = n + 1 - Math.log2(Math.log2(zr2 + zi2) / 2); const idx = (Math.floor(sm * 4) % 256) * 3; d[k] = pal[idx]; d[k + 1] = pal[idx + 1]; d[k + 2] = pal[idx + 2]; }
          d[k + 3] = 255;
        }
      }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.putImageData(img, 0, 0); ctx.restore();
      if (row < H) requestAnimationFrame(chunk);
    };
    chunk();
    out.set(`Centre: ${view.x.toPrecision(8)} ${view.y >= 0 ? '+' : '−'} ${Math.abs(view.y).toPrecision(8)}i\nZoom: ×${(3.4 / view.w).toExponential(2)}\n${mode === 'Julia' ? `c = ${jc.re.toFixed(3)} ${jc.im >= 0 ? '+' : '−'} ${Math.abs(jc.im).toFixed(3)}i` : 'z ← z² + c, z₀ = 0'}`);
  }
  onResize(draw);
  draw();
}
