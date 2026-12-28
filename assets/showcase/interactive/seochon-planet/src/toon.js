import * as THREE from 'three';
import { getToonGradientMap } from './textures.js';

// Soft, refined Moebius / Abeto-style palette
export const PALETTE = {
  inkDay: new THREE.Color('#3a312b'),
  inkSunset: new THREE.Color('#422b26'),
  inkNight: new THREE.Color('#181926'),

  ivory: '#e2e0d4',
  warmGray: '#cbc8ba',
  coolWall: '#bcc5c2',
  sage: '#7e9f70',
  sageLight: '#9cb88d',
  mint: '#73bfa9',
  mintDark: '#528d7f',
  asphalt: '#7f939a',
  asphaltDark: '#667880',
  curb: '#cfc8b8',
  giwa: '#4f5d66',
  giwaLight: '#687882',
  pink: '#d4a69e',
  ochre: '#d9b568',
  coral: '#d67452',
  wood: '#8c725a',
  woodDark: '#59483b',
  skyMint: '#95d6cf',
  cloudFill: '#6bb2b0',
};

export const litRegistry = [];
export const inkEdgeMaterials = [];

export function getInkEdgeMaterial(color = '#2c3234') {
  const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.78 });
  inkEdgeMaterials.push(m);
  return m;
}

const sharedEdgeMat = new THREE.LineBasicMaterial({ color: '#2b3033', transparent: true, opacity: 0.8 });
inkEdgeMaterials.push(sharedEdgeMat);

export function updateInkColor(color) {
  for (const m of inkEdgeMaterials) m.color.copy(color);
}

// Create matte painterly toon material
export function toonMat(color, opts = {}) {
  const {
    map = null,
    side = THREE.FrontSide,
    emissive = null,
    emissiveIntensity = 0,
    transparent = false,
    opacity = 1,
    polygonOffset = false,
  } = opts;

  const mat = new THREE.MeshToonMaterial({
    color,
    gradientMap: getToonGradientMap(),
    map,
    side,
    transparent,
    opacity,
    polygonOffset,
    polygonOffsetFactor: polygonOffset ? -1 : 0,
    polygonOffsetUnits: polygonOffset ? -1 : 0,
  });

  if (emissive) {
    mat.emissive = new THREE.Color(emissive);
    mat.emissiveIntensity = emissiveIntensity;
  }
  return mat;
}

export function registerLit(mat, day = 0.04, sunset = 0.72, night = 1.65) {
  litRegistry.push({ mat, day, sunset, night });
  return mat;
}

export function updateLitMaterials(mode, blend) {
  for (const item of litRegistry) {
    const target = item[mode];
    item.mat.emissiveIntensity += (target - item.mat.emissiveIntensity) * blend;
  }
}

// Crisp architectural ink line overlay (Moebius / Sable / Abeto style)
export function addInkEdges(mesh, threshold = 24) {
  const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, threshold);
  const lines = new THREE.LineSegments(edgesGeo, sharedEdgeMat);
  lines.userData.isInkEdge = true;
  mesh.add(lines);
  return mesh;
}

// Clean inked mesh: uses crisp architectural EdgesGeometry instead of thick balloon hulls
export function inkedMesh(geometry, material, threshold = 24, castShadow = true, receiveShadow = true) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  if (threshold > 0) addInkEdges(mesh, threshold);
  return mesh;
}

// Soft organic hull outline ONLY for curved silhouettes (character, trees, clouds)
const thinHullCache = new Map();
export const hullUniforms = {
  uInkColor: { value: new THREE.Color('#282d30') },
};

export function addThinHull(mesh, thickness = 0.016) {
  const key = thickness.toFixed(4);
  let mat = thinHullCache.get(key);
  if (!mat) {
    mat = new THREE.ShaderMaterial({
      uniforms: {
        uInkColor: hullUniforms.uInkColor,
        uThickness: { value: thickness },
      },
      vertexShader: /* glsl */ `
        uniform float uThickness;
        void main() {
          vec3 displaced = position + normalize(normal) * uThickness;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uInkColor;
        void main() {
          gl_FragColor = vec4(uInkColor, 1.0);
        }
      `,
      side: THREE.BackSide,
    });
    thinHullCache.set(key, mat);
  }
  const outline = new THREE.Mesh(mesh.geometry, mat);
  outline.castShadow = false;
  outline.receiveShadow = false;
  mesh.add(outline);
  return mesh;
}

