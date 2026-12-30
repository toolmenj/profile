// 展廳：場景、走動、轉動展品、介面。內容在 content.js，展品造型在 sculptures.js。
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PIECES, UI } from './content.js';
import { BUILD, SINGER, add, mat, onTexture, paint, rng } from './sculptures.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const N = PIECES.length, GAP = 7, TOP = 1.05, BACK = -2.3;
const store = { get() { try { return localStorage.getItem('lang'); } catch { return null; } }, set(v) { try { localStorage.setItem('lang', v); } catch { /* 無痕模式 */ } } };

let lang = store.get() || ((navigator.language || 'zh').startsWith('zh') ? 'zh' : 'en');
let at = -1, walk = null, pin = -1, open = null, dirty = true; // at = -1 是入口

/* ---------- 場景 ---------- */
let gl, scene, cam, world, mirror, pieces = [], twins = [];
function plaster() { const r = rng(5); return paint(512, 512, (c, w) => { c.fillStyle = '#808080'; c.fillRect(0, 0, w, w); for (let i = 0; i < 9000; i++) { const v = 105 + r() * 50 | 0; c.fillStyle = `rgba(${v},${v},${v},.35)`; c.beginPath(); c.ellipse(r() * w, r() * w, 2 + r() * 14, 1 + r() * 4, r() * 3, 0, 7); c.fill(); } }); }
function arch(w, h) { const s = new THREE.Path(), r = w / 2; s.moveTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.closePath(); return s; }
const shift = (path, x, y) => { const s = new THREE.Path(); s.setFromPoints(path.getPoints(36).map(p => p.clone().add(new THREE.Vector2(x, y)))); return s; };

