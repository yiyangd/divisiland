/* Divisland — first-person 3D view, drawn with three.js (vendor/three.min.js).
 *
 * The game itself still runs on the flat arena map in game.js. Arena point (x, y) is three.js (X = x, Z = y),
 * and heights use the same units (a fighter is about 100 tall). This file only draws; it never changes the game.
 * game.js calls ArenaView.render(state) every frame and ArenaView.project() to put HUD effects on screen.
 */
(() => {
  'use strict';
  const T3 = window.THREE;
  const V = window.ArenaView = { ok: false };
  if (!T3) return;

  const EYE = 66, CHEST = 54;
  let renderer, scene, camera, viewScene, vcam, C, canvasEl;
  const models = {};                         // 'p' | 'r' → fighter model
  const projMeshes = new Map(), fxMeshes = new Map();
  let beams = [], viewHolder = null, viewWeapon = null, viewWeaponId = null, viewLook = null;
  let lastF = null, overRef = null, orbitA = 0, lastClock = 0;
  const tmp = new T3.Vector3(), camLook = new T3.Vector3(), want = new T3.Vector3();

  const std = (color, extra) => new T3.MeshStandardMaterial(Object.assign({ color, roughness: 0.6, metalness: 0.05 }, extra || {}));
  const glow = (color, intensity = 1) => new T3.MeshStandardMaterial({ color, emissive: new T3.Color(color), emissiveIntensity: intensity, roughness: 0.4 });
  const flat = (color, opacity) => new T3.MeshBasicMaterial({ color, transparent: opacity != null, opacity: opacity == null ? 1 : opacity, depthWrite: opacity == null });
  const srgb = tex => { if ('colorSpace' in tex) tex.colorSpace = T3.SRGBColorSpace; return tex; };

  // ---------------------------------------------------------------- setup
  V.init = function (canvas, config) {
    C = config; canvasEl = canvas;
    try { renderer = new T3.WebGLRenderer({ canvas, antialias: true }); } catch (e) { return false; }
    scene = new T3.Scene();
    scene.background = new T3.Color(0x0a1024);
    scene.fog = new T3.Fog(0x0a1024, 1000, 2800);
    camera = new T3.PerspectiveCamera(72, 16 / 9, 1, 6000);
    scene.add(new T3.HemisphereLight(0xdbe6ff, 0x26345e, 1.6));
    const sun = new T3.DirectionalLight(0xffffff, 1.7); sun.position.set(400, 900, 300); scene.add(sun);
    buildWorld();
    beams = [0, 1].map(() => {
      const m = new T3.Mesh(new T3.BoxGeometry(1, 2.6, 2.6), new T3.MeshBasicMaterial({ color: 0xff4d4d, transparent: true, opacity: 0.5, depthWrite: false }));
      m.visible = false; scene.add(m); return m;
    });
    // the first-person weapon is drawn in its own scene on top, so it never sinks into walls
    viewScene = new T3.Scene();
    vcam = new T3.PerspectiveCamera(60, 16 / 9, 0.5, 400);
    viewScene.add(new T3.HemisphereLight(0xffffff, 0x334155, 1.8));
    const vl = new T3.DirectionalLight(0xffffff, 1.4); vl.position.set(1, 2, 1); viewScene.add(vl);
    viewHolder = new T3.Group(); viewHolder.rotation.y = Math.PI / 2; viewScene.add(viewHolder);
    V.ok = true;
    return true;
  };

  function resize() {
    const w = canvasEl.clientWidth, h = canvasEl.clientHeight;
    const pr = Math.min(2, window.devicePixelRatio || 1);
    if (w && h && (canvasEl.width !== Math.round(w * pr) || canvasEl.height !== Math.round(h * pr))) {
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
    }
  }

  function floorTexture() {
    const { AR } = C;
    const cv = document.createElement('canvas'); cv.width = AR.w; cv.height = AR.h;
    const c = cv.getContext('2d');
    const g = c.createLinearGradient(0, 0, 0, AR.h); g.addColorStop(0, '#24315a'); g.addColorStop(1, '#1a2448');
    c.fillStyle = g; c.fillRect(0, 0, AR.w, AR.h);
    c.fillStyle = 'rgba(59,130,246,.10)'; c.fillRect(0, 0, AR.w / 2, AR.h);
    c.fillStyle = 'rgba(244,63,94,.10)'; c.fillRect(AR.w / 2, 0, AR.w / 2, AR.h);
    c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 2;
    for (let x = 0; x <= AR.w; x += 50) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, AR.h); c.stroke(); }
    for (let y = 0; y <= AR.h; y += 50) { c.beginPath(); c.moveTo(0, y); c.lineTo(AR.w, y); c.stroke(); }
    c.strokeStyle = 'rgba(165,180,252,.55)'; c.lineWidth = 5;
    c.beginPath(); c.arc(AR.w / 2, AR.h / 2, 90, 0, Math.PI * 2); c.stroke();
    c.setLineDash([18, 14]); c.beginPath(); c.moveTo(AR.w / 2, 10); c.lineTo(AR.w / 2, AR.h - 10); c.stroke(); c.setLineDash([]);
    c.fillStyle = 'rgba(165,180,252,.45)'; c.font = '700 96px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('Σ', AR.w / 2, AR.h / 2 + 4);
    for (const [x, col] of [[170, 'rgba(96,165,250,.6)'], [AR.w - 170, 'rgba(251,113,133,.6)']]) {
      c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.arc(x, AR.h / 2, 34, 0, Math.PI * 2); c.stroke();
    }
    const tex = srgb(new T3.CanvasTexture(cv)); tex.anisotropy = 4;
    return tex;
  }

  function skyTexture() {
    const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256;
    const c = cv.getContext('2d'), g = c.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#03050f'); g.addColorStop(0.45, '#0d1636'); g.addColorStop(0.5, '#1f2c5c'); g.addColorStop(1, '#070b18');
    c.fillStyle = g; c.fillRect(0, 0, 4, 256);
    return srgb(new T3.CanvasTexture(cv));
  }

  function buildWorld() {
    const { AR, PILLARS } = C;
    const cx = AR.x + AR.w / 2, cz = AR.y + AR.h / 2;
    const sky = new T3.Mesh(new T3.SphereGeometry(4000, 32, 16), new T3.MeshBasicMaterial({ map: skyTexture(), side: T3.BackSide, fog: false, depthWrite: false }));
    sky.position.set(cx, 0, cz); scene.add(sky);
    const starGeo = new T3.BufferGeometry(), pts = [];
    for (let i = 0; i < 500; i++) {
      const a = Math.random() * Math.PI * 2, e = 0.15 + Math.random() * 1.3, r = 3500;
      pts.push(cx + Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, cz + Math.sin(a) * Math.cos(e) * r);
    }
    starGeo.setAttribute('position', new T3.Float32BufferAttribute(pts, 3));
    scene.add(new T3.Points(starGeo, new T3.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, fog: false })));

    const ground = new T3.Mesh(new T3.PlaneGeometry(8000, 8000), std(0x080c1c));
    ground.rotation.x = -Math.PI / 2; ground.position.set(cx, -1, cz); scene.add(ground);
    const floor = new T3.Mesh(new T3.PlaneGeometry(AR.w, AR.h), new T3.MeshStandardMaterial({ map: floorTexture(), roughness: 0.85 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0, cz); scene.add(floor);

    const wallMat = std(0x26345e, { emissive: new T3.Color(0x1e3a8a), emissiveIntensity: 0.3 }), edge = glow(0x60a5fa, 1.2);
    const wall = (x, z, w, d) => {
      const m = new T3.Mesh(new T3.BoxGeometry(w, 46, d), wallMat); m.position.set(x, 23, z); scene.add(m);
      const e = new T3.Mesh(new T3.BoxGeometry(w + 1, 3, d + 1), edge); e.position.set(x, 47, z); scene.add(e);
    };
    wall(cx, AR.y - 7, AR.w + 28, 14); wall(cx, AR.y + AR.h + 7, AR.w + 28, 14);
    wall(AR.x - 7, cz, 14, AR.h); wall(AR.x + AR.w + 7, cz, 14, AR.h);

    const pillarMat = std(0x64748b, { roughness: 0.5 }), capMat = glow(0x93c5fd, 1.1);
    for (const p of PILLARS) {
      const m = new T3.Mesh(new T3.CylinderGeometry(p.r, p.r * 1.08, 170, 28), pillarMat); m.position.set(p.x, 85, p.y); scene.add(m);
      const cap = new T3.Mesh(new T3.TorusGeometry(p.r + 1, 2.2, 8, 32), capMat); cap.rotation.x = Math.PI / 2; cap.position.set(p.x, 170, p.y); scene.add(cap);
      const base = new T3.Mesh(new T3.TorusGeometry(p.r + 4, 2.2, 8, 32), capMat); base.rotation.x = Math.PI / 2; base.position.set(p.x, 3, p.y); scene.add(base);
    }

    // stands with a crowd all around the arena
    const standMat = std(0x141c38), crowdColors = [0x60a5fa, 0xf472b6, 0xfacc15, 0x4ade80, 0xa78bfa, 0xfb923c, 0xe2e8f0];
    const seats = [];
    for (let tier = 0; tier < 3; tier++) {
      const gap = 70 + tier * 46, h = 30 + tier * 34;
      const box = (x, z, w, d) => { const m = new T3.Mesh(new T3.BoxGeometry(w, h, d), standMat); m.position.set(x, h / 2, z); scene.add(m); };
      box(cx, AR.y - gap, AR.w + 2 * gap + 46, 46); box(cx, AR.y + AR.h + gap, AR.w + 2 * gap + 46, 46);
      box(AR.x - gap, cz, 46, AR.h + 2 * gap); box(AR.x + AR.w + gap, cz, 46, AR.h + 2 * gap);
      for (let x = AR.x - gap + 20; x < AR.x + AR.w + gap; x += 26) { seats.push([x, h, AR.y - gap]); seats.push([x, h, AR.y + AR.h + gap]); }
      for (let z = AR.y - gap + 30; z < AR.y + AR.h + gap - 20; z += 26) { seats.push([AR.x - gap, h, z]); seats.push([AR.x + AR.w + gap, h, z]); }
    }
    const crowd = new T3.InstancedMesh(new T3.BoxGeometry(12, 22, 10), std(0xffffff), seats.length);
    const mtx = new T3.Matrix4(), col = new T3.Color();
    seats.forEach(([x, y, z], i) => {
      mtx.makeTranslation(x + (Math.random() - 0.5) * 6, y + 11, z + (Math.random() - 0.5) * 6);
      crowd.setMatrixAt(i, mtx);
      crowd.setColorAt(i, col.setHex(crowdColors[i % crowdColors.length]).multiplyScalar(0.55 + Math.random() * 0.45));
    });
    scene.add(crowd);
    for (const [x, z] of [[AR.x - 230, AR.y - 230], [AR.x + AR.w + 230, AR.y - 230], [AR.x - 230, AR.y + AR.h + 230], [AR.x + AR.w + 230, AR.y + AR.h + 230]]) {
      const pole = new T3.Mesh(new T3.CylinderGeometry(6, 8, 420, 10), std(0x334155)); pole.position.set(x, 210, z); scene.add(pole);
      const lamp = new T3.Mesh(new T3.BoxGeometry(60, 26, 20), glow(0xfef9c3, 1.5)); lamp.position.set(x, 430, z); lamp.lookAt(cx, 0, cz); scene.add(lamp);
    }
  }

  // ---------------------------------------------------------------- weapons (local +X points forward, hands at the origin)
  function buildWeapon(id) {
    const w = new T3.Group();
    w.userData.glows = [];
    const add = (mesh, x, y, z) => { mesh.position.set(x, y || 0, z || 0); w.add(mesh); return mesh; };
    const rod = (r, len, mat) => { const m = new T3.Mesh(new T3.CylinderGeometry(r, r, len, 12), mat); m.rotation.z = -Math.PI / 2; return m; };
    const box = (a, b, c, mat) => new T3.Mesh(new T3.BoxGeometry(a, b, c), mat);
    const wood = std(0x92400e), iron = std(0x3f3f46, { metalness: 0.5, roughness: 0.4 }), dark = std(0x18181b, { metalness: 0.4 });
    if (id === 'staff') {
      add(rod(3, 76, wood), 26); add(new T3.Mesh(new T3.SphereGeometry(6.5, 14, 10), std(0xe2e8f0)), 64);
    } else if (id === 'blades') {
      for (const s of [-1, 1]) { add(box(42, 2, 6, glow(0x7dd3fc, 0.9)), 22, 0, 16 * s); add(box(6, 6, 9, iron), 0, 0, 16 * s); }
    } else if (id === 'spear') {
      add(rod(2.6, 124, wood), 40);
      const tip = new T3.Mesh(new T3.ConeGeometry(5.5, 20, 12), glow(0xfacc15, 0.5)); tip.rotation.z = -Math.PI / 2; add(tip, 110);
    } else if (id === 'cannon') {
      add(box(44, 16, 16, std(0xbe185d)), 18); add(box(10, 21, 21, std(0xf9a8d4)), 42);
    } else if (id === 'pi') {
      add(box(30, 11, 10, std(0xe0f2fe)), 10); add(rod(3.6, 28, glow(0x22d3ee, 1.2)), 34);
      add(box(8, 14, 3, glow(0x22d3ee, 0.8)), 4, 8, 0);
    } else if (id === 'shotgun') {
      for (const s of [-1, 1]) add(rod(3.3, 58, iron), 28, 2, 3.6 * s);
      add(box(22, 10, 9, wood), -4, -2, 0); add(box(14, 6, 10, wood), 18, -4, 0);
    } else if (id === 'hammer') {
      add(rod(2.8, 62, wood), 24); add(box(20, 26, 32, std(0xfde047, { metalness: 0.6, roughness: 0.3 })), 58);
    } else if (id === 'railgun') {
      add(box(96, 6, 6, dark), 40);
      for (const s of [-1, 1]) add(box(84, 2, 2, glow(0x60a5fa, 1.4)), 44, 5 * s, 0);
      add(box(16, 7, 6, iron), 14, 8, 0); add(box(18, 12, 8, iron), -4, -3, 0);
    } else if (id === 'bow') {
      const arc = new T3.Mesh(new T3.TorusGeometry(22, 1.8, 6, 24, Math.PI), std(0x65a30d));
      arc.rotation.z = -Math.PI / 2; add(arc, 8);
      const string = add(box(1, 44, 1, std(0xf8fafc)), 8);
      const arrow = add(rod(1.2, 40, std(0xfef3c7)), 4); arrow.visible = false;
      w.userData.string = string; w.userData.arrow = arrow;
    } else if (id === 'sword') {
      add(box(84, 4, 9, std(0xfbbf24, { metalness: 0.7, roughness: 0.25, emissive: new T3.Color(0xf59e0b), emissiveIntensity: 0.25 })), 50);
      add(box(4, 6, 24, std(0x92400e)), 7); add(box(14, 5, 5, std(0x451a03)), -2);
    } else if (id === 'minigun') {
      const spin = new T3.Group(); spin.position.x = 30; w.add(spin);
      for (let i = 0; i < 6; i++) { const b = rod(2.2, 50, iron); b.position.set(0, Math.cos(i / 6 * Math.PI * 2) * 5, Math.sin(i / 6 * Math.PI * 2) * 5); spin.add(b); }
      add(box(22, 16, 16, std(0x7f1d1d)), 0); add(rod(7, 6, glow(0xf87171, 0.8)), 10);
      w.userData.spin = spin;
    } else if (id === 'rocket') {
      add(rod(9, 64, std(0x14532d)), 18);
      const tip = new T3.Mesh(new T3.ConeGeometry(8, 16, 12), std(0xfb923c)); tip.rotation.z = -Math.PI / 2; add(tip, 56);
      add(box(10, 14, 8, iron), 4, -10, 0);
    } else if (id === 'mace') {                 // Gravity Mace: short handle, heavy spiked head with a purple glow
      add(rod(3, 54, wood), 20);
      add(box(22, 22, 22, std(0x52525b, { metalness: 0.7, roughness: 0.35 })), 52);
      for (const [y, z] of [[13, 0], [-13, 0], [0, 13], [0, -13]]) {
        const sp = new T3.Mesh(new T3.ConeGeometry(4, 10, 6), std(0xd4d4d8, { metalness: 0.8 }));
        sp.position.set(52, y, z); sp.rotation.set(z ? Math.sign(z) * Math.PI / 2 : 0, 0, y < 0 ? Math.PI : 0); w.add(sp);
      }
      add(new T3.Mesh(new T3.SphereGeometry(7, 12, 10), glow(0xa78bfa, 1.4)), 64);
    } else if (id === 'yara') {
      for (const s of [-1, 1]) {
        add(rod(7, 52, iron), 24, 0, 15 * s);
        add(rod(9, 8, dark), 50, 0, 15 * s);
        for (const bx of [12, 30]) add(rod(7.6, 3, std(0xfb923c)), bx, 0, 15 * s);
        const g = add(new T3.Mesh(new T3.SphereGeometry(6, 12, 10), flat(0xfb923c, 0)), 56, 0, 15 * s);
        w.userData.glows.push(g);
      }
    }
    return w;
  }

  // swing / thrust / recoil, applied to a weapon group whose rest position is `base`
  function animWeapon(wg, f, base) {
    const w = f.weapon, prog = f.swing > 0 ? 1 - f.swing / f.swingMax : -1;
    wg.position.copy(base); wg.rotation.set(0, 0, 0);
    if (prog >= 0) {
      if (w.kind === 'melee') {
        if (w.id === 'spear') wg.position.x += Math.sin(prog * Math.PI) * 32;
        else if (w.id === 'hammer') wg.rotation.z = 1.3 - 2.1 * prog;
        else wg.rotation.y = w.arc / 2 - w.arc * prog;
      } else {
        wg.position.x -= 8 * (1 - prog);
        wg.rotation.z = 0.22 * (1 - prog);
      }
    }
    const k = f.aimT > 0 && w.charge ? 1 - f.aimT / w.charge : 0;
    for (const g of wg.userData.glows || []) { g.material.opacity = k * 0.95; g.scale.setScalar(0.6 + k * 1.2); }
    const inner = wg.userData.string ? wg : wg.children[0] && wg.children[0].userData && wg.children[0].userData.string ? wg.children[0] : null;
    if (inner) {                                   // bow: the string pulls back with an arrow on it
      const pull = f.draw || 0;
      inner.userData.string.position.x = 8 - pull * 16;
      inner.userData.arrow.visible = pull > 0;
      inner.userData.arrow.position.x = 24 - pull * 16;
    }
    const sp = wg.userData.spin || (wg.children[0] && wg.children[0].userData && wg.children[0].userData.spin);
    if (sp && f.swing > 0) sp.rotation.x += 0.6;    // minigun barrels spin while firing
  }

  // ---------------------------------------------------------------- fighters
  function buildTotem() {
    const t = new T3.Group();
    [[0xd97706, 36], [0xb45309, 20], [0x92400e, 4]].forEach(([c, y]) => {
      const b = new T3.Mesh(new T3.BoxGeometry(26, 15, 26), std(c)); b.position.y = y; t.add(b);
      for (const s of [-1, 1]) { const e = new T3.Mesh(new T3.BoxGeometry(2, 4, 6), std(0xfef3c7)); e.position.set(13.5, y + 2, 6 * s); t.add(e); }
    });
    for (const a of [-0.6, 0, 0.6]) { const l = new T3.Mesh(new T3.ConeGeometry(4, 18, 8), std(0x22c55e)); l.position.set(Math.sin(a) * 8, 52, 0); l.rotation.x = a; t.add(l); }
    return t;
  }

  function buildModel(look, weaponId) {
    const m = { look, weaponId };
    const g = m.g = new T3.Group(), inner = m.inner = new T3.Group();
    g.add(inner);
    m.baseEmissive = new T3.Color(look.glow || 0x000000); m.baseIntensity = look.glow ? 0.35 : 0;
    m.bodyMat = std(look.body, { emissive: m.baseEmissive.clone(), emissiveIntensity: m.baseIntensity });
    // blocky fighter: box legs, body, arms and a cube head (front = +X)
    const rim = std(look.rim), acc = std(look.accent);
    const cube = (w, h, d, mat, x, y, z) => { const b = new T3.Mesh(new T3.BoxGeometry(w, h, d), mat); b.position.set(x, y, z); inner.add(b); return b; };
    m.legs = [-1, 1].map(s => cube(11, 34, 11, rim, 0, 17, 7.5 * s));
    cube(18, 38, 30, m.bodyMat, 0, 53, 0);
    for (const s of [-1, 1]) { cube(24, 9, 9, m.bodyMat, 9, 62, 19.5 * s); cube(9, 9, 9, acc, 21, 60, 16 * s); }
    cube(24, 24, 24, acc, 0, 84, 0);                               // head
    cube(26, 7, 26, rim, -1, 98, 0); cube(7, 20, 26, rim, -10, 88, 0);   // hair: top and back
    const eyeMat = std(0x0f172a);
    for (const s of [-1, 1]) cube(1.5, 4, 4, eyeMat, 12.4, 86, 5 * s);
    if (look.shades) {
      const sh = std(0x020617, { metalness: 0.8, roughness: 0.2 });
      cube(1.6, 6, 22, sh, 12.8, 87, 0);
    }
    m.weaponBase = new T3.Vector3(21, 60, 0);
    setModelWeapon(m, weaponId);
    const shadow = m.shadow = new T3.Mesh(new T3.CircleGeometry(26, 24), flat(0x000000, 0.35)); shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.6; g.add(shadow);
    m.shield = new T3.Mesh(new T3.SphereGeometry(42, 20, 14), flat(0x67e8f9, 0.16)); m.shield.scale.y = 1.35; m.shield.position.y = 52; g.add(m.shield);
    m.ultRing = new T3.Mesh(new T3.RingGeometry(C.ULT_R - 4, C.ULT_R, 64), flat(0xfde047, 0.7)); m.ultRing.rotation.x = -Math.PI / 2; m.ultRing.position.y = 2; g.add(m.ultRing);
    m.ultDisc = new T3.Mesh(new T3.CircleGeometry(1, 48), flat(0xfde047, 0.15)); m.ultDisc.rotation.x = -Math.PI / 2; m.ultDisc.position.y = 1.5; g.add(m.ultDisc);
    m.totem = buildTotem(); m.totem.scale.setScalar(0.42); m.totem.position.set(0, 116, 0); inner.add(m.totem);
    // glider wings on the back, shown while gliding (Sky Smash)
    m.wings = new T3.Group();
    const wingMat = new T3.MeshStandardMaterial({ color: 0xc4b5fd, emissive: new T3.Color(0x7c3aed), emissiveIntensity: 0.35, transparent: true, opacity: 0.85, side: T3.DoubleSide });
    for (const s of [-1, 1]) {
      const wing = new T3.Mesh(new T3.BoxGeometry(34, 2, 70), wingMat);
      wing.position.set(-14, 70, s * 45); wing.rotation.x = s * 0.25; m.wings.add(wing);
    }
    m.wings.visible = false; inner.add(m.wings);
    scene.add(g);
    return m;
  }

  function setModelWeapon(m, weaponId) {
    if (m.weapon) { m.inner.remove(m.weapon); dispose(m.weapon); }
    if (m.sector) { m.inner.remove(m.sector); dispose(m.sector); m.sector = null; }
    m.weaponId = weaponId;
    m.weapon = buildWeapon(weaponId); m.inner.add(m.weapon);
    const w = C.WEAPONS[weaponId];
    if (w && w.kind === 'melee') {        // the reach of a swing, shown on the floor while the rival swings
      m.sector = new T3.Mesh(new T3.CircleGeometry(w.range + 10, 24, -w.arc / 2, w.arc), flat(new T3.Color(w.color).getHex(), 0.2));
      m.sector.rotation.x = -Math.PI / 2; m.sector.position.y = 2; m.inner.add(m.sector);
    }
  }

  function dispose(obj) {
    obj.traverse(o => {
      if (o.geometry) o.geometry.dispose();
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

  function poseModel(m, f, clock) {
    const z = f.z || 0;
    m.g.position.set(f.x, z, f.y);
    m.inner.rotation.y = -f.face;
    m.inner.position.y = f.moving && z <= 0 ? Math.abs(Math.sin(clock * (f.sprint ? 14 : 10))) * 2 : 0;
    const walk = f.moving && z <= 0 ? Math.sin(clock * (f.sprint ? 14 : 10)) * 0.5 : 0;   // legs swing while walking
    m.legs.forEach((l, i) => { l.rotation.z = i ? walk : -walk; });
    // the shadow and the finisher ring stay on the floor when jumping
    m.shadow.position.y = 0.6 - z; m.shadow.scale.setScalar(1 - Math.min(0.5, z / 200));
    m.ultRing.position.y = 2 - z; m.ultDisc.position.y = 1.5 - z;
    m.g.visible = !(f.safe > 0 && Math.floor(clock * 14) % 2 === 0);
    if (f.flash > 0) { m.bodyMat.emissive.setRGB(1, 1, 1); m.bodyMat.emissiveIntensity = 0.9; }
    else { m.bodyMat.emissive.copy(m.baseEmissive); m.bodyMat.emissiveIntensity = m.baseIntensity; }
    animWeapon(m.weapon, f, m.weaponBase);
    m.shield.visible = f.shield > 0;
    const charging = f.ultT > 0;
    m.ultRing.visible = m.ultDisc.visible = charging;
    if (charging) { const k = 1 - f.ultT / C.ULT_WIND; m.ultDisc.scale.setScalar(Math.max(1, C.ULT_R * k)); }
    if (m.sector) { m.sector.visible = f.side === 'r' && f.swing > 0; m.sector.material.opacity = 0.25 * Math.max(0, f.swing / f.swingMax); }
    m.totem.visible = !!f.totem;
    m.wings.visible = !!f.glide;
    m.inner.rotation.z = f.glide ? -0.5 : 0;      // lean forward while gliding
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
      const mt = new T3.MeshStandardMaterial({ map: srgb(new T3.CanvasTexture(cv)), roughness: 0.5 }); mt.userData.shared = true; mats.push(mt);
    }
    return mats;
  })();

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
      const t = new T3.Mesh(new T3.ConeGeometry(3, 8, 8), p.crit ? flat(0xfde047) : std(0x94a3b8)); t.rotation.z = -Math.PI / 2; t.position.x = 22; g.add(t);
    } else if (p.kind === 'rocket') {
      const b = new T3.Mesh(new T3.CylinderGeometry(5, 5, 30, 10), std(0xe5e7eb)); b.rotation.z = -Math.PI / 2; g.add(b);
      const t = new T3.Mesh(new T3.ConeGeometry(5, 12, 10), std(0xef4444)); t.rotation.z = -Math.PI / 2; t.position.x = 21; g.add(t);
      const fire = new T3.Mesh(new T3.SphereGeometry(7, 10, 8), flat(0xfb923c, 0.85)); fire.position.x = -18; g.add(fire);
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
    const w = r.weapon, on = r.aimT > 0 && w.oneShot;
    beams.forEach((b, i) => {
      b.visible = on;
      if (!on) return;
      const k = 1 - r.aimT / w.charge, s = i ? 1 : -1, cx = Math.cos(r.face), cy = Math.sin(r.face);
      const ox = -cy * 15 * s, oy = cx * 15 * s, L = 1200;
      b.position.set(r.x + cx * (50 + L / 2) + ox, CHEST, r.y + cy * (50 + L / 2) + oy);
      b.scale.set(L, 1 + k * 1.5, 1 + k * 1.5);
      b.rotation.set(0, -r.face, 0);
      const locked = r.aimT < (w.lock || 0);
      b.material.opacity = locked ? 0.95 : 0.25 + 0.5 * k;
      b.material.color.setHex(locked ? 0xffffff : 0xff4d4d);
    });
  }

  // ---------------------------------------------------------------- first-person weapon
  function syncView(p, look, clock, moving) {
    if (viewWeaponId !== p.weapon.id || viewLook !== look) {
      if (viewWeapon) { viewHolder.remove(viewWeapon); dispose(viewWeapon); }
      viewWeapon = new T3.Group();
      viewWeapon.add(buildWeapon(p.weapon.id));
      const hz = p.weapon.id === 'blades' ? 16 : 0;          // a blocky arm holding the weapon
      const hand = new T3.Mesh(new T3.BoxGeometry(11, 11, 11), std(look.accent)); hand.position.set(-2, -4, hz); viewWeapon.add(hand);
      const sleeve = new T3.Mesh(new T3.BoxGeometry(34, 12, 12), std(look.body)); sleeve.position.set(-22, -6, hz); viewWeapon.add(sleeve);
      viewWeapon.userData.glows = viewWeapon.children[0].userData.glows;
      viewWeapon.scale.setScalar(0.3);
      viewHolder.add(viewWeapon);
      viewWeaponId = p.weapon.id; viewLook = look;
    }
    const bob = moving ? Math.sin(clock * 10) : 0;
    viewHolder.position.set(11 + bob * 0.5, -10 - Math.abs(bob) * 0.6, -18 + (p.dashT > 0 ? 4 : 0));
    animWeapon(viewWeapon, p, new T3.Vector3(0, 0, 0));
    viewWeapon.scale.setScalar(0.3);
  }

  // ---------------------------------------------------------------- render
  V.render = function (st) {
    if (!V.ok) return;
    resize();
    const F = st.F, dt = Math.max(0, Math.min(0.1, st.clock - lastClock));
    lastClock = st.clock;
    let showView = false;
    if (F !== lastF) { clearDynamic(); lastF = F; overRef = null; }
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
      // lobby / menus: the two fighters face off in the middle while the camera circles
      const L = st.lobby, { AR } = C, cx = AR.x + AR.w / 2, cz = AR.y + AR.h / 2;
      const mp = syncModel('p', L.pLook, 'staff'), mr = syncModel('r', L.rLook, L.rWeapon);
      const idle = (x, face) => ({ x, y: cz, face, weapon: C.WEAPONS.staff, swing: 0, swingMax: 1, flash: 0, shield: 0, ultT: 0, side: '', totem: false, safe: 0 });
      const fp = idle(cx - 70, 0), fr = idle(cx + 70, Math.PI); fr.weapon = C.WEAPONS[L.rWeapon]; fr.totem = !!L.rTotem;
      poseModel(mp, fp, st.clock); poseModel(mr, fr, st.clock);
      mp.g.visible = mr.g.visible = true;
      const a = st.clock * 0.12;
      camera.position.set(cx + Math.cos(a) * 330, 150, cz + Math.sin(a) * 250);
      camera.lookAt(cx, 55, cz);
      if (camera.fov !== 72) { camera.fov = 72; camera.updateProjectionMatrix(); }
      beams.forEach(b => { b.visible = false; });
    }
    renderer.autoClear = true;
    renderer.render(scene, camera);
    if (showView) { renderer.autoClear = false; renderer.clearDepth(); renderer.render(viewScene, vcam); }
  };

  // Screen position (in HUD units W × H) of an arena point at height h. on = in front of the camera.
  V.project = function (x, h, y) {
    tmp.set(x, h, y);
    const d = tmp.distanceTo(camera.position);
    tmp.project(camera);
    return { x: (tmp.x + 1) / 2 * C.W, y: (1 - tmp.y) / 2 * C.H, s: 420 / Math.max(d, 1), on: tmp.z < 1 && tmp.z > -1 };
  };
})();
