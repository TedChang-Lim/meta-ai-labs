import * as THREE from 'three';
import {
  createGiwaRoofTexture,
  createBrickTexture,
  createHanjiWindowTexture,
  createBookshopWindowTexture,
  createCafeInteriorTexture,
  createBakeryWindowTexture,
  createGalleryInteriorTexture,
  createAptInteriorTexture,
  createLaundryInteriorTexture,
  createPosterTexture,
  createSignTexture,
  createAwningTexture,
} from './textures.js';
import { inkedMesh, hullMesh, toonMat, registerLit, PALETTE } from './toon.js';

const shared = {};
function getShared() {
  if (shared.ready) return shared;
  shared.giwaTex = createGiwaRoofTexture();
  shared.brickTex = createBrickTexture('#b87462', '#e2ddd0');
  shared.hanjiTex = createHanjiWindowTexture();
  shared.bookTex = createBookshopWindowTexture();
  shared.cafeTex = createCafeInteriorTexture();
  shared.bakeryTex = createBakeryWindowTexture();
  shared.galleryTex = createGalleryInteriorTexture();
  shared.aptTex = createAptInteriorTexture();
  shared.laundryTex = createLaundryInteriorTexture();

  shared.roofMat = toonMat('#cfd8de', { map: shared.giwaTex });
  shared.ivory = toonMat(PALETTE.ivory);
  shared.warmGray = toonMat(PALETTE.warmGray);
  shared.coolWall = toonMat(PALETTE.coolWall);
  shared.sage = toonMat(PALETTE.sage);
  shared.pink = toonMat(PALETTE.pink);
  shared.brick = toonMat('#f2ece4', { map: shared.brickTex });
  shared.wood = toonMat(PALETTE.wood);
  shared.woodDark = toonMat(PALETTE.woodDark);
  shared.woodWarm = toonMat('#9d7754');
  shared.stone = toonMat('#b6b0a2');

  shared.hanjiLit = registerLit(toonMat('#ffffff', { map: shared.hanjiTex, emissive: '#ffbe66', emissiveIntensity: 0.08 }), 0.04, 0.48, 0.88);
  shared.hanjiLit.emissiveMap = shared.hanjiTex;
  shared.bookLit = registerLit(toonMat('#ffffff', { map: shared.bookTex, emissive: '#ffc970', emissiveIntensity: 0.08 }), 0.04, 0.45, 0.85);
  shared.bookLit.emissiveMap = shared.bookTex;
  shared.cafeLit = registerLit(toonMat('#ffffff', { map: shared.cafeTex, emissive: '#ffca7a', emissiveIntensity: 0.1 }), 0.05, 0.52, 0.92);
  shared.cafeLit.emissiveMap = shared.cafeTex;
  shared.bakeryLit = registerLit(toonMat('#ffffff', { map: shared.bakeryTex, emissive: '#ffd28a', emissiveIntensity: 0.08 }), 0.04, 0.48, 0.85);
  shared.bakeryLit.emissiveMap = shared.bakeryTex;
  shared.galleryLit = registerLit(toonMat('#ffffff', { map: shared.galleryTex, emissive: '#ffe0a8', emissiveIntensity: 0.08 }), 0.04, 0.45, 0.82);
  shared.galleryLit.emissiveMap = shared.galleryTex;
  shared.aptLit = registerLit(toonMat('#ffffff', { map: shared.aptTex, emissive: '#ffca7a', emissiveIntensity: 0.08 }), 0.04, 0.48, 0.88);
  shared.aptLit.emissiveMap = shared.aptTex;
  shared.laundryLit = registerLit(toonMat('#ffffff', { map: shared.laundryTex, emissive: '#d8f0f2', emissiveIntensity: 0.08 }), 0.04, 0.42, 0.78);
  shared.laundryLit.emissiveMap = shared.laundryTex;
  shared.glassLit = shared.aptLit;
  shared.lanternGlow = registerLit(toonMat('#ffe6ab', { emissive: '#ffba52', emissiveIntensity: 0.35 }), 0.25, 1.35, 2.2);
  shared.ready = true;
  return shared;
}

