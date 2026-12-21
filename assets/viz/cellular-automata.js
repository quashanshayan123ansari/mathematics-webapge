import { canvas2d, loop, pointer } from '../lib.js';

// Conway's Game of Life and elementary 1D cellular automata.
const PATTERNS = {
  'Random soup': null,
  'Gosper glider gun': ['........................O', '......................O.O', '............OO......OO............OO', '...........O...O....OO............OO', 'OO........O.....O...OO', 'OO........O...O.OO....O.O', '..........O.....O.......O', '...........O...O', '............OO'],
  'Glider': ['.O', '..O', 'OOO'],
  'Pulsar': ['..OOO...OOO', '', 'O....O.O....O', 'O....O.O....O', 'O....O.O....O', '..OOO...OOO', '', '..OOO...OOO', 'O....O.O....O', 'O....O.O....O', 'O....O.O....O', '', '..OOO...OOO'],
  'R-pentomino': ['.OO', 'OO', '.O'],
};

export default function ({ stage, ui }) {
  const { canvas, ctx, size } = canvas2d(stage);
  let mode = 'Game of Life', cell = 9, rule = 110, running = true, speed = 12, pattern = 'Gosper glider gun';
  ui.select('Automaton', ['Game of Life', 'Elementary 1D rule'], mode, v => { mode = v; reset(); });
  ui.select('Life pattern', Object.keys(PATTERNS), pattern, v => { pattern = v; reset(); });
  ui.select('1D rule', ['30', '90', '110', '184', '45', '73'], String(rule), v => { rule = +v; reset(); });
  ui.slider('Cell size', 2, 14, 1, cell, v => { cell = v; reset(); });
  ui.slider('Generations / second', 1, 60, 1, speed, v => { speed = v; });
  ui.buttons([['Play / pause', () => { running = !running; }], ['Step', () => step()], ['Clear', () => { grid.fill(0); gen = 0; }], ['Reset', () => reset()]]);
  const out = ui.readout();
  let W, H, grid, next, gen = 0, row1d = 0;
  function reset() {
    W = Math.floor(size.w / cell); H = Math.floor(size.h / cell); grid = new Uint8Array(W * H); next = new Uint8Array(W * H); gen = 0; row1d = 0;
    if (mode === 'Game of Life') {
      const pat = PATTERNS[pattern];
      if (!pat) for (let i = 0; i < grid.length; i++) grid[i] = Math.random() < 0.28 ? 1 : 0;
      else { const ox = Math.floor(W / 2 - pat.reduce((m, r) => Math.max(m, r.length), 0) / 2), oy = Math.floor(H / 2 - pat.length / 2); pat.forEach((r, y) => [...r].forEach((c, x) => { if (c === 'O' && ox + x < W && oy + y < H) grid[(oy + y) * W + ox + x] = 1; })); }
    } else grid[Math.floor(W / 2)] = 1;
  }
  reset();
  let drawing = false, drawVal = 1;
  canvas.addEventListener('pointerdown', e => { if (mode !== 'Game of Life') return; drawing = true; const p = pointer(canvas, e), k = Math.floor(p.y / cell) * W + Math.floor(p.x / cell); drawVal = grid[k] ? 0 : 1; grid[k] = drawVal; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!drawing) return; const p = pointer(canvas, e); const x = Math.floor(p.x / cell), y = Math.floor(p.y / cell); if (x >= 0 && y >= 0 && x < W && y < H) grid[y * W + x] = drawVal; });
  canvas.addEventListener('pointerup', () => { drawing = false; });
  function step() {
    if (mode === 'Game of Life') {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) n += grid[((y + dy + H) % H) * W + (x + dx + W) % W];
        const a = grid[y * W + x]; next[y * W + x] = (n === 3 || (a && n === 2)) ? 1 : 0;
      }
      [grid, next] = [next, grid];
    } else {
      if (row1d >= H - 1) { grid.copyWithin(0, W); row1d = H - 2; }
      for (let x = 0; x < W; x++) { const l = grid[row1d * W + (x - 1 + W) % W], c = grid[row1d * W + x], r = grid[row1d * W + (x + 1) % W]; grid[(row1d + 1) * W + x] = (rule >> (l * 4 + c * 2 + r)) & 1; }
      row1d++;
    }
    gen++;
  }
  let acc = 0;
  loop((t, dt) => {
    if (running) { acc += dt * speed; while (acc >= 1) { step(); acc -= 1; } }
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    let alive = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (grid[y * W + x]) { alive++; ctx.fillStyle = mode === 'Game of Life' ? `hsl(${170 + (x / W) * 120} 80% 62%)` : `hsl(${200 + (y / H) * 120} 75% 62%)`; ctx.fillRect(x * cell, y * cell, cell - (cell > 3 ? 1 : 0), cell - (cell > 3 ? 1 : 0)); }
    if (mode === 'Game of Life') out.set(`Generation ${gen}\nLive cells: ${alive}\n\nRules: a live cell with 2 or 3\nneighbours survives; a dead cell\nwith exactly 3 is born.\nDraw with the mouse.\n\nLife is Turing complete: it can\nsimulate any computer.`);
    else out.set(`Rule ${rule} = ${rule.toString(2).padStart(8, '0')}₂\nneighbourhood 111 110 … 000\nmaps to those 8 bits in order.\n\n${rule === 110 ? 'Rule 110 is Turing complete.' : rule === 30 ? 'Rule 30 looks random; it was used\nas a random-number generator.' : rule === 90 ? 'Rule 90 draws Sierpiński’s\ntriangle: XOR of the neighbours.' : rule === 184 ? 'Rule 184 models traffic flow.' : ''}`);
  });
}
