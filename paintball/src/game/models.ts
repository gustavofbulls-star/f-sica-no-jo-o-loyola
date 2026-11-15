// Characters (Quaternius "Ultimate Animated Character Pack", CC0) with skeletal animation,
// and the procedural paintball markers.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone as skClone } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { WeaponId } from "./weapons";

/** Seeds for character variety (kept as strings for compatibility with the match code). */
export const SKINS = ["a", "b", "c", "d", "e", "f", "h", "i", "k", "m"];
const FILES = ["casual_male", "casual_female", "casual2_male", "casual3_female"];
// vertex colour R channel encodes the material category baked by the converter
const CAT = { skin: 0, shirt: 1, pants: 2, belt: 3, face: 4, hair: 5 } as const;
const SKIN_TONES = ["#f2cfb0", "#e3b08a", "#c98d63", "#9a6343", "#f6dcc8", "#b57a52", "#6f4630"];
const HAIR = ["#1a120b", "#3a2312", "#6b4423", "#c9a056", "#0e0e0e", "#7b3a1d", "#2b1b10"];
const PANTS = ["#28344a", "#3a3a3d", "#4d4232", "#1f2b40", "#55606b"];
const UPPER = new Set(["Torso", "ShoulderL", "UpperArmL", "LowerArmL", "FistL", "FistL_end", "ShoulderR", "UpperArmR", "LowerArmR", "FistR", "FistR_end", "Neck", "Head", "Head_end"]);

export interface CharParts {
  root: THREE.Group; body: THREE.Group; gun: THREE.Group; mats: THREE.Material[];
  mixer: THREE.AnimationMixer; acts: Record<string, THREE.AnimationAction>;
  torso: THREE.Bone; head: THREE.Bone; fist: THREE.Bone; legs: [THREE.Bone, THREE.Bone][];
  st: { lower: string; upper: string; dead: boolean; fireK: number; hitK: number; lastFire: number; lastHp: number; skip: number };
  basePose?: { bone: THREE.Bone; rotation: THREE.Quaternion }[];
}

const hash = (s: string) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };

export class ModelLib {
  private bases: THREE.Object3D[] = [];
  private clips: Record<string, THREE.AnimationClip> = {};
  private shared: { dispose(): void }[] = [];
  private eye = new THREE.Vector3(0, 0.5, 0.45); // goggles position in head-bone space (computed at load)
  private headS = 1;
  private headW = 0.6;

  async load(base: string) {
    const loader = new GLTFLoader();
    const gl = await Promise.all(FILES.map((f) => loader.loadAsync(base + "chars2/" + f + ".glb")));
    this.bases = gl.map((g) => g.scene);
    // split every clip into a lower-body and an upper-body half so legs and arms animate independently
    for (const c of gl[0]!.animations) {
      const lo = c.tracks.filter((t) => !UPPER.has(t.name.split(".")[0]!) && !t.name.endsWith(".scale"));
      const up = c.tracks.filter((t) => UPPER.has(t.name.split(".")[0]!) && !t.name.endsWith(".scale"));
      this.clips[c.name + "_lo"] = new THREE.AnimationClip(c.name + "_lo", c.duration, lo);
      this.clips[c.name + "_up"] = new THREE.AnimationClip(c.name + "_up", c.duration, up);
    }
    // aiming: right arm + torso from the shooting pose, left arm either relaxed (pistol) or forward on the marker (rifles)
    const part = (name: string, out: string, keep: (b: string) => boolean) => {
      const c = gl[0]!.animations.find((x) => x.name === name)!;
      this.clips[out] = new THREE.AnimationClip(out, c.duration, c.tracks.filter((t) => keep(t.name.split(".")[0]!) && !t.name.endsWith(".scale")));
    };
    const leftArm = (b: string) => /L(_end)?$/.test(b) && UPPER.has(b);
    part("Shoot_OneHanded", "Aim_r", (b) => UPPER.has(b) && !leftArm(b));
    part("Punch", "Guard_l", leftArm);
    part("Idle", "Relax_l", leftArm);
    // goggles go over the eyes: find the eye vertices of the first model in head-bone space
    const s0 = this.bases[0]!; s0.updateMatrixWorld(true);
    const mesh = s0.getObjectByProperty("isSkinnedMesh", true) as THREE.SkinnedMesh;
    const head = s0.getObjectByName("Head")!;
    const pos = mesh.geometry.getAttribute("position");
    const hy = head.getWorldPosition(new THREE.Vector3()).y;
    const v = new THREE.Vector3();
    let top = hy;
    for (let i = 0; i < pos.count; i++) { mesh.getVertexPosition(i, v).applyMatrix4(mesh.matrixWorld); if (v.y > top) top = v.y; }
    const eyeY = hy + (top - hy) * 0.42;
    let fz = -9;
    for (let i = 0; i < pos.count; i++) { mesh.getVertexPosition(i, v).applyMatrix4(mesh.matrixWorld); if (Math.abs(v.y - eyeY) < 0.05 && Math.abs(v.x) < 0.12 && v.z > fz) fz = v.z; }
    this.eye.copy(head.worldToLocal(new THREE.Vector3(0, eyeY, fz)));
    this.headS = head.getWorldScale(new THREE.Vector3()).x;
    this.headW = (top - hy);
  }

