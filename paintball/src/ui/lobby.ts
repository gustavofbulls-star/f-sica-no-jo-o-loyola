// The portal screen (Paintball do Loyola lobby): info, shop, arsenal, team, difficulty, enter.
import { WEAPONS, SHOP_ORDER, weaponBars, type WeaponId } from "../game/weapons";
import { canBuy, DIFFICULTIES, BOTS_PER_TEAM, KILL_LIMIT, MATCH_SECONDS, RESPAWN_SECONDS } from "../game/rules";
import { weaponSvg } from "./icons";
import type { PbSave } from "../store";
import { TEAM_INFO, type TeamId } from "../world/layout";

export interface LobbyApi {
  save: PbSave;
  name: string;
  xp(): number;
  buy(id: WeaponId): { ok: boolean; msg: string };
  persist(): void;
  enter(): void;
  leave(): void;
  click(): void;
}

const TEAM_BOTS: [string[], string[]] = [["Enzo", "Valentina", "Davi", "Helena", "Arthur", "Laura"], ["Coxinha", "Pastel", "Pão de Queijo", "Brigadeiro", "Esfiha", "Guaraná"]];
const fmt = (n: number) => Math.floor(n).toLocaleString("pt-BR");

export function loadoutFor(s: PbSave): WeaponId[] {
  const out: WeaponId[] = [];
  const prim = (["rifle", "sniper"] as WeaponId[]).filter((w) => s.owned.includes(w));
  if (prim.length === 2 && s.primary === "sniper") prim.reverse();
  out.push(...prim);
  if (s.owned.includes("pistol")) out.push("pistol");
  out.push("knife");
  return out;
}

export class Lobby {
  el: HTMLElement;
  private shopOpen = false;
  private msg = "";
  private msgOk = true;
  constructor(parent: HTMLElement, private api: LobbyApi) {
    this.el = document.createElement("div");
    this.el.className = "pb-lobby";
    parent.appendChild(this.el);
    this.el.addEventListener("click", this.onClick);
    this.render();
  }

  private onClick = (e: MouseEvent) => {
    const t = (e.target as HTMLElement).closest("[data-a]") as HTMLElement | null;
    if (!t) return;
    const a = t.dataset["a"]!, v = t.dataset["v"] ?? "";
    const s = this.api.save;
    this.api.click();
    if (a === "team") s.team = Number(v) as TeamId;
    else if (a === "map") s.map = v as "v1" | "v2";
    else if (a === "diff") s.difficulty = v as PbSave["difficulty"];
    else if (a === "quality") s.quality = v as PbSave["quality"];
    else if (a === "fs") s.fullscreen = !s.fullscreen;
    else if (a === "primary") { if (s.owned.includes(v as WeaponId)) s.primary = v as PbSave["primary"]; }
    else if (a === "shop") { this.shopOpen = true; this.msg = ""; }
    else if (a === "close") this.shopOpen = false;
    else if (a === "buy") { const r = this.api.buy(v as WeaponId); this.msg = r.msg; this.msgOk = r.ok; }
    else if (a === "enter") { this.api.persist(); this.api.enter(); return; }
    else if (a === "leave") { this.api.persist(); this.api.leave(); return; }
    this.api.persist();
    this.render();
  };