// Reusable deep foundation skirt so buildings seated on sloped hills NEVER float!
function addFoundationSkirt(g, w, d, h = 1.6) {
  const s = getShared();
  const f = inkedMesh(new THREE.BoxGeometry(w + 0.3, h, d + 0.3), s.stone, 28);
  f.position.y = -h * 0.5 + 0.2;
  g.add(f);
}

function createGiwaRoof(width, depth, height = 1.15) {
  const s = getShared();
  const group = new THREE.Group();
  const slopeLen = Math.hypot(depth * 0.65, height);
  const angle = Math.atan2(height, depth * 0.56);
  const front = inkedMesh(new THREE.BoxGeometry(width + 0.8, 0.16, slopeLen), s.roofMat, 26);
  front.position.set(0, height * 0.45, depth * 0.31); front.rotation.x = angle; group.add(front);
  const back = inkedMesh(new THREE.BoxGeometry(width + 0.8, 0.16, slopeLen), s.roofMat, 26);
  back.position.set(0, height * 0.45, -depth * 0.31); back.rotation.x = -angle; group.add(back);
  for (const side of [-1, 1]) {
    const eave = inkedMesh(new THREE.BoxGeometry(width + 0.96, 0.12, 0.34), s.roofMat, 26);
    eave.position.set(0, 0.04, side * (depth * 0.62)); eave.rotation.x = side * -0.18; group.add(eave);
    const shape = new THREE.Shape();
    shape.moveTo(-depth * 0.49, 0); shape.lineTo(depth * 0.49, 0); shape.lineTo(0, height * 0.9); shape.closePath();
    const gGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
    gGeo.translate(0, 0, -0.08);
    const gable = inkedMesh(gGeo, s.ivory, 26);
    gable.rotation.y = Math.PI / 2;
    gable.position.set(side * (width * 0.5 - 0.08), -0.02, 0);
    group.add(gable);
  }
  const ridge = inkedMesh(new THREE.CylinderGeometry(0.11, 0.11, width + 0.9, 8), toonMat('#3d4a52'), 28);
  ridge.rotation.z = Math.PI / 2; ridge.position.set(0, height * 0.92, 0); group.add(ridge);
  return group;
}

function addSignBoard(parent, tex, w, h, x, y, z) {
  const s = getShared();
  const board = inkedMesh(
    new THREE.BoxGeometry(w, h, 0.12),
    [s.woodDark, s.woodDark, s.woodDark, s.woodDark, toonMat('#ffffff', { map: tex }), s.woodDark],
    26
  );
  board.position.set(x, y, z);
  parent.add(board);
}

// Projecting circular blade/flag sign (classic stylish cafe street signage!)
function addBladeSign(parent, label, color, x, y, z) {
  const s = getShared();
  const bracket = inkedMesh(new THREE.BoxGeometry(0.45, 0.06, 0.06), s.woodDark, 28);
  bracket.position.set(x - 0.22, y, z); parent.add(bracket);
  const disc = inkedMesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.08, 16),
    toonMat(color),
    28
  );
  disc.rotation.x = Math.PI / 2;
  disc.position.set(x, y - 0.32, z);
  parent.add(disc);
  void label;
}

function addLantern(parent, x, y, z) {
  const s = getShared();
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), s.woodDark);
  cord.position.set(x, y, z); parent.add(cord);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), s.lanternGlow);
  bulb.scale.set(1, 1.25, 1); bulb.position.set(x, y - 0.16, z); parent.add(bulb);
}

function addPottedPlant(parent, x, y, z, scale = 1) {
  const pot = inkedMesh(new THREE.CylinderGeometry(0.18, 0.14, 0.28, 8), toonMat('#b87d60'), 28);
  pot.position.set(x, y + 0.14, z); pot.scale.setScalar(scale); parent.add(pot);
  const leaf = hullMesh(new THREE.IcosahedronGeometry(0.24, 0), toonMat('#6f9668'), 0.014);
  leaf.position.set(x, y + 0.42 * scale, z); leaf.scale.setScalar(scale); parent.add(leaf);
}