function build() {
  gl = new THREE.WebGLRenderer({ canvas: $('#cv'), antialias: true, powerPreference: 'high-performance' });
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  gl.toneMapping = THREE.AgXToneMapping; gl.toneMappingExposure = 1.24;
  scene = new THREE.Scene(); scene.background = new THREE.Color('#ece9e4'); scene.fog = new THREE.Fog('#ece9e4', 24, 62);
  const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.52;
  cam = new THREE.PerspectiveCamera(30, 1, 0.1, 90);
  world = new THREE.Group(); scene.add(world);

  const x0 = -24, x1 = (N - 1) * GAP + 9, bump = plaster(); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(0.35, 0.35); bump.colorSpace = THREE.NoColorSpace;
  const wallM = mat('#f3f0eb', 0.92, 0, { bumpMap: bump, bumpScale: 0.9 });
  // 後牆與拱形壁龕
  const w = new THREE.Shape(); w.moveTo(x0, 0); w.lineTo(x0, 7.4); w.lineTo(x1, 7.4); w.lineTo(x1, 0); w.closePath();
  PIECES.forEach((_, i) => w.holes.push(shift(arch(3.7, 4.7), i * GAP, 0.002)));
  add(world, new THREE.ExtrudeGeometry(w, { depth: 1, bevelEnabled: false, curveSegments: 40 }), wallM, [0, 0, BACK - 1]);
  add(world, new THREE.PlaneGeometry(0.1, 7.4), wallM, [x1, 3.7, 3], [0, -Math.PI / 2, 0]).scale.x = 130;
  PIECES.forEach((p, i) => {
    const x = i * GAP;
    add(world, new THREE.PlaneGeometry(3.9, 4.9), mat(p.color, 0.9, 0, { bumpMap: bump, bumpScale: 0.9 }), [x, 2.4, BACK - 0.98]);
    const stone = mat('#e4dfd7', 0.62, 0, { bumpMap: bump, bumpScale: 0.6 });
    add(world, new RoundedBoxGeometry(1.95, TOP - 0.1, 1.95, 3, 0.02), stone, [x, (TOP - 0.1) / 2 + 0.06, 0]);
    add(world, new THREE.BoxGeometry(1.8, 0.08, 1.8), mat('#8c857b', 0.8), [x, 0.04, 0]);
    add(world, new RoundedBoxGeometry(2.05, 0.09, 2.05, 3, 0.02), stone, [x, TOP - 0.045, 0]);
    const g = new THREE.Group(); g.add(BUILD[p.id]()); g.position.set(x, TOP, 0); world.add(g); pieces.push(g);
  });
  // 地板下的倒影：整組鏡射一份，地板半透明
  mirror = world.clone(); mirror.scale.y = -1; mirror.traverse(o => { o.castShadow = o.receiveShadow = false; }); scene.add(mirror);
  twins = pieces.map(g => mirror.children[world.children.indexOf(g)]);
  const r = rng(9), tile = paint(1024, 1024, (c, s) => {
    c.fillStyle = '#dcd6cc'; c.fillRect(0, 0, s, s);
    for (let i = 0; i < 5200; i++) { c.fillStyle = ['#c9c1b4', '#efeae2', '#b3a898', '#d1b9a0', '#a7a7a4'][r() * 5 | 0]; c.globalAlpha = 0.35 + r() * 0.5; c.beginPath(); c.ellipse(r() * s, r() * s, 1 + r() * 4.5, 1 + r() * 3, r() * 3, 0, 7); c.fill(); }
    c.globalAlpha = 1; c.strokeStyle = '#b9b0a2'; c.lineWidth = 3; c.strokeRect(0, 0, s, s);
  });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set((x1 - x0) / 1.75, 24 / 1.75);
  const floor = add(scene, new THREE.PlaneGeometry(x1 - x0, 24), mat('#fff', 0.42, 0, { map: tile, transparent: true, opacity: 0.86 }), [(x0 + x1) / 2, 0, 6], [-Math.PI / 2, 0, 0]); floor.castShadow = false;
  // 天花板與橫樑
  add(scene, new THREE.PlaneGeometry(x1 - x0, 24), mat('#efece7', 1), [(x0 + x1) / 2, 7.4, 6], [Math.PI / 2, 0, 0]).castShadow = false;
  for (let i = -3; i < N + 1; i++) add(scene, new THREE.BoxGeometry(0.5, 0.5, 14), wallM, [(i + 0.5) * GAP, 7.15, 4]).castShadow = false;
  // 前牆的拱窗：陽光從這裡進來，在牆和地上留下窗影
  const f = new THREE.Shape(); f.moveTo(x0 - 12, 0); f.lineTo(x0 - 12, 9); f.lineTo(x1 + 4, 9); f.lineTo(x1 + 4, 0); f.closePath();
  for (let i = -4; i < N + 1; i++) f.holes.push(shift(arch(3.7, 6.2), i * GAP - 3.9, 0.9));
  add(scene, new THREE.ExtrudeGeometry(f, { depth: 0.3, bevelEnabled: false }), wallM, [0, 0, 9]);
  for (let i = -4; i < N + 1; i++) { const x = i * GAP - 3.9; add(scene, new THREE.BoxGeometry(0.1, 6.4, 0.1), wallM, [x, 4, 9.1]); for (const y of [2.6, 4.4]) add(scene, new THREE.BoxGeometry(3.8, 0.1, 0.1), wallM, [x, y, 9.1]); }

  const mid = (x0 + x1) / 2, sun = new THREE.DirectionalLight('#ffe3bd', 4.3); sun.position.set(mid - 9.2, 8.6, 22); sun.target.position.set(mid, 1, 0);
  sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 10, bottom: -10, near: 1, far: 60 }); const big = Math.min(4096, gl.capabilities.maxTextureSize); sun.shadow.mapSize.set(big, big / 2);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3; scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight('#f4f7ff', '#d9cbb8', 0.95));
  const fill = new THREE.DirectionalLight('#dfe8ff', 0.7); fill.position.set(mid + 10, 9, 10); fill.target.position.set(mid, 1, 0); scene.add(fill, fill.target);
  onTexture(() => { dirty = true; thumbs(); });
}

