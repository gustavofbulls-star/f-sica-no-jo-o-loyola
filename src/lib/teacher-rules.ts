import { z } from 'zod';

export const DISCIPLINES = ['Física', 'Física II', 'Física III', 'Física e Tecnociência'] as const;
export type Discipline = (typeof DISCIPLINES)[number];

export const progressEditSchema = z.object({
  userId: z.string().uuid(),
  discipline: z.enum(DISCIPLINES),
  day: z.number().int().min(1).max(10),
  correct: z.number().int().min(0).max(1000000),
  xp: z.number().int().min(0).max(1000000000),
  points: z.number().int().min(0).max(1000000000),
});
export type ProgressEdit = z.infer<typeof progressEditSchema>;

export const questionSchema = z.object({
  id: z.string().trim().min(3).max(80).regex(/^[a-zA-Z0-9:_-]+$/).optional(),
  discipline: z.enum(DISCIPLINES),
  day: z.number().int().min(1).max(10),
  position: z.number().int().min(1).max(50),
  prompt: z.string().trim().min(5).max(500),
  options: z.array(z.string().trim().min(1).max(240)).min(2).max(5),
  answer: z.number().int().min(0).max(4),
  topic: z.string().trim().min(2).max(120),
  explanation: z.string().trim().min(5).max(1000),
  active: z.boolean(),
}).refine(question => question.answer < question.options.length, {
  message: 'A resposta correta precisa ser uma das alternativas.',
  path: ['answer'],
});
export type QuestionInput = z.infer<typeof questionSchema>;
export type TeacherQuestion = Omit<QuestionInput, 'id'> & { id: string; updated_at?: string };

function asRecord(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

export function readProgress(snapshot: unknown) {
  const root = asRecord(snapshot);
  const progress = asRecord(root['progress']);
  return { root, progress };
}

export function applyProgressEdit(snapshot: unknown, edit: ProgressEdit): Record<string, unknown> & { progress: Record<string, unknown> } {
  const { root, progress } = readProgress(snapshot);
  return {
    ...root,
    progress: {
      ...progress,
      discipline: edit.discipline,
      phase: edit.day,
      correct: edit.correct,
      xp: edit.xp,
      score: edit.points,
    },
  };
}

export function progressNumber(progress: Record<string, unknown>, key: string, fallback = 0) {
  const value = progress[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

export function progressList(progress: Record<string, unknown>, key: string) {
  const value = progress[key];
  return Array.isArray(value) ? value.length : 0;
}
