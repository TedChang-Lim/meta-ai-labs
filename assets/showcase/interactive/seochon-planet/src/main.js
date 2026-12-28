import * as THREE from 'three';
import { createPlanet, PLANET_RADIUS, getTerrainRadius, getWalkSurfaceInfo, latLonToDir, placeOnTerrainAlley } from './planet.js';
import {
  createBookshop,
  createTonginCafe,
  createModernStudio,
  createDaeoStore,
  createLaundryShop,
  createCloudBakery,
  createHanokHouse,
  createPavilion,
} from './buildings.js';
import {
  createVendingMachine,
  createTrafficCone,
  createConvexMirror,
  createArrowSignPost,
  createBollard,
  createGuardRail,
  createUtilityPole,
  connectPowerLines,
  createMailbox,
  createTrashBin,
  createSageTree,
  createGinkgoTree,
  createStoneWallSeg,
  createCat,
  createBicycle,
  addProp,
} from './props.js';
import { createWalkerCharacter } from './character.js';
import { createComicSkyTexture } from './textures.js';
import {
  createOutlinePipeline,
  updateLitMaterials,
  updateInkColor,
  hullUniforms,
  PALETTE,
} from './toon.js';

const MOODS = {
  day: {
    skyTex: createComicSkyTexture('#8fd2cd', '#a6dfda', '#c6ebe5', '#eaf7f4'),
    fog: new THREE.Color('#a8ddd7'),
    sunColor: new THREE.Color('#fffaf0'),
    sunIntensity: 1.65,
    sunPos: new THREE.Vector3(36, 44, 34),
    hemiSky: new THREE.Color('#dff2f0'),
    hemiGround: new THREE.Color('#8a9e98'),
    hemiIntensity: 1.15,
    ink: PALETTE.inkDay.clone(),
    lampIntensity: 0,
    starOpacity: 0,
    edgeStrength: 0.78,
  },
  sunset: {
    skyTex: createComicSkyTexture('#9a89ad', '#e0a998', '#f8d5b0', '#fbe4cb'),
    fog: new THREE.Color('#e3b8a0'),
    sunColor: new THREE.Color('#ffd0a1'),
    sunIntensity: 1.65,
    sunPos: new THREE.Vector3(-42, 20, 28),
    hemiSky: new THREE.Color('#f7d2c4'),
    hemiGround: new THREE.Color('#6f6069'),
    hemiIntensity: 1.0,
    ink: PALETTE.inkSunset.clone(),
    lampIntensity: 18,
    starOpacity: 0.14,
    edgeStrength: 0.76,
  },
  night: {
    skyTex: createComicSkyTexture('#1e2a42', '#2f405f', '#465273', '#233048'),
    fog: new THREE.Color('#2d3c57'),
    sunColor: new THREE.Color('#aac4e6'),
    sunIntensity: 1.05,
    sunPos: new THREE.Vector3(-24, 38, 28),
    hemiSky: new THREE.Color('#4a6085'),
    hemiGround: new THREE.Color('#202836'),
    hemiIntensity: 0.9,
    ink: PALETTE.inkNight.clone(),
    lampIntensity: 26,
    starOpacity: 0.95,
    edgeStrength: 0.82,
  },
};

const canvas = document.getElementById('scene');
const wrap = document.getElementById('canvas-wrap');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const outlinePipeline = createOutlinePipeline(renderer, window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(MOODS.day.fog.getHex(), 0.008);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.15, 260);

const skyMat = new THREE.MeshBasicMaterial({ map: MOODS.day.skyTex, side: THREE.BackSide, depthWrite: false, fog: false });
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(140, 32, 20), skyMat);
scene.add(skyDome);

const starCount = 360;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  const th = Math.random() * Math.PI * 2;
  const ph = Math.acos(2 * Math.random() - 1);
  const r = 95 + Math.random() * 25;
  starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
  starPos[i * 3 + 1] = r * Math.cos(ph);
  starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const starMat = new THREE.PointsMaterial({ color: '#fff7e0', size: 0.9, transparent: true, opacity: 0, depthWrite: false, fog: false });
const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

const hemiLight = new THREE.HemisphereLight(MOODS.day.hemiSky, MOODS.day.hemiGround, MOODS.day.hemiIntensity);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(MOODS.day.sunColor, MOODS.day.sunIntensity);
sunLight.position.copy(MOODS.day.sunPos);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 4;
sunLight.shadow.camera.far = 140;
const dShadow = 40;
sunLight.shadow.camera.left = -dShadow;
sunLight.shadow.camera.right = dShadow;
sunLight.shadow.camera.top = dShadow;
sunLight.shadow.camera.bottom = -dShadow;
sunLight.shadow.bias = -0.0004;
sunLight.shadow.normalBias = 0.04;
scene.add(sunLight);

const { group: planetGroup, planetMesh, waterTex, streamMesh } = createPlanet();
scene.add(planetGroup);

const interactables = [];
const colliders = [];

function placeBuilding(obj, lat, lon, yaw = 0, offset = 0) {
  placeOnTerrainAlley(obj, lat, lon, yaw, offset);
  planetGroup.add(obj);
  if (obj.userData.interactable) interactables.push(obj);
  if (obj.userData.radius) {
    colliders.push({ dir: latLonToDir(lat, lon), r: obj.userData.radius });
  }
  return obj;
}

