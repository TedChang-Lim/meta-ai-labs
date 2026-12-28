import * as THREE from 'three';

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, { repeatX = 1, repeatY = 1, nearest = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (nearest) {
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
  } else {
    tex.anisotropy = 4;
  }
  tex.needsUpdate = true;
  return tex;
}

let cachedGradientMap = null;
export function getToonGradientMap() {
  if (cachedGradientMap) return cachedGradientMap;
  // Crisp soft-stepped cel-shading ramp inspired by Abeto Messenger
  const data = new Uint8Array([
    138, 138, 138, 255,
    182, 182, 182, 255,
    228, 228, 228, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cachedGradientMap = tex;
  return tex;
}

// Soft sage-olive ground watercolor texture (not garish green!)
export function createGrassTexture() {
  const size = 512;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = seededRand(101);

  ctx.fillStyle = '#99b38b';
  ctx.fillRect(0, 0, size, size);

  const tones = ['#8ca67f', '#a6bd97', '#92aa84', '#b0c4a0'];
  for (let i = 0; i < 180; i++) {
    ctx.fillStyle = tones[Math.floor(rand() * tones.length)];
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.ellipse(rand() * size, rand() * size, 16 + rand() * 44, 10 + rand() * 32, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = '#5e7355';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 4, y - 5 - rand() * 5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, { repeatX: 6, repeatY: 4 });
}

// Smooth cool slate-blue asphalt road with crisp white edge lane lines (Abeto alley look!)
export function createRoadTexture() {
  const w = 512;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rand = seededRand(202);

  // Sidewalk curb bands top & bottom
  ctx.fillStyle = '#cfc9b8';
  ctx.fillRect(0, 0, w, 34);
  ctx.fillRect(0, h - 34, w, 34);

  // Asphalt center
  ctx.fillStyle = '#7e939a';
  ctx.fillRect(0, 34, w, h - 68);

  // Soft watercolor asphalt mottling
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(38,48,54,0.06)';
    ctx.beginPath();
    ctx.ellipse(rand() * w, 34 + rand() * (h - 68), 18 + rand() * 48, 8 + rand() * 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crisp comic white lane edge stripes
  ctx.fillStyle = '#edf0e6';
  ctx.fillRect(0, 48, w, 9);
  ctx.fillRect(0, h - 57, w, 9);

  // Subtle dashed center seam
  ctx.fillStyle = 'rgba(237, 240, 230, 0.45)';
  for (let x = 18; x < w; x += 64) {
    ctx.fillRect(x, h / 2 - 2.5, 28, 5);
  }

  // Hand-drawn curb slab lines
  ctx.strokeStyle = 'rgba(46, 54, 56, 0.35)';
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 34);
    ctx.moveTo(x, h - 34);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  return finalizeTexture(c, { repeatX: 16, repeatY: 1 });
}

export function createAlleyStoneTexture() {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rand = seededRand(212);

  ctx.fillStyle = '#bfb9a8';
  ctx.fillRect(0, 0, w, h);

  const tones = ['#d7d1c0', '#ccc5b4', '#dfd9ca', '#c5beac'];
  for (let r = 0; r < 6; r++) {
    const rh = h / 6;
    let x = (r % 2) * -22;
    while (x < w) {
      const sw = 44 + rand() * 30;
      ctx.fillStyle = tones[Math.floor(rand() * tones.length)];
      ctx.beginPath();
      ctx.roundRect(x + 2, r * rh + 2, sw - 4, rh - 4, 5);
      ctx.fill();
      ctx.strokeStyle = 'rgba(44, 50, 52, 0.25)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      x += sw;
    }
  }
  return finalizeTexture(c, { repeatX: 10, repeatY: 1 });
}

export function createGiwaRoofTexture() {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#4e5d66';
  ctx.fillRect(0, 0, w, h);
  const cols = 12;
  const cw = w / cols;
  for (let i = 0; i < cols; i++) {
    const x = i * cw;
    const g = ctx.createLinearGradient(x, 0, x + cw, 0);
    g.addColorStop(0, '#3e4a52');
    g.addColorStop(0.4, '#6b7b85');
    g.addColorStop(0.75, '#54636d');
    g.addColorStop(1, '#364148');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, cw, h);

    for (let y = 0; y < h; y += 26) {
      ctx.strokeStyle = 'rgba(30, 36, 40, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x + cw * 0.5, y, cw * 0.46, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
    }
  }
  return finalizeTexture(c, { repeatX: 2, repeatY: 1 });
}

export function createBrickTexture(base = '#ba7d6b', mortar = '#e2ddd0') {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rand = seededRand(404);
  ctx.fillStyle = mortar;
  ctx.fillRect(0, 0, w, h);

  const bCol = new THREE.Color(base);
  const rows = 10;
  const cols = 5;
  const rh = h / rows;
  const cw = w / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * cw * 0.5;
    for (let col = -1; col <= cols; col++) {
      const v = bCol.clone().offsetHSL((rand() - 0.5) * 0.015, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06);
      ctx.fillStyle = `#${v.getHexString()}`;
      ctx.beginPath();
      ctx.roundRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4, 2);
      ctx.fill();
    }
  }
  return finalizeTexture(c, { repeatX: 1.5, repeatY: 1.2 });
}

