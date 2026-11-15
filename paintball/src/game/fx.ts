// Paintballs in flight, wall paint splats (visible 5 s) and burst particles. All pooled, one draw call each.
import * as THREE from "three";
import { DECAL_SECONDS } from "./rules";

export function splatCanvas(size = 128, seed = Math.random()) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  let s = seed * 1e5;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  g.fillStyle = "#fff";
  const cx = size / 2, cy = size / 2;
  g.beginPath();
  const n = 18;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2, r = size * (0.2 + rnd() * 0.12);
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.fill();
  for (let i = 0; i < 9; i++) {
    const a = rnd() * Math.PI * 2, d = size * (0.26 + rnd() * 0.18), r = size * (0.02 + rnd() * 0.05);
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r, 0, Math.PI * 2); g.fill();
    // streak toward the drop
    g.lineWidth = r * 0.9; g.strokeStyle = "#fff"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * d * 0.9, cy + Math.sin(a) * d * 0.9); g.stroke();
  }
  return c;
}

function atlasTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  for (let i = 0; i < 4; i++) g.drawImage(splatCanvas(128, 0.13 + i * 0.21), (i % 2) * 128, Math.floor(i / 2) * 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpS = new THREE.Vector3(), UP = new THREE.Vector3(0, 0, 1);

export class Decals {
  mesh: THREE.InstancedMesh;
  private born: Float32Array; private alpha: THREE.InstancedBufferAttribute; private uvo: THREE.InstancedBufferAttribute;
  private next = 0; private count: number;
  constructor(scene: THREE.Scene, count = 220) {
    this.count = count;
    const geo = new THREE.PlaneGeometry(1, 1);
    this.alpha = new THREE.InstancedBufferAttribute(new Float32Array(count), 1);
    this.uvo = new THREE.InstancedBufferAttribute(new Float32Array(count * 2), 2);
    geo.setAttribute("aAlpha", this.alpha);
    geo.setAttribute("aUvo", this.uvo);
    const mat = new THREE.MeshLambertMaterial({ map: atlasTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nattribute float aAlpha; attribute vec2 aUvo; varying float vAlpha;")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_MAP\nvMapUv = uv*0.5 + aUvo;\n#endif\nvAlpha = aAlpha;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vAlpha;")
        .replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.a *= vAlpha;");
    };
    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.born = new Float32Array(count).fill(-999);
    tmpM.makeScale(0, 0, 0);
    for (let i = 0; i < count; i++) this.mesh.setMatrixAt(i, tmpM);
    scene.add(this.mesh);
  }
  add(x: number, y: number, z: number, nx: number, ny: number, nz: number, color: THREE.Color, size: number, now: number) {
    const i = this.next; this.next = (this.next + 1) % this.count;
    tmpV.set(nx, ny, nz);
    tmpQ.setFromUnitVectors(UP, tmpV);
    const spin = new THREE.Quaternion().setFromAxisAngle(UP, Math.random() * Math.PI * 2);
    tmpQ.multiply(spin);
    tmpS.set(size, size, 1);
    tmpM.compose(new THREE.Vector3(x + nx * 0.012, y + ny * 0.012, z + nz * 0.012), tmpQ, tmpS);
    this.mesh.setMatrixAt(i, tmpM);
    this.mesh.setColorAt(i, color);
    const k = Math.floor(Math.random() * 4);
    this.uvo.setXY(i, (k % 2) * 0.5, k < 2 ? 0.5 : 0);
    this.uvo.needsUpdate = true;
    this.born[i] = now;
    this.alpha.setX(i, 1);
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
  update(now: number) {
    let dirty = false;
    for (let i = 0; i < this.count; i++) {
      const age = now - this.born[i]!;
      if (age < 0 || age > DECAL_SECONDS + 0.1) {
        if (this.alpha.getX(i) !== 0) { this.alpha.setX(i, 0); dirty = true; }
        continue;
      }
      const a = age > DECAL_SECONDS - 0.8 ? Math.max(0, (DECAL_SECONDS - age) / 0.8) : 1;
      if (Math.abs(this.alpha.getX(i) - a) > 0.01) { this.alpha.setX(i, a); dirty = true; }
    }
    if (dirty) this.alpha.needsUpdate = true;
  }
  dispose() { this.mesh.geometry.dispose(); (this.mesh.material as THREE.Material).dispose(); this.mesh.removeFromParent(); }
}

export class Particles {
  points: THREE.Points;
  private pos: Float32Array; private vel: Float32Array; private life: Float32Array; private col: Float32Array;
  private next = 0;
  constructor(scene: THREE.Scene, private n = 500) {
    this.pos = new Float32Array(n * 3).fill(-999);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.col = new Float32Array(n * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(this.col, 3));
    const m = new THREE.PointsMaterial({ size: 0.07, vertexColors: true, sizeAttenuation: true });
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }
  burst(x: number, y: number, z: number, nx: number, ny: number, nz: number, c: THREE.Color, count = 10, speed = 3) {
    for (let k = 0; k < count; k++) {
      const i = this.next; this.next = (this.next + 1) % this.n;
      this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
      const s = speed * (0.4 + Math.random());
      this.vel[i * 3] = (nx + (Math.random() - 0.5) * 1.6) * s;
      this.vel[i * 3 + 1] = (ny + Math.random() * 0.8) * s;
      this.vel[i * 3 + 2] = (nz + (Math.random() - 0.5) * 1.6) * s;
      this.life[i] = 0.35 + Math.random() * 0.3;
      this.col[i * 3] = c.r; this.col[i * 3 + 1] = c.g; this.col[i * 3 + 2] = c.b;
    }
  }
  update(dt: number) {
    let any = false;
    for (let i = 0; i < this.n; i++) {
      if (this.life[i]! <= 0) continue;
      any = true;
      this.life[i]! -= dt;
      if (this.life[i]! <= 0) { this.pos[i * 3 + 1] = -999; continue; }
      this.vel[i * 3 + 1]! -= 12 * dt;
      this.pos[i * 3]! += this.vel[i * 3]! * dt; this.pos[i * 3 + 1]! += this.vel[i * 3 + 1]! * dt; this.pos[i * 3 + 2]! += this.vel[i * 3 + 2]! * dt;
    }
    if (any) { this.points.geometry.attributes["position"]!.needsUpdate = true; this.points.geometry.attributes["color"]!.needsUpdate = true; }
  }
  dispose() { this.points.geometry.dispose(); (this.points.material as THREE.Material).dispose(); this.points.removeFromParent(); }
}

export interface Ball { active: boolean; x: number; y: number; z: number; vx: number; vy: number; vz: number; owner: number; team: number; weapon: string; age: number; px: number; py: number; pz: number }

export class BallRenderer {
  mesh: THREE.InstancedMesh;
  constructor(scene: THREE.Scene, private max: number) {
    const g = new THREE.IcosahedronGeometry(0.042, 1);
    const m = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    this.mesh = new THREE.InstancedMesh(g, m, max);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    scene.add(this.mesh);
  }
  draw(balls: Ball[], colors: THREE.Color[]) {
    let k = 0;
    for (const b of balls) {
      if (!b.active) continue;
      tmpM.makeTranslation(b.x, b.y, b.z);
      this.mesh.setMatrixAt(k, tmpM);
      this.mesh.setColorAt(k, colors[b.team]!);
      if (++k >= this.max) break;
    }
    this.mesh.count = k;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
  dispose() { this.mesh.geometry.dispose(); (this.mesh.material as THREE.Material).dispose(); this.mesh.removeFromParent(); }
}
