// Shared helpers for every visualization: 2D canvas, 3D scene and UI controls.
import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';

export { THREE };

/** Animation loop that pauses while the tab is hidden. fn(timeSeconds, dtSeconds) */
export function loop(fn) {
  let last = performance.now();
  let running = true;
  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    fn(now / 1000, dt);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return { stop() { running = false; } };
}

/**
 * A crisp, auto-resizing 2D canvas.
 * Returns { canvas, ctx, size: {w, h}, onResize(cb) }. Drawing uses CSS pixels.
 */
export function canvas2d(stage) {
  const canvas = document.createElement('canvas');
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const size = { w: 0, h: 0, dpr: 1 };
  const listeners = [];
  function resize() {
    const r = stage.getBoundingClientRect();
    size.dpr = Math.min(window.devicePixelRatio || 1, 2);
    size.w = Math.max(1, Math.floor(r.width));
    size.h = Math.max(1, Math.floor(r.height));
    canvas.width = Math.floor(size.w * size.dpr);
    canvas.height = Math.floor(size.h * size.dpr);
    ctx.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
    listeners.forEach(cb => cb(size));
  }
  new ResizeObserver(resize).observe(stage);
  resize();
  return { canvas, ctx, size, onResize(cb) { listeners.push(cb); } };
}

/** Pointer position in CSS pixels relative to the element. */
export function pointer(el, e) {
  const r = el.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}

/**
 * A math coordinate system on a 2D canvas: maps world (x, y) to screen pixels.
 * view = { cx, cy, scale } where scale is pixels per unit.
 */
export function plane(size, view) {
  return {
    X: x => size.w / 2 + (x - view.cx) * view.scale,
    Y: y => size.h / 2 - (y - view.cy) * view.scale,
    toWorld: (px, py) => ({ x: (px - size.w / 2) / view.scale + view.cx, y: -(py - size.h / 2) / view.scale + view.cy }),
    xMin: () => view.cx - size.w / 2 / view.scale,
    xMax: () => view.cx + size.w / 2 / view.scale,
    yMin: () => view.cy - size.h / 2 / view.scale,
    yMax: () => view.cy + size.h / 2 / view.scale,
  };
}

/** Draw grid lines and axes for a plane. */
export function drawAxes(ctx, size, P, { step = 1, labels = true } = {}) {
  ctx.save();
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#1a2035';
  ctx.beginPath();
  for (let x = Math.ceil(P.xMin() / step) * step; x <= P.xMax(); x += step) { ctx.moveTo(P.X(x), 0); ctx.lineTo(P.X(x), size.h); }
  for (let y = Math.ceil(P.yMin() / step) * step; y <= P.yMax(); y += step) { ctx.moveTo(0, P.Y(y)); ctx.lineTo(size.w, P.Y(y)); }
  ctx.stroke();
  ctx.strokeStyle = '#3a4466';
  ctx.beginPath();
  ctx.moveTo(P.X(0), 0); ctx.lineTo(P.X(0), size.h);
  ctx.moveTo(0, P.Y(0)); ctx.lineTo(size.w, P.Y(0));
  ctx.stroke();
  if (labels) {
    ctx.fillStyle = '#5b6488';
    ctx.font = '11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    for (let x = Math.ceil(P.xMin() / step) * step; x <= P.xMax(); x += step) {
      if (Math.abs(x) < 1e-9) continue;
      ctx.fillText(+x.toFixed(3), P.X(x), P.Y(0) + 14);
    }
    ctx.textAlign = 'right';
    for (let y = Math.ceil(P.yMin() / step) * step; y <= P.yMax(); y += step) {
      if (Math.abs(y) < 1e-9) continue;
      ctx.fillText(+y.toFixed(3), P.X(0) - 5, P.Y(y) + 4);
    }
  }
  ctx.restore();
}

/** Plot y = f(x) across the visible range. */
export function plotFn(ctx, P, f, color = '#7aa2ff', width = 2.5) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  let pen = false;
  const x0 = P.xMin(), x1 = P.xMax(), n = 600;
  for (let i = 0; i <= n; i++) {
    const x = x0 + (x1 - x0) * i / n;
    const y = f(x);
    if (!isFinite(y) || Math.abs(y) > 1e4) { pen = false; continue; }
    if (pen) ctx.lineTo(P.X(x), P.Y(y)); else ctx.moveTo(P.X(x), P.Y(y));
    pen = true;
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * A Three.js scene with orbit controls, lights and auto-resize.
 * Returns { scene, camera, renderer, controls, render() }.
 */
export function scene3d(stage, { cameraPos = [4, 3, 5], target = [0, 0, 0], fov = 50, background = 0x070910 } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  stage.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.01, 1000);
  camera.position.set(...cameraPos);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...target);
  controls.enableDamping = true;
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(5, 8, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x88aaff, 0.8);
  rim.position.set(-6, -3, -5);
  scene.add(rim);
  function resize() {
    const r = stage.getBoundingClientRect();
    renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
    camera.aspect = r.width / Math.max(1, r.height);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage);
  resize();
  return {
    scene, camera, renderer, controls,
    render() { controls.update(); renderer.render(scene, camera); },
  };
}