  /** New character: shirt and goggles in team colours so teams read at a glance. */
  character(skin: string, teamColor: string, weapon: WeaponId, seed = ""): CharParts {
    const h = hash(skin + seed);
    const src = skClone(this.bases[h % this.bases.length]!) as THREE.Object3D;
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const tone = new THREE.Color(SKIN_TONES[(h >> 3) % SKIN_TONES.length]!), hair = new THREE.Color(HAIR[(h >> 6) % HAIR.length]!);
    const shirt = new THREE.Color(teamColor).offsetHSL(0, 0, ((h >> 9) % 5 - 2) * 0.025), pants = new THREE.Color(PANTS[(h >> 12) % PANTS.length]!);
    const belt = new THREE.Color("#1c1c1e"), face = new THREE.Color("#161616");
    const pal = [tone, shirt, pants, belt, face, hair, belt];
    let headB: THREE.Bone | null = null, torso: THREE.Bone | null = null, fist: THREE.Bone | null = null;
    src.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (m.isSkinnedMesh) {
        const g = m.geometry.clone();
        const c = g.getAttribute("color") as THREE.BufferAttribute;
        const out = new Float32Array(c.count * 3);
        for (let i = 0; i < c.count; i++) { const p = pal[Math.min(6, Math.round(c.getX(i) * 10))]!; out[i * 3] = p.r; out[i * 3 + 1] = p.g; out[i * 3 + 2] = p.b; }
        g.setAttribute("color", new THREE.BufferAttribute(out, 3));
        m.geometry = g; m.material = mat; m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false;
      }
      if ((o as THREE.Bone).isBone) { if (o.name === "Head") headB = o as THREE.Bone; else if (o.name === "Torso") torso = o as THREE.Bone; else if (o.name === "FistR") fist = o as THREE.Bone; }
    });
    // paintball goggles (team-coloured frame, dark lens) on the head bone
    const frameM = new THREE.MeshLambertMaterial({ color: teamColor });
    const lensM = new THREE.MeshLambertMaterial({ color: "#121418", emissive: teamColor, emissiveIntensity: 0.25 });
    const gog = new THREE.Group();
    const fr = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.06), frameM); gog.add(fr);
    const ln = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.085, 0.02), lensM); ln.position.z = 0.032; gog.add(ln);
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.018, 4, 14), frameM); strap.rotation.x = Math.PI / 2; strap.scale.set(1, 1.05, 1); strap.position.z = -0.17; gog.add(strap);
    gog.scale.setScalar((this.headW / 0.6) / this.headS);
    gog.position.copy(this.eye);
    gog.position.z += 0.005;
    headB!.add(gog);
    const gun = new THREE.Group();
    const body = new THREE.Group(); body.add(src);
    const root = new THREE.Group(); root.add(body); root.add(gun);
    const mixer = new THREE.AnimationMixer(src);
    const acts: Record<string, THREE.AnimationAction> = {};
    for (const k of Object.keys(this.clips)) { const a = mixer.clipAction(this.clips[k]!); a.enabled = true; a.setEffectiveWeight(0); a.play(); acts[k] = a; }
    void weapon;
    const B = (n: string) => src.getObjectByName(n) as THREE.Bone;
    const legs: [THREE.Bone, THREE.Bone][] = [[B("UpperLegL"), B("LowerLegL")], [B("UpperLegR"), B("LowerLegR")]];
    return { root, body, gun, mats: [mat, frameM, lensM], mixer, acts, torso: torso!, head: headB!, fist: fist!, legs, st: { lower: "", upper: "", dead: false, fireK: 0, hitK: 0, lastFire: 0, lastHp: 100, skip: 0 } };
  }

  dispose() { for (const s of this.shared) s.dispose(); }
}

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _ax = new THREE.Vector3(), _v = new THREE.Vector3();
/** Rotate a bone around a world-space axis (after the mixer has posed it). */
function rotBoneWorld(b: THREE.Object3D, axis: THREE.Vector3, ang: number) {
  b.parent!.getWorldQuaternion(_q2);
  _ax.copy(axis).applyQuaternion(_q.copy(_q2).invert());
  b.quaternion.premultiply(_q.setFromAxisAngle(_ax, ang));
}

export interface AnimInput { pistol: boolean; speed: number; crouch: number; pitch: number; yaw: number; alive: boolean; deadT: number; knife: boolean; fireCd: number; hp: number; reload: boolean; onGround: boolean }

