import { canvas2d, loop } from '../lib.js';

// Modular multiplication circle (times tables mod n) + a toy RSA.
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const modpow = (b, e, m) => { let r = 1n; b = BigInt(b) % BigInt(m); e = BigInt(e); m = BigInt(m); while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return Number(r); };
const egcdInv = (a, m) => { let [or, r] = [a, m], [os, s] = [1, 0]; while (r) { const q = Math.floor(or / r); [or, r] = [r, or - q * r]; [os, s] = [s, os - q * s]; } return ((os % m) + m) % m; };
const PRIMES = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

export default function ({ stage, ui }) {
  const { ctx, size } = canvas2d(stage);
  let n = 200, k = 2, animate = true;
  ui.slider('Modulus n (points)', 10, 400, 1, n, v => { n = v; });
  const ks = ui.slider('Multiplier k', 2, 100, 0.01, k, v => { k = v; }, v => v.toFixed(2));
  ui.checkbox('Animate k', true, v => { animate = v; });
  let p = 61, q = 53, msg = 'MATH';
  ui.select('RSA prime p', PRIMES.map(String), String(p), v => { p = +v; rsa(); });
  ui.select('RSA prime q', PRIMES.map(String), String(q), v => { q = +v; rsa(); });
  ui.text('Message (letters)', msg, v => { msg = v.toUpperCase().replace(/[^A-Z ]/g, ''); rsa(); });
  const out = ui.readout();
  function rsa() {
    if (p === q) { out.set('Choose two different primes.'); return; }
    const N = p * q, phi = (p - 1) * (q - 1);
    let e = 3; while (gcd(e, phi) !== 1) e += 2;
    const d = egcdInv(e, phi);
    const m = [...msg].map(c => c === ' ' ? 0 : c.charCodeAt(0) - 64);
    const c = m.map(x => modpow(x, e, N));
    const back = c.map(x => modpow(x, d, N));
    out.set(`Toy RSA\nN = p·q = ${N}\nφ(N) = ${phi}\npublic  e = ${e}\nprivate d = ${d}  (e·d ≡ 1 mod φ)\n\nm  = ${m.join(' ')}\nc = mᵉ mod N:\n   ${c.join(' ')}\ncᵈ mod N:\n   ${back.join(' ')}\n→ ${back.map(x => x ? String.fromCharCode(64 + x) : ' ').join('')}`);
  }
  rsa();
  loop((t, dt) => {
    if (animate) { k += dt * 0.25; if (k > 100) k = 2; ks.set(k); }
    ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, size.w, size.h);
    const R = Math.min(size.w, size.h) * 0.43, cx = size.w / 2, cy = size.h / 2;
    const P = j => { const a = -Math.PI / 2 + 2 * Math.PI * j / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
    ctx.strokeStyle = '#1b2236'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 1;
    for (let j = 0; j < n; j++) {
      const a = P(j), b = P((j * k) % n);
      ctx.strokeStyle = `hsla(${(j / n) * 300 + 200}, 80%, 62%, 0.45)`;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    if (n <= 60) { ctx.fillStyle = '#8a93ad'; ctx.font = '11px JetBrains Mono, monospace'; ctx.textAlign = 'center'; for (let j = 0; j < n; j++) { const a = -Math.PI / 2 + 2 * Math.PI * j / n; ctx.fillText(j, cx + (R + 14) * Math.cos(a), cy + (R + 14) * Math.sin(a) + 4); } }
    ctx.fillStyle = '#c3c9dc'; ctx.font = '14px JetBrains Mono, monospace'; ctx.textAlign = 'left';
    ctx.fillText(`j → ${k.toFixed(2)}·j  (mod ${n})`, 16, 26);
  });
}