/* ---------- 鏡頭 ---------- */
let W = 1, H = 1, small = false, mx = 0, my = 0;
const rot = PIECES.map(() => 0); let vel = 0, spin = null, near = 0, nearTo = 0;
function size() { W = innerWidth; H = innerHeight; small = W < 860; if (gl) { gl.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 2 : 1.75)); gl.setSize(W, H, false); } dirty = true; }
function pose(i) {
  if (i < 0) return small ? { p: [-7.6, 2.3, 8.6], l: [4.2, 1.6, -0.6], f: 46, ox: 0, oy: -0.12 } : { p: [-9.6, 2.1, 6.6], l: [4.6, 1.8, -0.4], f: 38, ox: -0.2, oy: 0 };
  const x = i * GAP, narrow = clamp(1.05 - W / H, 0, 0.6);
  return small ? { p: [x, 2.2, 8.4], l: [x, 1.55, 0], f: 27 + narrow * 22, ox: 0, oy: 0.17 } : { p: [x, 2.15, 6.6], l: [x, 1.66, 0], f: 30, ox: 0.115, oy: -0.015 };
}
function place() {
  let a = pose(walk ? walk.from : at);
  if (walk) { const b = pose(walk.to), t = ease(walk.f), arc = Math.sin(t * Math.PI) * 0.9; a = { p: a.p.map((v, k) => mix(v, b.p[k], t) + (k === 2 ? arc : 0)), l: a.l.map((v, k) => mix(v, b.l[k], t)), f: mix(a.f, b.f, t), ox: mix(a.ox, b.ox, t), oy: mix(a.oy, b.oy, t) }; }
  cam.fov = a.f - near * 5; cam.aspect = W / H; cam.position.set(a.p[0] + mx * 0.28, a.p[1] - my * 0.14, a.p[2]); cam.lookAt(...a.l);
  cam.setViewOffset(W, H, a.ox * W, a.oy * H, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
function go(i) {
  i = clamp(i, -1, N - 1); if (i === at && !walk) return; closePin(); near = nearTo = 0; vel = 0; spin = null;
  if (walk) { walk.then = i; return; }
  walk = { from: at, to: i, f: 0, d: reduce || !gl ? 0.001 : clamp(1.1 + Math.abs(i - at) * 0.35, 1.4, 2.6) };
  try { history.replaceState(null, '', i < 0 ? location.pathname + location.search : '#' + PIECES[i].id); } catch { /* file:// */ }
  fill(); dirty = true;
}
function step(dt) {
  const k = Math.min(1, dt * 5), ax = aim.x - mx, ay = aim.y - my; if (Math.abs(ax) + Math.abs(ay) > 0.002) { mx += ax * k; my += ay * k; dirty = true; }
  if (Math.abs(nearTo - near) > 0.002) { near += (nearTo - near) * Math.min(1, dt * 6); dirty = true; }
  if (walk) { walk.f += dt / walk.d; dirty = true; if (walk.f >= 1) { const t = walk.then; at = walk.to; if (walk.from >= 0 && walk.from !== at) rot[walk.from] = 0; walk = null; pins(); if (t !== undefined && t !== at) go(t); } }
  else if (at >= 0) {
    if (spin) { spin.f += dt / 0.7; rot[at] = mix(spin.a, spin.b, ease(clamp(spin.f))); dirty = true; if (spin.f >= 1) spin = null; }
    else if (!drag && Math.abs(vel) > 0.01) { rot[at] += vel * dt; vel *= Math.pow(0.05, dt); dirty = true; }
  }
  for (const s of songs) { s.t += dt; const q = clamp(s.t / s.d), o = Math.sin(q * Math.PI); s.p.mouth.scale.y = 0.55 + o * 0.9; s.p.p.position.y = s.p.y + Math.abs(Math.sin(q * Math.PI * 2)) * 0.035; dirty = true; if (q >= 1) songs.delete(s); }
}
function draw() { place(); pieces.forEach((g, i) => { g.rotation.y = twins[i].rotation.y = rot[i]; }); gl.render(scene, cam); pinsAt(); }

/* ---------- 作品縮圖：直接用展品算出來 ---------- */
let shots = [];
function thumbs() {
  if (!gl) return; const c = new THREE.PerspectiveCamera(26, 1, 0.1, 40); gl.setPixelRatio(1); gl.setSize(260, 260, false);
  shots = PIECES.map((p, i) => { const x = i * GAP; c.position.set(x + 1.3, 2.3, 4.1); c.lookAt(x, 1.66, 0); const r = pieces[i].rotation.y; pieces[i].rotation.y = 0; gl.render(scene, c); pieces[i].rotation.y = r; return gl.domElement.toDataURL('image/jpeg', 0.86); });
  size(); lists();
}

/* ---------- 白點 ---------- */
let dots = [];
function pins() { dots.forEach(d => d.remove()); dots = []; if (at < 0 || !gl) return; dots = PIECES[at].pins.map((p, i) => { const b = document.createElement('button'); b.className = 'pin'; b.append(Object.assign(document.createElement('span'), { textContent: p[lang][0], className: 'glass' })); b.setAttribute('aria-label', p[lang][0]); b.onclick = () => pin === i ? closePin() : openPin(i); $('#pins').append(b); return b; }); dirty = true; }
const v3 = new THREE.Vector3();
function pinsAt() {
  dots.forEach((b, i) => { const p = PIECES[at].pins[i].at; v3.set(...p).applyAxisAngle(THREE.Object3D.DEFAULT_UP, rot[at]); const facing = v3.z > -0.05; v3.x += at * GAP; v3.y += TOP; v3.project(cam);
    b.style.transform = `translate(${((v3.x + 1) / 2 * W).toFixed(1)}px,${((1 - v3.y) / 2 * H).toFixed(1)}px)`; b.classList.toggle('off', !facing || !!walk); if (!facing && pin === i) closePin(); });
}
function openPin(i) { pin = i; nearTo = 1; $('#card').classList.remove('shut'); shutLabel(); dots.forEach((b, k) => b.classList.toggle('on', k === i)); note(); }
function closePin() { if (pin < 0) return; pin = -1; nearTo = 0; dots.forEach(b => b.classList.remove('on')); note(); }

/* ---------- 說明卡 ---------- */
const cur = () => walk ? (walk.then ?? walk.to) : at;
function note() {
  const i = cur(); if (i < 0) return; const p = PIECES[i], q = pin >= 0 ? p.pins[pin] : null, im = q ? q.img : p.img;
  $('#ph').textContent = q ? q[lang][0] : ''; $('#ph').hidden = !q; $('#desc').textContent = q ? q[lang][1] : p[lang].d;
  const el = $('#pic img'); if (!el.src.endsWith(im)) el.src = 'img/' + im; el.alt = `${p[lang].t}${q ? '：' + q[lang][0] : ''}`; $('#cap').textContent = im === p.img && p.cap ? p.cap[lang] : '';
}
function fill() {
  const i = cur(), T = UI[lang]; document.body.dataset.at = i < 0 ? 'lobby' : 'piece';
  document.documentElement.style.setProperty('--hue', i < 0 ? '#1f6b4c' : PIECES[i].ui || PIECES[i].color);
  $('#b-home').classList.toggle('on', i < 0 && !open); $$('[data-go]').forEach(b => b.classList.toggle('on', +b.dataset.go === i));
  $('#lobby').inert = i >= 0; $('#card').inert = i < 0; $('#row').inert = i < 0;
  if (i < 0) return; const p = PIECES[i][lang];
  $('#ti').textContent = p.t; $('#by').textContent = p.by; $('#meta').replaceChildren(...p.meta.map(m => Object.assign(document.createElement('span'), { textContent: m })));
  $('#code').href = PIECES[i].repo; const live = $('#live'); live.hidden = !PIECES[i].demo; if (PIECES[i].demo) { live.href = PIECES[i].demo; live.textContent = T[PIECES[i].report ? 'read' : 'play']; } $('#next').textContent = i === N - 1 ? T.back : T.next; note();
}
function shutLabel() { const s = $('#card').classList.contains('shut'), b = $('#fold'); b.setAttribute('aria-expanded', !s); b.setAttribute('aria-label', UI[lang][s ? 'show' : 'hide']); }
function lists() {
  const src = i => shots[i] || 'img/' + PIECES[i].img;
  $('#grid').innerHTML = PIECES.map((p, i) => `<button data-go="${i}"><img src="${src(i)}" alt="" width="260" height="260"><b>${p[lang].t}</b><small>${p[lang].by}</small>${p.demo ? `<em>${UI[lang][p.report ? 'read' : 'play']}</em>` : ''}</button>`).join('');
  $('#row').innerHTML = PIECES.map((p, i) => `<button data-go="${i}" aria-label="${p[lang].t}" title="${p[lang].t}"><img src="${src(i)}" alt=""></button>`).join('');
  $$('[data-go]').forEach(b => b.classList.toggle('on', +b.dataset.go === cur()));
}
function speak(l) {
  lang = l; document.documentElement.lang = l === 'zh' ? 'zh-Hant-TW' : 'en'; document.title = UI[l].title;
  $$('[data-t]').forEach(e => { e.textContent = UI[l][e.dataset.t]; }); $$('[data-l]').forEach(e => e.setAttribute('aria-label', UI[l][e.dataset.l]));
  lists(); fill(); pins(); shutLabel();
}

/* ---------- 面板 ---------- */
function panel(k) { open = open === k ? null : k; $$('.pop').forEach(p => { const on = p.id === 'p-' + open; p.classList.toggle('open', on); p.inert = !on; }); $$('#dock [data-p]').forEach(b => { const on = b.dataset.p === open; b.classList.toggle('on', on); b.setAttribute('aria-expanded', on); }); $('#b-home').classList.toggle('on', cur() < 0 && !open); }

/* ---------- 合唱團出聲 ---------- */
const songs = new Set(); let ac;
const NOTE = [262, 294, 330, 392, 440, 523, 587, 659, 784];
function sing(p) {
  for (const s of songs) if (s.p === p) songs.delete(s); songs.add({ p, t: 0, d: 0.75 });
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const t = ac.currentTime, out = ac.createGain(), f = NOTE[p.i];
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(0.16, t + 0.05); out.gain.setValueAtTime(0.16, t + 0.45); out.gain.exponentialRampToValueAtTime(0.001, t + 0.8); out.connect(ac.destination);
    const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = f; l.frequency.value = 5.5; lg.gain.value = f * 0.012; l.connect(lg).connect(o.frequency);
    for (const [q, g] of [[800, 1], [1150, 0.6], [2900, 0.15]]) { const b = ac.createBiquadFilter(), a = ac.createGain(); b.type = 'bandpass'; b.frequency.value = q; b.Q.value = 7; a.gain.value = g; o.connect(b).connect(a).connect(out); }
    for (const n of [o, l]) { n.start(t); n.stop(t + 0.85); }
  } catch { /* 沒有聲音也照樣動 */ }
}

/* ---------- 操作 ---------- */
let drag = null; const aim = { x: 0, y: 0 }, ray = new THREE.Raycaster();
function pick(e) { place(); ray.setFromCamera(new THREE.Vector2(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2), cam); return ray; }
function events() {
  const cv = $('#cv');
  cv.addEventListener('pointerdown', e => { if (open) panel(null); if (walk) return; drag = { x: e.clientX, t: performance.now(), far: 0 }; vel = 0; spin = null; cv.setPointerCapture(e.pointerId); cv.classList.add('drag'); });
  cv.addEventListener('pointermove', e => { if (!drag || at < 0 || walk) return; const dx = e.clientX - drag.x, now = performance.now(), d = dx * 0.0085; drag.far += Math.abs(dx); rot[at] += d; vel = mix(vel, d / Math.max(0.004, (now - drag.t) / 1000), 0.5); drag.x = e.clientX; drag.t = now; if (drag.far > 6) $('#hint').classList.add('off'); dirty = true; });
  const up = e => {
    if (!drag) return; const d = drag; drag = null; cv.classList.remove('drag'); if (performance.now() - d.t > 90 || reduce) vel = 0; vel = clamp(vel, -9, 9); if (d.far > 6 || e.type === 'pointercancel') return;
    if (at < 0) { const h = pick(e).intersectObjects(pieces, true)[0]; if (h) go(Math.round(h.point.x / GAP)); }
    else { const h = pick(e).intersectObject(pieces[at], true)[0]; const who = h && SINGER.get(h.object); if (who) sing(who); else closePin(); }
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  if (!reduce) addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { aim.x = e.clientX / W * 2 - 1; aim.y = e.clientY / H * 2 - 1; } });
}
function ui() {
  document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { const i = +b.dataset.go; if (!gl) { window.open(PIECES[i].repo, '_blank', 'noopener'); return; } go(i); panel(null); } });
  $$('#dock [data-p]').forEach(b => { b.onclick = () => panel(b.dataset.p); }); $$('.pop .x').forEach(b => { b.onclick = () => panel(null); });
  $('#b-home').onclick = () => { panel(null); go(-1); }; $('#enter').onclick = () => go(0); $('#next').onclick = () => go(cur() === N - 1 ? -1 : cur() + 1);
  $('#fold').onclick = () => { $('#card').classList.toggle('shut'); shutLabel(); };
  $('#b-lang').onclick = () => { speak(lang === 'zh' ? 'en' : 'zh'); store.set(lang); };
  const D = $('#big'); $('#pic').onclick = () => { D.querySelector('img').src = $('#pic img').src; D.querySelector('img').alt = $('#pic img').alt; D.showModal(); }; D.onclick = () => D.close();
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || D.open) return;
    if (e.key === 'Escape') { if (open) panel(null); else closePin(); }
    if (!gl || open) return;
    if (e.key === 'ArrowRight') go(cur() + 1); else if (e.key === 'ArrowLeft') go(cur() - 1);
    else if (at >= 0 && !walk && (e.key === 'ArrowUp' || e.key === 'ArrowDown') && !e.target.closest('.pop,#card')) { e.preventDefault(); spin = { a: rot[at], b: rot[at] + (e.key === 'ArrowUp' ? 1 : -1) * Math.PI / 4, f: 0 }; }
  });
  addEventListener('hashchange', () => { const i = PIECES.findIndex(p => '#' + p.id === location.hash); if (gl) go(i); });
}

/* ---------- 開始 ---------- */
ui(); panel(null);
try { build(); events(); } catch (e) { console.warn(e); gl = null; document.body.classList.add('flat'); }
const start = PIECES.findIndex(p => '#' + p.id === location.hash); if (gl) at = start;
size(); addEventListener('resize', size); speak(lang);
if (gl) {
  thumbs(); let last = 0; const loop = now => { const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; step(dt); if (dirty) { dirty = false; draw(); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop); document.fonts?.ready.then(() => { dirty = true; });
} else panel('works');
