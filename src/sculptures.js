// 六件展品。每個函式回傳一個 Group，原點在展台頂面中央，正面朝 +z。
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { doll } from './doll.js';
import scan from './scan.jpg';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const mat = (color, roughness = 0.6, metalness = 0, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });
export function add(g, geo, m, p = [0, 0, 0], r = [0, 0, 0]) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(...p); o.rotation.set(...r); o.castShadow = o.receiveShadow = true;
  g.add(o); return o;
}
const box = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, 3, r);
const cyl = (a, b, h, n = 48) => new THREE.CylinderGeometry(a, b, h, n);
export function rng(s) { return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function paint(w, h, f) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const brass = () => mat('#b98d45', 0.28, 0.9);

function manxin() {
  const g = new THREE.Group(), green = mat('#17704c', 0.34, 0.1), dark = mat('#0a2a1e', 0.5);
  // 郵筒：圓頂方身
  const s = new THREE.Shape(); s.moveTo(-0.38, 0); s.lineTo(-0.38, 0.86); s.absarc(0, 0.86, 0.38, Math.PI, 0, true); s.lineTo(0.38, 0); s.closePath();
  const body = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 5, curveSegments: 40 });
  add(g, body, green, [-0.12, 0.14, -0.3]);
  add(g, box(0.7, 0.14, 0.46), dark, [-0.12, 0.07, -0.05]);
  // 投信口與遮雨簷
  add(g, box(0.5, 0.07, 0.03, 0.012), mat('#04100b', 0.9), [-0.12, 0.98, 0.232]);
  add(g, box(0.58, 0.035, 0.12, 0.015), green, [-0.12, 1.045, 0.27], [0.25, 0, 0]);
  // 名牌
  const sign = paint(512, 200, (c, w, h) => { c.fillStyle = '#f7f3e6'; c.fillRect(0, 0, w, h); c.fillStyle = '#17704c'; c.font = '600 132px "Noto Serif TC","PMingLiU",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('慢　信', w / 2, h / 2 + 6); });
  add(g, new THREE.PlaneGeometry(0.5, 0.195), mat('#fff', 0.6, 0, { map: sign }), [-0.12, 0.72, 0.233]);
  // 取信門
  add(g, box(0.54, 0.36, 0.02, 0.01), mat('#1b7d56', 0.36, 0.1), [-0.12, 0.36, 0.232]);
  add(g, cyl(0.025, 0.025, 0.03, 20), brass(), [0.08, 0.37, 0.246], [Math.PI / 2, 0, 0]);
  // 信封
  const env = back => paint(768, 480, (c, w, h) => {
    c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h);
    for (let i = -1, k = 0; i * 44 < w + h; i++, k++) { c.fillStyle = ['#c23a34', '#fbf6ea', '#2b4f8f', '#fbf6ea'][k % 4]; for (const y of [0, h - 26]) { c.beginPath(); c.moveTo(i * 44, y + 26); c.lineTo(i * 44 + 16, y); c.lineTo(i * 44 + 60, y); c.lineTo(i * 44 + 44, y + 26); c.fill(); } }
    if (back) { c.strokeStyle = '#d8cdb5'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 26); c.lineTo(w / 2, h * 0.6); c.lineTo(w, 26); c.stroke(); return; }
    c.fillStyle = '#c23a34'; c.fillRect(w - 150, 58, 100, 122); c.fillStyle = '#f6e7c4'; c.beginPath(); c.arc(w - 100, 119, 32, 0, 7); c.fill();
    c.strokeStyle = '#3a4a66'; c.lineWidth = 5; c.beginPath(); c.arc(w - 185, 150, 52, 0, 7); c.stroke(); c.beginPath(); c.arc(w - 185, 150, 38, 0, 7); c.stroke();
    c.strokeStyle = '#6a6255'; c.lineWidth = 6; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(250, 270 + i * 50); c.lineTo(560 - i * 60, 270 + i * 50); c.stroke(); }
  });
  const paper = mat('#f4ecd9', 0.85);
  const letter = (p, r) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.33, 0.014), [paper, paper, paper, paper, mat('#fff', 0.85, 0, { map: env() }), mat('#fff', 0.85, 0, { map: env(true) })]); m.castShadow = m.receiveShadow = true; m.position.set(...p); m.rotation.set(...r); g.add(m); return m; };
  letter([-0.12, 0.99, 0.32], [-1.25, 0, 0.03]);
  letter([0.46, 0.17, 0.36], [-0.2, -0.28, 0.02]);
  const l = letter([0.5, 0.165, 0.1], [-0.12, -0.7, 0]); l.scale.setScalar(0.95);
  add(g, box(0.5, 0.02, 0.32, 0.008), mat('#d8c39a', 0.9), [0.44, 0.012, 0.36], [0, -0.35, 0]);
  return g;
}