function addPatioTableSet(parent, x, y, z, withParasol = true) {
  const s = getShared();
  const top = inkedMesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 12), s.woodWarm, 26);
  top.position.set(x, y + 0.64, z); parent.add(top);
  const leg = inkedMesh(new THREE.CylinderGeometry(0.05, 0.08, 0.64, 8), s.woodDark, 28);
  leg.position.set(x, y + 0.32, z); parent.add(leg);
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.1, 8), toonMat('#f2efe6'));
  mug.position.set(x + 0.12, y + 0.72, z + 0.08); parent.add(mug);

  for (const sx of [-0.55, 0.55]) {
    const chair = inkedMesh(new THREE.CylinderGeometry(0.17, 0.17, 0.38, 10), toonMat('#d67452'), 28);
    chair.position.set(x + sx, y + 0.19, z); parent.add(chair);
  }
  if (withParasol) {
    const pole = inkedMesh(new THREE.CylinderGeometry(0.035, 0.035, 1.95, 6), s.woodDark, 28);
    pole.position.set(x, y + 1.05, z); parent.add(pole);
    const umbrella = inkedMesh(
      new THREE.ConeGeometry(1.12, 0.42, 8),
      toonMat('#f5efe0', { map: createAwningTexture('#e8e1d0', '#5e8f81') }),
      26
    );
    umbrella.position.set(x, y + 2.02, z); parent.add(umbrella);
  }
}

// 1. Flagship 통인카페 (2-story cafe + wooden deck + parasol patio + blade sign + folding glass + plants!)
export function createTonginCafe() {
  const s = getShared();
  const g = new THREE.Group();
  addFoundationSkirt(g, 4.4, 3.8, 1.8);

  // Raised wooden terrace deck out front
  const deck = inkedMesh(new THREE.BoxGeometry(4.4, 0.24, 1.55), s.woodWarm, 26);
  deck.position.set(0, 0.12, 1.75); g.add(deck);

  // Main 1F+2F body (warm ivory + brick lower accent)
  const lower = inkedMesh(new THREE.BoxGeometry(4.1, 2.55, 2.75), s.brick, 24);
  lower.position.y = 1.4; g.add(lower);
  const upper = inkedMesh(new THREE.BoxGeometry(4.1, 1.55, 2.55), s.ivory, 24);
  upper.position.set(0, 3.45, -0.1); g.add(upper);
  const roof = createGiwaRoof(4.1, 2.55, 1.15);
  roof.position.set(0, 4.2, -0.1); g.add(roof);

  // Folding glass interior window showing espresso bar & pendant lights!
  const win = inkedMesh(new THREE.BoxGeometry(2.35, 1.65, 0.08), s.cafeLit, 24, false, false);
  win.position.set(-0.45, 1.32, 1.4); g.add(win);

  // Warm wooden entrance door
  const door = inkedMesh(new THREE.BoxGeometry(0.86, 1.9, 0.1), toonMat('#4d786b'), 24);
  door.position.set(1.28, 1.2, 1.4); g.add(door);

  // Side & rear windows so cafe looks alive from every side!
  for (const sx of [-1, 1]) {
    const sw = inkedMesh(new THREE.BoxGeometry(0.08, 1.15, 1.35), s.cafeLit, 26, false, false);
    sw.position.set(sx * 2.07, 1.38, 0); g.add(sw);
    const sw2 = inkedMesh(new THREE.BoxGeometry(0.08, 0.72, 1.0), s.aptLit, 26, false, false);
    sw2.position.set(sx * 2.07, 3.45, -0.1); g.add(sw2);
  }
  const rwCafe = inkedMesh(new THREE.BoxGeometry(1.7, 1.05, 0.08), s.cafeLit, 26, false, false);
  rwCafe.position.set(0, 1.4, -1.39); g.add(rwCafe);

  // Upper cozy cafe windows with flower boxes
  for (const wx of [-1.05, 0.95]) {
    const uw = inkedMesh(new THREE.BoxGeometry(0.95, 0.78, 0.08), s.glassLit, 24, false, false);
    uw.position.set(wx, 3.45, 1.2); g.add(uw);
    const box = inkedMesh(new THREE.BoxGeometry(1.05, 0.2, 0.22), s.woodDark, 28);
    box.position.set(wx, 2.98, 1.3); g.add(box);
  }

  // Big striped cafe awning
  const awning = inkedMesh(new THREE.BoxGeometry(3.85, 0.12, 1.12), toonMat('#ffffff', { map: createAwningTexture('#4d7d6e', '#f4efe2') }), 24);
  awning.position.set(0, 2.48, 1.82); awning.rotation.x = 0.34; g.add(awning);

  // Main signboard + projecting blade sign
  const signTex = createSignTexture('통인카페', { bg: '#3e6257', fg: '#f6f2e6', border: '#223630', sub: 'ROASTERY & BAKERY', fontSize: 66 });
  addSignBoard(g, signTex, 2.45, 0.64, 0, 2.75, 1.66);
  addBladeSign(g, 'COFFEE', '#e8c468', 2.42, 2.8, 1.42);

  // Wall sconces
  addLantern(g, -1.78, 2.1, 1.56);
  addLantern(g, 1.82, 2.1, 1.56);

  // Terrace parasol table & potted plants & A-board menu
  addPatioTableSet(g, -0.95, 0.24, 1.98, true);
  addPottedPlant(g, 1.85, 0.24, 2.15, 1.1);
  addPottedPlant(g, -1.95, 0.24, 2.15, 0.9);
  const aBoard = inkedMesh(new THREE.BoxGeometry(0.46, 0.68, 0.08), s.woodDark, 26);
  aBoard.position.set(0.65, 0.56, 2.2); aBoard.rotation.set(-0.2, 0.35, 0); g.add(aBoard);

  g.userData.radius = 2.45;
  g.userData.interactable = { name: '통인카페', desc: '파라솔 테라스와 원두 로스팅 향이 퍼지는 2층 골목 카페.', emoji: '☕' };
  return g;
}