function createLegacyHanjiUnused() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f3ebd4';
  ctx.fillRect(0, 0, 256, 256);
  return finalizeTexture(c);
}

export function createBookshopWindowTexture() {
  const c = makeCanvas(256, 192);
  const ctx = c.getContext('2d');
  const rand = seededRand(606);
  ctx.fillStyle = '#ede3cb';
  ctx.fillRect(0, 0, 256, 192);

  const pal = ['#c86b58', '#5c8194', '#d8b468', '#7e9f70', '#8f6c78', '#ded6c2'];
  for (let sy = 44; sy <= 165; sy += 42) {
    let bx = 14;
    while (bx < 236) {
      const bw = 7 + rand() * 9;
      const bh = 22 + rand() * 14;
      ctx.fillStyle = pal[Math.floor(rand() * pal.length)];
      ctx.fillRect(bx, sy - bh, bw, bh);
      ctx.strokeStyle = 'rgba(40,44,46,0.45)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(bx, sy - bh, bw, bh);
      bx += bw + 1.5;
    }
    ctx.fillStyle = '#5e4b3c';
    ctx.fillRect(8, sy, 240, 6);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(75, 0); ctx.lineTo(25, 192); ctx.lineTo(-10, 192); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3b3732';
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, 244, 180);
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(128, 0); ctx.lineTo(128, 192); ctx.stroke();
  return finalizeTexture(c);
}