export function hullMesh(geometry, material, thickness = 0.016, castShadow = true, receiveShadow = true) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  if (thickness > 0) addThinHull(mesh, thickness);
  return mesh;
}

// Lightweight screen-space normal + depth Sobel outline pass (gives genuine Abeto pen-ink linework!)
export function createOutlinePipeline(renderer, width, height) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rtW = Math.floor(width * dpr);
  const rtH = Math.floor(height * dpr);

  const colorRT = new THREE.WebGLRenderTarget(rtW, rtH, {
    samples: 0,
    type: THREE.HalfFloatType,
  });
  colorRT.depthTexture = new THREE.DepthTexture(rtW, rtH);
  colorRT.depthTexture.type = THREE.UnsignedIntType;

  const normalRT = new THREE.WebGLRenderTarget(rtW, rtH, {
    type: THREE.HalfFloatType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
  });
  const normalOverrideMat = new THREE.MeshNormalMaterial();

  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    tColor: { value: colorRT.texture },
    tNormal: { value: normalRT.texture },
    tDepth: { value: colorRT.depthTexture },
    uResolution: { value: new THREE.Vector2(rtW, rtH) },
    uInkColor: { value: new THREE.Color('#3b322c') },
    uCameraNear: { value: 0.15 },
    uCameraFar: { value: 260 },
    uEdgeStrength: { value: 0.88 },
    uTime: { value: 0 },
  };

  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms,
      depthWrite: false,
      depthTest: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D tColor;
        uniform sampler2D tNormal;
        uniform sampler2D tDepth;
        uniform vec2 uResolution;
        uniform vec3 uInkColor;
        uniform float uCameraNear;
        uniform float uCameraFar;
        uniform float uEdgeStrength;
        uniform float uTime;
        varying vec2 vUv;

        // Soft 2D hash / value noise for organic pencil & brush stroke wobble
        float hash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        float linearizeDepth(float d) {
          float z = d * 2.0 - 1.0;
          return (2.0 * uCameraNear * uCameraFar) / (uCameraFar + uCameraNear - z * (uCameraFar - uCameraNear));
        }

        float sampleEdge(vec2 uv, float px) {
          vec2 texel = vec2(1.0) / uResolution;
          float dC = linearizeDepth(texture2D(tDepth, uv).r);
          float dR = linearizeDepth(texture2D(tDepth, uv + vec2(texel.x * px, 0.0)).r);
          float dL = linearizeDepth(texture2D(tDepth, uv - vec2(texel.x * px, 0.0)).r);
          float dU = linearizeDepth(texture2D(tDepth, uv + vec2(0.0, texel.y * px)).r);
          float dD = linearizeDepth(texture2D(tDepth, uv - vec2(0.0, texel.y * px)).r);

          float depthDiff = abs(dR - dL) + abs(dU - dD);
          float dTh = 0.24 + dC * 0.02;
          float dEdge = smoothstep(dTh, dTh + 0.32, depthDiff);

          vec3 nR = texture2D(tNormal, uv + vec2(texel.x * px, 0.0)).rgb * 2.0 - 1.0;
          vec3 nL = texture2D(tNormal, uv - vec2(texel.x * px, 0.0)).rgb * 2.0 - 1.0;
          vec3 nU = texture2D(tNormal, uv + vec2(0.0, texel.y * px)).rgb * 2.0 - 1.0;
          vec3 nD = texture2D(tNormal, uv - vec2(0.0, texel.y * px)).rgb * 2.0 - 1.0;
          float nEdge = smoothstep(0.38, 0.86, length(nR - nL) + length(nU - nD));

          float isSky = step(uCameraFar * 0.72, dC);
          float distFade = 1.0 - smoothstep(42.0, 96.0, dC);
          return clamp(max(dEdge, nEdge * 0.82), 0.0, 1.0) * (1.0 - isSky) * distFade;
        }

        void main() {
          vec2 texel = vec2(1.0) / uResolution;
          // Very gentle hand-drawn paper wobble (feels like brush/pencil on cold-press paper!)
          vec2 wCoord = vUv * uResolution * 0.045;
          float wx = (vnoise(wCoord + vec2(1.3, 4.7)) - 0.5) * 1.45;
          float wy = (vnoise(wCoord + vec2(9.2, 2.1)) - 0.5) * 1.45;
          vec2 wUv = vUv + vec2(wx, wy) * texel;

          vec4 base = texture2D(tColor, vUv);

          // Variable brush-stroke thickness driven by low-frequency noise
          float pressure = 0.85 + vnoise(vUv * uResolution * 0.018) * 1.15;
          float mainStroke = sampleEdge(wUv, 1.05 * pressure);
          // Secondary whisper-soft pencil sketch pass (slightly offset double line!)
          vec2 ghostUv = wUv + vec2(0.95, -0.75) * texel;
          float ghostStroke = sampleEdge(ghostUv, 0.75) * 0.36;

          float paperTooth = 0.78 + hash21(vUv * uResolution * 0.55) * 0.22;
          float inkAlpha = clamp(max(mainStroke, ghostStroke) * paperTooth * uEdgeStrength, 0.0, 1.0);

          // Subtle pencil cross-hatching strictly in mid-dark shadows (not sky)
          float dCenter = linearizeDepth(texture2D(tDepth, vUv).r);
          float lum = dot(base.rgb, vec3(0.299, 0.587, 0.114));
          float notSky = 1.0 - step(uCameraFar * 0.72, dCenter);
          float hatchMask = smoothstep(0.28, 0.08, lum) * notSky;
          float diag1 = sin((vUv.x * uResolution.x + vUv.y * uResolution.y) * 0.42 + wx * 1.5);
          // Warm watercolor paper grain texture across whole frame (refined & subtle)
          float paper = (vnoise(vUv * uResolution * 0.18) - 0.5) * 0.015;
          float hatch = smoothstep(0.78, 0.98, diag1) * hatchMask * 0.09;

          vec3 col = base.rgb + vec3(paper);
          col = mix(col, uInkColor, clamp(inkAlpha + hatch, 0.0, 0.92));

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    })
  );
  postScene.add(quad);

  function resize(w, h) {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    const nw = Math.floor(w * d);
    const nh = Math.floor(h * d);
    colorRT.setSize(nw, nh);
    normalRT.setSize(nw, nh);
    uniforms.uResolution.value.set(nw, nh);
  }

  function render(scene, camera, skyObj, linesOnlyHidden = []) {
    uniforms.uCameraNear.value = camera.near;
    uniforms.uCameraFar.value = camera.far;

    // 1) Render normal buffer (hide sky dome & sprites & line overlays)
    const prevSky = skyObj ? skyObj.visible : true;
    if (skyObj) skyObj.visible = false;
    const prevVis = linesOnlyHidden.map((o) => o.visible);
    linesOnlyHidden.forEach((o) => { o.visible = false; });

    const prevOverride = scene.overrideMaterial;
    scene.overrideMaterial = normalOverrideMat;
    renderer.setRenderTarget(normalRT);
    renderer.clear();
    renderer.render(scene, camera);
    scene.overrideMaterial = prevOverride;

    if (skyObj) skyObj.visible = prevSky;
    linesOnlyHidden.forEach((o, i) => { o.visible = prevVis[i]; });

    // 2) Render beauty color + depth buffer
    renderer.setRenderTarget(colorRT);
    renderer.clear();
    renderer.render(scene, camera);

    // 3) Composite screen-space ink outlines to screen
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);
  }

  return { render, resize, uniforms };
}