// 2. Signature 서촌책방 (Brick + Giwa + Outdoor Book Cart + Bench + Poster!)
export function createBookshop() {
  const s = getShared();
  const g = new THREE.Group();
  addFoundationSkirt(g, 4.1, 3.3, 1.8);

  const body = inkedMesh(new THREE.BoxGeometry(3.8, 2.55, 2.65), s.brick, 24);
  body.position.y = 1.4; g.add(body);
  const roof = createGiwaRoof(3.8, 2.65, 1.25);
  roof.position.y = 2.68; g.add(roof);

  const win = inkedMesh(new THREE.BoxGeometry(1.98, 1.5, 0.08), s.bookLit, 24, false, false);
  win.position.set(-0.52, 1.38, 1.34); g.add(win);
  const door = inkedMesh(new THREE.BoxGeometry(0.84, 1.75, 0.1), toonMat(PALETTE.mintDark), 24);
  door.position.set(1.12, 1.12, 1.34); g.add(door);

  const signTex = createSignTexture('서촌책방', { bg: '#f2eee2', fg: '#2b3033', border: '#2b3033', sub: 'SEOCHON BOOKS', fontSize: 70 });
  addSignBoard(g, signTex, 2.38, 0.64, 0, 2.42, 1.78);
  addLantern(g, -1.5, 2.62, 1.66);
  addLantern(g, 0, 2.62, 1.66);
  addLantern(g, 1.5, 2.62, 1.66);

  // Rear & side windows on bookshop
  for (const sx of [-1, 1]) {
    const bsw = inkedMesh(new THREE.BoxGeometry(0.08, 1.05, 1.15), s.bookLit, 26, false, false);
    bsw.position.set(sx * 1.92, 1.42, 0); g.add(bsw);
  }
  const bRear = inkedMesh(new THREE.BoxGeometry(1.5, 1.05, 0.08), s.bookLit, 26, false, false);
  bRear.position.set(0, 1.42, -1.34); g.add(bRear);

  // Outdoor wooden book cart filled with colorful books!
  const cart = inkedMesh(new THREE.BoxGeometry(1.15, 0.52, 0.52), s.woodWarm, 26);
  cart.position.set(-0.85, 0.42, 1.75); g.add(cart);
  const bookCols = ['#c86b58', '#5c8194', '#d8b468', '#7e9f70'];
  for (let i = 0; i < 6; i++) {
    const bk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.28), toonMat(bookCols[i % 4]));
    bk.position.set(-1.25 + i * 0.16, 0.78, 1.75); g.add(bk);
  }

  // Side retro poster
  const poster = inkedMesh(new THREE.BoxGeometry(0.58, 0.8, 0.04), toonMat('#fff', { map: createPosterTexture('시화전', '매주 토요일', '#f5ebd1', '#5c8194') }), 28);
  poster.position.set(1.75, 1.35, 1.36); g.add(poster);
  addPottedPlant(g, 1.85, 0.14, 1.68, 0.95);

  g.userData.radius = 2.25;
  g.userData.interactable = { name: '서촌책방', desc: '처마 아래 책 수레와 오래된 시집이 정겨운 동네 책방.', emoji: '📖' };
  return g;
}

