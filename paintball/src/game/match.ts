// One Paintball do Loyola match: renderer, input, player, bots, paintballs, rules and HUD.
import * as THREE from "three";
import { loadMap, type MapData } from "../world/mapData";
import { buildArena, type ArenaVisuals } from "../world/arena";
import { buildPhysics } from "../world/physicsBuild";
import type { Physics, RayHit } from "../world/collision";
import { NavGrid } from "../world/nav";
import { BASES, TEAM_INFO, type TeamId } from "../world/layout";
import { Actor } from "./actor";
import { BotBrain, type BotWorld } from "./bot";
import { ModelLib, SKINS, weaponModel, animateChar, placeGun, type CharParts } from "./models";
import { Decals, Particles, BallRenderer, type Ball } from "./fx";
import { ViewModel } from "./viewmodel";
import { Sfx } from "./audio";
import { Hud, type BoardRow } from "../ui/hud";
import { WEAPONS, KNIFE_HEAVY, type WeaponId } from "./weapons";
import { applyDamage, weaponDamage, DIFFICULTIES, RESPAWN_SECONDS, SPAWN_PROTECT_SECONDS, KILL_LIMIT, MATCH_SECONDS, BOTS_PER_TEAM, MAX_ARMOR, MAX_HP, type Difficulty, type HitZone } from "./rules";

const DEG = Math.PI / 180;
const GRAVITY = 18; // player
const BALL_G = 6; // paintballs drop a little
const BASE_FOV = 75;

export interface MatchOptions {
  base: string;
  team: TeamId;
  difficulty: Difficulty["id"];
  map?: "v1" | "v2";
  loadout: WeaponId[];
  playerName: string;
  sens: number;
  volume: number;
  quality: "baixa" | "media" | "alta";
  onProgress(p: number, label: string): void;
  onExit(): void;
  onLobby(): void;
  onEnd(r: MatchResult): void;
  onSettings(s: { sens: number; volume: number }): void;
  /** Player got a kill with this weapon. */
  onKill?(weapon: WeaponId): void;
  /** Two-player online duel. Hits and rewards are confirmed by the school server. */
  duel?: {
    id: string;
    selfId: string;
    opponentName: string;
    onState(state: DuelNetState): void;
    onHit(weapon: WeaponId, zone: HitZone, heavy: boolean): void;
  };
}
export interface DuelNetState { id:string; x:number; y:number; z:number; yaw:number; pitch:number; crouch:number; weapon:WeaponId; alive:boolean; fireCd:number; reload:boolean }
export interface DuelRowView { id:string; host_id:string; guest_id:string; status:string; host_hp:number; guest_hp:number; host_kills:number; guest_kills:number; host_respawn:string|null; guest_respawn:string|null }
export interface MatchResult { won: boolean; draw: boolean; kills: number; deaths: number; headshots: number; score: [number, number]; minutes: number }

const NAMES: [string[], string[]] = [
  ["Enzo", "Valentina", "Davi", "Helena", "Arthur", "Laura", "Miguel"],
  ["Coxinha", "Pastel", "Pão de Queijo", "Brigadeiro", "Esfiha", "Guaraná", "Quindim"],
];

let mapCache: MapData | null = null;

