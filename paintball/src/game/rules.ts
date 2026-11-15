// Pure combat and economy rules. Covered by unit tests in src/test/paintball-rules.test.ts.
import { WEAPONS, type WeaponId } from "./weapons";

export type HitZone = "head" | "body" | "legs";
export const RESPAWN_SECONDS = 5;
export const SPAWN_PROTECT_SECONDS = 2;
export const MAX_HP = 100;
export const MAX_ARMOR = 100;
export const DECAL_SECONDS = 5;
export const BOTS_PER_TEAM = 6;
export const KILL_LIMIT = 40;
export const MATCH_SECONDS = 600;

export interface Vitals { hp: number; armor: number }

/** Applies one hit. Head hits are only lightly protected (the mask), body hits use the vest. */
export function applyDamage(v: Vitals, raw: number, zone: HitZone, absorb: number): { hp: number; armor: number; dealt: number } {
  const dmg = raw;
  const share = zone === "head" ? Math.min(absorb, 0.2) : zone === "legs" ? 0 : absorb;
  let armorHit = v.armor > 0 ? dmg * share : 0;
  let hpHit = dmg - armorHit;
  let armor = v.armor - armorHit;
  if (armor < 0) { hpHit += -armor; armorHit += armor; armor = 0; }
  const hp = Math.max(0, v.hp - hpHit);
  return { hp, armor, dealt: Math.min(v.hp, hpHit) };
}

export function weaponDamage(id: WeaponId, zone: HitZone, heavy = false): number {
  const w = WEAPONS[id];
  if (id === "knife") return heavy ? 90 : w.damage;
  return w.damage * (zone === "head" ? w.headMul : zone === "legs" ? w.legMul : 1);
}

/** Pistol is the automatic starting weapon, never a shop purchase. */
export function canBuy(owned: WeaponId[], id: WeaponId, xp: number): { ok: boolean; reason?: "owned" | "xp" | "invalid" } {
  if (id === "knife") return { ok: false, reason: "invalid" };
  if (owned.includes(id)) return { ok: false, reason: "owned" };
  if (id === "pistol") return { ok: false, reason: "invalid" };
  if (xp < WEAPONS[id].price) return { ok: false, reason: "xp" };
  return { ok: true };
}

/** XP earned at the end of a match. */
export function matchXp(kills: number, won: boolean, minutesPlayed: number): number {
  if (minutesPlayed < 0.5 && kills === 0) return 0;
  return Math.min(300, kills * 5 + (won ? 60 : 0) + 20);
}

/** School missions unlocked by paintball (each worth PB_MISSION_XP in the school). */
export const PB_MISSION_XP = 500;
export const PB_MISSION_KILLS = 20;
export interface PbMissionStats { matches: number; wk?: Partial<Record<WeaponId, number>> }
export function pbMissionsDone(st: PbMissionStats): string[] {
  const out: string[] = [];
  if (st.matches >= 1) out.push("pb-play");
  const wk = st.wk || {};
  if ((wk.pistol || 0) >= PB_MISSION_KILLS) out.push("pb-pistol20");
  if ((wk.rifle || 0) >= PB_MISSION_KILLS) out.push("pb-rifle20");
  if ((wk.sniper || 0) >= PB_MISSION_KILLS) out.push("pb-sniper20");
  return out;
}

export interface Difficulty {
  id: "facil" | "medio" | "dificil";
  label: string;
  reaction: number; // seconds before first shot
  aimError: number; // degrees of random aim error
  turnSpeed: number; // rad/s
  viewRange: number; // m
  fov: number; // degrees
  headChance: number;
  lead: number; // 0..1 target leading
  strafe: number; // 0..1
  burst: number; // max shots per rifle burst
  dmgTakenMul: number; // damage multiplier on the player (helps on easy)
}

export const DIFFICULTIES: Record<Difficulty["id"], Difficulty> = {
  facil: { id: "facil", label: "Fácil", reaction: 0.85, aimError: 4.2, turnSpeed: 2.6, viewRange: 32, fov: 100, headChance: 0.03, lead: 0, strafe: 0.15, burst: 3, dmgTakenMul: 0.75 },
  medio: { id: "medio", label: "Médio", reaction: 0.5, aimError: 2.2, turnSpeed: 4.2, viewRange: 48, fov: 120, headChance: 0.12, lead: 0.55, strafe: 0.5, burst: 5, dmgTakenMul: 1 },
  dificil: { id: "dificil", label: "Difícil", reaction: 0.26, aimError: 1.0, turnSpeed: 7, viewRange: 70, fov: 140, headChance: 0.28, lead: 0.95, strafe: 0.9, burst: 8, dmgTakenMul: 1 },
};