// Vending machine drink display front (signature Abeto street prop!)
export function createVendingTexture() {
  const c = makeCanvas(256, 384);
  const ctx = c.getContext('2d');
  const rand = seededRand(777);

  ctx.fillStyle = '#75c4ad';
  ctx.fillRect(0, 0, 256, 384);

  // Display glass panel
  ctx.fillStyle = '#d8ece6';
  ctx.fillRect(20, 24, 216, 214);
  ctx.strokeStyle = '#2d3536';
  ctx.lineWidth = 5;
  ctx.strokeRect(20, 24, 216, 214);

  const bottleCols = ['#4d889c', '#d67452', '#e8cf7a', '#68a684', '#eff3ec', '#8b779c'];
  for (let row = 0; row < 3; row++) {
    const baseY = 82 + row * 68;
    ctx.fillStyle = '#4c615f';
    ctx.fillRect(26, baseY, 204, 7);
    for (let col = 0; col < 6; col++) {
      const bx = 36 + col * 31;
      const colH = 34 + (rand() * 10);
      ctx.fillStyle = bottleCols[(row * 3 + col) % bottleCols.length];
      ctx.beginPath();
      ctx.roundRect(bx, baseY - colH, 18, colH, 4);
      ctx.fill();
      ctx.strokeStyle = '#2c3336';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
  }

  // Coin panel + dark pickup chute
  ctx.fillStyle = '#538e80';
  ctx.fillRect(156, 256, 72, 28);
  ctx.strokeStyle = '#2c3336';
  ctx.lineWidth = 4;
  ctx.strokeRect(156, 256, 72, 28);

  ctx.fillStyle = '#384647';
  ctx.fillRect(30, 300, 196, 56);
  ctx.strokeRect(30, 300, 196, 56);
  return finalizeTexture(c);
}

// Stylish yellow Korean directional alley sign (Abeto street vibe!)
export function createStreetArrowSignTexture(label = '서촌', dir = '→') {
  const c = makeCanvas(256, 320);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e8c468';
  ctx.fillRect(0, 0, 256, 320);

  ctx.strokeStyle = '#fbf6e8';
  ctx.lineWidth = 14;
  ctx.strokeRect(14, 14, 228, 292);
  ctx.strokeStyle = '#2b3033';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 312);

  ctx.fillStyle = '#2b3033';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 84px "Apple SD Gothic Neo", sans-serif';
  ctx.fillText(label, 128, 120);

  ctx.fillStyle = '#a83c32';
  ctx.font = '900 108px "Apple SD Gothic Neo", sans-serif';
  ctx.fillText(dir, 128, 232);

  return finalizeTexture(c);
}

// Stylish backpack patch/sticker texture for the hero character!
export function createBackpackTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5eb0bd';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle pocket seam
  ctx.strokeStyle = '#2a3336';
  ctx.lineWidth = 8;
  ctx.strokeRect(26, 120, 204, 110);

  // Cute round yellow patch
  ctx.fillStyle = '#e5bd5a';
  ctx.beginPath(); ctx.arc(82, 74, 28, 0, Math.PI * 2); ctx.fill();
  ctx.stroke();

  // White smiley/cat sticker
  ctx.fillStyle = '#f6f2e8';
  ctx.beginPath(); ctx.arc(174, 96, 22, 0, Math.PI * 2); ctx.fill();
  ctx.stroke();

  // Small red pin
  ctx.fillStyle = '#cf5c49';
  ctx.beginPath(); ctx.arc(146, 168, 14, 0, Math.PI * 2); ctx.fill();
  ctx.stroke();

  // Zipper line
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(26, 148); ctx.lineTo(230, 148); ctx.stroke();

  return finalizeTexture(c);
}