export class Match {
  el: HTMLElement;
  private o: MatchOptions;
  private renderer!: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.05, 230);
  private vm!: ViewModel;
  hud!: Hud;
  private arena!: ArenaVisuals;
  phys!: Physics;
  nav!: NavGrid;
  private models = new ModelLib();
  private decals!: Decals; private particles!: Particles; private ballR!: BallRenderer;
  private balls: Ball[] = [];
  actors: Actor[] = [];
  player!: Actor;
  private brains: (BotBrain | null)[] = [];
  private spawns: [number, number, number][][] = [[], []];
  teamScore: [number, number] = [0, 0];
  timeLeft = MATCH_SECONDS;
  time = 0;
  state: "loading" | "play" | "menu" | "ended" = "loading";
  private diff: Difficulty;
  private sfx = new Sfx();
  private keys = new Set<string>();
  private mdx = 0; private mdy = 0; private lookDX = 0; private lookDY = 0;
  private fireHeld = false; private firePressed = false; private aimHeld = false; private scoped = false;
  private raf = 0; private last = 0;
  private paintColors: THREE.Color[] = TEAM_INFO.map((t) => new THREE.Color(t.paint));
  private botWorld!: BotWorld;
  private pathBudget = 0;
  private intel: BotWorld["intel"] = [[], []];
  private noise: BotWorld["noise"] = [];
  private hotspots: [number, number, number][] = [];
  private killedBy: { name: string; weapon: WeaponId; head: boolean; x: number; z: number } | null = null;
  private streak = 0; private lastKillT = -99;
  private eyeSmooth = 0;
  private frameMs = 16; private pr = 1; private prT = 0;
  private menuEl: HTMLElement | null = null;
  private clickEl: HTMLElement;
  private boardHeld = false;
  private reloadTotal = 0;
  private tags: THREE.Sprite[] = [];
  private startedAt = performance.now();
  private disposed = false;
  private tmpHit: RayHit = { box: -1, nx: 0, ny: 0, nz: 0 };
  private aimName = "";
  private boardT = 0; private boardShown = false;
  private duelTarget: DuelNetState | null = null;
  private duelPending: DuelRowView | null = null;
  private duelNetT = 0;

  constructor(parent: HTMLElement, o: MatchOptions) {
    this.o = o;
    this.diff = DIFFICULTIES[o.difficulty];
    this.el = document.createElement("div");
    this.el.className = "pb-game";
    parent.appendChild(this.el);
    this.clickEl = document.createElement("div");
    this.clickEl.className = "pb-click pb-hidden";
    this.clickEl.textContent = "CLIQUE PARA JOGAR";
  }

  async init() {
    const o = this.o;
    o.onProgress(0.05, "Abrindo o portal…");
    if (!mapCache) mapCache = await loadMap(o.base, (p) => o.onProgress(0.05 + p * 0.4, "Construindo a réplica do Colégio Loyola…"));
    const map = mapCache;
    o.onProgress(0.5, "Chamando os jogadores…");
    await this.models.load(o.base);
    o.onProgress(0.62, "Montando o mapa…");
    const r = (this.renderer = new THREE.WebGLRenderer({ antialias: o.quality !== "baixa", powerPreference: "high-performance", stencil: false }));
    this.pr = Math.min(window.devicePixelRatio || 1, o.quality === "alta" ? 2 : o.quality === "media" ? 1.25 : 0.85);
    r.setPixelRatio(this.pr);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = o.quality !== "baixa";
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.autoClear = false;
    this.el.appendChild(r.domElement);
    this.el.appendChild(this.clickEl);
    this.camera.rotation.order = "YXZ";
    this.scene.add(this.camera);
    this.arena = await buildArena(map, this.scene, o.quality, o.map !== "v2");
    o.onProgress(0.78, "Calculando rotas dos bots…");
    await new Promise((res) => setTimeout(res, 0));
    this.phys = buildPhysics(map, o.map !== "v2");
    this.nav = new NavGrid(this.phys, map.header.bounds);
    for (const b of BASES) {
      const [x0, z0, x1, z1] = b.area;
      const nodes = this.nav.nodesIn(x0, z0, x1, z1, b.floorY - 0.3, b.floorY + 0.6)
        .filter((n) => Math.hypot(this.nav.nodeX(n) - b.ammo[0], this.nav.nodeZ(n) - b.ammo[1]) > 1.3 && Math.hypot(this.nav.nodeX(n) - b.portal[0], this.nav.nodeZ(n) - b.portal[1]) > 1.4);
      // keep a spread-out subset
      const pick: [number, number, number][] = [];
      for (const n of nodes.sort(() => Math.random() - 0.5)) {
        const p: [number, number, number] = [this.nav.nodeX(n), this.nav.nodeY(n), this.nav.nodeZ(n)];
        if (pick.every((q) => Math.hypot(q[0] - p[0], q[2] - p[2]) > 1.6)) pick.push(p);
        if (pick.length >= 16) break;
      }
      this.spawns[b.team] = pick.length ? pick : [[(x0 + x1) / 2, b.floorY, (z0 + z1) / 2]];
    }
    const HS: [number, number, number][] = [
      [9, 0, 13], [17, 0, 14], [26, 0, 12], [35, 0, 13], [44, 0, 14], [53, 0, 12], [13, 0, 26], [13, 0, 34], [13, 0, 40],
      [39, 0, 18], [39, 0, 26], [39, 0, 34], [39, 0, 40], [46, 0, 23], [53, 0, 22], [60, 0.5, 20], [68, 1, 17], [76, 1, 22], [84, 1, 24], [72, 1, 26],
      [-4, 0, 3], [-4, 0, 15], [-4, 0, 30], [-4, 0, 44], [15, 0, -4], [40, 0, -4], [70, 0, -4], [93, 0, 6], [93, 0, 22], [93, 0, 40], [25, 0, 45], [55, 0, 45], [85, 0, 45],
      [45, 3.5, 7], [58, 3.5, 3], [52, 3.5, 34], [32, 0, 5], [5, 0, 5], [80, 1, 5],
    ];
    for (const h of HS) { const n = this.nav.nearest(h[0], h[1], h[2], 8); if (n >= 0) this.hotspots.push([this.nav.nodeX(n), this.nav.nodeY(n), this.nav.nodeZ(n)]); }

    o.onProgress(0.88, "Distribuindo as armas de paintball…");
    this.decals = new Decals(this.scene);
    this.particles = new Particles(this.scene);
    this.ballR = new BallRenderer(this.scene, 320);
    for (let i = 0; i < 320; i++) this.balls.push({ active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, owner: 0, team: 0, weapon: "pistol", age: 0, px: 0, py: 0, pz: 0 });
    this.vm = new ViewModel(TEAM_INFO[o.team].color);
    this.hud = new Hud(this.el);

    // actors
    const me = new Actor(0, o.playerName || "Você", o.team, true);
    me.giveLoadout(o.loadout);
    this.player = me; this.actors.push(me); this.brains.push(null);
    const botLoad = (i: number): WeaponId[] => {
      const id = this.diff.id;
      const kinds: WeaponId[] = id === "facil" ? ["rifle", "pistol", "rifle", "sniper", "pistol", "rifle"] : id === "medio" ? ["rifle", "rifle", "sniper", "rifle", "pistol", "rifle"] : ["rifle", "sniper", "rifle", "rifle", "sniper", "rifle"];
      const k = kinds[i % kinds.length]!;
      return k === "pistol" ? ["pistol", "knife"] : [k, "pistol", "knife"];
    };
    let id = 1;
    if (o.duel) {
      const enemyTeam = (o.team === 0 ? 1 : 0) as TeamId;
      const enemy = new Actor(id++, o.duel.opponentName, enemyTeam, false, "b");
      enemy.giveLoadout(["pistol", "rifle", "sniper", "knife"]);
      enemy.model = this.models.character(enemy.skin, TEAM_INFO[enemyTeam].color, enemy.weapon.id, enemy.name);
      this.buildBotGuns(enemy); this.scene.add(enemy.model.root);
      this.actors.push(enemy); this.brains.push(null); this.tags.push(this.nameTag(enemy));
      this.timeLeft = 3600;
    } else {
      for (const team of [0, 1] as TeamId[]) {
        const names = [...NAMES[team]!].sort(() => Math.random() - 0.5);
        for (let i = 0; i < BOTS_PER_TEAM; i++) {
          const a = new Actor(id++, names[i]!, team, false, SKINS[(i * 3 + team * 5) % SKINS.length]!);
          a.giveLoadout(botLoad(i));
          a.model = this.models.character(a.skin, TEAM_INFO[team].color, a.weapon.id, a.name);
          this.buildBotGuns(a);
          this.scene.add(a.model.root);
          this.actors.push(a);
          this.brains.push(new BotBrain(a));
          if (team === o.team) this.tags.push(this.nameTag(a));
        }
      }
    }
    for (const a of this.actors) this.respawn(a, true);
    if (o.duel) for (const a of this.actors) a.armor = 0;

    this.botWorld = {
      phys: this.phys, nav: this.nav, actors: this.actors, time: 0, diff: this.diff, gravity: BALL_G, intel: this.intel, hotspots: this.hotspots, noise: this.noise,
      enemyBase: (team) => { const b = BASES[team === 0 ? 1 : 0]; return [(b.area[0] + b.area[2]) / 2, b.floorY, (b.area[1] + b.area[3]) / 2]; },
      tryPath: () => (this.pathBudget-- > 0),
      fire: (a, dx, dy, dz, heavy) => this.fire(a, dx, dy, dz, !!heavy),
    };

    this.sfx.init();
    this.sfx.setVolume(o.volume);
    this.resize();
    this.bind();
    // static shadows: rendered once, the world never moves
    this.renderer.shadowMap.needsUpdate = true;
    o.onProgress(1, "Pronto!");
    this.state = "play";
    this.last = performance.now();
    if (this.duelPending) this.applyDuel(this.duelPending);
    this.raf = requestAnimationFrame(this.loop);
    this.el.dataset["sceneReady"] = "1";
  }

  // ---------------- helpers ----------------
  private buildBotGuns(a: Actor) {
    const m = a.model!;
    for (const w of a.weapons) {
      const g = weaponModel(w.id, 0);
      g.name = w.id;
      g.visible = false;
      m.gun.add(g);
    }
    this.showBotGun(a);
  }
  private showBotGun(a: Actor) { if (!a.model) return; for (const g of a.model.gun.children) g.visible = g.name === a.weapon.id; }

  private nameTag(a: Actor) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 48;
    const g = c.getContext("2d")!;
    g.font = "bold 30px Arial"; g.textAlign = "center"; g.lineWidth = 6; g.strokeStyle = "rgba(0,0,0,.8)"; g.strokeText(a.name, 128, 34);
    g.fillStyle = TEAM_INFO[a.team].paint; g.fillText(a.name, 128, 34);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
    s.scale.set(1.3, 0.25, 1);
    s.position.y = 2.15;
    s.renderOrder = 10;
    a.model!.root.add(s);
    return s;
  }

  private respawn(a: Actor, initial = false) {
    const pts = this.spawns[a.team]!;
    let best = pts[0]!, bd = -1;
    for (let k = 0; k < 6; k++) {
      const p = pts[Math.floor(Math.random() * pts.length)]!;
      let md = 99;
      for (const e of this.actors) if (e !== a && e.alive && (e.team !== a.team || initial)) md = Math.min(md, Math.hypot(e.x - p[0], e.z - p[2]));
      if (md > bd) { bd = md; best = p; }
    }
    a.x = best[0] + (Math.random() - 0.5) * 0.2; a.y = best[1]; a.z = best[2];
    a.vx = a.vz = a.vy = 0; a.onGround = true; a.crouch = 0;
    a.hp = MAX_HP; a.armor = MAX_ARMOR; a.alive = true; a.protectT = initial ? 0.5 : SPAWN_PROTECT_SECONDS;
    a.refill(); a.cur = 0; a.reloadT = 0; a.fireCd = 0; a.switchT = 0.3; a.bloom = 0;
    a.yaw = BASES[a.team].face + (Math.random() - 0.5) * 0.4; a.pitch = 0;
    if (a.model) { a.model.root.visible = true; a.model.gun.visible = true; a.model.st.lastHp = MAX_HP; this.showBotGun(a); }
    const b = this.brains[a.id]; if (b) b.reset();
    if (a.isPlayer) {
      this.killedBy = null; this.hud?.dead(false); this.hud?.clearSplats(); this.scoped = false;
      if (!initial) this.sfx.respawn();
      this.vm?.set(a.weapon.id);
    }
  }

  // ---------------- input ----------------
  private onKeyDown = (e: KeyboardEvent) => {
    if (this.state === "loading") return;
    const c = e.code;
    if (["Tab", "Space", "ControlLeft", "ControlRight", "AltLeft", "KeyW", "KeyS", "KeyA", "KeyD", "F1", "F3"].includes(c) || c.startsWith("Digit")) e.preventDefault();
    e.stopPropagation();
    if (this.state !== "play") return;
    if (e.repeat) return;
    this.keys.add(c);
    const p = this.player;
    if (c === "Tab") { this.boardHeld = true; }
    if (!p.alive) return;
    if (c === "KeyR") { if (p.startReload()) { this.reloadTotal = p.reloadT; this.sfx.reload(); this.scoped = false; } }
    else if (c === "Digit1" || c === "Digit2" || c === "Digit3") this.selectSlot(Number(c.slice(5)));
    else if (c === "KeyQ") this.switchWeapon(p.prevWeapon);
    else if (c === "KeyE") this.interact();
    else if (c === "Space" && p.onGround && this.state === "play") { p.vy = 6.2; p.onGround = false; this.sfx.jump(); }
  };
  private onKeyUp = (e: KeyboardEvent) => { this.keys.delete(e.code); if (e.code === "Tab") this.boardHeld = false; e.stopPropagation(); };
  private onMouseMove = (e: MouseEvent) => {
    if (document.pointerLockElement !== this.renderer.domElement) return;
    this.mdx += e.movementX; this.mdy += e.movementY;
  };
  private onMouseDown = (e: MouseEvent) => {
    if (this.state !== "play") return;
    if (document.pointerLockElement !== this.renderer.domElement) { this.lock(); return; }
    if (e.button === 0) { this.fireHeld = true; this.firePressed = true; }
    if (e.button === 2) {
      this.aimHeld = true;
      const w = this.player.weapon.id;
      if (w === "sniper" && this.player.reloadT <= 0) this.scoped = !this.scoped;
      if (w === "knife") this.fire(this.player, ...this.aimDir(), true);
    }
  };
  private onMouseUp = (e: MouseEvent) => { if (e.button === 0) this.fireHeld = false; if (e.button === 2) this.aimHeld = false; };
  private onWheel = (e: WheelEvent) => {
    if (this.state !== "play" || !this.player.alive) return;
    const n = this.player.weapons.length;
    this.switchWeapon((this.player.cur + (e.deltaY > 0 ? 1 : n - 1)) % n);
  };
  private onLockChange = () => {
    const locked = document.pointerLockElement === this.renderer.domElement;
    if (!locked && this.state === "play") this.openMenu();
    this.clickEl.classList.add("pb-hidden");
  };
  private onBlur = () => { this.keys.clear(); this.fireHeld = false; this.aimHeld = false; };
  private noCtx = (e: Event) => e.preventDefault();
  private resize = () => {
    const w = this.el.clientWidth || innerWidth, h = this.el.clientHeight || innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.vm.camera.aspect = w / h; this.vm.camera.updateProjectionMatrix();
  };

  private bind() {
    window.addEventListener("keydown", this.onKeyDown, true);
    window.addEventListener("keyup", this.onKeyUp, true);
    document.addEventListener("mousemove", this.onMouseMove);
    this.renderer.domElement.addEventListener("mousedown", this.onMouseDown);
    window.addEventListener("mouseup", this.onMouseUp);
    this.renderer.domElement.addEventListener("wheel", this.onWheel, { passive: true });
    document.addEventListener("pointerlockchange", this.onLockChange);
    window.addEventListener("blur", this.onBlur);
    window.addEventListener("resize", this.resize);
    this.el.addEventListener("contextmenu", this.noCtx);
  }
  private unbind() {
    window.removeEventListener("keydown", this.onKeyDown, true);
    window.removeEventListener("keyup", this.onKeyUp, true);
    document.removeEventListener("mousemove", this.onMouseMove);
    this.renderer?.domElement.removeEventListener("mousedown", this.onMouseDown);
    window.removeEventListener("mouseup", this.onMouseUp);
    this.renderer?.domElement.removeEventListener("wheel", this.onWheel);
    document.removeEventListener("pointerlockchange", this.onLockChange);
    window.removeEventListener("blur", this.onBlur);
    window.removeEventListener("resize", this.resize);
    this.el.removeEventListener("contextmenu", this.noCtx);
  }

  lock() {
    this.sfx.resume();
    const c = this.renderer.domElement as HTMLCanvasElement & { requestPointerLock(o?: unknown): Promise<void> | void };
    try {
      const r = c.requestPointerLock({ unadjustedMovement: true });
      if (r && typeof (r as Promise<void>).catch === "function") (r as Promise<void>).catch(() => { try { c.requestPointerLock(); } catch { /* */ } });
    } catch { try { c.requestPointerLock(); } catch { /* */ } }
    const kb = (navigator as unknown as { keyboard?: { lock?: (k?: string[]) => Promise<void> } }).keyboard;
    if (document.fullscreenElement && kb?.lock) kb.lock(["KeyW", "KeyA", "KeyS", "KeyD", "ControlLeft", "Escape", "Tab", "KeyQ", "KeyE", "KeyR"]).catch(() => {});
  }

  private selectSlot(slot: number) {
    const p = this.player;
    const idxs = p.weapons.map((w, i) => (WEAPONS[w.id].slot === slot ? i : -1)).filter((i) => i >= 0);
    if (!idxs.length) return;
    const curPos = idxs.indexOf(p.cur);
    const next = curPos >= 0 ? idxs[(curPos + 1) % idxs.length]! : idxs[0]!;
    this.switchWeapon(next);
  }
  private switchWeapon(i: number) {
    const p = this.player;
    if (p.switchTo(i)) { this.vm.set(p.weapon.id); this.scoped = false; this.sfx.click(); this.reloadTotal = 0; }
  }

  private nearOwn(kind: "ammo" | "portal") {
    const p = this.player, b = BASES[p.team];
    const t = kind === "ammo" ? b.ammo : b.portal;
    return Math.hypot(p.x - t[0], p.z - t[1]) < (kind === "ammo" ? 1.6 : 1.9) && Math.abs(p.y - b.floorY) < 1.2;
  }
  private interact() {
    if (this.nearOwn("portal")) { this.sfx.portal(); this.exit(); return; }
    if (this.nearOwn("ammo")) this.resupply();
  }
  private resupply() {
    const p = this.player;
    const full = p.weapons.every((w) => w.mag === WEAPONS[w.id].mag && w.reserve === WEAPONS[w.id].reserve);
    if (full) return;
    p.refill(); this.sfx.ammo(); this.hud.damageText("Tinta reabastecida!");
  }

  private aimDir(): [number, number, number] {
    const p = this.player, cp = Math.cos(p.pitch);
    return [-Math.sin(p.yaw) * cp, Math.sin(p.pitch), -Math.cos(p.yaw) * cp];
  }

  // ---------------- combat ----------------
  fire(a: Actor, dx: number, dy: number, dz: number, heavy = false) {
    if (!a.canFire()) {
      if (a.isPlayer && a.alive && a.weapon.id !== "knife" && a.weapon.mag === 0 && a.reloadT <= 0 && this.firePressed) {
        if (a.startReload()) { this.reloadTotal = a.reloadT; this.sfx.reload(); } else this.sfx.empty();
      }
      return;
    }
    const w = a.weapon, def = WEAPONS[w.id];
    a.protectT = 0;
    if (w.id === "knife") {
      a.heavy = heavy;
      a.fireCd = heavy ? KNIFE_HEAVY.interval : def.interval;
      if (a.isPlayer) this.vm.slash(heavy);
      this.sfx.knife(a.isPlayer ? undefined : a.x, a.y, a.z);
      let best: Actor | null = null, bd = 99;
      for (const e of this.actors) {
        if (e.team === a.team || !e.alive) continue;
        const ex = e.x - a.x, ez = e.z - a.z, d = Math.hypot(ex, ez);
        if (d > def.range || Math.abs(e.y - a.y) > 1.4) continue;
        if ((ex * dx + ez * dz) / (d || 1) < 0.55) continue;
        if (!this.phys.lineOfSight(a.x, a.eyeY - 0.3, a.z, e.x, e.y + 1.1, e.z)) continue;
        if (d < bd) { bd = d; best = e; }
      }
      if (best) {
        // backstab: victim facing away doubles damage
        const fx = -Math.sin(best.yaw), fz = -Math.cos(best.yaw);
        const back = (fx * dx + fz * dz) > 0.5;
        const dmg = weaponDamage("knife", "body", heavy) * (back ? 2 : 1);
        this.damage(best, a, "knife", "body", dmg, best.x, best.y + 1.1, best.z);
      }
      return;
    }
    w.mag--;
    a.fireCd = def.interval;
    const speed = Math.hypot(a.vx, a.vz);
    const aimed = w.id === "sniper" ? (a.isPlayer ? this.scoped : speed < 1) : false;
    let spread = (aimed ? def.scopedSpread ?? def.spread : def.spread) + a.bloom;
    spread += (aimed ? def.moveSpread * 0.4 : def.moveSpread) * Math.min(1, speed / def.moveSpeed);
    if (!a.onGround) spread += 4;
    if (a.crouch > 0.5) spread *= 0.65;
    if (a.isPlayer && w.id === "rifle" && this.aimHeld) spread *= 0.7;
    a.bloom = Math.min(def.bloomMax, a.bloom + def.bloomPerShot);
    // random cone around the aim direction
    const s = spread * DEG * Math.sqrt(Math.random()), ang = Math.random() * Math.PI * 2;
    const hx = Math.abs(dy) < 0.99 ? 0 : 1, hy = Math.abs(dy) < 0.99 ? 1 : 0;
    let rx = dy * 0 - dz * hy, ry = dz * hx - dx * 0, rz = dx * hy - dy * hx; // r = d x helper
    const rl = Math.hypot(rx, ry, rz) || 1; rx /= rl; ry /= rl; rz /= rl;
    const ux = ry * dz - rz * dy, uy = rz * dx - rx * dz, uz = rx * dy - ry * dx; // u = r x d
    const ts = Math.tan(s), ca = Math.cos(ang) * ts, sa = Math.sin(ang) * ts;
    let fx = dx + rx * ca + ux * sa, fy = dy + ry * ca + uy * sa, fz = dz + rz * ca + uz * sa;
    const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
    const ex = a.x, ey = a.eyeY, ez = a.z;
    const ball = this.balls.find((b) => !b.active);
    if (ball) {
      ball.active = true; ball.owner = a.id; ball.team = a.team; ball.weapon = w.id; ball.age = 0;
      ball.x = ex; ball.y = ey; ball.z = ez;
      ball.vx = fx * def.speed; ball.vy = fy * def.speed; ball.vz = fz * def.speed;
      // move the first 0.45 m instantly (from the eye, so it can't pass through walls)
      this.stepBall(ball, 0.45 / def.speed);
    }
    this.noise.push({ x: a.x, z: a.z, t: this.time, team: a.team });
    if (this.noise.length > 30) this.noise.shift();
    if (a.isPlayer) {
      this.sfx.shot(w.id);
      this.vm.fire();
      a.pitch = Math.min(1.45, a.pitch + def.recoil * DEG * (0.6 + Math.random() * 0.5));
      a.yaw += (Math.random() - 0.5) * def.recoil * DEG * 0.5;
      if (w.id === "sniper") this.scoped = false;
      if (w.mag === 0 && w.reserve > 0) { a.startReload(); this.reloadTotal = a.reloadT; this.sfx.reload(); }
    } else {
      this.sfx.shot(w.id, a.x, a.eyeY, a.z);
      if (w.mag === 0) a.startReload();
    }
  }

  private stepBall(b: Ball, dt: number) {
    const nx = b.x + b.vx * dt, ny = b.y + b.vy * dt - 0.5 * BALL_G * dt * dt, nz = b.z + b.vz * dt;
    b.vy -= BALL_G * dt;
    const sx = nx - b.x, sy = ny - b.y, sz = nz - b.z;
    const L = Math.hypot(sx, sy, sz);
    if (L < 1e-6) return;
    const dx = sx / L, dy = sy / L, dz = sz / L;
    const hit = this.tmpHit;
    let tw = this.phys.raycast(b.x, b.y, b.z, dx, dy, dz, L, hit);
    let victim: Actor | null = null, tz = Infinity, zone: HitZone = "body";
    const zo = { zone: "body" as HitZone };
    for (const e of this.actors) {
      if (!e.alive || e.team === b.team || e.id === b.owner) continue;
      if (Math.abs(e.x - b.x) > L + 1.5 || Math.abs(e.z - b.z) > L + 1.5) continue;
      const t = e.hitTest(b.x, b.y, b.z, nx, ny, nz, zo);
      if (t >= 0 && t * L < tz) { tz = t * L; victim = e; zone = zo.zone; }
    }
    if (victim && tz < tw) {
      const px = b.x + dx * tz, py = b.y + dy * tz, pz = b.z + dz * tz;
      b.active = false;
      const shooter = this.actors[b.owner]!;
      this.damage(victim, shooter, b.weapon as WeaponId, zone, weaponDamage(b.weapon as WeaponId, zone), px, py, pz, dx, dz);
      this.particles.burst(px, py, pz, -dx, 0.3, -dz, this.paintColors[b.team]!, 12, 2.5);
      return;
    }
    if (tw < Infinity) {
      const px = b.x + dx * tw, py = b.y + dy * tw, pz = b.z + dz * tw;
      b.active = false;
      const big = b.weapon === "sniper" ? 1.4 : 1;
      this.decals.add(px, py, pz, hit.nx, hit.ny, hit.nz, this.paintColors[b.team]!, (0.26 + Math.random() * 0.16) * big, this.time);
      this.particles.burst(px, py, pz, hit.nx, hit.ny, hit.nz, this.paintColors[b.team]!, 8, 2.2);
      if (Math.hypot(px - this.player.x, pz - this.player.z) < 30) this.sfx.splat(px, py, pz);
      return;
    }
    b.x = nx; b.y = ny; b.z = nz;
  }

  private damage(v: Actor, a: Actor, weapon: WeaponId, zone: HitZone, raw: number, hx: number, hy: number, hz: number, dirx = 0, dirz = 0) {
    if (!v.alive) return;
    if (this.o.duel) {
      if (a.isPlayer && !v.isPlayer) {
        if (v.protectT > 0) return;
        this.o.duel.onHit(weapon, zone, weapon === "knife" && a.heavy);
        this.hud.hitmarker(zone === "head"); this.sfx.hitMarker(zone === "head");
      }
      return;
    }
    const paint = TEAM_INFO[a.team].paint;
    if (v.protectT > 0) { if (v.isPlayer) this.hud.splat(paint); return; }
    if (v.isPlayer) raw *= this.diff.dmgTakenMul;
    const def = WEAPONS[weapon];
    const r = applyDamage(v, raw, zone, def.armorAbsorb);
    const dealt = v.hp - r.hp;
    v.hp = r.hp; v.armor = r.armor;
    v.lastAttacker = a.id; v.lastHitT = this.time;
    if (v.isPlayer) {
      this.hud.splat(paint, zone === "head");
      this.sfx.hitPlayer();
      const ang = Math.atan2(a.x - v.x, a.z - v.z);
      // relative to view: 0 = in front
      const rel = ang - Math.atan2(-Math.sin(v.yaw), -Math.cos(v.yaw));
      this.hud.damageDir(-rel);
      this.hud.damageText(`-${Math.round(dealt)} HP${zone === "head" ? " (cabeça)" : ""} · ${a.name}`);
    }
    if (a.isPlayer) { this.hud.hitmarker(zone === "head"); this.sfx.hitMarker(zone === "head"); }
    void hx; void hy; void hz; void dirx; void dirz;
    if (v.hp <= 0) this.kill(v, a, weapon, zone === "head");
  }

  private kill(v: Actor, a: Actor, weapon: WeaponId, head: boolean) {
    v.alive = false; v.deaths++; v.respawnT = RESPAWN_SECONDS; v.deadT = 0; v.hp = 0;
    a.kills++; a.score += head ? 150 : 100; if (head) a.headshots++;
    this.teamScore[a.team]++;
    this.hud.feed(a.name, a.team, v.name, v.team, weapon, head, a.isPlayer || v.isPlayer);
    // splat on the floor where they fell
    this.decals.add(v.x, v.y + 0.01, v.z, 0, 1, 0, this.paintColors[a.team]!, 0.8, this.time);
    if (a.isPlayer) {
      this.o.onKill?.(weapon);
      const now = this.time;
      this.streak = now - this.lastKillT < 4 ? this.streak + 1 : 1;
      this.lastKillT = now;
      const titles = ["", "ELIMINAÇÃO", "DOUBLE KILL", "TRIPLE KILL", "MULTI KILL", "ULTRA KILL"];
      this.hud.killMsg(head ? "HEADSHOT" : titles[Math.min(5, this.streak)]!, head, `+${head ? 150 : 100} pontos · ${v.name}`);
      this.sfx.kill(head);
    }
    if (v.isPlayer) {
      this.killedBy = { name: a.name, weapon, head, x: a.x, z: a.z };
      this.scoped = false;
      this.streak = 0;
    }
    if (this.teamScore[a.team] >= KILL_LIMIT) this.endMatch();
  }

  // ---------------- loop ----------------
  private loop = (now: number) => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const raw = (now - this.last) / 1000;
    this.last = now;
    const dt = Math.max(0, Math.min(0.05, raw));
    this.frameMs = this.frameMs * 0.95 + raw * 1000 * 0.05;
    if (this.state === "play") this.update(dt);
    this.render(dt);
    this.adaptResolution(dt);
  };

  private adaptResolution(dt: number) {
    this.prT += dt;
    if (this.prT < 2) return;
    this.prT = 0;
    const maxPr = Math.min(window.devicePixelRatio || 1, this.o.quality === "alta" ? 2 : this.o.quality === "media" ? 1.25 : 0.85);
    let pr = this.pr;
    if (this.frameMs > 24) pr = Math.max(0.55, pr - 0.15);
    else if (this.frameMs < 14) pr = Math.min(maxPr, pr + 0.1);
    if (Math.abs(pr - this.pr) > 0.01) { this.pr = pr; this.renderer.setPixelRatio(pr); this.resize(); }
  }

  private update(dt: number) {
    this.time += dt;
    this.botWorld.time = this.time;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) { this.timeLeft = 0; this.endMatch(); return; }
    this.pathBudget = 2;
    const p = this.player;
    for (const a of this.actors) a.tick(dt);
    this.updatePlayer(dt);
    for (let i = 1; i < this.actors.length; i++) {
      const a = this.actors[i]!;
      if (this.o.duel) {
        const t = this.duelTarget;
        if (t) {
          const blend = Math.min(1, dt * 14);
          a.x += (t.x - a.x) * blend; a.y += (t.y - a.y) * blend; a.z += (t.z - a.z) * blend;
          a.yaw = t.yaw; a.pitch = t.pitch; a.crouch = t.crouch; a.fireCd = t.fireCd || 0; a.reloadT = t.reload ? .1 : 0; a.vx = (t.x - a.x) / Math.max(dt, .01); a.vz = (t.z - a.z) / Math.max(dt, .01);
          const wi = a.weapons.findIndex(w => w.id === t.weapon); if (wi >= 0 && wi !== a.cur) { a.cur = wi; this.showBotGun(a); }
        }
        continue;
      }
      if (!a.alive) {
        a.deadT += dt; a.respawnT -= dt;
        if (a.respawnT <= 0) this.respawn(a);
        continue;
      }
      this.brains[i]!.update(dt, this.botWorld);
      const prevY = a.y;
      this.phys.step(a, a.vx * dt, a.vz * dt, dt, 0.3, a.height, GRAVITY);
      void prevY;
      // bot footsteps the player can hear
      const sp = Math.hypot(a.vx, a.vz);
      if (a.onGround && sp > 2.6) {
        a.stepT -= dt;
        if (a.stepT <= 0) { a.stepT = 0.38; if (Math.hypot(a.x - p.x, a.z - p.z) < 24) this.sfx.step(a.x, a.y, a.z, 1.4); this.noise.push({ x: a.x, z: a.z, t: this.time, team: a.team }); if (this.noise.length > 30) this.noise.shift(); }
      }
    }
    // paintballs
    for (const b of this.balls) {
      if (!b.active) continue;
      b.age += dt;
      if (b.age > 2.6 || b.y < -2) { b.active = false; continue; }
      this.stepBall(b, dt);
    }
    if (!p.alive) {
      p.deadT += dt; p.respawnT -= dt;
      const k = this.killedBy;
      this.hud.dead(true, k?.name ?? "", k?.weapon ?? "pistol", Math.max(0, p.respawnT), k?.head ?? false);
      if (p.respawnT <= 0 && !this.o.duel) this.respawn(p);
    }
    if (this.o.duel) {
      this.duelNetT -= dt;
      if (this.duelNetT <= 0) {
        this.duelNetT = .08;
        this.o.duel.onState({ id:this.o.duel.id, x:p.x, y:p.y, z:p.z, yaw:p.yaw, pitch:p.pitch, crouch:p.crouch, weapon:p.weapon.id, alive:p.alive, fireCd:p.fireCd, reload:p.reloadT>0 });
      }
    }
  }

  /** Applies a network position for the other human player. */
  updateDuelRemote(state: DuelNetState) {
    if (!this.o.duel || state.id !== this.o.duel.id) return;
    this.duelTarget = state;
    const enemy = this.actors[1];
    if (enemy && !this.duelPending) enemy.alive = state.alive;
  }

  /** Applies server-confirmed health, kills, respawns and the winner. */
  applyDuel(row: DuelRowView) {
    if (!this.o.duel || row.id !== this.o.duel.id) return;
    this.duelPending = row;
    if (!this.player || this.actors.length < 2) return;
    const selfHost = row.host_id === this.o.duel.selfId;
    const meHp = selfHost ? row.host_hp : row.guest_hp, otherHp = selfHost ? row.guest_hp : row.host_hp;
    const meRespawn = selfHost ? row.host_respawn : row.guest_respawn, otherRespawn = selfHost ? row.guest_respawn : row.host_respawn;
    const meKills = selfHost ? row.host_kills : row.guest_kills, otherKills = selfHost ? row.guest_kills : row.host_kills;
    const syncActor = (a:Actor, hp:number, respawnAt:string|null, kills:number) => {
      const wasAlive = a.alive; a.hp = hp; a.armor = 0; a.kills = kills; a.score = kills * 100;
      if (hp <= 0 && wasAlive) {
        a.alive = false; a.deadT = 0; a.deaths++; a.respawnT = respawnAt ? Math.max(0, (Date.parse(respawnAt) - Date.now()) / 1000) : 5;
        const killer = a.isPlayer ? this.actors[1]! : this.player;
        if (a.isPlayer) { this.killedBy = { name:killer.name, weapon:"pistol", head:false, x:killer.x, z:killer.z }; this.streak = 0; }
        this.hud.feed(killer.name, killer.team, a.name, a.team, "pistol", false, true);
      }
      if (hp > 0 && !a.alive) this.respawn(a);
    };
    syncActor(this.player, meHp, meRespawn, meKills); syncActor(this.actors[1]!, otherHp, otherRespawn, otherKills);
    this.teamScore = [row.host_kills, row.guest_kills];
    if (row.status === "finished") this.endMatch();
    if (row.status === "cancelled") this.exit();
  }

  private updatePlayer(dt: number) {
    const p = this.player;
    if (!p.alive) { this.mdx = this.mdy = 0; return; }
    const def = p.def;
    const zoom = this.scoped ? def.zoom : p.weapon.id === "rifle" && this.aimHeld ? def.zoom : 1;
    const sens = 0.0022 * this.o.sens * (zoom < 1 ? Math.max(0.35, zoom * 1.2) : 1);
    this.lookDX = this.mdx; this.lookDY = this.mdy;
    p.yaw -= this.mdx * sens;
    p.pitch = Math.max(-1.5, Math.min(1.5, p.pitch - this.mdy * sens));
    this.mdx = this.mdy = 0;
    const k = this.keys;
    const wantCrouch = k.has("ControlLeft") || k.has("ControlRight") || k.has("KeyC");
    let target = wantCrouch ? 1 : 0;
    if (!wantCrouch && p.crouch > 0.05 && this.phys.blocked(p.x, p.y + 0.05, p.z, 0.28, 1.78)) target = p.crouch;
    p.crouch += (target - p.crouch) * Math.min(1, dt * 10);
    const walk = k.has("ShiftLeft") || k.has("ShiftRight");
    const f = (k.has("KeyW") || k.has("ArrowUp") ? 1 : 0) - (k.has("KeyS") || k.has("ArrowDown") ? 1 : 0);
    const s = (k.has("KeyD") || k.has("ArrowRight") ? 1 : 0) - (k.has("KeyA") || k.has("ArrowLeft") ? 1 : 0);
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    let wx = fx * f + rx * s, wz = fz * f + rz * s;
    const wl = Math.hypot(wx, wz);
    let speed = def.moveSpeed * (walk ? 0.5 : 1) * (p.crouch > 0.5 ? 0.45 : 1) * (this.scoped ? 0.55 : 1);
    if (p.reloadT > 0) speed *= 0.9;
    if (wl > 0) { wx = (wx / wl) * speed; wz = (wz / wl) * speed; } else { wx = 0; wz = 0; }
    const acc = p.onGround ? 12 : 2.2;
    p.vx += (wx - p.vx) * Math.min(1, dt * acc); p.vz += (wz - p.vz) * Math.min(1, dt * acc);
    const prevY = p.y;
    this.phys.step(p, p.vx * dt, p.vz * dt, dt, 0.3, p.height, GRAVITY);
    if (p.onGround && p.y > prevY + 0.05) this.eyeSmooth -= p.y - prevY; // step-up smoothing
    this.eyeSmooth *= Math.exp(-dt * 14);
    // footsteps (Shift = silent walk, like Crossfire)
    const hs = Math.hypot(p.vx, p.vz);
    if (p.onGround && hs > 2.4 && !walk && p.crouch < 0.5) {
      p.stepT -= dt;
      if (p.stepT <= 0) { p.stepT = 0.36; this.sfx.step(p.x, p.y, p.z, 0.8); this.noise.push({ x: p.x, z: p.z, t: this.time, team: p.team }); if (this.noise.length > 30) this.noise.shift(); }
    }
    // fire
    const auto = def.auto;
    if (this.fireHeld && (auto || this.firePressed)) {
      if (p.weapon.id === "knife") { if (this.firePressed || p.canFire()) this.fire(p, ...this.aimDir(), false); }
      else this.fire(p, ...this.aimDir());
    }
    this.firePressed = false;
    if (p.reloadT > 0 && this.scoped) this.scoped = false;
    // ammo box: auto refill when standing next to it
    if (this.nearOwn("ammo") && Math.hypot(p.x - BASES[p.team].ammo[0], p.z - BASES[p.team].ammo[1]) < 1.15) this.resupply();
    // listener
    const L = this.sfx.listener; L.x = p.x; L.y = p.eyeY; L.z = p.z; L.yaw = p.yaw;
  }

  private animateBots(dt: number) {
    const p = this.player;
    for (let i = 1; i < this.actors.length; i++) {
      const a = this.actors[i]!, m = a.model as CharParts;
      if (!m) continue;
      m.root.position.set(a.x, a.y, a.z);
      const dist = Math.hypot(a.x - p.x, a.z - p.z);
      if (!a.alive) {
        m.root.visible = a.deadT < 2.6;
        m.gun.visible = false;
        if (m.root.visible) animateChar(m, this.animIn(a), dt, false);
        continue;
      }
      m.root.visible = a.protectT > 0 ? Math.floor(this.time * 10) % 2 === 0 : true;
      // switched weapons
      if ((m.root.userData["w"] as string) !== a.weapon.id) { m.root.userData["w"] = a.weapon.id; this.showBotGun(a); }
      animateChar(m, this.animIn(a), dt, dist > 28);
      placeGun(m, a.yaw, a.pitch, a.weapon.id === "knife");
    }
  }
  private animIn(a: Actor) {
    return { pistol: a.weapon.id === "pistol", speed: Math.hypot(a.vx, a.vz), crouch: a.crouch, pitch: a.pitch, yaw: a.yaw, alive: a.alive, deadT: a.deadT, knife: a.weapon.id === "knife", fireCd: a.fireCd, hp: a.hp, reload: a.reloadT > 0, onGround: a.onGround };
  }

  private render(dt: number) {
    const p = this.player;
    this.animateBots(dt);
    this.decals.update(this.time);
    this.particles.update(this.state === "play" ? dt : 0);
    this.ballR.draw(this.balls, this.paintColors);
    this.arena.update(this.time);
    // camera
    const cam = this.camera;
    if (p.alive) {
      cam.position.set(p.x, p.eyeY + this.eyeSmooth, p.z);
      cam.rotation.set(p.pitch, p.yaw, 0);
    } else {
      // death cam: sink down and turn toward the shooter
      const t = Math.min(1, p.deadT / 0.6);
      cam.position.set(p.x, p.y + 1.6 - t * 1.2, p.z);
      if (this.killedBy) {
        const want = Math.atan2(-(this.killedBy.x - p.x), -(this.killedBy.z - p.z));
        let d = want - p.yaw; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
        p.yaw += d * Math.min(1, dt * 3);
      }
      cam.rotation.set(-0.15, p.yaw, t * 0.35);
    }
    const def = p.def;
    const zoom = this.scoped && p.alive ? def.zoom : p.alive && p.weapon.id === "rifle" && this.aimHeld ? def.zoom : 1;
    const fov = BASE_FOV * zoom;
    if (Math.abs(cam.fov - fov) > 0.05) { cam.fov += (fov - cam.fov) * Math.min(1, dt * 18); if (Math.abs(cam.fov - fov) < 0.1) cam.fov = fov; cam.updateProjectionMatrix(); }
    // name tags only for allies
    // HUD
    this.hud.vitals(p.hp, p.armor);
    this.hud.weapon(p.weapons.map((w) => ({ id: w.id, slot: WEAPONS[w.id].slot })), p.weapon.id, p.weapon.mag, p.weapon.reserve, p.reloadT > 0);
    this.hud.score(this.teamScore[0], this.teamScore[1], this.timeLeft, this.o.duel ? 15 : KILL_LIMIT);
    const speed = Math.hypot(p.vx, p.vz);
    const spread = (def.spread + p.bloom + def.moveSpread * Math.min(1, speed / def.moveSpeed) + (p.onGround ? 0 : 4)) * (p.crouch > 0.5 ? 0.65 : 1);
    const gapPx = Math.max(3, (Math.tan(spread * DEG) / Math.tan((cam.fov * DEG) / 2)) * (this.renderer.domElement.clientHeight / 2));
    this.hud.crosshair(p.weapon.id === "knife" ? 4 : gapPx, p.alive && !this.scoped && !(p.weapon.id === "sniper"));
    this.hud.scope(this.scoped && p.alive);
    this.hud.protect(p.alive && p.protectT > 0 && this.time > 1);
    if (p.alive) {
      let pr: string | null = null;
      if (this.nearOwn("portal")) pr = "<kbd>E</kbd> Sair do Paintball do Loyola (voltar ao laboratório)";
      else if (this.nearOwn("ammo")) pr = "<kbd>E</kbd> Reabastecer tinta";
      else if (this.aimName) pr = `<span style="color:#ff8a7a">${this.aimName}</span>`;
      this.hud.prompt(pr);
    } else this.hud.prompt(null);
    this.boardT -= dt;
    const showBoard = this.boardHeld || this.state === "ended";
    if (showBoard !== this.boardShown || (showBoard && this.boardT <= 0)) {
      this.boardShown = showBoard; this.boardT = 0.3;
      this.hud.board(showBoard, this.boardRows(), this.state === "ended" ? "FIM DE PARTIDA" : this.o.duel ? "X1 ONLINE · PRIMEIRO A 15 ABATES" : `${this.diff.label.toUpperCase()} · MATA-MATA EM EQUIPE`);
    }
    // enemy name under the crosshair (cheap: angle test + LOS every few frames)
    if (Math.floor(this.time * 10) !== Math.floor((this.time - dt) * 10)) this.aimName = this.findAimName();
    // viewmodel
    this.vm.update(dt, { speed, onGround: p.onGround, reload: p.reloadT, reloadTotal: this.reloadTotal || p.def.reload, switchT: p.switchT, aiming: this.aimHeld && p.weapon.id === "rifle", crouch: p.crouch, lookDX: this.lookDX, lookDY: this.lookDY });
    this.lookDX = this.lookDY = 0;
    const r = this.renderer;
    r.clear();
    r.render(this.scene, cam);
    if (p.alive && !this.scoped) { r.clearDepth(); r.render(this.vm.scene, this.vm.camera); }
  }

  private findAimName(): string {
    const p = this.player;
    if (!p.alive) return "";
    const [dx, dy, dz] = this.aimDir();
    let best = "", bd = 999;
    for (const e of this.actors) {
      if (e.team === p.team || !e.alive) continue;
      const ex = e.x - p.x, ey = e.y + 1.2 - p.eyeY, ez = e.z - p.z, d = Math.hypot(ex, ey, ez);
      if (d > 60) continue;
      const cos = (ex * dx + ey * dy + ez * dz) / d;
      if (cos < Math.cos(Math.atan(0.5 / d))) continue;
      if (!this.phys.lineOfSight(p.x, p.eyeY, p.z, e.x, e.y + 1.2, e.z)) continue;
      if (d < bd) { bd = d; best = e.name; }
    }
    return best;
  }

  private boardRows(): BoardRow[] {
    return this.actors.map((a) => ({ name: a.isPlayer ? `${a.name} (você)` : a.name, team: a.team, kills: a.kills, deaths: a.deaths, score: a.score, me: a.isPlayer, alive: a.alive, hs: a.headshots }));
  }

  // ---------------- menus ----------------
  private openMenu() {
    if (this.menuEl || this.state !== "play") return;
    this.state = "menu";
    this.keys.clear(); this.fireHeld = false; this.aimHeld = false;
    const m = (this.menuEl = document.createElement("div"));
    m.className = "pb-menu";
    m.innerHTML = `<div class="pb-panel"><h3>Pausa · Paintball do Loyola</h3><div class="pb-pad pb-stack">
      <button class="pb-btn go" data-a="resume">Continuar</button>
      <label>Sensibilidade <input type="range" min="0.2" max="3" step="0.05" value="${this.o.sens}" data-s="sens"><span>${this.o.sens.toFixed(2)}</span></label>
      <label>Volume <input type="range" min="0" max="1" step="0.05" value="${this.o.volume}" data-s="vol"><span>${Math.round(this.o.volume * 100)}%</span></label>
      <div class="pb-row3"><button class="pb-btn dark" data-a="fs">Tela cheia</button><button class="pb-btn dark" data-a="lobby">Lobby</button><button class="pb-btn shop" data-a="exit">Laboratório</button></div>
      <div class="pb-note">Dica: em tela cheia o atalho Ctrl+W do navegador fica bloqueado. Fora dela, use <b>C</b> para agachar.</div>
    </div></div>`;
    m.addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest("button") as HTMLButtonElement | null;
      if (!b) return;
      const a = b.dataset["a"];
      if (a === "resume") this.closeMenu();
      if (a === "fs") { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.().catch(() => {}); }
      if (a === "lobby") this.o.onLobby();
      if (a === "exit") this.exit();
    });
    m.addEventListener("input", (e) => {
      const t = e.target as HTMLInputElement;
      if (t.dataset["s"] === "sens") { this.o.sens = Number(t.value); (t.nextElementSibling as HTMLElement).textContent = this.o.sens.toFixed(2); }
      if (t.dataset["s"] === "vol") { this.o.volume = Number(t.value); this.sfx.setVolume(this.o.volume); (t.nextElementSibling as HTMLElement).textContent = Math.round(this.o.volume * 100) + "%"; }
      this.o.onSettings({ sens: this.o.sens, volume: this.o.volume });
    });
    this.el.appendChild(m);
  }
  private closeMenu() {
    this.menuEl?.remove(); this.menuEl = null;
    if (this.state === "menu") this.state = "play";
    this.last = performance.now();
    this.lock();
  }

  private endMatch() {
    if (this.state === "ended") return;
    this.state = "ended";
    if (document.pointerLockElement) void document.exitPointerLock();
    const p = this.player;
    const [a, b] = this.teamScore;
    const draw = a === b, won = !draw && ((p.team === 0 && a > b) || (p.team === 1 && b > a));
    const minutes = (performance.now() - this.startedAt) / 60000;
    this.o.onEnd({ won, draw, kills: p.kills, deaths: p.deaths, headshots: p.headshots, score: [a, b], minutes });
  }

  /** Shows the end-of-match panel inside the game view. */
  showEnd(html: string, onClick: (action: string) => void) {
    const e = document.createElement("div");
    e.className = "pb-end";
    e.innerHTML = html;
    e.addEventListener("click", (ev) => { const b = (ev.target as HTMLElement).closest("button") as HTMLButtonElement | null; if (b?.dataset["a"]) onClick(b.dataset["a"]); });
    this.el.appendChild(e);
  }

  /** Debug: advance the simulation with a fixed step (no rendering). */
  sim(seconds: number) { for (let t = 0; t < seconds; t += 1 / 30) this.update(1 / 30); }

  private exit() { this.o.onExit(); }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.unbind();
    if (document.pointerLockElement) void document.exitPointerLock();
    try { (navigator as unknown as { keyboard?: { unlock?: () => void } }).keyboard?.unlock?.(); } catch { /* */ }
    this.arena?.dispose();
    this.decals?.dispose(); this.particles?.dispose(); this.ballR?.dispose(); this.vm?.dispose();
    for (const a of this.actors) {
      if (!a.model) continue;
      a.model.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh || (o as THREE.Sprite).isSprite) { m.geometry?.dispose(); const mm = m.material as THREE.Material | THREE.Material[]; (Array.isArray(mm) ? mm : [mm]).forEach((x) => { (x as THREE.MeshBasicMaterial).map?.dispose?.(); x.dispose(); }); } });
    }
    this.models.dispose();
    this.sfx.dispose();
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.el.remove();
  }
}