/** Build a parametric surface mesh. fn(u, v) -> [x, y, z]; u, v in [0, 1]. color(u, v, p) -> THREE.Color */
export function parametricGeometry(fn, segU, segV, color) {
  const pos = [], col = [], idx = [];
  for (let i = 0; i <= segU; i++) {
    for (let j = 0; j <= segV; j++) {
      const u = i / segU, v = j / segV;
      const p = fn(u, v);
      pos.push(p[0], p[1], p[2]);
      if (color) { const c = color(u, v, p); col.push(c.r, c.g, c.b); }
    }
  }
  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j, b = a + segV + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (color) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Overlay text box in the stage corner. */
export function overlay(stage) {
  const el = document.createElement('div');
  el.className = 'overlay';
  stage.appendChild(el);
  return { set(text) { el.textContent = text; } };
}

/* ---------------- UI controls ---------------- */
export function makeUI(panel) {
  function wrap(cls = 'ctl') {
    const d = document.createElement('div');
    d.className = cls;
    panel.appendChild(d);
    return d;
  }
  return {
    slider(label, min, max, step, value, onChange, fmt = v => v) {
      const d = wrap();
      d.innerHTML = '<div class="row"><span></span><span class="val"></span></div><input type="range">';
      d.querySelector('span').textContent = label;
      const val = d.querySelector('.val');
      const input = d.querySelector('input');
      Object.assign(input, { min, max, step, value });
      const fill = () => input.style.setProperty('--p', ((input.value - min) / (max - min) * 100) + '%');
      const update = () => { const v = parseFloat(input.value); val.textContent = fmt(v); fill(); onChange && onChange(v); };
      input.addEventListener('input', update);
      val.textContent = fmt(value); fill();
      return {
        get value() { return parseFloat(input.value); },
        set(v) { input.value = v; val.textContent = fmt(parseFloat(input.value)); fill(); },
        input,
      };
    },
    select(label, options, value, onChange) {
      const d = wrap();
      const l = document.createElement('div');
      l.textContent = label;
      const s = document.createElement('select');
      options.forEach(o => {
        const opt = document.createElement('option');
        if (typeof o === 'string') { opt.value = o; opt.textContent = o; } else { opt.value = o.value; opt.textContent = o.label; }
        s.appendChild(opt);
      });
      s.value = value;
      s.addEventListener('change', () => onChange && onChange(s.value));
      d.append(l, s);
      return { get value() { return s.value; }, el: s };
    },
    text(label, value, onChange) {
      const d = wrap();
      const l = document.createElement('div'); l.textContent = label;
      const t = document.createElement('input'); t.type = 'text'; t.value = value; t.spellcheck = false;
      t.addEventListener('input', () => onChange && onChange(t.value));
      d.append(l, t);
      return { get value() { return t.value; }, set(v) { t.value = v; }, el: t };
    },
    checkbox(label, value, onChange) {
      const d = wrap('ctl check');
      const c = document.createElement('input');
      c.type = 'checkbox';
      c.checked = value;
      const l = document.createElement('label');
      l.textContent = label;
      c.id = 'cb' + Math.random().toString(36).slice(2);
      l.htmlFor = c.id;
      c.addEventListener('change', () => onChange && onChange(c.checked));
      d.append(c, l);
      return { get value() { return c.checked; } };
    },
    buttons(list) {
      const d = wrap('btns');
      list.forEach(([label, fn]) => {
        const b = document.createElement('button');
        b.className = 'btn';
        b.textContent = label;
        b.addEventListener('click', fn);
        d.appendChild(b);
      });
      return d;
    },
    readout() {
      const d = wrap('readout');
      return { set(t) { d.textContent = t; } };
    },
  };
}

/** HSV (h in [0,1)) to [r,g,b] in [0,255]. */
export function hsv(h, s, v) {
  h = ((h % 1) + 1) % 1;
  const i = Math.floor(h * 6), f = h * 6 - i;
  const p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
  const m = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6];
  return [m[0] * 255, m[1] * 255, m[2] * 255];
}

export const fmt = (v, d = 2) => (Math.abs(v) < 1e-12 ? 0 : v).toFixed(d);
