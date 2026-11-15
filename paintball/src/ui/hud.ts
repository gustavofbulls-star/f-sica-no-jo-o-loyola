// Crossfire-style HUD: HP / colete, weapon + ammo, team score + timer, kill feed, hit markers,
// damage direction, paint splats on screen, death countdown and scoreboard. No minimap by design.
import { splatCanvas } from "../game/fx";
import { weaponSvg, ICON_AC, ICON_HP } from "./icons";
import type { WeaponId } from "../game/weapons";
import { WEAPONS } from "../game/weapons";
import { TEAM_INFO } from "../world/layout";

const h = (tag: string, cls = "", html = "") => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

export interface BoardRow { name: string; team: number; kills: number; deaths: number; score: number; me: boolean; alive: boolean; hs: number }

export class Hud {
  el: HTMLElement;
  private hpBox: HTMLElement; private acBox: HTMLElement; private hpNum: HTMLElement; private acNum: HTMLElement; private hpBar: HTMLElement; private acBar: HTMLElement;
  private slots: HTMLElement; private wIcon: HTMLElement; private wName: HTMLElement; private ammo: HTMLElement; private reload: HTMLElement;
  private sa: HTMLElement; private sb: HTMLElement; private st: HTMLElement;
  private feedEl: HTMLElement; private hit: HTMLElement; private killMsgEl: HTMLElement; private promptEl: HTMLElement;
  private dirs: HTMLElement; private splats: HTMLElement; private vign: HTMLElement; private dmgLog: HTMLElement;
  private cross: HTMLElement; private crossParts: HTMLElement[]; private scopeEl: HTMLElement; private deadEl: HTMLElement; private boardEl: HTMLElement; private protectEl: HTMLElement;
  private lastW = ""; private lastAmmo = ""; private lastVit = ""; private lastScore = "";
  private splatCache: Map<string, HTMLCanvasElement[]> = new Map();

  constructor(parent: HTMLElement) {
    const el = (this.el = h("div", "pb-hud"));
    this.splats = el.appendChild(h("div", "pb-splats"));
    this.vign = el.appendChild(h("div", "pb-vign"));
    this.scopeEl = el.appendChild(h("div", "pb-scope pb-hidden", "<i></i>"));
    this.cross = el.appendChild(h("div", "pb-cross"));
    this.crossParts = ["u", "d", "l", "r", "dot"].map((c) => this.cross.appendChild(h("i", c)));
    this.hit = el.appendChild(h("div", "pb-hit"));
    this.dirs = el.appendChild(h("div", "pb-dirs"));
    // vitals
    const vit = el.appendChild(h("div", "pb-vit"));
    this.hpBox = vit.appendChild(h("div", "pb-vbox", `<div class="lab">HP</div><div class="num">${ICON_HP}<span>100</span></div><div class="bar"><b style="width:100%"></b></div>`));
    this.acBox = vit.appendChild(h("div", "pb-vbox ac", `<div class="lab">COLETE</div><div class="num">${ICON_AC}<span>100</span></div><div class="bar"><b style="width:100%"></b></div>`));
    this.hpNum = this.hpBox.querySelector("span")!; this.acNum = this.acBox.querySelector("span")!;
    this.hpBar = this.hpBox.querySelector("b")!; this.acBar = this.acBox.querySelector("b")!;
    this.dmgLog = el.appendChild(h("div", "pb-dmg"));
    // weapon
    const wep = el.appendChild(h("div", "pb-wep"));
    this.slots = wep.appendChild(h("div", "pb-slots"));
    this.reload = wep.appendChild(h("div", "pb-reload"));
    const wb = wep.appendChild(h("div", "pb-wbox"));
    this.wIcon = wb.appendChild(h("div"));
    const wcol = wb.appendChild(h("div"));
    this.wName = wcol.appendChild(h("div", "wn"));
    this.ammo = wcol.appendChild(h("div", "pb-ammo"));
    // score
    const sc = el.appendChild(h("div", "pb-score"));
    this.sa = sc.appendChild(h("div", "s a"));
    this.st = sc.appendChild(h("div", "t"));
    this.sb = sc.appendChild(h("div", "s b"));
    this.feedEl = el.appendChild(h("div", "pb-feed"));
    this.killMsgEl = el.appendChild(h("div", "pb-killmsg"));
    this.promptEl = el.appendChild(h("div", "pb-prompt pb-hidden"));
    this.protectEl = el.appendChild(h("div", "pb-protect pb-hidden", "PROTEÇÃO DE RENASCIMENTO"));
    this.deadEl = el.appendChild(h("div", "pb-dead pb-hidden"));
    this.boardEl = el.appendChild(h("div", "pb-board pb-hidden"));
    parent.appendChild(el);
  }