planetGroup.traverse((c) => {
  if (c.userData && c.userData.interactable) interactables.push(c);
});

// Helper: keep meridian cross-streets & brook clear when scattering
function isClearOfRoads(lat, lon) {
  if (Math.abs(lat) < 0.175) return false;
  const nearMer1 = Math.abs(Math.sin(lon)) < 0.145 / Math.max(0.25, Math.cos(lat));
  const nearMer2 = Math.abs(Math.cos(lon)) < 0.145 / Math.max(0.25, Math.cos(lat));
  const dBrook = Math.abs(Math.atan2(Math.sin(lon - 0.78), Math.cos(lon - 0.78)));
  return !nearMer1 && !nearMer2 && dBrook > 0.11;
}

let bakeryChimneyAnchor = null;

// --- 1) DENSE MAIN AVENUE (both sides packed with local shops, flagship cafe, bookshop, hanoks!) ---
const streetBuildings = [
  // Flagship hero corner (immediately visible on load!)
  { fn: () => createBookshop(), lat: 0.22, lon: 0.21, yaw: 0 },
  { fn: () => createTonginCafe(), lat: 0.23, lon: 0.42, yaw: 0 },
  { fn: () => createModernStudio({ color: '#d4dbd7', accent: '#7e9f70', label: '서촌 작업실', floors: 2 }), lat: -0.22, lon: 0.24, yaw: Math.PI },
  { fn: () => createCloudBakery(), lat: -0.22, lon: 0.44, yaw: Math.PI },

  // East of brook bridge (lon 0.96 ~ 2.95)
  { fn: () => createDaeoStore(), lat: 0.22, lon: 1.0, yaw: 0 },
  { fn: () => createHanokHouse({ wallColor: '#e3dcd0', label: '옥인동 한옥' }), lat: 0.22, lon: 1.2, yaw: 0 },
  { fn: () => createModernStudio({ color: '#d9d3c6', accent: '#d9b568', label: '옥인 갤러리', floors: 3 }), lat: 0.23, lon: 1.82, yaw: 0 },
  { fn: () => createTonginCafe(), lat: 0.23, lon: 2.08, yaw: 0 },
  { fn: () => createLaundryShop(), lat: 0.22, lon: 2.34, yaw: 0 },
  { fn: () => createHanokHouse({ wallColor: '#ece4d4', label: '창성동 한옥' }), lat: 0.22, lon: 2.58, yaw: 0 },
  { fn: () => createModernStudio({ color: '#cbd6d8', accent: '#73bfa9', label: '효자동 공방', floors: 2 }), lat: 0.22, lon: 2.84, yaw: 0 },

  { fn: () => createHanokHouse({ wallColor: '#e2dac8', label: '수성 한옥' }), lat: -0.22, lon: 1.02, yaw: Math.PI },
  { fn: () => createModernStudio({ color: '#d8ccd0', accent: '#c48374', label: '작은 사진관', floors: 2 }), lat: -0.23, lon: 1.25, yaw: Math.PI },
  { fn: () => createBookshop(), lat: -0.22, lon: 1.84, yaw: Math.PI },
  { fn: () => createDaeoStore(), lat: -0.22, lon: 2.1, yaw: Math.PI },
  { fn: () => createHanokHouse({ wallColor: '#dfd7c6', label: '통의동 집' }), lat: -0.22, lon: 2.36, yaw: Math.PI },
  { fn: () => createModernStudio({ color: '#cfd9d3', accent: '#5f8f7e', label: '빌라 서촌', floors: 3 }), lat: -0.23, lon: 2.62, yaw: Math.PI },
  { fn: () => createHanokHouse({ wallColor: '#e6ded0', label: '경복궁 옆집' }), lat: -0.22, lon: 2.88, yaw: Math.PI },

  // West of start intersection (lon -0.22 ~ -2.9)
  { fn: () => createModernStudio({ color: '#e0ddd0', accent: '#d9b568', label: '골목 아뜰리에', floors: 3 }), lat: 0.23, lon: -0.24, yaw: 0 },
  { fn: () => createHanokHouse({ wallColor: '#ded7c8', label: '필운동 한옥' }), lat: 0.22, lon: -0.48, yaw: 0 },
  { fn: () => createCloudBakery(), lat: 0.22, lon: -0.72, yaw: 0 },
  { fn: () => createDaeoStore(), lat: 0.22, lon: -0.96, yaw: 0 },
  { fn: () => createHanokHouse({ wallColor: '#e6d8cc', label: '체부동 한옥' }), lat: 0.22, lon: -1.22, yaw: 0 },
  { fn: () => createModernStudio({ color: '#d2dbd4', accent: '#6d947c', label: '누하 공방', floors: 2 }), lat: 0.23, lon: -1.84, yaw: 0 },
  { fn: () => createBookshop(), lat: 0.22, lon: -2.08, yaw: 0 },
  { fn: () => createHanokHouse({ wallColor: '#e8e0cf', label: '통인 한옥' }), lat: 0.22, lon: -2.36, yaw: 0 },
  { fn: () => createLaundryShop(), lat: 0.22, lon: -2.62, yaw: 0 },
  { fn: () => createHanokHouse({ wallColor: '#d9d3c3', label: '자하문 집' }), lat: 0.22, lon: -2.86, yaw: 0 },

  { fn: () => createLaundryShop(), lat: -0.22, lon: -0.26, yaw: Math.PI },
  { fn: () => createHanokHouse({ wallColor: '#e5dace', label: '내자동 한옥' }), lat: -0.22, lon: -0.52, yaw: Math.PI },
  { fn: () => createTonginCafe(), lat: -0.23, lon: -0.78, yaw: Math.PI },
  { fn: () => createModernStudio({ color: '#d8d5cc', accent: '#c97458', label: '작은 화방', floors: 3 }), lat: -0.23, lon: -1.06, yaw: Math.PI },
  { fn: () => createCloudBakery(), lat: -0.22, lon: -1.84, yaw: Math.PI },
  { fn: () => createHanokHouse({ wallColor: '#e4dcce', label: '사직동 집' }), lat: -0.22, lon: -2.12, yaw: Math.PI },
  { fn: () => createModernStudio({ color: '#cbd6d8', accent: '#6da39c', label: '서촌 스테이', floors: 2 }), lat: -0.22, lon: -2.42, yaw: Math.PI },
  { fn: () => createDaeoStore(), lat: -0.22, lon: -2.72, yaw: Math.PI },
];

