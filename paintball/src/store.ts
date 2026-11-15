// Per-student paintball save (owned weapons, preferences, stats). Weapons live only inside the portal.
import type { WeaponId } from "./game/weapons";
import type { Difficulty } from "./game/rules";
import type { TeamId } from "./world/layout";

export interface PbSave {
  owned: WeaponId[];
  primary: "rifle" | "sniper";
  team: TeamId;
  difficulty: Difficulty["id"];
  map?: "v1" | "v2";
  sens: number;
  quality: "baixa" | "media" | "alta";
  volume: number;
  fullscreen: boolean;
  spent: number;
  stats: { kills: number; deaths: number; wins: number; matches: number; headshots: number; xp: number; wk: Partial<Record<WeaponId, number>> };
  /** School missions already earned (read by the school game). */
  missions: string[];
}

const DEFAULT: PbSave = {
  owned: ["pistol"], primary: "rifle", team: 0, difficulty: "medio", sens: 1, quality: "media", volume: 0.8, fullscreen: true, spent: 0, missions: [],
  stats: { kills: 0, deaths: 0, wins: 0, matches: 0, headshots: 0, xp: 0, wk: {} },
};

export const saveKey = (name: string) => `jl_paintball:${(name || "aluno").trim().toLowerCase()}`;

export function loadSave(name: string): PbSave {
  try {
    const raw = JSON.parse(localStorage.getItem(saveKey(name)) || "null");
    if (raw && typeof raw === "object") return { ...DEFAULT, ...raw, owned: Array.from(new Set<WeaponId>(["pistol", ...(Array.isArray(raw.owned) ? raw.owned.filter((id: string) => ["pistol", "rifle", "sniper"].includes(id)) : [])])), stats: { ...DEFAULT.stats, ...(raw.stats || {}) } };
  } catch { /* ignore */ }
  return structuredClone(DEFAULT);
}

export function writeSave(name: string, s: PbSave) {
  try { localStorage.setItem(saveKey(name), JSON.stringify(s)); } catch { /* storage full or blocked */ }
}
