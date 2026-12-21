import { THREE, scene3d, loop } from '../lib.js';

// Propositional formulas in p, q, r evaluated on the Boolean cube {0,1}³.
function parse(src) {
  const s = src.replace(/\s+/g, '').replace(/<->|↔|<=>|≡/g, '≡').replace(/->|→|=>/g, '→').replace(/[&∧·]|and/gi, '∧').replace(/[|∨+]|or/gi, '∨').replace(/[!¬~]|not/gi, '¬').replace(/xor|⊕|\^/gi, '⊕');
  let i = 0;
  const peek = () => s[i];
  function primary() {
    const c = s[i];
    if (c === '¬') { i++; const a = primary(); return v => !a(v); }
    if (c === '(') { i++; const e = equiv(); if (s[i] !== ')') throw new Error('missing )'); i++; return e; }
    if ('pqr'.includes(c)) { i++; return v => v[c]; }
    if (c === '1' || c === 'T') { i++; return () => true; }
    if (c === '0' || c === 'F') { i++; return () => false; }
    throw new Error(c ? `unexpected "${c}"` : 'unexpected end');
  }
  function and() { let a = primary(); while (peek() === '∧') { i++; const b = primary(), x = a; a = v => x(v) && b(v); } return a; }
  function xor() { let a = and(); while (peek() === '⊕') { i++; const b = and(), x = a; a = v => x(v) !== b(v); } return a; }
  function or() { let a = xor(); while (peek() === '∨') { i++; const b = xor(), x = a; a = v => x(v) || b(v); } return a; }
  function imp() { const a = or(); if (peek() === '→') { i++; const b = imp(); return v => !a(v) || b(v); } return a; }
  function equiv() { let a = imp(); while (peek() === '≡') { i++; const b = imp(), x = a; a = v => x(v) === b(v); } return a; }
  const f = equiv();
  if (i !== s.length) throw new Error(`unexpected "${s[i]}"`);
  return f;
}
const PRESETS = ['p ∧ q', 'p ∨ q ∨ r', 'p → q', '(p → q) ∧ (q → r) → (p → r)', 'p ⊕ q ⊕ r', '¬(p ∧ q) ↔ (¬p ∨ ¬q)', '(p ∨ q) ∧ (¬p ∨ r) ∧ ¬r', 'p ∧ ¬p', '(p ∧ q) ∨ (q ∧ r) ∨ (p ∧ r)'];

export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [3.4, 2.6, 4.2], target: [0, 0, 0] });
  let f = parse(PRESETS[3]);
  const txt = ui.text('Formula (use ¬ ∧ ∨ → ↔ ⊕ or ! & | -> <-> ^)', PRESETS[3], v => { try { f = parse(v); txt.el.style.borderColor = ''; update(); } catch (e) { txt.el.style.borderColor = '#ff5c7a'; out.set('Parse error: ' + e.message); } });
  ui.select('Examples', PRESETS, PRESETS[3], v => { txt.set(v); f = parse(v); update(); });
  const spin = ui.checkbox('Auto-rotate', true);
  const out = ui.readout();

  const group = new THREE.Group(); S.scene.add(group);
  const corners = [];
  for (let k = 0; k < 8; k++) {
    const v = { p: !!(k & 1), q: !!(k & 2), r: !!(k & 4) };
    const pos = new THREE.Vector3(v.p ? 1 : -1, v.q ? 1 : -1, v.r ? 1 : -1);
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 32), new THREE.MeshStandardMaterial({ color: 0x333a55, emissive: 0x000000, roughness: 0.3 }));
    m.position.copy(pos); group.add(m);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 24), new THREE.MeshBasicMaterial({ color: 0xf5c46b, transparent: true, opacity: 0, depthWrite: false }));
    halo.position.copy(pos); group.add(halo);
    // label sprite
    const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d');
    g.font = 'bold 30px JetBrains Mono, monospace'; g.fillStyle = '#c3c9dc'; g.textAlign = 'center'; g.fillText(`${+v.p}${+v.q}${+v.r}`, 64, 42);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    sp.scale.set(0.6, 0.3, 1); sp.position.copy(pos).multiplyScalar(1.38); group.add(sp);
    corners.push({ v, m, halo });
  }
  // edges, coloured by axis
  const axisCol = [0xff7ab6, 0x5ed3a0, 0x7aa2ff];
  for (let a = 0; a < 8; a++) for (let bit = 0; bit < 3; bit++) {
    const b = a ^ (1 << bit); if (b < a) continue;
    const g = new THREE.BufferGeometry().setFromPoints([corners[a].m.position, corners[b].m.position]);
    group.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: axisCol[bit], transparent: true, opacity: 0.55 })));
  }
  const axisLabel = (t, color, pos) => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.font = 'italic bold 44px serif'; g.fillStyle = color; g.textAlign = 'center'; g.fillText(t, 32, 46); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true })); s.scale.setScalar(0.45); s.position.set(...pos); group.add(s); };
  axisLabel('p', '#ff7ab6', [0, -1.55, -1.55]); axisLabel('q', '#5ed3a0', [-1.55, 0, -1.55]); axisLabel('r', '#7aa2ff', [-1.55, -1.55, 0]);

  function update() {
    let rows = ' p q r │ f\n───────┼──\n', t = 0;
    corners.forEach(c => {
      const val = f(c.v); if (val) t++;
      c.m.material.color.setHex(val ? 0xf5c46b : 0x2a3150);
      c.m.material.emissive.setHex(val ? 0x6b4a10 : 0x000000);
      c.halo.material.opacity = val ? 0.18 : 0;
    });
    [...corners].sort((a, b) => (+b.v.p * 4 + +b.v.q * 2 + +b.v.r) - (+a.v.p * 4 + +a.v.q * 2 + +a.v.r)).forEach(c => { rows += ` ${c.v.p ? 'T' : 'F'} ${c.v.q ? 'T' : 'F'} ${c.v.r ? 'T' : 'F'} │ ${f(c.v) ? 'T' : 'F'}\n`; });
    const kind = t === 8 ? 'TAUTOLOGY (true everywhere)' : t === 0 ? 'CONTRADICTION (never true)' : `satisfiable: ${t} of 8 assignments`;
    out.set(rows + '\n' + kind);
  }
  update();
  loop((time, dt) => { if (spin.value) group.rotation.y += dt * 0.35; corners.forEach((c, k) => c.halo.scale.setScalar(1 + 0.12 * Math.sin(time * 3 + k))); S.render(); });
}
