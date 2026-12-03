/**
 * Hero 3D — « Construire, bloc par bloc »
 * ------------------------------------------------------------------
 * Un seul InstancedMesh de blocs (voxels) qui s'assemble du bas vers le haut,
 * comme un chantier, puis se transforme en différentes structures :
 *   0. Maison familiale   1. Pignon à gradins (façade flamande)
 *   2. Arche classique    3. Immeuble contemporain
 *
 * Performance : 1 draw call, rendu suspendu hors écran / onglet inactif,
 * DPR plafonné, aucun shadow-map (lumières + fog uniquement).
 */
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  MeshStandardMaterial,
  InstancedMesh,
  Object3D,
  Color,
  DirectionalLight,
  HemisphereLight,
  Fog,
  Group,
  GridHelper,
  ACESFilmicToneMapping,
  SRGBColorSpace,
  Vector3,
  Quaternion,
  PlaneGeometry,
  Mesh,
  MeshBasicMaterial,
  CanvasTexture,
  AdditiveBlending,
  DynamicDrawUsage,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/* ------------------------------------------------------------------ */
/* Générateurs de structures (coordonnées entières en grille)          */
/* ------------------------------------------------------------------ */

function voxels() {
  const map = new Map();
  const key = (x, y, z) => `${x},${y},${z}`;
  return {
    add: (x, y, z) => map.set(key(x, y, z), [x, y, z]),
    del: (x, y, z) => map.delete(key(x, y, z)),
    list: () => [...map.values()],
  };
}

/** Maison familiale : murs creux, porte, fenêtres, toit à deux pans, cheminée. */
function shapeHouse() {
  const v = voxels();
  const W = 4;
  const D = 3;
  const H = 5;
  for (let y = 0; y < H; y++)
    for (let x = -W; x <= W; x++)
      for (let z = -D; z <= D; z++) if (Math.abs(x) === W || Math.abs(z) === D) v.add(x, y, z);
  // Porte + fenêtres
  v.del(0, 0, D);
  v.del(0, 1, D);
  [-2, 2].forEach((x) => {
    v.del(x, 2, D);
    v.del(x, 2, -D);
  });
  v.del(-W, 2, 0);
  v.del(W, 2, 0);
  // Toit (débord d'un bloc) + pignons pleins
  for (let k = 0; k <= D; k++) {
    const y = H + k;
    const zz = D - k;
    for (let x = -W - 1; x <= W + 1; x++) {
      v.add(x, y, zz);
      v.add(x, y, -zz);
    }
    for (let z = -zz; z <= zz; z++) {
      v.add(-W, y, z);
      v.add(W, y, z);
    }
  }
  // Cheminée
  v.add(2, H + 3, -1);
  v.add(2, H + 4, -1);
  return v.list();
}

/** Façade flamande à pignon à gradins (trapgevel) — signature architecturale belge. */
function shapeSteppedGable() {
  const v = voxels();
  const depth = [0, 1];
  const fill = (x0, x1, y) => {
    for (let x = x0; x <= x1; x++) depth.forEach((z) => v.add(x, y, z));
  };
  for (let y = 0; y <= 6; y++) fill(-5, 5, y);
  const steps = [
    { ys: [7, 8], half: 4 },
    { ys: [9, 10], half: 3 },
    { ys: [11, 12], half: 2 },
    { ys: [13, 14], half: 1 },
  ];
  steps.forEach(({ ys, half }) => ys.forEach((y) => fill(-half, half, y)));
  fill(0, 0, 15);
  // Cordon (bandeau en saillie, côté rue = +Z)
  for (let x = -6; x <= 6; x++) v.add(x, 6, 2);
  // Ouvertures traversantes
  const hole = (x, y) => depth.forEach((z) => v.del(x, y, z));
  [0, 1, 2].forEach((y) => hole(0, y)); // porte
  [-3, -2, 2, 3].forEach((x) => [1, 2, 4, 5].forEach((y) => hole(x, y)));
  [4, 5].forEach((y) => hole(0, y));
  [8, 9].forEach((y) => hole(0, y));
  hole(-2, 8);
  hole(2, 8);
  return v.list();
}

/** Arche classique : piliers, socles, chapiteaux, arc en plein cintre, écoinçons, corniche. */
function shapeArch() {
  const v = voxels();
  const depth = [0, 1];
  const add = (x, y) => depth.forEach((z) => v.add(x, y, z));
  for (let y = 0; y <= 6; y++) for (let x = 4; x <= 6; x++) {
    add(x, y);
    add(-x, y);
  }
  for (let x = 3; x <= 7; x++) {
    add(x, 0);
    add(-x, 0);
    add(x, 7);
    add(-x, 7);
  }
  // Arc en plein cintre + écoinçons pleins (la corniche ne « flotte » jamais)
  const cy = 7;
  for (let y = 8; y <= 13; y++)
    for (let x = -7; x <= 7; x++) if (Math.hypot(x, y - cy) > 3.6) add(x, y);
  for (let x = -7; x <= 7; x++) add(x, 14);
  for (let x = -8; x <= 8; x++) depth.forEach((z) => v.add(x, 15, z));
  // Clé de voûte légèrement saillante (côté +Z)
  v.add(0, 11, 2);
  return v.list();
}

