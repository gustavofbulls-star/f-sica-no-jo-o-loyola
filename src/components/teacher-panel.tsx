import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import {
  ArrowLeft, BookOpenCheck, Download, GraduationCap, Pencil, Plus, RefreshCw,
  Search, Trash2, Users, Wifi,
} from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { loginEmail } from '@/lib/online-rules';
import {
  deleteTeacherQuestion, getTeacherDashboard, getTeacherQuestions,
  saveTeacherQuestion, updateStudentProgress,
} from '@/lib/teacher.functions';
import { DISCIPLINES, type ProgressEdit, type TeacherQuestion } from '@/lib/teacher-rules';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';

type Student = {
  userId: string;
  username: string;
  nickname: string;
  discipline: string;
  day: number;
  correct: number;
  xp: number;
  points: number;
  missions: number;
  experiments: number;
  discoveries: number;
  online: boolean;
  room: string;
  updatedAt: string | null;
};

const emptyQuestion: TeacherQuestion = {
  id: '', discipline: 'Física', day: 1, position: 1, prompt: '',
  options: ['', '', '', ''], answer: 0, topic: '', explanation: '', active: true,
};

export function TeacherPanel() {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [students, setStudents] = useState<Student[]>([]);
  const [questions, setQuestions] = useState<TeacherQuestion[]>([]);
  const [tab, setTab] = useState<'students' | 'questions'>('students');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [questionSearch, setQuestionSearch] = useState('');
  const [discipline, setDiscipline] = useState('Física');
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editingQuestion, setEditingQuestion] = useState<TeacherQuestion | null>(null);
  const dashboardFn = useServerFn(getTeacherDashboard);
  const questionsFn = useServerFn(getTeacherQuestions);
  const deleteFn = useServerFn(deleteTeacherQuestion);

  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => { setUser(data.user); setChecking(false); });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setChecking(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const load = useCallback(async (quiet = false) => {
    if (!quiet) setLoading(true);
    setError('');
    try {
      const [dashboard, bank] = await Promise.all([dashboardFn(), questionsFn()]);
      setStudents(dashboard.students);
      setQuestions(bank);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível carregar o painel.');
    } finally {
      setLoading(false);
    }
  }, [dashboardFn, questionsFn]);

  useEffect(() => { if (user) void load(); }, [user?.id, load]);
  useEffect(() => {
    if (!user) return;
    const timer = window.setInterval(() => void load(true), 15000);
    return () => window.clearInterval(timer);
  }, [user?.id, load]);

  const visibleStudents = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('pt-BR');
    return students.filter(student => student.userId !== user?.id && (!term ||
      `${student.nickname} ${student.username}`.toLocaleLowerCase('pt-BR').includes(term)));
  }, [students, search, user?.id]);

  const visibleQuestions = useMemo(() => {
    const term = questionSearch.trim().toLocaleLowerCase('pt-BR');
    return questions.filter(question => question.discipline === discipline && (!term ||
      `${question.prompt} ${question.topic}`.toLocaleLowerCase('pt-BR').includes(term)));
  }, [questions, discipline, questionSearch]);

  const exportCsv = () => {
    const rows = [
      ['Aluno', 'Login', 'Disciplina', 'Dia', 'Acertos', 'XP', 'Fichas', 'Missões', 'Online', 'Sala', 'Atualizado em'],
      ...visibleStudents.map(student => [
        student.nickname, student.username, student.discipline, student.day, student.correct,
        student.xp, student.points, student.missions, student.online ? 'Sim' : 'Não', student.room,
        student.updatedAt ? new Date(student.updatedAt).toLocaleString('pt-BR') : '',
      ]),
    ];
    const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(';')).join('\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'progresso-alunos-joao-loyola.csv';
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const removeQuestion = async (question: TeacherQuestion) => {
    const standard = question.id.startsWith('fisica-');
    if (!window.confirm(standard ? 'Desativar esta questão padrão?' : 'Excluir esta questão criada por você?')) return;
    setError('');
    try {
      await deleteFn({ data: { id: question.id } });
      setNotice(standard ? 'Questão padrão desativada.' : 'Questão excluída.');
      await load(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível alterar a questão.');
    }
  };

  if (checking) return <main className="teacher-theme grid min-h-screen place-items-center bg-background text-foreground">Carregando…</main>;
  if (!user) return <TeacherLogin onError={setError} error={error} />;

  return (
    <main className="teacher-theme min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground"><GraduationCap /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Física no João Loyola</p>
              <h1 className="text-xl font-bold">Painel do professor</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => void load()} disabled={loading}><RefreshCw className={loading ? 'animate-spin' : ''} />Atualizar</Button>
            <Button variant="ghost" asChild><Link to="/"><ArrowLeft />Voltar ao jogo</Link></Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8">
        {error && <div role="alert" className="mb-5 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">{error}</div>}
        {notice && <div className="mb-5 rounded-xl border border-primary/30 bg-primary/10 p-4 text-sm">{notice}</div>}
        <section className="grid gap-4 sm:grid-cols-3">
          <Summary icon={<Users />} label="Estudantes" value={visibleStudents.length} detail="contas acompanhadas" />
          <Summary icon={<Wifi />} label="Jogando agora" value={visibleStudents.filter(student => student.online).length} detail="presença nas últimas 20 s" />
          <Summary icon={<BookOpenCheck />} label="Questões ativas" value={questions.filter(question => question.active).length} detail={`${questions.length} no banco de conteúdo`} />
        </section>

        <nav className="mt-7 flex gap-2 border-b border-border" aria-label="Áreas do painel">
          <button className={`border-b-2 px-4 py-3 text-sm font-semibold ${tab === 'students' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`} onClick={() => setTab('students')}>Alunos</button>
          <button className={`border-b-2 px-4 py-3 text-sm font-semibold ${tab === 'questions' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`} onClick={() => setTab('questions')}>Questões</button>
        </nav>

        {tab === 'students' ? (
          <section className="pt-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <label className="relative min-w-64 flex-1 sm:max-w-md">
                <span className="sr-only">Buscar aluno</span><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar por nome ou login" className="h-10 w-full rounded-lg border border-input bg-card pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
              </label>
              <Button variant="outline" onClick={exportCsv} disabled={!visibleStudents.length}><Download />Exportar CSV</Button>
            </div>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full min-w-[980px] text-left text-sm">
                <thead className="bg-secondary text-xs uppercase tracking-wide text-muted-foreground">
                  <tr><th className="p-3">Aluno</th><th className="p-3">Disciplina / dia</th><th className="p-3">Acertos</th><th className="p-3">XP</th><th className="p-3">Fichas</th><th className="p-3">Missões</th><th className="p-3">Atualização</th><th className="p-3"><span className="sr-only">Ações</span></th></tr>
                </thead>
                <tbody>
                  {visibleStudents.map(student => (
                    <tr key={student.userId} className="border-t border-border">
                      <td className="p-3"><div className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${student.online ? 'bg-primary' : 'bg-muted-foreground/40'}`} /><div><b>{student.nickname}</b><small className="block text-muted-foreground">@{student.username}{student.online && student.room ? ` · ${student.room}` : ''}</small></div></div></td>
                      <td className="p-3">{student.discipline}<small className="block text-muted-foreground">Dia {student.day}</small></td>
                      <td className="p-3">{student.correct}</td><td className="p-3 font-semibold text-primary">{student.xp.toLocaleString('pt-BR')}</td><td className="p-3">{student.points.toLocaleString('pt-BR')}</td><td className="p-3">{student.missions}</td>
                      <td className="p-3 text-xs text-muted-foreground">{student.updatedAt ? new Date(student.updatedAt).toLocaleString('pt-BR') : 'Sem salvamento'}</td>
                      <td className="p-3"><Button size="sm" variant="outline" onClick={() => setEditingStudent(student)}><Pencil />Editar</Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!visibleStudents.length && <p className="p-8 text-center text-sm text-muted-foreground">Nenhum estudante encontrado.</p>}
            </div>
          </section>
        ) : (
          <section className="pt-5">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div className="flex flex-1 flex-wrap gap-3">
                <label className="text-xs font-semibold">Disciplina<select value={discipline} onChange={event => setDiscipline(event.target.value)} className="mt-1 block h-10 rounded-lg border border-input bg-card px-3 text-sm">{DISCIPLINES.map(item => <option key={item}>{item}</option>)}</select></label>
                <label className="relative min-w-60 flex-1 sm:max-w-sm"><span className="sr-only">Buscar questão</span><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input value={questionSearch} onChange={event => setQuestionSearch(event.target.value)} placeholder="Buscar enunciado ou tema" className="h-10 w-full rounded-lg border border-input bg-card pl-10 pr-3 text-sm" /></label>
              </div>
              <Button onClick={() => setEditingQuestion({ ...emptyQuestion, discipline: discipline as TeacherQuestion['discipline'], position: Math.max(0, ...questions.filter(question => question.discipline === discipline && question.day === 1).map(question => question.position)) + 1 })}><Plus />Nova questão</Button>
            </div>
            <p className="mb-4 text-xs text-muted-foreground">As alterações entram nas aulas quando o aluno entrar novamente no modo online. O modo offline conserva as questões padrão.</p>
            <div className="grid gap-3">
              {visibleQuestions.map(question => (
                <article key={question.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1"><div className="mb-2 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-secondary px-2 py-1">Dia {question.day} · Questão {question.position}</span><span className="rounded-full bg-secondary px-2 py-1">{question.topic}</span><span className={`rounded-full px-2 py-1 ${question.active ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground'}`}>{question.active ? 'Ativa' : 'Desativada'}</span></div><h2 className="font-semibold">{question.prompt}</h2><p className="mt-2 text-xs text-muted-foreground">Resposta: {question.options[question.answer]}</p></div>
                    <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => setEditingQuestion(question)}><Pencil />Editar</Button><Button size="sm" variant="ghost" onClick={() => void removeQuestion(question)}><Trash2 />{question.id.startsWith('fisica-') ? 'Desativar' : 'Excluir'}</Button></div>
                  </div>
                </article>
              ))}
              {!visibleQuestions.length && <p className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">Nenhuma questão nesta disciplina. Use “Nova questão” para começar.</p>}
            </div>
          </section>
        )}
      </div>

      <StudentEditor student={editingStudent} onClose={() => setEditingStudent(null)} onSaved={async () => { setEditingStudent(null); setNotice('Progresso do aluno atualizado.'); await load(true); }} />
      <QuestionEditor question={editingQuestion} onClose={() => setEditingQuestion(null)} onSaved={async () => { setEditingQuestion(null); setNotice('Questão salva.'); await load(true); }} />
    </main>
  );
}

function Summary({ icon, label, value, detail }: { icon: React.ReactNode; label: string; value: number; detail: string }) {
  return <article className="rounded-xl border border-border bg-card p-5"><div className="flex items-center justify-between text-muted-foreground"><span className="text-sm">{label}</span><span className="text-primary">{icon}</span></div><strong className="mt-2 block text-3xl">{value}</strong><small className="text-muted-foreground">{detail}</small></article>;
}

function TeacherLogin({ onError, error }: { onError: (message: string) => void; error: string }) {
  const [busy, setBusy] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true); onError('');
    const form = new FormData(event.currentTarget);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({ email: loginEmail(String(form.get('login'))), password: String(form.get('password')) });
      if (authError) throw new Error('Login ou senha inválidos.');
    } catch (cause) { onError(cause instanceof Error ? cause.message : 'Não foi possível entrar.'); }
    finally { setBusy(false); }
  };
  return <main className="teacher-theme grid min-h-screen place-items-center bg-background px-5 text-foreground"><section className="w-full max-w-md rounded-2xl border border-border bg-card p-7 shadow-xl"><span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground"><GraduationCap /></span><p className="text-xs font-semibold uppercase tracking-widest text-primary">Acesso administrativo</p><h1 className="mt-1 text-2xl font-bold">Painel do professor</h1><p className="mt-2 text-sm text-muted-foreground">Entre com a conta administrativa para acompanhar alunos e gerenciar questões.</p><form onSubmit={submit} className="mt-6 grid gap-4"><label className="text-sm font-semibold">Login<input name="login" autoComplete="username" required className="mt-1 h-11 w-full rounded-lg border border-input bg-background px-3" /></label><label className="text-sm font-semibold">Senha<input name="password" type="password" autoComplete="current-password" required className="mt-1 h-11 w-full rounded-lg border border-input bg-background px-3" /></label>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button type="submit" size="lg" disabled={busy}>{busy ? 'Entrando…' : 'Entrar no painel'}</Button></form><Button variant="ghost" className="mt-3 w-full" asChild><Link to="/"><ArrowLeft />Voltar ao jogo</Link></Button></section></main>;
}