function wood() {
  const g = new THREE.Group(), R = 0.66, f = a => 1 + 0.035 * Math.sin(a * 3 + 1) + 0.022 * Math.sin(a * 5 + 2.2) + 0.008 * Math.sin(a * 23) + 0.006 * Math.sin(a * 41 + 1);
  const rand = rng(7);
  const rings = paint(1024, 1024, (c, w) => {
    const m = w / 2, gr = c.createRadialGradient(m + 30, m - 20, 10, m, m, m);
    gr.addColorStop(0, '#8d4f2a'); gr.addColorStop(0.5, '#a9683a'); gr.addColorStop(0.66, '#c98f58'); gr.addColorStop(0.95, '#dfb47e'); gr.addColorStop(1, '#8a5a34');
    c.fillStyle = gr; c.fillRect(0, 0, w, w);
    for (let r = 9; r < m; r += 6 + rand() * 11) { c.strokeStyle = `rgba(70,32,12,${0.18 + rand() * 0.34})`; c.lineWidth = 1 + rand() * 2.6; c.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * 6.2832, k = 1 - r / m, q = r + Math.sin(a * 3 + r * 0.01) * 5 + Math.sin(a * 9 + r * 0.05) * 1.6; c.lineTo(m + 30 * k + Math.cos(a) * q, m - 20 * k + Math.sin(a) * q); } c.stroke(); }
    for (let i = 0; i < 9000; i++) { const a = rand() * 6.28, r = Math.sqrt(rand()) * m; c.fillStyle = `rgba(50,22,8,${rand() * 0.4})`; c.fillRect(m + Math.cos(a) * r, m + Math.sin(a) * r, 2, 2); }
    c.strokeStyle = 'rgba(40,18,8,.75)'; for (const [a, l] of [[0.6, 0.62], [2.5, 0.35], [4.3, 0.48]]) { c.lineWidth = 5; c.beginPath(); c.moveTo(m + 30, m - 20); for (let i = 1; i < 14; i++) { const r = l * m * i / 14; c.lineTo(m + 30 + Math.cos(a) * r + rand() * 7, m - 20 + Math.sin(a) * r + rand() * 7); c.lineWidth = 5; } c.stroke(); }
  });
  const bark = paint(1024, 256, (c, w, h) => { c.fillStyle = '#5a4433'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { c.fillStyle = rand() < 0.5 ? `rgba(28,18,12,${rand() * 0.55})` : `rgba(150,122,96,${rand() * 0.35})`; c.fillRect(rand() * w, rand() * h - 60, 1 + rand() * 3.5, 60 + rand() * 200); } });
  const geo = new THREE.CylinderGeometry(R, R, 0.36, 220, 1), P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); if (Math.hypot(x, z) > 0.01) { const k = f(Math.atan2(z, x)); P.setX(i, x * k); P.setZ(i, z * k); } }
  geo.computeVertexNormals();
  const cap = mat('#d9b697', 0.75, 0, { map: rings }), log = new THREE.Mesh(geo, [mat('#fff', 0.95, 0, { map: bark, bumpMap: bark, bumpScale: 4 }), cap, cap]);
  log.rotation.x = Math.PI / 2; log.castShadow = log.receiveShadow = true;
  const h = new THREE.Group(); h.add(log); h.position.set(-0.12, 0.72, -0.12); h.rotation.set(-0.06, 0.12, 0); g.add(h);
  add(g, box(0.9, 0.08, 0.5, 0.02), mat('#3a2a20', 0.6), [-0.12, 0.04, -0.12]);
  // 放大鏡，鏡面是真實掃描影像
  const tex = new THREE.TextureLoader().load(scan, () => wood.ready && wood.ready()); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const lens = new THREE.Group(), glass = mat('#fff', 0.16, 0, { map: tex, side: THREE.DoubleSide });
  add(lens, new THREE.CircleGeometry(0.27, 64), glass);
  add(lens, new THREE.TorusGeometry(0.28, 0.026, 20, 80), brass());
  add(lens, cyl(0.02, 0.02, 0.1, 20), brass(), [0, -0.34, 0]);
  add(lens, cyl(0.034, 0.028, 0.34, 24), mat('#2a1a12', 0.35), [0, -0.53, 0]);
  lens.position.set(0.38, 0.62, 0.36); lens.rotation.set(-0.08, 0.1, 0.32); g.add(lens);
  add(g, cyl(0.12, 0.13, 0.05), brass(), [0.6, 0.025, 0.4]);
  return g;
}

