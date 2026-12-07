-- Run after stubs.sql + migration. Any failed expectation aborts the script.
\set ON_ERROR_STOP on

create function public.expect_fail(q text, label text) returns void language plpgsql as $$
begin
  begin
    execute q;
  exception when others then
    raise notice 'PASS (blocked: %) %', sqlstate, label; return;
  end;
  raise exception 'FAIL (allowed) %', label;
end $$;

create function public.expect_rows(q text, n int, label text) returns void language plpgsql as $$
declare c int;
begin
  execute q; get diagnostics c = row_count;
  if c <> n then raise exception 'FAIL % (expected %, got %)', label, n, c; end if;
  raise notice 'PASS %', label;
end $$;

insert into auth.users values
  ('11111111-1111-1111-1111-111111111111', 'a@test.local'),
  ('22222222-2222-2222-2222-222222222222', 'b@test.local');

select public.expect_rows('select 1 from public.profiles', 2, 'trigger created profiles');
select public.expect_rows('select 1 from public.user_roles where role = ''user''', 2, 'default role is user');

set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);

select public.expect_rows('select 1 from public.profiles', 1, 'unfinished profiles are hidden from others');
select public.expect_rows($q$update public.profiles set username='player_one' where id=auth.uid()$q$, 1, 'can update own profile');
select public.expect_rows($q$update public.profiles set bio='hacked' where id='22222222-2222-2222-2222-222222222222'$q$, 0, 'cannot update another profile');
select public.expect_fail($q$update public.user_roles set role='admin' where user_id=auth.uid()$q$, 'cannot promote self');
select public.expect_fail($q$insert into public.user_roles values ('33333333-3333-3333-3333-333333333333','admin')$q$, 'cannot insert roles');
select public.expect_fail($q$update public.profiles set created_at=now() where id=auth.uid()$q$, 'cannot edit protected column');
select public.expect_fail($q$delete from public.profiles where id=auth.uid()$q$, 'cannot delete profile row');
select public.expect_fail($q$update public.profiles set username='Bad Name' where id=auth.uid()$q$, 'bad username rejected');
select public.expect_fail($q$update public.profiles set username='admin' where id=auth.uid()$q$, 'reserved username rejected');
select public.expect_fail($q$update public.profiles set favorite_games='{tetris}' where id=auth.uid()$q$, 'unknown game rejected');
select public.expect_fail($q$update public.profiles set avatar_path='22222222-2222-2222-2222-222222222222/x.png' where id=auth.uid()$q$, 'foreign avatar path rejected');
select public.expect_rows($q$insert into storage.objects(bucket_id,name) values ('avatars','11111111-1111-1111-1111-111111111111/a.png')$q$, 1, 'can upload to own folder');
select public.expect_fail($q$insert into storage.objects(bucket_id,name) values ('avatars','22222222-2222-2222-2222-222222222222/a.png')$q$, 'cannot upload to another folder');

select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
select public.expect_fail($q$update public.profiles set username='player_one' where id=auth.uid()$q$, 'duplicate username rejected');
select public.expect_rows('select 1 from public.profiles where username=''player_one''', 1, 'completed profiles are visible');
select public.expect_rows('select 1 from public.user_roles', 1, 'sees only own role');
select public.expect_rows($q$delete from storage.objects where bucket_id='avatars'$q$, 0, 'cannot delete another user''s file');

set role anon;
select set_config('request.jwt.claim.sub', '', false);
select public.expect_fail('select 1 from public.profiles', 'anonymous cannot read profiles');
select public.expect_fail('select public.is_admin()', 'anonymous cannot call is_admin');

reset role;
