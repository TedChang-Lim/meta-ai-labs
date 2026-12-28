import * as THREE from 'three';

export const PLANET_RADIUS = 26.0;
export const ROAD_HALF_LAT = 0.095;

// Bridge & stream single-source-of-truth constants
export const STREAM_LON = 0.78;
export const STREAM_HALF_LON = 0.044;
export const BRIDGE_CENTER_LAT = 0.0;
export const BRIDGE_CENTER_LON = STREAM_LON;
export const BRIDGE_HALF_LEN = 2.48;   // total deck ~4.96m (matches 9 slabs spanning x in [-2.54, +2.54])
export const BRIDGE_HALF_WIDTH = 2.12; // inside stone parapet posts (posts at +-2.20)
export const BRIDGE_ARCH_PEAK = 0.88;  // extra height above bridge base at center
export const BRIDGE_BASE_OFFSET = 0.34;
export const BRIDGE_SLAB_HALF_THICK = 0.13;
export const WATER_SURFACE_EXTRA = -0.22; // relative to terrain height WITHOUT brookDip

// Base terrain height without the brook valley cut (used to define flat water level!)
export function getBaseTerrainHeight(dir) {
  const n = dir.clone().normalize();
  const x = n.x;
  const y = n.y;
  const z = n.z;
  const lat = Math.asin(THREE.MathUtils.clamp(y, -1, 1));
  const lon = Math.atan2(x, z);

  const northHill = Math.pow(Math.max(0, y - 0.18) / 0.82, 1.55) * 3.8;
  const eqMask = smoothstep(0.085, 0.28, Math.abs(lat));
  const hills =
    (Math.sin(lon * 3.0 + 0.4) * Math.cos(lat * 2.5) * 0.95 +
      Math.cos(lon * 5.0 - 0.8) * Math.sin(lat * 3.0 + 0.5) * 0.45 +
      Math.sin(x * 4.2 + z * 3.6) * 0.35) *
    eqMask;
  const southRidge = Math.pow(Math.max(0, -y - 0.25) / 0.75, 1.5) * 2.1;
  const roadUndulation = Math.sin(lon * 2.0 + 0.3) * 0.26 * (1.0 - eqMask);

  return northHill + southRidge + hills + roadUndulation;
}

// Single source of truth for real elevation across the entire little planet!
export function getTerrainHeight(dir) {
  const n = dir.clone().normalize();
  const y = n.y;
  const lon = Math.atan2(n.x, n.z);

  const dLon = Math.atan2(Math.sin(lon - STREAM_LON), Math.cos(lon - STREAM_LON));
  const valleyMask = Math.exp(-(dLon * dLon) / (0.072 * 0.072));
  const brookDip = -1.05 * valleyMask * (1.0 - smoothstep(0.75, 0.98, Math.abs(y)));

  return getBaseTerrainHeight(n) + brookDip;
}

export function getTerrainRadius(dir) {
  return PLANET_RADIUS + getTerrainHeight(dir);
}

// Exact water surface radius at a given direction (flat across the valley!)
export function getWaterSurfaceRadius(dir) {
  return PLANET_RADIUS + getBaseTerrainHeight(dir) + WATER_SURFACE_EXTRA;
}

// Local bridge coordinates around (BRIDGE_CENTER_LAT, BRIDGE_CENTER_LON)
const _bridgeNormal = latLonToDir(BRIDGE_CENTER_LAT, BRIDGE_CENTER_LON);
const _bridgeEast = new THREE.Vector3(Math.cos(BRIDGE_CENTER_LON), 0, -Math.sin(BRIDGE_CENTER_LON)).normalize();
const _bridgeSouth = new THREE.Vector3().crossVectors(_bridgeEast, _bridgeNormal).normalize();
const _bridgeCenterR = getTerrainRadius(_bridgeNormal) + BRIDGE_BASE_OFFSET;

// Exact bridge deck surface radius at local x in [-BRIDGE_HALF_LEN, +BRIDGE_HALF_LEN]
export function getBridgeDeckRadiusAtX(x) {
  const t = THREE.MathUtils.clamp(x / 4.4, -0.5, 0.5);
  const archY = Math.cos(t * Math.PI) * BRIDGE_ARCH_PEAK + 0.06;
  return _bridgeCenterR + archY + BRIDGE_SLAB_HALF_THICK;
}

