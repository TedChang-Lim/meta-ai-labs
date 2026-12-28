import * as THREE from 'three';
import { inkedMesh, hullMesh, toonMat, registerLit, PALETTE } from './toon.js';
import { createVendingTexture, createStreetArrowSignTexture } from './textures.js';
import { placeOnTerrainAlley, getTerrainRadius } from './terrain.js';

export function createVendingMachine() {
  const g = new THREE.Group();
  const sideMat = toonMat(PALETTE.mint);
  const frontMat = toonMat('#ffffff', { map: createVendingTexture() });
  const body = inkedMesh(
    new THREE.BoxGeometry(1.12, 1.92, 0.72),
    [sideMat, sideMat, sideMat, sideMat, frontMat, sideMat],
    26
  );
  body.position.y = 0.96; g.add(body);
  g.userData.interactable = { name: '골목 자판기', desc: '시원한 보리차와 유자차가 가득한 민트색 자판기.', emoji: '🥤' };
  return g;
}

export function createTrafficCone() {
  const g = new THREE.Group();
  const base = inkedMesh(new THREE.BoxGeometry(0.46, 0.06, 0.46), toonMat('#cf6e46'), 28);
  base.position.y = 0.03; g.add(base);
  const cone = inkedMesh(new THREE.ConeGeometry(0.18, 0.62, 10), toonMat('#d67449'), 28);
  cone.position.y = 0.36; g.add(cone);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.12, 0.14, 10), toonMat('#f2f0e8'));
  band.position.y = 0.38; g.add(band);
  return g;
}

export function createConvexMirror() {
  const g = new THREE.Group();
  const pole = inkedMesh(new THREE.CylinderGeometry(0.055, 0.065, 2.85, 8), toonMat('#bf6f4c'), 28);
  pole.position.y = 1.42; g.add(pole);
  const rim = inkedMesh(new THREE.CylinderGeometry(0.48, 0.48, 0.12, 18), toonMat('#cf7148'), 28);
  rim.rotation.x = Math.PI / 2; rim.position.set(0, 2.65, 0.08); g.add(rim);
  const mirror = new THREE.Mesh(new THREE.CircleGeometry(0.41, 18), toonMat('#dbe6e3'));
  mirror.position.set(0, 2.65, 0.15); g.add(mirror);
  g.userData.interactable = { name: '도로 반사경', desc: '굽은 골목 모퉁이 너머를 비춰주는 거울.', emoji: '🪞' };
  return g;
}

export function createArrowSignPost(label = '서촌', dir = '→') {
  const g = new THREE.Group();
  const pole = inkedMesh(new THREE.CylinderGeometry(0.09, 0.11, 3.9, 8), toonMat('#5e6966'), 28);
  pole.position.y = 1.95; g.add(pole);
  const face = toonMat('#ffffff', { map: createStreetArrowSignTexture(label, dir) });
  const side = toonMat('#e8c468');
  const board = inkedMesh(new THREE.BoxGeometry(0.88, 1.12, 0.12), [side, side, side, side, face, face], 26);
  board.position.set(0, 3.15, 0.12); g.add(board);
  return g;
}

export function createBollard() {
  const g = new THREE.Group();
  const p = inkedMesh(new THREE.CylinderGeometry(0.075, 0.085, 0.78, 8), toonMat('#d9b55c'), 28);
  p.position.y = 0.39; g.add(p);
  return g;
}

export function createGuardRail(len = 2.4) {
  const g = new THREE.Group();
  const mat = toonMat('#c5ccc9');
  const top = inkedMesh(new THREE.BoxGeometry(len, 0.08, 0.08), mat, 28);
  top.position.y = 0.68; g.add(top);
  const mid = inkedMesh(new THREE.BoxGeometry(len, 0.06, 0.06), mat, 28);
  mid.position.y = 0.4; g.add(mid);
  for (const lx of [-len * 0.44, len * 0.44]) {
    const leg = inkedMesh(new THREE.BoxGeometry(0.08, 0.72, 0.08), mat, 28);
    leg.position.set(lx, 0.36, 0); g.add(leg);
  }
  return g;
}

