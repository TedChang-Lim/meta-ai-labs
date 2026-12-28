import * as THREE from 'three';
import { createGrassTexture, createRoadTexture, createWaterTexture } from './textures.js';
import { inkedMesh, toonMat } from './toon.js';
import {
  PLANET_RADIUS,
  ROAD_HALF_LAT,
  STREAM_LON,
  STREAM_HALF_LON,
  BRIDGE_BASE_OFFSET,
  BRIDGE_ARCH_PEAK,
  BRIDGE_SLAB_HALF_THICK,
  getTerrainHeight,
  getTerrainRadius,
  getWalkSurfaceInfo,
  latLonToDir,
  displaceByTerrain,
  displaceWaterSurface,
  placeOnTerrainAlley,
} from './terrain.js';

export {
  PLANET_RADIUS,
  ROAD_HALF_LAT,
  getTerrainHeight,
  getTerrainRadius,
  getWalkSurfaceInfo,
  latLonToDir,
  placeOnTerrainAlley,
};

export function createPlanet() {
  const group = new THREE.Group();
  group.name = 'planet_root';

  // Core sculpted terrain sphere with real Inwangsan hill, rolling neighborhoods & brook valley!
  const grassTex = createGrassTexture();
  const sphereGeo = new THREE.SphereGeometry(PLANET_RADIUS, 96, 72);
  displaceByTerrain(sphereGeo, 0, 1.0);
  const planetMesh = new THREE.Mesh(sphereGeo, toonMat('#c5d4b6', { map: grassTex }));
  planetMesh.name = 'planet_surface';
  planetMesh.receiveShadow = true;
  group.add(planetMesh);

  // Subtle terraced hill cliff accents near the upper Inwangsan ridge (adds visible stone retaining walls!)
  const terraceMat = toonMat('#b8b0a0');
  for (let i = 0; i < 8; i++) {
    const lon = (i / 8) * Math.PI * 2 + 0.25;
    if (Math.abs(Math.sin(lon)) < 0.16 || Math.abs(Math.cos(lon)) < 0.16) continue;
    const wall = inkedMesh(new THREE.BoxGeometry(3.4, 1.15, 0.55), terraceMat, 26);
    placeOnTerrainAlley(wall, 0.68, lon, 0, -0.25);
    group.add(wall);
  }

  // 1) Main circular Seochon avenue around equator (follows terrain undulation!)
  const roadTex = createRoadTexture();
  const roadMat = toonMat('#eef0ea', { map: roadTex, polygonOffset: true });
  const eqGeo = new THREE.SphereGeometry(
    PLANET_RADIUS,
    120,
    12,
    0,
    Math.PI * 2,
    Math.PI / 2 - ROAD_HALF_LAT,
    ROAD_HALF_LAT * 2
  );
  displaceByTerrain(eqGeo, 0.045, 1.0);
  const eqRoad = new THREE.Mesh(eqGeo, roadMat);
  eqRoad.receiveShadow = true;
  group.add(eqRoad);

  // 2) Cross-street meridian #1 (lon = 0 / PI) sculpted over the northern hill & south ridge!
  const crossRoadTex1 = createRoadTexture();
  crossRoadTex1.center.set(0.5, 0.5);
  crossRoadTex1.rotation = Math.PI / 2;
  crossRoadTex1.repeat.set(1, 14);
  const crossMat = toonMat('#eef0ea', { map: crossRoadTex1, polygonOffset: true });

  const mer1Geo = new THREE.SphereGeometry(PLANET_RADIUS, 120, 10, 0, Math.PI * 2, Math.PI / 2 - 0.085, 0.17);
  mer1Geo.rotateZ(Math.PI / 2);
  displaceByTerrain(mer1Geo, 0.04, 1.0);
  const mer1 = new THREE.Mesh(mer1Geo, crossMat);
  mer1.receiveShadow = true;
  group.add(mer1);

  // 3) Cross-street meridian #2 (lon = PI/2 / -PI/2)
  const mer2Geo = new THREE.SphereGeometry(PLANET_RADIUS, 120, 10, 0, Math.PI * 2, Math.PI / 2 - 0.085, 0.17);
  mer2Geo.rotateZ(Math.PI / 2);
  mer2Geo.rotateY(Math.PI / 2);
  displaceByTerrain(mer2Geo, 0.04, 1.0);
  const mer2 = new THREE.Mesh(mer2Geo, crossMat);
  mer2.receiveShadow = true;
  group.add(mer2);

  // Crisp stone stepping stairs climbing up the north hill approach (lon = 0)
  const stepMat = toonMat('#d6d0c2');
  for (const sLat of [0.34, 0.42, 0.5, 0.58, 0.66, 0.74, 0.82]) {
    const stair = inkedMesh(new THREE.BoxGeometry(3.6, 0.28, 0.9), stepMat, 28);
    placeOnTerrainAlley(stair, sLat, 0, 0, 0.05);
    group.add(stair);
  }

  // White zebra crosswalks at the 4 main intersections
  const stripeMat = toonMat('#f2f3ec', { polygonOffset: true });
  for (const lon of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
    const cw = new THREE.Group();
    for (let i = -3; i <= 3; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 1.5), stripeMat);
      bar.position.set(i * 0.62, 0.06, 0);
      cw.add(bar);
    }
    placeOnTerrainAlley(cw, 0.13, lon, 0, 0.02);
    group.add(cw);
  }

  // Suseongdong brook — flat water level floating over the sunken valley so feet genuinely sink inside!
  const waterTex = createWaterTexture();
  const streamMat = new THREE.MeshToonMaterial({
    color: '#6ec0cc',
    map: waterTex,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const streamGeo = new THREE.SphereGeometry(PLANET_RADIUS, 26, 52, 0, STREAM_HALF_LON * 2.55, 0.34, Math.PI - 0.68);
  streamGeo.rotateY(STREAM_LON + Math.PI / 2 - STREAM_HALF_LON * 1.275);
  displaceWaterSurface(streamGeo);
  const streamMesh = new THREE.Mesh(streamGeo, streamMat);
  streamMesh.renderOrder = 2;
  streamMesh.name = 'brook_water';
  group.add(streamMesh);

  // Brookside boulders along the valley edges
  const rockMat = toonMat('#aba59a');
  for (let i = 0; i < 14; i++) {
    const sLat = -0.6 + (i / 13) * 1.25;
    if (Math.abs(sLat) < 0.15) continue;
    const rock = inkedMesh(new THREE.DodecahedronGeometry(0.45 + (i % 3) * 0.15, 0), rockMat, 28);
    rock.scale.set(1.2, 0.65, 1.0);
    placeOnTerrainAlley(rock, sLat, STREAM_LON + (i % 2 === 0 ? 0.055 : -0.055), i, -0.05);
    group.add(rock);
  }

  // Arched stone bridge spanning the sunken valley at lon = STREAM_LON
  // Uses identical constants as terrain.js getBridgeDeckRadiusAtX so feet NEVER pass through!
  const bridge = createStoneBridge();
  placeOnTerrainAlley(bridge, 0, STREAM_LON, 0, BRIDGE_BASE_OFFSET);
  bridge.userData.interactable = {
    name: '수성동 돌다리',
    desc: '골짜기 시냇물 위를 건너는 아치형 돌다리. 옆으로 내려가면 발을 담글 수 있어요!',
    emoji: '💧',
  };
  group.add(bridge);

  return { group, planetMesh, waterTex, streamMesh };
}

function createStoneBridge() {
  const g = new THREE.Group();
  const stoneMat = toonMat('#d8d2c4');
  const railMat = toonMat('#bab3a4');
  const count = 9;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1) - 0.5;
    const x = t * 4.4;
    const y = Math.cos(t * Math.PI) * BRIDGE_ARCH_PEAK + 0.06;
    const rotZ = -Math.sin(t * Math.PI) * 0.44;
    const slab = inkedMesh(new THREE.BoxGeometry(0.72, BRIDGE_SLAB_HALF_THICK * 2, 4.6), stoneMat, 28);
    slab.position.set(x, y, 0);
    slab.rotation.z = rotZ;
    g.add(slab);

    for (const side of [-1, 1]) {
      const post = inkedMesh(new THREE.BoxGeometry(0.34, 0.56, 0.24), railMat, 28);
      post.position.set(x, y + 0.36, side * 2.2);
      post.rotation.z = rotZ;
      g.add(post);
    }
  }
  return g;
}