for (const b of streetBuildings) {
  const m = placeBuilding(b.fn(), b.lat, b.lon, b.yaw);
  if (m.userData.chimneyAnchor && !bakeryChimneyAnchor) bakeryChimneyAnchor = m.userData.chimneyAnchor;
}

// --- 2) RICH MID-LATITUDE & HILLSIDE NEIGHBORHOOD BLOCKS (fills the entire globe!) ---
const colors = ['#e3dac9', '#dfd1c7', '#e6e0d0', '#d4dbd7', '#d8ccd0', '#ccd6d4', '#ded8ce', '#e5dfd1'];
const accents = ['#7e9f70', '#d9b568', '#73bfa9', '#c48374', '#5c8194'];
const names = ['인왕 한옥', '누하동 집', '옥인 골목집', '수성 쉼터', '사직동 집', '효자 빌라', '청운 한옥', '통의 공방', '적선동 집'];

let blockIdx = 0;
for (const lat of [-0.94, -0.7, -0.46, 0.46, 0.7, 0.94]) {
  const ringCount = Math.max(8, Math.round(Math.cos(lat) * 20));
  for (let i = 0; i < ringCount; i++) {
    const lon = (i / ringCount) * Math.PI * 2 - Math.PI + (lat * 0.7);
    if (!isClearOfRoads(lat, lon)) continue;
    blockIdx++;
    const col = colors[blockIdx % colors.length];
    const acc = accents[blockIdx % accents.length];
    const nm = names[blockIdx % names.length];
    const pick = blockIdx % 5;
    let obj;
    if (pick === 0) obj = createModernStudio({ color: col, accent: acc, label: nm, floors: blockIdx % 2 === 0 ? 3 : 2 });
    else if (pick === 1) obj = createCloudBakery();
    else if (pick === 2) obj = createHanokHouse({ width: 3.1, depth: 2.3, wallColor: col, label: nm, withWall: true });
    else if (pick === 3) obj = createLaundryShop();
    else obj = createHanokHouse({ width: 3.3, depth: 2.4, wallColor: col, label: nm, withWall: blockIdx % 2 === 0 });

    const yaw = lat > 0 ? 0.15 * ((blockIdx % 3) - 1) : Math.PI + 0.15 * ((blockIdx % 3) - 1);
    placeBuilding(obj, lat, lon, yaw);
  }
}

// --- 3) North Pole Pavilion crowning the elevated Inwangsan hill! ---
const pavilion = createPavilion();
placeOnTerrainAlley(pavilion, Math.PI / 2 - 0.001, 0, 0, -0.1);
planetGroup.add(pavilion);
interactables.push(pavilion);
colliders.push({ dir: new THREE.Vector3(0, 1, 0), r: 2.8 });

// --- 4) Local Alley Layer: Connecting Stone Walls, Street Props, Vending, Cones, Mirrors, Signs ---
for (const lon of [-2.5, -1.96, -1.08, -0.36, 0.31, 1.1, 2.22, 2.72]) {
  addProp(planetGroup, createStoneWallSeg(2.2), 0.145, lon, 0);
}
for (const lon of [-2.56, -1.98, -0.92, -0.39, 0.34, 1.14, 2.23]) {
  addProp(planetGroup, createStoneWallSeg(2.2), -0.145, lon, Math.PI);
}

// Opening intersection hero props!
const vending = addProp(planetGroup, createVendingMachine(), 0.14, 0.15, 0.05);
interactables.push(vending);
const mirror = addProp(planetGroup, createConvexMirror(), 0.12, 0.1, 0.35);
interactables.push(mirror);
const arrowSign = addProp(planetGroup, createArrowSignPost('서촌', '→'), -0.12, 0.13, -Math.PI * 0.65);
interactables.push(arrowSign);
addProp(planetGroup, createArrowSignPost('통인', '←'), 0.13, 0.56, -0.3);
addProp(planetGroup, createArrowSignPost('정자', '↑'), 0.25, -0.11, 0.1);
addProp(planetGroup, createArrowSignPost('계곡', '→'), 0.125, 0.65, -0.2);

