// Paintball do Loyola — entry point. Loaded lazily by the school game when the player uses the
// portal in the physics lab. The school's render loop and input are paused while the portal is open.
import { CSS } from "./ui/styles";
import { Lobby, loadoutFor } from "./ui/lobby";
import { loadSave, writeSave, type PbSave } from "./store";
import { canBuy, matchXp, pbMissionsDone } from "./game/rules";
import { WEAPONS, type WeaponId } from "./game/weapons";
import { Sfx } from "./game/audio";
import type { Match as MatchT, MatchResult, DuelNetState, DuelRowView } from "./game/match";
import type { HitZone } from "./game/rules";

export interface PbDuel {
  id: string; selfId: string; opponentName: string; map: "v1" | "v2"; team: 0 | 1;
  onState(state: DuelNetState): void;
  onHit(weapon: WeaponId, zone: HitZone, heavy: boolean): void;
  onLeave(): void;
}

export interface PbHost {
  xp(): number;
  spendXp(n: number): boolean;
  addXp(n: number): void;
  name(): string;
  pause(): void;
  resume(): void;
  duelEnd?(): void;
}

let open_ = false;

function baseUrl(): string {
  const u = new URL(import.meta.url);
  return u.origin + u.pathname.replace(/[^/]*$/, "");
}

