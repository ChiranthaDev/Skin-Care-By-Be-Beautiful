/**
 * The 3D jar. Geometry is built here from the proportions of the real 50 g jar;
 * the label and lid pictures are unwrapped from the product photo.
 */
import * as THREE from "three";

export type JarScene = {
  setProgress: (p: number) => void;
  setPointer: (x: number, y: number) => void;
  resize: () => void;
  start: () => void;
  stop: () => void;
  dispose: () => void;
};

type Key = {
  p: number;
  x: number;
  y: number;
  s: number;
  rx: number;
  ry: number;
  rz: number;
  lidY: number;
  /** 0 = lid on its thread, 1 = lid floating on its own */
  free: number;
  lidTurn: number;
  burst: number;
};

const TAU = Math.PI * 2;

/** Desktop choreography. p is scroll progress, 0 to 1. */
const WIDE: Key[] = [
  { p: 0.0, x: 1.6, y: -0.12, s: 1.14, rx: 0.5, ry: -0.36, rz: -0.14, lidY: 0, free: 0, lidTurn: 0, burst: 0 },
  { p: 0.08, x: 1.45, y: -0.1, s: 1.14, rx: 0.46, ry: -0.1, rz: -0.1, lidY: 0, free: 0, lidTurn: 0, burst: 0 },
  { p: 0.25, x: 0.0, y: 0.0, s: 1.04, rx: 0.1, ry: TAU, rz: 0.02, lidY: 0, free: 0, lidTurn: 0, burst: 0.06 },
  { p: 0.36, x: 0.0, y: -0.08, s: 1.08, rx: 0.18, ry: TAU + 0.1, rz: 0, lidY: 0, free: 0, lidTurn: 0, burst: 0.08 },
  { p: 0.48, x: 0.0, y: -0.55, s: 1.18, rx: 0.34, ry: TAU + 0.2, rz: 0, lidY: 1.1, free: 0, lidTurn: TAU * 1.5, burst: 0.75 },
  { p: 0.59, x: 0.0, y: -0.42, s: 1.34, rx: 0.86, ry: TAU + 0.4, rz: 0.02, lidY: 1.3, free: 1, lidTurn: TAU * 2 - 0.2, burst: 1 },
  { p: 0.8, x: 0.0, y: -0.38, s: 1.38, rx: 0.92, ry: TAU + 0.9, rz: 0.02, lidY: 1.3, free: 1, lidTurn: TAU * 2 + 0.15, burst: 1 },
  { p: 0.87, x: -0.8, y: -0.4, s: 1.2, rx: 0.38, ry: TAU * 2 - 0.4, rz: 0, lidY: 1.0, free: 0, lidTurn: TAU * 2 + 0.15, burst: 0.5 },
  { p: 0.94, x: -1.5, y: -0.12, s: 1.2, rx: 0.3, ry: TAU * 2 + 0.15, rz: -0.04, lidY: 0, free: 0, lidTurn: 0, burst: 0.25 },
  { p: 1.0, x: -1.5, y: -0.08, s: 1.22, rx: 0.28, ry: TAU * 2 + 0.3, rz: -0.04, lidY: 0, free: 0, lidTurn: 0, burst: 0.2 },
];

/** Phone choreography: same story, jar stays centred and smaller. */
const TALL: Key[] = WIDE.map((k) => {
  const open = k.lidY > 1.2;
  const end = k.p > 0.82;
  const hero = k.p < 0.1;
  return {
    ...k,
    x: hero ? 0.12 : 0,
    y: end ? 0.66 : open ? 0.5 : hero ? -0.56 : k.y + 0.06,
    s: k.s * (end ? 0.62 : open ? 0.52 : hero ? 0.64 : 0.74),
  };
});

/** Where the lid floats while the jar is open (x is a share of half the screen width). */
const LID = { wide: { x: 0.68, y: 0.78, z: -0.6, s: 0.86 }, tall: { x: 0.42, y: 1.74, z: -0.6, s: 0.62 } };

const ease = (t: number) => t * t * (3 - 2 * t);

function sample(keys: Key[], p: number): Key {
  if (p <= keys[0].p) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i].p) {
      const a = keys[i - 1];
      const b = keys[i];
      const t = ease((p - a.p) / (b.p - a.p));
      const out = {} as Key;
      (Object.keys(a) as (keyof Key)[]).forEach((k) => {
        out[k] = a[k] + (b[k] - a[k]) * t;
      });
      return out;
    }
  }
  return keys[keys.length - 1];
}

const lathe = (pts: [number, number][], seg = 96) =>
  new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);

/** Rounded corner helper for lathe profiles. */
function corner(cx: number, cy: number, r: number, from: number, to: number, n = 8): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const a = from + ((to - from) * i) / n;
    out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return out;
}