export function createUtilityPole() {
  const g = new THREE.Group();
  const pole = inkedMesh(new THREE.CylinderGeometry(0.11, 0.14, 5.2, 8), toonMat('#66706d'), 28);
  pole.position.y = 2.6; g.add(pole);
  const arm = inkedMesh(new THREE.BoxGeometry(0.14, 0.12, 1.5), toonMat('#66706d'), 28);
  arm.position.set(0, 4.65, 0); g.add(arm);
  const trans = inkedMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.65, 10), toonMat('#7a8787'), 28);
  trans.position.set(0.25, 3.65, 0); g.add(trans);
  const glowMat = registerLit(toonMat('#fff2cb', { emissive: '#ffbd5e', emissiveIntensity: 0.28 }), 0.2, 1.35, 2.3);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), glowMat);
  bulb.position.set(0, 3.9, 0.72); g.add(bulb);
  const lArm = inkedMesh(new THREE.BoxGeometry(0.06, 0.06, 0.74), toonMat('#4a5452'), 28);
  lArm.position.set(0, 4.02, 0.36); g.add(lArm);
  return g;
}

// Drooping overhead power lines + warm cafe festoon string lights!
export function connectPowerLines(parent, poles) {
  const lineMat = new THREE.MeshBasicMaterial({ color: '#2b3033' });
  const bulbMat = registerLit(toonMat('#fff1bf', { emissive: '#ffbe66', emissiveIntensity: 0.3 }), 0.15, 1.4, 2.4);
  const birds = [];
  for (let i = 0; i < poles.length; i++) {
    const a = poles[i];
    const b = poles[(i + 1) % poles.length];
    const dirA = a.position.clone().normalize();
    const dirB = b.position.clone().normalize();
    const pA = dirA.clone().multiplyScalar(getTerrainRadius(dirA) + 4.65);
    const pB = dirB.clone().multiplyScalar(getTerrainRadius(dirB) + 4.65);
    if (pA.distanceTo(pB) > 20) continue;
    const midDir = dirA.clone().add(dirB).normalize();
    const mid = midDir.clone().multiplyScalar(getTerrainRadius(midDir) + 3.9);
    const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
    parent.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.025, 5, false), lineMat));

    // Warm string lights on central alley spans
    if (i >= 3 && i <= 6) {
      for (const t of [0.22, 0.4, 0.6, 0.78]) {
        const pt = curve.getPoint(t);
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 6), bulbMat);
        orb.position.copy(pt);
        parent.add(orb);
      }
    }
    if (i % 2 === 0) {
      const birdPos = curve.getPoint(0.5);
      const bird = hullMesh(new THREE.SphereGeometry(0.14, 8, 7), toonMat('#a6876a'), 0.015);
      bird.scale.set(0.9, 0.85, 1.3);
      const n = birdPos.clone().normalize();
      bird.position.copy(birdPos);
      bird.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
      bird.userData = {
        homePos: birdPos.clone(),
        homeNormal: n.clone(),
        phase: i * 1.2,
        flyTimer: 0,
        interactable: { name: '골목 참새', desc: '전깃줄 위에서 동네를 내려다보는 참새.', emoji: '🐦' },
      };
      parent.add(bird);
      birds.push(bird);
    }
  }
  return birds;
}

export function createMailbox() {
  const g = new THREE.Group();
  const red = toonMat(PALETTE.coral);
  const post = inkedMesh(new THREE.CylinderGeometry(0.08, 0.1, 0.9, 8), toonMat('#3d4345'), 28);
  post.position.y = 0.45; g.add(post);
  const box = inkedMesh(new THREE.BoxGeometry(0.5, 0.72, 0.38), red, 26);
  box.position.y = 1.15; g.add(box);
  const top = inkedMesh(new THREE.CylinderGeometry(0.25, 0.25, 0.38, 10, 1, false, 0, Math.PI), red, 26);
  top.rotation.z = Math.PI / 2; top.rotation.y = Math.PI / 2; top.position.y = 1.5; g.add(top);
  g.userData.interactable = { name: '빨간 우체통', desc: '느린 편지를 기다리는 골목 우체통.', emoji: '💌' };
  return g;
}

