drop policy if exists questions_read on public.question_overrides;
create policy questions_read_admin on public.question_overrides for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

create or replace function public.admin_user_ids()
returns setof uuid language sql stable security definer set search_path = public
as $$ select user_id from public.user_roles where role = 'admin' $$;
revoke execute on function public.admin_user_ids() from public, anon;
grant execute on function public.admin_user_ids() to authenticated, service_role;