export function open(host: PbHost, duel?: PbDuel) {
  if (open_) return;
  open_ = true;
  host.pause();
  if (!document.getElementById("pb-style")) {
    const st = document.createElement("style");
    st.id = "pb-style"; st.textContent = CSS;
    document.head.appendChild(st);
  }
  const root = document.createElement("div");
  root.id = "pb-root";
  document.body.appendChild(root);
  const name = host.name() || "Aluno";
  const save: PbSave = loadSave(name);
  const ui = new Sfx();
  ui.init();
  ui.setVolume(save.volume);
  ui.portal();
  let lobby: Lobby | null = null;
  let match: MatchT | null = null;
  const bridge = window as unknown as { __PB_DUEL_REMOTE?:(state:DuelNetState)=>void; __PB_DUEL_UPDATE?:(row:DuelRowView)=>void };
  bridge.__PB_DUEL_REMOTE = (state) => match?.updateDuelRemote(state);
  bridge.__PB_DUEL_UPDATE = (row) => match?.applyDuel(row);
  const persist = () => { save.missions = pbMissionsDone(save.stats); writeSave(name, save); };
  const beforeUnload = (e: BeforeUnloadEvent) => { if (match) { e.preventDefault(); e.returnValue = ""; } };
  window.addEventListener("beforeunload", beforeUnload);
  const lobbyKey = (e: KeyboardEvent) => { if (!match && e.code === "Escape") { e.stopPropagation(); close(); } };
  window.addEventListener("keydown", lobbyKey, true);

  const showLobby = () => {
    match?.dispose(); match = null;
    root.innerHTML = "";
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    lobby = new Lobby(root, {
      save, name,
      xp: () => host.xp(),
      click: () => ui.click(),
      persist,
      buy: (id: WeaponId) => {
        const c = canBuy(save.owned, id, host.xp());
        const w = WEAPONS[id];
        if (!c.ok) {
          ui.bad();
          return { ok: false, msg: c.reason === "owned" ? `Você já tem a ${w.name}. Só é possível adquirir uma.` : `XP insuficiente: a ${w.name} custa ${w.price.toLocaleString("pt-BR")} XP e você tem ${Math.floor(host.xp()).toLocaleString("pt-BR")} XP.` };
        }
        if (w.price > 0 && !host.spendXp(w.price)) { ui.bad(); return { ok: false, msg: "Não foi possível descontar o XP." }; }
        save.owned.push(id);
        save.spent += w.price;
        if (id === "sniper" && !save.owned.includes("rifle")) save.primary = "sniper";
        if (id === "rifle") save.primary = "rifle";
        persist();
        ui.good();
        return { ok: true, msg: w.price ? `Você comprou a ${w.name} por ${w.price.toLocaleString("pt-BR")} XP!` : `Você pegou a ${w.name}! Ela fica no slot 2.` };
      },
      enter: () => void startMatch(),
      leave: () => close(),
    });
  };

  const startMatch = async () => {
    lobby?.dispose(); lobby = null;
    root.innerHTML = `<div class="pb-loading"><div class="ring"></div><div class="lt">Teletransportando…</div><div class="lb"><b></b></div><div class="pb-note" data-l></div></div>`;
    const bar = root.querySelector(".lb b") as HTMLElement, lab = root.querySelector("[data-l]") as HTMLElement;
    if (save.fullscreen && !document.fullscreenElement) { try { await document.documentElement.requestFullscreen(); } catch { /* not allowed */ } }
    try {
      const { Match } = await import("./game/match");
      const m: MatchT = new Match(root, {
        base: baseUrl(), team: duel?.team ?? save.team, difficulty: save.difficulty, map: duel?.map ?? save.map ?? "v1", loadout: duel ? ["pistol", "rifle", "sniper", "knife"] : loadoutFor(save), playerName: name,
        sens: save.sens, volume: save.volume, quality: save.quality,
        duel: duel ? { id:duel.id, selfId:duel.selfId, opponentName:duel.opponentName, onState:duel.onState, onHit:duel.onHit } : undefined,
        onProgress: (p, l) => { bar.style.width = `${Math.round(p * 100)}%`; lab.textContent = l; },
        onExit: () => close(),
        onLobby: () => showLobby(),
        onSettings: (s) => { save.sens = s.sens; save.volume = s.volume; persist(); },
        onKill: (w: WeaponId) => { save.stats.wk = save.stats.wk || {}; save.stats.wk[w] = (save.stats.wk[w] || 0) + 1; persist(); },
        onEnd: (r: MatchResult) => {
          const xp = duel ? (r.won ? 100 : 0) : matchXp(r.kills, r.won, r.minutes);
          save.stats.kills += r.kills; save.stats.deaths += r.deaths; save.stats.headshots += r.headshots; save.stats.matches++;
          if (r.won) save.stats.wins++;
          if (!duel) save.stats.xp += xp;
          persist();
          if (!duel && xp > 0) host.addXp(xp);
          const res = r.draw ? "EMPATE" : r.won ? "VITÓRIA!" : "DERROTA";
          if (duel) {
            m.showEnd(`<div class="pb-panel"><h3>X1 encerrado · ${r.score[0]} × ${r.score[1]}</h3><div class="pb-pad"><div class="res ${r.won ? "win" : "lose"}">${res}</div><p>${r.won ? "Você alcançou 15 abates e ganhou 100 XP." : "Seu adversário alcançou 15 abates primeiro."}</p><p>Voltando ao lugar onde você estava no colégio…</p><button class="pb-btn go" data-a="exit">Voltar agora</button></div></div>`, () => close());
            setTimeout(() => { if (match === m) close(); }, 5000);
          } else m.showEnd(`<div class="pb-panel"><h3>Fim de partida · ${r.score[0]} × ${r.score[1]}</h3><div class="pb-pad">
            <div class="res ${r.won ? "win" : r.draw ? "" : "lose"}">${res}</div>
            <div class="pb-statgrid"><div><b>${r.kills}</b><span>Abates</span></div><div><b>${r.deaths}</b><span>Mortes</span></div><div><b>${r.headshots}</b><span>Headshots</span></div><div><b style="color:#ffd166">+${xp}</b><span>XP ganho</span></div></div>
            <div class="pb-row3"><button class="pb-btn go" data-a="again">Jogar de novo</button><button class="pb-btn dark" data-a="lobby">Lobby do portal</button><button class="pb-btn shop" data-a="exit">Laboratório</button></div></div></div>`,
            (a) => { if (a === "again") void startMatch(); else if (a === "lobby") showLobby(); else close(); });
        },
      });
      match = m;
      await m.init();
      root.querySelector(".pb-loading")?.remove();
      m.lock();
      (window as unknown as { __pb?: unknown }).__pb = location.search.includes("pbdebug") ? m : undefined;
    } catch (err) {
      console.error("[Paintball do Loyola]", err);
      match?.dispose(); match = null;
      showLobby();
      alert("Não foi possível abrir o Paintball do Loyola: " + (err instanceof Error ? err.message : String(err)));
    }
  };

  const close = () => {
    const unfinishedDuel = !!duel && !!match && match.state !== "ended";
    match?.dispose(); match = null;
    lobby?.dispose(); lobby = null;
    window.removeEventListener("beforeunload", beforeUnload);
    window.removeEventListener("keydown", lobbyKey, true);
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    ui.dispose();
    root.remove();
    delete bridge.__PB_DUEL_REMOTE; delete bridge.__PB_DUEL_UPDATE;
    open_ = false;
    host.resume();
    if (unfinishedDuel) duel?.onLeave();
    if (duel) host.duelEnd?.();
  };

  if (duel) void startMatch(); else showLobby();
}

/** XP spent on paintball weapons (the school adds it back when computing skill levels). */
export function spent(name: string): number { return loadSave(name).spent || 0; }