function StudentEditor({ student, onClose, onSaved }: { student: Student | null; onClose: () => void; onSaved: () => Promise<void> }) {
  const saveFn = useServerFn(updateStudentProgress);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (!student) return null;
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setBusy(true); setError('');
    const form = new FormData(event.currentTarget);
    const data: ProgressEdit = {
      userId: student.userId, discipline: String(form.get('discipline')) as ProgressEdit['discipline'],
      day: Number(form.get('day')), correct: Number(form.get('correct')),
      xp: Number(form.get('xp')), points: Number(form.get('points')),
    };
    try { await saveFn({ data }); await onSaved(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Não foi possível salvar.'); }
    finally { setBusy(false); }
  };
  return <Dialog open onOpenChange={open => { if (!open) onClose(); }}><DialogContent className="teacher-theme bg-card text-foreground"><DialogHeader><DialogTitle>Editar {student.nickname}</DialogTitle><DialogDescription>Altere os dados de progresso. O aluno verá a atualização no próximo acesso.</DialogDescription></DialogHeader><form key={`${student.userId}-${student.updatedAt}`} onSubmit={submit} className="grid gap-4"><label className="text-sm font-semibold">Disciplina<select name="discipline" defaultValue={student.discipline} className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3">{DISCIPLINES.map(item => <option key={item}>{item}</option>)}</select></label><div className="grid grid-cols-2 gap-3"><NumberField name="day" label="Dia" value={student.day} min={1} max={10} /><NumberField name="correct" label="Acertos" value={student.correct} min={0} max={1000000} /><NumberField name="xp" label="XP" value={student.xp} min={0} max={1000000000} /><NumberField name="points" label="Fichas" value={student.points} min={0} max={1000000000} /></div>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button type="submit" disabled={busy}>{busy ? 'Salvando…' : 'Salvar progresso'}</Button></form></DialogContent></Dialog>;
}

function NumberField({ name, label, value, min, max }: { name: string; label: string; value: number; min: number; max: number }) {
  return <label className="text-sm font-semibold">{label}<input type="number" name={name} defaultValue={value} min={min} max={max} required className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3" /></label>;
}

function QuestionEditor({ question, onClose, onSaved }: { question: TeacherQuestion | null; onClose: () => void; onSaved: () => Promise<void> }) {
  const saveFn = useServerFn(saveTeacherQuestion);
  const [draft, setDraft] = useState<TeacherQuestion>(question ?? emptyQuestion);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { if (question) setDraft({ ...question, options: [...question.options] }); }, [question]);
  if (!question) return null;
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setBusy(true); setError('');
    try { await saveFn({ data: { ...draft, id: draft.id || undefined } }); await onSaved(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Não foi possível salvar a questão.'); }
    finally { setBusy(false); }
  };
  return <Dialog open onOpenChange={open => { if (!open) onClose(); }}><DialogContent className="teacher-theme max-h-[90vh] overflow-y-auto bg-card text-foreground sm:max-w-2xl"><DialogHeader><DialogTitle>{question.id ? 'Editar questão' : 'Nova questão'}</DialogTitle><DialogDescription>Preencha o enunciado, as alternativas e a explicação apresentada ao aluno.</DialogDescription></DialogHeader><form onSubmit={submit} className="grid gap-4"><div className="grid gap-3 sm:grid-cols-3"><label className="text-xs font-semibold">Disciplina<select value={draft.discipline} onChange={event => setDraft({ ...draft, discipline: event.target.value as TeacherQuestion['discipline'] })} className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-2">{DISCIPLINES.map(item => <option key={item}>{item}</option>)}</select></label><NumberEdit label="Dia" value={draft.day} min={1} max={10} onChange={day => setDraft({ ...draft, day })} /><NumberEdit label="Posição" value={draft.position} min={1} max={50} onChange={position => setDraft({ ...draft, position })} /></div><label className="text-sm font-semibold">Enunciado<textarea required minLength={5} maxLength={500} rows={3} value={draft.prompt} onChange={event => setDraft({ ...draft, prompt: event.target.value })} className="mt-1 w-full rounded-lg border border-input bg-background p-3" /></label><div className="grid gap-2"><span className="text-sm font-semibold">Alternativas</span>{draft.options.map((option, index) => <div key={index} className="flex items-center gap-2"><span className="w-5 text-xs text-muted-foreground">{String.fromCharCode(65 + index)}</span><input required value={option} onChange={event => { const options = [...draft.options]; options[index] = event.target.value; setDraft({ ...draft, options }); }} className="h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm" />{draft.options.length > 2 && <Button type="button" size="sm" variant="ghost" onClick={() => { const options = draft.options.filter((_, itemIndex) => itemIndex !== index); setDraft({ ...draft, options, answer: Math.min(draft.answer, options.length - 1) }); }}>Remover</Button>}</div>)}{draft.options.length < 5 && <Button type="button" size="sm" variant="outline" onClick={() => setDraft({ ...draft, options: [...draft.options, ''] })}><Plus />Adicionar alternativa</Button>}</div><label className="text-sm font-semibold">Resposta correta<select value={draft.answer} onChange={event => setDraft({ ...draft, answer: Number(event.target.value) })} className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3">{draft.options.map((option, index) => <option key={index} value={index}>{String.fromCharCode(65 + index)} — {option || 'Alternativa vazia'}</option>)}</select></label><label className="text-sm font-semibold">Tema<input required minLength={2} maxLength={120} value={draft.topic} onChange={event => setDraft({ ...draft, topic: event.target.value })} className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3" /></label><label className="text-sm font-semibold">Explicação<textarea required minLength={5} maxLength={1000} rows={3} value={draft.explanation} onChange={event => setDraft({ ...draft, explanation: event.target.value })} className="mt-1 w-full rounded-lg border border-input bg-background p-3" /></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.active} onChange={event => setDraft({ ...draft, active: event.target.checked })} />Questão ativa nas aulas online</label>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button type="submit" disabled={busy}>{busy ? 'Salvando…' : 'Salvar questão'}</Button></form></DialogContent></Dialog>;
}

function NumberEdit({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return <label className="text-xs font-semibold">{label}<input type="number" value={value} min={min} max={max} required onChange={event => onChange(Number(event.target.value))} className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-2" /></label>;
}
