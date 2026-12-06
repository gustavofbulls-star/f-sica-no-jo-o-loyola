import { useEffect, useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { cancelDuel, enterOnline, hitDuel, inviteDuel, listDuels, registerPlayer, respondDuel, saveOnline, startDuel, syncDuel } from '@/lib/online.functions';
import { loginEmail } from '@/lib/online-rules';
import type { Tables } from '@/integrations/supabase/types';
import type { RealtimeChannel, User } from '@supabase/supabase-js';

type Duel = Tables<'duels'>;
type Player = { user_id: string; nickname: string; room: string; state: unknown };
const credentials = z.object({ login: z.string(), password: z.string() });
const idInput = z.object({ id: z.string().uuid() });
const postInput = z.object({ type: z.string(), data: z.unknown() });

// v6 owns the visible lobby and chat. This parent owns accounts and privileged calls.
export function OnlineGame() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [user, setUser] = useState<User | null>(null);
  const [online, setOnline] = useState(false);
  const [players, setPlayers] = useState<Player[]>([]);
  const [duels, setDuels] = useState<Duel[]>([]);
  const userRef = useRef<User | null>(null), onlineRef = useRef(false);
  const admins = useRef(new Set<string>());
  const nickname = useRef(''), activeRef = useRef<Duel | null>(null);
  const started = useRef(''), finished = useRef(''), prompted = useRef(new Set<string>());
  const schoolChannel = useRef<RealtimeChannel | null>(null), duelChannel = useRef<RealtimeChannel | null>(null);
  const register = useServerFn(registerPlayer), enter = useServerFn(enterOnline), save = useServerFn(saveOnline);
  const list = useServerFn(listDuels), invite = useServerFn(inviteDuel), respond = useServerFn(respondDuel);
  const start = useServerFn(startDuel), sync = useServerFn(syncDuel), hit = useServerFn(hitDuel), cancel = useServerFn(cancelDuel);
  const post = (type: string, data: unknown) => frame.current?.contentWindow?.postMessage({ type, data }, window.location.origin);
  const line = (text: string, actions: { label: string; action: string; data: unknown }[] = []) => post('jl-net-line', { text, actions });
  const status = () => post('jl-net-status', {
    loggedIn: !!userRef.current, online: onlineRef.current,
    nickname: nickname.current || userRef.current?.user_metadata?.['nickname'] || '', count: players.length,
    players: players.map(p => ({ ...p, admin: admins.current.has(p.user_id), me: p.user_id === userRef.current?.id })),
  });
  const setAccount = (account: User | null) => { userRef.current = account; setUser(account); };
  const join = async () => {
    if (onlineRef.current) return;
    const data = await enter();
    nickname.current = data.profile.nickname;
    onlineRef.current = true; setOnline(true);
    post('jl-online-enter', data); status();
  };

  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => setAccount(data.user));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setAccount(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => { status(); }, [user, online, players]);

  useEffect(() => {
    const listener = async (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      const message = z.object({ type: z.literal('jl-net-request'), id: z.number(), action: z.string(), data: z.unknown().optional() }).safeParse(event.data);
      if (!message.success) return;
      const m = message.data;
      try {
        if (m.action === 'status') {
          const { data } = await supabase.auth.getUser(); setAccount(data.user); status();
        } else if (m.action === 'signIn' || m.action === 'signUp') {
          const c = credentials.parse(m.data);
          if (m.action === 'signUp') await register({ data: credentials.extend({ nickname: z.string() }).parse(m.data) });
          const { data, error } = await supabase.auth.signInWithPassword({ email: loginEmail(c.login), password: c.password });
          if (error || !data.user) throw new Error('Login ou senha inválidos.');
          nickname.current = ''; setAccount(data.user); status();
        } else if (m.action === 'enter') await join();
        else if (m.action === 'signOut') {
          post('jl-online-leave', null);
          await new Promise(resolve => setTimeout(resolve, 250));
          onlineRef.current = false; setOnline(false); setPlayers([]); setDuels([]);
          started.current = ''; finished.current = ''; prompted.current.clear();
          await supabase.auth.signOut(); nickname.current = ''; setAccount(null); status();
        } else {
          const account = userRef.current;
          if (!account || !onlineRef.current) throw new Error('Entre na escola online primeiro.');
          if (m.action === 'sendChat') {
            const { text } = z.object({ text: z.string().trim().min(1).max(180) }).parse(m.data);
            const { error } = await supabase.from('game_chat').insert({ user_id: account.id, nickname: nickname.current, text });
            if (error) throw new Error('Não foi possível enviar a mensagem.');
          } else if (m.action === 'invite') {
            const row = await invite({ data: z.object({ guestId: z.string().uuid() }).parse(m.data) });
            setDuels(old => [row, ...old.filter(d => d.id !== row.id)]); line('Convite de X1 enviado.');
          } else if (m.action === 'respond' || m.action === 'start') {
            const row = m.action === 'respond'
              ? await respond({ data: idInput.extend({ accept: z.boolean() }).parse(m.data) })
              : await start({ data: idInput.extend({ map: z.enum(['v1', 'v2']) }).parse(m.data) });
            setDuels(old => [row, ...old.filter(d => d.id !== row.id)]);
          } else if (m.action === 'refresh') setDuels(await list() ?? []);
          else if (m.action === 'post') {
            const p = postInput.parse(m.data);
            if (p.type === 'jl-online-save') await save({ data: z.object({ snapshot: z.record(z.string(), z.unknown()), xp: z.number(), points: z.number() }).parse(p.data) });
            else if (p.type === 'jl-online-presence') {
              const presence = z.object({ room: z.string(), state: z.record(z.string(), z.unknown()) }).parse(p.data);
              const { error } = await supabase.from('online_players').upsert({ user_id: account.id, nickname: nickname.current, room: presence.room, state: presence.state as never, updated_at: new Date().toISOString() });
              if (error) throw new Error('Conexão com a escola interrompida.');
            } else if (p.type === 'jl-online-movement' || p.type === 'jl-duel-state') {
              const movement = z.record(z.string(), z.unknown()).parse(p.data);
              const channel = p.type === 'jl-duel-state' ? duelChannel.current : schoolChannel.current;
              await channel?.send({ type: 'broadcast', event: p.type === 'jl-duel-state' ? 'state' : 'movement', payload: { ...movement, user_id: account.id, nickname: nickname.current } });
            } else if (p.type === 'jl-duel-hit') {
              const row = await hit({ data: idInput.extend({ weapon: z.enum(['pistol', 'rifle', 'sniper', 'knife']), zone: z.enum(['head', 'body', 'legs']), heavy: z.boolean().optional() }).parse(p.data) });
              setDuels(old => [row, ...old.filter(d => d.id !== row.id)]);
            } else if (p.type === 'jl-duel-leave') {
              const row = await cancel({ data: idInput.parse(p.data) }); setDuels(old => [row, ...old.filter(d => d.id !== row.id)]);
            }
          }
        }
        frame.current?.contentWindow?.postMessage({ type: 'jl-net-response', id: m.id, data: { ok: true } }, window.location.origin);
      } catch (error) {
        frame.current?.contentWindow?.postMessage({ type: 'jl-net-response', id: m.id, error: error instanceof Error ? error.message : 'Não foi possível concluir. Tente novamente.' }, window.location.origin);
      }
    };
    window.addEventListener('message', listener);
    return () => window.removeEventListener('message', listener);
  }, [players]);

  useEffect(() => {
    if (!online || !user) return;
    const uid = user.id; let disposed = false;
    const chat = supabase.channel('loyola-chat-' + uid).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'game_chat' }, ({ new: row }) => {
      // v6 displays the sender's own message immediately.
      if (row['user_id'] !== uid) post('jl-online-chat', { ...row, admin: admins.current.has(String(row['user_id'])) });
    }).subscribe();
    const db = supabase.channel('loyola-duels-' + uid).on('postgres_changes', { event: '*', schema: 'public', table: 'duels' }, ({ new: row }) => {
      const d = row as Duel;
      if (d.id && (d.host_id === uid || d.guest_id === uid)) setDuels(old => [d, ...old.filter(x => x.id !== d.id)]);
    }).subscribe();
    const school = supabase.channel('loyola-school-v1').on('broadcast', { event: 'movement' }, ({ payload }) => {
      if (payload.user_id !== uid) { const admin = admins.current.has(String(payload.user_id)); post('jl-online-player', { ...payload, admin, aura: admin && !!payload.aura, physicsCape: admin && !!payload.physicsCape }); }
    }).subscribe();
    schoolChannel.current = school;
    const refresh = async () => {
      const { data: ids } = await supabase.rpc('admin_user_ids');
      admins.current = new Set((ids ?? []).map(String));
      const [{ data: roster }, rows] = await Promise.all([
        supabase.from('online_players').select('user_id,nickname,room,state').gte('updated_at', new Date(Date.now() - 20000).toISOString()), list(),
      ]);
      if (disposed) return;
      setPlayers(roster ?? []); post('jl-online-roster', (roster ?? []).map(p => ({ ...p, admin: admins.current.has(p.user_id) }))); setDuels(rows ?? []);
    };
    void refresh().catch(() => line('Não foi possível atualizar a lista de colegas.'));
    const timer = setInterval(() => void refresh().catch(() => {}), 5000);
    const duelTimer = setInterval(() => { const d = activeRef.current; if (d) void sync({ data: { id: d.id } }).then(row => setDuels(old => [row, ...old.filter(x => x.id !== row.id)])).catch(() => {}); }, 1000);
    return () => {
      disposed = true; clearInterval(timer); clearInterval(duelTimer); schoolChannel.current = null;
      void supabase.removeChannel(chat); void supabase.removeChannel(db); void supabase.removeChannel(school);
      void supabase.from('online_players').delete().eq('user_id', uid);
    };
  }, [online, user?.id]);

  const active = duels.find(d => d.status === 'playing' && (d.host_id === user?.id || d.guest_id === user?.id)) ?? null;
  useEffect(() => { activeRef.current = active; }, [active]);
  useEffect(() => {
    const uid = user?.id; if (!uid || !online) return;
    const name = (id: string) => players.find(p => p.user_id === id)?.nickname ?? 'Colega';
    for (const d of duels) {
      if (d.status === 'invited' && d.guest_id === uid && !prompted.current.has('invite:' + d.id)) {
        prompted.current.add('invite:' + d.id);
        line(name(d.host_id) + ' te convidou para um X1', [
          { label: 'Aceitar', action: 'respond', data: { id: d.id, accept: true } },
          { label: 'Recusar', action: 'respond', data: { id: d.id, accept: false } },
        ]);
      }
      if (d.status === 'accepted' && d.host_id === uid && !prompted.current.has('start:' + d.id)) {
        prompted.current.add('start:' + d.id);
        line(name(d.guest_id) + ' aceitou! Escolha o mapa para iniciar o X1:', [
          { label: 'Loyola 1', action: 'start', data: { id: d.id, map: 'v1' } },
          { label: 'Loyola 2', action: 'start', data: { id: d.id, map: 'v2' } },
        ]);
      }
    }
    const done = duels.find(d => d.status === 'finished' || d.status === 'cancelled');
    if (done && finished.current !== done.id) {
      finished.current = done.id; post('jl-duel-update', done);
      if (done.status === 'finished') void enter().then(data => post('jl-online-refresh', data));
    }
  }, [duels, user?.id, online]);
  useEffect(() => {
    if (!active || !user) { started.current = ''; return; }
    if (started.current !== active.id) {
      started.current = active.id;
      const opponentId = active.host_id === user.id ? active.guest_id : active.host_id;
      post('jl-duel-start', { duel: active, selfId: user.id, opponentName: players.find(p => p.user_id === opponentId)?.nickname ?? 'Adversário' });
    }
    const channel = supabase.channel('loyola-duel-' + active.id).on('broadcast', { event: 'state' }, ({ payload }) => {
      if (payload.user_id !== user.id) post('jl-duel-remote', payload);
    }).subscribe();
    duelChannel.current = channel;
    return () => { void supabase.removeChannel(channel); duelChannel.current = null; };
  }, [active?.id]);
  useEffect(() => { if (active) post('jl-duel-update', active); }, [active]);

  return <iframe ref={frame} src="/jogo.html" title="Física no João Loyola" className="fixed inset-0 h-screen w-screen border-0" allow="fullscreen; autoplay; keyboard-map" allowFullScreen />;
}
