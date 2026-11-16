CREATE OR REPLACE FUNCTION public.loyola_duel_invite(_guest uuid)
RETURNS public.duels LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE d public.duels;
BEGIN
  IF auth.uid() IS NULL OR _guest=auth.uid() THEN RAISE EXCEPTION 'Convite inválido.'; END IF;
  IF NOT EXISTS(SELECT 1 FROM public.profiles WHERE id=_guest) THEN RAISE EXCEPTION 'Jogador não encontrado.'; END IF;
  IF EXISTS(SELECT 1 FROM public.duels WHERE status IN ('invited','accepted','playing') AND (auth.uid() IN (host_id,guest_id) OR _guest IN (host_id,guest_id))) THEN RAISE EXCEPTION 'Um dos jogadores já tem um X1 em andamento.'; END IF;
  INSERT INTO public.duels(host_id,guest_id) VALUES(auth.uid(),_guest) RETURNING * INTO d;
  RETURN d;
END $$;

CREATE OR REPLACE FUNCTION public.loyola_duel_respond(_id uuid,_accept boolean)
RETURNS public.duels LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE d public.duels;
BEGIN
  UPDATE public.duels SET status=CASE WHEN _accept THEN 'accepted' ELSE 'declined' END
  WHERE id=_id AND guest_id=auth.uid() AND status='invited' RETURNING * INTO d;
  IF d.id IS NULL THEN RAISE EXCEPTION 'Convite indisponível.'; END IF;
  RETURN d;
END $$;

CREATE OR REPLACE FUNCTION public.loyola_duel_start(_id uuid,_map text)
RETURNS public.duels LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE d public.duels;
BEGIN
  IF _map NOT IN ('v1','v2') THEN RAISE EXCEPTION 'Mapa inválido.'; END IF;
  UPDATE public.duels SET status='playing',map=_map,host_kills=0,guest_kills=0,host_hp=100,guest_hp=100,winner_id=NULL,host_respawn=NULL,guest_respawn=NULL,host_last_shot=NULL,guest_last_shot=NULL
  WHERE id=_id AND host_id=auth.uid() AND status='accepted' RETURNING * INTO d;
  IF d.id IS NULL THEN RAISE EXCEPTION 'Somente quem convidou pode iniciar um X1 aceito.'; END IF;
  RETURN d;
END $$;

CREATE OR REPLACE FUNCTION public.loyola_duel_sync(_id uuid)
RETURNS public.duels LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE d public.duels;
BEGIN
  SELECT * INTO d FROM public.duels WHERE id=_id AND auth.uid() IN (host_id,guest_id);
  IF d.id IS NULL THEN RAISE EXCEPTION 'X1 não encontrado.'; END IF;
  IF d.status='playing' THEN
    UPDATE public.duels SET host_hp=CASE WHEN host_respawn<=now() THEN 100 ELSE host_hp END,guest_hp=CASE WHEN guest_respawn<=now() THEN 100 ELSE guest_hp END,host_respawn=CASE WHEN host_respawn<=now() THEN NULL ELSE host_respawn END,guest_respawn=CASE WHEN guest_respawn<=now() THEN NULL ELSE guest_respawn END WHERE id=_id RETURNING * INTO d;
  END IF;
  RETURN d;
END $$;

