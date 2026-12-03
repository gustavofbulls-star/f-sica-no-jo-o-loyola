CREATE TABLE public.question_overrides (
  id text PRIMARY KEY,
  discipline text NOT NULL CHECK (discipline IN ('Física', 'Física II', 'Física III', 'Física e Tecnociência')),
  day integer NOT NULL CHECK (day BETWEEN 1 AND 10),
  position integer NOT NULL CHECK (position BETWEEN 1 AND 50),
  prompt text NOT NULL CHECK (length(prompt) BETWEEN 5 AND 500),
  options jsonb NOT NULL,
  answer integer NOT NULL CHECK (answer BETWEEN 0 AND 4),
  topic text NOT NULL,
  explanation text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.question_overrides TO authenticated;
GRANT ALL ON public.question_overrides TO service_role;
ALTER TABLE public.question_overrides ENABLE ROW LEVEL SECURITY;
CREATE POLICY questions_read ON public.question_overrides FOR SELECT TO authenticated USING (true);
CREATE POLICY questions_insert_admin ON public.question_overrides FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY questions_update_admin ON public.question_overrides FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY questions_delete_admin ON public.question_overrides FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX question_overrides_lesson_idx ON public.question_overrides (discipline, day, position);

DROP POLICY IF EXISTS profiles_read ON public.profiles;
CREATE POLICY profiles_read ON public.profiles FOR SELECT TO authenticated USING (
  (select auth.uid()) = id
  OR (select public.has_role((select auth.uid()), 'admin'))
  OR EXISTS (
    SELECT 1 FROM duels d
    WHERE (d.host_id = (select auth.uid()) AND d.guest_id = profiles.id)
       OR (d.guest_id = (select auth.uid()) AND d.host_id = profiles.id)
  )
);

DROP POLICY IF EXISTS saves_read ON public.player_saves;
CREATE POLICY saves_read ON public.player_saves FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
DROP POLICY IF EXISTS saves_insert ON public.player_saves;
CREATE POLICY saves_insert ON public.player_saves FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
DROP POLICY IF EXISTS saves_update ON public.player_saves;
CREATE POLICY saves_update ON public.player_saves FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