  render() {
    const s = this.api.save, xp = this.api.xp();
    const owned = (id: WeaponId) => id === "knife" || s.owned.includes(id);
    const lo = loadoutFor(s);
    const teamCard = (t: TeamId) => {
      const info = TEAM_INFO[t];
      const slots = TEAM_BOTS[t].map((n) => `<div class="pb-slot"><i></i>${n} <span style="margin-left:auto;opacity:.5">BOT</span></div>`);
      if (s.team === t) slots.unshift(`<div class="pb-slot me"><i></i>${this.api.name || "Você"} <span style="margin-left:auto">VOCÊ</span></div>`);
      return `<button class="pb-team ${t ? "b" : "a"} ${s.team === t ? "sel" : ""}" data-a="team" data-v="${t}">
        <div class="tn">${t ? "TIME DA CANTINA" : "TIME DO 3°C"}</div><div class="ts">Renasce: ${info.spawnLine} · tinta ${t ? "laranja" : "azul"}</div>${slots.join("")}</button>`;
    };
    const wrow = (id: WeaponId) => {
      const w = WEAPONS[id], have = owned(id), eq = lo.includes(id);
      const primaryPick = (id === "rifle" || id === "sniper") && have && s.owned.includes("rifle") && s.owned.includes("sniper");
      return `<div class="pb-wrow ${have ? "" : "locked"} ${eq && primaryPick && s.primary === id ? "eq" : ""}" ${primaryPick ? `data-a="primary" data-v="${id}" style="cursor:pointer"` : ""}>
        ${weaponSvg(id, have ? "#e9edf2" : "#59626e")}<div><div class="wn">${w.name}</div><div class="ws">Slot ${w.slot} · ${have ? (primaryPick ? (s.primary === id ? "Principal (tecla 1)" : "Clique p/ principal") : "Equipada") : "Bloqueada — Shop"}</div></div></div>`;
    };
    const diff = (["facil", "medio", "dificil"] as const).map((d) => `<button class="${s.difficulty === d ? "sel" : ""}" data-a="diff" data-v="${d}">${DIFFICULTIES[d].label}</button>`).join("");
    const qual = (["baixa", "media", "alta"] as const).map((q) => `<button class="${s.quality === q ? "sel" : ""}" data-a="quality" data-v="${q}">${q === "media" ? "Média" : q[0]!.toUpperCase() + q.slice(1)}</button>`).join("");
    const st = s.stats;
    this.el.innerHTML = `<div class="pb-swirl"></div><div class="pb-wrap">
      <div class="pb-top"><div class="pb-logo">Paintball do Loyola<small>PORTAL DO LABORATÓRIO DE FÍSICA</small></div>
        <div class="pb-xp"><div class="pb-chip">XP <b>${fmt(xp)}</b></div><div class="pb-chip">Abates <b>${st.kills}</b></div><div class="pb-chip">Vitórias <b>${st.wins}</b></div></div></div>
      <div class="pb-grid">
        <div class="pb-panel"><h3>Escolha seu time</h3><div class="pb-pad"><div class="pb-teams">${teamCard(0)}${teamCard(1)}</div>
          <div class="pb-note" style="margin-top:10px">Cada time tem ${BOTS_PER_TEAM} bots. Os bots enxergam, escutam passos e tiros, avisam os colegas e cercam sua posição.</div></div></div>
        <div class="pb-panel pb-info"><h3>Informações da partida</h3><div class="pb-pad">
          <p>Um portal instável no laboratório de física leva a uma <b>réplica do Colégio Loyola</b> — sem portas e sem janelas — transformada em arena de paintball.</p>
          <div class="pb-kv"><span>Modo</span><b>Mata-mata em equipe</b><span>Meta</span><b>${KILL_LIMIT} eliminações ou ${MATCH_SECONDS / 60} min</b><span>Renascer</span><b>${RESPAWN_SECONDS} s na base</b><span>Bases</span><b>Caixa de munição + portal de saída</b></div>
          <div class="pb-keys"><kbd>WASD</kbd><span>Mover · <kbd>Espaço</kbd> pular</span><kbd>Shift</kbd><span>Andar devagar (sem barulho)</span><span><kbd>Ctrl</kbd> <kbd>C</kbd></span><span>Agachar (mais precisão)</span><kbd>Mouse</kbd><span>Atirar · botão direito: mira/luneta</span><kbd>1 2 3</kbd><span>Principal · Pistola · Faca (Q troca rápida)</span><kbd>R</kbd><span>Recarregar · <kbd>E</kbd> munição/portal</span><kbd>Tab</kbd><span>Placar · <kbd>Esc</kbd> pausa</span></div>
        </div></div>
        <div class="pb-panel"><h3>Arsenal & Preparação</h3><div class="pb-pad pb-stack">
          <div class="pb-arsenal">${(["rifle", "sniper", "pistol", "knife"] as WeaponId[]).map(wrow).join("")}</div>
          <button class="pb-btn shop" data-a="shop">Shop de armas</button>
          <div><div class="pb-note" style="margin-bottom:4px">MAPA</div><div class="pb-seg"><button class="${(s.map || "v1") === "v1" ? "sel" : ""}" data-a="map" data-v="v1">Loyola V1</button><button class="${s.map === "v2" ? "sel" : ""}" data-a="map" data-v="v2">Loyola V2</button></div><div class="pb-note">${s.map === "v2" ? "V2: réplica fiel da escola, sem janelas e sem barricadas." : "V1: escola com barricadas infláveis de paintball."}</div></div>
          <div><div class="pb-note" style="margin-bottom:4px">DIFICULDADE DOS BOTS</div><div class="pb-seg">${diff}</div></div>
          <div><div class="pb-note" style="margin-bottom:4px">GRÁFICOS</div><div class="pb-seg">${qual}</div></div>
          <button class="pb-btn dark" data-a="fs">${s.fullscreen ? "☑" : "☐"} Tela cheia ao entrar (protege o Ctrl)</button>
          ${!s.owned.length ? `<div class="pb-note pb-warn">Você só tem a faca. Pegue a pistola grátis na Shop!</div>` : ""}
          <button class="pb-btn go" data-a="enter">Entrar no portal</button>
          <button class="pb-btn dark" data-a="leave">Voltar ao laboratório</button>
        </div></div>
      </div>
    </div>${this.shopOpen ? this.shopHtml(xp) : ""}`;
  }