function esun() {
  const g = new THREE.Group(), n = 22, core = mat('#1f5a66', 0.35, 0.15), sat = mat('#8fc0c0', 0.4, 0.05), rand = rng(3);
  for (let i = 0; i < n; i++) {
    const a = 0.75 - i / n * Math.PI * 2, h = 0.16 + 0.62 * Math.pow(1 - i / (n - 1), 1.1) + rand() * 0.07;
    add(g, box(0.13, h, 0.13, 0.018), i < 10 ? core : sat, [Math.cos(a) * 0.62, h / 2 + 0.03, Math.sin(a) * 0.62], [0, -a, 0]);
  }
  add(g, cyl(0.76, 0.78, 0.035, 96), mat('#e9ecea', 0.5));
  // 規則檢查器：外圈
  add(g, new THREE.TorusGeometry(0.86, 0.024, 16, 120), brass(), [0, 0.12, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785; add(g, cyl(0.014, 0.014, 0.12, 12), brass(), [Math.cos(a) * 0.86, 0.06, Math.sin(a) * 0.86]); }
  // Agent
  const white = mat('#f5f5f1', 0.28), ink = mat('#15272c', 0.18, 0.2), glow = mat('#c9fff5', 0.4, 0, { emissive: '#7ff0de', emissiveIntensity: 1.3 });
  add(g, cyl(0.17, 0.25, 0.42), white, [0, 0.42, 0]); add(g, cyl(0.26, 0.28, 0.2), core, [0, 0.12, 0]);
  add(g, cyl(0.07, 0.07, 0.12, 24), ink, [0, 0.68, 0]);
  const head = new THREE.Group(); head.position.set(0, 0.96, 0); head.rotation.x = 0.06; g.add(head);
  add(head, new RoundedBoxGeometry(0.52, 0.42, 0.4, 8, 0.14), white);
  add(head, new RoundedBoxGeometry(0.42, 0.24, 0.06, 6, 0.03), ink, [0, 0.01, 0.185]);
  for (const x of [-0.09, 0.09]) add(head, new THREE.CapsuleGeometry(0.026, 0.035, 6, 16), glow, [x, 0.015, 0.215]);
  for (const x of [-0.27, 0.27]) add(head, cyl(0.075, 0.075, 0.05, 32), core, [x, 0, 0], [0, 0, Math.PI / 2]);
  add(head, cyl(0.01, 0.01, 0.13, 10), ink, [0, 0.27, 0]); add(head, new THREE.SphereGeometry(0.036, 24, 16), glow, [0, 0.35, 0]);
  return g;
}

function mev() {
  const g = new THREE.Group(), b = brass(), tilt = 0.12;
  add(g, cyl(0.34, 0.38, 0.07, 72), mat('#1d2a48', 0.35)); g.children[0].position.y = 0.035;
  add(g, new THREE.LatheGeometry([[0.12, 0], [0.1, 0.05], [0.035, 0.12], [0.03, 0.55], [0.05, 0.6], [0.03, 0.65], [0.024, 1.2], [0.05, 1.24], [0, 1.27]].map(p => new THREE.Vector2(...p)), 40), b, [0, 0.07, 0]);
  const beam = add(g, new THREE.CapsuleGeometry(0.02, 1.2, 8, 20), b, [0, 1.24, 0], [0, 0, Math.PI / 2 + tilt]);
  beam.scale.z = 0.8; add(g, new THREE.SphereGeometry(0.055, 32, 20), b, [0, 1.24, 0]);
  // 14 層：9 層給 Proposer（64%），5 層留給 Builder（36%）
  const pan = (side, layers, col) => {
    const x = side * 0.62, top = 1.24 + side * Math.sin(tilt) * 0.62, y = top - 0.86;
    add(g, new THREE.LatheGeometry([[0, 0], [0.2, 0.004], [0.3, 0.035], [0.315, 0.055], [0.3, 0.05], [0.19, 0.018], [0, 0.014]].map(p => new THREE.Vector2(...p)), 64), b, [x, y, 0]);
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5236, p = V(x + Math.cos(a) * 0.3, y + 0.05, Math.sin(a) * 0.3), q = V(x, top, 0), o = add(g, cyl(0.005, 0.005, p.distanceTo(q), 6), b); o.position.copy(p).lerp(q, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize()); }
    for (let i = 0; i < layers; i++) add(g, box(0.31, 0.043, 0.31, 0.01), mat(col[i % 2], 0.32, 0.05), [x, y + 0.045 + i * 0.05, 0]);
  };
  pan(-1, 9, ['#3b62b8', '#6f93dc']); pan(1, 5, ['#e08a4a', '#f0b27e']);
  return g;
}