for (const [lat, lon] of [[0.115, 0.19], [-0.11, 0.2], [0.11, 0.52], [-0.115, -0.18], [0.12, 0.96], [-0.11, 1.05], [0.115, -0.6]]) {
  addProp(planetGroup, createTrafficCone(), lat, lon);
}
for (const [lat, lon] of [[-0.105, 0.15], [-0.105, 0.26], [0.105, 0.32], [0.105, -0.17], [-0.105, -0.23], [0.105, 0.92]]) {
  addProp(planetGroup, createBollard(), lat, lon);
}
addProp(planetGroup, createGuardRail(2.5), -0.112, 0.08, 0);
addProp(planetGroup, createGuardRail(2.5), 0.112, 0.37, 0);
addProp(planetGroup, createTrashBin(), -0.125, 0.19);
addProp(planetGroup, createTrashBin(), 0.14, 0.11);

const mailbox = addProp(planetGroup, createMailbox(), -0.125, 0.3, Math.PI);
interactables.push(mailbox);
const bicycle = addProp(planetGroup, createBicycle(), 0.12, 0.28, 0.1);
interactables.push(bicycle);
addProp(planetGroup, createBicycle(), -0.12, -0.36, -0.2);

// Utility poles + festoon string lights + sparrows
const poles = [];
for (const lon of [-2.8, -2.25, -1.7, -1.1, -0.45, 0.15, 0.58, 1.08, 1.65, 2.2, 2.75]) {
  poles.push(addProp(planetGroup, createUtilityPole(), 0.112, lon, 0));
}
const sparrows = connectPowerLines(planetGroup, poles);
for (const b of sparrows) interactables.push(b);

// 6 neighborhood cats
const cats = [];
for (const cs of [
  { lat: -0.09, lon: 0.35, yaw: 1.2, col: '#e3ac62', name: '통인동 치즈냥' },
  { lat: 0.09, lon: 0.92, yaw: -0.8, col: '#4a4f54', name: '다리 앞 까망냥' },
  { lat: 0.34, lon: 0.09, yaw: 0.4, col: '#d9a48a', name: '책방 골목 나비' },
  { lat: -0.09, lon: -0.44, yaw: 2.1, col: '#ede9df', name: '세탁소 흰냥' },
  { lat: 0.1, lon: 2.12, yaw: -0.5, col: '#cf8e5a', name: '대오상회 삼색이' },
  { lat: -0.1, lon: 1.88, yaw: 0.8, col: '#7d858a', name: '책방 앞 고등어' },
]) {
  const c = createCat(cs.col, cs.name);
  addProp(planetGroup, c, cs.lat, cs.lon, cs.yaw, 0.02);
  c.userData.basePos = c.position.clone();
  c.userData.baseNormal = c.position.clone().normalize();
  c.userData.bounce = 0;
  cats.push(c);
  interactables.push(c);
}

// 48 lush trees filling courtyards, hills & valleys!
for (let i = 0; i < 48; i++) {
  const lat = (i % 2 === 0 ? 1 : -1) * (0.28 + ((i * 23) % 86) / 100);
  const lon = (i * 2.39996) % (Math.PI * 2) - Math.PI;
  if (!isClearOfRoads(lat, lon)) continue;
  const sc = 0.78 + (i % 4) * 0.14;
  const tree = i % 3 === 0 ? createGinkgoTree(sc) : createSageTree(sc);
  addProp(planetGroup, tree, lat, lon, lon);
}

// Warm night point lights
const nightLights = [
  latLonToDir(0.14, 0.25),
  latLonToDir(0.14, 0.44),
  latLonToDir(0.14, 1.0),
  latLonToDir(0.14, -0.45),
  latLonToDir(0.14, 2.2),
  new THREE.Vector3(0, 1, 0),
].map((d) => {
  const pl = new THREE.PointLight('#ffbd69', 0, 20, 1.3);
  pl.position.copy(d).multiplyScalar(getTerrainRadius(d) + 3.4);
  planetGroup.add(pl);
  return pl;
});

// Bakery smoke puffs
const smokePuffs = [];
const smokeGeo = new THREE.SphereGeometry(0.24, 8, 7);
for (let i = 0; i < 5; i++) {
  const puff = new THREE.Mesh(smokeGeo, new THREE.MeshToonMaterial({ color: '#f5f2ea', transparent: true, opacity: 0.65 }));
  puff.userData = { age: (i / 5) * 3.4, maxAge: 3.4 };
  planetGroup.add(puff);
  smokePuffs.push(puff);
}

const rippleMesh = new THREE.Mesh(
  new THREE.RingGeometry(0.32, 0.48, 24),
  new THREE.MeshBasicMaterial({ color: '#cf5e4a', side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false })
);
planetGroup.add(rippleMesh);
let rippleTimer = 0;