export function createSignTexture(text, {
  bg = '#f0ece0',
  border = '#2c3234',
  fg = '#2c3234',
  sub = '',
  w = 512,
  h = 160,
  fontSize = 68,
  stripe = null,
} = {}) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  if (stripe) {
    ctx.fillStyle = stripe;
    ctx.fillRect(0, 0, w, 18);
    ctx.fillRect(0, h - 18, w, 18);
  }

  ctx.strokeStyle = border;
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${fontSize}px "Apple SD Gothic Neo", sans-serif`;
  ctx.fillText(text, w / 2, sub ? h * 0.44 : h * 0.53);

  if (sub) {
    ctx.font = `700 ${Math.round(fontSize * 0.28)}px "Apple SD Gothic Neo", sans-serif`;
    ctx.globalAlpha = 0.72;
    ctx.fillText(sub, w / 2, h * 0.76);
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = '#c95240';
  ctx.fillRect(w - 58, 30, 22, 22);
  return finalizeTexture(c);
}

export function createAwningTexture(colA = '#5f8f7e', colB = '#f2ede0') {
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  const sw = 256 / 8;
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? colA : colB;
    ctx.fillRect(i * sw, 0, sw, 128);
  }
  return finalizeTexture(c);
}

export function createWaterTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#7bb9be';
  ctx.fillRect(0, 0, 256, 256);
  const rand = seededRand(808);
  ctx.strokeStyle = 'rgba(242, 252, 250, 0.55)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 40; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 18, y + (rand() - 0.5) * 8, x + 36, y);
    ctx.stroke();
  }
  return finalizeTexture(c, { repeatX: 3, repeatY: 1 });
}

export function createEmojiSpriteTexture(emoji, bg = 'rgba(248, 246, 238, 0.96)') {
  const c = makeCanvas(160, 160);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.strokeStyle = '#2b3033';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(80, 68, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(64, 114); ctx.lineTo(80, 142); ctx.lineTo(96, 114); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(80, 68, 46, 0, Math.PI * 2); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '56px "Apple Color Emoji", "Apple SD Gothic Neo", sans-serif';
  ctx.fillText(emoji, 80, 72);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSoftShadowTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  g.addColorStop(0, 'rgba(34, 46, 52, 0.36)');
  g.addColorStop(0.65, 'rgba(34, 46, 52, 0.14)');
  g.addColorStop(1, 'rgba(34, 46, 52, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// Flat stylized clouds painted onto the sky dome (just like Abeto's teal sky!)
export function createComicSkyTexture(top, mid, bottom, cloudColor) {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, mid);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  if (cloudColor) {
    const rand = seededRand(909);
    for (let i = 0; i < 20; i++) {
      const cx = rand() * 1024;
      const cy = 110 + rand() * 290;
      const w = 85 + rand() * 130;
      const h = 10 + rand() * 16;
      ctx.fillStyle = cloudColor;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.roundRect(cx, cy, w, h, h * 0.5);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Cozy cafe glass interior texture (warm pendant lights, wood counter, menus)
export function createCafeInteriorTexture() {
  const c = makeCanvas(256, 192);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 192);
  g.addColorStop(0, '#5a4d42');
  g.addColorStop(0.55, '#9d8263');
  g.addColorStop(1, '#c9ab82');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 192);

  // Warm pendant lamps
  for (const lx of [64, 128, 192]) {
    ctx.strokeStyle = '#2d2621';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, 44); ctx.stroke();
    ctx.fillStyle = '#fff0b8';
    ctx.beginPath(); ctx.arc(lx, 52, 16, Math.PI, 0, false); ctx.fill();
    ctx.fillStyle = 'rgba(255, 232, 160, 0.35)';
    ctx.beginPath(); ctx.arc(lx, 58, 34, 0, Math.PI * 2); ctx.fill();
  }

  // Wooden counter + espresso machine
  ctx.fillStyle = '#6c503a';
  ctx.fillRect(0, 128, 256, 64);
  ctx.fillStyle = '#e5e0d4';
  ctx.fillRect(0, 122, 256, 8);
  ctx.fillStyle = '#4c5e63';
  ctx.fillRect(42, 92, 46, 30);
  ctx.fillStyle = '#d9b568';
  ctx.fillRect(156, 102, 26, 20);

  // Chalkboard menu
  ctx.fillStyle = '#2e3835';
  ctx.fillRect(104, 34, 52, 42);
  ctx.strokeStyle = '#d9cbb4';
  ctx.lineWidth = 2;
  ctx.strokeRect(104, 34, 52, 42);

  // Glass folding door vertical mullions
  ctx.strokeStyle = '#3a342e';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 184);
  ctx.lineWidth = 5;
  for (const mx of [86, 170]) {
    ctx.beginPath(); ctx.moveTo(mx, 0); ctx.lineTo(mx, 192); ctx.stroke();
  }
  return finalizeTexture(c);
}

// Artisan bakery display window texture
export function createBakeryWindowTexture() {
  const c = makeCanvas(256, 192);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2e4c8';
  ctx.fillRect(0, 0, 256, 192);

  // Warm shelves with golden croissants, baguettes, loaves
  for (const sy of [92, 152]) {
    ctx.fillStyle = '#8b6848';
    ctx.fillRect(10, sy, 236, 10);
    for (let i = 0; i < 5; i++) {
      const bx = 26 + i * 44;
      ctx.fillStyle = i % 2 === 0 ? '#d89b52' : '#c98242';
      ctx.beginPath();
      ctx.ellipse(bx + 14, sy - 10, 17, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5c3c22';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  // Diagonal glass highlight
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(68, 0); ctx.lineTo(20, 192); ctx.lineTo(-14, 192); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a3d33';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 182);
  return finalizeTexture(c);
}

// Retro Korean street poster texture (local Seochon vibe!)
export function createPosterTexture(title, sub, bg = '#f2e6c9', accent = '#c95240') {
  const c = makeCanvas(160, 220);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 160, 220);
  ctx.fillStyle = accent;
  ctx.fillRect(12, 12, 136, 56);
  ctx.fillStyle = '#fff9f0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 32px "Apple SD Gothic Neo", sans-serif';
  ctx.fillText(title, 80, 42);
  ctx.fillStyle = '#2d3234';
  ctx.font = '700 22px "Apple SD Gothic Neo", sans-serif';
  ctx.fillText(sub, 80, 132);
  ctx.strokeStyle = '#2c3234';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 154, 214);
  return finalizeTexture(c);
}

// Cozy art gallery / photo studio interior (frames, spotlight cones, wooden bench)
export function createGalleryInteriorTexture() {
  const c = makeCanvas(256, 192);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ede8dc';
  ctx.fillRect(0, 0, 256, 192);

  // Soft warm wall lighting cones
  for (const fx of [64, 128, 192]) {
    const g = ctx.createRadialGradient(fx, 18, 4, fx, 68, 62);
    g.addColorStop(0, 'rgba(255, 242, 196, 0.85)');
    g.addColorStop(1, 'rgba(255, 242, 196, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(fx - 64, 0, 128, 135);

    ctx.fillStyle = '#3b3530';
    ctx.fillRect(fx - 22, 54, 44, 58);
    ctx.fillStyle = fx === 128 ? '#729e98' : fx === 64 ? '#d99e7c' : '#8c9eb0';
    ctx.fillRect(fx - 17, 59, 34, 48);
  }
  // Wooden floor & gallery bench
  ctx.fillStyle = '#b59c7f';
  ctx.fillRect(0, 152, 256, 40);
  ctx.fillStyle = '#6c533c';
  ctx.fillRect(68, 134, 120, 12);
  ctx.fillRect(78, 146, 10, 18);
  ctx.fillRect(168, 146, 10, 18);
  ctx.strokeStyle = '#3c3631';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 184);
  return finalizeTexture(c);
}

// Cozy lived-in apartment / studio window interior (curtains, desk lamp, bookshelf, plant!)
export function createAptInteriorTexture() {
  const c = makeCanvas(256, 192);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 192);
  g.addColorStop(0, '#c8b496');
  g.addColorStop(1, '#f2dfb8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 192);

  // Soft cream curtains on both sides
  ctx.fillStyle = '#e8dfd0';
  ctx.fillRect(8, 8, 42, 176);
  ctx.fillRect(206, 8, 42, 176);
  ctx.strokeStyle = 'rgba(72, 60, 48, 0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(28, 8); ctx.lineTo(28, 184); ctx.moveTo(226, 8); ctx.lineTo(226, 184); ctx.stroke();

  // Bookshelf silhouette & warm floor lamp
  ctx.fillStyle = '#6d5440';
  ctx.fillRect(68, 64, 46, 96);
  ctx.fillStyle = '#c87158'; ctx.fillRect(74, 72, 10, 22);
  ctx.fillStyle = '#5f878f'; ctx.fillRect(87, 75, 10, 19);
  ctx.fillStyle = '#e0b85c'; ctx.fillRect(74, 108, 12, 22);

  // Warm table lamp glow
  const lg = ctx.createRadialGradient(168, 108, 4, 168, 108, 56);
  lg.addColorStop(0, 'rgba(255, 244, 190, 0.95)');
  lg.addColorStop(1, 'rgba(255, 220, 140, 0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(168, 108, 56, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3d4';
  ctx.beginPath(); ctx.moveTo(152, 114); ctx.lineTo(184, 114); ctx.lineTo(176, 92); ctx.lineTo(160, 92); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a4738';
  ctx.fillRect(166, 114, 4, 34);

  // Window sill plant
  ctx.fillStyle = '#6d9468';
  ctx.beginPath(); ctx.arc(130, 164, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b5785c';
  ctx.fillRect(118, 168, 24, 16);

  // Window frame crossbars
  ctx.strokeStyle = '#3c3631';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 182);
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(128, 0); ctx.lineTo(128, 192); ctx.stroke();
  return finalizeTexture(c);
}

// Cozy neighborhood laundromat interior (washing machines, hanging shirts, shelf!)
export function createLaundryInteriorTexture() {
  const c = makeCanvas(256, 192);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dce8e8';
  ctx.fillRect(0, 0, 256, 192);

  // Overhead warm tube light
  ctx.fillStyle = '#fff8df';
  ctx.fillRect(48, 16, 160, 12);

  // Hanging shirts rack
  ctx.strokeStyle = '#4f5e61';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(28, 48); ctx.lineTo(228, 48); ctx.stroke();
  const sCols = ['#f4efe2', '#7daec2', '#e09b8d', '#92b38c', '#e6cf7d'];
  sCols.forEach((sc, i) => {
    ctx.fillStyle = sc;
    ctx.fillRect(38 + i * 38, 52, 26, 38);
  });

  // 3 cute drum washers
  for (let i = 0; i < 3; i++) {
    const wx = 22 + i * 74;
    ctx.fillStyle = '#f2f5f2';
    ctx.fillRect(wx, 108, 64, 72);
    ctx.strokeStyle = '#3d474a';
    ctx.lineWidth = 3;
    ctx.strokeRect(wx, 108, 64, 72);
    ctx.fillStyle = '#6ba3ad';
    ctx.beginPath(); ctx.arc(wx + 32, 146, 19, 0, Math.PI * 2); ctx.fill();
    ctx.stroke();
  }
  ctx.strokeStyle = '#3b4244';
  ctx.lineWidth = 9;
  ctx.strokeRect(4, 4, 248, 184);
  return finalizeTexture(c);
}

// Warm traditional hanji window with soft silhouettes of a tea table & vase inside!
export function createHanjiWindowTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 136, 18, 128, 128, 150);
  g.addColorStop(0, '#fff4cf');
  g.addColorStop(1, '#e6d3ab');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Soft silhouette inside hanji paper room (tea table, vase, branches!)
  ctx.fillStyle = 'rgba(130, 96, 62, 0.24)';
  ctx.fillRect(72, 192, 112, 14);
  ctx.fillRect(88, 206, 12, 34);
  ctx.fillRect(156, 206, 12, 34);
  ctx.beginPath(); ctx.ellipse(128, 168, 20, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(120, 88, 56, 0.22)';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(128, 148); ctx.quadraticCurveTo(100, 96, 78, 72); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(128, 144); ctx.quadraticCurveTo(156, 98, 178, 82); ctx.stroke();

  // Traditional Korean lattice frame (창살)
  ctx.strokeStyle = '#4e4135';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 246);
  ctx.lineWidth = 6;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, 256); ctx.stroke();
  }
  for (let j = 1; j < 3; j++) {
    ctx.beginPath(); ctx.moveTo(0, j * 85); ctx.lineTo(256, j * 85); ctx.stroke();
  }
  return finalizeTexture(c);
}