/** Drive one character: lower body from movement, upper body from the weapon, plus procedural aim. */
export function animateChar(m: CharParts, s: AnimInput, dt: number, far: boolean) {
  const st = m.st, A = m.acts;
  // Restore only the procedural offsets before mixer blending; otherwise untracked rotations accumulate.
  if (!m.basePose) m.basePose = [m.torso, ...m.legs.flat()].map(bone => ({ bone, rotation: bone.quaternion.clone() }));
  for (const pose of m.basePose) pose.bone.quaternion.copy(pose.rotation);
  dt = Math.max(0, Math.min(0.1, dt));
  const LO = (k: string) => k.endsWith("_lo"), UP = (k: string) => !k.endsWith("_lo");
  const fadeSet = (grp: (k: string) => boolean, want: string[], rate: number) => {
    const f = Math.min(1, dt * rate);
    for (const k in A) if (grp(k)) {
      const a = A[k]!, w = a.getEffectiveWeight(), target = want.includes(k) ? 1 : 0;
      const nw = w + (target - w) * f;
      a.setEffectiveWeight(nw < 0.01 && target === 0 ? 0 : nw);
    }
  };
  if (!s.alive) {
    if (!st.dead) {
      st.dead = true;
      for (const k of ["RecieveHit_lo", "RecieveHit_up"]) { const a = A[k]!; a.reset(); a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; a.play(); }
    }
    fadeSet(LO, ["RecieveHit_lo"], 14); fadeSet(UP, ["RecieveHit_up"], 14);
    m.mixer.update(dt);
    // fall backwards
    const t = Math.min(1, s.deadT / 0.5), e = t * t * (3 - 2 * t);
    m.body.rotation.set(e * 1.45, s.yaw + Math.PI, 0, "YXZ");
    m.body.position.y = -e * 0.1;
    return;
  }
  if (st.dead) { st.dead = false; for (const k of ["RecieveHit_lo", "RecieveHit_up"]) { A[k]!.setLoop(THREE.LoopRepeat, Infinity); A[k]!.clampWhenFinished = false; } }
  m.body.rotation.set(0, s.yaw + Math.PI, 0, "YXZ");
  // throttle far-away characters (half rate)
  if (far) { st.skip ^= 1; if (st.skip) return; dt *= 2; }
  // lower body
  const lower = s.speed > 0.4 ? "Walk_lo" : "Idle_lo";
  st.lower = lower;
  const walk = A["Walk_lo"]!; walk.timeScale = Math.min(2.6, Math.max(0.7, s.speed / 1.5));
  fadeSet(LO, [lower], 10);
  // upper body: weapon hold / knife / hit flinch
  let upper: string[] = s.knife ? ["Idle_up"] : s.pistol ? ["Aim_r", "Relax_l"] : ["Aim_r", "Guard_l"];
  if (s.knife && s.fireCd > 0.15) upper = ["Punch_up"];
  if (s.hp < st.lastHp - 0.5) { st.hitK = 1; A["RecieveHit_up"]!.reset().play(); }
  st.lastHp = s.hp;
  st.hitK = Math.max(0, st.hitK - dt * 2.2);
  if (st.hitK > 0.4) upper = ["RecieveHit_up"];
  const aim = A["Aim_r"]!; aim.timeScale = 0; aim.time = 0.22;
  const grd = A["Guard_l"]!; grd.timeScale = 0; grd.time = 0;
  if (upper[0] === "Punch_up" && st.upper !== "Punch_up") A["Punch_up"]!.reset().play();
  st.upper = upper[0]!;
  fadeSet(UP, upper, 12);
  m.mixer.update(dt);
  // procedural: aim pitch through the torso, recoil, reload dip, crouch lean
  for (const pose of m.basePose) pose.rotation.copy(pose.bone.quaternion);
  if (s.fireCd > st.lastFire + 0.01 && !s.knife) st.fireK = 1;
  st.lastFire = s.fireCd;
  st.fireK = Math.max(0, st.fireK - dt * 9);
  m.root.updateMatrixWorld(true);
  _v.set(Math.cos(s.yaw), 0, -Math.sin(s.yaw)); // character's right axis in world space
  // crouch: bend hips/knees (world-axis rotations, independent of the rig's local axes) and drop the body
  const c = s.crouch;
  if (c > 0.01) {
    m.body.position.y = -c * 0.3;
    for (const [up, lo] of m.legs) { rotBoneWorld(up, _v, c * 1.25); up.updateMatrixWorld(true); rotBoneWorld(lo, _v, -c * 2.1); }
  } else m.body.position.y = 0;
  rotBoneWorld(m.torso, _v, -Math.max(-1.2, Math.min(1.2, s.pitch)) * 0.65 + st.fireK * 0.12 - (s.reload ? 0.25 : 0) + c * 0.25);
  m.torso.updateMatrixWorld(true);
}