function n2v() {
  const g = new THREE.Group(), rand = rng(11), s = 0.046;
  // [中心, 半徑, 顏色]，先列的優先
  const parts = [
    [[0.47, 0.5, 0], [0.075, 0.035, 0.035], '#e0a030'], [[0.4, 0.41, 0], [0.04, 0.075, 0.03], '#c5352c'],
    [[0.3, 0.66, 0], [0.13, 0.07, 0.03], '#cf3a30'], [[0.31, 0.51, 0], [0.13, 0.125, 0.115], '#f4eee2'],
    [[0.2, 0.3, 0], [0.18, 0.28, 0.17], '#efe6d5'], [[-0.06, 0.06, 0.2], [0.3, 0.17, 0.13], '#d9c7a8'], [[-0.06, 0.06, -0.2], [0.3, 0.17, 0.13], '#d9c7a8'],
    [[0, 0.04, 0], [0.42, 0.29, 0.27], '#f1e9da'], [[-0.42, 0.28, 0], [0.17, 0.28, 0.1], '#c9b48f'],
  ];
  const hit = (x, y, z) => parts.find(([c, r]) => ((x - c[0]) / r[0]) ** 2 + ((y - c[1]) / r[1]) ** 2 + ((z - c[2]) / r[2]) ** 2 <= 1);
  const cells = [];
  for (let x = -0.62; x < 0.58; x += s) for (let y = -0.28; y < 0.78; y += s) for (let z = -0.36; z < 0.36; z += s) {
    const p = hit(x, y, z); if (!p) continue;
    if (hit(x + s, y, z) && hit(x - s, y, z) && hit(x, y + s, z) && hit(x, y - s, z) && hit(x, y, z + s) && hit(x, y, z - s)) continue;
    const t = Math.min(1, Math.max(0, (0.08 - x) / 0.62)), k = t * t * (3 - 2 * t);
    if (rand() < k * 0.3) continue;
    const c = new THREE.Color(p[2]).multiplyScalar(0.94 + rand() * 0.08);
    if (rand() < k * 0.75) c.lerp(new THREE.Color().setHSL(rand(), 0.55, 0.3 + rand() * 0.4), 0.35 + 0.5 * k);
    const j = k * 0.16; cells.push([x + (rand() - 0.75) * j, y + (rand() - 0.4) * j, z + (rand() - 0.5) * j * 1.3, s * (0.97 - k * rand() * 0.5), k, c]);
  }
  for (let i = 0; i < 150; i++) { const a = rand() * 6.28, r = rand() * 0.3; cells.push([-0.5 - rand() * 0.24, 0.16 + Math.sin(a) * r, Math.cos(a) * r, s * (0.25 + rand() * 0.5), 1, new THREE.Color().setHSL(rand(), 0.55, 0.35 + rand() * 0.35)]); }
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat('#fff', 0.62), cells.length), o = new THREE.Object3D();
  cells.forEach(([x, y, z, q, k, c], i) => { o.position.set(x, y, z); o.rotation.set(rand() * k, rand() * k, rand() * k); o.scale.setScalar(q); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c); });
  m.castShadow = m.receiveShadow = true;
  const h = new THREE.Group(); h.add(m); h.position.y = 0.56; h.scale.setScalar(1.08); g.add(h);
  const ink = mat('#101014', 0.5);
  add(h, new THREE.BoxGeometry(s * 2.1, s * 2.1, 0.03), ink, [0.18, 0.07, 0.27]);
  for (const z of [-0.12, 0.12]) { add(h, new THREE.SphereGeometry(0.022, 16, 12), ink, [0.36, 0.54, z]); const leg = mat('#d8962c', 0.6); add(g, box(0.05, 0.3, 0.05, 0.01), leg, [0.03, 0.17, z]); for (const a of [-0.45, 0, 0.45]) add(g, box(0.17, 0.03, 0.035, 0.01), leg, [0.09, 0.02, z + a * 0.13], [0, -a, 0]); }
  return g;
}

