-- Divisland online accounts: the whole database, for a Supabase project.
-- Run it once in Supabase: SQL Editor > New query > paste > Run. Running it again is safe (it keeps the data).
-- Then turn OFF: Authentication > Sign In / Providers > Email > "Confirm email" (players have no email address).
--
-- Players sign up with a username and password. Supabase Auth needs an email, so the game sends
-- <username>@yiyangd.github.io, an address that receives no mail. Supabase keeps only a hash of the password.
--
-- What each role can do:
--   not logged in   nothing
--   logged in       read their own save, save it through push_save(), read the leaderboard, delete their own account
--   you (this SQL editor)   everything, plus divis_admin_set_password() and divis_admin_remove() at the end

-- ------------------------------------------------------------------ tables
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  username    text not null check (username ~ '^[A-Za-z0-9_]{3,16}$'),
  created_at  timestamptz not null default now()
);
create unique index if not exists profiles_username_key on public.profiles (lower(username));

create table if not exists public.saves (
  user_id     uuid primary key references public.profiles (id) on delete cascade,
  rev         bigint not null default 1,            -- goes up by 1 on every save: a device with an old copy is noticed
  save        jsonb not null check (jsonb_typeof(save) = 'object'),
  updated_at  timestamptz not null default now()
);

-- One row per player: their best match. Written only by push_save().
create table if not exists public.leaders (
  user_id     uuid primary key references public.profiles (id) on delete cascade,
  username    text not null,
  score       int not null,
  acc         real not null default 0,
  avg         real not null default 0,
  rival       text not null default '',
  sec         text not null default '',
  diff        text not null default '',
  wins        int not null default 0,
  matches     int not null default 0,
  updated_at  timestamptz not null default now()
);
create index if not exists leaders_score_idx on public.leaders (score desc, acc desc);

-- ------------------------------------------------------------------ who may read what
alter table public.profiles enable row level security;
alter table public.saves    enable row level security;
alter table public.leaders  enable row level security;

revoke all on public.profiles, public.saves, public.leaders from anon, authenticated;
grant select on public.profiles, public.saves to authenticated;
grant select (username, score, acc, avg, rival, sec, diff, wins, matches) on public.leaders to authenticated;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for select to authenticated using (id = (select auth.uid()));
drop policy if exists "own save" on public.saves;
create policy "own save" on public.saves for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "leaderboard for players" on public.leaders;
create policy "leaderboard for players" on public.leaders for select to authenticated using (true);

-- ------------------------------------------------------------------ sign-up rules
create or replace function public.divis_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  key   text := split_part(new.email, '@', 1);
  shown text := coalesce(new.raw_user_meta_data ->> 'username', '');
begin
  if new.email is null or new.email !~ '^[a-z0-9_]{3,16}@yiyangd\.github\.io$' then
    raise exception 'divisland: this username is not allowed';
  end if;
  -- the leaderboard is seen by kids: refuse the most common rude words and names that look official
  if replace(key, '_', '') ~ '(fuck|shit|bitch|cunt|nigg|fagg|dick|penis|vagina|porn|(^|[^g])rape|nazi|hitler)'
     or key in ('admin', 'administrator', 'moderator', 'mod', 'divisland', 'supabase', 'support') then
    raise exception 'divisland: this username is not allowed';
  end if;
  if lower(shown) <> key then shown := key; end if;      -- keeps the capitals the player typed
  insert into public.profiles (id, username) values (new.id, shown);
  return new;
end $$;

create or replace function public.divis_keep_username() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.email is distinct from old.email then raise exception 'divisland: usernames cannot be changed'; end if;
  return new;
end $$;

drop trigger if exists divis_new_user on auth.users;
create trigger divis_new_user after insert on auth.users for each row execute function public.divis_new_user();
drop trigger if exists divis_keep_username on auth.users;
create trigger divis_keep_username before update of email on auth.users for each row execute function public.divis_keep_username();

