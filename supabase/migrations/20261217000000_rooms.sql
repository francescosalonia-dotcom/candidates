-- Candidates — stanze per il gioco online.
-- La tabella non è accessibile direttamente dai client (RLS attiva, nessuna policy):
-- tutto passa da funzioni RPC "security definer" che controllano chi può fare cosa.
-- Il tempo reale (stato di gioco, risposte ai prompt, presenza) usa Supabase Realtime
-- Broadcast/Presence sul canale "candidates:<CODICE>" e non richiede tabelle.

create table if not exists public.rooms (
  code        text primary key check (code ~ '^[A-Z0-9]{5}$'),
  host_id     uuid not null,
  seats       jsonb not null default '[]'::jsonb,   -- [{ "id": uuid, "name": text }], indice = colore del giocatore
  status      text not null default 'lobby' check (status in ('lobby', 'playing', 'over')),
  state       jsonb,                                -- ultimo checkpoint del motore (salvato dall'host)
  state_seq   bigint not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists rooms_updated_at_idx on public.rooms (updated_at);

alter table public.rooms enable row level security;
revoke all on table public.rooms from anon, authenticated;

-- Vista di una stanza per un client: gli id degli altri giocatori sono visibili solo all'host
create or replace function public.candidates_room_view(r public.rooms, p_client uuid)
returns jsonb
language sql
stable
set search_path = public
as $$
  select jsonb_build_object(
    'code', r.code,
    'status', r.status,
    'is_host', r.host_id = p_client,
    'you', (select (e.ord - 1)::int from jsonb_array_elements(r.seats) with ordinality as e(s, ord) where (e.s->>'id')::uuid = p_client),
    'host_seat', (select (e.ord - 1)::int from jsonb_array_elements(r.seats) with ordinality as e(s, ord) where (e.s->>'id')::uuid = r.host_id),
    'seats', coalesce((select jsonb_agg(jsonb_build_object('name', e.s->>'name') order by e.ord) from jsonb_array_elements(r.seats) with ordinality as e(s, ord)), '[]'::jsonb),
    'seat_ids', case when r.host_id = p_client
                     then (select jsonb_agg(e.s->>'id' order by e.ord) from jsonb_array_elements(r.seats) with ordinality as e(s, ord))
                     else null end,
    'state', r.state,
    'state_seq', r.state_seq
  );
$$;

create or replace function public.candidates_is_member(r public.rooms, p_client uuid)
returns boolean
language sql
stable
set search_path = public
as $$
  select exists (select 1 from jsonb_array_elements(r.seats) s where (s->>'id')::uuid = p_client);
$$;

-- Crea una stanza: chi la crea è host e occupa il primo posto
create or replace function public.create_room(p_client uuid, p_name text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  v_room public.rooms;
  v_name text := left(btrim(coalesce(p_name, '')), 20);
begin
  if p_client is null then raise exception 'Client non valido'; end if;
  if v_name = '' then raise exception 'Nome mancante'; end if;
  loop
    v_code := '';
    for i in 1..5 loop
      v_code := v_code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from public.rooms where code = v_code);
  end loop;
  insert into public.rooms (code, host_id, seats)
  values (v_code, p_client, jsonb_build_array(jsonb_build_object('id', p_client, 'name', v_name)))
  returning * into v_room;
  return public.candidates_room_view(v_room, p_client);
end;
$$;

-- Entra in una stanza (o rientra, se ne fai già parte)
create or replace function public.join_room(p_code text, p_client uuid, p_name text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_room public.rooms;
  v_name text := left(btrim(coalesce(p_name, '')), 20);
begin
  select * into v_room from public.rooms where code = upper(p_code) for update;
  if not found then raise exception 'Stanza non trovata'; end if;

  if public.candidates_is_member(v_room, p_client) then
    if v_name <> '' and v_room.status = 'lobby' then
      update public.rooms
         set seats = (select jsonb_agg(case when (s->>'id')::uuid = p_client then jsonb_set(s, '{name}', to_jsonb(v_name)) else s end order by ord)
                        from jsonb_array_elements(v_room.seats) with ordinality as e(s, ord)),
             updated_at = now()
       where code = v_room.code
      returning * into v_room;
    end if;
    return public.candidates_room_view(v_room, p_client);
  end if;

  if v_room.status <> 'lobby' then
    -- ripresa da un altro dispositivo: si rientra al proprio posto usando lo stesso nome
    if v_name <> '' and exists (select 1 from jsonb_array_elements(v_room.seats) s where lower(s->>'name') = lower(v_name)) then
      update public.rooms
         set host_id = case when exists (select 1 from jsonb_array_elements(v_room.seats) s
                                          where lower(s->>'name') = lower(v_name) and (s->>'id')::uuid = v_room.host_id)
                            then p_client else host_id end,
             seats = (select jsonb_agg(case when lower(s->>'name') = lower(v_name) then jsonb_set(s, '{id}', to_jsonb(p_client::text)) else s end order by ord)
                        from jsonb_array_elements(v_room.seats) with ordinality as e(s, ord)),
             updated_at = now()
       where code = v_room.code
      returning * into v_room;
      return public.candidates_room_view(v_room, p_client);
    end if;
    raise exception 'La partita è già iniziata. Per riprenderla usa lo stesso nome con cui giocavi (%).',
      (select string_agg(s->>'name', ', ' order by ord) from jsonb_array_elements(v_room.seats) with ordinality as e(s, ord));
  end if;
  if jsonb_array_length(v_room.seats) >= 4 then raise exception 'La stanza è piena (4 giocatori)'; end if;
  if v_name = '' then raise exception 'Nome mancante'; end if;

  update public.rooms
     set seats = seats || jsonb_build_array(jsonb_build_object('id', p_client, 'name', v_name)),
         updated_at = now()
   where code = v_room.code
  returning * into v_room;
  return public.candidates_room_view(v_room, p_client);
end;
$$;

create or replace function public.get_room(p_code text, p_client uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare v_room public.rooms;
begin
  select * into v_room from public.rooms where code = upper(p_code);
  if not found then raise exception 'Stanza non trovata'; end if;
  if not public.candidates_is_member(v_room, p_client) then raise exception 'Non fai parte di questa stanza'; end if;
  return public.candidates_room_view(v_room, p_client);
end;
$$;

-- Esce dalla sala d'attesa (se esce l'host la stanza viene eliminata)
create or replace function public.leave_room(p_code text, p_client uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare v_room public.rooms;
begin
  select * into v_room from public.rooms where code = upper(p_code) for update;
  if not found then return true; end if;
  if v_room.status <> 'lobby' then return false; end if;
  if v_room.host_id = p_client then
    delete from public.rooms where code = v_room.code;
  else
    update public.rooms
       set seats = coalesce((select jsonb_agg(s order by ord) from jsonb_array_elements(v_room.seats) with ordinality as e(s, ord) where (s->>'id')::uuid <> p_client), '[]'::jsonb),
           updated_at = now()
     where code = v_room.code;
  end if;
  return true;
end;
$$;

-- Salva il checkpoint della partita (solo l'host; ignora salvataggi più vecchi)
create or replace function public.save_state(p_code text, p_client uuid, p_state jsonb, p_status text, p_seq bigint)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare v_room public.rooms;
begin
  select * into v_room from public.rooms where code = upper(p_code) for update;
  if not found then raise exception 'Stanza non trovata'; end if;
  if v_room.host_id <> p_client then raise exception 'Solo l''host può salvare la partita'; end if;
  if p_status not in ('playing', 'over') then raise exception 'Stato non valido'; end if;
  if pg_column_size(p_state) > 1000000 then raise exception 'Stato troppo grande'; end if;
  if p_seq < v_room.state_seq then return false; end if;
  update public.rooms set state = p_state, status = p_status, state_seq = p_seq, updated_at = now() where code = v_room.code;
  return true;
end;
$$;

-- Un giocatore della stanza diventa host (es. l'host originale si è disconnesso)
create or replace function public.claim_host(p_code text, p_client uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare v_room public.rooms;
begin
  select * into v_room from public.rooms where code = upper(p_code) for update;
  if not found then raise exception 'Stanza non trovata'; end if;
  if not public.candidates_is_member(v_room, p_client) then raise exception 'Non fai parte di questa stanza'; end if;
  update public.rooms set host_id = p_client, updated_at = now() where code = v_room.code returning * into v_room;
  return public.candidates_room_view(v_room, p_client);
end;
$$;

-- Pulizia delle stanze inattive (da pianificare con pg_cron, vedi README)
create or replace function public.cleanup_rooms(p_days int default 14)
returns int
language sql
security definer
set search_path = public
as $$
  with d as (delete from public.rooms where updated_at < now() - make_interval(days => p_days) returning 1)
  select count(*)::int from d;
$$;

revoke all on function public.candidates_room_view(public.rooms, uuid) from public, anon, authenticated;
revoke all on function public.candidates_is_member(public.rooms, uuid) from public, anon, authenticated;
revoke all on function public.cleanup_rooms(int) from public, anon, authenticated;
revoke all on function public.create_room(uuid, text) from public;
revoke all on function public.join_room(text, uuid, text) from public;
revoke all on function public.get_room(text, uuid) from public;
revoke all on function public.leave_room(text, uuid) from public;
revoke all on function public.save_state(text, uuid, jsonb, text, bigint) from public;
revoke all on function public.claim_host(text, uuid) from public;
grant execute on function public.cleanup_rooms(int) to service_role;
grant execute on function public.create_room(uuid, text) to anon, authenticated;
grant execute on function public.join_room(text, uuid, text) to anon, authenticated;
grant execute on function public.get_room(text, uuid) to anon, authenticated;
grant execute on function public.leave_room(text, uuid) to anon, authenticated;
grant execute on function public.save_state(text, uuid, jsonb, text, bigint) to anon, authenticated;
grant execute on function public.claim_host(text, uuid) to anon, authenticated;