  private shopHtml(xp: number) {
    const s = this.api.save;
    const card = (id: WeaponId) => {
      const w = WEAPONS[id], b = weaponBars(w), have = s.owned.includes(id), chk = canBuy(s.owned, id, xp);
      const bar = (n: string, v: number) => `<div class="pb-bar">${n}<div><b style="width:${Math.round(v * 100)}%"></b></div></div>`;
      const btn = have ? `<button class="pb-btn dark" disabled>Adquirida ✓</button>` : `<button class="pb-btn ${chk.ok ? "go" : "dark"}" data-a="buy" data-v="${id}" style="font-size:18px;padding:12px">${w.price ? `Comprar · ${fmt(w.price)} XP` : "Pegar grátis"}</button>`;
      return `<div class="pb-card">${weaponSvg(id, have ? "#ffd166" : "#e9edf2")}<div class="cn">${w.name}</div>
        <div class="pb-price ${w.price ? "" : "free"}">${w.price ? fmt(w.price) + " XP" : "GRÁTIS"}</div><div class="cd">${w.desc}</div>
        ${bar("Dano", b.dano)}${bar("Cadência", b.cadencia)}${bar("Precisão", b.precisao)}${bar("Alcance", b.alcance)}${bar("Mobilidade", b.mobilidade)}
        <div class="pb-note">Dano ${w.damage} · Cabeça ×${w.headMul} · Pente ${w.mag}/${w.reserve}</div>${btn}</div>`;
    };
    return `<div class="pb-modal"><div class="pb-panel"><button class="pb-close" data-a="close">✕</button><h3>Shop · Armas de paintball</h3><div class="pb-pad">
      <div class="pb-note" style="margin-bottom:10px">Seu XP: <b style="color:#ffd166;font-size:18px">${fmt(xp)}</b>. Cada arma só pode ser adquirida uma vez e fica disponível apenas dentro do Paintball do Loyola.</div>
      <div class="pb-shop">${SHOP_ORDER.map(card).join("")}</div>
      <div class="pb-msg" style="color:${this.msgOk ? "#5dff94" : "#ff8080"}">${this.msg}</div></div></div></div>`;
  }

  dispose() { this.el.removeEventListener("click", this.onClick); this.el.remove(); }
}
