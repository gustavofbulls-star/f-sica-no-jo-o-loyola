// First-person arms + paintball marker, rendered in a separate pass so it never clips into walls.
import * as THREE from "three";
import { weaponModel } from "./models";
import type { WeaponId } from "./weapons";

export class ViewModel {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(62, 1, 0.01, 10);
  private rig = new THREE.Group();
  private holder = new THREE.Group();
  private guns = new Map<WeaponId, THREE.Group>();
  private cur: WeaponId = "pistol";
  private armR: THREE.Group; private armL: THREE.Group;
  private kick = 0; private bobT = 0; private swing = 0; private swingHeavy = false;
  private sway = new THREE.Vector2();

  constructor(teamColor: string) {
    this.scene.add(new THREE.HemisphereLight("#ffffff", "#555", 1.6));
    const d = new THREE.DirectionalLight("#fff", 1.3); d.position.set(1, 2, 1); this.scene.add(d);
    this.scene.add(this.camera);
    this.camera.add(this.rig);
    this.rig.add(this.holder);
    for (const id of ["knife", "pistol", "rifle", "sniper"] as WeaponId[]) {
      const g = weaponModel(id, 1);
      g.visible = false;
      this.holder.add(g);
      this.guns.set(id, g);
    }
    const sleeve = new THREE.MeshLambertMaterial({ color: teamColor });
    const glove = new THREE.MeshLambertMaterial({ color: "#1d1f24" });
    const mkArm = () => {
      const a = new THREE.Group();
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.32), sleeve); s.position.z = 0.16; a.add(s);
      const hnd = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.08), glove); hnd.position.z = -0.02; a.add(hnd);
      this.rig.add(a);
      return a;
    };
    this.armR = mkArm(); this.armL = mkArm();
    this.set("pistol");
  }

  set(id: WeaponId) {
    this.cur = id;
    for (const [k, g] of this.guns) g.visible = k === id;
  }

  fire() { this.kick = 1; }
  slash(heavy: boolean) { this.swing = 1; this.swingHeavy = heavy; }

  update(dt: number, opts: { speed: number; onGround: boolean; reload: number; reloadTotal: number; switchT: number; aiming: boolean; crouch: number; lookDX: number; lookDY: number }) {
    const id = this.cur;
    this.bobT += dt * (opts.onGround ? opts.speed * 1.9 : 0);
    const amp = Math.min(1, opts.speed / 5) * (opts.aiming ? 0.25 : 1);
    this.kick = Math.max(0, this.kick - dt * 9);
    this.swing = Math.max(0, this.swing - dt * (this.swingHeavy ? 2.2 : 3.6));
    this.sway.x += (-opts.lookDX * 0.0009 - this.sway.x) * Math.min(1, dt * 10);
    this.sway.y += (opts.lookDY * 0.0009 - this.sway.y) * Math.min(1, dt * 10);
    const base = id === "knife" ? [0.17, -0.14, -0.36] : id === "pistol" ? [0.17, -0.19, -0.42] : id === "rifle" ? [0.19, -0.2, -0.52] : [0.19, -0.19, -0.56];
    let x = base[0]!, y = base[1]!, z = base[2]!;
    if (opts.aiming && id === "rifle") { x = 0.0; y = -0.115; z = -0.42; }
    x += Math.sin(this.bobT) * 0.012 * amp + this.sway.x;
    y += Math.abs(Math.cos(this.bobT)) * 0.012 * amp + this.sway.y - opts.crouch * 0.01;
    z += this.kick * 0.05;
    let rx = this.kick * 0.12, ry = 0, rz = 0;
    // reload dip
    if (opts.reload > 0 && opts.reloadTotal > 0) {
      const p = 1 - opts.reload / opts.reloadTotal;
      const s = Math.sin(Math.min(1, p) * Math.PI);
      y -= s * 0.09; rx -= s * 0.5; rz += s * 0.6;
    }
    if (opts.switchT > 0) { y -= opts.switchT * 0.5; rx -= opts.switchT * 1.4; }
    if (id === "knife" && this.swing > 0) {
      const s = Math.sin(this.swing * Math.PI);
      if (this.swingHeavy) { z -= s * 0.16; rx -= s * 0.4; }
      else { x -= s * 0.16; ry += s * 1.1; rz -= s * 0.5; }
    }
    this.holder.position.set(x, y, z);
    this.holder.rotation.set(rx, ry + (id === "knife" ? 0.25 : opts.aiming ? 0 : 0.05), rz);
    // arms follow the gun (right on the grip, left on the fore-grip)
    const grip = id === "knife" ? new THREE.Vector3(0, -0.01, 0.07) : id === "pistol" ? new THREE.Vector3(0, -0.06, 0.05) : new THREE.Vector3(0, -0.08, 0.04);
    const fore = id === "knife" ? null : id === "pistol" ? new THREE.Vector3(-0.025, -0.07, 0.02) : new THREE.Vector3(0, -0.06, -0.15);
    this.holder.updateMatrix();
    const gp = grip.clone().applyMatrix4(this.holder.matrix);
    this.armR.position.copy(gp);
    this.armR.lookAt(gp.x + 0.15, gp.y - 0.25, gp.z + 0.5);
    if (fore) {
      const fp = fore.applyMatrix4(this.holder.matrix);
      this.armL.visible = true;
      this.armL.position.copy(fp);
      this.armL.lookAt(fp.x - 0.25, fp.y - 0.25, fp.z + 0.5);
    } else this.armL.visible = false;
  }

  dispose() {
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) { m.geometry.dispose(); (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x.dispose()); }
    });
  }
}
