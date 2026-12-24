/* Divisland — first-person 3D view, drawn with three.js (vendor/three.min.js).
 *
 * The game itself still runs on the flat arena map in game.js. Arena point (x, y) is three.js (X = x, Z = y),
 * and heights use the same units (a fighter is about 100 tall). This file only draws; it never changes the game.
 * game.js calls ArenaView.render(state) every frame and ArenaView.project() to put HUD effects on screen.
 *
 * Look (2026-12): a stadium at golden hour inside a city. Sun with soft shadows, sky reflections on metal,
 * procedural textures (court, concrete, tiles, windows), an animated crowd, light towers, a score screen,
 * and people-shaped fighters with faces, clothes, a walk cycle and arms that hold the weapon.
 * Graphics "low" (game.js setting) turns off shadows, the crowd animation and some detail for slow laptops.
 */
(() => {
  'use strict';
  const T3 = window.THREE;
  const V = window.ArenaView = { ok: false };
  if (!T3) return;

  const EYE = 66, CHEST = 54;
  let renderer, scene, camera, viewScene, vcam, C, canvasEl, HQ = true, envTex = null;
  const models = {};                         // 'p' | 'r' → fighter model
  const projMeshes = new Map(), fxMeshes = new Map();
  let beams = [], viewHolder = null, viewWeapon = null, viewWeaponId = null, viewLook = null;
  let lastF = null, overRef = null, orbitA = 0, lastClock = 0;
  const tmp = new T3.Vector3(), camLook = new T3.Vector3(), want = new T3.Vector3();
  const UP = new T3.Vector3(0, 1, 0);
  const SUN_DIR = new T3.Vector3(-0.72, 0.36, 0.5).normalize();
  const world = { crowdBody: null, crowdHead: null, crowd: [], flags: [], clouds: null, board: null, boardCtx: null, boardTex: null, boardKey: '', blinkers: [] };

  // Sky reflections only on metal: on big matte surfaces they cost a lot of graphics time and barely show.
  const std = (color, extra) => {
    const o = Object.assign({ color, roughness: 0.6, metalness: 0.05 }, extra || {});
    if (o.metalness >= 0.5 && envTex && o.envMap === undefined) o.envMap = envTex;
    return new T3.MeshStandardMaterial(o);
  };
  const metal = (color, rough = 0.35) => std(color, { metalness: 0.85, roughness: rough });
  const glow = (color, intensity = 1) => new T3.MeshStandardMaterial({ color, emissive: new T3.Color(color), emissiveIntensity: intensity, roughness: 0.4 });
  const flat = (color, opacity) => new T3.MeshBasicMaterial({ color, transparent: opacity != null, opacity: opacity == null ? 1 : opacity, depthWrite: opacity == null });
  const srgb = tex => { if ('colorSpace' in tex) tex.colorSpace = T3.SRGBColorSpace; return tex; };
  const shadowy = (obj, cast = true, receive = true) => { obj.traverse(o => { if (o.isMesh) { o.castShadow = cast && HQ; o.receiveShadow = receive && HQ; } }); return obj; };

  // ---------------------------------------------------------------- procedural textures
  function canvas(w, h) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return [cv, cv.getContext('2d')]; }
  function hash(x, y, s) {
    let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  }
  function vnoise(x, y, s, per) {                // value noise; tileable when per (period) is given
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const w = n => (per ? ((n % per) + per) % per : n);
    const a = hash(w(xi), w(yi), s), b = hash(w(xi + 1), w(yi), s), c = hash(w(xi), w(yi + 1), s), d = hash(w(xi + 1), w(yi + 1), s);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y, oct, s, per) {
    let v = 0, amp = 0.5, f = 1, sum = 0;
    for (let i = 0; i < oct; i++) { v += amp * vnoise(x * f, y * f, s + i, per ? per * f : 0); sum += amp; f *= 2; amp *= 0.5; }
    return v / sum;
  }
  function tex(cv, repeat, color = true) {
    const t = new T3.CanvasTexture(cv);
    if (color) srgb(t);
    if (repeat) { t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
    t.anisotropy = 8;
    return t;
  }
  // normal map from a height field
  function normalMap(hgt, W, H, strength) {
    const [cv, c] = canvas(W, H), img = c.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const l = hgt[y * W + ((x - 1 + W) % W)], r = hgt[y * W + ((x + 1) % W)];
      const u = hgt[((y - 1 + H) % H) * W + x], d = hgt[((y + 1) % H) * W + x];
      let nx = (l - r) * strength, ny = (u - d) * strength, nz = 1;
      const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len; nz /= len;
      const i = (y * W + x) * 4;
      img.data[i] = (nx * 0.5 + 0.5) * 255; img.data[i + 1] = (ny * 0.5 + 0.5) * 255; img.data[i + 2] = (nz * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
    }
    c.putImageData(img, 0, 0);
    return cv;
  }
  // tileable concrete: soft stains + fine grain + speckles
  function concrete(S, seed, base, contrast, repeat, normalStrength = 2.2) {
    const [cv, c] = canvas(S, S), img = c.createImageData(S, S), hgt = new Float32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const coarse = fbm(u * 3, v * 3, 3, seed, 3), fine = fbm(u * 24, v * 24, 3, seed + 9, 24);
      const speck = hash(x, y, seed + 77) > 0.985 ? -0.25 : 0;
      const k = 1 - contrast / 2 + contrast * (0.65 * coarse + 0.35 * fine) + speck * contrast;
      const i = (y * S + x) * 4;
      img.data[i] = Math.min(255, base[0] * k); img.data[i + 1] = Math.min(255, base[1] * k); img.data[i + 2] = Math.min(255, base[2] * k); img.data[i + 3] = 255;
      hgt[y * S + x] = fine + speck;
    }
    c.putImageData(img, 0, 0);
    return { map: tex(cv, repeat), normalMap: tex(normalMap(hgt, S, S, normalStrength), repeat, false) };
  }
  // stone tiles with grout lines
  function tiles(S, seed, repeat) {
    const [cv, c] = canvas(S, S), img = c.createImageData(S, S), hgt = new Float32Array(S * S), n = 4, cell = S / n;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const gx = x % cell, gy = y % cell, grout = gx < 3 || gy < 3;
      const tileId = Math.floor(x / cell) + Math.floor(y / cell) * n;
      const tone = 0.85 + 0.15 * hash(tileId, 3, seed);
      const g = fbm(x / S * 16, y / S * 16, 3, seed, 16);
      const k = grout ? 0.45 : tone * (0.82 + 0.25 * g);
      const i = (y * S + x) * 4;
      img.data[i] = 118 * k; img.data[i + 1] = 112 * k; img.data[i + 2] = 108 * k; img.data[i + 3] = 255;
      hgt[y * S + x] = grout ? 0 : 0.6 + 0.2 * g;
    }
    c.putImageData(img, 0, 0);
    return { map: tex(cv, repeat), normalMap: tex(normalMap(hgt, S, S, 3), repeat, false) };
  }
  // the sports court: painted surface, team halves, lines, center logo, scuffs
  function courtTexture() {
    const { AR } = C, W = HQ ? 1024 : 512, H = Math.round(W * AR.h / AR.w), sx = W / AR.w;
    const [cv, c] = canvas(W, H), img = c.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const n = fbm(x / W * 10, y / H * 5, 4, 21), g = hash(x, y, 5) * 0.06;
      const left = x < W / 2;
      const base = left ? [44, 70, 120] : [120, 50, 62];
      const k = 0.88 + 0.16 * n + g;
      const i = (y * W + x) * 4;
      img.data[i] = base[0] * k; img.data[i + 1] = base[1] * k; img.data[i + 2] = base[2] * k; img.data[i + 3] = 255;
    }
    c.putImageData(img, 0, 0);
    c.save(); c.scale(sx, sx);
    // inner play area slightly darker
    c.fillStyle = 'rgba(0,0,0,.10)'; c.fillRect(40, 40, AR.w - 80, AR.h - 80);
    c.strokeStyle = 'rgba(245,245,240,.85)'; c.lineWidth = 6;
    c.strokeRect(14, 14, AR.w - 28, AR.h - 28);
    c.beginPath(); c.moveTo(AR.w / 2, 14); c.lineTo(AR.w / 2, AR.h - 14); c.stroke();
    c.beginPath(); c.arc(AR.w / 2, AR.h / 2, 96, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 4;
    for (const x of [14, AR.w - 14]) { c.beginPath(); c.arc(x, AR.h / 2, 150, x < AR.w / 2 ? -Math.PI / 2 : Math.PI / 2, x < AR.w / 2 ? Math.PI / 2 : Math.PI * 1.5); c.stroke(); }
    for (const [x, col] of [[170, 'rgba(147,197,253,.9)'], [AR.w - 170, 'rgba(253,164,175,.9)']]) {
      c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.arc(x, AR.h / 2, 36, 0, Math.PI * 2); c.stroke();
    }
    c.fillStyle = 'rgba(250,250,245,.9)'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '900 64px system-ui, sans-serif'; c.fillText('Σ', AR.w / 2, AR.h / 2 - 12);
    c.font = '800 22px system-ui, sans-serif'; c.fillText('DIVISLAND', AR.w / 2, AR.h / 2 + 40);
    c.globalAlpha = 0.07; c.fillStyle = '#000';          // scuff marks
    for (let i = 0; i < 90; i++) { c.beginPath(); c.ellipse(Math.random() * AR.w, Math.random() * AR.h, 8 + Math.random() * 40, 2 + Math.random() * 5, Math.random() * 3, 0, Math.PI * 2); c.fill(); }
    c.restore();
    return tex(cv);
  }
  // building facade: window grid, some lit; returns color map + glow map
  function facade() {
    const W = 256, H = 512, cols = 8, rows = 16, [cv, c] = canvas(W, H), [ecv, e] = canvas(W, H);
    c.fillStyle = '#20242e'; c.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
    const cw = W / cols, rh = H / rows;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const x = k * cw + 5, y = r * rh + 6, w = cw - 10, h = rh - 12;
      const lit = Math.random() < 0.32;
      const gl = c.createLinearGradient(x, y, x + w, y + h); gl.addColorStop(0, '#3b4b6b'); gl.addColorStop(1, '#1b2536');
      c.fillStyle = lit ? (Math.random() < 0.5 ? '#ffd79a' : '#fff1cf') : gl; c.fillRect(x, y, w, h);
      if (lit) { e.fillStyle = Math.random() < 0.5 ? '#ffcf87' : '#ffe9c2'; e.fillRect(x, y, w, h); }
    }
    return { map: tex(cv, [1, 1]), emissiveMap: tex(ecv, [1, 1]) };
  }
  function adsTexture() {
    const [cv, c] = canvas(1024, 128);
    const ads = [['DIVISLAND', '#1d4ed8', '#60a5fa'], ['AMC 8 · MATH', '#7c3aed', '#c4b5fd'], ['Σ   π   √   ∞', '#b91c1c', '#fca5a5'], ['SOLVE · FIGHT · WIN', '#047857', '#6ee7b7']];
    ads.forEach(([t, a, b], i) => {
      const g = c.createLinearGradient(i * 256, 0, i * 256 + 256, 128); g.addColorStop(0, a); g.addColorStop(1, '#0b1020');
      c.fillStyle = g; c.fillRect(i * 256, 0, 256, 128);
      c.fillStyle = b; c.font = '900 34px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, i * 256 + 128, 66);
      c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(i * 256, 0, 256, 6);
    });
    return tex(cv, [1, 1]);
  }
  function stripes() {
    const [cv, c] = canvas(256, 32);
    c.fillStyle = '#111'; c.fillRect(0, 0, 256, 32); c.fillStyle = '#f5c518';
    for (let x = -32; x < 288; x += 32) { c.beginPath(); c.moveTo(x, 32); c.lineTo(x + 16, 32); c.lineTo(x + 32, 0); c.lineTo(x + 16, 0); c.fill(); }
    return tex(cv, [4, 1]);
  }
  function glowTexture() {
    const [cv, c] = canvas(128, 128), g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
    return tex(cv);
  }
  function cloudTexture() {
    const [cv, c] = canvas(256, 128);
    for (let i = 0; i < 26; i++) {
      const x = 30 + Math.random() * 196, y = 50 + Math.random() * 40, r = 18 + Math.random() * 34;
      const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    return tex(cv);
  }
  function skyTexture() {                        // golden hour: deep blue above, purple, pink, orange at the horizon
    const [cv, c] = canvas(4, 512), g = c.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#16224d'); g.addColorStop(0.3, '#33427a'); g.addColorStop(0.42, '#8a5c8e'); g.addColorStop(0.48, '#e58a73');
    g.addColorStop(0.5, '#ffb27a'); g.addColorStop(0.53, '#c97a63'); g.addColorStop(0.6, '#3b2a38'); g.addColorStop(1, '#141018');
    c.fillStyle = g; c.fillRect(0, 0, 4, 512);
    return tex(cv);
  }

  // ---------------------------------------------------------------- setup
  V.init = function (canvasNode, config) {
    C = config; canvasEl = canvasNode; HQ = config.quality !== 'low';
    try { renderer = new T3.WebGLRenderer({ canvas: canvasNode, antialias: HQ, powerPreference: 'high-performance' }); } catch (e) { return false; }
    renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.info.autoReset = false;               // counted per frame in render(), across both passes
    renderer.shadowMap.enabled = HQ; renderer.shadowMap.type = T3.PCFSoftShadowMap;
    scene = new T3.Scene();
    scene.fog = new T3.Fog(0x8d6e86, 1600, 6200);
    camera = new T3.PerspectiveCamera(72, 16 / 9, 2, 14000);
    const { AR } = C, center = new T3.Vector3(AR.x + AR.w / 2, 0, AR.y + AR.h / 2);
    // sky reflections on metal and shiny floors, made from the sky itself
    const skyTex = skyTexture();
    const envScene = new T3.Scene();
    envScene.add(new T3.Mesh(new T3.SphereGeometry(100, 32, 16), new T3.MeshBasicMaterial({ map: skyTex, side: T3.BackSide })));
    const sunBall = new T3.Mesh(new T3.SphereGeometry(9, 16, 12), new T3.MeshBasicMaterial({ color: new T3.Color(6, 4.2, 2.8) }));
    sunBall.position.copy(SUN_DIR).multiplyScalar(80); envScene.add(sunBall);
    const pmrem = new T3.PMREMGenerator(renderer);
    envTex = pmrem.fromScene(envScene, 0.03).texture;
    // light: warm low sun with soft shadows, cool fill from the other side
    scene.add(new T3.HemisphereLight(0xa9b9ff, 0x5c4231, 1.0));
    const sun = new T3.DirectionalLight(0xffcf9c, 3.1);
    sun.position.copy(center).addScaledVector(SUN_DIR, 1700); sun.target.position.copy(center);
    scene.add(sun, sun.target);
    if (HQ) {
      sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
      const sc = sun.shadow.camera; sc.left = -1000; sc.right = 1000; sc.top = 1000; sc.bottom = -1000; sc.near = 300; sc.far = 3600;
      sun.shadow.bias = -0.0004; sun.shadow.normalBias = 1.2;
    }
    const fill = new T3.DirectionalLight(0x86a4ff, 0.55); fill.position.copy(center).add(new T3.Vector3(900, 700, -800)); fill.target.position.copy(center); scene.add(fill, fill.target);
    buildWorld(skyTex);
    beams = [0, 1].map(() => {
      const m = new T3.Mesh(new T3.BoxGeometry(1, 2.6, 2.6), new T3.MeshBasicMaterial({ color: 0xff4d4d, transparent: true, opacity: 0.5, depthWrite: false }));
      m.visible = false; scene.add(m); return m;
    });
    // the first-person weapon is drawn in its own scene on top, so it never sinks into walls
    viewScene = new T3.Scene();
    viewScene.environment = envTex;
    vcam = new T3.PerspectiveCamera(60, 16 / 9, 0.5, 400);
    viewScene.add(new T3.HemisphereLight(0xc9d6ff, 0x4a3a30, 0.9));
    const vl = new T3.DirectionalLight(0xffd6a8, 2.2); vl.position.set(-2, 2, 1); viewScene.add(vl);
    viewHolder = new T3.Group(); viewHolder.rotation.y = Math.PI / 2; viewScene.add(viewHolder);
    V.ok = true;
    return true;
  };

  // Sharpness adapts to the computer: if frames keep taking longer than ~24 ms, draw fewer pixels (never below 1×).
  const perf = { last: 0, ema: 0, changed: 0, prMax: 1.5 };
  function watchSpeed() {
    const now = performance.now(), fdt = now - (perf.last || now);
    if (!perf.last) perf.changed = now + 2000;                  // the first seconds load shaders and stutter: don't judge them
    perf.last = now;
    if (document.hidden || fdt <= 0 || fdt > 250) return;      // hidden or paused tabs don't count
    perf.ema = perf.ema ? perf.ema * 0.95 + fdt * 0.05 : fdt;
    if (perf.ema > 26 && now - perf.changed > 2500 && perf.prMax > 1) {
      perf.prMax = Math.max(1, perf.prMax - 0.25); perf.changed = now; perf.ema = 0;
    }
  }

  function resize() {
    const w = canvasEl.clientWidth, h = canvasEl.clientHeight;
    const pr = HQ ? Math.min(perf.prMax, window.devicePixelRatio || 1) : 1;
    if (w && h && (canvasEl.width !== Math.round(w * pr) || canvasEl.height !== Math.round(h * pr))) {
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
    }
  }

  // ---------------------------------------------------------------- the world
  function buildWorld(skyTex) {
    const { AR, PILLARS } = C;
    const cx = AR.x + AR.w / 2, cz = AR.y + AR.h / 2;
    const glowTex = glowTexture();
    const add = (o, x, y, z) => { o.position.set(x, y, z); scene.add(o); return o; };

    // sky, sun and drifting clouds
    add(new T3.Mesh(new T3.SphereGeometry(6000, 40, 20), new T3.MeshBasicMaterial({ map: skyTex, side: T3.BackSide, fog: false, depthWrite: false })), cx, 0, cz);
    const sunPos = new T3.Vector3(cx, 0, cz).addScaledVector(SUN_DIR, 5200);
    const sunHalo = new T3.Sprite(new T3.SpriteMaterial({ map: glowTex, color: 0xffb56b, fog: false, depthWrite: false, transparent: true, opacity: 0.9, blending: T3.AdditiveBlending }));
    sunHalo.scale.set(2600, 2600, 1); sunHalo.position.copy(sunPos); scene.add(sunHalo);
    const sunCore = new T3.Sprite(new T3.SpriteMaterial({ map: glowTex, color: 0xfff1d6, fog: false, depthWrite: false, transparent: true, blending: T3.AdditiveBlending }));
    sunCore.scale.set(520, 520, 1); sunCore.position.copy(sunPos); scene.add(sunCore);
    world.clouds = new T3.Group(); world.clouds.position.set(cx, 0, cz); scene.add(world.clouds);
    const cloudTex = cloudTexture();
    for (let i = 0; i < (HQ ? 18 : 9); i++) {
      const a = Math.random() * Math.PI * 2, r = 3600 + Math.random() * 1200;
      const s = new T3.Sprite(new T3.SpriteMaterial({ map: cloudTex, color: new T3.Color().setHSL(0.05 + Math.random() * 0.06, 0.6, 0.72), fog: false, depthWrite: false, transparent: true, opacity: 0.8 }));
      s.position.set(Math.cos(a) * r, 650 + Math.random() * 1100, Math.sin(a) * r); s.scale.set(1400 + Math.random() * 900, 520 + Math.random() * 260, 1);
      world.clouds.add(s);
    }

    // Everything that never moves is collected per material and merged into one mesh each: a few dozen draw calls
    // instead of hundreds, which is what keeps this smooth on school laptops.
    const B = batcher();

    // ground: stone plaza around the stadium, painted court inside
    const plaza = tiles(HQ ? 512 : 256, 3, [90, 90]);
    add(new T3.Mesh(new T3.PlaneGeometry(9000, 9000), std(0xffffff, { map: plaza.map, normalMap: plaza.normalMap, roughness: 0.85 })), cx, -0.5, cz).rotation.x = -Math.PI / 2;
    const courtMat = std(0xffffff, { map: courtTexture(), roughness: 0.55 });   // smooth painted floor with a soft sun sheen
    add(shadowy(new T3.Mesh(new T3.PlaneGeometry(AR.w, AR.h), courtMat), false, true), cx, 0, cz).rotation.x = -Math.PI / 2;

    // arena wall: concrete barrier, metal rail, glowing ad boards facing the court
    const conc = concrete(HQ ? 256 : 128, 7, [170, 168, 164], 0.35, [3, 1]);
    const wallMat = std(0xffffff, { map: conc.map, normalMap: conc.normalMap, roughness: 0.9 });
    const adTex = adsTexture(); adTex.wrapS = T3.RepeatWrapping;
    const rail = metal(0x9ca3af, 0.3), boardMat = new T3.MeshStandardMaterial({ map: adTex, emissiveMap: adTex, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.4 });
    const wall = (x, z, w, d, rotY) => {
      B.put(new T3.BoxGeometry(w, 44, d), wallMat, M4(x, 22, z), { receive: false });
      B.put(new T3.BoxGeometry(w + 2, 3, d + 2), rail, M4(x, 45.5, z), { receive: false });
      const len = Math.max(w, d) - 30, off = 7.3;
      B.put(new T3.PlaneGeometry(len, 28), boardMat, M4(x + Math.sin(rotY) * off, 22, z + Math.cos(rotY) * off, rotY), { cast: false, receive: false, uv: [len / 520, 1] });
    };
    wall(cx, AR.y - 7, AR.w + 28, 14, 0); wall(cx, AR.y + AR.h + 7, AR.w + 28, 14, Math.PI);
    wall(AR.x - 7, cz, 14, AR.h, Math.PI / 2); wall(AR.x + AR.w + 7, cz, 14, AR.h, -Math.PI / 2);

    // pillars: concrete columns, metal foot, hazard stripes, metal platform on top (Sky Smash perches)
    const pc = concrete(HQ ? 256 : 128, 13, [150, 150, 148], 0.4, [2, 2]);
    const pillarMat = std(0xffffff, { map: pc.map, normalMap: pc.normalMap, roughness: 0.85 });
    const stripeMat = std(0xffffff, { map: stripes(), roughness: 0.6 }), steel = metal(0x6b7280, 0.4), edgeGlow = glow(0x7dd3fc, 1.6);
    for (const p of PILLARS) {
      B.put(new T3.CylinderGeometry(p.r, p.r * 1.05, 170, 32), pillarMat, M4(p.x, 85, p.y));
      B.put(new T3.CylinderGeometry(p.r + 5, p.r + 7, 10, 32), steel, M4(p.x, 5, p.y));
      B.put(new T3.CylinderGeometry(p.r + 0.6, p.r + 0.6, 12, 32, 1, true), stripeMat, M4(p.x, 152, p.y), { cast: false });
      B.put(new T3.CylinderGeometry(p.r + 4, p.r + 3, 6, 32), steel, M4(p.x, 170, p.y));
      B.put(new T3.TorusGeometry(p.r + 4, 0.9, 6, 32), edgeGlow, M4(p.x, 172.5, p.y, 0, Math.PI / 2), { cast: false, receive: false });
    }

    // stands: stepped concrete, colored seat rows, a cheering crowd. The sun is low, so the stands don't need to cast shadows.
    const standMat = std(0xffffff, { map: conc.map, normalMap: conc.normalMap, roughness: 0.92 });
    const seatMats = [0x1d4ed8, 0xb91c1c, 0xe5e7eb].map(c => std(c, { roughness: 0.55 })), spots = [];
    for (let tier = 0; tier < 4; tier++) {
      const gap = 78 + tier * 44, h = 18 + tier * 30;
      const step = (x, z, w, d, side) => {
        B.put(new T3.BoxGeometry(w, h, d), standMat, M4(x, h / 2, z), { cast: false, receive: false });
        B.put(new T3.BoxGeometry(w > d ? w - 10 : 22, 7, w > d ? 22 : d - 10), seatMats[side], M4(x, h + 3.5, z), { cast: false, receive: false });
      };
      step(cx, AR.y - gap, AR.w + 2 * gap + 44, 44, 0); step(cx, AR.y + AR.h + gap, AR.w + 2 * gap + 44, 44, 1);
      step(AR.x - gap, cz, 44, AR.h + 2 * gap, 2); step(AR.x + AR.w + gap, cz, 44, AR.h + 2 * gap, 2);
      for (let x = AR.x - gap + 24; x < AR.x + AR.w + gap; x += 21) { spots.push([x, h + 7, AR.y - gap + 4]); spots.push([x, h + 7, AR.y + AR.h + gap - 4]); }
      for (let z = AR.y - gap + 34; z < AR.y + AR.h + gap - 24; z += 21) { spots.push([AR.x - gap + 4, h + 7, z]); spots.push([AR.x + AR.w + gap - 4, h + 7, z]); }
    }
    const people = spots.filter(() => Math.random() < (HQ ? 0.84 : 0.6));
    const shirtCols = [0x2563eb, 0x3b82f6, 0xdc2626, 0xef4444, 0xf8fafc, 0xfacc15, 0x16a34a, 0x7c3aed, 0x111827, 0xf97316];
    const skinCols = [0xffdbac, 0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524];
    // simple shapes: from the court each fan is only a few pixels tall
    world.crowdBody = new T3.InstancedMesh(new T3.CapsuleGeometry(5.2, 9, 1, 6), std(0xffffff, { roughness: 0.8 }), people.length);
    world.crowdHead = new T3.InstancedMesh(new T3.SphereGeometry(4.6, 8, 6), std(0xffffff, { roughness: 0.6 }), people.length);
    const col = new T3.Color(), mtx = new T3.Matrix4();
    people.forEach(([x, y, z], i) => {
      const left = x < cx;
      const shirt = Math.random() < 0.55 ? (left ? 0x2563eb : 0xdc2626) : shirtCols[Math.floor(Math.random() * shirtCols.length)];
      world.crowdBody.setColorAt(i, col.setHex(shirt).multiplyScalar(0.75 + Math.random() * 0.3));
      world.crowdHead.setColorAt(i, col.setHex(skinCols[Math.floor(Math.random() * skinCols.length)]));
      const p = { x: x + (Math.random() - 0.5) * 6, y, z: z + (Math.random() - 0.5) * 6, ph: Math.random() * 6.3, sp: 5 + Math.random() * 6 };
      world.crowd.push(p);
      mtx.makeTranslation(p.x, p.y + 9, p.z); world.crowdBody.setMatrixAt(i, mtx);
      mtx.makeTranslation(p.x, p.y + 21, p.z); world.crowdHead.setMatrixAt(i, mtx);
    });
    world.crowdBody.receiveShadow = world.crowdHead.receiveShadow = false;
    scene.add(world.crowdBody, world.crowdHead);
    // back walls behind the top row
    const backGap = 78 + 3 * 44 + 30;
    B.put(new T3.BoxGeometry(AR.w + 2 * backGap, 150, 14), standMat, M4(cx, 75, AR.y - backGap), { cast: false, receive: false });
    B.put(new T3.BoxGeometry(AR.w + 2 * backGap, 150, 14), standMat, M4(cx, 75, AR.y + AR.h + backGap), { cast: false, receive: false });

    // light towers in the corners with glowing lamp banks
    const lampMat = glow(0xfff4dc, 2.2), frameMat = metal(0x374151, 0.5), poleMat = metal(0x9ca3af, 0.4);
    const head = new T3.Object3D(), local = new T3.Matrix4();
    for (const [x, z] of [[AR.x - 300, AR.y - 260], [AR.x + AR.w + 300, AR.y - 260], [AR.x - 300, AR.y + AR.h + 260], [AR.x + AR.w + 300, AR.y + AR.h + 260]]) {
      B.put(new T3.CylinderGeometry(7, 12, 520, 10), poleMat, M4(x, 260, z), { cast: false, receive: false });
      head.position.set(x, 530, z); head.lookAt(cx, 0, cz); head.updateMatrix();
      B.put(new T3.BoxGeometry(140, 80, 10), frameMat, head.matrix.clone(), { cast: false, receive: false });
      for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) {
        B.put(new T3.BoxGeometry(20, 16, 4), lampMat, head.matrix.clone().multiply(local.makeTranslation(-48 + k * 24, -22 + r * 22, 6)), { cast: false, receive: false });
      }
      const halo = new T3.Sprite(new T3.SpriteMaterial({ map: glowTex, color: 0xfff1d0, transparent: true, depthWrite: false, opacity: 0.85, blending: T3.AdditiveBlending }));
      halo.scale.set(320, 320, 1); halo.position.set(x, 530, z); scene.add(halo);
    }

    // big score screen above the north stand
    const [bcv, bctx] = canvas(512, 256);
    world.boardCtx = bctx; world.boardTex = tex(bcv);
    const screenZ = AR.y - backGap - 40, screenMat = metal(0x1f2937, 0.6);
    B.put(new T3.BoxGeometry(460, 240, 18), screenMat, M4(cx, 330, screenZ - 10), { cast: false, receive: false });
    for (const s of [-1, 1]) B.put(new T3.BoxGeometry(18, 230, 18), screenMat, M4(cx + s * 170, 105, screenZ - 10), { cast: false, receive: false });
    world.board = add(new T3.Mesh(new T3.PlaneGeometry(430, 215), new T3.MeshBasicMaterial({ map: world.boardTex, toneMapped: false })), cx, 330, screenZ);
    drawBoard(null);

    // flags along the south stand (they wave, so each flag stays its own mesh)
    const flagCols = [0x2563eb, 0xffffff, 0xdc2626, 0xfacc15], flagPole = metal(0xd1d5db);
    const flagMats = flagCols.map(c => std(c, { side: T3.DoubleSide, roughness: 0.8 })), flagGeo = new T3.PlaneGeometry(36, 22).translate(18, 0, 0);
    for (let i = 0; i < 12; i++) {
      const x = AR.x - 60 + i * (AR.w + 120) / 11, z = AR.y + AR.h + backGap + 4;
      B.put(new T3.CylinderGeometry(1.5, 1.5, 90, 6), flagPole, M4(x, 195, z), { cast: false, receive: false });
      const flag = add(new T3.Mesh(flagGeo, flagMats[i % 4]), x, 228, z);
      world.flags.push(flag);
    }

    // the city around the stadium at sunset: lit windows, a few blinking rooftop lights
    const fac = facade();
    for (const t of [fac.map, fac.emissiveMap]) t.wrapS = t.wrapT = T3.RepeatWrapping;
    const cityMat = std(0xffffff, { map: fac.map, emissiveMap: fac.emissiveMap, emissive: 0xffc98a, emissiveIntensity: 1.1, roughness: 0.6, metalness: 0.3 });
    const antMat = metal(0x9ca3af), blinkParts = [];
    const nBuild = HQ ? 70 : 36;
    for (let i = 0; i < nBuild; i++) {
      const a = (i / nBuild) * Math.PI * 2 + Math.random() * 0.06, r = 1750 + Math.random() * 1500;
      const w = 140 + Math.random() * 220, d = 140 + Math.random() * 220, h = 220 + Math.random() * (r < 2400 ? 600 : 1000);
      const bx = cx + Math.cos(a) * r, bz = cz + Math.sin(a) * r;
      const geo = new T3.BoxGeometry(w, h, d), U = geo.attributes.uv;
      for (let k = 8; k < 16; k++) U.setXY(k, 0, 0);          // roof and floor: plain dark (a window-frame pixel), no windows
      B.put(geo, cityMat, M4(bx, h / 2, bz, Math.random() * 0.4), { cast: false, receive: false, uv: [Math.max(1, Math.round(w / 90)), Math.max(1, Math.round(h / 140))] });
      if (h > 650 && Math.random() < 0.6) {
        B.put(new T3.CylinderGeometry(2, 3, 90, 6), antMat, M4(bx, h + 45, bz), { cast: false, receive: false });
        blinkParts.push([new T3.SphereGeometry(6, 8, 6), M4(bx, h + 92, bz)]);
      }
    }
    if (blinkParts.length) {
      const blink = new T3.Mesh(mergeGeos(blinkParts), new T3.MeshBasicMaterial({ color: 0xff3b3b }));
      scene.add(blink); world.blinkers.push(blink);
    }
    B.flush();
  }

  // a matrix for a static piece: position, turn around the vertical axis, tilt around X
  const M4 = (x, y, z, ry = 0, rx = 0) => new T3.Matrix4().compose(new T3.Vector3(x, y, z), new T3.Quaternion().setFromEuler(new T3.Euler(rx, ry, 0)), new T3.Vector3(1, 1, 1));

  // merge [geometry, matrix] pairs into one geometry (all three.js shapes used here have position, normal and uv)
  function mergeGeos(parts) {
    let nv = 0, ni = 0;
    for (const [g] of parts) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni);
    const nm = new T3.Matrix3(), v = new T3.Vector3();
    let vo = 0, io = 0;
    for (const [g, m] of parts) {
      const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
      nm.getNormalMatrix(m);
      for (let i = 0; i < P.count; i++) {
        const o = (vo + i) * 3;
        v.fromBufferAttribute(P, i).applyMatrix4(m); pos[o] = v.x; pos[o + 1] = v.y; pos[o + 2] = v.z;
        v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); nor[o] = v.x; nor[o + 1] = v.y; nor[o + 2] = v.z;
        if (U) { uv[(vo + i) * 2] = U.getX(i); uv[(vo + i) * 2 + 1] = U.getY(i); }
      }
      if (g.index) for (let i = 0; i < g.index.count; i++) idx[io + i] = g.index.getX(i) + vo;
      else for (let i = 0; i < P.count; i++) idx[io + i] = vo + i;
      vo += P.count; io += g.index ? g.index.count : P.count;
      g.dispose();
    }
    const out = new T3.BufferGeometry();
    out.setAttribute('position', new T3.BufferAttribute(pos, 3));
    out.setAttribute('normal', new T3.BufferAttribute(nor, 3));
    out.setAttribute('uv', new T3.BufferAttribute(uv, 2));
    out.setIndex(new T3.BufferAttribute(idx, 1));
    out.computeBoundingSphere();
    return out;
  }

  // collects static pieces by material (and shadow settings), then adds one merged mesh per group
  function batcher() {
    const groups = new Map();
    return {
      put(geo, mat, matrix, opt) {
        const o = Object.assign({ cast: true, receive: true }, opt || {});
        if (o.uv) { const U = geo.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, U.getX(i) * o.uv[0], U.getY(i) * o.uv[1]); }
        const key = mat.uuid + (o.cast ? 'c' : '') + (o.receive ? 'r' : '');
        if (!groups.has(key)) groups.set(key, { mat, cast: o.cast, receive: o.receive, parts: [] });
        groups.get(key).parts.push([geo, matrix]);
      },
      flush() {
        for (const g of groups.values()) {
          const m = new T3.Mesh(mergeGeos(g.parts), g.mat);
          m.castShadow = g.cast && HQ; m.receiveShadow = g.receive && HQ; m.matrixAutoUpdate = false;
          scene.add(m);
        }
        groups.clear();
      },
    };
  }

  // the stadium score screen; redrawn only when its text changes
  function drawBoard(b) {
    const key = b ? `${b.round}|${Math.ceil(b.time)}|${b.pName}|${b.rName}|${b.wp}|${b.wr}` : 'lobby';
    if (key === world.boardKey || !world.boardCtx) return;
    world.boardKey = key;
    const c = world.boardCtx, W = 512, H = 256;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1530'); g.addColorStop(1, '#050914');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (!b) {
      c.fillStyle = '#7dd3fc'; c.font = '900 58px system-ui, sans-serif'; c.fillText('DIVISLAND', W / 2, 105);
      c.fillStyle = '#fde68a'; c.font = '700 26px system-ui, sans-serif'; c.fillText('SOLVE · FIGHT · WIN', W / 2, 165);
    } else {
      c.fillStyle = '#cbd5e1'; c.font = '700 24px system-ui, sans-serif'; c.fillText(`ROUND ${b.round}`, W / 2, 34);
      c.fillStyle = Math.ceil(b.time) <= 10 ? '#fca5a5' : '#ffffff'; c.font = '900 76px system-ui, sans-serif'; c.fillText(String(Math.ceil(b.time)), W / 2, 112);
      c.font = '800 30px system-ui, sans-serif';
      const fit = (t, x, color) => {        // shrink long names to fit beside the clock
        t = String(t).slice(0, 16).toUpperCase();
        let px = 30;
        do c.font = `800 ${px}px system-ui, sans-serif`; while (c.measureText(t).width > 180 && --px > 14);
        c.fillStyle = color; c.fillText(t, x, 112);
      };
      fit(b.pName, 110, '#93c5fd'); fit(b.rName, W - 110, '#fda4af');
      c.font = '900 54px system-ui, sans-serif'; c.fillStyle = '#fff'; c.fillText(`${b.wp}  –  ${b.wr}`, W / 2, 200);
    }
    c.fillStyle = 'rgba(255,255,255,.05)';
    for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 1);      // LED scanlines
    world.boardTex.needsUpdate = true;
  }

  function animateWorld(clock, excite) {
    if (world.clouds) world.clouds.rotation.y = clock * 0.004;
    world.flags.forEach((f, i) => { f.rotation.y = Math.sin(clock * 2.2 + i) * 0.35; f.rotation.x = Math.sin(clock * 3.1 + i * 1.7) * 0.06; });
    const on = Math.floor(clock * 1.2) % 2 === 0;
    for (const b of world.blinkers) b.visible = on;
    if (!HQ || !world.crowdBody) return;
    const mtx = new T3.Matrix4(), amp = 1.2 + Math.min(10, excite) * 1.1;
    world.crowd.forEach((p, i) => {
      const j = Math.max(0, Math.sin(clock * p.sp + p.ph)) * amp;
      mtx.makeTranslation(p.x, p.y + 9 + j, p.z); world.crowdBody.setMatrixAt(i, mtx);
      mtx.makeTranslation(p.x, p.y + 21 + j, p.z); world.crowdHead.setMatrixAt(i, mtx);
    });
    world.crowdBody.instanceMatrix.needsUpdate = true; world.crowdHead.instanceMatrix.needsUpdate = true;
  }

  // ---------------------------------------------------------------- weapons (local +X points forward, hands at the origin)
  function buildWeapon(id) {
    const w = new T3.Group();
    w.userData.glows = [];
    const add = (mesh, x, y, z) => { mesh.position.set(x, y || 0, z || 0); w.add(mesh); return mesh; };
    const rod = (r, len, mat) => { const m = new T3.Mesh(new T3.CylinderGeometry(r, r, len, 12), mat); m.rotation.z = -Math.PI / 2; return m; };
    const box = (a, b, c, mat) => new T3.Mesh(new T3.BoxGeometry(a, b, c), mat);
    const wood = std(0x7c4a24, { roughness: 0.75 }), iron = metal(0x52525b, 0.35), dark = metal(0x18181b, 0.45);
    if (id === 'staff') {
      add(rod(3, 76, wood), 26); add(new T3.Mesh(new T3.SphereGeometry(6.5, 16, 12), metal(0xe2e8f0, 0.25)), 64);
      add(rod(3.4, 4, metal(0xb45309, 0.3)), 50);
    } else if (id === 'blades') {
      for (const s of [-1, 1]) { add(box(42, 2, 6, std(0xbae6fd, { metalness: 0.9, roughness: 0.15, emissive: new T3.Color(0x38bdf8), emissiveIntensity: 0.35 })), 22, 0, 16 * s); add(box(6, 6, 9, iron), 0, 0, 16 * s); }
    } else if (id === 'spear') {
      add(rod(2.6, 124, wood), 40);
      const tip = new T3.Mesh(new T3.ConeGeometry(5.5, 20, 12), metal(0xfacc15, 0.25)); tip.rotation.z = -Math.PI / 2; add(tip, 110);
    } else if (id === 'cannon') {
      add(box(44, 16, 16, std(0xbe185d, { metalness: 0.5, roughness: 0.4 })), 18); add(box(10, 21, 21, std(0xf9a8d4, { metalness: 0.4, roughness: 0.4 })), 42);
    } else if (id === 'pi') {
      add(box(30, 11, 10, std(0xe0f2fe, { metalness: 0.6, roughness: 0.3 })), 10); add(rod(3.6, 28, glow(0x22d3ee, 1.2)), 34);
      add(box(8, 14, 3, glow(0x22d3ee, 0.8)), 4, 8, 0);
    } else if (id === 'shotgun') {
      for (const s of [-1, 1]) add(rod(3.3, 58, iron), 28, 2, 3.6 * s);
      add(box(22, 10, 9, wood), -4, -2, 0); add(box(14, 6, 10, wood), 18, -4, 0);
    } else if (id === 'hammer') {
      add(rod(2.8, 62, wood), 24); add(box(20, 26, 32, metal(0xfde047, 0.3)), 58);
    } else if (id === 'railgun') {
      add(box(96, 6, 6, dark), 40);
      for (const s of [-1, 1]) add(box(84, 2, 2, glow(0x60a5fa, 1.4)), 44, 5 * s, 0);
      add(box(16, 7, 6, iron), 14, 8, 0); add(box(18, 12, 8, iron), -4, -3, 0);
    } else if (id === 'bow') {
      const arc = new T3.Mesh(new T3.TorusGeometry(22, 1.8, 6, 24, Math.PI), std(0x65a30d, { roughness: 0.6 }));
      arc.rotation.z = -Math.PI / 2; add(arc, 8);
      const string = add(box(1, 44, 1, std(0xf8fafc)), 8);
      const arrow = add(rod(1.2, 40, std(0xfef3c7)), 4); arrow.visible = false;
      w.userData.string = string; w.userData.arrow = arrow;
    } else if (id === 'sword') {
      add(box(84, 4, 9, std(0xfbbf24, { metalness: 0.9, roughness: 0.2, emissive: new T3.Color(0xf59e0b), emissiveIntensity: 0.15 })), 50);
      add(box(4, 6, 24, metal(0x92400e, 0.4)), 7); add(box(14, 5, 5, std(0x451a03)), -2);
    } else if (id === 'minigun') {
      const spin = new T3.Group(); spin.position.x = 30; w.add(spin);
      for (let i = 0; i < 6; i++) { const b = rod(2.2, 50, iron); b.position.set(0, Math.cos(i / 6 * Math.PI * 2) * 5, Math.sin(i / 6 * Math.PI * 2) * 5); spin.add(b); }
      add(box(22, 16, 16, std(0x7f1d1d, { metalness: 0.5, roughness: 0.4 })), 0); add(rod(7, 6, glow(0xf87171, 0.8)), 10);
      w.userData.spin = spin;
    } else if (id === 'rocket') {
      add(rod(9, 64, std(0x3f6212, { metalness: 0.4, roughness: 0.5 })), 18);
      const tip = new T3.Mesh(new T3.ConeGeometry(8, 16, 12), std(0xfb923c)); tip.rotation.z = -Math.PI / 2; add(tip, 56);
      add(box(10, 14, 8, iron), 4, -10, 0);
    } else if (id === 'laser') {                // Infinity Laser: white body, pink glass tube, a small infinity sign on top
      add(box(34, 12, 11, std(0xf5f3ff, { metalness: 0.6, roughness: 0.25 })), 6); add(rod(3.4, 48, glow(0xff4fd8, 1.5)), 44);
      for (const x of [26, 42, 58]) add(rod(5.6, 3, dark), x);
      for (const s of [-1, 1]) { const r = new T3.Mesh(new T3.TorusGeometry(4, 1.2, 8, 20), glow(0xff4fd8, 1.2)); add(r, 6 + 4.6 * s, 11, 0); }
    } else if (id === 'freeze') {               // Zero Freeze Ray: icy tank on a silver barrel, crystals at the tip
      add(rod(5, 52, metal(0xe0f2fe, 0.25)), 26); add(box(22, 12, 12, std(0x0e7490, { metalness: 0.5, roughness: 0.35 })), -2);
      add(new T3.Mesh(new T3.SphereGeometry(8, 16, 12), glow(0x67e8f9, 0.9)), 4, 12, 0);
      for (let i = 0; i < 5; i++) {
        const a = i / 5 * Math.PI * 2, k = new T3.Mesh(new T3.ConeGeometry(2.6, 16, 5), glow(0xa5f3fc, 0.7));
        k.rotation.z = -Math.PI / 2; add(k, 56, Math.cos(a) * 5.5, Math.sin(a) * 5.5);
      }
    } else if (id === 'firework') {             // Factorial Fireworks: three bright tubes
      [[0xef4444, 6, 0], [0xfacc15, -4, 6.5], [0x3b82f6, -4, -6.5]].forEach(([col, y, z]) => {
        add(rod(5.6, 58, std(col, { roughness: 0.45 })), 24, y, z); add(rod(6.2, 4, std(0xffffff)), 50, y, z);
      });
      add(box(14, 18, 20, dark), 0);
    } else if (id === 'blackhole') {            // Black Hole Cannon: a dark ball inside glowing purple rings
      add(box(34, 16, 16, dark), 0);
      for (const s of [-1, 1]) { add(box(44, 4, 4, metal(0x6b21a8, 0.3)), 34, 0, 13 * s); add(box(44, 4, 4, metal(0x6b21a8, 0.3)), 34, 13 * s, 0); }
      add(new T3.Mesh(new T3.SphereGeometry(8, 18, 14), flat(0x05010d)), 38);
      for (const x of [26, 38, 50]) { const r = new T3.Mesh(new T3.TorusGeometry(11.5, 1.5, 8, 28), glow(0xa855f7, 1.5)); r.rotation.y = Math.PI / 2; add(r, x); }
    } else if (id === 'mace') {                 // Gravity Mace: short handle, heavy spiked head with a purple glow
      add(rod(3, 54, wood), 20);
      add(box(22, 22, 22, metal(0x52525b, 0.3)), 52);
      for (const [y, z] of [[13, 0], [-13, 0], [0, 13], [0, -13]]) {
        const sp = new T3.Mesh(new T3.ConeGeometry(4, 10, 6), metal(0xd4d4d8, 0.25));
        sp.position.set(52, y, z); sp.rotation.set(z ? Math.sign(z) * Math.PI / 2 : 0, 0, y < 0 ? Math.PI : 0); w.add(sp);
      }
      add(new T3.Mesh(new T3.SphereGeometry(7, 12, 10), glow(0xa78bfa, 1.4)), 64);
    } else if (id === 'poogun') {               // Poo Poo Head's minigun: bronze barrels, gold band, a toilet-paper-roll ammo drum
      const spin = new T3.Group(); spin.position.x = 32; w.add(spin);
      const bronze = metal(0x92400e, 0.3);
      for (let i = 0; i < 6; i++) { const b = rod(2.4, 54, bronze); b.position.set(0, Math.cos(i / 6 * Math.PI * 2) * 5.5, Math.sin(i / 6 * Math.PI * 2) * 5.5); spin.add(b); }
      const band = rod(8.4, 3, metal(0xfacc15, 0.25)); band.position.x = 20; spin.add(band);
      add(box(26, 18, 18, std(0x78350f, { metalness: 0.4, roughness: 0.45 })), 0);
      const roll = new T3.Mesh(new T3.CylinderGeometry(9, 9, 12, 20), std(0xf8fafc, { roughness: 0.95 })); roll.rotation.x = Math.PI / 2; add(roll, -2, 14, 0);
      const core = new T3.Mesh(new T3.CylinderGeometry(3.2, 3.2, 12.6, 12), std(0x9ca3af, { roughness: 0.8 })); core.rotation.x = Math.PI / 2; add(core, -2, 14, 0);
      const g = add(new T3.Mesh(new T3.SphereGeometry(7, 12, 10), flat(0xa3e635, 0)), 62);   // green glow while it spins up
      w.userData.glows.push(g);
      w.userData.spin = spin;
    } else if (id === 'yara') {
      for (const s of [-1, 1]) {
        add(rod(7, 52, iron), 24, 0, 15 * s);
        add(rod(9, 8, dark), 50, 0, 15 * s);
        for (const bx of [12, 30]) add(rod(7.6, 3, std(0xfb923c, { metalness: 0.6, roughness: 0.3 })), bx, 0, 15 * s);
        const g = add(new T3.Mesh(new T3.SphereGeometry(6, 12, 10), flat(0xfb923c, 0)), 56, 0, 15 * s);
        w.userData.glows.push(g);
      }
    }
    return w;
  }

  // where the hands hold each weapon (weapon-local): right hand, left hand. +Z is the fighter's right.
  function grips(id, draw) {
    if (id === 'blades') return [[0, 0, 16], [0, 0, -16]];
    if (id === 'yara') return [[-2, -4, 15], [-2, -4, -15]];
    if (id === 'bow') return [[7 - (draw || 0) * 16, 0, 1], [8, 0, -1]];
    if (['shotgun', 'railgun', 'cannon', 'pi', 'minigun', 'rocket', 'laser', 'freeze', 'firework', 'blackhole', 'poogun'].includes(id)) return [[-4, -3, 3], [16, -4, -3]];
    return [[-3, 0, 2.5], [9, 0, -2.5]];
  }

  // swing / thrust / recoil, applied to a weapon group whose rest position is `base`
  function animWeapon(wg, f, base) {
    const w = f.weapon, prog = f.swing > 0 ? 1 - f.swing / f.swingMax : -1;
    wg.position.copy(base); wg.rotation.set(0, 0, 0);
    if (prog >= 0) {
      if (w.kind === 'melee') {
        if (w.id === 'spear') wg.position.x += Math.sin(prog * Math.PI) * 32;
        else if (w.id === 'hammer' || w.id === 'mace') wg.rotation.z = 1.3 - 2.1 * prog;
        else wg.rotation.y = w.arc / 2 - w.arc * prog;
      } else {
        wg.position.x -= 8 * (1 - prog);
        wg.rotation.z = 0.22 * (1 - prog);
      }
    }
    const k = f.burstN > 0 ? 1 : f.aimT > 0 && w.charge ? 1 - f.aimT / w.charge : 0;
    for (const g of wg.userData.glows || []) { g.material.opacity = k * 0.95; g.scale.setScalar(0.6 + k * 1.2); }
    const inner = wg.userData.string ? wg : wg.children[0] && wg.children[0].userData && wg.children[0].userData.string ? wg.children[0] : null;
    if (inner) {                                   // bow: the string pulls back with an arrow on it
      const pull = f.draw || 0;
      inner.userData.string.position.x = 8 - pull * 16;
      inner.userData.arrow.visible = pull > 0;
      inner.userData.arrow.position.x = 24 - pull * 16;
    }
    const sp = wg.userData.spin || (wg.children[0] && wg.children[0].userData && wg.children[0].userData.spin);
    if (sp && (f.swing > 0 || f.burstN > 0)) sp.rotation.x += 0.6;    // minigun barrels spin while firing
    else if (sp && f.aimT > 0) sp.rotation.x += 0.1 + 0.5 * k;           // ... and wind up before a burst
  }

  // ---------------------------------------------------------------- fighters: people with faces, clothes and joints
  function buildTotem() {
    const t = new T3.Group();
    [[0xd97706, 36], [0xb45309, 20], [0x92400e, 4]].forEach(([c, y]) => {
      const b = new T3.Mesh(new T3.BoxGeometry(26, 15, 26), std(c, { roughness: 0.8 })); b.position.y = y; t.add(b);
      for (const s of [-1, 1]) { const e = new T3.Mesh(new T3.BoxGeometry(2, 4, 6), std(0xfef3c7)); e.position.set(13.5, y + 2, 6 * s); t.add(e); }
    });
    for (const a of [-0.6, 0, 0.6]) { const l = new T3.Mesh(new T3.ConeGeometry(4, 18, 8), std(0x22c55e)); l.position.set(Math.sin(a) * 8, 52, 0); l.rotation.x = a; t.add(l); }
    return t;
  }

  const SKIN_TONES = [0xffdbac, 0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524];
  const darker = (hex, k) => { const c = new T3.Color(hex); c.multiplyScalar(k); return c; };
  const capsule = (r, len, mat) => new T3.Mesh(new T3.CapsuleGeometry(r, len, 4, 12), mat);
  // put a capsule of fixed length between two points
  function segment(mesh, a, b) {
    tmp.subVectors(b, a);
    mesh.position.copy(a).addScaledVector(tmp, 0.5);
    mesh.quaternion.setFromUnitVectors(UP, tmp.normalize());
  }
  // two-bone arm: shoulder S reaching for target T; elbow pushed toward `pole`
  const ikDir = new T3.Vector3(), ikPole = new T3.Vector3();
  function solveArm(S, T, L1, L2, pole, E, Hn) {
    ikDir.subVectors(T, S);
    const D = Math.min(Math.max(ikDir.length(), 0.01), L1 + L2 - 0.05);
    ikDir.normalize();
    const a = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    ikPole.copy(pole).addScaledVector(ikDir, -pole.dot(ikDir)).normalize();
    E.copy(S).addScaledVector(ikDir, a).addScaledVector(ikPole, h);
    Hn.copy(S).addScaledVector(ikDir, D);
  }

  // Poo Poo Head: a big swirl of three brown rings with a curl on top, cartoon eyes, angry brows, a grin, and flies
  function buildPooHead(m, head) {
    const dark = std(0x6b3410, { roughness: 0.5 }), mid = std(0x8a4513, { roughness: 0.46 }), light = std(0xa5641c, { roughness: 0.42 });
    m.extraFlash = [dark, mid, light];         // the swirl flashes with the body when he is hit (poseModel)
    for (const [y, R, r, mat] of [[0, 12.5, 5.4, dark], [8.2, 9.4, 4.6, mid], [15, 6, 3.7, light]]) {
      const t = new T3.Mesh(new T3.TorusGeometry(R, r, 12, 30), mat); t.rotation.x = Math.PI / 2; t.position.y = y; head.add(t);
    }
    const core = new T3.Mesh(new T3.SphereGeometry(11, 18, 14), dark); core.scale.set(1, 0.95, 1); core.position.y = 5; head.add(core);
    const curl = new T3.Mesh(new T3.ConeGeometry(4.4, 11, 12), light); curl.position.set(-1.5, 21.5, 0); curl.rotation.z = 0.55; head.add(curl);
    const white = std(0xffffff, { roughness: 0.25 }), black = std(0x0b0b0b, { roughness: 0.2 });
    for (const s of [-1, 1]) {
      const eye = new T3.Mesh(new T3.SphereGeometry(3.7, 14, 12), white); eye.position.set(14.4, 5.4, 4.8 * s); head.add(eye);
      const pupil = new T3.Mesh(new T3.SphereGeometry(1.9, 10, 8), black); pupil.position.set(17.6, 5.4, 4.4 * s); head.add(pupil);
      const brow = new T3.Mesh(new T3.BoxGeometry(1.4, 1.3, 5.2), black); brow.position.set(16.4, 10, 4.6 * s); brow.rotation.x = -s * 0.42; head.add(brow);
    }
    const grin = new T3.Mesh(new T3.TorusGeometry(4.8, 0.95, 6, 16, Math.PI), std(0xfef3c7, { roughness: 0.4 }));
    grin.position.set(17.4, -0.6, 0); grin.rotation.set(0, Math.PI / 2, Math.PI); head.add(grin);
    m.flies = new T3.Group(); m.flies.position.y = 6; head.add(m.flies);
    const wing = flat(0xe2e8f0, 0.6);
    for (const [a, r, y] of [[0, 25, 10], [2.4, 21, 20]]) {
      const fly = new T3.Group(); fly.position.set(Math.cos(a) * r, y, Math.sin(a) * r); m.flies.add(fly);
      fly.add(new T3.Mesh(new T3.SphereGeometry(1.5, 8, 6), black));
      for (const s of [-1, 1]) { const w = new T3.Mesh(new T3.PlaneGeometry(2.6, 1.4), wing); w.position.set(0, 1, s * 1.4); w.rotation.x = Math.PI / 2; fly.add(w); }
    }
  }

  // Headgear for the rivals added on 2026-12-16, so each one reads apart at a glance. The head faces +X.
  function buildHat(head, look) {
    const add = (geo, mat, x, y, z) => { const o = new T3.Mesh(geo, mat); o.position.set(x, y, z); head.add(o); return o; };
    if (look.hat === 'hardhat') {                 // Brick: a yellow builder's hard hat with a brim and a ridge
      const mat = std(0xfacc15, { roughness: 0.32 });
      add(new T3.SphereGeometry(12.2, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat, -0.4, 3.4, 0);
      add(new T3.CylinderGeometry(14.6, 14.6, 1.3, 26), mat, 1.6, 3.6, 0);
      add(new T3.TorusGeometry(12.3, 1.3, 6, 18, Math.PI), mat, -0.4, 3.4, 0);
    } else if (look.hat === 'headband') {         // Zip: a white sweatband with two tails flying out the back
      const mat = std(0xffffff, { roughness: 0.7 });
      const band = add(new T3.TorusGeometry(10.9, 1.5, 8, 26), mat, 0, 4.2, 0); band.rotation.x = Math.PI / 2; band.rotation.y = 0.12;   // a little higher at the front, above the eyes
      for (const z of [-1.8, 1.8]) { const t = add(new T3.BoxGeometry(9, 2.4, 0.7), mat, -14.5, 4.6 - Math.abs(z), z * 1.4); t.rotation.set(0, z * 0.25, z > 0 ? 0.25 : 0.05); }
      const bolt = add(new T3.BoxGeometry(0.8, 4.2, 1.6), std(0xfacc15, { roughness: 0.4, emissive: new T3.Color(0xfacc15), emissiveIntensity: 0.4 }), 12.5, 5.6, 0); bolt.rotation.x = 0.5;
    } else if (look.hat === 'crest') {            // Polly: a parrot's crest, three feathers leaning back and fanned out
      const geo = new T3.ConeGeometry(2.4, 14, 8);
      for (const [col, z, rx] of [[0xef4444, -2.6, -0.5], [0xfacc15, 0, 0], [0x3b82f6, 2.6, 0.5]]) {
        add(geo, std(col, { roughness: 0.5 }), -3.5, 18.5, z).rotation.set(rx, 0, 0.55);
      }
    } else if (look.hat === 'goggles') {          // Boom: brass bomber goggles pushed up on the forehead
      const strap = add(new T3.TorusGeometry(11, 1.1, 6, 24), std(0x292524, { roughness: 0.8 }), 0, 6.6, 0); strap.rotation.x = Math.PI / 2;
      const brass = metal(0xb45309, 0.35), lens = std(0xfbbf24, { roughness: 0.1, metalness: 0.2, emissive: new T3.Color(0xf59e0b), emissiveIntensity: 0.35 });
      for (const z of [-4, 4]) {
        const rim = add(new T3.CylinderGeometry(3, 3, 2.6, 14), brass, 9.6, 7, z); rim.rotation.z = -(Math.PI / 2 - 0.35);   // axis: forward and a bit up
        const l = add(new T3.CircleGeometry(2.3, 14), lens, 11, 7.5, z); l.rotation.set(-0.35, Math.PI / 2, 0, 'YXZ');
      }
    } else if (look.hat === 'mask') {             // Shade: a ninja mask over the nose and mouth, and a purple headband
      const cloth = std(0x18181b, { roughness: 0.9 });
      cloth.side = T3.DoubleSide;
      add(new T3.CylinderGeometry(10.9, 9.6, 6.4, 22, 1, true, Math.PI * 0.08, Math.PI * 0.84), cloth, 0, -5.2, 0);   // over the mouth and chin
      const purple = std(0x7c3aed, { roughness: 0.6, emissive: new T3.Color(0x7c3aed), emissiveIntensity: 0.25 });
      const band = add(new T3.TorusGeometry(10.9, 1.4, 8, 26), purple, 0, 5.6, 0); band.rotation.x = Math.PI / 2;
      for (const z of [-1, 1]) { const t = add(new T3.BoxGeometry(10, 1.8, 0.6), purple, -15, 3.6 + z, z * 2.2); t.rotation.set(0, z * 0.3, 0.3); }
    } else if (look.hat === 'medic') {            // Mint: a white medic cap with a green cross
      add(new T3.SphereGeometry(11.7, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0xf8fafc, { roughness: 0.55 }), -0.4, 3.2, 0);
      add(new T3.CylinderGeometry(12, 12, 2.4, 24), std(0x0f766e, { roughness: 0.6 }), -0.4, 3.4, 0);
      const green = std(0x10b981, { roughness: 0.4, emissive: new T3.Color(0x10b981), emissiveIntensity: 0.3 });
      for (const [h, w] of [[5, 1.6], [1.6, 5]]) { const b = add(new T3.BoxGeometry(0.8, h, w), green, 9.8, 9.6, 0); b.rotation.z = 0.56; }
    }
  }

  function buildModel(look, weaponId) {
    const m = { look, weaponId, walk: 0, t: 0 };
    const g = m.g = new T3.Group(), inner = m.inner = new T3.Group();
    g.add(inner);
    m.baseEmissive = new T3.Color(look.glow || 0x000000); m.baseIntensity = look.glow ? 0.3 : 0;
    const skinHex = look.skin != null ? look.skin : SKIN_TONES[Math.abs(new T3.Color(look.body).getHex()) % SKIN_TONES.length];
    m.bodyMat = std(look.body, { roughness: 0.82, emissive: m.baseEmissive.clone(), emissiveIntensity: m.baseIntensity });
    m.skinMat = std(skinHex, { roughness: 0.55 });
    const pants = std(look.pants != null ? look.pants : darker(look.rim, 0.55).getHex() || 0x1f2937, { roughness: 0.88 });
    const shoe = std(0x1c1f26, { roughness: 0.45 }), sole = std(0xf1f5f9, { roughness: 0.6 });
    const hairMat = std(look.hair != null ? look.hair : darker(look.rim, 0.6).getHex(), { roughness: 0.9 });
    const accent = std(look.accent, { roughness: 0.6 });

    // torso: hips, chest, belt, collar, a stripe across the chest
    const torso = m.torso = new T3.Group(); torso.position.y = 50; inner.add(torso);
    const pelvis = new T3.Mesh(new T3.SphereGeometry(12, 16, 12), pants); pelvis.scale.set(0.72, 0.62, 1.05); torso.add(pelvis);
    const chest = capsule(11.5, 14, m.bodyMat); chest.position.y = 19; chest.scale.set(0.78, 1, 1.18); torso.add(chest);
    const belt = new T3.Mesh(new T3.CylinderGeometry(9.4, 9.4, 3, 20), std(0x111827, { roughness: 0.5 })); belt.position.y = 5; belt.scale.set(0.95, 1, 1.32); torso.add(belt);
    const buckle = new T3.Mesh(new T3.BoxGeometry(1.5, 3, 4), metal(0xd4d4d8, 0.25)); buckle.position.set(9.2, 5, 0); torso.add(buckle);
    const stripe = new T3.Mesh(new T3.BoxGeometry(1, 3, 24), accent); stripe.position.set(9.3, 22, 0); torso.add(stripe);
    const collar = new T3.Mesh(new T3.TorusGeometry(5.8, 1.6, 8, 18), m.bodyMat); collar.rotation.x = Math.PI / 2; collar.position.y = 33; torso.add(collar);
    // (Poo Poo Head's skin colour is his white gloves, so his neck is part of his shirt instead)
    const neck = new T3.Mesh(new T3.CylinderGeometry(3.9, 4.3, 9, 14), look.poo ? m.bodyMat : m.skinMat); neck.position.y = 38; torso.add(neck);
    m.wings = new T3.Group(); torso.add(m.wings);

    // head: face toward +X
    const head = m.head = new T3.Group(); head.position.y = 96; inner.add(head);
    if (look.poo) buildPooHead(m, head);
    else {
    const skull = new T3.Mesh(new T3.SphereGeometry(10.5, 24, 18), m.skinMat); skull.scale.set(1, 1.1, 0.94); head.add(skull);
    const hair = new T3.Mesh(new T3.SphereGeometry(11.1, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat); hair.rotation.z = 0.42; hair.position.set(-0.8, 1.2, 0); hair.scale.set(1, 1.08, 0.97); head.add(hair);
    for (const s of [-1, 1]) {
      const ear = new T3.Mesh(new T3.SphereGeometry(2.4, 10, 8), m.skinMat); ear.scale.set(0.6, 1, 0.5); ear.position.set(0, 0, 10 * s); head.add(ear);
      const white = new T3.Mesh(new T3.SphereGeometry(1.9, 12, 10), std(0xf8fafc, { roughness: 0.3 })); white.position.set(8.9, 1.6, 3.7 * s); head.add(white);
      const iris = new T3.Mesh(new T3.SphereGeometry(1.05, 10, 8), std(0x1e293b, { roughness: 0.2 })); iris.position.set(10.5, 1.6, 3.7 * s); head.add(iris);
      const brow = new T3.Mesh(new T3.BoxGeometry(1, 0.9, 3.8), hairMat); brow.position.set(9.6, 4.4, 3.7 * s); brow.rotation.x = s * 0.12; head.add(brow);
    }
    const nose = new T3.Mesh(new T3.ConeGeometry(1.5, 4, 8), m.skinMat); nose.rotation.z = -Math.PI / 2; nose.position.set(11.2, -0.8, 0); head.add(nose);
    const mouth = new T3.Mesh(new T3.BoxGeometry(0.8, 0.9, 4.2), std(0x7f1d1d, { roughness: 0.6 })); mouth.position.set(9.9, -4.6, 0); head.add(mouth);
    }
    if (look.hat) buildHat(head, look);
    if (look.shades) {                            // the Dude's sunglasses
      const lens = std(0x020617, { metalness: 0.9, roughness: 0.08 });
      for (const s of [-1, 1]) { const l = new T3.Mesh(new T3.BoxGeometry(1.2, 3.8, 4.6), lens); l.position.set(10.4, 1.8, 3.9 * s); head.add(l); }
      const bridge = new T3.Mesh(new T3.BoxGeometry(1, 0.8, 2.4), lens); bridge.position.set(10.7, 2.4, 0); head.add(bridge);
      for (const s of [-1, 1]) { const arm = new T3.Mesh(new T3.BoxGeometry(9, 0.7, 0.7), lens); arm.position.set(5.5, 2.2, 6.4 * s); head.add(arm); }
    }

    // legs: hip joint → thigh, knee → shin, shoe
    m.legs = [1, -1].map(s => {
      const hip = new T3.Group(); hip.position.set(0, 47, 7 * s); inner.add(hip);
      const thigh = capsule(5.6, 13, pants); thigh.position.y = -10; hip.add(thigh);
      const knee = new T3.Group(); knee.position.y = -21; hip.add(knee);
      const shin = capsule(4.7, 12, pants); shin.position.y = -9; knee.add(shin);
      const foot = new T3.Group(); foot.position.y = -20; knee.add(foot);
      const sh = new T3.Mesh(new T3.BoxGeometry(14, 5.5, 8), shoe); sh.position.set(3, -1.6, 0); foot.add(sh);
      const so = new T3.Mesh(new T3.BoxGeometry(14.4, 1.6, 8.4), sole); so.position.set(3, -4.6, 0); foot.add(so);
      return { hip, knee };
    });

    // arms: sleeve + forearm + hand, solved toward the weapon grips each frame
    m.arms = [1, -1].map(s => {
      const upper = capsule(4.3, 12, m.bodyMat), fore = capsule(3.7, 11, m.skinMat), hand = new T3.Mesh(new T3.SphereGeometry(4.4, 12, 10), m.skinMat);
      hand.scale.set(1.15, 0.9, 0.9);
      inner.add(upper, fore, hand);
      return { s, upper, fore, hand, S: new T3.Vector3(2, 81, 14.5 * s), E: new T3.Vector3(), H: new T3.Vector3(), T: new T3.Vector3(),
        pole: new T3.Vector3(-0.35, -1, 0.75 * s) };
    });

    m.weaponBase = new T3.Vector3(19, 62, 0);
    setModelWeapon(m, weaponId);
    const shadow = m.shadow = new T3.Mesh(new T3.CircleGeometry(26, 24), flat(0x000000, 0.35)); shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.6; g.add(shadow);
    shadow.visible = !HQ;                       // real shadows replace the blob on high graphics
    m.shield = new T3.Mesh(new T3.SphereGeometry(42, 24, 16), new T3.MeshPhysicalMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.14, roughness: 0.05, metalness: 0.1, depthWrite: false }));
    m.shield.scale.y = 1.35; m.shield.position.y = 54; g.add(m.shield);
    m.ultRing = new T3.Mesh(new T3.RingGeometry(C.ULT_R - 4, C.ULT_R, 64), flat(0xfde047, 0.7)); m.ultRing.rotation.x = -Math.PI / 2; m.ultRing.position.y = 2; g.add(m.ultRing);
    m.ultDisc = new T3.Mesh(new T3.CircleGeometry(1, 48), flat(0xfde047, 0.15)); m.ultDisc.rotation.x = -Math.PI / 2; m.ultDisc.position.y = 1.5; g.add(m.ultDisc);
    m.totem = buildTotem(); m.totem.scale.setScalar(0.42); m.totem.position.set(0, 122, 0); inner.add(m.totem);
    // glider wings on the back (Sky Smash)
    const wingMat = new T3.MeshStandardMaterial({ color: 0xc4b5fd, emissive: new T3.Color(0x7c3aed), emissiveIntensity: 0.35, transparent: true, opacity: 0.85, side: T3.DoubleSide, roughness: 0.4 });
    for (const s of [-1, 1]) {
      const wing = new T3.Mesh(new T3.BoxGeometry(30, 1.6, 66), wingMat);
      wing.position.set(-12, 24, s * 42); wing.rotation.x = s * 0.25; m.wings.add(wing);
    }
    m.wings.visible = false;
    shadowy(inner, true, false);
    inner.traverse(o => {                       // eyes, ears, buttons: too small to show in a shadow, skip them
      if (!o.isMesh) return;
      o.geometry.computeBoundingSphere();
      if (o.geometry.boundingSphere.radius * Math.max(o.scale.x, o.scale.y, o.scale.z) < 4.5) o.castShadow = false;
    });
    scene.add(g);
    return m;
  }

  function setModelWeapon(m, weaponId) {
    if (m.weapon) { m.inner.remove(m.weapon); dispose(m.weapon); }
    if (m.sector) { m.inner.remove(m.sector); dispose(m.sector); m.sector = null; }
    m.weaponId = weaponId;
    m.weapon = shadowy(buildWeapon(weaponId), true, false); m.inner.add(m.weapon);
    const w = C.WEAPONS[weaponId];
    if (w && w.kind === 'melee') {        // the reach of a swing, shown on the floor while the rival swings
      m.sector = new T3.Mesh(new T3.CircleGeometry(w.range + 10, 24, -w.arc / 2, w.arc), flat(new T3.Color(w.color).getHex(), 0.2));
      m.sector.rotation.x = -Math.PI / 2; m.sector.position.y = 2; m.inner.add(m.sector);
    }
  }

  function dispose(obj) {
    obj.traverse(o => {
      if (o.geometry && !(o.geometry.userData && o.geometry.userData.shared)) o.geometry.dispose();
      // a mesh can have one material or a list of them (the dice have six faces); shared ones are kept
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const m of mats) if (!(m.userData && m.userData.shared)) m.dispose();
    });
  }

  function syncModel(slot, look, weaponId) {
    let m = models[slot];
    if (m && m.look !== look) { scene.remove(m.g); dispose(m.g); m = null; }
    if (!m) m = models[slot] = buildModel(look, weaponId);
    else if (m.weaponId !== weaponId) setModelWeapon(m, weaponId);
    return m;
  }

  const gripV = new T3.Vector3();
  const REST_TILT = { staff: 0.75, sword: 0.85, blades: 0.3, hammer: 1.0, mace: 1.0, spear: 0.12 };   // radians, tip up
  function poseModel(m, f, clock) {
    const z = f.z || 0, dtm = Math.max(0, Math.min(0.1, clock - (m.t || clock)));
    m.t = clock;
    m.g.position.set(f.x, z, f.y);
    m.inner.rotation.y = -f.face;
    const airborne = !!f.glide || Math.abs(f.vz || 0) > 1;
    const moving = f.moving && !airborne;
    m.walk += dtm * (moving ? (f.sprint ? 13 : 9) : 0);
    const s = Math.sin(m.walk), bob = moving ? Math.abs(Math.cos(m.walk)) * 1.6 : Math.sin(clock * 2.2) * 0.35;
    // legs: walk cycle, tuck in the air, trail behind while gliding
    let hR = 0, hL = 0, kR = -0.06, kL = -0.06;
    if (f.glide) { hR = hL = -0.35; kR = kL = -0.25; }
    else if (airborne) { hR = 0.75; hL = 0.35; kR = -1.25; kL = -0.95; }
    else if (moving) { hR = s * 0.62; hL = -s * 0.62; kR = -Math.max(0.06, -Math.sin(m.walk - 0.7)) * 1.15; kL = -Math.max(0.06, Math.sin(m.walk - 0.7)) * 1.15; }
    m.legs[0].hip.rotation.z = hR; m.legs[1].hip.rotation.z = hL;
    m.legs[0].knee.rotation.z = kR; m.legs[1].knee.rotation.z = kL;
    for (const l of m.legs) l.hip.position.y = 47 + bob;
    m.torso.position.y = 50 + bob; m.head.position.y = 96 + bob;
    const prog = f.swing > 0 ? 1 - f.swing / f.swingMax : -1;
    m.torso.rotation.y = f.weapon && f.weapon.kind === 'melee' && prog >= 0 ? (0.35 - 0.7 * prog) : 0;   // twist into a swing
    m.head.rotation.y = m.torso.rotation.y * 0.4;
    m.inner.rotation.z = f.glide ? -0.55 : 0;      // lean forward while gliding
    // the weapon moves; hands follow its grips. Melee weapons rest angled up and dip into the swing.
    animWeapon(m.weapon, f, tmp.copy(m.weaponBase).setY(m.weaponBase.y + bob));
    const wid = f.weapon ? f.weapon.id : 'staff', tilt = REST_TILT[wid] || 0;
    if (tilt && !(prog >= 0 && (wid === 'hammer' || wid === 'mace'))) m.weapon.rotation.z += prog >= 0 ? tilt * (1 - Math.sin(prog * Math.PI) * 0.8) : tilt;
    m.weapon.updateMatrix();
    const gp = grips(f.weapon ? f.weapon.id : 'staff', f.draw);
    for (const a of m.arms) {
      const gr = a.s > 0 ? gp[0] : gp[1];
      gripV.set(gr[0], gr[1], gr[2]).applyMatrix4(m.weapon.matrix);
      a.T.copy(gripV);
      a.S.y = 81 + bob;
      solveArm(a.S, a.T, 16, 15, a.pole, a.E, a.H);
      segment(a.upper, a.S, a.E); segment(a.fore, a.E, a.H);
      a.hand.position.copy(a.H);
    }
    // the shadow blob and the finisher ring stay on the floor when jumping
    m.shadow.position.y = 0.6 - z; m.shadow.scale.setScalar(1 - Math.min(0.5, z / 200));
    m.ultRing.position.y = 2 - z; m.ultDisc.position.y = 1.5 - z;
    m.g.visible = !(f.safe > 0 && Math.floor(clock * 14) % 2 === 0);
    if (f.ninjaDash && f.dashT > 0) m.g.visible = false;   // Shade vanishes during her attack dash (a puff of smoke shows where)
    const hitFlash = f.flash > 0;
    for (const mat of m.flashMats || (m.flashMats = [m.bodyMat, m.skinMat, ...(m.extraFlash || [])])) {
      if (hitFlash) { mat.emissive.setRGB(1, 0.85, 0.85); mat.emissiveIntensity = 0.8; }
      else if (mat === m.bodyMat) { mat.emissive.copy(m.baseEmissive); mat.emissiveIntensity = m.baseIntensity; }
      else { mat.emissive.setRGB(0, 0, 0); mat.emissiveIntensity = 0; }
    }
    m.shield.visible = f.shield > 0;
    const charging = f.ultT > 0;
    m.ultRing.visible = m.ultDisc.visible = charging;
    if (charging) { const k = 1 - f.ultT / C.ULT_WIND; m.ultDisc.scale.setScalar(Math.max(1, C.ULT_R * k)); }
    if (m.sector) { m.sector.visible = f.side === 'r' && f.swing > 0; m.sector.material.opacity = 0.25 * Math.max(0, f.swing / f.swingMax); }
    m.totem.visible = !!f.totem;
    m.wings.visible = !!f.glide;
    if (m.flies) { m.flies.rotation.y = clock * 3.2; m.flies.position.y = 6 + Math.sin(clock * 7) * 1.5; }   // the flies buzz around his head
  }

  // ---------------------------------------------------------------- projectiles and effects
  const DIE_MATS = (() => {
    const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
      5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
    const mats = [];
    for (let n = 1; n <= 6; n++) {
      const cv = document.createElement('canvas'); cv.width = cv.height = 64;
      const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#9d174d';
      for (const [x, y] of P[n]) { c.beginPath(); c.arc(32 + x * 16, 32 + y * 16, 6, 0, Math.PI * 2); c.fill(); }
      const mt = new T3.MeshStandardMaterial({ map: srgb(new T3.CanvasTexture(cv)), roughness: 0.35 }); mt.userData.shared = true; mats.push(mt);
    }
    return mats;
  })();

  let POO = null;
  function pooParts() {
    if (POO) return POO;
    const mat = std(0x7c3f12, { roughness: 0.5, emissive: new T3.Color(0x2a1203), emissiveIntensity: 0.6 }), top = std(0xa16207, { roughness: 0.45 });
    const ball = new T3.SphereGeometry(7, 12, 9), tip = new T3.ConeGeometry(4.2, 8, 10);
    for (const o of [mat, top, ball, tip]) o.userData.shared = true;
    return (POO = { mat, top, ball, tip });
  }

  function makeProjMesh(p) {
    const g = new T3.Group();
    if (p.kind === 'die') g.add(new T3.Mesh(new T3.BoxGeometry(14, 14, 14), DIE_MATS));
    else if (p.kind === 'ball') {
      g.add(new T3.Mesh(new T3.SphereGeometry(14, 18, 14), flat(0xf97316)));
      g.add(new T3.Mesh(new T3.SphereGeometry(18, 18, 14), flat(0xfde047, 0.3)));
    } else if (p.kind === 'bolt') { const b = new T3.Mesh(new T3.SphereGeometry(4, 10, 8), flat(0x67e8f9)); b.scale.set(3.5, 1, 1); g.add(b); }
    else if (p.kind === 'pellet') g.add(new T3.Mesh(new T3.SphereGeometry(3.2, 8, 6), flat(0xfde047)));
    else if (p.kind === 'rail') { const r = new T3.Mesh(new T3.CylinderGeometry(2, 2, 90, 8), flat(0x93c5fd)); r.rotation.z = -Math.PI / 2; g.add(r); }
    else if (p.kind === 'arrow') {
      const s = new T3.Mesh(new T3.CylinderGeometry(1.2, 1.2, 40, 6), std(0xfef3c7)); s.rotation.z = -Math.PI / 2; g.add(s);
      const t = new T3.Mesh(new T3.ConeGeometry(3, 8, 8), p.crit ? flat(0xfde047) : metal(0x94a3b8)); t.rotation.z = -Math.PI / 2; t.position.x = 22; g.add(t);
    } else if (p.kind === 'rocket') {
      const b = new T3.Mesh(new T3.CylinderGeometry(5, 5, 30, 10), metal(0xe5e7eb, 0.3)); b.rotation.z = -Math.PI / 2; g.add(b);
      const t = new T3.Mesh(new T3.ConeGeometry(5, 12, 10), std(0xef4444)); t.rotation.z = -Math.PI / 2; t.position.x = 21; g.add(t);
      const fire = new T3.Mesh(new T3.SphereGeometry(7, 10, 8), flat(0xfb923c, 0.85)); fire.position.x = -18; g.add(fire);
    } else if (p.kind === 'laser') {
      const b = new T3.Mesh(new T3.CylinderGeometry(1.8, 1.8, 120, 6), flat(0xff4fd8)); b.rotation.z = -Math.PI / 2; g.add(b);
    } else if (p.kind === 'ice') {              // an ice shard in a cold haze
      const s = new T3.Mesh(new T3.OctahedronGeometry(6), flat(0xe0f7ff)); s.scale.x = 2.2; g.add(s);
      g.add(new T3.Mesh(new T3.SphereGeometry(10, 12, 8), flat(0x67e8f9, 0.35)));
    } else if (p.kind === 'firework') {
      const b = new T3.Mesh(new T3.CylinderGeometry(4, 4, 24, 10), flat([0xf87171, 0xfde047, 0x60a5fa][Math.floor(p.spin / 2) % 3])); b.rotation.z = -Math.PI / 2; g.add(b);
      const fire = new T3.Mesh(new T3.SphereGeometry(6, 10, 8), flat(0xfff7ed, 0.85)); fire.position.x = -15; g.add(fire);
    } else if (p.kind === 'hole') {             // a black ball with spinning purple rings
      g.add(new T3.Mesh(new T3.SphereGeometry(16, 20, 14), flat(0x05010d)));
      for (const [r, col] of [[24, 0xa855f7], [31, 0xe879f9]]) { const m = new T3.Mesh(new T3.TorusGeometry(r, 1.8, 8, 36), flat(col, 0.85)); m.rotation.x = Math.PI / 2 - 0.35; g.add(m); }
    } else if (p.kind === 'poo') {              // a little poo swirl
      const P = pooParts();
      const b = new T3.Mesh(P.ball, P.mat); b.scale.set(1.15, 0.8, 1.15); g.add(b);
      const t = new T3.Mesh(P.tip, P.top); t.position.y = 6.5; g.add(t);
    } else if (p.kind === 'bomb') {             // Boom's bomb: a black ball with a fuse and a blinking spark
      g.add(new T3.Mesh(new T3.SphereGeometry(10, 16, 12), std(0x1c1917, { roughness: 0.35, metalness: 0.4 })));
      const cap = new T3.Mesh(new T3.CylinderGeometry(3, 3, 3, 10), metal(0x78716c, 0.4)); cap.position.y = 10; g.add(cap);
      const fuse = new T3.Mesh(new T3.CylinderGeometry(0.7, 0.7, 6, 6), std(0xd6d3d1)); fuse.position.set(1.5, 14, 0); fuse.rotation.z = -0.4; g.add(fuse);
      const spark = new T3.Mesh(new T3.SphereGeometry(2.6, 8, 6), flat(0xfde047)); spark.position.set(3, 17.5, 0); g.add(spark);
      const ring = new T3.Mesh(new T3.RingGeometry(0.85, 1, 48), flat(0xfdba74, 0.9)); ring.rotation.x = -Math.PI / 2; ring.position.y = -8; ring.scale.setScalar(p.reach || p.splash || 100); g.add(ring);
      g.userData.blink = [spark, ring];
    } else if (p.kind === 'gust') {             // a swirling ball of wind
      g.add(new T3.Mesh(new T3.SphereGeometry(10, 14, 10), flat(0xe0f2fe, 0.75)));
      for (const r of [0, 1]) { const ring = new T3.Mesh(new T3.TorusGeometry(14, 1.6, 6, 24), flat(0xbae6fd, 0.9)); ring.rotation.x = r ? Math.PI / 2 : 0; g.add(ring); }
    }
    return g;
  }

  function syncProjectiles(F) {
    const live = new Set(F.proj);
    for (const [p, m] of projMeshes) if (!live.has(p)) { scene.remove(m); dispose(m); projMeshes.delete(p); }
    for (const p of F.proj) {
      let m = projMeshes.get(p);
      if (!m) { m = makeProjMesh(p); scene.add(m); projMeshes.set(p, m); }
      m.position.set(p.x, p.h != null ? p.h : CHEST, p.y);
      if (p.kind === 'gust') m.rotation.set(p.spin, p.spin * 1.3, 0);
      else if (p.kind === 'die') m.rotation.set(p.spin, p.spin * 0.7, 0);
      else if (p.kind === 'hole') m.rotation.set(Math.sin(p.spin * 0.2) * 0.5, p.spin * 0.3, Math.cos(p.spin * 0.2) * 0.4);
      else if (p.kind === 'poo') m.rotation.set(Math.sin(p.spin) * 0.35, p.spin, 0);
      else if (p.kind === 'bomb') {               // blinks faster as the fuse burns down; the ring shows the blast
        const left = Math.max(0, p.life / (p.fuse || 1)), on = Math.sin((1 - left) * (10 + 40 * (1 - left))) > 0;
        const [spark, ring] = m.userData.blink;
        spark.visible = on; ring.material.opacity = on ? 0.9 : 0.45;
        m.scale.setScalar(1 + (on ? 0.08 : 0) * (1 - left));
      }
      else m.rotation.y = -Math.atan2(p.vy, p.vx);
    }
  }

  function makeFxMesh(e) {
    if (e.type === 'ring') {
      const m = new T3.Mesh(new T3.RingGeometry(0.88, 1, 56), flat(new T3.Color(e.color).getHex(), 0.8));
      m.rotation.x = -Math.PI / 2; m.position.set(e.x, 3, e.y); return m;
    }
    if (e.type === 'burst') {         // gust charge burst: a puff of wind in the air
      const m = new T3.Mesh(new T3.SphereGeometry(1, 18, 12), new T3.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.5, depthWrite: false, wireframe: true }));
      m.position.set(e.x, e.h, e.y); return m;
    }
    if (e.type === 'rainbow') {       // a real rainbow arching over whoever got knocked out
      const g = new T3.Group();
      C.RAINBOW.forEach((col, i) => {
        const t = new T3.Mesh(new T3.TorusGeometry(120 - i * 9, 4.2, 8, 48, Math.PI), flat(new T3.Color(col).getHex(), 1));
        g.add(t);
      });
      g.position.set(e.x, 0, e.y); return g;
    }
    return null;
  }

  function syncFx(F) {
    const live = new Set(F.fx);
    // some effects (the totem rising) are drawn flat by the HUD and have no 3D mesh (stored as null)
    for (const [e, m] of fxMeshes) if (!live.has(e)) { if (m) { scene.remove(m); dispose(m); } fxMeshes.delete(e); }
    for (const e of F.fx) {
      let m = fxMeshes.get(e);
      if (m === undefined) { m = makeFxMesh(e); if (m) scene.add(m); fxMeshes.set(e, m); }
      if (!m) continue;
      const k = e.t / e.life;
      if (e.type === 'ring') { m.scale.setScalar(Math.max(1, e.r)); m.material.opacity = 0.8 * k; }
      else if (e.type === 'burst') { m.scale.setScalar(Math.max(1, e.r)); m.material.opacity = 0.55 * k; m.rotation.y += 0.2; }
      else if (e.type === 'rainbow') {
        m.scale.setScalar(Math.min(1, (1 - k) * 3) + 0.001);
        m.lookAt(camera.position.x, 0, camera.position.z);
        m.children.forEach(t => { t.material.opacity = Math.min(1, k * 2); });
      }
    }
  }

  function clearDynamic() {
    for (const [, m] of projMeshes) { scene.remove(m); dispose(m); }
    for (const [, m] of fxMeshes) if (m) { scene.remove(m); dispose(m); }
    projMeshes.clear(); fxMeshes.clear();
  }

  function updateBeams(r) {
    const w = r.weapon, firing = r.burstN > 0, on = (r.aimT > 0 || firing) && w.oneShot, twin = !w.burst;
    beams.forEach((b, i) => {
      b.visible = on && (twin || i === 0);
      if (!b.visible) return;
      const cx = Math.cos(r.face), cy = Math.sin(r.face);
      if (firing) {                                // during a burst: a thin line showing where the stream goes
        b.position.set(r.x + cx * 650, CHEST, r.y + cy * 650); b.scale.set(1200, 0.6, 0.6); b.rotation.set(0, -r.face, 0);
        b.material.opacity = 0.45; b.material.color.setHex(0xa3e635);
        return;
      }
      const k = 1 - r.aimT / w.charge, s = twin ? (i ? 1 : -1) : 0;
      const ox = -cy * 15 * s, oy = cx * 15 * s, L = 1200;
      b.position.set(r.x + cx * (50 + L / 2) + ox, CHEST, r.y + cy * (50 + L / 2) + oy);
      b.scale.set(L, 1 + k * 1.5, 1 + k * 1.5);
      b.rotation.set(0, -r.face, 0);
      const locked = r.aimT < (w.lock || 0);
      b.material.opacity = locked ? 0.95 : 0.25 + 0.5 * k;
      b.material.color.setHex(locked ? 0xffffff : 0xff4d4d);
    });
  }

  // ---------------------------------------------------------------- first-person weapon and arms
  function viewArm(group, look, grip, side) {
    const skin = std(look.skin != null ? look.skin : SKIN_TONES[Math.abs(new T3.Color(look.body).getHex()) % SKIN_TONES.length], { roughness: 0.55 });
    const sleeveMat = std(look.body, { roughness: 0.82 });
    const H = new T3.Vector3(grip[0], grip[1] - 1, grip[2]);
    const elbow = new T3.Vector3(grip[0] - 30, grip[1] - 10, grip[2] + side * 9);
    const shoulderDir = new T3.Vector3(grip[0] - 56, grip[1] - 18, grip[2] + side * 16);
    const fist = new T3.Mesh(new T3.SphereGeometry(5.4, 14, 12), skin); fist.scale.set(1.25, 1, 1); fist.position.copy(H); group.add(fist);
    const fore = capsule(4.3, 24, skin); segment(fore, H, elbow); group.add(fore);
    const sleeve = capsule(6, 22, sleeveMat); segment(sleeve, elbow.clone().lerp(H, 0.15), shoulderDir); group.add(sleeve);
    const cuff = new T3.Mesh(new T3.TorusGeometry(5.6, 1.2, 8, 16), std(look.accent, { roughness: 0.6 }));
    cuff.position.copy(elbow.clone().lerp(H, 0.15)); cuff.quaternion.copy(sleeve.quaternion); cuff.rotateX(Math.PI / 2); group.add(cuff);
  }

  function syncView(p, look, clock, moving) {
    if (viewWeaponId !== p.weapon.id || viewLook !== look) {
      if (viewWeapon) { viewHolder.remove(viewWeapon); dispose(viewWeapon); }
      viewWeapon = new T3.Group();
      viewWeapon.add(buildWeapon(p.weapon.id));
      const gp = grips(p.weapon.id, 0);
      viewArm(viewWeapon, look, gp[0], 1);                 // your right arm
      if (['blades', 'yara'].includes(p.weapon.id)) viewArm(viewWeapon, look, gp[1], -1);
      viewWeapon.userData.glows = viewWeapon.children[0].userData.glows;
      viewWeapon.scale.setScalar(0.3);
      viewHolder.add(viewWeapon);
      viewWeaponId = p.weapon.id; viewLook = look;
    }
    const bob = moving ? Math.sin(clock * 10) : Math.sin(clock * 2) * 0.25;
    viewHolder.position.set(11 + bob * 0.5, -10 - Math.abs(bob) * 0.6, -18 + (p.dashT > 0 ? 4 : 0));
    animWeapon(viewWeapon, p, new T3.Vector3(0, 0, 0));
    viewWeapon.scale.setScalar(0.3);
  }

  // ---------------------------------------------------------------- render
  V.render = function (st) {
    if (!V.ok) return;
    watchSpeed();
    resize();
    const F = st.F, dt = Math.max(0, Math.min(0.1, st.clock - lastClock));
    lastClock = st.clock;
    let showView = false;
    if (F !== lastF) { clearDynamic(); lastF = F; overRef = null; }
    drawBoard(F ? st.board : null);
    animateWorld(st.clock, F ? F.shake : 0);
    if (F) {
      const p = F.p, r = F.r;
      const mp = syncModel('p', p.look, p.weapon.id), mr = syncModel('r', r.look, r.weapon.id);
      poseModel(mr, r, st.clock); poseModel(mp, p, st.clock);
      if (!F.over) {
        mp.g.visible = false;
        const sh = F.shake * 0.5, bob = p.moving && p.dashT <= 0 && !(p.z > 0) ? Math.sin(st.clock * (p.sprint ? 14 : 10)) * 1.4 : 0;
        const eye = EYE + (p.z || 0) + bob;
        camera.position.set(p.x + (Math.random() - 0.5) * sh, eye + (Math.random() - 0.5) * sh, p.y + (Math.random() - 0.5) * sh);
        camLook.set(p.x + Math.cos(st.yaw) * Math.cos(st.pitch) * 100, eye + Math.sin(st.pitch) * 100, p.y + Math.sin(st.yaw) * Math.cos(st.pitch) * 100);
        camera.lookAt(camLook);
        const fov = 72 + (p.dashT > 0 ? 9 : 0) + (p.sprint ? 6 : 0);   // sprinting widens the view a little
        if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
        syncView(p, p.look, st.clock, p.moving);
        showView = true;
      } else {
        // round over: the camera pulls back and circles whoever got knocked out
        if (overRef !== F.over) { overRef = F.over; orbitA = st.yaw + Math.PI * 0.8; }
        orbitA += dt * 0.35;
        const tgt = F.over.winner === 'p' ? r : F.over.winner === 'r' ? p : { x: (p.x + r.x) / 2, y: (p.y + r.y) / 2 };
        want.set(tgt.x + Math.cos(orbitA) * 300, 170, tgt.y + Math.sin(orbitA) * 300);
        camera.position.lerp(want, Math.min(1, dt * 3));
        camera.lookAt(tgt.x, 60, tgt.y);
        if (camera.fov !== 72) { camera.fov = 72; camera.updateProjectionMatrix(); }
      }
      syncProjectiles(F); syncFx(F); updateBeams(r);
    } else {
      // lobby / menus: the two fighters face off in the middle while the camera sways slowly
      const L = st.lobby, { AR } = C, cx = AR.x + AR.w / 2, cz = AR.y + AR.h / 2;
      const mp = syncModel('p', L.pLook, 'staff'), mr = syncModel('r', L.rLook, L.rWeapon);
      const idle = (x, face) => ({ x, y: cz, face, weapon: C.WEAPONS.staff, swing: 0, swingMax: 1, flash: 0, shield: 0, ultT: 0, side: '', totem: false, safe: 0 });
      const fp = idle(cx - 85, 0), fr = idle(cx + 85, Math.PI); fr.weapon = C.WEAPONS[L.rWeapon]; fr.totem = !!L.rTotem;
      poseModel(mp, fp, st.clock); poseModel(mr, fr, st.clock);
      mp.g.visible = mr.g.visible = true;
      const a = Math.PI / 2 + Math.sin(st.clock * 0.12) * 0.6;     // sways side to side in front of them, clear of the pillars
      camera.position.set(cx + Math.cos(a) * 280, 120, cz + Math.sin(a) * 235);
      camera.lookAt(cx, 70, cz);
      if (camera.fov !== 60) { camera.fov = 60; camera.updateProjectionMatrix(); }
      beams.forEach(b => { b.visible = false; });
    }
    renderer.autoClear = true;
    renderer.info.reset();
    renderer.render(scene, camera);
    if (showView) { renderer.autoClear = false; renderer.clearDepth(); renderer.render(viewScene, vcam); }
  };

  // for tests: how much the last frame drew
  V.stats = () => renderer ? { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, texs: renderer.info.memory.textures, pr: renderer.getPixelRatio(), prMax: perf.prMax, w: canvasEl.width, h: canvasEl.height, hq: HQ } : null;
  V.perf = perf;
  V.debug = () => ({ renderer, scene, world, T3 });

  // Screen position (in HUD units W × H) of an arena point at height h. on = in front of the camera.
  V.project = function (x, h, y) {
    tmp.set(x, h, y);
    const d = tmp.distanceTo(camera.position);
    tmp.project(camera);
    return { x: (tmp.x + 1) / 2 * C.W, y: (1 - tmp.y) / 2 * C.H, s: 420 / Math.max(d, 1), on: tmp.z < 1 && tmp.z > -1 };
  };
})();
