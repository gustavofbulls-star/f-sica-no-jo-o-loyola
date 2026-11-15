// Weapon definitions for Paintball do Loyola. Pure data: no three.js, no DOM.
export type WeaponId = "knife" | "pistol" | "rifle" | "sniper";
export type Slot = 1 | 2 | 3;

export interface WeaponDef {
  id: WeaponId;
  name: string;
  short: string;
  slot: Slot;
  price: number; // XP
  auto: boolean;
  damage: number; // body damage per paintball
  headMul: number;
  legMul: number;
  armorAbsorb: number; // share of body damage the vest absorbs
  interval: number; // seconds between shots
  mag: number;
  reserve: number;
  reload: number; // seconds
  speed: number; // paintball muzzle speed m/s
  spread: number; // hip spread (degrees)
  moveSpread: number; // extra spread at full run (degrees)
  bloomPerShot: number; // spread added per shot (degrees), recovers over time
  bloomMax: number;
  recoil: number; // view kick (degrees)
  moveSpeed: number; // m/s when running with this weapon
  zoom: number; // FOV multiplier when aiming (1 = no aim)
  scopedSpread?: number;
  range: number; // effective AI range (m)
  desc: string;
}

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  knife: {
    id: "knife", name: "Faca de Treino", short: "FACA", slot: 3, price: 0, auto: false,
    damage: 45, headMul: 1, legMul: 1, armorAbsorb: 0.3, interval: 0.45, mag: 0, reserve: 0, reload: 0,
    speed: 0, spread: 0, moveSpread: 0, bloomPerShot: 0, bloomMax: 0, recoil: 0, moveSpeed: 6.4, zoom: 1,
    range: 1.9, desc: "Ataque corpo a corpo. Com a faca empunhada você corre mais rápido. Botão direito: golpe forte.",
  },
  pistol: {
    id: "pistol", name: "Pistola Marcadora P-12", short: "PISTOLA", slot: 2, price: 0, auto: false,
    damage: 26, headMul: 4, legMul: 0.75, armorAbsorb: 0.3, interval: 0.17, mag: 12, reserve: 60, reload: 1.5,
    speed: 80, spread: 0.7, moveSpread: 1.8, bloomPerShot: 0.55, bloomMax: 3, recoil: 1.3, moveSpeed: 5.8, zoom: 1,
    range: 30, desc: "Leve e precisa. Semiautomática, ótima como arma secundária.",
  },
  rifle: {
    id: "rifle", name: "Fuzil Marcador TK-30", short: "FUZIL", slot: 1, price: 3000, auto: true,
    damage: 32, headMul: 4, legMul: 0.75, armorAbsorb: 0.3, interval: 0.095, mag: 30, reserve: 120, reload: 2.3,
    speed: 95, spread: 0.9, moveSpread: 3.2, bloomPerShot: 0.32, bloomMax: 4.2, recoil: 0.9, moveSpeed: 5.3, zoom: 0.8,
    range: 48, desc: "Automático, com carregador de 30 bolinhas. Domina a média distância.",
  },
  sniper: {
    id: "sniper", name: "Sniper Marcadora LR-5", short: "SNIPER", slot: 1, price: 3000, auto: false,
    damage: 115, headMul: 2.5, legMul: 0.8, armorAbsorb: 0.1, interval: 1.3, mag: 5, reserve: 25, reload: 3.0,
    speed: 150, spread: 7, moveSpread: 6, bloomPerShot: 0, bloomMax: 0, recoil: 4, moveSpeed: 4.8, zoom: 0.25,
    scopedSpread: 0.04, range: 90, desc: "Elimina com um tiro no corpo. Botão direito ativa a luneta.",
  },
};

export const KNIFE_HEAVY = { damage: 90, interval: 1.0 };
export const SHOP_ORDER: WeaponId[] = ["pistol", "rifle", "sniper"];

/** Stat bars (0..1) shown in the shop. */
export function weaponBars(w: WeaponDef) {
  return {
    dano: Math.min(1, w.damage / 115),
    cadencia: w.interval > 0 ? Math.min(1, 0.095 / w.interval) : 0,
    precisao: Math.max(0, 1 - (w.scopedSpread ?? w.spread) / 3),
    alcance: Math.min(1, w.range / 90),
    mobilidade: Math.min(1, (w.moveSpeed - 4) / 2.4),
  };
}