/** Immeuble contemporain : socle, fût avec bandeaux vitrés, toiture technique. */
function shapeTower() {
  const v = voxels();
  for (let y = 0; y <= 1; y++)
    for (let x = -3; x <= 3; x++)
      for (let z = -3; z <= 3; z++) if (Math.abs(x) === 3 || Math.abs(z) === 3) v.add(x, y, z);
  for (let y = 2; y <= 14; y++)
    for (let x = -2; x <= 2; x++)
      for (let z = -2; z <= 2; z++) {
        if (!(Math.abs(x) === 2 || Math.abs(z) === 2)) continue;
        const ribbon = y % 3 === 0 && ((Math.abs(z) === 2 && Math.abs(x) <= 1) || (Math.abs(x) === 2 && Math.abs(z) <= 1));
        if (!ribbon) v.add(x, y, z);
      }
  for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) v.add(x, 15, z);
  v.add(0, 16, 0);
  v.add(-1, 16, 0);
  v.add(0, 16, -1);
  return v.list();
}

/** Centre en X/Z, pose au sol (Y min = 0), trie bas → haut puis par angle (mapping cohérent). */
function normalize(points) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, minZ = Infinity, maxZ = -Infinity, maxY = -Infinity;
  points.forEach(([x, y, z]) => {
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z);
  });
  const cx = (minX + maxX) / 2;
  const cz = (minZ + maxZ) / 2;
  const out = points.map(([x, y, z]) => new Vector3(x - cx, y - minY, z - cz));
  out.sort((a, b) => a.y - b.y || Math.atan2(a.z, a.x) - Math.atan2(b.z, b.x));
  return { points: out, height: maxY - minY };
}

const SHAPES = [shapeHouse, shapeSteppedGable, shapeArch, shapeTower].map((fn) => normalize(fn()));

/* ------------------------------------------------------------------ */
/* Utilitaires                                                         */
/* ------------------------------------------------------------------ */

