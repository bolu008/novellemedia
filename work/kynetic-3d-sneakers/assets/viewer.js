/* KYNETIC 3D viewer — procedurally built stylised sneaker (no external model files).
   Three.js pinned via import map on the host page. Exports initViewer(container). */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function extrude(shape, depth, bevel) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.92,
    bevelSegments: 4, curveSegments: 24, steps: 1
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}
function shapeFrom(pts) { /* pts: [ ['M',x,y], ['L',x,y], ['Q',cx,cy,x,y], ['C',...] ] */
  const s = new THREE.Shape();
  pts.forEach(function (p) {
    if (p[0] === 'M') s.moveTo(p[1], p[2]);
    else if (p[0] === 'L') s.lineTo(p[1], p[2]);
    else if (p[0] === 'Q') s.quadraticCurveTo(p[1], p[2], p[3], p[4]);
    else if (p[0] === 'C') s.bezierCurveTo(p[1], p[2], p[3], p[4], p[5], p[6]);
  });
  return s;
}

function buildShoe(mats) {
  const shoe = new THREE.Group();
  function add(geo, mat, x, y, z) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = true; m.receiveShadow = true;
    shoe.add(m); return m;
  }
  /* outsole */
  add(extrude(shapeFrom([
    ['M', -2.2, 0.16], ['Q', -2.34, 0.3, -2.3, 0.42], ['L', 1.7, 0.4],
    ['Q', 2.42, 0.42, 2.54, 0.24], ['Q', 2.5, 0.04, 1.95, 0.02],
    ['L', -1.65, 0.02], ['Q', -2.16, 0.02, -2.2, 0.16]
  ]), 0.9, 0.13), mats.sole);
  /* midsole accent stripe */
  add(extrude(shapeFrom([
    ['M', -2.24, 0.36], ['Q', -2.3, 0.52, -2.18, 0.6], ['L', 1.55, 0.56],
    ['Q', 2.38, 0.56, 2.5, 0.38], ['Q', 2.3, 0.3, 1.8, 0.3],
    ['L', -1.8, 0.3], ['Q', -2.2, 0.3, -2.24, 0.36]
  ]), 0.96, 0.1), mats.accent);
  /* upper */
  add(extrude(shapeFrom([
    ['M', -2.12, 0.48], ['Q', -2.2, 1.3, -2.02, 1.92], ['Q', -1.9, 2.04, -1.62, 2.0],
    ['Q', -1.5, 1.7, -1.05, 1.76], ['Q', -0.1, 1.42, 0.85, 1.06],
    ['Q', 1.75, 0.82, 2.34, 0.6], ['Q', 2.44, 0.52, 2.36, 0.46],
    ['L', -2.12, 0.46]
  ]), 0.76, 0.21), mats.upper);
  /* toe cap overlay */
  add(extrude(shapeFrom([
    ['M', 1.02, 0.44], ['Q', 1.28, 0.92, 1.62, 0.86], ['Q', 2.05, 0.76, 2.36, 0.6],
    ['Q', 2.46, 0.52, 2.38, 0.44], ['L', 1.02, 0.44]
  ]), 0.82, 0.2), mats.toe);
  /* heel counter */
  add(extrude(shapeFrom([
    ['M', -2.14, 0.44], ['Q', -2.22, 1.25, -2.04, 1.78], ['Q', -1.78, 1.52, -1.52, 1.34],
    ['Q', -1.38, 0.9, -1.42, 0.44], ['L', -2.14, 0.44]
  ]), 0.82, 0.2), mats.accent);
  /* side blade panels (both sides) */
  const blade = shapeFrom([
    ['M', -1.72, 0.74], ['Q', 0.1, 0.56, 1.78, 1.3], ['Q', 1.86, 1.36, 1.72, 1.34],
    ['Q', 0.35, 0.92, -1.18, 1.1], ['Q', -1.78, 1.02, -1.72, 0.74]
  ]);
  const bladeGeo = extrude(blade, 0.07, 0.02);
  add(bladeGeo, mats.accent, 0, 0, 0.56);
  add(bladeGeo.clone(), mats.accent, 0, 0, -0.63);
  /* ankle collar + opening */
  const collar = add(new THREE.TorusGeometry(0.5, 0.15, 18, 40), mats.dark, -1.42, 1.94, 0);
  collar.rotation.x = Math.PI / 2; collar.rotation.z = 0.1; collar.scale.set(1.3, 0.85, 1);
  const opening = add(new THREE.CircleGeometry(0.5, 32), mats.dark, -1.42, 1.9, 0);
  opening.rotation.x = -Math.PI / 2; opening.scale.set(1.3, 0.85, 1); opening.castShadow = false;
  /* tongue */
  const tongue = add(new THREE.CapsuleGeometry(0.33, 0.85, 8, 20), mats.toe, -0.52, 1.52, 0);
  tongue.rotation.z = 1.02; tongue.scale.set(1, 1, 1.15);
  const label = add(new THREE.BoxGeometry(0.34, 0.2, 0.04), mats.accent, -0.98, 1.94, 0);
  label.rotation.z = 0.55;
  /* heel pull tab */
  const tab = add(new THREE.TorusGeometry(0.19, 0.045, 12, 24, Math.PI), mats.accent, -2.1, 1.98, 0);
  tab.rotation.z = 0.5;
  /* air units in heel */
  [-1, 1].forEach(function (side) {
    const air = add(new THREE.SphereGeometry(0.24, 24, 18), mats.air, -1.62, 0.44, side * 0.5);
    air.scale.set(1.7, 0.72, 0.4);
  });
  /* laces: crossed tubes + eyelets along the tongue slope */
  const rows = [];
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    rows.push({ x: -0.92 + t * 1.62, y: 1.86 - t * 0.72, z: 0.3 });
  }
  const eyeletGeo = new THREE.SphereGeometry(0.055, 14, 12);
  rows.forEach(function (r) {
    [-1, 1].forEach(function (s) { add(eyeletGeo, mats.dark, r.x, r.y, s * r.z); });
  });
  function laceTube(a, b) {
    const mid = new THREE.Vector3((a.x + b.x) / 2, Math.max(a.y, b.y) + 0.09, (a.z + b.z) / 2);
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(a.x, a.y, a.z), mid, new THREE.Vector3(b.x, b.y, b.z)]);
    add(new THREE.TubeGeometry(curve, 20, 0.045, 10), mats.lace);
  }
  for (let i = 0; i < rows.length - 1; i++) {
    const a = rows[i], b = rows[i + 1];
    laceTube({ x: a.x, y: a.y + 0.03, z: -a.z }, { x: b.x, y: b.y + 0.03, z: b.z });
    laceTube({ x: a.x, y: a.y + 0.03, z: a.z }, { x: b.x, y: b.y + 0.03, z: -b.z });
  }
  laceTube({ x: rows[0].x, y: rows[0].y + 0.05, z: -rows[0].z }, { x: rows[0].x, y: rows[0].y + 0.05, z: rows[0].z });
  shoe.position.y = 0.06;
  return shoe;
}

