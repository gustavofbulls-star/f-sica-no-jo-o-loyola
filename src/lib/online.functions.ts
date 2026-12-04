import { createServerFn } from '@tanstack/react-start';
import { getRequestHeader } from '@tanstack/react-start/server';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
import { loginEmail, schoolClock } from './online-rules';

export const registerPlayer = createServerFn({ method: 'POST' })
  .inputValidator(z.object({ login:z.string().min(3).max(24), nickname:z.string().trim().min(2).max(24), password:z.string().min(8).max(128) }))
  .handler(async ({ data }) => {
    const email = loginEmail(data.login);
    if (email === loginEmail('gustavo')) throw new Error('Este login está reservado.');
    // Public registration is narrowly privileged: no role/scores supplied by the caller.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const ip = getRequestHeader('cf-connecting-ip') || getRequestHeader('x-forwarded-for')?.split(',')[0] || 'shared';
    const { data: allowed, error: limitError } = await supabaseAdmin.rpc('consume_signup_attempt', { _key:ip });
    if (limitError || !allowed) throw new Error('Muitas tentativas. Aguarde antes de tentar novamente.');
    const { error } = await supabaseAdmin.auth.admin.createUser({ email, password:data.password, email_confirm:true, user_metadata:{ nickname:data.nickname } });
    if (error) throw new Error('Não foi possível criar a conta. O login pode já estar em uso.');
    return { ok:true };
  });

export const enterOnline = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .handler(async ({context}) => {
    const {data:profile,error}=await context.supabase.from('profiles').select('*').eq('id',context.userId).single();
    if(error)throw new Error('Não foi possível carregar sua conta.');
    const {data:save}=await context.supabase.from('player_saves').select('*').eq('user_id',context.userId).maybeSingle();
    const {data:admin}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    // Students read edited lessons only through this signed-in loader, never the table.
    const {data:questions}=await supabaseAdmin.from('question_overrides').select('*').order('day').order('position').limit(1000);
    return { profile,save,admin:!!admin,questions:questions??[],clock:schoolClock(Date.now()),serverTime:Date.now() };
  });

export const saveOnline = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .inputValidator(z.object({ snapshot:z.record(z.string(),z.unknown()),xp:z.number().finite().nonnegative().max(1e9),points:z.number().finite().nonnegative().max(1e9) }))
  .handler(async ({data,context}) => {
    if (JSON.stringify(data.snapshot).length>200000)throw new Error('Salvamento grande demais.');
    const {error}=await context.supabase.from('player_saves').upsert({user_id:context.userId,snapshot:data.snapshot as never,xp:Math.floor(data.xp),points:Math.floor(data.points),updated_at:new Date().toISOString()});
    if(error)throw new Error('Não foi possível salvar seu progresso.');
    return {ok:true};
  });

export const listDuels = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .handler(async ({context}) => {
    const {data,error}=await context.supabase.from('duels').select('*').or(`host_id.eq.${context.userId},guest_id.eq.${context.userId}`).order('created_at',{ascending:false}).limit(30);
    if(error)throw new Error('Não foi possível carregar os convites de X1.');
    return data;
  });

const duelId = z.object({ id:z.string().uuid() });
export const inviteDuel = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .inputValidator(z.object({ guestId:z.string().uuid() }))
  .handler(async ({data,context}) => {
    const {data:duel,error}=await context.supabase.rpc('loyola_duel_invite',{_guest:data.guestId});
    if(error)throw new Error(error.message);
    return duel;
  });

export const respondDuel = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .inputValidator(duelId.extend({accept:z.boolean()}))
  .handler(async ({data,context}) => {
    const {data:duel,error}=await context.supabase.rpc('loyola_duel_respond',{_id:data.id,_accept:data.accept});
    if(error)throw new Error(error.message);
    return duel;
  });

export const startDuel = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .inputValidator(duelId.extend({map:z.enum(['v1','v2'])}))
  .handler(async ({data,context}) => {
    const {data:duel,error}=await context.supabase.rpc('loyola_duel_start',{_id:data.id,_map:data.map});
    if(error)throw new Error(error.message);
    return duel;
  });

export const syncDuel = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .inputValidator(duelId)
  .handler(async ({data,context}) => {
    const {data:duel,error}=await context.supabase.rpc('loyola_duel_sync',{_id:data.id});
    if(error)throw new Error(error.message);
    return duel;
  });

export const hitDuel = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .inputValidator(duelId.extend({weapon:z.enum(['pistol','rifle','sniper','knife']),zone:z.enum(['head','body','legs']),heavy:z.boolean().optional()}))
  .handler(async ({data,context}) => {
    const {data:duel,error}=await context.supabase.rpc('loyola_duel_hit',{_id:data.id,_weapon:data.weapon,_zone:data.zone,_heavy:data.heavy??false});
    if(error)throw new Error(error.message);
    return duel;
  });

export const cancelDuel = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .inputValidator(duelId)
  .handler(async ({data,context}) => {
    const {data:duel,error}=await context.supabase.rpc('loyola_duel_cancel',{_id:data.id});
    if(error)throw new Error(error.message);
    return duel;
  });