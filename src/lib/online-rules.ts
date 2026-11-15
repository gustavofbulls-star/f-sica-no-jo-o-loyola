export const DUEL_KILLS = 15;
export const DUEL_XP = 100;
export const DUEL_WEAPONS = ['pistol', 'rifle', 'sniper'] as const;
export function pointsToXp(points: number) {
  const safe = Number.isFinite(points) ? Math.max(0, Math.floor(points)) : 0;
  const xp = Math.floor(safe / 5);
  return { xp, spent: xp * 5, remaining: safe % 5 };
}
export function loginEmail(login: string) {
  const normalized = login.trim().toLowerCase();
  if (!/^[a-z0-9_]{3,24}$/.test(normalized)) throw new Error('Use de 3 a 24 letras, números ou _ no login.');
  return `${normalized}@loyola.local`;
}
export function schoolClock(now: number) {
  const elapsed = Math.max(0, Math.floor((now - Date.UTC(2026, 10, 15)) / 1000));
  const daySeconds = 1800;
  const within = elapsed % daySeconds;
  return { phase: Math.floor(elapsed / daySeconds) % 10, round: within >= 1050 ? 1 : 0, mode: within >= 900 && within < 1050 ? 'recess' : 'class', classT: within >= 1050 ? within - 1050 : within };
}