// 3. 대오상회 (Retro Korean alley grocery + bench + drink crates + posters!)
export function createDaeoStore() {
  const s = getShared();
  const g = new THREE.Group();
  addFoundationSkirt(g, 3.8, 3.1, 1.8);

  const body = inkedMesh(new THREE.BoxGeometry(3.6, 2.48, 2.55), toonMat('#dfd6bc'), 24);
  body.position.y = 1.24; g.add(body);
  const roof = createGiwaRoof(3.6, 2.55, 1.08);
  roof.position.y = 2.46; g.add(roof);

  const glass = inkedMesh(new THREE.BoxGeometry(2.35, 1.52, 0.08), s.hanjiLit, 24, false, false);
  glass.position.set(-0.1, 1.1, 1.29); g.add(glass);
  const awning = inkedMesh(new THREE.BoxGeometry(3.45, 0.12, 0.96), toonMat('#ffffff', { map: createAwningTexture('#6da39c', '#f2ede0') }), 24);
  awning.position.set(0, 2.04, 1.7); awning.rotation.x = 0.32; g.add(awning);

  const signTex = createSignTexture('대오상회', { bg: '#ead8b0', fg: '#8e362c', border: '#2b3033', sub: '담배 · 우유 · 과자', fontSize: 68, stripe: '#c95240' });
  addSignBoard(g, signTex, 2.5, 0.68, 0, 2.42, 1.82);

  // Retro wooden bench & drink crates out front (local hangout vibe!)
  const bench = inkedMesh(new THREE.BoxGeometry(1.15, 0.12, 0.48), s.woodWarm, 26);
  bench.position.set(1.05, 0.38, 1.72); g.add(bench);
  for (const [cx, cy, col] of [[-1.18, 0.2, '#c95240'], [-1.18, 0.5, '#d9b568'], [-0.65, 0.2, '#5c8194']]) {
    const cr = inkedMesh(new THREE.BoxGeometry(0.45, 0.3, 0.36), toonMat(col), 28);
    cr.position.set(cx, cy, 1.72); g.add(cr);
  }
  const poster = inkedMesh(new THREE.BoxGeometry(0.56, 0.78, 0.04), toonMat('#fff', { map: createPosterTexture('빙과', '바나나우유', '#f2e8cd', '#d46a4e') }), 28);
  poster.position.set(1.42, 1.25, 1.32); g.add(poster);

  g.userData.radius = 2.15;
  g.userData.interactable = { name: '대오상회', desc: '추억의 포스터와 음료 박스가 놓인 오래된 모퉁이 상회.', emoji: '🥛' };
  return g;
}