export const SINGER = new Map(); // 木偶的每個零件 → 它是哪一位（不放 userData，複製倒影時會出錯）
function choir() {
  const g = new THREE.Group(), wood = mat('#8a5a34', 0.55), dark = mat('#5f3b22', 0.55);
  add(g, cyl(0.86, 0.88, 0.09, 96), dark, [0, 0.045, 0]);
  add(g, new THREE.CylinderGeometry(0.84, 0.84, 0.24, 64, 1, false, Math.PI / 2, Math.PI), wood, [0, 0.21, -0.08]);
  for (let i = 0; i < 9; i++) {
    const back = i > 3, k = back ? i - 4 : i, m = back ? 5 : 4, x = (k - (m - 1) / 2) * (back ? 0.32 : 0.33), z = back ? -0.24 - Math.abs(k - 2) * -0.02 : 0.24 + (k === 0 || k === 3 ? -0.04 : 0.06);
    const p = new THREE.Group(); p.position.set(x, back ? 0.33 : 0.09, z); p.rotation.y = -x * 0.35; p.scale.setScalar(back ? 1.12 : 1);
    p.add(doll(i)); const mouth = p.getObjectByName('mouth');
    const info = { p, i, mouth, y: p.position.y }; p.traverse(o => SINGER.set(o, info)); g.add(p);
  }
  // 譜架
  const page = paint(256, 180, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a2c22'; c.font = '600 27px sans-serif'; ['1 1 5 5 6 6 5', '4 4 3 3 2 2 1', '5 5 4 4 3 3 2'].forEach((t, i) => c.fillText(t, 36, 52 + i * 46)); });
  add(g, cyl(0.008, 0.008, 0.2, 10), brass(), [0.66, 0.17, 0.36]);
  add(g, new THREE.BoxGeometry(0.2, 0.14, 0.008), [0, 1, 2, 3, 4, 5].map(i => i === 5 || i === 4 ? mat('#fff', 0.8, 0, { map: page }) : mat('#fffaf0')), [0.66, 0.29, 0.36], [-0.35, 0.25, 0]);
  return g;
}

export const BUILD = { manxin, wood, esun, mev, n2v, choir };
export const onTexture = f => { wood.ready = f; };
