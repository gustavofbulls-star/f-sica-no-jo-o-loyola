import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { registerPlayer, enterOnline, saveOnline } from '@/lib/online.functions';
import { loginEmail } from '@/lib/online-rules';
import type { User } from '@supabase/supabase-js';

export function OnlineGame() {
  const [user,setUser]=useState<User|null>(null);
  const [panel,setPanel]=useState(false),[signup,setSignup]=useState(false),[busy,setBusy]=useState(false);
  const [login,setLogin]=useState(''),[nick,setNick]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState('');
  const [online,setOnline]=useState(false),[messages,setMessages]=useState<{id:number;nickname:string;text:string}[]>([]),[text,setText]=useState('');
  const [players,setPlayers]=useState<{user_id:string;nickname:string}[]>([]);
  const frame=useRef<HTMLIFrameElement>(null);
  const register=useServerFn(registerPlayer),enter=useServerFn(enterOnline),save=useServerFn(saveOnline);
  useEffect(()=> {
    void supabase.auth.getUser().then(({data})=>setUser(data.user));
    const {data}=supabase.auth.onAuthStateChange((event,session)=> {
      if (event==='SIGNED_IN'||event==='SIGNED_OUT'||event==='USER_UPDATED')setUser(session?.user??null);
    });
    return ()=>data.subscription.unsubscribe();
  },[]);
  const post=(type:string,data:unknown)=>frame.current?.contentWindow?.postMessage({type,data},window.location.origin);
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
    const channel=supabase.channel('loyola-chat-'+user.id)
      .on('postgres_changes',{event:'INSERT',schema:'public',table:'game_chat'},({new:msg})=> {
        const row=msg as {id:number;nickname:string;text:string;user_id:string};
        setMessages(old=>[...old.slice(-29),row]);post('jl-online-chat',row);
      }).subscribe();
    const refresh=async()=> {
      const {data}=await supabase.from('online_players').select('user_id,nickname,state').gte('updated_at',new Date(Date.now()-20000).toISOString());
      if(disposed)return;setPlayers(data??[]);post('jl-online-roster',data??[]);
    };
    const listener=async(e:MessageEvent)=> {
      if(e.origin!==window.location.origin||e.source!==frame.current?.contentWindow)return;
      const {type,data}=e.data??{};
      if(type==='jl-online-save')try{await save({data});}catch{setError('Progresso ainda não salvo. Tentaremos novamente.');}
      if(type==='jl-online-presence') {
        await supabase.from('online_players').upsert({user_id:user.id,nickname:user.user_metadata['nickname']??login,room:data.room??'',state:data.state,updated_at:new Date().toISOString()});
      }
    };
    window.addEventListener('message',listener);void refresh();const timer=setInterval(()=>void refresh(),5000);
    return()=> {disposed=true;clearInterval(timer);window.removeEventListener('message',listener);void supabase.removeChannel(channel);void supabase.from('online_players').delete().eq('user_id',user.id);};
  },[online,user,save]);
  const send=async(e:FormEvent)=> {
    e.preventDefault();if(!user||!text.trim())return;
    const {data:profile}=await supabase.from('profiles').select('nickname').eq('id',user.id).single();
    if(!profile)return;
    const {error}=await supabase.from('game_chat').insert({user_id:user.id,nickname:profile.nickname,text:text.trim().slice(0,180)});
    if(error)setError('Não foi possível enviar a mensagem.');else setText('');
  };
  const logout=async()=> {
    post('jl-online-leave',null);setOnline(false);setMessages([]);setPlayers([]);
    await supabase.auth.signOut();setUser(null);
  };
  return <>
    <iframe ref={frame} src="/jogo.html" title="Física no João Loyola" className="fixed inset-0 h-screen w-screen border-0" allow="fullscreen; autoplay; keyboard-map" allowFullScreen />
    <div className="fixed right-3 top-3 z-[100] flex gap-2">
      <Button size="sm" onClick={()=>setPanel(!panel)}>{online?'Online · '+players.length:'Jogar online'}</Button>
      {online&&<Button size="sm" variant="secondary" onClick={()=>void logout()}>Sair da conta</Button>}
    </div>
    {panel&&<div className="fixed inset-0 z-[101] flex items-center justify-center bg-background/80 px-4">
      <section className="relative w-full max-w-sm rounded-md border border-border bg-card p-6 text-card-foreground">
        <Button variant="ghost" size="icon" className="absolute right-2 top-2" aria-label="Fechar conta online" onClick={()=>setPanel(false)}>×</Button>
        <h1 className="mb-5 font-serif text-2xl">Loyola Online</h1>
        {user?<><p className="mb-4">{user.user_metadata['nickname']??'Minha conta'}</p><Button disabled={busy} onClick={()=>void join()}>Entrar na escola online</Button></>:<form onSubmit={submit} className="space-y-4">
          <label className="block text-sm">Login<Input autoComplete="username" value={login} onChange={e=>setLogin(e.target.value)} required minLength={3} maxLength={24}/></label>
          {signup&&<label className="block text-sm">Nickname<Input value={nick} onChange={e=>setNick(e.target.value)} required minLength={2} maxLength={24}/></label>}
          <label className="block text-sm">Senha<Input type="password" autoComplete={signup?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} required minLength={8}/></label>
          <Button type="submit" disabled={busy} className="w-full">{busy?'Aguarde…':signup?'Criar conta':'Entrar'}</Button>
          <Button type="button" variant="ghost" className="w-full" onClick={()=>{setSignup(!signup);setError('');}}>{signup?'Já tenho conta':'Criar uma conta'}</Button>
        </form>}
        {error&&<p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
      </section>
    </div>}
    {online&&<section className="fixed bottom-3 left-3 z-[100] w-[min(420px,calc(100vw-24px))] rounded-md border border-border bg-card/95 p-3 font-serif text-card-foreground">
      <div className="max-h-28 overflow-y-auto text-sm" aria-live="polite">{messages.map(m=><p key={m.id}><strong>{m.nickname}: </strong>{m.text}</p>)}</div>
      <form className="mt-2 flex gap-2" onSubmit={send}><Input aria-label="Mensagem para a escola" value={text} maxLength={180} onChange={e=>setText(e.target.value)}/><Button type="submit" size="icon" aria-label="Enviar mensagem">↵</Button></form>
      {error&&<p className="text-sm text-destructive">{error}</p>}
    </section>}
  </>;
}