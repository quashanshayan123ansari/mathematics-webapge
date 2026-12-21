import { canvas2d, loop } from '../lib.js';

// a × b as an area model, splitting b into tens and ones (distributive law).
export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let a = 7, b = 13, divisor = 4;
  ui.slider('a (rows)', 1, 20, 1, a, v => { a = v; });
  ui.slider('b (columns)', 1, 30, 1, b, v => { b = v; });
  const split = ui.checkbox('Split b into tens + ones', true);
  const div = ui.checkbox('Show division of a×b into groups', false);
  ui.slider('Group size for division', 2, 12, 1, divisor, v => { divisor = v; });
  const out = ui.readout();

  loop(() => {
    ctx.fillStyle = '#070910'; ctx.fillRect(0, 0, size.w, size.h);
    const pad = 50;
    const cell = Math.min((size.w - pad * 2) / Math.max(b, 10), (size.h - pad * 2) / Math.max(a, 8));
    const ox = (size.w - cell * b) / 2, oy = (size.h - cell * a) / 2 + 10;
    const tens = Math.floor(b / 10) * 10, ones = b - tens;
    const total = a * b;
    for (let r = 0; r < a; r++) for (let c = 0; c < b; c++) {
      const idx = r * b + c;
      let color;
      if (div.value) {
        const g = Math.floor(idx / divisor);
        const full = Math.floor(total / divisor);
        color = g < full ? `hsl(${(g * 47) % 360} 65% 58%)` : '#555c75';
      } else if (split.value) color = c < tens ? '#7aa2ff' : '#ff7ab6';
      else color = '#5ed3a0';
      ctx.fillStyle = color;
      ctx.fillRect(ox + c * cell + 1, oy + r * cell + 1, cell - 2, cell - 2);
    }
    ctx.fillStyle = '#e8ebf5'; ctx.font = '15px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(`b = ${b}`, ox + cell * b / 2, oy - 12);
    ctx.save(); ctx.translate(ox - 14, oy + cell * a / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(`a = ${a}`, 0, 0); ctx.restore();
    if (split.value && !div.value && tens && ones) {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(ox + tens * cell, oy - 4); ctx.lineTo(ox + tens * cell, oy + a * cell + 4); ctx.stroke();
    }
    let t = `${a} × ${b} = ${total}`;
    if (split.value && !div.value) t += `\n${a} × (${tens} + ${ones}) = ${a * tens} + ${a * ones}`;
    if (div.value) t += `\n${total} ÷ ${divisor} = ${Math.floor(total / divisor)} remainder ${total % divisor}`;
    out.set(t);
  });
}