// 4. 구름빵집 (Artisan Bakery with real bread display + brick chimney smoke!)
export function createCloudBakery() {
  const s = getShared();
  const g = new THREE.Group();
  addFoundationSkirt(g, 3.6, 3.0, 1.8);

  const body = inkedMesh(new THREE.BoxGeometry(3.4, 2.68, 2.55), s.ivory, 24);
  body.position.y = 1.34; g.add(body);
  const roof = inkedMesh(new THREE.BoxGeometry(3.85, 0.24, 2.95), toonMat('#c47d64'), 24);
  roof.position.y = 2.78; roof.rotation.x = 0.1; g.add(roof);

  const chimney = inkedMesh(new THREE.BoxGeometry(0.62, 1.55, 0.62), s.brick, 24);
  chimney.position.set(1.05, 3.3, -0.4); g.add(chimney);
  const anchor = new THREE.Object3D(); anchor.position.set(1.05, 4.18, -0.4); g.add(anchor);
  g.userData.chimneyAnchor = anchor;

  const awning = inkedMesh(new THREE.BoxGeometry(3.2, 0.12, 0.94), toonMat('#ffffff', { map: createAwningTexture('#d9b568', '#f5f0e2') }), 24);
  awning.position.set(0, 2.12, 1.68); awning.rotation.x = 0.3; g.add(awning);

  const win = inkedMesh(new THREE.BoxGeometry(1.75, 1.3, 0.08), s.bakeryLit, 24, false, false);
  win.position.set(-0.48, 1.24, 1.3); g.add(win);
  const door = inkedMesh(new THREE.BoxGeometry(0.78, 1.68, 0.1), toonMat(PALETTE.coral), 24);
  door.position.set(0.92, 1.0, 1.3); g.add(door);

  const signTex = createSignTexture('구름빵집', { bg: '#f4e9cf', fg: '#4d3624', border: '#2b3033', sub: 'FRESH BAKERY', fontSize: 68 });
  addSignBoard(g, signTex, 2.28, 0.62, 0, 2.58, 1.68);
  addPottedPlant(g, -1.45, 0.12, 1.65, 0.95);
  addPatioTableSet(g, 1.25, 0.05, 1.95, false);

  g.userData.radius = 2.1;
  g.userData.interactable = { name: '구름빵집', desc: '갓 구운 크루아상 냄새와 굴뚝 연기가 피어오르는 빵집.', emoji: '🥐' };
  return g;
}

// 5. 효자세탁 (Laundry shop + green rooftop + swaying clothes + external pipe!)
export function createLaundryShop() {
  const s = getShared();
  const g = new THREE.Group();
  addFoundationSkirt(g, 3.5, 2.8, 1.8);

  const body = inkedMesh(new THREE.BoxGeometry(3.3, 3.4, 2.5), toonMat('#d5e0e0'), 24);
  body.position.y = 1.7; g.add(body);
  const rim = inkedMesh(new THREE.BoxGeometry(3.52, 0.24, 2.7), s.coolWall, 24);
  rim.position.y = 3.48; g.add(rim);
  const tank = inkedMesh(new THREE.CylinderGeometry(0.38, 0.38, 0.72, 10), s.sage, 24);
  tank.position.set(-0.9, 3.92, -0.4); g.add(tank);

  // Rooftop laundry line with shirts
  const cols = ['#f4f0e4', '#8eb6c9', '#e39a8c'];
  for (let i = 0; i < 3; i++) {
    const sh = inkedMesh(new THREE.BoxGeometry(0.36, 0.45, 0.06), toonMat(cols[i]), 28);
    sh.position.set(0.2 + i * 0.42, 4.15, 0.2); g.add(sh);
  }
  const shutter = inkedMesh(new THREE.BoxGeometry(2.25, 1.65, 0.1), s.laundryLit, 24, false, false);
  shutter.position.set(0, 0.88, 1.27); g.add(shutter);
  const uw = inkedMesh(new THREE.BoxGeometry(1.45, 0.78, 0.08), s.aptLit, 24, false, false);
  uw.position.set(0, 2.4, 1.27); g.add(uw);
  // Side & rear windows so back-alleys look lived-in!
  for (const sx of [-1, 1]) {
    const sw = inkedMesh(new THREE.BoxGeometry(0.08, 0.72, 0.96), s.aptLit, 26, false, false);
    sw.position.set(sx * 1.66, 2.38, 0); g.add(sw);
  }
  const bw = inkedMesh(new THREE.BoxGeometry(1.25, 0.78, 0.08), s.aptLit, 26, false, false);
  bw.position.set(0, 2.38, -1.27); g.add(bw);

  const signTex = createSignTexture('효자세탁', { bg: '#e8f1f2', fg: '#2b4757', border: '#2b3033', sub: 'CLEANING', fontSize: 68 });
  addSignBoard(g, signTex, 2.25, 0.62, 0, 2.98, 1.38);

  g.userData.radius = 2.0;
  g.userData.interactable = { name: '효자세탁', desc: '옥상에 햇볕 냄새나는 빨래가 걸린 동네 세탁소.', emoji: '👕' };
  return g;
}

