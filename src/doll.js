// 木偶歌手：展廳與合唱團試玩共用。只依賴 three，試玩頁直接載入這個檔案。
import * as THREE from 'three';
const mat = (color, roughness) => new THREE.MeshStandardMaterial({ color, roughness });
function add(g, geo, m, p = [0, 0, 0], r = [0, 0, 0]) { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.rotation.set(...r); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
const COLS = ['#c4473a', '#2f6f7a', '#e2a32f', '#5b7f4a', '#7a5a96', '#d9784a', '#34508f', '#b9507a', '#3f8f7c'];
const SKIN = ['#f0d2b0', '#d9a878', '#b57d52', '#f3dcc2'], HAIR = ['#2a1c16', '#6b3f22', '#c98a3a', '#3b3b44'];
let body;
export function doll(i) {
  const p = new THREE.Group();
  body ||= new THREE.LatheGeometry([[0, 0], [0.13, 0], [0.135, 0.02], [0.115, 0.14], [0.075, 0.27], [0.045, 0.31], [0, 0.32]].map(q => new THREE.Vector2(...q)), 40);
  add(p, body, mat(COLS[i], 0.42));
  add(p, new THREE.TorusGeometry(0.062, 0.018, 12, 32), mat('#f6efe0', 0.6), [0, 0.285, 0], [Math.PI / 2, 0, 0]);
  add(p, new THREE.SphereGeometry(0.115, 40, 28), mat(SKIN[i % 4], 0.5), [0, 0.4, 0]);
  const hm = mat(HAIR[(i * 3 + 1) % 4], 0.7);
  add(p, new THREE.SphereGeometry(0.121, 40, 20, 0, 6.2832, 0, i % 3 === 1 ? 1.25 : 1.45), hm, [0, 0.405, -0.008], [-0.38, 0, 0]);
  if (i % 3 === 0) add(p, new THREE.SphereGeometry(0.05, 24, 16), hm, [0, 0.545, -0.03]);
  if (i % 3 === 2) for (const s of [-1, 1]) add(p, new THREE.SphereGeometry(0.045, 24, 16), hm, [s * 0.12, 0.42, -0.03]);
  const ink = mat('#221814', 0.4); for (const s of [-1, 1]) add(p, new THREE.SphereGeometry(0.0125, 14, 10), ink, [s * 0.042, 0.415, 0.106]);
  const mouth = add(p, new THREE.SphereGeometry(0.03, 24, 16), mat('#6b1f1c', 0.6), [0, 0.36, 0.1]); mouth.scale.set(0.8, 0.55, 0.4); mouth.name = 'mouth';
  return p;
}