const clamp01 = (t) => Math.min(1, Math.max(0, t));
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// PRNG déterministe : même rendu à chaque visite
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(226,112,58,0.9)');
  grd.addColorStop(0.35, 'rgba(226,112,58,0.25)');
  grd.addColorStop(1, 'rgba(226,112,58,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------------ */
/* Scène                                                               */
/* ------------------------------------------------------------------ */

export function initHero3D(container, { onShape = () => {}, reducedMotion = false } = {}) {
  const rand = mulberry32(829);
  const COUNT = Math.max(...SHAPES.map((s) => s.points.length));
  const HOLD = 3.2; // secondes d'affichage d'une structure
  const STAGGER = 1.15; // étalement bas → haut
  const DUR = 0.95; // durée de vol d'un bloc
  const MORPH = STAGGER + 0.25 + DUR;

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  scene.fog = new Fog(0x0b0b0d, 26, 62);

  const camera = new PerspectiveCamera(30, 1, 0.1, 200);
  const lookAt = new Vector3(0, 7.4, 0);

  scene.add(new HemisphereLight(0xcfd8ff, 0x1a120c, 0.75));
  const key = new DirectionalLight(0xffe4cf, 2.6);
  key.position.set(12, 22, 14);
  scene.add(key);
  const rim = new DirectionalLight(0x8fb0ff, 1.6);
  rim.position.set(-16, 10, -14);
  scene.add(rim);
  const warm = new DirectionalLight(0xe2703a, 0.9);
  warm.position.set(-6, 2, 16);
  scene.add(warm);

  const world = new Group();
  scene.add(world);

  // Sol : grille « plan d'architecte » + halo chaud
  const grid = new GridHelper(80, 80, 0x3a3a40, 0x26262b);
  grid.material.transparent = true;
  grid.material.opacity = 0.35;
  grid.position.y = -0.5;
  world.add(grid);

  const glow = new Mesh(
    new PlaneGeometry(26, 26),
    new MeshBasicMaterial({ map: glowTexture(), transparent: true, opacity: 0.22, blending: AdditiveBlending, depthWrite: false }),
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = -0.48;
  world.add(glow);

  // Blocs
  const geometry = new RoundedBoxGeometry(0.9, 0.9, 0.9, 2, 0.09);
  const material = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.58, metalness: 0.12 });
  const mesh = new InstancedMesh(geometry, material, COUNT);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.frustumCulled = false;
  world.add(mesh);

  const base = ['#383a41', '#3f4148', '#32343a', '#474950'].map((c) => new Color(c));
  const accent = new Color('#e2703a');
  const accentLight = new Color('#f29a63');
  for (let i = 0; i < COUNT; i++) {
    const r = rand();
    mesh.setColorAt(i, r < 0.045 ? accent : r < 0.06 ? accentLight : base[Math.floor(rand() * base.length)]);
  }
  mesh.instanceColor.needsUpdate = true;

  // État par bloc
  const state = Array.from({ length: COUNT }, () => ({
    from: new Vector3(),
    to: new Vector3(),
    fromS: 0,
    toS: 0,
    delay: 0,
    lift: 0,
    axis: new Vector3(0, 1, 0),
    spin: 0,
  }));
  const dummy = new Object3D();
  const q = new Quaternion();
  const pos = new Vector3();

  let shapeIndex = -1;
  let morphStart = 0;
  let morphing = false;

  function scatterPoint(target) {
    const a = rand() * Math.PI * 2;
    const r = 7 + rand() * 6;
    return target.set(Math.cos(a) * r, -0.5, Math.sin(a) * r);
  }

  function goTo(index, now) {
    const shape = SHAPES[index];
    const n = shape.points.length;
    for (let i = 0; i < COUNT; i++) {
      const s = state[i];
      // Point de départ = position courante (fin du morph précédent)
      s.from.copy(s.to);
      s.fromS = s.toS;
      if (i < n) {
        s.to.copy(shape.points[i]);
        s.toS = 1;
        if (s.fromS === 0) s.from.copy(s.to).add(new Vector3((rand() - 0.5) * 3, 9 + rand() * 4, (rand() - 0.5) * 3));
        s.delay = (s.to.y / Math.max(1, shape.height)) * STAGGER + rand() * 0.25;
      } else {
        scatterPoint(s.to);
        s.toS = 0;
        s.delay = rand() * 0.5;
      }
      s.lift = 0.6 + rand() * 1.6;
      // Quart de tour sur un axe principal : mouvement « architectural », jamais chaotique
      const a = Math.floor(rand() * 3);
      s.axis.set(a === 0 ? 1 : 0, a === 1 ? 1 : 0, a === 2 ? 1 : 0);
      s.spin = (rand() < 0.5 ? -1 : 1) * (Math.PI / 2);
    }
    shapeIndex = index;
    morphStart = now;
    morphing = true;
    onShape(index);
  }

  function applyMorph(elapsed) {
    for (let i = 0; i < COUNT; i++) {
      const s = state[i];
      const p = easeInOutCubic(clamp01((elapsed - s.delay) / DUR));
      pos.lerpVectors(s.from, s.to, p);
      pos.y += Math.sin(Math.PI * p) * s.lift;
      const sc = s.fromS + (s.toS - s.fromS) * p;
      q.setFromAxisAngle(s.axis, s.spin * p);
      dummy.position.copy(pos);
      dummy.quaternion.copy(q);
      dummy.scale.setScalar(Math.max(sc, 0.0001));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  // Positions initiales : blocs dispersés au sol, invisibles
  state.forEach((s) => {
    scatterPoint(s.to);
    s.toS = 0;
  });

  // Cadrage responsive
  let width = 1;
  let height = 1;
  function frame() {
    const aspect = width / height;
    camera.aspect = aspect;
    const dist = aspect < 0.9 ? 50 : aspect < 1.25 ? 45 : 41;
    camera.position.set(dist * 0.55, lookAt.y + dist * 0.3, dist * 0.78);
    camera.lookAt(lookAt);
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(([entry]) => {
    width = Math.max(1, entry.contentRect.width);
    height = Math.max(1, entry.contentRect.height);
    renderer.setSize(width, height, false);
    frame();
    if (!running) render(performance.now());
  });
  ro.observe(container);

  // Parallaxe pointeur
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e) => {
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  if (!reducedMotion) window.addEventListener('pointermove', onPointer, { passive: true });

  // Boucle
  let running = false;
  let raf = 0;
  let last = performance.now();
  const BASE_ROT = -0.3; // vue 3/4 face : la façade (+Z) reste toujours lisible
  let clock = 0; // temps « actif » (s), ne s'écoule pas quand le rendu est suspendu

  function render() {
    renderer.render(scene, camera);
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;

    if (morphing) {
      const elapsed = clock - morphStart;
      applyMorph(elapsed);
      if (elapsed >= MORPH) morphing = false;
    } else if (clock - morphStart >= MORPH + HOLD) {
      goTo((shapeIndex + 1) % SHAPES.length, clock);
    }

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    world.rotation.y = BASE_ROT + Math.sin(clock * 0.22) * 0.42 + pointer.x * 0.22;
    world.rotation.x = pointer.y * 0.06;

    render();
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (running || reducedMotion) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  if (reducedMotion) {
    // Rendu statique : structure finale, sans animation
    goTo(0, 0);
    applyMorph(MORPH);
    morphing = false;
    world.rotation.y = BASE_ROT;
    render();
  } else {
    goTo(0, 0.35);
  }

  const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { threshold: 0.01 });
  io.observe(container);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);

  requestAnimationFrame(() => container.classList.add('is-ready'));

  return {
    get count() {
      return SHAPES.length;
    },
    destroy() {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
