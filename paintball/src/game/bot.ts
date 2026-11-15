// Bot brain: perception (view cone + line of sight + hearing), team callouts, A* movement, aim with
// reaction time / error / leading by difficulty, burst fire, reloads and strafing.
import type { Actor } from "./actor";
import type { Difficulty } from "./rules";
import type { Physics } from "../world/collision";
import type { NavGrid } from "../world/nav";
import { WEAPONS } from "./weapons";

export interface BotWorld {
  phys: Physics;
  nav: NavGrid;
  actors: Actor[];
  time: number;
  diff: Difficulty;
  gravity: number;
  intel: { x: number; y: number; z: number; t: number }[][];
  hotspots: [number, number, number][];
  enemyBase(team: number): [number, number, number];
  tryPath(): boolean; // per-frame path budget
  fire(a: Actor, dx: number, dy: number, dz: number, heavy?: boolean): void;
  noise: { x: number; z: number; t: number; team: number }[];
}

const DEG = Math.PI / 180;
const wrap = (a: number) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

export class BotBrain {
  target: Actor | null = null;
  reactT = 0;
  senseT = Math.random() * 0.2;
  path: number[] | null = null;
  pi = 0;
  goal: [number, number, number] | null = null;
  needPath = true;
  strafeDir = 1; strafeT = 0;
  burstLeft = 0; burstPause = 0;
  errX = 0; errY = 0; errT = 0;
  aimHead = false;
  stuckT = 0; lastX = 0; lastZ = 0;
  crouchT = 0; wantCrouch = false;
  investigate: [number, number, number] | null = null;
  settleT = 0;
  lastSeenT = -99;
  role: "rush" | "hold" | "flank";

  constructor(public me: Actor, rand = Math.random) {
    const r = rand();
    this.role = me.weapons[0]?.id === "sniper" ? "hold" : r < 0.3 ? "flank" : "rush";
  }

  reset() { this.target = null; this.path = null; this.goal = null; this.needPath = true; this.investigate = null; this.burstLeft = 0; }

  private pickGoal(w: BotWorld) {
    const me = this.me;
    const intel = w.intel[me.team]!;
    const fresh = intel.filter((i) => w.time - i.t < 9);
    if (this.investigate) { this.goal = this.investigate; this.investigate = null; return; }
    if (fresh.length && Math.random() < (this.role === "hold" ? 0.25 : 0.65)) {
      const i = fresh[Math.floor(Math.random() * fresh.length)]!;
      this.goal = [i.x + (Math.random() - 0.5) * 4, i.y, i.z + (Math.random() - 0.5) * 4];
      return;
    }
    const eb = w.enemyBase(me.team);
    const hs = w.hotspots;
    const r = Math.random();
    if (this.role === "hold") {
      // snipers prefer long lanes on their own half
      const own = hs.filter((h) => Math.hypot(h[0] - eb[0], h[2] - eb[2]) > 45);
      this.goal = (own.length ? own : hs)[Math.floor(Math.random() * (own.length || hs.length))]!;
    } else if (r < 0.28) this.goal = [eb[0] + (Math.random() - 0.5) * 10, eb[1], eb[2] + (Math.random() - 0.5) * 8];
    else {
      const near = hs.filter((h) => Math.hypot(h[0] - eb[0], h[2] - eb[2]) < 60);
      const list = near.length && Math.random() < 0.7 ? near : hs;
      this.goal = list[Math.floor(Math.random() * list.length)]!;
    }
  }