// --- Water Ripples & Splash Droplets for immersive wading inside the brook ---
const waterRipples = [];
const wRippleGeo = new THREE.RingGeometry(0.18, 0.28, 28);
for (let i = 0; i < 4; i++) {
  const mat = new THREE.MeshBasicMaterial({
    color: '#effaf9',
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const m = new THREE.Mesh(wRippleGeo, mat);
  m.renderOrder = 3;
  m.userData = { age: 99, maxAge: 1.15 };
  planetGroup.add(m);
  waterRipples.push(m);
}
let nextWRippleIdx = 0;
let wRippleSpawnAccum = 0;

function spawnWaterRipple(dir, waterR, startScale = 0.7) {
  const r = waterRipples[nextWRippleIdx];
  nextWRippleIdx = (nextWRippleIdx + 1) % waterRipples.length;
  r.position.copy(dir).multiplyScalar(waterR + 0.045);
  r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
  r.userData.age = 0;
  r.userData.startScale = startScale;
  r.scale.setScalar(startScale);
  r.material.opacity = 0.85;
}

const splashDrops = [];
const splashGeo = new THREE.SphereGeometry(0.085, 7, 6);
const splashMatBase = new THREE.MeshBasicMaterial({ color: '#f2fcfb', transparent: true, opacity: 0.9, depthWrite: false });
for (let i = 0; i < 14; i++) {
  const d = new THREE.Mesh(splashGeo, splashMatBase.clone());
  d.renderOrder = 4;
  d.userData = { active: false, age: 0, maxAge: 0.55, pos: new THREE.Vector3(), vel: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0) };
  d.visible = false;
  planetGroup.add(d);
  splashDrops.push(d);
}
let nextSplashIdx = 0;

function spawnSplashBurst(dir, waterR, count = 6, power = 1.0) {
  const up = dir.clone().normalize();
  const ref = Math.abs(up.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
  const t1 = new THREE.Vector3().crossVectors(ref, up).normalize();
  const t2 = new THREE.Vector3().crossVectors(up, t1).normalize();
  for (let i = 0; i < count; i++) {
    const d = splashDrops[nextSplashIdx];
    nextSplashIdx = (nextSplashIdx + 1) % splashDrops.length;
    const ang = (i / count) * Math.PI * 2 + Math.random() * 0.5;
    const radial = t1.clone().multiplyScalar(Math.cos(ang)).addScaledVector(t2, Math.sin(ang));
    d.userData.active = true;
    d.userData.age = 0;
    d.userData.maxAge = 0.42 + Math.random() * 0.25;
    d.userData.up.copy(up);
    d.userData.pos.copy(up).multiplyScalar(waterR + 0.08).addScaledVector(radial, 0.2);
    d.userData.vel.copy(up).multiplyScalar((2.4 + Math.random() * 1.4) * power).addScaledVector(radial, (1.1 + Math.random() * 0.9) * power);
    d.position.copy(d.userData.pos);
    d.visible = true;
    d.material.opacity = 0.92;
  }
}

// --- Hero Character ---
const walker = createWalkerCharacter(PLANET_RADIUS);
walker.state.dir.copy(latLonToDir(0.0, 0.02));
walker.state.facing.copy(new THREE.Vector3(1, 0, 0)).normalize();
planetGroup.add(walker.root);
walker.update(0.016, 0);

// --- Gimbal-free Parallel-Transport Camera Basis ---
const camForward = new THREE.Vector3(1, 0, 0).normalize();
const prevWalkerDir = walker.state.dir.clone();

let currentMood = 'day';
let followMode = false;
let farView = false;
let camDist = 6.2;
let targetCamDist = 6.2;
let camHeight = 2.45;
let targetCamHeight = 2.45;
let camLookPitch = 0.0;

let isDragging = false;
let lastPointerPos = { x: 0, y: 0 };
let dragMoved = 0;
const cursorNDC = new THREE.Vector2(0, 0);
let cursorInside = false;

const raycaster = new THREE.Raycaster();
const keys = new Set();

const btnFollow = document.getElementById('btn-follow');
const btnView = document.getElementById('btn-view');
const hintBar = document.getElementById('hint-bar');
const spotToast = document.getElementById('spot-toast');
const spotNameEl = document.getElementById('spot-name');
const spotDescEl = document.getElementById('spot-desc');
let toastTimer = 0;

function showToast(name, desc) {
  spotNameEl.textContent = name;
  spotDescEl.textContent = desc;
  spotToast.classList.add('visible');
  toastTimer = 3.2;
}

function setMood(mode) {
  if (!MOODS[mode]) return;
  currentMood = mode;
  document.body.dataset.time = mode;
  skyMat.map = MOODS[mode].skyTex;
  skyMat.needsUpdate = true;
  document.querySelectorAll('.pill-btn[data-time]').forEach((b) => b.classList.toggle('active', b.dataset.time === mode));
}

document.querySelectorAll('.pill-btn[data-time]').forEach((b) => b.addEventListener('click', () => setMood(b.dataset.time)));

btnFollow.classList.remove('active');
btnFollow.addEventListener('click', () => {
  followMode = !followMode;
  btnFollow.classList.toggle('active', followMode);
  wrap.classList.toggle('follow-mode', followMode);
  hintBar.textContent = followMode
    ? '마우스 방향: 360° 따라걷기 · 드래그: 시점 회전 · 클릭: 반응 · 휠: 줌'
    : 'WASD / 방향키: 8방향 자유 이동 · 드래그: 360° 시점 회전 · 클릭: 이동/반응 · Space: 점프';
});

btnView.addEventListener('click', () => {
  farView = !farView;
  btnView.classList.toggle('active', farView);
  btnView.textContent = farView ? '골목시점' : '전체행성';
  targetCamDist = farView ? 70.0 : 6.2;
  targetCamHeight = farView ? 0.0 : 2.45;
});

function updateCamera(dt) {
  const qMove = new THREE.Quaternion().setFromUnitVectors(prevWalkerDir, walker.state.dir);
  camForward.applyQuaternion(qMove);
  prevWalkerDir.copy(walker.state.dir);

  const up = walker.state.dir.clone().normalize();
  camForward.sub(up.clone().multiplyScalar(camForward.dot(up)));
  if (camForward.lengthSq() < 1e-6) {
    const ref = Math.abs(up.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
    camForward.crossVectors(ref, up);
  }
  camForward.normalize();

  camDist += (targetCamDist - camDist) * Math.min(1, dt * 6);
  camHeight += (targetCamHeight - camHeight) * Math.min(1, dt * 6);

  if (farView) {
    const pos = up.clone().multiplyScalar(camDist);
    camera.position.lerp(pos, Math.min(1, dt * 7));
    camera.up.lerp(camForward, Math.min(1, dt * 7)).normalize();
    camera.lookAt(0, 0, 0);
  } else {
    const groundR = walker.state.surfaceR || getWalkSurfaceInfo(up).radius;
    const feet = up.clone().multiplyScalar(groundR + 0.05);
    const camPos = feet
      .clone()
      .addScaledVector(camForward, -camDist)
      .addScaledVector(up, camHeight + camLookPitch * 2.4);

    // Keep camera safely above uneven terrain hills!
    const camDir = camPos.clone().normalize();
    const minR = getTerrainRadius(camDir) + 1.15;
    if (camPos.length() < minR) camPos.normalize().multiplyScalar(minR);

    camera.position.lerp(camPos, Math.min(1, dt * 11));
    const lookAtPoint = feet
      .clone()
      .addScaledVector(camForward, 10.5)
      .addScaledVector(up, 1.85 - camLookPitch * 1.4);
    camera.up.copy(up);
    camera.lookAt(lookAtPoint);
  }
}

function handleClick(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const ndc = new THREE.Vector2(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1
  );
  raycaster.setFromCamera(ndc, camera);

  const hitObjs = raycaster.intersectObjects(interactables, true);
  if (hitObjs.length > 0) {
    let node = hitObjs[0].object;
    while (node && !node.userData.interactable) node = node.parent;
    if (node && node.userData.interactable) {
      const info = node.userData.interactable;
      showToast(info.name, info.desc);
      walker.showEmoji(info.emoji || '♥', 2.2);
      walker.jump();
      if (node.userData.bounce !== undefined) node.userData.bounce = 1.0;
      if (node.userData.flyTimer !== undefined) node.userData.flyTimer = 2.6;
      return;
    }
  }

  const hits = raycaster.intersectObject(planetMesh, false);
  if (hits.length > 0) {
    const dir = hits[0].point.clone().normalize();
    walker.state.targetDir = dir;
    rippleMesh.position.copy(dir).multiplyScalar(getTerrainRadius(dir) + 0.08);
    rippleMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    rippleTimer = 0.85;
  }
}

wrap.addEventListener('pointerdown', (e) => {
  isDragging = true;
  dragMoved = 0;
  lastPointerPos = { x: e.clientX, y: e.clientY };
  wrap.classList.add('dragging');
});

window.addEventListener('pointermove', (e) => {
  const rect = canvas.getBoundingClientRect();
  cursorNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  cursorNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  cursorInside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
  if (isDragging) {
    const dx = e.clientX - lastPointerPos.x;
    const dy = e.clientY - lastPointerPos.y;
    dragMoved += Math.hypot(dx, dy);
    lastPointerPos = { x: e.clientX, y: e.clientY };
    if (dragMoved > 3) {
      const up = walker.state.dir.clone().normalize();
      camForward.applyAxisAngle(up, -dx * 0.0068).normalize();
      camLookPitch = THREE.MathUtils.clamp(camLookPitch + dy * 0.0038, -0.35, 0.72);
    }
  } else {
    raycaster.setFromCamera(cursorNDC, camera);
    wrap.classList.toggle('hovering', raycaster.intersectObjects(interactables, true).length > 0);
  }
});

window.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  wrap.classList.remove('dragging');
  if (dragMoved < 7) handleClick(e.clientX, e.clientY);
});

wrap.addEventListener('wheel', (e) => {
  e.preventDefault();
  targetCamDist = THREE.MathUtils.clamp(targetCamDist + e.deltaY * 0.035, 4.2, 78.0);
  farView = targetCamDist > 30;
  targetCamHeight = farView ? 0 : 2.45;
  btnView.classList.toggle('active', farView);
  btnView.textContent = farView ? '골목시점' : '전체행성';
}, { passive: false });

window.addEventListener('keydown', (e) => {
  keys.add(e.code);
  if (e.code === 'Space') {
    walker.jump();
    if (walker.state.surface === 'water') {
      spawnWaterRipple(walker.state.dir, walker.state.waterSurfaceRadius, 0.85);
      spawnSplashBurst(walker.state.dir, walker.state.waterSurfaceRadius, 10, 1.2);
      walker.showEmoji('💦', 1.4);
    } else {
      walker.showEmoji('♪', 1.4);
    }
  }
  if (e.key === '1') setMood('day');
  if (e.key === '2') setMood('sunset');
  if (e.key === '3') setMood('night');
});
window.addEventListener('keyup', (e) => keys.delete(e.code));

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  outlinePipeline.resize(window.innerWidth, window.innerHeight);
});

