// Shared state for the player and the bots (vitals, weapons, hitboxes).
import { WEAPONS, type WeaponId } from "./weapons";
import { MAX_ARMOR, MAX_HP, type HitZone } from "./rules";
import type { TeamId } from "../world/layout";
import type { CharParts } from "./models";

export interface WeaponState { id: WeaponId; mag: number; reserve: number }

export class Actor {
  hp = MAX_HP; armor = MAX_ARMOR;
  x = 0; y = 0; z = 0; vy = 0; vx = 0; vz = 0; onGround = true;
  yaw = 0; pitch = 0; crouch = 0;
  alive = true; respawnT = 0; protectT = 0; deadT = 0;
  weapons: WeaponState[] = [];
  cur = 0; prevWeapon = 0;
  fireCd = 0; reloadT = 0; switchT = 0; bloom = 0; heavy = false;
  kills = 0; deaths = 0; headshots = 0; score = 0;
  lastAttacker = -1; lastHitT = -99;
  stepT = 0;
  model: CharParts | null = null;
  constructor(public id: number, public name: string, public team: TeamId, public isPlayer: boolean, public skin = "a") {}

  get weapon(): WeaponState { return this.weapons[this.cur]!; }
  get def() { return WEAPONS[this.weapon.id]; }
  get eyeY() { return this.y + 1.62 - this.crouch * 0.55; }
  get height() { return 1.78 - this.crouch * 0.6; }

  giveLoadout(ids: WeaponId[]) {
    this.weapons = ids.map((id) => ({ id, mag: WEAPONS[id].mag, reserve: WEAPONS[id].reserve }));
    this.cur = 0; this.prevWeapon = 0;
  }
  refill() { for (const w of this.weapons) { w.mag = WEAPONS[w.id].mag; w.reserve = WEAPONS[w.id].reserve; } }

  canFire() { return this.alive && this.fireCd <= 0 && this.reloadT <= 0 && this.switchT <= 0 && (this.weapon.id === "knife" || this.weapon.mag > 0); }

  startReload(): boolean {
    const w = this.weapon, d = WEAPONS[w.id];
    if (w.id === "knife" || this.reloadT > 0 || w.mag >= d.mag || w.reserve <= 0) return false;
    this.reloadT = d.reload; return true;
  }
  finishReload() {
    const w = this.weapon, d = WEAPONS[w.id];
    const need = d.mag - w.mag, take = Math.min(need, w.reserve);
    w.mag += take; w.reserve -= take;
  }
  switchTo(i: number) {
    if (i === this.cur || i < 0 || i >= this.weapons.length) return false;
    this.prevWeapon = this.cur; this.cur = i; this.reloadT = 0; this.switchT = 0.45; this.bloom = 0; return true;
  }
  tick(dt: number) {
    this.fireCd = Math.max(0, this.fireCd - dt);
    this.switchT = Math.max(0, this.switchT - dt);
    this.protectT = Math.max(0, this.protectT - dt);
    if (this.reloadT > 0) { this.reloadT -= dt; if (this.reloadT <= 0) { this.reloadT = 0; this.finishReload(); } }
    this.bloom = Math.max(0, this.bloom - dt * (this.def.bloomMax > 0 ? 6 : 1));
  }

  /** Segment vs hitboxes (head sphere, body box, legs box). Returns t in [0,1] or -1. */
  hitTest(ax: number, ay: number, az: number, bx: number, by: number, bz: number, out: { zone: HitZone }): number {
    const crouchDrop = this.crouch * 0.55;
    const hx = this.x, hy = this.y + 1.46 - crouchDrop, hz = this.z;
    let best = -1;
    // head sphere r = 0.24 (stylised big-headed characters)
    {
      const dx = bx - ax, dy = by - ay, dz = bz - az;
      const fx = ax - hx, fy = ay - hy, fz = az - hz;
      const a = dx * dx + dy * dy + dz * dz, b = 2 * (fx * dx + fy * dy + fz * dz), c = fx * fx + fy * fy + fz * fz - 0.24 * 0.24;
      const disc = b * b - 4 * a * c;
      if (disc >= 0 && a > 0) { const t = (-b - Math.sqrt(disc)) / (2 * a); if (t >= 0 && t <= 1) { best = t; out.zone = "head"; } }
    }
    const boxT = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
      let tmin = 0, tmax = 1;
      const o = [ax, ay, az], d = [bx - ax, by - ay, bz - az], lo = [x0, y0, z0], hi = [x1, y1, z1];
      for (let k = 0; k < 3; k++) {
        if (Math.abs(d[k]!) < 1e-9) { if (o[k]! < lo[k]! || o[k]! > hi[k]!) return -1; continue; }
        let t1 = (lo[k]! - o[k]!) / d[k]!, t2 = (hi[k]! - o[k]!) / d[k]!;
        if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) return -1;
      }
      return tmin;
    };
    const bodyTop = this.y + 1.22 - crouchDrop, bodyBot = this.y + 0.62 - crouchDrop * 0.6;
    const tb = boxT(hx - 0.27, bodyBot, hz - 0.27, hx + 0.27, bodyTop, hz + 0.27);
    if (tb >= 0 && (best < 0 || tb < best)) { best = tb; out.zone = "body"; }
    const tl = boxT(hx - 0.22, this.y, hz - 0.22, hx + 0.22, bodyBot, hz + 0.22);
    if (tl >= 0 && (best < 0 || tl < best)) { best = tl; out.zone = "legs"; }
    return best;
  }
}
