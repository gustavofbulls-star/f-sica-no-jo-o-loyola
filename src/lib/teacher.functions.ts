import { createServerFn } from '@tanstack/react-start';
import type { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import type { Database } from '@/integrations/supabase/types';
import { DEFAULT_PHYSICS_QUESTIONS, mergeQuestions } from './physics-content';
import {
  DISCIPLINES,
  applyProgressEdit,
  progressEditSchema,
  progressList,
  progressNumber,
  questionSchema,
  readProgress,
  type TeacherQuestion,
} from './teacher-rules';

type Client = SupabaseClient<Database>;

async function requireAdmin(supabase: Client, userId: string) {
  const { data: admin, error } = await supabase.rpc('has_role', { _user_id: userId, _role: 'admin' });
  if (error || !admin) throw new Error('Acesso exclusivo da conta administrativa do professor.');
}

function parseQuestion(row: Record<string, unknown>): TeacherQuestion {
  return questionSchema.parse({ ...row, options: row['options'] }) as TeacherQuestion;
}

export const getTeacherDashboard = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireAdmin(context.supabase, context.userId);
    const [profilesResult, savesResult, presenceResult] = await Promise.all([
      context.supabase.from('profiles').select('id,username,nickname').order('nickname').limit(500),
      context.supabase.from('player_saves').select('user_id,snapshot,xp,points,updated_at').limit(500),
      context.supabase.from('online_players').select('user_id,room,updated_at').limit(500),
    ]);
    if (profilesResult.error || savesResult.error || presenceResult.error) {
      throw new Error('Não foi possível carregar o acompanhamento dos alunos.');
    }
    const saves = new Map(savesResult.data.map(save => [save.user_id, save]));
    const presence = new Map(presenceResult.data.map(player => [player.user_id, player]));
    const now = Date.now();
    const students = profilesResult.data.map(profile => {
      const save = saves.get(profile.id);
      const { progress } = readProgress(save?.snapshot);
      const online = presence.get(profile.id);
      const disciplineValue = progress['discipline'];
      const discipline = typeof disciplineValue === 'string' && (DISCIPLINES as readonly string[]).includes(disciplineValue)
        ? disciplineValue
        : 'Física';
      return {
        userId: profile.id,
        username: profile.username,
        nickname: profile.nickname,
        discipline,
        day: progressNumber(progress, 'phase', 1),
        correct: progressNumber(progress, 'correct'),
        xp: save?.xp ?? progressNumber(progress, 'xp'),
        points: save?.points ?? progressNumber(progress, 'score'),
        missions: progressList(progress, 'completed_missions'),
        experiments: progressList(progress, 'completed_experiments'),
        discoveries: progressList(progress, 'discoveries'),
        online: !!online && now - new Date(online.updated_at).getTime() < 20000,
        room: online?.room ?? '',
        updatedAt: save?.updated_at ?? null,
      };
    });
    return { students, serverTime: new Date().toISOString() };
  });

export const getTeacherQuestions = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireAdmin(context.supabase, context.userId);
    const { data, error } = await context.supabase.from('question_overrides').select('*').limit(1000);
    if (error) throw new Error('Não foi possível carregar as questões.');
    return mergeQuestions(data.map(row => parseQuestion(row)));
  });

export const updateStudentProgress = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(progressEditSchema)
  .handler(async ({ data, context }) => {
    await requireAdmin(context.supabase, context.userId);
    const { data: current, error: readError } = await context.supabase
      .from('player_saves').select('snapshot').eq('user_id', data.userId).maybeSingle();
    if (readError) throw new Error('Não foi possível ler o progresso atual.');
    const snapshot = applyProgressEdit(current?.snapshot, data);
    const { error } = await context.supabase.from('player_saves').upsert({
      user_id: data.userId,
      xp: data.xp,
      points: data.points,
      snapshot: snapshot as never,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error('Não foi possível salvar o progresso do aluno.');
    return { ok: true };
  });

export const saveTeacherQuestion = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(questionSchema)
  .handler(async ({ data, context }) => {
    await requireAdmin(context.supabase, context.userId);
    const id = data.id ?? `questao-${crypto.randomUUID()}`;
    const { error } = await context.supabase.from('question_overrides').upsert({
      id,
      discipline: data.discipline,
      day: data.day,
      position: data.position,
      prompt: data.prompt,
      options: data.options as never,
      answer: data.answer,
      topic: data.topic,
      explanation: data.explanation,
      active: data.active,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error('Não foi possível salvar a questão.');
    return { ok: true, id };
  });

export const deleteTeacherQuestion = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().min(3).max(80) }))
  .handler(async ({ data, context }) => {
    await requireAdmin(context.supabase, context.userId);
    const original = DEFAULT_PHYSICS_QUESTIONS.find(question => question.id === data.id);
    if (original) {
      const { error } = await context.supabase.from('question_overrides').upsert({
        ...original,
        options: original.options as never,
        active: false,
        updated_at: new Date().toISOString(),
      });
      if (error) throw new Error('Não foi possível desativar a questão padrão.');
    } else {
      const { error } = await context.supabase.from('question_overrides').delete().eq('id', data.id);
      if (error) throw new Error('Não foi possível excluir a questão.');
    }
    return { ok: true };
  });
