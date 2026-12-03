import lessons from '../../paintball/host/physics-lessons.json';
import type { TeacherQuestion } from './teacher-rules';

export const DEFAULT_PHYSICS_QUESTIONS: TeacherQuestion[] = lessons.flatMap((lesson, lessonIndex) =>
  lesson.qs.map((question, questionIndex) => ({
    id: `fisica-${String(lessonIndex + 1).padStart(2, '0')}-${String(questionIndex + 1).padStart(2, '0')}`,
    discipline: 'Física',
    day: lessonIndex + 1,
    position: questionIndex + 1,
    prompt: question.q,
    options: question.o,
    answer: question.a,
    topic: question.topic,
    explanation: question.explanation,
    active: true,
  })),
);

export function mergeQuestions(overrides: TeacherQuestion[]) {
  const questions = new Map(DEFAULT_PHYSICS_QUESTIONS.map(question => [question.id, question]));
  for (const override of overrides) questions.set(override.id, override);
  return [...questions.values()].sort((a, b) =>
    a.discipline.localeCompare(b.discipline, 'pt-BR') || a.day - b.day || a.position - b.position,
  );
}