function creamGeometry() {
  const R = 0.845;
  const rings = 70;
  const seg = 140;
  const pos: number[] = [];
  const idx: number[] = [];
  const height = (r: number, th: number) => {
    const k = r / R;
    const dome = 0.1 * Math.pow(1 - k, 1.2);
    const fade = Math.pow(Math.max(0, 1 - k), 0.35) * Math.min(1, k * 5);
    const swirl = 0.062 * fade * Math.sin(th * 2 + k * 11.5);
    const ridge = 0.02 * fade * Math.sin(th * 4 + k * 23);
    const tip = 0.15 * Math.exp(-Math.pow(k * 7, 2));
    return dome + swirl + ridge + tip - 0.02 * k;
  };
  for (let i = 0; i <= rings; i++) {
    const r = (R * i) / rings;
    for (let j = 0; j <= seg; j++) {
      const th = (TAU * j) / seg;
      const lean = 0.07 * Math.exp(-Math.pow((r / R) * 6, 2));
      pos.push(Math.cos(th) * r + lean, height(r, th), Math.sin(th) * r);
    }
  }
  const w = seg + 1;
  for (let i = 0; i < rings; i++)
    for (let j = 0; j < seg; j++) {
      const a = i * w + j;
      idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function petalGeometry() {
  const U = 9;
  const V = 12;
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  for (let v = 0; v <= V; v++) {
    const t = v / V;
    const half = 0.5 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + t * 0.92)), 0.62) * (0.55 + 0.45 * t);
    for (let u = 0; u <= U; u++) {
      const s = (u / U) * 2 - 1;
      const x = s * half;
      const notch = t > 0.85 ? -0.05 * (1 - Math.abs(s)) * ((t - 0.85) / 0.15) : 0;
      const y = (t - 0.5) * 1.1 + notch;
      const z = 0.34 * s * s * half * 1.6 + 0.26 * Math.pow(t - 0.35, 2) + 0.035 * Math.sin(s * 5 + t * 6) * t;
      pos.push(x, y, z);
      const shade = 0.66 + 0.34 * t;
      col.push(shade, shade * (0.82 + 0.18 * t), shade * (0.86 + 0.14 * t));
    }
  }
  for (let v = 0; v < V; v++)
    for (let u = 0; u < U; u++) {
      const a = v * (U + 1) + u;
      idx.push(a, a + 1, a + U + 1, a + 1, a + U + 2, a + U + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** A pink photo studio with two softboxes, used only for reflections. */
function studioEnvironment(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  const room = new THREE.Mesh(
    new THREE.SphereGeometry(20, 32, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color("#fbe4e8").multiplyScalar(0.8), side: THREE.BackSide }),
  );
  s.add(room);
  const box = (x: number, y: number, z: number, w: number, h: number, power: number, color = "#ffffff") => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  box(-9, 6, 7, 7, 11, 5.2);
  box(10, 3, 4, 4, 12, 2.6, "#fff0ea");
  box(0, 13, 0, 13, 13, 2.4);
  box(0, -12, 2, 18, 18, 0.6, "#ffb9cb");
  box(6, 2, -11, 10, 10, 1.4, "#ffd7e2");
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(s, 0.035);
  pm.dispose();
  return rt.texture;
}

export async function createJarScene(canvas: HTMLCanvasElement, opts: { still?: boolean } = {}): Promise<JarScene> {
  const small = window.innerWidth < 820;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.75 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  scene.environment = studioEnvironment(renderer);
  scene.environmentIntensity = 1.02;

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  camera.position.set(0, 0.2, 9.2);
  camera.lookAt(0, 0, 0);

  const key = new THREE.DirectionalLight("#fff6f2", 1.5);
  key.position.set(-4, 6, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#ff7aa6", 0.9);
  rim.position.set(5, 2, -5);
  scene.add(rim);

  const loader = new THREE.TextureLoader();
  const [labelTex, lidTex] = await Promise.all([
    loader.loadAsync("/textures/jar-label.webp"),
    loader.loadAsync("/textures/jar-lid.webp"),
  ]);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  for (const t of [labelTex, lidTex]) {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = aniso;
  }
  labelTex.wrapS = THREE.RepeatWrapping;

  const white = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    roughness: 0.34,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
    side: THREE.DoubleSide,
  });
  const printed = new THREE.MeshPhysicalMaterial({
    map: labelTex,
    roughness: 0.42,
    clearcoat: 0.5,
    clearcoatRoughness: 0.28,
    envMapIntensity: 0.75,
  });
  const lidPrint = new THREE.MeshPhysicalMaterial({
    map: lidTex,
    transparent: true,
    roughness: 0.4,
    clearcoat: 0.45,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.7,
  });
  const creamMat = new THREE.MeshPhysicalMaterial({
    color: "#fff6f0",
    roughness: 0.42,
    clearcoat: 0.55,
    clearcoatRoughness: 0.3,
    sheen: 0.6,
    sheenColor: new THREE.Color("#ffd3cf"),
    side: THREE.DoubleSide,
  });

  // --- jar -----------------------------------------------------------------
  const jar = new THREE.Group();
  const inner = new THREE.Group();
  inner.position.y = -0.8;
  jar.add(inner);

  const body = new THREE.Mesh(
    lathe([
      [0, 0.02],
      [0.78, 0.02],
      [0.82, 0],
      ...corner(0.84, 0.13, 0.13, -Math.PI / 2, 0, 8),
      [0.978, 0.14],
      [0.978, 1.04],
      ...corner(0.93, 1.04, 0.048, 0, Math.PI / 2, 6),
      [0.91, 1.09],
      [0.91, 1.3],
      ...corner(0.895, 1.3, 0.015, 0, Math.PI, 5),
      [0.86, 1.28],
      [0.86, 0.85],
    ]),
    white,
  );
  inner.add(body);

  const labelGeo = new THREE.CylinderGeometry(0.986, 0.982, 0.87, 128, 1, true);
  const label = new THREE.Mesh(labelGeo, printed);
  label.position.y = 0.14 + 0.435;
  // centre of the picture faces the camera
  label.rotation.y = Math.PI;
  inner.add(label);

  for (let i = 0; i < 2; i++) {
    const thread = new THREE.Mesh(new THREE.TorusGeometry(0.915, 0.018, 10, 90), white);
    thread.rotation.x = Math.PI / 2 + 0.022;
    thread.position.y = 1.15 + i * 0.075;
    inner.add(thread);
  }

  const cream = new THREE.Mesh(creamGeometry(), creamMat);
  cream.position.y = 1.15;
  inner.add(cream);

  const lid = new THREE.Group();
  const lidMesh = new THREE.Mesh(
    lathe([
      [0, 1.5],
      [0.935, 1.5],
      [0.935, 1.075],
      ...corner(0.975, 1.085, 0.03, Math.PI, Math.PI * 2, 6),
      [1.012, 1.1],
      [1.02, 1.46],
      ...corner(0.91, 1.48, 0.11, 0, Math.PI / 2, 10),
      [0.82, 1.596],
      [0, 1.6],
    ]),
    white,
  );
  lid.add(lidMesh);
  const lidArt = new THREE.Mesh(new THREE.CircleGeometry(0.8, 96), lidPrint);
  lidArt.rotation.x = -Math.PI / 2;
  lidArt.position.y = 1.603;
  lid.add(lidArt);
  // pivot around the lid's own middle so that it can tilt
  const lidPivot = new THREE.Group();
  lid.position.y = -1.33;
  lidPivot.position.y = 1.33;
  lidPivot.add(lid);
  inner.add(lidPivot);
  scene.add(jar);

  // --- petals --------------------------------------------------------------
  const COUNT = small ? 34 : 74;
  const petalMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.56,
    sheen: 0.8,
    sheenColor: new THREE.Color("#ffd6df"),
    sheenRoughness: 0.5,
    side: THREE.DoubleSide,
    envMapIntensity: 0.85,
  });
  const petals = new THREE.InstancedMesh(petalGeometry(), petalMat, COUNT);
  petals.frustumCulled = false;
  const tints = ["#ff9fb6", "#ff6f98", "#f2306f", "#ffc3cd", "#ff8a4a", "#c2185b", "#ffd9dd", "#ff5c85"];
  let seed = 20241;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const items = Array.from({ length: COUNT }, (_, i) => {
    petals.setColorAt(i, new THREE.Color(tints[Math.floor(rnd() * tints.length)]));
    const th = rnd() * TAU;
    return {
      x: (rnd() * 2 - 1) * 4.6,
      y: (rnd() * 2 - 1) * 2.9,
      z: -3.2 + rnd() * 5.6,
      s: 0.13 + rnd() * 0.2,
      fall: 0.1 + rnd() * 0.2,
      sway: 0.2 + rnd() * 0.5,
      ph: rnd() * TAU,
      rx: rnd() * TAU,
      ry: rnd() * TAU,
      rz: rnd() * TAU,
      spin: (rnd() - 0.5) * 0.9,
      // where this petal flies when the jar opens
      bx: Math.cos(th) * (1.5 + rnd() * 3.4),
      by: 0.1 + rnd() * 2.6 - 0.9,
      bz: Math.sin(th) * (0.8 + rnd() * 2.2),
      join: rnd() < 0.62,
      delay: rnd() * 0.45,
    };
  });
  scene.add(petals);

  // --- loop ----------------------------------------------------------------
  let target = 0;
  let current = 0;
  let px = 0;
  let py = 0;
  let cx = 0;
  let cy = 0;
  let keys = WIDE;
  let halfW = 4;
  let running = false;
  let raf = 0;
  let last = performance.now();
  let time = 0;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const qj = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const sc = new THREE.Vector3();

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const tall = w / h < 0.95;
    keys = tall ? TALL : WIDE;
    camera.position.z = tall ? 10.2 : w / h < 1.35 ? 10.4 : 9.2;
    camera.updateProjectionMatrix();
    halfW = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;
  };

  const frame = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!opts.still) time += dt;
    current += (target - current) * Math.min(1, dt * 9);
    cx += (px - cx) * Math.min(1, dt * 4);
    cy += (py - cy) * Math.min(1, dt * 4);

    const k = sample(keys, current);
    const idle = 1 - Math.min(1, current * 6);
    const xScale = keys === WIDE ? Math.min(1.15, halfW / 3.8) : 1;
    jar.position.set(k.x * xScale, k.y + Math.sin(time * 1.1) * 0.035, 0);
    jar.scale.setScalar(k.s);
    jar.rotation.set(
      k.rx + cy * 0.09 + Math.sin(time * 0.8) * 0.014,
      k.ry + cx * 0.22 + Math.sin(time * 0.6) * 0.07 * idle,
      k.rz + Math.sin(time * 0.7) * 0.012,
    );
    lidPivot.position.set(0, 1.33 + k.lidY, 0);
    lidPivot.quaternion.identity();
    lidPivot.scale.setScalar(1);
    lid.rotation.y = k.lidTurn;
    if (k.free > 0.001) {
      const spot = keys === WIDE ? LID.wide : LID.tall;
      jar.updateMatrixWorld(true);
      v.set(spot.x * halfW, spot.y + Math.sin(time * 0.9) * 0.06, spot.z);
      inner.worldToLocal(v);
      lidPivot.position.lerp(v, k.free);
      e.set(0.98 + Math.sin(time * 0.7) * 0.05 + cy * 0.1, cx * 0.2, -0.28 + Math.sin(time * 0.55) * 0.04);
      q.setFromEuler(e);
      inner.getWorldQuaternion(qj).invert();
      qj.multiply(q);
      lidPivot.quaternion.slerp(qj, k.free);
      lidPivot.scale.setScalar(1 + ((spot.s * 1.1) / k.s - 1) * k.free);
    }

    const drift = time;
    for (let i = 0; i < COUNT; i++) {
      const it = items[i];
      const spanY = 6.4;
      let y = it.y - ((drift * it.fall) % spanY);
      if (y < -spanY / 2) y += spanY;
      let x = it.x * Math.max(0.5, halfW / 4.2) + Math.sin(drift * it.sway + it.ph) * 0.32 + cx * it.z * 0.12;
      let z = it.z;
      let s = it.s;
      const b = Math.min(1, Math.max(0, (k.burst - it.delay * 0.6) / (1 - it.delay * 0.6)));
      if (it.join && b > 0) {
        const t = ease(b);
        const up = Math.sin(t * Math.PI) * 0.9;
        const jx = jar.position.x;
        const jy = jar.position.y + 0.35;
        const ox = jx + it.bx * t * Math.max(0.55, halfW / 4.4);
        const oy = jy + it.by * t + up + Math.sin(drift * it.sway + it.ph) * 0.09;
        const oz = it.bz * t;
        const mix = Math.min(1, b * 5);
        x += (ox - x) * mix;
        y += (oy - y) * mix;
        z += (oz - z) * mix;
        s *= 0.35 + 0.8 * t;
      }
      // keep petals away from the lens and off the label
      if (z > 1.4 && Math.abs(x - jar.position.x) < 1.2) x = jar.position.x + Math.sign(x - jar.position.x || 1) * 1.2;
      e.set(it.rx + drift * it.spin, it.ry + drift * it.spin * 0.8, it.rz + Math.sin(drift * it.sway + it.ph) * 0.5);
      q.setFromEuler(e);
      m.compose(v.set(x, y, z), q, sc.setScalar(s));
      petals.setMatrixAt(i, m);
    }
    petals.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  };

  resize();
  await renderer.compileAsync(scene, camera);

  return {
    setProgress: (p) => {
      target = p;
      if (Math.abs(target - current) > 0.6) current = target - Math.sign(target - current) * 0.2;
    },
    setPointer: (x, y) => {
      px = x;
      py = y;
    },
    resize,
    start: () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    },
    stop: () => {
      running = false;
      cancelAnimationFrame(raf);
    },
    dispose: () => {
      running = false;
      cancelAnimationFrame(raf);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose?.();
        const mat = mesh.material as THREE.Material | undefined;
        mat?.dispose?.();
      });
      labelTex.dispose();
      lidTex.dispose();
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