  vitals(hp: number, ac: number) {
    const k = `${Math.ceil(hp)}|${Math.ceil(ac)}`;
    if (k === this.lastVit) return; this.lastVit = k;
    this.hpNum.textContent = String(Math.ceil(hp)); this.acNum.textContent = String(Math.ceil(ac));
    this.hpBar.style.width = `${hp}%`; this.acBar.style.width = `${ac}%`;
    this.hpBox.classList.toggle("low", hp <= 30);
    this.vign.style.opacity = hp <= 30 ? String(0.35 + (30 - hp) / 60) : "0";
  }

  weapon(slots: { id: WeaponId; slot: number }[], cur: WeaponId, mag: number, reserve: number, reloading: boolean) {
    const wk = slots.map((s) => s.id).join(",") + "|" + cur;
    if (wk !== this.lastW) {
      this.lastW = wk;
      this.slots.innerHTML = slots.map((s) => `<div class="${s.id === cur ? "on" : ""}">${s.slot} ${WEAPONS[s.id].short}</div>`).join("");
      this.wIcon.innerHTML = weaponSvg(cur, "#e9edf2");
      this.wName.textContent = WEAPONS[cur].name;
    }
    const ak = cur === "knife" ? "knife" : `${mag}|${reserve}|${reloading}`;
    if (ak !== this.lastAmmo) {
      this.lastAmmo = ak;
      if (cur === "knife") { this.ammo.innerHTML = "∞"; this.ammo.classList.remove("low"); }
      else { this.ammo.innerHTML = `${mag}<small> / ${reserve}</small>`; this.ammo.classList.toggle("low", mag <= Math.ceil(WEAPONS[cur].mag * 0.25)); }
      this.reload.textContent = reloading ? "RECARREGANDO…" : cur !== "knife" && mag === 0 && reserve === 0 ? "SEM TINTA — VOLTE À BASE" : "";
    }
  }

  score(a: number, b: number, time: number, limit: number) {
    const m = Math.max(0, Math.floor(time / 60)), s = Math.max(0, Math.floor(time % 60));
    const k = `${a}|${b}|${m}:${s}`;
    if (k === this.lastScore) return; this.lastScore = k;
    this.sa.innerHTML = `${a}<small>${TEAM_INFO[0].name}</small>`;
    this.sb.innerHTML = `${b}<small>${TEAM_INFO[1].name.toUpperCase()}</small>`;
    this.st.innerHTML = `${m}:${String(s).padStart(2, "0")}<small>META ${limit}</small>`;
  }

  feed(k: string, kt: number, v: string, vt: number, w: WeaponId, head: boolean, me: boolean) {
    const d = h("div", me ? "me" : "", `<span class="${kt ? "kb" : "ka"}">${k}</span>${weaponSvg(w, "#e9edf2")}${head ? '<span class="pb-hs">HS</span>' : ""}<span class="${vt ? "kb" : "ka"}">${v}</span>`);
    this.feedEl.appendChild(d);
    while (this.feedEl.children.length > 6) this.feedEl.firstChild?.remove();
    setTimeout(() => d.remove(), 6200);
  }

  hitmarker(head: boolean) {
    this.hit.className = "pb-hit";
    void this.hit.offsetWidth;
    this.hit.className = "pb-hit show" + (head ? " head" : "");
  }

  killMsg(text: string, head: boolean, sub = "") {
    this.killMsgEl.innerHTML = `<div class="big ${head ? "hs" : ""}">${text}</div>${sub ? `<div class="sm">${sub}</div>` : ""}`;
  }

  prompt(html: string | null) {
    if (!html) { this.promptEl.classList.add("pb-hidden"); return; }
    if (this.promptEl.innerHTML !== html) this.promptEl.innerHTML = html;
    this.promptEl.classList.remove("pb-hidden");
  }

