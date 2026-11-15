// Builds the visual replica of the school surface from the baked map data.
// Everything static is merged into a handful of chunked meshes (few draw calls).
import * as THREE from "three";
import type { MapData } from "./mapData";
import { texArrays } from "./mapData";
import { BASES, BUNKERS, TEAM_INFO } from "./layout";

const CHUNK = 24;

function noiseTexture(size = 256, lo = 0.84, hi = 1.0) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const img = g.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = lo + Math.random() * (hi - lo);
    const k = Math.round(v * 255);
    img.data[i * 4] = k; img.data[i * 4 + 1] = k; img.data[i * 4 + 2] = k; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // soft blotches
  for (let i = 0; i < 40; i++) {
    g.fillStyle = `rgba(${Math.random() < 0.5 ? "0,0,0" : "255,255,255"},${0.01 + Math.random() * 0.02})`;
    g.beginPath(); g.arc(Math.random() * size, Math.random() * size, 6 + Math.random() * 30, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function grassTexture() {
  const s = 256, c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  g.fillStyle = "#5d8a3c"; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 5000; i++) {
    const v = Math.random();
    g.fillStyle = v < 0.5 ? `rgba(40,80,30,0.35)` : `rgba(130,170,80,0.3)`;
    g.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 2, 2 + Math.random() * 4);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(60, 40);
  return t;
}

function netTexture() {
  const s = 128, c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, s, s);
  g.strokeStyle = "rgba(20,20,20,0.95)"; g.lineWidth = 3;
  for (let i = 0; i <= s; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, s); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(s, i); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

interface ChunkBuf { pos: number[]; nor: number[]; uv: number[]; col: number[]; idx: number[] }

export interface ArenaVisuals {
  group: THREE.Group;
  sun: THREE.DirectionalLight;
  portals: THREE.Object3D[];
  update(t: number): void;
  dispose(): void;
}

export async function buildArena(map: MapData, scene: THREE.Scene, quality: "baixa" | "media" | "alta", bunkers = true): Promise<ArenaVisuals> {
  const H = map.header;
  const group = new THREE.Group();
  group.name = "pb-arena";
  scene.add(group);
  const disposables: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x);

  // ---------- lights / sky ----------
  scene.background = new THREE.Color("#9cc7ea");
  scene.fog = new THREE.Fog("#a9cbe6", 70, 175);
  const hemi = new THREE.HemisphereLight("#eaf3ff", "#a89c88", 1.35);
  group.add(hemi);
  const sun = new THREE.DirectionalLight("#fff1d8", 1.55);
  sun.position.set(70, 85, 55);
  sun.target.position.set(45, 0, 20);
  group.add(sun, sun.target);
  if (quality !== "baixa") {
    sun.castShadow = true;
    const S = quality === "alta" ? 4096 : 2048;
    sun.shadow.mapSize.set(S, S);
    const cam = sun.shadow.camera;
    cam.left = -75; cam.right = 75; cam.top = 50; cam.bottom = -50; cam.near = 20; cam.far = 230;
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04;
    cam.updateProjectionMatrix();
  }

  // ---------- architecture boxes ----------
  const archMat = keep(new THREE.MeshLambertMaterial({ vertexColors: true, map: keep(noiseTexture()) }));
  const pal = H.palette.map((h) => new THREE.Color(h));
  const chunks = new Map<string, ChunkBuf>();
  const getChunk = (x: number, z: number) => {
    const k = Math.floor(x / CHUNK) + "," + Math.floor(z / CHUNK);
    let c = chunks.get(k);
    if (!c) { c = { pos: [], nor: [], uv: [], col: [], idx: [] }; chunks.set(k, c); }
    return c;
  };
  const B = map.boxes;
  const UVS = 1 / 1.6;
  for (let i = 0; i < B.length; i += 7) {
    const x0 = B[i]!, y0 = B[i + 1]!, z0 = B[i + 2]!, x1 = B[i + 3]!, y1 = B[i + 4]!, z1 = B[i + 5]!;
    const col = pal[B[i + 6]!] ?? pal[0]!;
    const c = getChunk((x0 + x1) / 2, (z0 + z1) / 2);
    const face = (ax: number, ay: number, az: number, bx: number, by: number, bz: number, cx: number, cy: number, cz: number, dx: number, dy: number, dz: number, nx: number, ny: number, nz: number, shade: number) => {
      const b = c.pos.length / 3;
      c.pos.push(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz);
      for (let k = 0; k < 4; k++) { c.nor.push(nx, ny, nz); c.col.push(col.r * shade, col.g * shade, col.b * shade); }
      // planar UVs in world space
      const uvOf = (x: number, y: number, z: number) => (nx !== 0 ? [z * UVS, y * UVS] : ny !== 0 ? [x * UVS, z * UVS] : [x * UVS, y * UVS]);
      c.uv.push(...uvOf(ax, ay, az), ...uvOf(bx, by, bz), ...uvOf(cx, cy, cz), ...uvOf(dx, dy, dz));
      c.idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    };
    // +Y top
    face(x0, y1, z1, x1, y1, z1, x1, y1, z0, x0, y1, z0, 0, 1, 0, 1);
    if (y0 > 0.02) face(x0, y0, z0, x1, y0, z0, x1, y0, z1, x0, y0, z1, 0, -1, 0, 1);
    face(x1, y0, z1, x1, y0, z0, x1, y1, z0, x1, y1, z1, 1, 0, 0, 1); // +X
    face(x0, y0, z0, x0, y0, z1, x0, y1, z1, x0, y1, z0, -1, 0, 0, 1); // -X
    face(x0, y0, z1, x1, y0, z1, x1, y1, z1, x0, y1, z1, 0, 0, 1, 1); // +Z
    face(x1, y0, z0, x0, y0, z0, x0, y1, z0, x1, y1, z0, 0, 0, -1, 1); // -Z
  }
  const shadows = quality !== "baixa";
  for (const c of chunks.values()) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(c.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(c.nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(c.uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(c.col, 3));
    g.setIndex(c.idx.length > 65535 ? new THREE.Uint32BufferAttribute(c.idx, 1) : new THREE.Uint16BufferAttribute(c.idx, 1));
    g.computeBoundingSphere();
    const m = new THREE.Mesh(keep(g), archMat);
    m.castShadow = shadows; m.receiveShadow = shadows;
    m.matrixAutoUpdate = false;
    group.add(m);
  }

  // ---------- props (desks, chairs, lab equipment...) ----------
  {
    const [bx0, bz0, bx1, bz1] = H.bounds, [qy0, qy1] = H.yq;
    const q = map.ppos, n = q.length / 3;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = bx0 + (q[i * 3]! / 65535) * (bx1 - bx0);
      pos[i * 3 + 1] = qy0 + (q[i * 3 + 1]! / 65535) * (qy1 - qy0);
      pos[i * 3 + 2] = bz0 + (q[i * 3 + 2]! / 65535) * (bz1 - bz0);
    }
    const pc = H.pcolors.map((c) => new THREE.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace));
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const c = pc[map.pcol[i]!] ?? pc[0]!; col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    const posAttr = new THREE.BufferAttribute(pos, 3), colAttr = new THREE.BufferAttribute(col, 3);
    const idx = map.pidx;
    const lists = new Map<string, number[]>();
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t]!;
      const k = Math.floor(pos[a * 3]! / CHUNK) + "," + Math.floor(pos[a * 3 + 2]! / CHUNK);
      let l = lists.get(k);
      if (!l) lists.set(k, (l = []));
      l.push(a, idx[t + 1]!, idx[t + 2]!);
    }
    const propMat = keep(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
    for (const [k, l] of lists) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", posAttr);
      g.setAttribute("color", colAttr);
      g.setIndex(new THREE.Uint32BufferAttribute(l, 1));
      const [cx, cz] = k.split(",").map(Number) as [number, number];
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3((cx + 0.5) * CHUNK, 3, (cz + 0.5) * CHUNK), CHUNK * 0.75 + 6);
      const m = new THREE.Mesh(keep(g), propMat);
      m.castShadow = shadows; m.receiveShadow = shadows; m.matrixAutoUpdate = false;
      group.add(m);
    }
  }

  // ---------- textured signs, boards, floors ----------
  {
    const loader = new THREE.TextureLoader();
    const byTex = new Map<number, typeof H.texMeshes>();
    for (const m of H.texMeshes) { const l = byTex.get(m.t) ?? []; l.push(m); byTex.set(m.t, l); }
    for (const [t, list] of byTex) {
      const tex = keep(loader.load(map.base + "tex/" + H.tex[t]));
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const groupsByMat = new Map<string, typeof list>();
      for (const m of list) { const k = `${m.basic}|${m.alpha}|${m.ds}|${m.rep.join(",")}|${m.c.join(",")}`; const l = groupsByMat.get(k) ?? []; l.push(m); groupsByMat.set(k, l); }
      for (const ms of groupsByMat.values()) {
        const m0 = ms[0]!;
        const P: number[] = [], U: number[] = [];
        for (const m of ms) { const a = texArrays(map, m); P.push(...a.pos); U.push(...a.uv); }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
        g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
        g.computeVertexNormals();
        let mt = tex;
        if (m0.rep[0] !== 1 || m0.rep[1] !== 1 || m0.rep[4]) {
          mt = keep(tex.clone());
          mt.wrapS = mt.wrapT = THREE.RepeatWrapping;
          mt.repeat.set(m0.rep[0]!, m0.rep[1]!); mt.offset.set(m0.rep[2]!, m0.rep[3]!);
          // clones share the image source, which uploads once the loader finishes
        }
        const color = new THREE.Color(m0.c[0], m0.c[1], m0.c[2]);
        const opts = { map: mt, color, transparent: m0.alpha, alphaTest: m0.alpha ? 0.3 : 0, side: m0.ds ? THREE.DoubleSide : THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
        const mat = keep(m0.basic ? new THREE.MeshBasicMaterial(opts) : new THREE.MeshLambertMaterial(opts));
        const mesh = new THREE.Mesh(keep(g), mat);
        mesh.receiveShadow = shadows; mesh.matrixAutoUpdate = false;
        group.add(mesh);
      }
    }
  }

  // ---------- ground, fence ----------
  {
    const gt = keep(grassTexture());
    const ground = new THREE.Mesh(keep(new THREE.PlaneGeometry(260, 180)), keep(new THREE.MeshLambertMaterial({ map: gt })));
    ground.rotation.x = -Math.PI / 2; ground.position.set(45, -0.02, 20);
    ground.receiveShadow = shadows; ground.matrixAutoUpdate = true;
    group.add(ground);
    // sidewalk ring around the building
    const walk = new THREE.Mesh(keep(new THREE.PlaneGeometry(H.bounds[2] - H.bounds[0], H.bounds[3] - H.bounds[1])), keep(new THREE.MeshLambertMaterial({ color: "#b9b2a4", map: keep(noiseTexture(128, 0.8, 1)) })));
    walk.rotation.x = -Math.PI / 2; walk.position.set((H.bounds[0] + H.bounds[2]) / 2, -0.01, (H.bounds[1] + H.bounds[3]) / 2);
    walk.receiveShadow = shadows;
    group.add(walk);
    const [x0, z0, x1, z1] = H.bounds, hh = 6;
    const nt = keep(netTexture());
    const netMat = keep(new THREE.MeshLambertMaterial({ map: nt, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, color: "#333" }));
    const sides: [number, number, number, number][] = [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]];
    const postGeo = keep(new THREE.CylinderGeometry(0.07, 0.07, hh, 6));
    const postMat = keep(new THREE.MeshLambertMaterial({ color: "#2b2b2b" }));
    const posts: THREE.Matrix4[] = [];
    for (const [ax, az, bx, bz] of sides) {
      const len = Math.hypot(bx - ax, bz - az);
      const t2 = nt.clone(); t2.repeat.set(len / 1.2, hh / 1.2); t2.needsUpdate = true; keep(t2);
      const mat = netMat.clone(); mat.map = t2; keep(mat);
      const p = new THREE.Mesh(keep(new THREE.PlaneGeometry(len, hh)), mat);
      p.position.set((ax + bx) / 2, hh / 2, (az + bz) / 2);
      p.rotation.y = -Math.atan2(bz - az, bx - ax);
      group.add(p);
      for (let s = 0; s <= len; s += 6) posts.push(new THREE.Matrix4().makeTranslation(ax + ((bx - ax) * s) / len, hh / 2, az + ((bz - az) * s) / len));
    }
    const pm = new THREE.InstancedMesh(postGeo, postMat, posts.length);
    posts.forEach((m, i) => pm.setMatrixAt(i, m));
    group.add(pm);
  }

  // ---------- bunkers ----------
  {
    const mats = new Map<string, THREE.Material>();
    const matOf = (c: string) => { let m = mats.get(c); if (!m) { m = keep(new THREE.MeshLambertMaterial({ color: c })); mats.set(c, m); } return m; };
    const canGeo = keep(new THREE.CylinderGeometry(0.6, 0.6, 1.5, 14));
    const boxGeo = keep(new THREE.BoxGeometry(1, 1, 1));
    const doritoGeo = keep(new THREE.ConeGeometry(0.85, 1.35, 3));
    const stripeMat = keep(new THREE.MeshLambertMaterial({ color: "#f4f4f4" }));
    for (const k of bunkers ? BUNKERS : []) {
      let m: THREE.Mesh;
      if (k.kind === "can") { m = new THREE.Mesh(canGeo, matOf(k.color)); m.position.set(k.x, 0.75, k.z); }
      else if (k.kind === "dorito") { m = new THREE.Mesh(doritoGeo, matOf(k.color)); m.position.set(k.x, 0.675, k.z); m.rotation.y = k.x * 0.7; }
      else { m = new THREE.Mesh(boxGeo, matOf(k.color)); m.scale.set(k.hx * 2, k.h, k.hz * 2); m.position.set(k.x, k.h / 2, k.z); }
      m.castShadow = shadows; m.receiveShadow = shadows;
      group.add(m);
      const band = new THREE.Mesh(boxGeo, stripeMat);
      band.scale.set(k.hx * 2 + 0.02, 0.12, k.hz * 2 + 0.02);
      band.position.set(k.x, k.h * 0.62, k.z);
      if (k.kind !== "dorito") group.add(band);
    }
  }

  // ---------- bases: ammo boxes, exit portals, banners ----------
  const portals: THREE.Object3D[] = [];
  const portalMats: THREE.ShaderMaterial[] = [];
  for (const b of BASES) {
    const info = TEAM_INFO[b.team];
    const y = b.floorY;
    // ammo crate
    const crate = new THREE.Group();
    const wood = keep(new THREE.MeshLambertMaterial({ color: "#7a5a32", map: keep(noiseTexture(64, 0.7, 1)) }));
    const box = new THREE.Mesh(keep(new THREE.BoxGeometry(0.9, 0.62, 0.9)), wood);
    box.position.y = 0.31; crate.add(box);
    const lid = new THREE.Mesh(keep(new THREE.BoxGeometry(0.94, 0.08, 0.94)), keep(new THREE.MeshLambertMaterial({ color: info.color })));
    lid.position.y = 0.66; crate.add(lid);
    const pods = new THREE.InstancedMesh(keep(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 8)), keep(new THREE.MeshLambertMaterial({ color: info.paint, emissive: info.paint, emissiveIntensity: 0.25 })), 9);
    for (let i = 0; i < 9; i++) pods.setMatrixAt(i, new THREE.Matrix4().makeTranslation(-0.25 + (i % 3) * 0.25, 0.83, -0.25 + Math.floor(i / 3) * 0.25));
    crate.add(pods);
    const signC = document.createElement("canvas"); signC.width = 256; signC.height = 96;
    const sg = signC.getContext("2d")!;
    sg.fillStyle = "#151515"; sg.fillRect(0, 0, 256, 96); sg.fillStyle = info.paint; sg.fillRect(0, 0, 256, 10); sg.fillRect(0, 86, 256, 10);
    sg.fillStyle = "#fff"; sg.font = "bold 34px Arial"; sg.textAlign = "center"; sg.fillText("MUNIÇÃO", 128, 48); sg.font = "bold 20px Arial"; sg.fillStyle = info.paint; sg.fillText("TINTA • " + info.name.toUpperCase(), 128, 76);
    const st = keep(new THREE.CanvasTexture(signC)); st.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(keep(new THREE.PlaneGeometry(0.8, 0.3)), keep(new THREE.MeshBasicMaterial({ map: st })));
    sign.position.set(0, 0.32, 0.456); crate.add(sign);
    const sign2 = sign.clone(); sign2.rotation.y = Math.PI; sign2.position.z = -0.456; crate.add(sign2);
    crate.position.set(b.ammo[0], y, b.ammo[1]);
    crate.rotation.y = b.ammo[2];
    crate.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = shadows; } });
    group.add(crate);

    // exit portal
    const portal = new THREE.Group();
    const ring = new THREE.Mesh(keep(new THREE.TorusGeometry(0.95, 0.09, 10, 40)), keep(new THREE.MeshLambertMaterial({ color: "#2b2f33", emissive: info.color, emissiveIntensity: 0.6 })));
    portal.add(ring);
    const pm = keep(new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uT: { value: 0 }, uC: { value: new THREE.Color(info.paint) } },
      vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",
      fragmentShader: "uniform float uT; uniform vec3 uC; varying vec2 vUv; void main(){ vec2 p=vUv*2.0-1.0; float r=length(p); if(r>1.0) discard; float a=atan(p.y,p.x); float s=sin(a*5.0+r*14.0-uT*4.0)*0.5+0.5; float glow=smoothstep(1.0,0.2,r); vec3 col=mix(uC*0.35,uC*1.6,s*glow)+vec3(0.9)*pow(1.0-r,6.0); gl_FragColor=vec4(col,0.55+0.4*glow); }",
    }));
    portalMats.push(pm);
    const disk = new THREE.Mesh(keep(new THREE.CircleGeometry(0.92, 40)), pm);
    portal.add(disk);
    const plate = new THREE.Mesh(keep(new THREE.PlaneGeometry(1.4, 0.32)), (() => {
      const c = document.createElement("canvas"); c.width = 384; c.height = 88;
      const g = c.getContext("2d")!; g.fillStyle = "#0e1a10"; g.fillRect(0, 0, 384, 88); g.strokeStyle = "#3dff7a"; g.lineWidth = 4; g.strokeRect(3, 3, 378, 82);
      g.fillStyle = "#3dff7a"; g.font = "bold 30px Arial"; g.textAlign = "center"; g.fillText("SAÍDA • LABORATÓRIO", 192, 40); g.font = "18px Arial"; g.fillStyle = "#cfe"; g.fillText("Pressione E para sair do paintball", 192, 70);
      const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace;
      return keep(new THREE.MeshBasicMaterial({ map: t }));
    })());
    plate.position.set(0, 1.3, 0.02);
    portal.add(plate);
    portal.position.set(b.portal[0], y + 1.15, b.portal[1]);
    portal.rotation.y = b.portal[2];
    group.add(portal);
    portals.push(portal);
    const light = new THREE.PointLight(info.paint, 1.2, 6, 2);
    light.position.set(b.portal[0] + Math.sin(b.portal[2]) * 0.8, y + 1.3, b.portal[1] + Math.cos(b.portal[2]) * 0.8);
    group.add(light);
  }

  return {
    group, sun, portals,
    update(t: number) { for (const m of portalMats) m.uniforms["uT"]!.value = t; },
    dispose() {
      scene.remove(group);
      for (const d of disposables) d.dispose();
      group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
      });
    },
  };
}
