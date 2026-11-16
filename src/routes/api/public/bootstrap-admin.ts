import { createFileRoute } from '@tanstack/react-router';

// Temporary one-time provisioning endpoint. It is removed immediately after use.
export const Route = createFileRoute('/api/public/bootstrap-admin')({
  server: { handlers: { POST: async ({ request }) => {
    const body = await request.json() as { password?: string };
    if (!body.password || body.password.length < 8) return Response.json({ ok:false }, { status:400 });
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data:existing } = await supabaseAdmin.from('profiles').select('id').eq('username','gustavo').maybeSingle();
    if (existing) return Response.json({ ok:false, reason:'exists' }, { status:409 });
    const { data:created,error } = await supabaseAdmin.auth.admin.createUser({ email:'gustavo@loyola.local', password:body.password, email_confirm:true, user_metadata:{ nickname:'Prof. Gustavo' } });
    if (error || !created.user) return Response.json({ ok:false }, { status:422 });
    const userId=created.user.id;
    const { error:roleError }=await supabaseAdmin.from('user_roles').insert({ user_id:userId, role:'admin' });
    const { error:saveError }=await supabaseAdmin.from('player_saves').upsert({ user_id:userId, xp:999999, points:999999, snapshot:{ progress:{ display_name:'Prof. Gustavo', discipline:'Física II', phase:1, score:999999, correct:0, xp:999999, completed_missions:[], completed_experiments:[], discoveries:[] } } });
    if(roleError||saveError)return Response.json({ok:false},{status:500});
    return Response.json({ ok:true, userId });
  } } },
});
