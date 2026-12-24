-- Checks schema.sql on the real database. Paste into the SQL Editor and run.
-- It always ends with an error on purpose: that undoes every test player, so nothing is left behind.
-- Read the message: "ALL OK" or the list of checks that failed.
do $test$
declare
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  g uuid := gen_random_uuid();
  r jsonb;
  n int;
  t text;
  ok int := 0;
  bad text := '';
  c record;
  secret text := gen_random_uuid()::text;
  save1 jsonb := '{"coins":10,"db.history":[{"score":500,"won":true,"acc":0.9,"avg":3.2,"rivalName":"Pip","sec":"1.1","diff":"Normal"},{"score":99999,"won":true},{"score":"900"},{"score":120,"won":false}]}';
begin
  -- sign-up
  insert into auth.users (id, aud, role, email, raw_user_meta_data) values
    (a, 'authenticated', 'authenticated', 'zz_test_a@yiyangd.github.io', '{"username":"ZZ_Test_A"}'),
    (b, 'authenticated', 'authenticated', 'zz_test_b@yiyangd.github.io', '{"username":"SomeoneElse"}'),
    (g, 'authenticated', 'authenticated', 'zz_grape@yiyangd.github.io', '{}');
  select string_agg(username, ',' order by username) into t from public.profiles where id in (a, b, g);
  if t = 'zz_grape,ZZ_Test_A,zz_test_b' or t = 'ZZ_Test_A,zz_grape,zz_test_b' then ok := ok + 1; else bad := bad || ' [names: ' || coalesce(t, 'none') || ']'; end if;

  -- these must all be refused: label, who runs it, statement
  for c in select * from (values
    ('email from elsewhere', '', $q$insert into auth.users (id, email) values (gen_random_uuid(), 'zz_test@example.com')$q$),
    ('no email',             '', $q$insert into auth.users (id) values (gen_random_uuid())$q$),
    ('reserved name',        '', $q$insert into auth.users (id, email) values (gen_random_uuid(), 'admin@yiyangd.github.io')$q$),
    ('rude name',            '', $q$insert into auth.users (id, email) values (gen_random_uuid(), 'big_sh_it@yiyangd.github.io')$q$),
    ('short name',           '', $q$insert into auth.users (id, email) values (gen_random_uuid(), 'zz@yiyangd.github.io')$q$),
    ('rename',               '', format($q$update auth.users set email = 'zz_other@yiyangd.github.io' where id = %L$q$, a)),
    ('anon reads saves',     'anon', 'select * from public.saves'),
    ('anon reads names',     'anon', 'select * from public.profiles'),
    ('anon reads board',     'anon', 'select username from public.leaders'),
    ('anon saves',           'anon', $q$select public.push_save('{}', 0)$q$),
    ('anon deletes',         'anon', 'select public.delete_my_account()'),
    ('player inserts save',  'authenticated', format($q$insert into public.saves (user_id, save) values (%L, '{}')$q$, b)),
    ('player edits saves',   'authenticated', $q$update public.saves set save = '{}'$q$),
    ('player clears saves',  'authenticated', 'delete from public.saves'),
    ('player edits board',   'authenticated', 'update public.leaders set score = 5000'),
    ('player adds to board', 'authenticated', format($q$insert into public.leaders (user_id, username, score) values (%L, 'x', 1)$q$, b)),
    ('player renames',       'authenticated', $q$update public.profiles set username = 'zz_new'$q$),
    ('player reads ids',     'authenticated', 'select user_id from public.leaders'),
    ('player reads logins',  'authenticated', 'select * from auth.users'),
    ('player removes other', 'authenticated', $q$select public.divis_admin_remove('zz_test_a')$q$),
    ('player sets password', 'authenticated', $q$select public.divis_admin_set_password('zz_test_a', gen_random_uuid()::text)$q$),
    ('save is a list',       'authenticated', $q$select public.push_save('[]', 0)$q$),
    ('save is null',         'authenticated', 'select public.push_save(null, 0)'),
    ('save too big',         'authenticated', $q$select public.push_save(jsonb_build_object('x', repeat('y', 1000001)), 0)$q$)
  ) v(label, who, stmt) loop
    begin
      perform set_config('request.jwt.claims', case when c.who = 'authenticated' then json_build_object('sub', b, 'role', 'authenticated')::text else '' end, true);
      if c.who <> '' then execute format('set local role %I', c.who); end if;
      execute c.stmt;
      raise exception 'zz_was_allowed';
    exception when others then           -- also undoes the statement and the role
      if sqlerrm = 'zz_was_allowed' then bad := bad || ' [allowed: ' || c.label || ']';
      elsif sqlstate not in ('42501', 'P0001') then bad := bad || ' [' || c.label || ' failed oddly: ' || sqlstate || ' ' || sqlerrm || ']';
      else ok := ok + 1; end if;
    end;
  end loop;

  -- player A saves twice; an old copy is noticed
  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  set local role authenticated;
  r := public.push_save(save1, 0);
  if r = '{"ok":true,"rev":1}' then ok := ok + 1; else bad := bad || ' [first save: ' || r || ']'; end if;
  r := public.push_save(save1 || '{"coins":20}', 1);
  if r = '{"ok":true,"rev":2}' then ok := ok + 1; else bad := bad || ' [second save: ' || r || ']'; end if;
  r := public.push_save('{"coins":999}', 1);
  if r ->> 'ok' = 'false' and r ->> 'rev' = '2' and r #>> '{save,coins}' = '20' then ok := ok + 1; else bad := bad || ' [old copy: ' || r || ']'; end if;
  select count(*) into n from public.saves;
  if n = 1 then ok := ok + 1; else bad := bad || ' [A sees ' || n || ' saves]'; end if;

  -- player B sees only the leaderboard, never A's save or profile
  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  select count(*) into n from public.saves;
  if n = 0 then ok := ok + 1; else bad := bad || ' [B sees ' || n || ' saves]'; end if;
  select count(*) into n from public.profiles;
  if n = 1 then ok := ok + 1; else bad := bad || ' [B sees ' || n || ' profiles]'; end if;
  select concat_ws('/', score, rival, sec, wins, matches) into t from public.leaders where username = 'ZZ_Test_A';
  if t = '500/Pip/1.1/2/4' then ok := ok + 1; else bad := bad || ' [board: ' || coalesce(t, 'missing') || ']'; end if;
  r := public.push_save('{"coins":1}', 0);
  reset role;
  select save ->> 'coins' into t from public.saves where user_id = a;
  if r ->> 'ok' = 'true' and t = '20' then ok := ok + 1; else bad := bad || ' [B changed A: ' || coalesce(t, 'gone') || ']'; end if;

  -- the two admin commands
  perform public.divis_admin_set_password('ZZ_TEST_B', secret);
  select count(*) into n from auth.users where id = b and encrypted_password = extensions.crypt(secret, encrypted_password);
  if n = 1 then ok := ok + 1; else bad := bad || ' [admin password]'; end if;
  perform public.divis_admin_remove('zz_test_b');
  select (select count(*) from auth.users where id = b) + (select count(*) from public.profiles where id = b) + (select count(*) from public.saves where user_id = b) into n;
  if n = 0 then ok := ok + 1; else bad := bad || ' [admin remove]'; end if;

  -- player A deletes the account: everything goes, others stay
  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  set local role authenticated;
  perform public.delete_my_account();
  reset role;
  select (select count(*) from auth.users where id = a) + (select count(*) from public.profiles where id = a) + (select count(*) from public.saves where user_id = a) + (select count(*) from public.leaders where user_id = a) into n;
  if n = 0 and exists (select 1 from public.profiles where id = g) then ok := ok + 1; else bad := bad || ' [delete account]'; end if;

  raise exception 'DIVISLAND TEST: % checks passed. %', ok, case when bad = '' then 'ALL OK (this error undoes the test players)' else 'FAILED:' || bad end;
end $test$;