  update(dt: number, w: BotWorld) {
    const me = this.me;
    if (!me.alive) return;
    const d = w.diff;
    const def = WEAPONS[me.weapon.id];

    // ---------- perception ----------
    this.senseT -= dt;
    if (this.senseT <= 0) {
      this.senseT = 0.16 + Math.random() * 0.08;
      let best: Actor | null = null, bd = Infinity;
      const eye = me.eyeY;
      for (const e of w.actors) {
        if (e.team === me.team || !e.alive) continue;
        const dx = e.x - me.x, dz = e.z - me.z, dist = Math.hypot(dx, dz);
        if (dist > d.viewRange) continue;
        const ang = Math.abs(wrap(Math.atan2(-dx, -dz) - me.yaw));
        const recentlyHit = me.lastAttacker === e.id && w.time - me.lastHitT < 2.5;
        if (ang > (d.fov * DEG) / 2 && dist > 6 && !recentlyHit && !(this.target === e)) continue;
        if (!w.phys.lineOfSight(me.x, eye, me.z, e.x, e.y + 1.2 - e.crouch * 0.5, e.z) && !w.phys.lineOfSight(me.x, eye, me.z, e.x, e.eyeY, e.z)) continue;
        const score = dist * (e === this.target ? 0.7 : 1);
        if (score < bd) { bd = score; best = e; }
      }
      if (best && best !== this.target) {
        this.reactT = d.reaction * (0.7 + Math.random() * 0.6) * (this.target ? 0.5 : 1);
        this.aimHead = Math.random() < d.headChance;
        this.errT = 0;
      }
      if (best) {
        this.lastSeenT = w.time;
        const intel = w.intel[me.team]!;
        intel.push({ x: best.x, y: best.y, z: best.z, t: w.time });
        if (intel.length > 8) intel.shift();
      } else if (this.target && w.time - this.lastSeenT < 1.5 && this.target.alive) {
        // keep pressure on the last seen spot
        this.investigate = [this.target.x, this.target.y, this.target.z];
      }
      this.target = best;
      // hearing: running footsteps and shots
      if (!best) {
        for (const n of w.noise) {
          if (n.team === me.team || w.time - n.t > 0.6) continue;
          if (Math.hypot(n.x - me.x, n.z - me.z) < 16) { this.investigate = [n.x, me.y, n.z]; this.needPath = true; this.goal = null; break; }
        }
        if (me.lastAttacker >= 0 && w.time - me.lastHitT < 0.6) {
          const a = w.actors[me.lastAttacker];
          if (a && a.alive) { this.investigate = [a.x, a.y, a.z]; this.goal = null; this.needPath = true; }
        }
      }
    }

    // ---------- aim ----------
    const t = this.target;
    let wantYaw = me.yaw, wantPitch = 0;
    let moveX = 0, moveZ = 0;
    if (t) {
      this.errT -= dt;
      if (this.errT <= 0) {
        this.errT = 0.35 + Math.random() * 0.5;
        const moving = Math.hypot(me.vx, me.vz) > 1 ? 1.4 : 1;
        const e = d.aimError * DEG * moving * (def.id === "sniper" ? 0.6 : 1);
        this.errX = (Math.random() * 2 - 1) * e; this.errY = (Math.random() * 2 - 1) * e * 0.6;
      }
      const tx = t.x, ty = (this.aimHead ? t.eyeY - 0.05 : t.y + 1.15 - t.crouch * 0.45), tz = t.z;
      const dist = Math.hypot(tx - me.x, tz - me.z);
      const flight = def.speed > 0 ? dist / def.speed : 0;
      const ax = tx + t.vx * flight * d.lead, az = tz + t.vz * flight * d.lead;
      const drop = 0.5 * w.gravity * flight * flight * (0.4 + d.lead * 0.6);
      const dx = ax - me.x, dy = ty + drop - me.eyeY, dz = az - me.z;
      wantYaw = Math.atan2(-dx, -dz) + this.errX;
      wantPitch = Math.atan2(dy, Math.hypot(dx, dz)) + this.errY;
    } else {
      const sp = Math.hypot(me.vx, me.vz);
      if (sp > 0.5) wantYaw = Math.atan2(-me.vx, -me.vz);
      wantPitch = 0;
    }
    const dyaw = wrap(wantYaw - me.yaw);
    const maxTurn = d.turnSpeed * dt * (t ? 1 : 0.6);
    me.yaw = wrap(me.yaw + Math.max(-maxTurn, Math.min(maxTurn, dyaw)));
    me.pitch += Math.max(-maxTurn, Math.min(maxTurn, wantPitch - me.pitch));

    // ---------- fire ----------
    if (t) {
      this.reactT -= dt;
      const aimErr = Math.abs(wrap(wantYaw - me.yaw)) + Math.abs(wantPitch - me.pitch);
      const dist = Math.hypot(t.x - me.x, t.z - me.z);
      if (me.weapon.id === "knife") {
        if (dist < 1.8 && me.canFire() && this.reactT <= 0) {
          w.fire(me, -Math.sin(me.yaw), 0, -Math.cos(me.yaw), dist < 1.2 && Math.random() < 0.4);
        }
      } else if (me.weapon.mag <= 0 && me.reloadT <= 0) {
        if (!me.startReload() && me.weapons.length > 1) me.switchTo(me.weapons.findIndex((x) => x.mag > 0 || x.id === "knife"));
      } else if (this.reactT <= 0 && aimErr < 4 * DEG && me.canFire()) {
        if (def.id === "sniper") {
          this.settleT += dt;
          if (this.settleT > 0.35) { this.settleT = 0; this.fireNow(w); }
        } else if (this.burstPause > 0) this.burstPause -= dt;
        else {
          this.fireNow(w);
          if (def.auto) {
            if (this.burstLeft <= 0) this.burstLeft = 2 + Math.floor(Math.random() * d.burst);
            this.burstLeft--;
            if (this.burstLeft <= 0) this.burstPause = 0.2 + Math.random() * 0.45;
          } else me.fireCd += Math.random() * 0.15 * (2 - d.strafe);
        }
      }
    } else {
      this.settleT = 0;
      if (me.weapon.id !== "knife" && me.weapon.mag < WEAPONS[me.weapon.id].mag * 0.5 && me.reloadT <= 0) me.startReload();
    }

    // ---------- movement ----------
    let speed = def.moveSpeed;
    if (t) {
      const dist = Math.hypot(t.x - me.x, t.z - me.z);
      this.strafeT -= dt;
      if (this.strafeT <= 0) { this.strafeT = 0.5 + Math.random() * 0.9; this.strafeDir = Math.random() < 0.5 ? -1 : 1; this.wantCrouch = Math.random() < d.strafe * 0.25 || def.id === "sniper"; }
      const fx = -Math.sin(me.yaw), fz = -Math.cos(me.yaw);
      const rx = -fz, rz = fx;
      let fwd = 0;
      if (me.weapon.id === "knife") fwd = 1;
      else if (dist > def.range * 0.85) fwd = 1;
      else if (dist < 5) fwd = -0.6;
      const str = Math.random() < d.strafe ? this.strafeDir : 0;
      moveX = fx * fwd + rx * str * (def.id === "sniper" ? 0.3 : 1);
      moveZ = fz * fwd + rz * str * (def.id === "sniper" ? 0.3 : 1);
      if (str && !fwd) speed *= 0.55;
      this.path = null; this.needPath = true;
    } else {
      this.wantCrouch = false;
      if (!this.goal || this.needPath) {
        if (!this.goal) this.pickGoal(w);
        if (this.goal && w.tryPath()) {
          const from = w.nav.nearest(me.x, me.y, me.z), to = w.nav.nearest(this.goal[0], this.goal[1], this.goal[2]);
          this.path = w.nav.path(from, to);
          this.pi = 0; this.needPath = false;
          if (!this.path) this.goal = null;
        }
      }
      if (this.path && this.pi * 3 < this.path.length) {
        const px = this.path[this.pi * 3]!, pz = this.path[this.pi * 3 + 2]!;
        const dx = px - me.x, dz = pz - me.z, dd = Math.hypot(dx, dz);
        if (dd < 0.45) this.pi++;
        else { moveX = dx / dd; moveZ = dz / dd; }
        if (this.pi * 3 >= this.path.length) { this.goal = null; this.needPath = true; this.path = null; }
      }
      // stuck detection
      this.stuckT += dt;
      if (this.stuckT > 1.2) {
        const moved = Math.hypot(me.x - this.lastX, me.z - this.lastZ);
        if (moved < 0.35 && (moveX || moveZ)) { this.goal = null; this.needPath = true; if (me.onGround) me.vy = 5.5; }
        this.stuckT = 0; this.lastX = me.x; this.lastZ = me.z;
      }
    }
    // crouch smoothing
    me.crouch += ((this.wantCrouch ? 1 : 0) - me.crouch) * Math.min(1, dt * 8);
    if (me.crouch > 0.5) speed *= 0.45;
    const ml = Math.hypot(moveX, moveZ);
    const wx = ml > 0 ? (moveX / ml) * speed : 0, wz = ml > 0 ? (moveZ / ml) * speed : 0;
    const k = Math.min(1, dt * (me.onGround ? 10 : 2));
    me.vx += (wx - me.vx) * k; me.vz += (wz - me.vz) * k;
  }

  private fireNow(w: BotWorld) {
    const me = this.me;
    const cp = Math.cos(me.pitch);
    w.fire(me, -Math.sin(me.yaw) * cp, Math.sin(me.pitch), -Math.cos(me.yaw) * cp);
  }
}
