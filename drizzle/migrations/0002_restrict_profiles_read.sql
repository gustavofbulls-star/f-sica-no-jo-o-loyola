DROP POLICY IF EXISTS profiles_read ON public.profiles;
CREATE POLICY profiles_read ON public.profiles FOR SELECT TO authenticated
USING (
  auth.uid() = id
  OR EXISTS (
    SELECT 1 FROM public.duels d
    WHERE (d.host_id = auth.uid() AND d.guest_id = profiles.id)
       OR (d.guest_id = auth.uid() AND d.host_id = profiles.id)
  )
);