const hiddenInNormalPass = [];
scene.traverse((obj) => {
  if (obj.userData && obj.userData.isInkEdge) hiddenInNormalPass.push(obj);
});
hiddenInNormalPass.push(stars, rippleMesh, streamMesh, ...waterRipples, ...splashDrops);

const clock = new THREE.Clock();
let elapsed = 0;

function stepMood(dt) {
  const m = MOODS[currentMood];
  const k = Math.min(1, dt * 3.0);
  scene.fog.color.lerp(m.fog, k);
  sunLight.color.lerp(m.sunColor, k);
  sunLight.intensity += (m.sunIntensity - sunLight.intensity) * k;
  sunLight.position.lerp(m.sunPos, k);
  hemiLight.color.lerp(m.hemiSky, k);
  hemiLight.groundColor.lerp(m.hemiGround, k);
  hemiLight.intensity += (m.hemiIntensity - hemiLight.intensity) * k;
  outlinePipeline.uniforms.uInkColor.value.lerp(m.ink, k);
  outlinePipeline.uniforms.uEdgeStrength.value += (m.edgeStrength - outlinePipeline.uniforms.uEdgeStrength.value) * k;
  hullUniforms.uInkColor.value.lerp(m.ink, k);
  updateInkColor(outlinePipeline.uniforms.uInkColor.value);
  starMat.opacity += (m.starOpacity - starMat.opacity) * k;
  for (const pl of nightLights) pl.intensity += (m.lampIntensity - pl.intensity) * k;
  updateLitMaterials(currentMood, k);
}