// Single source of truth for character standing height, bridge climbing & water depth!
export function getWalkSurfaceInfo(dir) {
  const n = dir.clone().normalize();
  const groundR = getTerrainRadius(n);

  // 1) Check if standing on the Suseongdong arched stone bridge deck!
  const rel = n.clone().multiplyScalar(PLANET_RADIUS).sub(_bridgeNormal.clone().multiplyScalar(PLANET_RADIUS));
  const bx = rel.dot(_bridgeEast);
  const bz = rel.dot(_bridgeSouth);
  const absBx = Math.abs(bx);
  const absBz = Math.abs(bz);

  if (n.dot(_bridgeNormal) > 0.95 && absBx <= BRIDGE_HALF_LEN + 0.35 && absBz <= BRIDGE_HALF_WIDTH) {
    const deckR = getBridgeDeckRadiusAtX(bx);
    // Smooth entry/exit ramp blend at the far ends so stepping onto the bridge feels seamless
    let blend = 1.0;
    if (absBx > BRIDGE_HALF_LEN - 0.1) {
      blend = 1.0 - smoothstep(BRIDGE_HALF_LEN - 0.1, BRIDGE_HALF_LEN + 0.35, absBx);
    }
    const surfaceR = THREE.MathUtils.lerp(groundR, Math.max(groundR, deckR), blend);
    if (blend > 0.25 && surfaceR > groundR + 0.06) {
      return {
        radius: surfaceR,
        surface: 'bridge',
        waterDepth: 0,
        waterSurfaceRadius: getWaterSurfaceRadius(n),
        bridgeX: bx,
        bridgeZ: bz,
      };
    }
  }

  // 2) Check if wading inside the Suseongdong brook!
  const lat = Math.asin(THREE.MathUtils.clamp(n.y, -1, 1));
  const lon = Math.atan2(n.x, n.z);
  const dLon = Math.abs(Math.atan2(Math.sin(lon - STREAM_LON), Math.cos(lon - STREAM_LON)));
  const waterR = getWaterSurfaceRadius(n);
  const depth = waterR - groundR;

  if (dLon <= STREAM_HALF_LON + 0.014 && Math.abs(lat) < 1.18 && depth > 0.04) {
    return {
      radius: groundR, // feet genuinely sink to the brook floor BELOW the water surface!
      surface: 'water',
      waterDepth: depth,
      waterSurfaceRadius: waterR,
    };
  }

  return {
    radius: groundR,
    surface: 'ground',
    waterDepth: 0,
    waterSurfaceRadius: waterR,
  };
}

function smoothstep(e0, e1, x) {
  const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function latLonToDir(lat, lon) {
  const cosLat = Math.cos(lat);
  return new THREE.Vector3(cosLat * Math.sin(lon), Math.sin(lat), cosLat * Math.cos(lon)).normalize();
}

// Displace any sphere-based BufferGeometry radially using getTerrainHeight
export function displaceByTerrain(geo, extraOffset = 0, flattenScale = 1.0) {
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const dir = v.clone().normalize();
    const r = PLANET_RADIUS + getTerrainHeight(dir) * flattenScale + extraOffset;
    v.copy(dir).multiplyScalar(r);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

// Displace water surface geometry horizontally using base terrain height (so water is DEEP in the valley!)
export function displaceWaterSurface(geo) {
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const dir = v.clone().normalize();
    v.copy(dir).multiplyScalar(getWaterSurfaceRadius(dir));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

// Place any Object3D cleanly onto the elevated terrain surface aligned with alley tangent
export function placeOnTerrainAlley(obj, lat, lon, yawOffset = 0, radialOffset = 0) {
  const normal = latLonToDir(lat, lon);
  const r = getTerrainRadius(normal);
  obj.position.copy(normal).multiplyScalar(r + radialOffset);

  const east = new THREE.Vector3(Math.cos(lon), 0, -Math.sin(lon)).normalize();
  const zAxis = new THREE.Vector3().crossVectors(east, normal).normalize();
  const m = new THREE.Matrix4().makeBasis(east, normal, zAxis);
  obj.quaternion.setFromRotationMatrix(m);
  if (yawOffset !== 0) obj.rotateY(yawOffset);
  return obj;
}
