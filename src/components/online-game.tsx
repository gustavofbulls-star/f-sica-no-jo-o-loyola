import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cancelDuel, enterOnline, hitDuel, inviteDuel, listDuels, registerPlayer, respondDuel, saveOnline, startDuel, syncDuel } from '@/lib/online.functions';
import { DUEL_KILLS, loginEmail } from '@/lib/online-rules';
import type { Tables } from '@/integrations/supabase/types';
import type { RealtimeChannel, User } from '@supabase/supabase-js';

type Duel = Tables<'duels'>;
type Player = { user_id:string; nickname:string; state:unknown };
type Chat = { id:number; user_id:string; nickname:string; text:string };

export function OnlineGame() {
  const [user,setUser]=useState<User|null>(null);
  const [panel,setPanel]=useState(false),[signup,setSignup]=useState(false),[busy,setBusy]=useState(false);
  const [login,setLogin]=useState(''),[nick,setNick]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState('');
  const [online,setOnline]=useState(false),[messages,setMessages]=useState<Chat[]>([]),[text,setText]=useState('');
  const [players,setPlayers]=useState<Player[]>([]),[duels,setDuels]=useState<Duel[]>([]),[map,setMap]=useState<'v1'|'v2'>('v1');
  const frame=useRef<HTMLIFrameElement>(null),duelChannel=useRef<RealtimeChannel|null>(null),activeRef=useRef<Duel|null>(null),playersRef=useRef<Player[]>([]);
  const startedRef=useRef(''),finishedRef=useRef('');
  const register=useServerFn(registerPlayer),enter=useServerFn(enterOnline),save=useServerFn(saveOnline);
  const list=useServerFn(listDuels),invite=useServerFn(inviteDuel),respond=useServerFn(respondDuel),start=useServerFn(startDuel),sync=useServerFn(syncDuel),hit=useServerFn(hitDuel),cancel=useServerFn(cancelDuel);
  const post=(type:string,data:unknown)=>frame.current?.contentWindow?.postMessage({type,data},window.location.origin);
  const myId=user?.id??'';
  const active=duels.find(d=>d.status==='playing'&&(d.host_id===myId||d.guest_id===myId))??null;
  const incoming=duels.find(d=>d.status==='invited'&&d.guest_id===myId);
  const outgoing=duels.find(d=>d.status==='invited'&&d.host_id===myId);
  const accepted=duels.find(d=>d.status==='accepted'&&d.host_id===myId);
  const nicknameFor=(id:string)=>playersRef.current.find(p=>p.user_id===id)?.nickname??(id===myId?(user?.user_metadata['nickname']??'Você'):'Adversário');

  useEffect(()=> {
    void supabase.auth.getUser().then(({data})=>setUser(data.user));
    const {data}=supabase.auth.onAuthStateChange((event,session)=> {
      if(event==='SIGNED_IN'||event==='SIGNED_OUT'||event==='USER_UPDATED')setUser(session?.user??null);
    });
    return ()=>data.subscription.unsubscribe();
  },[]);

  const join=async()=> {
    setBusy(true);setError('');
    try { const data=await enter(); setOnline(true);setPanel(false);post('jl-online-enter',data); }
    catch(e){setError(e instanceof Error?e.message:'Não foi possível entrar online.');}
    finally {setBusy(false);}
  };
  const submit=async(e:FormEvent)=> {
    e.preventDefault();setBusy(true);setError('');
    try {
      const email=loginEmail(login);
      if(signup)await register({data:{login,nickname:nick,password}});
      const {error:authError}=await supabase.auth.signInWithPassword({email,password});
      if(authError)throw new Error('Login ou senha inválidos.');
      setPassword('');await join();
    }catch(e){setError(e instanceof Error?e.message:'Não foi possível acessar a conta.');}
    finally{setBusy(false);}
  };

  useEffect(()=> {
    if(!online||!user)return;
    let disposed=false;
    const uid=user.id;
    const chatChannel=supabase.channel('loyola-chat-'+uid)
      .on('postgres_changes',{event:'INSERT',schema:'public',table:'game_chat'},({new:msg})=> {
        const row=msg as Chat;setMessages(old=>[...old.slice(-29),row]);post('jl-online-chat',row);
      }).subscribe();
    const duelDb=supabase.channel('loyola-duels-'+uid)
      .on('postgres_changes',{event:'*',schema:'public',table:'duels'},({new:row})=> {
        const duel=row as Duel;if(duel.id&&(duel.host_id===uid||duel.guest_id===uid))setDuels(old=>[duel,...old.filter(d=>d.id!==duel.id)]);
      }).subscribe();
    const school=supabase.channel('loyola-school-v1')
      .on('broadcast',{event:'movement'},({payload})=>{if(payload.user_id!==uid)post('jl-online-player',payload);})
      .subscribe();
    const refresh=async()=> {
      const [{data:roster},{data:history},duelRows]=await Promise.all([
        supabase.from('online_players').select('user_id,nickname,state').gte('updated_at',new Date(Date.now()-20000).toISOString()),
        supabase.from('game_chat').select('id,user_id,nickname,text').order('id',{ascending:false}).limit(30),
        list(),
      ]);
      if(disposed)return;
      const rows=roster??[];playersRef.current=rows;setPlayers(rows);post('jl-online-roster',rows);
      if(history)setMessages(history.reverse() as Chat[]);
      setDuels(duelRows??[]);
    };
    const listener=async(e:MessageEvent)=> {
      if(e.origin!==window.location.origin||e.source!==frame.current?.contentWindow)return;
      const {type,data}=e.data??{};
      if(type==='jl-online-save')try{await save({data});}catch{setError('Progresso ainda não salvo. Tentaremos novamente.');}
      if(type==='jl-online-presence')await supabase.from('online_players').upsert({user_id:uid,nickname:user.user_metadata['nickname']??login,room:data.room??'',state:data.state,updated_at:new Date().toISOString()});
      if(type==='jl-online-movement')await school.send({type:'broadcast',event:'movement',payload:{...data,user_id:uid}});
      if(type==='jl-duel-state'&&activeRef.current)await duelChannel.current?.send({type:'broadcast',event:'state',payload:{...data,user_id:uid}});
      if(type==='jl-duel-hit')try{const row=await hit({data});setDuels(old=>[row,...old.filter(d=>d.id!==row.id)]);}catch{/* another hit may have ended the round first */}
      if(type==='jl-duel-leave'&&data?.id)try{await cancel({data:{id:data.id}});}catch{/* already finished */}
    };
    window.addEventListener('message',listener);void refresh();
    const timer=setInterval(()=>void refresh(),5000);
    const syncTimer=setInterval(()=>{const d=activeRef.current;if(d)void sync({data:{id:d.id}}).then(row=>setDuels(old=>[row,...old.filter(x=>x.id!==row.id)])).catch(()=>{});},1000);
    return()=> {disposed=true;clearInterval(timer);clearInterval(syncTimer);window.removeEventListener('message',listener);void supabase.removeChannel(chatChannel);void supabase.removeChannel(duelDb);void supabase.removeChannel(school);void supabase.from('online_players').delete().eq('user_id',uid);};
  },[online,user?.id]);

  useEffect(()=>{activeRef.current=active;playersRef.current=players;},[active,players]);
  useEffect(()=> {
    if(!active){startedRef.current='';return;}
    post('jl-duel-update',active);
    if(startedRef.current!==active.id){
      startedRef.current=active.id;
      const opponentId=active.host_id===myId?active.guest_id:active.host_id;
      void supabase.from('profiles').select('id,nickname').in('id',[active.host_id,active.guest_id]).then(({data})=>{
        const opponent=data?.find(p=>p.id===opponentId)?.nickname??nicknameFor(opponentId);
        post('jl-duel-start',{duel:active,selfId:myId,opponentName:opponent});
      });
    }
    const channel=supabase.channel('loyola-duel-'+active.id)
      .on('broadcast',{event:'state'},({payload})=>{if(payload.user_id!==myId)post('jl-duel-remote',payload);})
      .subscribe();
    duelChannel.current=channel;
    return()=>{void supabase.removeChannel(channel);if(duelChannel.current===channel)duelChannel.current=null;};
  },[active?.id]);

  useEffect(()=>{if(active)post('jl-duel-update',active);},[active]);
  useEffect(()=> {
    const finished=duels.find(d=>(d.status==='finished'||d.status==='cancelled')&&(d.host_id===myId||d.guest_id===myId));
    if(!finished||finishedRef.current===finished.id)return;
    finishedRef.current=finished.id;post('jl-duel-update',finished);
    if(finished.status==='finished')void enter().then(data=>post('jl-online-refresh',data)).catch(()=>{});
  },[duels,myId]);

  const send=async(e:FormEvent)=> {
    e.preventDefault();if(!user||!text.trim())return;
    const {data:profile}=await supabase.from('profiles').select('nickname').eq('id',user.id).single();if(!profile)return;
    const {error:sendError}=await supabase.from('game_chat').insert({user_id:user.id,nickname:profile.nickname,text:text.trim().slice(0,180)});
    if(sendError)setError('Não foi possível enviar a mensagem.');else setText('');
  };
  const act=async(fn:()=>Promise<Duel>)=>{setBusy(true);setError('');try{const row=await fn();setDuels(old=>[row,...old.filter(d=>d.id!==row.id)]);}catch(e){setError(e instanceof Error?e.message:'Não foi possível concluir a ação.');}finally{setBusy(false);}};
  const logout=async()=> {
    post('jl-online-leave',null);await new Promise(r=>setTimeout(r,250));setOnline(false);setMessages([]);setPlayers([]);setDuels([]);
    await supabase.auth.signOut();setUser(null);
  };
  const myKills=active?(active.host_id===myId?active.host_kills:active.guest_kills):0;
  const theirKills=active?(active.host_id===myId?active.guest_kills:active.host_kills):0;

  return <>
    <iframe ref={frame} src="/jogo.html" title="Física no João Loyola" className="fixed inset-0 h-screen w-screen border-0" allow="fullscreen; autoplay; keyboard-map" allowFullScreen />
    {!active&&<div className="fixed right-3 top-3 z-[100] flex gap-2">
      <Button size="sm" onClick={()=>setPanel(!panel)}>{online?'Online · '+players.length:'Jogar online'}</Button>
      {online&&<Button size="sm" variant="secondary" onClick={()=>void logout()}>Sair da conta</Button>}
    </div>}
    {active&&<div className="fixed left-1/2 top-3 z-[100] -translate-x-1/2 rounded-md border border-border bg-card/95 px-5 py-2 text-center text-card-foreground shadow-lg">
      <strong>X1 · Você {myKills} × {theirKills} {active.host_id===myId?nicknameFor(active.guest_id):nicknameFor(active.host_id)}</strong><span className="ml-2 text-xs">Meta: {DUEL_KILLS}</span>
    </div>}
    {incoming&&<section className="fixed left-1/2 top-20 z-[103] w-[min(420px,calc(100vw-24px))] -translate-x-1/2 rounded-md border border-border bg-card p-5 text-card-foreground shadow-xl">
      <h2 className="font-serif text-xl">{nicknameFor(incoming.host_id)} te convidou para um X1</h2>
      <div className="mt-4 flex gap-2"><Button disabled={busy} onClick={()=>void act(()=>respond({data:{id:incoming.id,accept:true}}))}>Aceitar</Button><Button disabled={busy} variant="secondary" onClick={()=>void act(()=>respond({data:{id:incoming.id,accept:false}}))}>Recusar</Button></div>
    </section>}
    {panel&&!active&&<div className="fixed inset-0 z-[101] flex items-center justify-center bg-background/80 px-4">
      <section className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-md border border-border bg-card p-6 text-card-foreground">
        <Button variant="ghost" size="icon" className="absolute right-2 top-2" aria-label="Fechar conta online" onClick={()=>setPanel(false)}>×</Button>
        <h1 className="mb-5 font-serif text-2xl">Loyola Online</h1>
        {!user?<form onSubmit={submit} className="space-y-4">
          <label className="block text-sm">Login<Input autoComplete="username" value={login} onChange={e=>setLogin(e.target.value)} required minLength={3} maxLength={24}/></label>
          {signup&&<label className="block text-sm">Nickname<Input value={nick} onChange={e=>setNick(e.target.value)} required minLength={2} maxLength={24}/></label>}
          <label className="block text-sm">Senha<Input type="password" autoComplete={signup?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} required minLength={8}/></label>
          <Button type="submit" disabled={busy} className="w-full">{busy?'Aguarde…':signup?'Criar conta':'Entrar'}</Button>
          <Button type="button" variant="ghost" className="w-full" onClick={()=>{setSignup(!signup);setError('');}}>{signup?'Já tenho conta':'Criar uma conta'}</Button>
        </form>:<>
          <p className="mb-4">{user.user_metadata['nickname']??'Minha conta'}</p>
          {!online?<Button disabled={busy} onClick={()=>void join()}>Entrar na escola online</Button>:<div className="space-y-5">
            {accepted&&<div className="rounded-md border border-border p-4"><h2 className="font-serif text-lg">Criar sala de X1</h2><label className="mt-3 block text-sm">Mapa<select className="mt-1 w-full rounded-md border border-input bg-background p-2" value={map} onChange={e=>setMap(e.target.value as 'v1'|'v2')}><option value="v1">Loyola V1</option><option value="v2">Loyola V2</option></select></label><Button className="mt-3 w-full" disabled={busy} onClick={()=>void act(()=>start({data:{id:accepted.id,map}}))}>Iniciar X1</Button></div>}
            {outgoing&&<p className="text-sm">Convite enviado. Aguarde {nicknameFor(outgoing.guest_id)} responder.</p>}
            <div><h2 className="mb-2 font-serif text-lg">Jogadores na escola</h2><div className="space-y-2">{players.filter(p=>p.user_id!==user.id).map(p=><div className="flex items-center justify-between gap-2 rounded-md border border-border p-2" key={p.user_id}><span>{p.nickname}</span><Button size="sm" variant="secondary" disabled={busy||!!active} onClick={()=>void act(()=>invite({data:{guestId:p.user_id}}))}>Chamar pro X1 no Paintball</Button></div>)}{players.length<2&&<p className="text-sm text-muted-foreground">Quando outro aluno entrar, ele aparecerá aqui.</p>}</div></div>
          </div>}
        </>}
        {error&&<p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
      </section>
    </div>}
    {online&&!active&&<section className="fixed bottom-3 left-3 z-[100] w-[min(420px,calc(100vw-24px))] rounded-md border border-border bg-card/95 p-3 font-serif text-card-foreground">
      <div className="max-h-28 overflow-y-auto text-sm" aria-live="polite">{messages.map(m=><p key={m.id}><strong>{m.nickname}: </strong>{m.text}</p>)}</div>
      <form className="mt-2 flex gap-2" onSubmit={send}><Input aria-label="Mensagem para a escola" value={text} maxLength={180} onChange={e=>setText(e.target.value)}/><Button type="submit" size="icon" aria-label="Enviar mensagem">↵</Button></form>
      {error&&<p className="text-sm text-destructive">{error}</p>}
    </section>}
  </>;
}
