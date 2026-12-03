import { describe, expect, it } from 'vitest';
import { DEFAULT_PHYSICS_QUESTIONS, mergeQuestions } from '../lib/physics-content';
import { applyProgressEdit, progressEditSchema, questionSchema } from '../lib/teacher-rules';

describe('Conteúdo e regras do painel docente', () => {
  it('oferece 50 questões de Física distribuídas em 10 dias', () => {
    expect(DEFAULT_PHYSICS_QUESTIONS).toHaveLength(50);
    for (let day = 1; day <= 10; day++) {
      expect(DEFAULT_PHYSICS_QUESTIONS.filter(question => question.day === day)).toHaveLength(5);
    }
  });

  it('cobre Mecânica, Termologia, Ondulatória, Óptica, Eletricidade e Física Moderna', () => {
    const topics = DEFAULT_PHYSICS_QUESTIONS.map(question => question.topic.toLocaleLowerCase('pt-BR')).join(' ');
    for (const topic of ['newton', 'termodinâmica', 'ondulatória', 'refração', 'ohm', 'fotoelétrico']) {
      expect(topics).toContain(topic);
    }
  });

  it('uma edição do professor substitui a questão padrão pelo mesmo identificador', () => {
    const original = DEFAULT_PHYSICS_QUESTIONS[0]!;
    const edited = { ...original, prompt: 'Questão revisada pelo professor?', answer: 1 };
    const merged = mergeQuestions([edited]);
    expect(merged.find(question => question.id === original.id)).toMatchObject({ prompt: 'Questão revisada pelo professor?', answer: 1 });
    expect(merged).toHaveLength(50);
  });

  it('mantém inventário, posição e missões ao editar XP, fichas, dia e acertos', () => {
    const snapshot = {
      inventory: [{ kind: 'phone' }], position: { x: 12, y: 3, z: 8 },
      progress: { display_name: 'Aluno', completed_missions: ['q-oculta'], phase: 1, correct: 2 },
    };
    const result = applyProgressEdit(snapshot, {
      userId: crypto.randomUUID(), discipline: 'Física', day: 4, correct: 19, xp: 321, points: 87,
    });
    expect(result['inventory']).toEqual(snapshot.inventory);
    expect(result['position']).toEqual(snapshot.position);
    expect(result.progress['completed_missions']).toEqual(['q-oculta']);
    expect(result.progress).toMatchObject({ discipline: 'Física', phase: 4, correct: 19, xp: 321, score: 87 });
  });

  it('aceita somente dias de 1 a 10 no progresso', () => {
    expect(progressEditSchema.safeParse({ userId: crypto.randomUUID(), discipline: 'Física', day: 11, correct: 0, xp: 0, points: 0 }).success).toBe(false);
  });

  it('exige que a resposta correta seja uma das alternativas', () => {
    const result = questionSchema.safeParse({
      discipline: 'Física', day: 1, position: 1, prompt: 'Qual alternativa é válida?',
      options: ['Primeira', 'Segunda'], answer: 2, topic: 'Revisão', explanation: 'A resposta precisa existir.', active: true,
    });
    expect(result.success).toBe(false);
  });
});