// 6. Modern stylized 2~3 story Seochon studio/villa (balcony, shopfront, plants, AC!)
export function createModernStudio({ color = PALETTE.coolWall, accent = PALETTE.sage, label = '서촌 작업실', floors = 2 } = {}) {
  const s = getShared();
  const g = new THREE.Group();
  const totalH = floors === 3 ? 5.6 : 4.2;
  addFoundationSkirt(g, 4.0, 3.3, 1.8);

  const body = inkedMesh(new THREE.BoxGeometry(3.8, totalH, 3.0), toonMat(color), 24);
  body.position.y = totalH * 0.5; g.add(body);
  const ledge = inkedMesh(new THREE.BoxGeometry(4.06, 0.28, 3.26), s.warmGray, 24);
  ledge.position.y = totalH + 0.08; g.add(ledge);
  const rail = inkedMesh(new THREE.BoxGeometry(3.9, 0.52, 0.08), toonMat(accent), 24);
  rail.position.set(0, totalH + 0.48, 1.48); g.add(rail);

  // Ground floor glass gallery/studio window (real framed art interior!)
  const shutter = inkedMesh(new THREE.BoxGeometry(2.15, 1.9, 0.1), s.galleryLit, 24, false, false);
  shutter.position.set(-0.4, 1.0, 1.52); g.add(shutter);
  const door = inkedMesh(new THREE.BoxGeometry(0.76, 1.85, 0.1), toonMat(accent), 24);
  door.position.set(1.22, 0.95, 1.52); g.add(door);

  // 2F / 3F windows with real lived-in interiors on ALL 4 sides!
  for (let f = 1; f < floors; f++) {
    const wy = 1.4 + f * 1.85;
    for (const wx of [-1.02, 0.65]) {
      const w = inkedMesh(new THREE.BoxGeometry(1.06, 0.92, 0.1), s.aptLit, 24, false, false);
      w.position.set(wx, wy, 1.52); g.add(w);
      const rw = inkedMesh(new THREE.BoxGeometry(1.02, 0.86, 0.1), s.aptLit, 26, false, false);
      rw.position.set(wx, wy, -1.52); g.add(rw);
    }
    for (const sx of [-1, 1]) {
      const sw = inkedMesh(new THREE.BoxGeometry(0.1, 0.86, 1.05), s.aptLit, 26, false, false);
      sw.position.set(sx * 1.92, wy, 0); g.add(sw);
    }
    const balc = inkedMesh(new THREE.BoxGeometry(2.4, 0.12, 0.55), s.ivory, 26);
    balc.position.set(-0.15, wy - 0.52, 1.72); g.add(balc);
  }
  const ac = inkedMesh(new THREE.BoxGeometry(0.68, 0.48, 0.34), s.ivory, 24);
  ac.position.set(1.3, 2.25, 1.66); g.add(ac);
  addPottedPlant(g, -1.55, 0.1, 1.78, 0.9);

  g.userData.radius = 2.25;
  g.userData.interactable = { name: label, desc: '발코니 화분과 햇살 창이 어우러진 서촌 골목 빌라.', emoji: '🎨' };
  return g;
}

