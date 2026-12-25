import * as THREE from "three";
import {
  brickTexture,
  flakeSprite,
  floorTexture,
  furTexture,
  needleTexture,
  paintCardFaces,
  rugTexture,
  snowTexture,
  wallpaperTexture,
  woodTexture,
  wrapTexture,
} from "./textures.js";

const GLOBE_R = 1.18;
const TABLE_Y = 0.52;

function mat(opts) {
  return new THREE.MeshStandardMaterial(opts);
}

function addShadow(mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function createCardScene(canvas, hooks = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x14080c);
  scene.fog = new THREE.Fog(0x14080c, 10, 22);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / Math.max(window.innerHeight, 1), 0.1, 60);
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const wood = woodTexture();
  const woodDark = woodTexture("#4a2a18", "#2c160c");
  const floorMap = floorTexture();
  const wallMap = wallpaperTexture();
  const brickMap = brickTexture();
  const rugMap = rugTexture();
  const furMap = furTexture();
  const needleMap = needleTexture();
  const snowMap = snowTexture();
  const flakeMap = flakeSprite();

  const hemi = new THREE.HemisphereLight(0xc5d4ee, 0x3a1c14, 0.78);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffe2b8, 1.35);
  key.position.set(3.2, 6.4, 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 18;
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  scene.add(key);

  const windowFill = new THREE.DirectionalLight(0x8fb4ff, 0.45);
  windowFill.position.set(-2.4, 3.2, -4);
  scene.add(windowFill);

  const fireLight = new THREE.PointLight(0xff7a32, 2.4, 8, 2);
  fireLight.position.set(3.15, 0.85, -2.4);
  scene.add(fireLight);

  const treeGlow = new THREE.PointLight(0xffd27a, 1.1, 3.2, 2);
  treeGlow.position.set(-0.18, 1.55, 0.05);
  scene.add(treeGlow);

  // Room
  const floor = addShadow(
    new THREE.Mesh(new THREE.PlaneGeometry(16, 16), mat({ map: floorMap, roughness: 0.72, metalness: 0.04 })),
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 8),
    mat({ map: wallMap, roughness: 0.9 }),
  );
  backWall.position.set(0, 4, -4.4);
  scene.add(backWall);

  const leftWall = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 8),
    mat({ map: wallMap, roughness: 0.9 }),
  );
  leftWall.position.set(-5.2, 4, -0.4);
  leftWall.rotation.y = Math.PI / 2;
  scene.add(leftWall);

  const rightWall = leftWall.clone();
  rightWall.position.set(5.2, 4, -0.4);
  rightWall.rotation.y = -Math.PI / 2;
  scene.add(rightWall);

  // Window
  const windowGroup = new THREE.Group();
  windowGroup.position.set(-1.55, 2.55, -4.35);
  scene.add(windowGroup);
  const night = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 2.05),
    new THREE.MeshBasicMaterial({ color: 0x0b1a3a }),
  );
  windowGroup.add(night);
  const moon = new THREE.Mesh(
    new THREE.CircleGeometry(0.22, 24),
    new THREE.MeshBasicMaterial({ color: 0xe8edf5 }),
  );
  moon.position.set(0.28, 0.42, 0.01);
  windowGroup.add(moon);
  const frameMat = mat({ color: 0x6a2a22, roughness: 0.55 });
  const frameParts = [
    [1.86, 0.1, 0, 1.08],
    [1.86, 0.1, 0, -1.08],
    [0.1, 2.2, -0.88, 0],
    [0.1, 2.2, 0.88, 0],
    [0.08, 2.05, 0, 0],
    [1.7, 0.08, 0, 0],
  ];
  frameParts.forEach(([w, h, x, y]) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), frameMat);
    bar.position.set(x, y, 0.03);
    windowGroup.add(bar);
  });
  const curtainMat = mat({ color: 0x8b1e2d, roughness: 0.8 });
  [-1.12, 1.12].forEach((x) => {
    const curtain = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.3, 0.08), curtainMat);
    curtain.position.set(x, -0.05, 0.08);
    windowGroup.add(curtain);
  });

  // Fireplace
  const fireplace = new THREE.Group();
  fireplace.position.set(3.15, 0, -4.15);
  scene.add(fireplace);
  const brickMat = mat({ map: brickMap, roughness: 0.85 });
  const hearth = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.18, 0.7), brickMat));
  hearth.position.set(0, 0.09, 0.2);
  fireplace.add(hearth);
  const surround = addShadow(new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.7, 0.38), brickMat));
  surround.position.set(0, 0.95, 0);
  fireplace.add(surround);
  const opening = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.95, 0.2),
    mat({ color: 0x120806, roughness: 1 }),
  );
  opening.position.set(0, 0.62, 0.16);
  fireplace.add(opening);
  const mantel = addShadow(
    new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.12, 0.48), mat({ map: woodDark, roughness: 0.55 })),
  );
  mantel.position.set(0, 1.86, 0.08);
  fireplace.add(mantel);
  const fireBits = [];
  for (let i = 0; i < 7; i += 1) {
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.08 + Math.random() * 0.05, 0.28 + Math.random() * 0.18, 8),
      new THREE.MeshBasicMaterial({
        color: i % 2 ? 0xffb347 : 0xff5a1f,
        transparent: true,
        opacity: 0.85,
      }),
    );
    flame.position.set((i - 3) * 0.1, 0.38, 0.18);
    fireplace.add(flame);
    fireBits.push(flame);
  }
  const logMat = mat({ color: 0x3a2214, roughness: 0.9 });
  const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.55, 8), logMat);
  log1.rotation.z = Math.PI / 2;
  log1.position.set(0, 0.22, 0.18);
  fireplace.add(log1);

  // Rug and table
  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(2.35, 48),
    mat({ map: rugMap, roughness: 0.92 }),
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.y = 0.01;
  rug.receiveShadow = true;
  scene.add(rug);

  const table = addShadow(
    new THREE.Mesh(
      new THREE.CylinderGeometry(1.72, 1.78, 0.12, 48),
      mat({ map: wood, roughness: 0.48, metalness: 0.08 }),
    ),
  );
  table.position.y = TABLE_Y;
  scene.add(table);
  const tableEdge = addShadow(
    new THREE.Mesh(
      new THREE.CylinderGeometry(1.78, 1.78, 0.08, 48),
      mat({ map: woodDark, roughness: 0.5 }),
    ),
  );
  tableEdge.position.y = TABLE_Y - 0.08;
  scene.add(tableEdge);

  // Globe assembly
  const globeRoot = new THREE.Group();
  globeRoot.position.set(0, TABLE_Y + 0.06, 0);
  scene.add(globeRoot);

  const brass = mat({ color: 0xc9a227, metalness: 0.85, roughness: 0.28 });
  const standWood = mat({ map: woodDark, roughness: 0.42, metalness: 0.08 });

  const foot = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.02, 0.1, 40), standWood));
  foot.position.y = 0.05;
  globeRoot.add(foot);
  const stem = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.86, 0.28, 40), standWood));
  stem.position.y = 0.22;
  globeRoot.add(stem);
  const standCollar = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.78, 0.12, 40), standWood));
  standCollar.position.y = 0.4;
  globeRoot.add(standCollar);
  [0.12, 0.36, 0.46].forEach((y, i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(i === 2 ? 0.96 : 0.84, 0.025, 10, 40), brass);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    globeRoot.add(ring);
  });
  for (let i = 0; i < 4; i += 1) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const peg = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), brass);
    peg.position.set(Math.cos(a) * 0.86, 0.04, Math.sin(a) * 0.86);
    globeRoot.add(peg);
  }

  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.28, 0.04),
    mat({ color: 0x1a100c, roughness: 0.5 }),
  );
  plaque.position.set(0, 0.2, 0.98);
  globeRoot.add(plaque);
  const plaqueFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );
  plaqueFace.position.set(0, 0.2, 1.005);
  globeRoot.add(plaqueFace);

  const snowBase = addShadow(
    new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.92, 0.08, 40),
      mat({ map: snowMap, roughness: 0.7 }),
    ),
  );
  snowBase.position.y = 0.5;
  globeRoot.add(snowBase);

  const interior = new THREE.Group();
  interior.position.y = 0.54;
  globeRoot.add(interior);

  // Tree
  const tree = new THREE.Group();
  tree.position.set(-0.22, 0, -0.05);
  interior.add(tree);
  const trunk = addShadow(
    new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.28, 10), mat({ map: woodDark, roughness: 0.8 })),
  );
  trunk.position.y = 0.14;
  tree.add(trunk);
  const needleMat = mat({ map: needleMap, color: 0x2f9a4c, roughness: 0.7 });
  const tiers = [
    [0.42, 0.38, 0.32],
    [0.34, 0.34, 0.58],
    [0.26, 0.3, 0.82],
    [0.16, 0.26, 1.04],
  ];
  tiers.forEach(([r, h, y]) => {
    const cone = addShadow(new THREE.Mesh(new THREE.ConeGeometry(r, h, 14), needleMat));
    cone.position.y = y;
    tree.add(cone);
  });
  const star = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.07, 0),
    mat({ color: 0xf0d48a, metalness: 0.6, roughness: 0.3, emissive: 0x6a4a10, emissiveIntensity: 0.4 }),
  );
  star.position.y = 1.24;
  tree.add(star);

  const tinselPts = [];
  for (let i = 0; i < 80; i += 1) {
    const t = i / 79;
    const a = t * Math.PI * 7;
    const r = 0.4 * (1 - t * 0.72);
    tinselPts.push(new THREE.Vector3(Math.cos(a) * r, 0.28 + t * 0.9, Math.sin(a) * r));
  }
  const tinsel = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tinselPts), 120, 0.012, 6, false),
    mat({ color: 0xf2f4f8, metalness: 0.9, roughness: 0.2 }),
  );
  tree.add(tinsel);

  const ornamentColors = [0xc9a227, 0xc43c3c, 0x3d6cb3, 0xe8e0d0, 0xd4782a];
  const lights = [];
  for (let i = 0; i < 16; i += 1) {
    const t = i / 16;
    const a = t * Math.PI * 6.2;
    const r = 0.36 * (1 - t * 0.65);
    const y = 0.34 + t * 0.82;
    const orn = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 10, 10),
      mat({ color: ornamentColors[i % ornamentColors.length], metalness: 0.45, roughness: 0.3 }),
    );
    orn.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    tree.add(orn);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 8, 8),
      new THREE.MeshStandardMaterial({
        color: i % 2 ? 0xffe08a : 0xff6b6b,
        emissive: i % 2 ? 0xffc14d : 0xff3b3b,
        emissiveIntensity: 1.2,
      }),
    );
    bulb.position.set(Math.cos(a + 0.4) * (r + 0.02), y + 0.04, Math.sin(a + 0.4) * (r + 0.02));
    tree.add(bulb);
    lights.push(bulb);
  }

  // Gifts
  function gift(w, h, d, base, stripe, x, z) {
    const g = new THREE.Group();
    const box = addShadow(
      new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat({ map: wrapTexture(base, stripe), roughness: 0.55 })),
    );
    box.position.y = h / 2;
    g.add(box);
    const lid = addShadow(
      new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.04, d + 0.02), mat({ color: stripe, roughness: 0.45 })),
    );
    lid.position.y = h + 0.01;
    g.add(lid);
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 12), mat({ color: 0xf0d48a, roughness: 0.4 }));
    bow.position.y = h + 0.05;
    bow.rotation.x = Math.PI / 2;
    g.add(bow);
    g.position.set(x, 0, z);
    interior.add(g);
    return g;
  }
  gift(0.22, 0.18, 0.22, "#c43c3c", "#f0d48a", -0.48, 0.28);
  gift(0.18, 0.16, 0.18, "#2f5aa8", "#e8e0d0", 0.5, 0.22);

  const cookie = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 0.02, 16),
    mat({ color: 0xc9843a, roughness: 0.7 }),
  );
  cookie.position.set(-0.18, 0.02, 0.38);
  interior.add(cookie);

  // Cat
  const cat = new THREE.Group();
  cat.position.set(0.22, 0, 0.12);
  cat.name = "cat";
  interior.add(cat);
  const fur = mat({ map: furMap, color: 0xf0a04a, roughness: 0.72 });
  const cream = mat({ color: 0xf3e2c4, roughness: 0.8 });
  const dark = mat({ color: 0x2a1810, roughness: 0.5 });

  const body = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 16), fur));
  body.scale.set(1.05, 0.92, 1.28);
  body.position.set(0, 0.26, -0.02);
  body.name = "cat";
  cat.add(body);
  const chest = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), cream));
  chest.position.set(0, 0.22, 0.16);
  cat.add(chest);
  const head = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14), fur));
  head.position.set(0, 0.5, 0.2);
  head.name = "cat";
  cat.add(head);
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), cream);
  muzzle.position.set(0, 0.4, 0.36);
  cat.add(muzzle);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), mat({ color: 0xc45a6a, roughness: 0.4 }));
  nose.position.set(0, 0.41, 0.43);
  cat.add(nose);

  const earL = addShadow(new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.16, 8), fur));
  earL.position.set(-0.11, 0.68, 0.18);
  earL.rotation.z = 0.25;
  cat.add(earL);
  const earR = earL.clone();
  earR.position.x = 0.1;
  earR.rotation.z = -0.25;
  cat.add(earR);

  const eyeWhiteL = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), cream);
  eyeWhiteL.position.set(-0.07, 0.52, 0.36);
  cat.add(eyeWhiteL);
  const eyeWhiteR = eyeWhiteL.clone();
  eyeWhiteR.position.x = 0.07;
  cat.add(eyeWhiteR);
  const pupilL = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), dark);
  pupilL.position.set(-0.07, 0.52, 0.392);
  cat.add(pupilL);
  const pupilR = pupilL.clone();
  pupilR.position.x = 0.07;
  cat.add(pupilR);
  const lidL = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), fur);
  lidL.position.copy(eyeWhiteL.position);
  lidL.rotation.x = Math.PI;
  lidL.visible = false;
  cat.add(lidL);
  const lidR = lidL.clone();
  lidR.position.copy(eyeWhiteR.position);
  cat.add(lidR);

  [[-0.12, 0.1, 0.22], [0.12, 0.1, 0.22], [-0.14, 0.1, -0.16], [0.14, 0.1, -0.16]].forEach(([x, y, z]) => {
    const leg = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.16, 8), fur));
    leg.position.set(x, y, z);
    cat.add(leg);
    const paw = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), cream));
    paw.scale.set(1, 0.6, 1.2);
    paw.position.set(x, 0.03, z + 0.03);
    cat.add(paw);
  });

  const tail = new THREE.Group();
  tail.position.set(0.22, 0.28, -0.22);
  cat.add(tail);
  for (let i = 0; i < 7; i += 1) {
    const seg = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.045 - i * 0.003, 8, 8), fur));
    seg.position.set(i * 0.05, Math.sin(i * 0.5) * 0.04, -i * 0.04);
    tail.add(seg);
  }

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.12, 0.018, 8, 18),
    mat({ color: 0x8b1e2d, roughness: 0.45 }),
  );
  collar.position.set(0, 0.36, 0.2);
  collar.rotation.x = 1.1;
  cat.add(collar);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), brass);
  bell.position.set(0, 0.3, 0.3);
  cat.add(bell);

  const wrapLights = [];
  const wrapCurve = [];
  for (let i = 0; i < 18; i += 1) {
    const t = i / 17;
    const a = t * Math.PI * 3.2;
    wrapCurve.push(new THREE.Vector3(Math.cos(a) * 0.3, 0.18 + t * 0.22, Math.sin(a) * 0.34));
  }
  const wire = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wrapCurve), 40, 0.008, 5, false),
    mat({ color: 0x1a3a22, roughness: 0.6 }),
  );
  cat.add(wire);
  wrapCurve.forEach((p, i) => {
    if (i % 2) return;
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 8, 8),
      new THREE.MeshStandardMaterial({
        color: i % 4 ? 0x7dffb0 : 0xffe08a,
        emissive: i % 4 ? 0x2fbf6a : 0xffc14d,
        emissiveIntensity: 1.1,
      }),
    );
    bulb.position.copy(p);
    cat.add(bulb);
    wrapLights.push(bulb);
  });

  cat.traverse((obj) => {
    if (obj.isMesh) obj.name = "cat";
  });

  // Glass
  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(GLOBE_R, 48, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0xe8eef4,
      transparent: true,
      opacity: 0.28,
      roughness: 0.08,
      metalness: 0.02,
      transmission: 0.42,
      thickness: 0.55,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      side: THREE.DoubleSide,
    }),
  );
  glass.position.y = 0.5 + GLOBE_R * 0.72;
  globeRoot.add(glass);
  const highlight = new THREE.Mesh(
    new THREE.SphereGeometry(GLOBE_R * 0.98, 24, 16, 0.2, 0.7, 0.3, 0.6),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, side: THREE.DoubleSide }),
  );
  highlight.position.copy(glass.position);
  globeRoot.add(highlight);

  // Snow
  const SNOW_COUNT = 420;
  const snowGeo = new THREE.BufferGeometry();
  const snowPos = new Float32Array(SNOW_COUNT * 3);
  const snowVel = [];
  for (let i = 0; i < SNOW_COUNT; i += 1) {
    snowPos[i * 3] = (Math.random() - 0.5) * 1.8;
    snowPos[i * 3 + 1] = Math.random() * 1.8;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * 1.8;
    snowVel.push(0.12 + Math.random() * 0.18);
  }
  snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
  const snow = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({
      map: flakeMap,
      size: 0.045,
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
    }),
  );
  snow.position.y = 0.54;
  globeRoot.add(snow);

  // 3D card
  const CARD_W = 1.15;
  const CARD_H = 1.55;
  const CARD_T = 0.03;
  const cardGroup = new THREE.Group();
  cardGroup.visible = false;
  cardGroup.position.set(0, 1.42, 0.72);
  scene.add(cardGroup);
  const paper = mat({ color: 0xf3e2c4, roughness: 0.7 });
  const coverPivot = new THREE.Group();
  coverPivot.position.z = CARD_T + 0.008;
  cardGroup.add(coverPivot);
  const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(CARD_W, CARD_H, CARD_T), paper);
  rightPanel.position.set(CARD_W / 2, 0, 0);
  cardGroup.add(rightPanel);
  const leftPanel = new THREE.Mesh(new THREE.BoxGeometry(CARD_W, CARD_H, CARD_T), paper);
  leftPanel.position.set(CARD_W / 2, 0, 0);
  coverPivot.add(leftPanel);
  const rightFace = new THREE.Mesh(new THREE.PlaneGeometry(CARD_W - 0.04, CARD_H - 0.04), new THREE.MeshBasicMaterial());
  rightFace.position.set(CARD_W / 2, 0, CARD_T / 2 + 0.001);
  cardGroup.add(rightFace);
  const leftFace = new THREE.Mesh(new THREE.PlaneGeometry(CARD_W - 0.04, CARD_H - 0.04), new THREE.MeshBasicMaterial());
  leftFace.position.set(CARD_W / 2, 0, -CARD_T / 2 - 0.001);
  leftFace.rotation.y = Math.PI;
  coverPivot.add(leftFace);
  const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(CARD_W - 0.04, CARD_H - 0.04), new THREE.MeshBasicMaterial());
  frontFace.position.set(CARD_W / 2, 0, CARD_T / 2 + 0.002);
  coverPivot.add(frontFace);

  let cardMaps = null;
  function applyCardTextures(card) {
    if (cardMaps) {
      Object.values(cardMaps).forEach((t) => t.dispose());
    }
    cardMaps = paintCardFaces(card);
    plaqueFace.material.map = cardMaps.plaque;
    plaqueFace.material.needsUpdate = true;
    rightFace.material.map = cardMaps.right;
    rightFace.material.needsUpdate = true;
    leftFace.material.map = cardMaps.left;
    leftFace.material.needsUpdate = true;
    frontFace.material.map = cardMaps.front;
    frontFace.material.needsUpdate = true;
  }

  const state = {
    yaw: 0.18,
    pitch: 0.22,
    dist: 5.4,
    targetYaw: 0.18,
    targetPitch: 0.22,
    targetDist: 5.4,
    look: new THREE.Vector3(0, 1.15, 0),
    targetLook: new THREE.Vector3(0, 1.15, 0),
    autoOrbit: false,
    dragging: false,
    moved: false,
    lastX: 0,
    lastY: 0,
    pinch: 0,
    shake: 0,
    cardOpen: false,
    openAmt: 0,
    flip: 0,
    targetFlip: 0,
    view: "globe",
    time: 0,
    blink: 0,
    catMood: 0,
  };

  function setView(name) {
    state.view = name;
    state.autoOrbit = name === "orbit";
    if (name === "globe" || name === "orbit") {
      state.targetYaw = 0.18;
      state.targetPitch = 0.22;
      state.targetDist = window.innerWidth < 700 ? 6.4 : 5.7;
      state.targetLook.set(0, 1.2, 0);
    } else if (name === "cat") {
      state.targetYaw = 0.55;
      state.targetPitch = 0.12;
      state.targetDist = 2.7;
      state.targetLook.set(0.18, 1.15, 0.1);
    } else if (name === "card") {
      state.targetYaw = 0;
      state.targetPitch = 0.04;
      const phone = window.innerWidth < 720;
      state.targetDist = phone ? 2.85 : 3.55;
      if (phone && state.targetFlip < 0.5) state.targetLook.set(0.55, 1.42, 0.72);
      else if (phone) state.targetLook.set(-0.55, 1.42, 0.72);
      else state.targetLook.set(0, 1.42, 0.72);
    }
  }

  function shake() {
    state.shake = 1;
    hooks.onShake?.();
  }

  function setCardOpen(open) {
    state.cardOpen = open;
    cardGroup.visible = true;
    if (open) {
      state.targetFlip = 0;
      state.flip = 0;
      setView("card");
    } else {
      state.openAmt = 0;
      cardGroup.visible = false;
      setView("globe");
    }
  }

  function flipCard() {
    state.targetFlip = state.targetFlip > 0.5 ? 0 : 1;
    if (state.cardOpen) setView("card");
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (state.view === "globe" || state.view === "orbit") {
      state.targetDist = w < 700 ? 6.1 : 5.4;
    }
  }

  function onPointerDown(e) {
    state.dragging = true;
    state.moved = false;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
  }
  function onPointerMove(e) {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    if (Math.hypot(dx, dy) > 3) state.moved = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.targetYaw -= dx * 0.005;
    state.targetPitch = THREE.MathUtils.clamp(state.targetPitch + dy * 0.004, -0.15, 0.7);
    state.autoOrbit = false;
  }
  function onPointerUp(e) {
    if (!state.dragging) return;
    state.dragging = false;
    if (state.moved) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([glass, cat, globeRoot], true);
    if (!hits.length) return;
    const hit = hits[0].object;
    if (hit.name === "cat" || hit.parent === cat) {
      state.catMood = 1;
      hooks.onCat?.();
    } else {
      shake();
    }
  }
  function onWheel(e) {
    state.targetDist = THREE.MathUtils.clamp(state.targetDist + e.deltaY * 0.002, 2.2, 8);
  }
  function onTouchMove(e) {
    if (e.touches.length === 2) {
      const d = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
      if (state.pinch) {
        state.targetDist = THREE.MathUtils.clamp(state.targetDist + (state.pinch - d) * 0.01, 2.2, 8);
      }
      state.pinch = d;
    }
  }
  function onTouchEnd() {
    state.pinch = 0;
  }

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("wheel", onWheel, { passive: true });
  canvas.addEventListener("touchmove", onTouchMove, { passive: true });
  canvas.addEventListener("touchend", onTouchEnd);
  window.addEventListener("resize", resize);

  const clock = new THREE.Clock();
  let running = true;

  function animate() {
    if (!running) return;
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    state.time += dt;

    const ease = 1 - Math.exp(-dt * 6);
    if (state.autoOrbit) state.targetYaw += dt * 0.18;
    state.yaw += (state.targetYaw - state.yaw) * ease;
    state.pitch += (state.targetPitch - state.pitch) * ease;
    state.dist += (state.targetDist - state.dist) * ease;
    state.look.lerp(state.targetLook, ease);

    const shakeAmt = state.shake;
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 1.4);
    globeRoot.rotation.z = Math.sin(state.time * 28) * 0.04 * shakeAmt;
    globeRoot.position.y = TABLE_Y + 0.06 + Math.abs(Math.sin(state.time * 22)) * 0.03 * shakeAmt;

    const pos = snowGeo.attributes.position.array;
    for (let i = 0; i < SNOW_COUNT; i += 1) {
      pos[i * 3 + 1] -= snowVel[i] * dt * (1 + shakeAmt * 6);
      pos[i * 3] += Math.sin(state.time + i) * 0.01 * dt * 8;
      if (pos[i * 3 + 1] < 0) {
        pos[i * 3 + 1] = 1.8;
        pos[i * 3] = (Math.random() - 0.5) * 1.8;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 1.8;
      }
    }
    snowGeo.attributes.position.needsUpdate = true;

    fireBits.forEach((flame, i) => {
      flame.scale.y = 0.8 + Math.sin(state.time * 9 + i) * 0.25;
      flame.material.opacity = 0.65 + Math.sin(state.time * 11 + i) * 0.2;
    });
    fireLight.intensity = 2.1 + Math.sin(state.time * 8) * 0.5;

    lights.forEach((bulb, i) => {
      bulb.material.emissiveIntensity = 0.6 + Math.abs(Math.sin(state.time * 3 + i)) * 1.1;
    });
    wrapLights.forEach((bulb, i) => {
      bulb.material.emissiveIntensity = 0.5 + Math.abs(Math.sin(state.time * 4 + i * 0.7)) * 1.2;
    });
    treeGlow.intensity = 0.9 + Math.sin(state.time * 3) * 0.25;

    const breathe = 1 + Math.sin(state.time * 2.1) * 0.015;
    body.scale.set(1.15 * breathe, 0.85 * breathe, 1.35);
    tail.rotation.y = Math.sin(state.time * 1.6) * 0.25;
    earL.rotation.z = 0.25 + Math.sin(state.time * 3.2) * 0.05;
    earR.rotation.z = -0.25 - Math.sin(state.time * 3.4) * 0.05;
    if (state.catMood > 0) {
      state.catMood = Math.max(0, state.catMood - dt * 1.2);
      cat.rotation.y = Math.sin(state.time * 18) * 0.12 * state.catMood;
      cat.position.y = Math.abs(Math.sin(state.time * 16)) * 0.05 * state.catMood;
    } else {
      cat.rotation.y *= 0.9;
      cat.position.y *= 0.9;
    }
    state.blink += dt;
    const blinking = state.blink % 3.4 > 3.22;
    lidL.visible = blinking;
    lidR.visible = blinking;

    const openTarget = state.cardOpen ? 1 : 0;
    state.openAmt += (openTarget - state.openAmt) * (1 - Math.exp(-dt * 7));
    if (!state.cardOpen && state.openAmt < 0.02) cardGroup.visible = false;
    coverPivot.rotation.y = Math.PI * state.openAmt;
    cardGroup.rotation.y = 0;
    cardGroup.position.set(0, 1.42 + Math.sin(state.time * 1.4) * 0.012, 0.72);
    const hideGlobe = state.cardOpen || state.openAmt > 0.2;
    globeRoot.visible = !hideGlobe;
    table.visible = !hideGlobe;
    tableEdge.visible = !hideGlobe;
    rug.visible = !hideGlobe;

    const cy = Math.sin(state.pitch);
    const cx = Math.cos(state.pitch);
    camera.position.set(
      state.look.x + Math.sin(state.yaw) * cx * state.dist,
      state.look.y + cy * state.dist,
      state.look.z + Math.cos(state.yaw) * cx * state.dist,
    );
    camera.lookAt(state.look);
    renderer.render(scene, camera);
  }

  setView("globe");
  resize();
  animate();

  return {
    applyCardTextures,
    setView,
    shake,
    setCardOpen,
    flipCard,
    isCardOpen: () => state.cardOpen,
    resize,
    dispose() {
      running = false;
      renderer.dispose();
    },
  };
}
