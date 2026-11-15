// Flat weapon silhouettes for the shop, arsenal, HUD and kill feed.
import type { WeaponId } from "../game/weapons";

const P: Record<WeaponId, string> = {
  pistol: `<path d="M18 14h62l4 4v6H52l-3 4H40l-6 18H20l6-18-8-2z"/><rect x="84" y="17" width="16" height="4"/><circle cx="66" cy="12" r="0"/>`,
  rifle: `<path d="M8 22h22l6-6h70v8h22v4h-22v4H76l-4 6h-8l3-6H54l-6 16H36l5-16h-8l-6 6H8z"/><ellipse cx="62" cy="10" rx="13" ry="8"/><rect x="58" y="14" width="6" height="4"/><rect x="18" y="34" width="20" height="6" rx="3"/>`,
  sniper: `<path d="M4 24h26l6-6h64v7h40v3h-40v4H72l-3 6h-8l3-6H50l-6 14H32l5-14h-6l-6 5H4z"/><rect x="44" y="8" width="40" height="7" rx="3"/><rect x="50" y="15" width="4" height="3"/><rect x="74" y="15" width="4" height="3"/>`,
  knife: `<path d="M8 22h30v-4h6v4h12c30 0 50 4 70 10-24 2-46 2-70 0H44v4h-6v-4H8z"/>`,
};

export function weaponSvg(id: WeaponId, color = "currentColor"): string {
  return `<svg viewBox="0 0 144 50" fill="${color}" xmlns="http://www.w3.org/2000/svg">${P[id]}</svg>`;
}

export const ICON_HP = `<svg viewBox="0 0 24 24" fill="#3dff7a"><path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z"/></svg>`;
export const ICON_AC = `<svg viewBox="0 0 24 24" fill="#5fb4ff"><path d="M12 1l9 4v6c0 6-4 10-9 12C7 21 3 17 3 11V5z"/></svg>`;
