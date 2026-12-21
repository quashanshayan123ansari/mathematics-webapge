import { THREE, scene3d, loop } from '../lib.js';

// Rotations as unit quaternions: axis–angle control, SLERP between orientations, and the trail of the nose.
export default function ({ stage, ui }) {
  const S = scene3d(stage, { cameraPos: [4.5, 3, 5.5] });
  let mode = 'SLERP tour', ax = 0.3, ay = 1, az = 0.2, ang = 120, speed = 1;
  ui.select('Mode', ['SLERP tour', 'Axis and angle'], mode, v => { mode = v; });
  ui.slider('Axis x', -1, 1, 0.01, ax, v => { ax = v; }, v => v.toFixed(2));
  ui.slider('Axis y', -1, 1, 0.01, ay, v => { ay = v; }, v => v.toFixed(2));
  ui.slider('Axis z', -1, 1, 0.01, az, v => { az = v; }, v => v.toFixed(2));
  ui.slider('Angle θ (deg)', 0, 720, 1, ang, v => { ang = v; }, v => v + '°');
  ui.slider('Speed', 0.2, 3, 0.1, speed, v => { speed = v; });
  const out = ui.readout();

  // reference sphere
  S.scene.add(new THREE.Mesh(new THREE.SphereGeometry(2, 48, 32), new THREE.MeshBasicMaterial({ color: 0x7aa2ff, wireframe: true, transparent: true, opacity: 0.06 })));
  S.scene.add(new THREE.AxesHelper(2.3));
  // the object: a stylised "plane" made of simple shapes
  const obj = new THREE.Group(); obj.scale.setScalar(1.35); S.scene.add(obj);
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.2, flatShading: true });
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.8, 6), mat(0xe8ebf5)); body.rotation.z = -Math.PI / 2; obj.add(body);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 2.2), mat(0x7aa2ff)); wing.position.x = -0.1; obj.add(wing);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.6, 0.05), mat(0xff7ab6)); tail.position.set(-0.75, 0.3, 0); obj.add(tail);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), new THREE.MeshBasicMaterial({ color: 0xf5c46b })); nose.position.x = 1.5; obj.add(nose);
  // axis arrow
  const axisArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(), 2.6, 0x5ed3a0, 0.2, 0.12); S.scene.add(axisArrow);
  // trail
  const N = 900, tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); tg.setDrawRange(0, 0);
  S.scene.add(new THREE.Line(tg, new THREE.LineBasicMaterial({ color: 0xf5c46b, transparent: true, opacity: 0.8 })));
  let tn = 0;
  const randQ = () => new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28));
  let qa = new THREE.Quaternion(), qb = randQ(), s = 0;
  const q = new THREE.Quaternion(), tmp = new THREE.Vector3();

  loop((t, dt) => {
    if (mode === 'SLERP tour') {
      s += dt * 0.35 * speed;
      if (s >= 1) { s = 0; qa = qb.clone(); qb = randQ(); }
      const e = s * s * (3 - 2 * s);
      q.slerpQuaternions(qa, qb, e);
      // show the axis of the step from qa to qb
      const d = qa.clone().invert().premultiply(qb); const ww = Math.min(1, Math.abs(d.w));
      tmp.set(d.x, d.y, d.z); if (tmp.lengthSq() > 1e-9) axisArrow.setDirection(tmp.normalize().multiplyScalar(Math.sign(d.w) || 1));
      void ww;
    } else {
      const axis = new THREE.Vector3(ax, ay, az); if (axis.lengthSq() < 1e-6) axis.set(0, 1, 0); axis.normalize();
      const th = (ang * Math.PI / 180) * (0.5 + 0.5 * Math.sin(t * 0.6 * speed));
      q.setFromAxisAngle(axis, th);
      axisArrow.setDirection(axis);
    }
    obj.quaternion.copy(q);
    obj.updateMatrixWorld();
    nose.getWorldPosition(tmp);
    const arr = tg.attributes.position.array;
    if (tn >= N) { arr.copyWithin(0, 3); tn = N - 1; }
    arr.set([tmp.x, tmp.y, tmp.z], tn * 3); tn++; tg.setDrawRange(0, tn); tg.attributes.position.needsUpdate = true;
    const half = Math.acos(Math.max(-1, Math.min(1, q.w)));
    out.set(`q = w + xi + yj + zk\nw = ${q.w.toFixed(3)}\nx = ${q.x.toFixed(3)}\ny = ${q.y.toFixed(3)}\nz = ${q.z.toFixed(3)}\n|q| = ${Math.hypot(q.w, q.x, q.y, q.z).toFixed(3)}\nrotation angle = ${(2 * half * 180 / Math.PI).toFixed(1)}°\n\nq and −q give the same rotation:\nSU(2) double-covers SO(3).`);
    S.render();
  });
}