// Convert spherical lat/lon (radians) to unit direction vector
export function latLonToDir(lat, lon) {
  const cosLat = Math.cos(lat);
  return new THREE.Vector3(
    cosLat * Math.sin(lon),
    Math.sin(lat),
    cosLat * Math.cos(lon)
  ).normalize();
}

// Place object directly on sphere aligned with tangent (+X east, +Y normal, +Z south)
export function placeAlongAlley(obj, lat, lon, radius, yawOffset = 0, radialOffset = 0) {
  const normal = latLonToDir(lat, lon);
  obj.position.copy(normal).multiplyScalar(radius + radialOffset);

  const east = new THREE.Vector3(Math.cos(lon), 0, -Math.sin(lon)).normalize();
  const zAxis = new THREE.Vector3().crossVectors(east, normal).normalize();

  const m = new THREE.Matrix4().makeBasis(east, normal, zAxis);
  obj.quaternion.setFromRotationMatrix(m);
  if (yawOffset !== 0) obj.rotateY(yawOffset);
  return obj;
}

// Place object facing any surface direction cleanly
export function placeOnSphere(obj, dir, radius, yawOffset = 0, radialOffset = 0) {
  const n = dir.clone().normalize();
  obj.position.copy(n).multiplyScalar(radius + radialOffset);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
  obj.quaternion.copy(q);
  if (yawOffset !== 0) obj.rotateY(yawOffset);
  return obj;
}