CREATE OR REPLACE FUNCTION public.loyola_duel_hit(_id uuid,_weapon text,_zone text,_heavy boolean DEFAULT false)
RETURNS public.duels LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE d public.duels; shooter uuid; target uuid; damage integer; interval_s numeric; last timestamptz; hp integer; kills integer; won boolean:=false;
BEGIN
  IF _weapon NOT IN ('pistol','rifle','sniper','knife') OR _zone NOT IN ('head','body','legs') THEN RAISE EXCEPTION 'Acerto inválido.'; END IF;
  SELECT * INTO d FROM public.duels WHERE id=_id AND status='playing' AND auth.uid() IN (host_id,guest_id) FOR UPDATE;
  IF d.id IS NULL THEN RAISE EXCEPTION 'Este X1 não está em andamento.'; END IF;
  shooter:=auth.uid(); target:=CASE WHEN shooter=d.host_id THEN d.guest_id ELSE d.host_id END;
  IF shooter=d.host_id AND (d.host_hp<=0 OR d.host_respawn>now()) OR shooter=d.guest_id AND (d.guest_hp<=0 OR d.guest_respawn>now()) THEN RETURN d; END IF;
  hp:=CASE WHEN target=d.host_id THEN d.host_hp ELSE d.guest_hp END;
  IF hp<=0 OR (target=d.host_id AND d.host_respawn>now()) OR (target=d.guest_id AND d.guest_respawn>now()) THEN RETURN d; END IF;
  interval_s:=CASE _weapon WHEN 'rifle' THEN .095 WHEN 'pistol' THEN .17 WHEN 'sniper' THEN 1.3 WHEN 'knife' THEN CASE WHEN _heavy THEN 1 ELSE .45 END END;
  last:=CASE WHEN shooter=d.host_id THEN d.host_last_shot ELSE d.guest_last_shot END;
  IF last IS NOT NULL AND clock_timestamp()<last+make_interval(secs=>interval_s*.65) THEN RETURN d; END IF;
  damage:=ceil(CASE _weapon
    WHEN 'pistol' THEN CASE _zone WHEN 'head' THEN 104 WHEN 'legs' THEN 19.5 ELSE 26 END
    WHEN 'rifle' THEN CASE _zone WHEN 'head' THEN 128 WHEN 'legs' THEN 24 ELSE 32 END
    WHEN 'sniper' THEN CASE _zone WHEN 'head' THEN 287.5 WHEN 'legs' THEN 92 ELSE 115 END
    WHEN 'knife' THEN CASE WHEN _heavy THEN 90 ELSE 45 END END);
  hp:=greatest(0,hp-damage);
  kills:=CASE WHEN shooter=d.host_id THEN d.host_kills ELSE d.guest_kills END+CASE WHEN hp=0 THEN 1 ELSE 0 END;
  won:=hp=0 AND kills>=15;
  UPDATE public.duels SET
    host_hp=CASE WHEN target=d.host_id THEN hp ELSE host_hp END,guest_hp=CASE WHEN target=d.guest_id THEN hp ELSE guest_hp END,
    host_kills=CASE WHEN shooter=d.host_id AND hp=0 THEN host_kills+1 ELSE host_kills END,guest_kills=CASE WHEN shooter=d.guest_id AND hp=0 THEN guest_kills+1 ELSE guest_kills END,
    host_respawn=CASE WHEN target=d.host_id AND hp=0 THEN now()+interval '5 seconds' ELSE host_respawn END,guest_respawn=CASE WHEN target=d.guest_id AND hp=0 THEN now()+interval '5 seconds' ELSE guest_respawn END,
    host_last_shot=CASE WHEN shooter=d.host_id THEN clock_timestamp() ELSE host_last_shot END,guest_last_shot=CASE WHEN shooter=d.guest_id THEN clock_timestamp() ELSE guest_last_shot END,
    status=CASE WHEN won THEN 'finished' ELSE status END,winner_id=CASE WHEN won THEN shooter ELSE winner_id END
  WHERE id=_id RETURNING * INTO d;
  IF won THEN
    INSERT INTO public.player_saves(user_id,xp) VALUES(shooter,100) ON CONFLICT(user_id) DO UPDATE SET xp=player_saves.xp+100,updated_at=now();
  END IF;
  RETURN d;
END $$;

CREATE OR REPLACE FUNCTION public.loyola_duel_cancel(_id uuid)
RETURNS public.duels LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE d public.duels;
BEGIN
  UPDATE public.duels SET status='cancelled' WHERE id=_id AND auth.uid() IN (host_id,guest_id) AND status IN ('invited','accepted','playing') RETURNING * INTO d;
  IF d.id IS NULL THEN RAISE EXCEPTION 'X1 indisponível.'; END IF;
  RETURN d;
END $$;

REVOKE ALL ON FUNCTION public.loyola_duel_invite(uuid) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.loyola_duel_respond(uuid,boolean) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.loyola_duel_start(uuid,text) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.loyola_duel_sync(uuid) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.loyola_duel_hit(uuid,text,text,boolean) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.loyola_duel_cancel(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.loyola_duel_invite(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.loyola_duel_respond(uuid,boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.loyola_duel_start(uuid,text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.loyola_duel_sync(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.loyola_duel_hit(uuid,text,text,boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.loyola_duel_cancel(uuid) TO authenticated;