export function createTrashBin() {
  const g = new THREE.Group();
  const b = inkedMesh(new THREE.BoxGeometry(0.46, 0.78, 0.38), toonMat('#bec7c2'), 26);
  b.position.y = 0.39; g.add(b);
  const lid = inkedMesh(new THREE.BoxGeometry(0.5, 0.12, 0.42), toonMat('#9aa6a1'), 26);
  lid.position.y = 0.82; g.add(lid);
  return g;
}

export function createSageTree(scale = 1, colorA = '#6f9164', colorB = '#89ab7a') {
  const g = new THREE.Group();
  const trunk = inkedMesh(new THREE.CylinderGeometry(0.16, 0.26, 2.2, 7), toonMat('#7d6c5a'), 28);
  trunk.position.y = 1.1; g.add(trunk);
  const puffs = [[0, 2.8, 0, 1.15], [-0.68, 2.42, 0.3, 0.78], [0.66, 2.5, -0.24, 0.82], [0.15, 3.45, 0.12, 0.72]];
  puffs.forEach(([x, y, z, r], i) => {
    const p = hullMesh(new THREE.IcosahedronGeometry(r, 1), toonMat(i % 2 === 0 ? colorA : colorB), 0.018);
    p.position.set(x, y, z); g.add(p);
  });
  g.scale.setScalar(scale);
  return g;
}

export function createGinkgoTree(scale = 1) {
  return createSageTree(scale, '#d8b75e', '#e6cd7c');
}

export function createStoneWallSeg(len = 2.6) {
  const g = new THREE.Group();
  const base = inkedMesh(new THREE.BoxGeometry(len, 0.85, 0.28), toonMat('#d8cfc0'), 28);
  base.position.y = 0.42; g.add(base);
  const cap = inkedMesh(new THREE.BoxGeometry(len + 0.12, 0.16, 0.42), toonMat('#505e68'), 28);
  cap.position.y = 0.92; g.add(cap);
  return g;
}

export function createCat(color = '#deaa64', name = '골목 고양이') {
  const g = new THREE.Group();
  const fur = toonMat(color);
  const body = hullMesh(new THREE.SphereGeometry(0.24, 10, 8), fur, 0.015);
  body.scale.set(0.95, 0.85, 1.4); body.position.y = 0.22; g.add(body);
  const head = hullMesh(new THREE.SphereGeometry(0.18, 10, 8), fur, 0.014);
  head.position.set(0, 0.42, 0.24); g.add(head);
  for (const sx of [-0.09, 0.09]) {
    const ear = hullMesh(new THREE.ConeGeometry(0.055, 0.12, 4), fur, 0.011);
    ear.position.set(sx, 0.58, 0.24); g.add(ear);
  }
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.26, -0.28);
  const tail = hullMesh(new THREE.CylinderGeometry(0.032, 0.045, 0.4, 6), fur, 0.01);
  tail.position.set(0, 0.16, -0.06); tail.rotation.x = -0.35;
  tailPivot.add(tail); g.add(tailPivot);
  g.userData.tailPivot = tailPivot;
  g.userData.interactable = { name, desc: '햇살 아래 졸고 있는 서촌 길고양이.', emoji: '🐾' };
  return g;
}

export function createBicycle() {
  const g = new THREE.Group();
  const wheelMat = toonMat('#383e42');
  const frameMat = toonMat('#6fb0a2');
  for (const wx of [-0.52, 0.52]) {
    const w = inkedMesh(new THREE.TorusGeometry(0.32, 0.045, 7, 16), wheelMat, 30);
    w.position.set(wx, 0.34, 0); g.add(w);
  }
  const bar = inkedMesh(new THREE.BoxGeometry(1.04, 0.06, 0.06), frameMat, 28);
  bar.position.set(0, 0.65, 0); g.add(bar);
  const handle = inkedMesh(new THREE.BoxGeometry(0.06, 0.06, 0.48), wheelMat, 28);
  handle.position.set(0.36, 1.0, 0); g.add(handle);
  g.userData.interactable = { name: '민트색 자전거', desc: '골목 담장에 세워둔 동네 자전거.', emoji: '🚲' };
  return g;
}

export function addProp(parent, prop, lat, lon, yaw = 0, offset = 0) {
  placeOnTerrainAlley(prop, lat, lon, yaw, offset);
  parent.add(prop);
  return prop;
}