// 7. Seochon Hanok House (deep foundation + optional stone wall + pots!)
export function createHanokHouse({ width = 3.2, depth = 2.35, wallColor = PALETTE.ivory, label = '서촌 한옥', withWall = true } = {}) {
  const s = getShared();
  const g = new THREE.Group();
  addFoundationSkirt(g, width + 0.3, depth + 0.3, 1.8);

  const plinth = inkedMesh(new THREE.BoxGeometry(width + 0.34, 0.34, depth + 0.34), s.stone, 26);
  plinth.position.y = 0.17; g.add(plinth);
  const body = inkedMesh(new THREE.BoxGeometry(width, 2.05, depth), toonMat(wallColor), 24);
  body.position.y = 1.32; g.add(body);
  const roof = createGiwaRoof(width, depth, 1.15);
  roof.position.y = 2.34; g.add(roof);

  for (const wx of [-width * 0.25, width * 0.25]) {
    const win = inkedMesh(new THREE.BoxGeometry(0.88, 1.08, 0.08), s.hanjiLit, 24, false, false);
    win.position.set(wx, 1.32, depth * 0.5 + 0.04); g.add(win);
    const rWin = inkedMesh(new THREE.BoxGeometry(0.82, 0.96, 0.08), s.hanjiLit, 26, false, false);
    rWin.position.set(wx, 1.32, -depth * 0.5 - 0.04); g.add(rWin);
  }
  for (const sx of [-1, 1]) {
    const sWin = inkedMesh(new THREE.BoxGeometry(0.08, 0.88, 0.84), s.hanjiLit, 26, false, false);
    sWin.position.set(sx * (width * 0.5 + 0.04), 1.32, 0); g.add(sWin);
  }
  addLantern(g, 0.85, 2.25, depth * 0.5 + 0.42);
  if (withWall) {
    const w = inkedMesh(new THREE.BoxGeometry(width + 0.5, 0.85, 0.22), toonMat('#dbd2c0'), 28);
    w.position.set(0, 0.42, depth * 0.5 + 0.65); g.add(w);
    const cap = inkedMesh(new THREE.BoxGeometry(width + 0.64, 0.14, 0.36), s.roofMat, 28);
    cap.position.set(0, 0.9, depth * 0.5 + 0.65); g.add(cap);
  }
  g.userData.radius = Math.max(width, depth) * 0.58;
  g.userData.interactable = { name: label, desc: '낮은 돌담과 한지 창호가 아늑한 서촌의 한옥.', emoji: '🏮' };
  return g;
}

// 8. North Pole Pavilion (on top of the elevated Inwangsan hill!)
export function createPavilion() {
  const s = getShared();
  const g = new THREE.Group();
  addFoundationSkirt(g, 4.4, 4.4, 2.2);
  const base1 = inkedMesh(new THREE.CylinderGeometry(3.2, 3.5, 0.58, 6), s.stone, 24);
  base1.position.y = 0.29; g.add(base1);
  const base2 = inkedMesh(new THREE.CylinderGeometry(2.55, 2.75, 0.45, 6), s.woodWarm, 24);
  base2.position.y = 0.78; g.add(base2);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const p = inkedMesh(new THREE.CylinderGeometry(0.11, 0.13, 2.35, 8), toonMat('#9c5a4a'), 26);
    p.position.set(Math.cos(a) * 1.85, 2.1, Math.sin(a) * 1.85); g.add(p);
  }
  const lower = inkedMesh(new THREE.ConeGeometry(3.5, 1.3, 6), s.roofMat, 24);
  lower.position.y = 3.7; g.add(lower);
  const upper = inkedMesh(new THREE.ConeGeometry(2.2, 1.05, 6), s.roofMat, 24);
  upper.position.y = 4.48; g.add(upper);
  addLantern(g, 0, 3.15, 0);
  g.userData.radius = 2.8;
  g.userData.interactable = { name: '수성동 정자', desc: '인왕산 자락 언덕 꼭대기에서 서촌 전체가 내려다보이는 정자.', emoji: '🎐' };
  return g;
}