function stepWorld(dt) {
  elapsed += dt;
  waterTex.offset.y -= dt * 0.22;

  if (bakeryChimneyAnchor) {
    const o = new THREE.Vector3();
    bakeryChimneyAnchor.getWorldPosition(o);
    const out = o.clone().normalize();
    for (const p of smokePuffs) {
      p.userData.age = (p.userData.age + dt) % p.userData.maxAge;
      const t = p.userData.age / p.userData.maxAge;
      p.position.copy(o).addScaledVector(out, t * 2.8);
      p.scale.setScalar(0.5 + t * 1.4);
      p.material.opacity = (1 - t) * 0.6;
    }
  }

  cats.forEach((c, i) => {
    if (c.userData.tailPivot) c.userData.tailPivot.rotation.z = Math.sin(elapsed * 3.2 + i) * 0.4;
    if (c.userData.bounce > 0) {
      c.userData.bounce = Math.max(0, c.userData.bounce - dt * 2.4);
      c.position.copy(c.userData.basePos).addScaledVector(c.userData.baseNormal, Math.sin(c.userData.bounce * Math.PI) * 0.72);
    }
  });

  for (const b of sparrows) {
    if (b.userData.flyTimer > 0) {
      b.userData.flyTimer -= dt;
      const p = 1 - Math.max(0, b.userData.flyTimer / 2.6);
      b.position.copy(b.userData.homePos).addScaledVector(b.userData.homeNormal, Math.sin(p * Math.PI) * 2.4);
      b.rotation.y += dt * 7;
    } else {
      b.position.copy(b.userData.homePos).addScaledVector(b.userData.homeNormal, Math.abs(Math.sin(elapsed * 4.5 + b.userData.phase)) * 0.04);
    }
  }

  if (rippleTimer > 0) {
    rippleTimer -= dt;
    const p = 1 - Math.max(0, rippleTimer / 0.85);
    rippleMesh.scale.setScalar(0.5 + p * 2.4);
    rippleMesh.material.opacity = (1 - p) * 0.85;
  } else {
    rippleMesh.material.opacity = 0;
  }

  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) spotToast.classList.remove('visible');
  }

  const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const inWater = walker.state.surface === 'water';
  const baseSpeed = sprint ? 9.5 : 5.8;
  const maxSpeed = inWater ? baseSpeed * 0.68 : baseSpeed;
  const up = walker.state.dir.clone().normalize();
  const camRight = new THREE.Vector3().crossVectors(camForward, up).normalize();

  let fwdIn = 0;
  let rightIn = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) fwdIn += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) fwdIn -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) rightIn += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) rightIn -= 1;

  let moved = false;
  if (fwdIn !== 0 || rightIn !== 0) {
    walker.state.targetDir = null;
    const dir = camForward.clone().multiplyScalar(fwdIn).addScaledVector(camRight, rightIn).normalize();
    walker.moveTangent(dir.multiplyScalar(maxSpeed * dt), colliders);
    walker.state.speed = maxSpeed;
    moved = true;
  } else if (walker.state.targetDir) {
    const toTarget = walker.state.targetDir.clone().sub(walker.state.dir);
    const arcDist = walker.state.dir.angleTo(walker.state.targetDir) * PLANET_RADIUS;
    if (arcDist > 0.42) {
      walker.moveTangent(toTarget.normalize().multiplyScalar(Math.min(arcDist, maxSpeed * dt)), colliders);
      walker.state.speed = maxSpeed;
      moved = true;
    } else {
      walker.state.targetDir = null;
    }
  } else if (followMode && cursorInside && !isDragging) {
    const mag = Math.hypot(cursorNDC.x, cursorNDC.y);
    if (mag > 0.14) {
      const strength = Math.min(1, (mag - 0.14) / 0.52);
      const speed = maxSpeed * (0.45 + 0.55 * strength);
      const dir = camForward.clone().multiplyScalar(cursorNDC.y).addScaledVector(camRight, cursorNDC.x).normalize();
      walker.moveTangent(dir.multiplyScalar(speed * dt), colliders);
      walker.state.speed = speed;
      moved = true;
    }
  }

  if (!moved) walker.state.speed *= 0.8;

  walker.update(dt, elapsed);

  // Trigger water entry splash, walking ripples & droplets whenever inside the brook!
  if (walker.state.surface === 'water') {
    if (walker.state.justEnteredWater) {
      spawnWaterRipple(walker.state.dir, walker.state.waterSurfaceRadius, 0.9);
      spawnSplashBurst(walker.state.dir, walker.state.waterSurfaceRadius, 9, 1.15);
      walker.showEmoji('💦', 1.6);
    } else if (moved && walker.state.jumpHeight < 0.15) {
      wRippleSpawnAccum += dt;
      if (wRippleSpawnAccum > 0.24) {
        wRippleSpawnAccum = 0;
        spawnWaterRipple(walker.state.dir, walker.state.waterSurfaceRadius, 0.72);
        spawnSplashBurst(walker.state.dir, walker.state.waterSurfaceRadius, 3, 0.72);
      }
    }
  }

  // Update water ripple rings
  for (const r of waterRipples) {
    if (r.userData.age < r.userData.maxAge) {
      r.userData.age += dt;
      const p = r.userData.age / r.userData.maxAge;
      r.scale.setScalar(r.userData.startScale + p * 3.8);
      r.material.opacity = (1 - p) * 0.85;
    } else {
      r.material.opacity = 0;
    }
  }

  // Update splash water droplets
  for (const d of splashDrops) {
    if (!d.userData.active) continue;
    d.userData.age += dt;
    if (d.userData.age >= d.userData.maxAge) {
      d.userData.active = false;
      d.visible = false;
      continue;
    }
    const p = d.userData.age / d.userData.maxAge;
    d.userData.vel.addScaledVector(d.userData.up, -12.0 * dt);
    d.userData.pos.addScaledVector(d.userData.vel, dt);
    d.position.copy(d.userData.pos);
    d.material.opacity = (1 - p) * 0.9;
    d.scale.setScalar(1.0 - p * 0.55);
  }

  updateCamera(dt);
  stars.rotation.y += dt * 0.005;
}