/** Put the bot's marker in its right fist, pointing where the bot aims. */
export function placeGun(m: CharParts, yaw: number, pitch: number, knife: boolean) {
  m.fist.getWorldPosition(_v);
  m.gun.parent!.worldToLocal(_v);
  m.gun.position.copy(_v);
  m.gun.rotation.set(knife ? pitch - 0.9 : pitch, yaw, 0, "YXZ");
}

/** Procedural paintball markers (first-person viewmodel and the bots' guns). detail: 0 low, 1 high */
export function weaponModel(id: WeaponId, detail = 1): THREE.Group {
  const g = new THREE.Group();
  const seg = detail ? 14 : 6;
  const M = (c: string, e = 0) => new THREE.MeshLambertMaterial({ color: c, emissive: e ? c : "#000", emissiveIntensity: e });
  const body = M("#2a2d33"), metal = M("#8c949c"), accent = M("#e8452c"), grip = M("#151515"), hopperM = M("#f2c230");
  const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); g.add(b); return b; };
  const cyl = (r: number, len: number, m: THREE.Material, x: number, y: number, z: number, axis: "z" | "y" = "z") => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m); if (axis === "z") c.rotation.x = Math.PI / 2; c.position.set(x, y, z); g.add(c); return c; };
  if (id === "knife") {
    const blade = new THREE.Shape();
    blade.moveTo(0, 0); blade.lineTo(0.2, 0.012); blade.lineTo(0.235, 0.0); blade.lineTo(0.2, -0.022); blade.lineTo(0, -0.026);
    const bg = new THREE.ExtrudeGeometry(blade, { depth: 0.004, bevelEnabled: false });
    const bm = new THREE.Mesh(bg, M("#c9d0d6"));
    bm.rotation.y = -Math.PI / 2; bm.position.set(0.002, 0.012, -0.0);
    g.add(bm);
    box(0.026, 0.034, 0.12, grip, 0, 0, 0.065);
    box(0.05, 0.012, 0.016, metal, 0, 0, 0.004);
    return g;
  }
  if (id === "pistol") {
    box(0.04, 0.05, 0.2, body, 0, 0.03, -0.02);
    cyl(0.011, 0.09, metal, 0, 0.035, -0.16);
    const gr = box(0.034, 0.11, 0.05, grip, 0, -0.04, 0.05); gr.rotation.x = -0.25;
    box(0.042, 0.012, 0.06, accent, 0, 0.062, -0.03);
    box(0.012, 0.03, 0.03, metal, 0, -0.005, 0.0);
    return g;
  }
  if (id === "rifle") {
    box(0.05, 0.07, 0.34, body, 0, 0.0, -0.05);
    cyl(0.014, 0.3, metal, 0, 0.01, -0.36);
    cyl(0.02, 0.06, accent, 0, 0.01, -0.24);
    const gr = box(0.036, 0.1, 0.045, grip, 0, -0.07, 0.04); gr.rotation.x = -0.25;
    box(0.032, 0.08, 0.04, grip, 0, -0.06, -0.14);
    box(0.045, 0.06, 0.18, grip, 0, -0.005, 0.2);
    // hopper (paintball loader)
    const hop = new THREE.Mesh(new THREE.SphereGeometry(0.042, seg, detail ? 10 : 5), hopperM);
    hop.scale.set(0.75, 0.9, 1.2); hop.position.set(0, 0.075, -0.04); g.add(hop);
    cyl(0.016, 0.05, body, 0, 0.05, -0.04, "y");
    // air tank
    cyl(0.03, 0.17, metal, 0, -0.06, 0.2);
    box(0.016, 0.02, 0.06, accent, 0, 0.045, 0.08);
    return g;
  }
  // sniper
  box(0.05, 0.065, 0.42, body, 0, 0, -0.04);
  cyl(0.013, 0.46, metal, 0, 0.012, -0.47);
  cyl(0.024, 0.26, grip, 0, 0.075, -0.06);
  cyl(0.03, 0.03, grip, 0, 0.075, -0.2);
  cyl(0.03, 0.03, grip, 0, 0.075, 0.07);
  const lens = cyl(0.018, 0.004, M("#1d4c5e", 0.25), 0, 0.075, 0.087); void lens;
  const gr = box(0.036, 0.1, 0.045, grip, 0, -0.07, 0.06); gr.rotation.x = -0.25;
  box(0.05, 0.08, 0.22, M("#3b4b2e"), 0, -0.01, 0.25);
  cyl(0.026, 0.2, metal, 0, -0.065, -0.12);
  box(0.02, 0.02, 0.05, accent, 0, 0.04, 0.14);
  return g;
}