  damageDir(angle: number) {
    const d = h("div");
    d.style.transform = `rotate(${angle}rad)`;
    this.dirs.appendChild(d);
    setTimeout(() => d.remove(), 1100);
  }

  damageText(t: string) {
    const d = h("div", "", t);
    this.dmgLog.appendChild(d);
    while (this.dmgLog.children.length > 4) this.dmgLog.firstChild?.remove();
    setTimeout(() => d.remove(), 3000);
  }

  /** Paint splat on the screen in the shooter's paint color. */
  splat(color: string, big = false) {
    let list = this.splatCache.get(color);
    if (!list) {
      list = [];
      for (let i = 0; i < 4; i++) {
        const src = splatCanvas(256, 0.31 + i * 0.17);
        const c = document.createElement("canvas"); c.width = c.height = 256;
        const g = c.getContext("2d")!;
        g.drawImage(src, 0, 0);
        g.globalCompositeOperation = "source-in";
        const grd = g.createRadialGradient(128, 118, 10, 128, 128, 130);
        grd.addColorStop(0, "#ffffff"); grd.addColorStop(0.18, color); grd.addColorStop(1, color);
        g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
        list.push(c);
      }
      this.splatCache.set(color, list);
    }
    const src = list[Math.floor(Math.random() * list.length)]!;
    const c = document.createElement("canvas"); c.width = c.height = 256;
    c.getContext("2d")!.drawImage(src, 0, 0);
    const size = (big ? 0.55 : 0.32 + Math.random() * 0.18) * Math.min(innerWidth, innerHeight);
    c.style.width = c.style.height = size + "px";
    c.style.left = Math.random() * (innerWidth - size * 0.6) - size * 0.2 + "px";
    c.style.top = Math.random() * (innerHeight - size * 0.6) - size * 0.2 + "px";
    c.style.rotate = Math.random() * 360 + "deg";
    this.splats.appendChild(c);
    while (this.splats.children.length > 7) this.splats.firstChild?.remove();
    setTimeout(() => c.remove(), 2700);
  }
  clearSplats() { this.splats.innerHTML = ""; }

  crosshair(gapPx: number, visible: boolean) {
    this.cross.style.display = visible ? "" : "none";
    if (!visible) return;
    const g = Math.round(gapPx);
    const [u, d, l, r] = this.crossParts;
    u!.style.top = `${-g - 9}px`; d!.style.top = `${g}px`; l!.style.left = `${-g - 9}px`; r!.style.left = `${g}px`;
  }
  scope(on: boolean) { this.scopeEl.classList.toggle("pb-hidden", !on); }
  protect(on: boolean) { this.protectEl.classList.toggle("pb-hidden", !on); }

  dead(show: boolean, killer = "", weapon: WeaponId = "pistol", count = 0, head = false) {
    if (!show) { this.deadEl.classList.add("pb-hidden"); return; }
    this.deadEl.classList.remove("pb-hidden");
    this.deadEl.innerHTML = `<div class="k">ELIMINADO POR ${killer.toUpperCase()} · ${WEAPONS[weapon].short}${head ? " · HEADSHOT" : ""}</div><div class="c">${Math.ceil(count)}</div><div class="h">RENASCENDO NA BASE</div>`;
  }

  board(show: boolean, rows: BoardRow[] = [], title = "") {
    this.boardEl.classList.toggle("pb-hidden", !show);
    if (!show) return;
    const tbl = (t: number) => {
      const r = rows.filter((x) => x.team === t).sort((a, b) => b.score - a.score);
      return `<table class="${t ? "tb" : "ta"}"><tr><th>${TEAM_INFO[t as 0 | 1].name.toUpperCase()}</th><th>ABATES</th><th>MORTES</th><th>HS</th><th>PONTOS</th></tr>${r
        .map((x) => `<tr class="${x.me ? "me" : ""} ${x.alive ? "" : "dead"}"><td>${x.name}</td><td>${x.kills}</td><td>${x.deaths}</td><td>${x.hs}</td><td>${x.score}</td></tr>`)
        .join("")}</table>`;
    };
    this.boardEl.innerHTML = `<div class="bh"><span>PAINTBALL DO LOYOLA</span><span>${title}</span></div><div class="cols">${tbl(0)}${tbl(1)}</div>`;
  }
}