-- ------------------------------------------------------------------ saving
-- A number from the save file, or null when it is anything else.
create or replace function public.divis_num(j jsonb) returns numeric
language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(j) = 'number' then (j #>> '{}')::numeric end
$$;

-- Saves the player's game. p_rev is the version this device started from: if another device has saved since,
-- nothing is written and the newer save comes back, so the game can combine the two.
create or replace function public.push_save(p_save jsonb, p_rev bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me     uuid := auth.uid();
  cur    public.saves%rowtype;
  hist   jsonb;
  best   jsonb;
  n_all  int;
  n_won  int;
  uname  text;
begin
  if me is null then raise exception 'divisland: not logged in' using errcode = '28000'; end if;
  if p_save is null or jsonb_typeof(p_save) <> 'object' then raise exception 'divisland: bad save'; end if;
  if octet_length(p_save::text) > 1000000 then raise exception 'divisland: save too big'; end if;

  select username into uname from public.profiles where id = me for update;     -- one save at a time per player
  if uname is null then raise exception 'divisland: no such player' using errcode = '28000'; end if;

  select * into cur from public.saves where user_id = me;
  if found and cur.rev is distinct from p_rev then
    return jsonb_build_object('ok', false, 'rev', cur.rev, 'save', cur.save);
  end if;

  insert into public.saves (user_id, rev, save) values (me, 1, p_save)
    on conflict (user_id) do update set rev = public.saves.rev + 1, save = excluded.save, updated_at = now()
    returning * into cur;

  -- leaderboard: the best match in the history
  hist := case when jsonb_typeof(p_save -> 'db.history') = 'array' then p_save -> 'db.history' else '[]'::jsonb end;
  select count(*), count(*) filter (where h -> 'won' = 'true'::jsonb) into n_all, n_won from jsonb_array_elements(hist) h;
  select h into best from jsonb_array_elements(hist) h
    where public.divis_num(h -> 'score') between 1 and 10000       -- a full match (9 rounds x 5 questions) can't reach 10000
    order by public.divis_num(h -> 'score') desc, public.divis_num(h -> 'acc') desc nulls last limit 1;
  if best is null then
    delete from public.leaders where user_id = me;
  else
    insert into public.leaders as l (user_id, username, score, acc, avg, rival, sec, diff, wins, matches)
    values (me, uname, round(public.divis_num(best -> 'score'))::int,
      least(greatest(coalesce(public.divis_num(best -> 'acc'), 0), 0), 1)::real,
      least(greatest(coalesce(public.divis_num(best -> 'avg'), 0), 0), 999)::real,
      left(coalesce(best ->> 'rivalName', ''), 20), left(coalesce(best ->> 'sec', ''), 8), left(coalesce(best ->> 'diff', ''), 8),
      n_won, n_all)
    on conflict (user_id) do update set username = excluded.username, score = excluded.score, acc = excluded.acc, avg = excluded.avg,
      rival = excluded.rival, sec = excluded.sec, diff = excluded.diff, wins = excluded.wins, matches = excluded.matches, updated_at = now();
  end if;
  return jsonb_build_object('ok', true, 'rev', cur.rev);
end $$;

-- The player deletes their own account: login, save and leaderboard row all go.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'divisland: not logged in' using errcode = '28000'; end if;
  delete from auth.users where id = auth.uid();
end $$;

-- ------------------------------------------------------------------ for you, in the SQL editor only
-- Forgotten password:   select divis_admin_set_password('username', 'new password here');
create or replace function public.divis_admin_set_password(p_username text, p_password text) returns text
language plpgsql security definer set search_path = '' as $$
declare uid uuid;
begin
  if length(p_password) < 8 then raise exception 'Use at least 8 characters'; end if;
  select id into uid from public.profiles where lower(username) = lower(p_username);
  if uid is null then raise exception 'No player called %', p_username; end if;
  update auth.users set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf', 10)), updated_at = now() where id = uid;
  delete from auth.sessions where user_id = uid;          -- logs them out everywhere
  return 'Password changed for ' || p_username;
end $$;

-- Remove a player (for example a rude username):   select divis_admin_remove('username');
create or replace function public.divis_admin_remove(p_username text) returns text
language plpgsql security definer set search_path = '' as $$
declare uid uuid;
begin
  select id into uid from public.profiles where lower(username) = lower(p_username);
  if uid is null then raise exception 'No player called %', p_username; end if;
  delete from auth.users where id = uid;
  return 'Removed ' || p_username;
end $$;

-- ------------------------------------------------------------------ who may call what
revoke execute on function public.divis_new_user(), public.divis_keep_username(), public.divis_num(jsonb),
  public.push_save(jsonb, bigint), public.delete_my_account(),
  public.divis_admin_set_password(text, text), public.divis_admin_remove(text) from public, anon, authenticated;
grant execute on function public.push_save(jsonb, bigint), public.delete_my_account() to authenticated;
