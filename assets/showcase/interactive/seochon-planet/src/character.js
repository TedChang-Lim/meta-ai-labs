import * as THREE from 'three';
import { hullMesh, toonMat } from './toon.js';
import { createBackpackTexture, createEmojiSpriteTexture, createSoftShadowTexture } from './textures.js';
import { getWalkSurfaceInfo } from './terrain.js';

// Cute, rounded, charming ~3.4-head storybook explorer with clear forward direction cues!
export function createWalkerCharacter(radius) {
  const root = new THREE.Group();
  root.name = 'walker_character';

  // Soft shadow + tiny subtle directional wedge so facing direction reads effortlessly
  const shadowMat = new THREE.MeshBasicMaterial({
    map: createSoftShadowTexture(),
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
  });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  root.add(shadow);

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = toonMat('#f7dfd0');
  const blushMat = toonMat('#ed9e93');
  const hairMat = toonMat('#3c353a');
  const knitMat = toonMat('#f0eadc');
  const vestMat = toonMat('#6e9183');
  const scarfMat = toonMat('#d4634c');
  const skirtMat = toonMat('#394552');
  const shoeMat = toonMat('#4a3c36');
  const sockMat = toonMat('#f7f4ec');
  const beretMat = toonMat('#c95846');
  const bagMat = toonMat('#ffffff', { map: createBackpackTexture() });
  const packSideMat = toonMat('#5eb0bd');

  // --- Rounded cute legs & chunky shoes ---
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.13, 0.42, 0);
  const lSock = hullMesh(new THREE.CylinderGeometry(0.068, 0.064, 0.28, 10), sockMat, 0.012);
  lSock.position.y = -0.15; leftLegPivot.add(lSock);
  const lShoe = hullMesh(new THREE.SphereGeometry(0.095, 10, 8), shoeMat, 0.013);
  lShoe.scale.set(0.95, 0.68, 1.48); lShoe.position.set(0, -0.34, 0.06); leftLegPivot.add(lShoe);
  bodyPivot.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.13, 0.42, 0);
  const rSock = hullMesh(new THREE.CylinderGeometry(0.068, 0.064, 0.28, 10), sockMat, 0.012);
  rSock.position.y = -0.15; rightLegPivot.add(rSock);
  const rShoe = hullMesh(new THREE.SphereGeometry(0.095, 10, 8), shoeMat, 0.013);
  rShoe.scale.set(0.95, 0.68, 1.48); rShoe.position.set(0, -0.34, 0.06); rightLegPivot.add(rShoe);
  bodyPivot.add(rightLegPivot);

  // --- Soft rounded bell skirt ---
  const skirt = hullMesh(new THREE.CylinderGeometry(0.21, 0.31, 0.46, 14), skirtMat, 0.015);
  skirt.position.y = 0.56; bodyPivot.add(skirt);

  // --- Cozy oversized rounded knit sweater + sage vest ---
  const torso = hullMesh(new THREE.SphereGeometry(0.285, 14, 12), vestMat, 0.016);
  torso.scale.set(1.06, 0.98, 0.88);
  torso.position.y = 0.92; bodyPivot.add(torso);

  // Cute coral muffler scarf + trailing tails pointing backward (-Z) for unmistakable facing!
  const scarf = hullMesh(new THREE.TorusGeometry(0.21, 0.068, 8, 16), scarfMat, 0.014);
  scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.15; bodyPivot.add(scarf);
  const scarfTailPivot = new THREE.Group();
  scarfTailPivot.position.set(-0.21, 1.12, -0.14);
  const tail1 = hullMesh(new THREE.CapsuleGeometry(0.044, 0.22, 6, 8), scarfMat, 0.012);
  tail1.position.set(0, -0.12, -0.04); tail1.rotation.z = -0.25; tail1.rotation.x = 0.28; scarfTailPivot.add(tail1);
  const tail2 = hullMesh(new THREE.CapsuleGeometry(0.038, 0.15, 6, 8), scarfMat, 0.012);
  tail2.position.set(-0.07, -0.1, -0.07); tail2.rotation.z = -0.35; tail2.rotation.x = 0.36; scarfTailPivot.add(tail2);
  bodyPivot.add(scarfTailPivot);

  // --- Rounded plush arms (NO stiff boxy shoulders!) ---
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.27, 1.02, 0);
  const lArm = hullMesh(new THREE.CapsuleGeometry(0.072, 0.24, 6, 10), knitMat, 0.013);
  lArm.position.set(-0.03, -0.14, 0); lArm.rotation.z = -0.22; leftArmPivot.add(lArm);
  const lHand = hullMesh(new THREE.SphereGeometry(0.062, 8, 8), skinMat, 0.011);
  lHand.position.set(-0.06, -0.3, 0.02); leftArmPivot.add(lHand);
  bodyPivot.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.27, 1.02, 0);
  const rArm = hullMesh(new THREE.CapsuleGeometry(0.072, 0.24, 6, 10), knitMat, 0.013);
  rArm.position.set(0.03, -0.14, 0); rArm.rotation.z = 0.22; rightArmPivot.add(rArm);
  const rHand = hullMesh(new THREE.SphereGeometry(0.062, 8, 8), skinMat, 0.011);
  rHand.position.set(0.06, -0.3, 0.02); rightArmPivot.add(rHand);
  bodyPivot.add(rightArmPivot);

  // --- Cute rounded patched sky-blue backpack (-Z back!) ---
  const backpackPivot = new THREE.Group();
  backpackPivot.position.set(0, 0.9, -0.24);
  const pack = hullMesh(
    new THREE.BoxGeometry(0.34, 0.36, 0.18),
    [packSideMat, packSideMat, packSideMat, packSideMat, packSideMat, bagMat],
    0.014
  );
  backpackPivot.add(pack);
  bodyPivot.add(backpackPivot);

  // --- Big adorable rounded head & fluffy bob hair + cozy coral beret ---
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.18, 0);
  bodyPivot.add(headPivot);

  const head = hullMesh(new THREE.SphereGeometry(0.295, 16, 14), skinMat, 0.015);
  head.scale.set(1.04, 0.96, 1.0);
  head.position.y = 0.26; headPivot.add(head);

  // Fluffy rounded bob hair covering back/sides nicely
  const hairBack = hullMesh(new THREE.SphereGeometry(0.318, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat, 0.015);
  hairBack.position.set(0, 0.29, -0.04); hairBack.rotation.x = -0.38; headPivot.add(hairBack);

  // Side fluffy hair puffs framing cheeks
  for (const sx of [-1, 1]) {
    const puff = hullMesh(new THREE.SphereGeometry(0.145, 12, 10), hairMat, 0.013);
    puff.scale.set(0.85, 1.25, 0.95);
    puff.position.set(sx * 0.255, 0.19, -0.03);
    headPivot.add(puff);
  }

  // Cute tilted artist beret with little stem!
  const beret = hullMesh(new THREE.SphereGeometry(0.285, 14, 10), beretMat, 0.014);
  beret.scale.set(1.12, 0.42, 1.08);
  beret.position.set(-0.04, 0.54, -0.02); beret.rotation.z = 0.18; headPivot.add(beret);
  const stem = hullMesh(new THREE.CylinderGeometry(0.018, 0.022, 0.08, 6), beretMat, 0.008);
  stem.position.set(-0.07, 0.66, -0.02); headPivot.add(stem);

  // Charming eyes + rosy blush on +Z front face
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#2b2524' });
  for (const sx of [-0.1, 0.1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), eyeMat);
    eye.position.set(sx, 0.25, 0.27); headPivot.add(eye);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    glint.position.set(sx + 0.01, 0.265, 0.295); headPivot.add(glint);
    const blush = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), blushMat);
    blush.scale.set(1.25, 0.55, 0.4);
    blush.position.set(sx * 1.65, 0.18, 0.245); headPivot.add(blush);
  }

  // Floating emoji reaction bubble
  const emojiSpriteMat = new THREE.SpriteMaterial({ transparent: true, opacity: 0, depthTest: false });
  const emojiSprite = new THREE.Sprite(emojiSpriteMat);
  emojiSprite.position.set(0, 2.32, 0);
  emojiSprite.scale.set(0.95, 0.95, 1);
  root.add(emojiSprite);

  const emojiCache = new Map();
  let emojiTimer = 0;
  function showEmoji(emoji, duration = 2.0) {
    if (!emojiCache.has(emoji)) emojiCache.set(emoji, createEmojiSpriteTexture(emoji));
    emojiSpriteMat.map = emojiCache.get(emoji);
    emojiSpriteMat.needsUpdate = true;
    emojiTimer = duration;
  }

  const state = {
    dir: new THREE.Vector3(0, 0, 1).normalize(),
    facing: new THREE.Vector3(1, 0, 0).normalize(),
    radius,
    speed: 0,
    walkPhase: 0,
    jumpHeight: 0,
    jumpVel: 0,
    targetDir: null,
    surface: 'ground',
    waterDepth: 0,
    waterSurfaceRadius: radius,
    surfaceR: radius,
    justEnteredWater: false,
  };

  function alignToSphere() {
    const up = state.dir.clone().normalize();
    state.facing.sub(up.clone().multiplyScalar(state.facing.dot(up)));
    if (state.facing.lengthSq() < 1e-6) {
      const ref = Math.abs(up.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
      state.facing.crossVectors(ref, up);
    }
    state.facing.normalize();
    const right = new THREE.Vector3().crossVectors(up, state.facing).normalize();
    const m = new THREE.Matrix4().makeBasis(right, up, state.facing);
    root.quaternion.setFromRotationMatrix(m);

    const info = getWalkSurfaceInfo(up);
    const wasInWater = state.surface === 'water';
    state.surface = info.surface;
    state.waterDepth = info.waterDepth;
    state.waterSurfaceRadius = info.waterSurfaceRadius;
    state.justEnteredWater = !wasInWater && info.surface === 'water';

    // Smooth vertical climb onto the arched stone bridge or down into the brook!
    const targetR = info.radius + (info.surface === 'ground' ? 0.045 : 0.02);
    if (!Number.isFinite(state.surfaceR) || Math.abs(state.surfaceR - targetR) > 3.0) {
      state.surfaceR = targetR;
    } else {
      state.surfaceR += (targetR - state.surfaceR) * 0.42;
    }
    root.position.copy(up).multiplyScalar(state.surfaceR);

    // Keep contact shadow slightly softer / hidden underwater
    shadow.material.opacity = info.surface === 'water' ? 0.25 : 0.72;
  }

  function moveTangent(tangentStep, colliders = []) {
    if (tangentStep.lengthSq() < 1e-9) return false;
    const prevUp = state.dir.clone().normalize();
    const flat = tangentStep.clone().sub(prevUp.clone().multiplyScalar(tangentStep.dot(prevUp)));
    const dist = flat.length();
    if (dist < 1e-6) return false;
    const desiredForward = flat.divideScalar(dist);

    const axis = new THREE.Vector3().crossVectors(prevUp, desiredForward);
    let nextDir = prevUp.clone();
    if (axis.lengthSq() > 1e-8) {
      axis.normalize();
      nextDir.applyQuaternion(new THREE.Quaternion().setFromAxisAngle(axis, dist / state.radius)).normalize();
    }

    for (const col of colliders) {
      const ang = nextDir.angleTo(col.dir);
      const minAng = (col.r + 0.44) / state.radius;
      if (ang < minAng) {
        const away = nextDir.clone().sub(col.dir.clone().multiplyScalar(nextDir.dot(col.dir)));
        if (away.lengthSq() > 1e-6) {
          away.normalize();
          const qPush = new THREE.Quaternion().setFromAxisAngle(
            new THREE.Vector3().crossVectors(col.dir, away).normalize(),
            minAng
          );
          nextDir = col.dir.clone().applyQuaternion(qPush).normalize();
        }
      }
    }

    const qTransport = new THREE.Quaternion().setFromUnitVectors(prevUp, nextDir);
    const transportedFacing = desiredForward.clone().applyQuaternion(qTransport).normalize();
    state.facing.applyQuaternion(qTransport).lerp(transportedFacing, 0.34).normalize();
    state.dir.copy(nextDir);
    return true;
  }

  function jump() {
    if (state.jumpHeight <= 0.02) state.jumpVel = 6.0;
  }

  function update(dt, time) {
    if (state.jumpHeight > 0 || state.jumpVel > 0) {
      state.jumpHeight += state.jumpVel * dt;
      state.jumpVel -= 17.5 * dt;
      if (state.jumpHeight <= 0) { state.jumpHeight = 0; state.jumpVel = 0; }
    }

    if (state.speed > 0.15) {
      const wading = state.surface === 'water' && state.jumpHeight < 0.15;
      state.walkPhase += dt * (wading ? 4.4 + state.speed * 1.1 : 6.2 + state.speed * 1.4);
      const swing = Math.sin(state.walkPhase) * (wading ? 0.44 : 0.62);
      leftLegPivot.rotation.x = swing;
      rightLegPivot.rotation.x = -swing;
      // Gently raise arms for balance when wading in cool brook water!
      leftArmPivot.rotation.x = -swing * 0.78;
      rightArmPivot.rotation.x = swing * 0.78;
      leftArmPivot.rotation.z = wading ? -0.34 : 0;
      rightArmPivot.rotation.z = wading ? 0.34 : 0;
      bodyPivot.position.y = state.jumpHeight + Math.abs(Math.sin(state.walkPhase)) * (wading ? 0.06 : 0.14);
      bodyPivot.rotation.x = Math.min(0.18, state.speed * 0.024);
      bodyPivot.rotation.z = Math.sin(state.walkPhase) * (wading ? 0.095 : 0.07);
      scarfTailPivot.rotation.x = 0.25 + Math.abs(Math.sin(state.walkPhase)) * 0.35;
      headPivot.rotation.z = -Math.sin(state.walkPhase) * 0.05;
    } else {
      leftLegPivot.rotation.x *= 0.78;
      rightLegPivot.rotation.x *= 0.78;
      leftArmPivot.rotation.x *= 0.78;
      rightArmPivot.rotation.x *= 0.78;
      leftArmPivot.rotation.z *= 0.78;
      rightArmPivot.rotation.z *= 0.78;
      bodyPivot.position.y = state.jumpHeight + Math.sin(time * 2.5) * 0.025;
      bodyPivot.rotation.x *= 0.8;
      bodyPivot.rotation.z *= 0.8;
      scarfTailPivot.rotation.x = 0.08 + Math.sin(time * 2.8) * 0.08;
      headPivot.rotation.z = Math.sin(time * 1.4) * 0.03;
    }

    if (emojiTimer > 0) {
      emojiTimer -= dt;
      emojiSpriteMat.opacity = emojiTimer > 0.35 ? Math.min(1, emojiSpriteMat.opacity + dt * 7) : Math.max(0, emojiTimer / 0.35);
      emojiSprite.position.y = 2.34 + Math.sin(time * 6) * 0.07;
    } else {
      emojiSpriteMat.opacity = 0;
    }

    alignToSphere();
  }

  alignToSphere();
  return { root, state, moveTangent, jump, showEmoji, update };
}