export function initViewer(container, opts) {
  opts = opts || {};
  /* WebGL capability check -> throw so caller keeps the fallback visible */
  const test = document.createElement('canvas');
  if (!(window.WebGLRenderingContext && (test.getContext('webgl2') || test.getContext('webgl')))) {
    throw new Error('WebGL unavailable');
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', 'Interactive 3D model of the KYNETIC VOLT-01 concept sneaker. Drag to rotate, scroll or pinch to zoom.');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const CAM0 = new THREE.Vector3(4.6, 2.6, 6.4);
  camera.position.copy(CAM0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x22222a, 0.95));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(4, 7, 5); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -5; key.shadow.camera.right = 5;
  key.shadow.camera.top = 5; key.shadow.camera.bottom = -5;
  key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.PointLight(0xc6f135, 26, 22); rim.position.set(-6, 3.2, -4.5); scene.add(rim);
  const fill = new THREE.PointLight(0x8fb7ff, 10, 20); fill.position.set(5, 1.6, -5); scene.add(fill);

  const mats = {
    upper: new THREE.MeshPhysicalMaterial({ color: 0xc6f135, roughness: 0.55, metalness: 0.05, clearcoat: 0.25 }),
    toe: new THREE.MeshPhysicalMaterial({ color: 0x9dc41f, roughness: 0.55, metalness: 0.05, clearcoat: 0.25 }),
    accent: new THREE.MeshPhysicalMaterial({ color: 0x141416, roughness: 0.4, metalness: 0.1, clearcoat: 0.4 }),
    sole: new THREE.MeshStandardMaterial({ color: 0xf2f0e9, roughness: 0.7 }),
    lace: new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.85 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x17171c, roughness: 0.9 }),
    air: new THREE.MeshPhysicalMaterial({ color: 0xc6f135, roughness: 0.15, transmission: 0.35, transparent: true, opacity: 0.85, emissive: 0x3a4d08 })
  };
  const shoe = buildShoe(mats);
  const turntable = new THREE.Group();
  turntable.add(shoe);
  turntable.rotation.y = -0.55;
  scene.add(turntable);

  /* ground disc + volt ring */
  const ground = new THREE.Mesh(new THREE.CircleGeometry(3.6, 56),
    new THREE.MeshStandardMaterial({ color: 0x1b1b21, roughness: 0.95 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.receiveShadow = true;
  scene.add(ground);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.022, 10, 90),
    new THREE.MeshBasicMaterial({ color: 0xc6f135 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.005;
  scene.add(ring);
  const ring2 = ring.clone(); ring2.scale.setScalar(0.78);
  ring2.material = new THREE.MeshBasicMaterial({ color: 0x3a3a44 });
  scene.add(ring2);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0.95, 0);
  controls.enableDamping = true; controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 4.2; controls.maxDistance = 12;
  controls.maxPolarAngle = Math.PI * 0.55; controls.minPolarAngle = Math.PI * 0.14;
  controls.autoRotate = !reduced && opts.autoRotate !== false;
  controls.autoRotateSpeed = 1.6;
  controls.update();

  function resize() {
    const w = container.clientWidth || 600, h = container.clientHeight || 420;
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(container);
  window.addEventListener('resize', resize);

  let visible = true, raf = null;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.02 }).observe(container);
  }
  const clock = new THREE.Clock();
  function loop() {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    const t = clock.getElapsedTime();
    if (!reduced) shoe.position.y = 0.06 + Math.sin(t * 1.5) * 0.045;
    controls.update();
    renderer.render(scene, camera);
  }
  loop();

  const FINISHES = {
    matte: { roughness: 0.88, metalness: 0.0, clearcoat: 0.0 },
    gloss: { roughness: 0.22, metalness: 0.05, clearcoat: 0.9 },
    metallic: { roughness: 0.3, metalness: 0.9, clearcoat: 0.35 }
  };
  return {
    setColorway: function (cw) {
      if (!cw) return;
      mats.upper.color.set(cw.upper);
      const toe = new THREE.Color(cw.upper); toe.offsetHSL(0, 0.02, -0.13);
      mats.toe.color.copy(toe);
      mats.accent.color.set(cw.accent);
      mats.sole.color.set(cw.sole);
      mats.air.color.set(cw.accent === '#141416' || cw.accent === '#101013' ? '#c6f135' : cw.accent);
      if (cw.lace) mats.lace.color.set(cw.lace);
    },
    setFinish: function (name) {
      const f = FINISHES[name] || FINISHES.matte;
      [mats.upper, mats.toe, mats.accent].forEach(function (m) {
        m.roughness = f.roughness; m.metalness = f.metalness; m.clearcoat = f.clearcoat; m.needsUpdate = true;
      });
    },
    setLace: function (hex) { mats.lace.color.set(hex); },
    setAutoRotate: function (on) { controls.autoRotate = !!on && !reduced ? true : !!on; },
    isAutoRotate: function () { return controls.autoRotate; },
    reducedMotion: reduced,
    resetView: function () { camera.position.copy(CAM0); controls.target.set(0, 0.95, 0); turntable.rotation.y = -0.55; controls.update(); },
    snapshot: function () { renderer.render(scene, camera); return renderer.domElement.toDataURL('image/png'); },
    dispose: function () { cancelAnimationFrame(raf); renderer.dispose(); }
  };
}
