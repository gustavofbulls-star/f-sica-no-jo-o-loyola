import { describe, it, expect } from 'vitest';
import { pointsToXp, loginEmail, DUEL_KILLS, DUEL_XP, DUEL_WEAPONS, schoolClock } from '../lib/online-rules';
describe('Regras online do Loyola', () => {
  it('troca exatamente 5 pontos por 1 XP e mantém resto', () => { expect(pointsToXp(12)).toEqual({ xp: 2, spent: 10, remaining: 2 }); expect(pointsToXp(4)).toEqual({ xp:0, spent:0, remaining:4 }); });
  it('X1 termina aos 15 abates e premia 100 XP', () => { expect(DUEL_KILLS).toBe(15); expect(DUEL_XP).toBe(100); });
  it('X1 libera pistola, fuzil e sniper', () => { expect(DUEL_WEAPONS).toEqual(['pistol','rifle','sniper']); });
  it('login é normalizado sem precisar de e-mail real', () => { expect(loginEmail(' Aluno_1 ')).toBe('aluno_1@loyola.local'); expect(() => loginEmail('../bad')).toThrow(); });
  it('relógio compartilhado percorre 10 dias', () => { const base=Date.UTC(2026,10,15);expect(schoolClock(base+9*1800*1000).phase).toBe(9);expect(schoolClock(base+10*1800*1000).phase).toBe(0); });
});