function renderFrame() {
  outlinePipeline.render(scene, camera, skyDome, hiddenInNormalPass);
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());
  stepMood(dt);
  stepWorld(dt);
  renderFrame();
}

updateCamera(1.0);
stepMood(1.0);
stepWorld(0.016);
renderFrame();

setTimeout(() => document.getElementById('loader').classList.add('hidden'), 360);
animate();

window.__seochon = {
  ready: true,
  setView({ mood, lat, lon, forwardLon, forwardLat, dist, height, far, emoji }) {
    if (mood) { setMood(mood); for (let i = 0; i < 40; i++) stepMood(0.1); }
    if (lat !== undefined && lon !== undefined) {
      const d = latLonToDir(lat, lon);
      walker.state.dir.copy(d);
      prevWalkerDir.copy(d);
      if (forwardLon !== undefined && forwardLat !== undefined) {
        const tgt = latLonToDir(forwardLat, forwardLon);
        camForward.copy(tgt.sub(d).normalize());
      }
      walker.state.facing.copy(camForward);
      for (let i = 0; i < 16; i++) walker.update(0.016, elapsed);
    }
    if (far !== undefined) farView = far;
    if (dist !== undefined) { camDist = dist; targetCamDist = dist; }
    if (height !== undefined) { camHeight = height; targetCamHeight = height; }
    if (emoji) { walker.showEmoji(emoji, 5); walker.update(0.016, elapsed); }
    updateCamera(1.0);
    renderFrame();
    return { mood: currentMood, farView, camDist };
  },
  getStats() {
    return {
      totalBuildings: streetBuildings.length + blockIdx + 1,
      interactables: interactables.length,
      surface: walker.state.surface,
      surfaceR: Number(walker.state.surfaceR.toFixed(3)),
      waterDepth: Number(walker.state.waterDepth.toFixed(3)),
    };
  },
  triggerSplash() {
    if (walker.state.surface === 'water') {
      spawnWaterRipple(walker.state.dir, walker.state.waterSurfaceRadius, 0.85);
      spawnSplashBurst(walker.state.dir, walker.state.waterSurfaceRadius, 10, 1.15);
      stepWorld(0.08);
      renderFrame();
    }
  },
  testMove(fwd, right, steps = 20) {
    const startDir = walker.state.dir.clone();
    for (let i = 0; i < steps; i++) {
      const up = walker.state.dir.clone().normalize();
      const camRight = new THREE.Vector3().crossVectors(camForward, up).normalize();
      const dir = camForward.clone().multiplyScalar(fwd).addScaledVector(camRight, right).normalize();
      walker.moveTangent(dir.multiplyScalar(0.35), colliders);
      walker.update(0.016, elapsed);
      updateCamera(0.2);
    }
    const movedDeg = THREE.MathUtils.radToDeg(startDir.angleTo(walker.state.dir));
    return { movedDeg: Number(movedDeg.toFixed(2)), newElev: Number((getTerrainRadius(walker.state.dir) - PLANET_RADIUS).toFixed(2)) };
  },
};
