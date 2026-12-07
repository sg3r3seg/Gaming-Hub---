-- GAMING HUB – Phase 1: profiles, roles, avatar/cover storage.

create type public.app_role as enum ('user', 'moderator', 'admin');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text unique,
  display_name text not null default '',
  bio text not null default '',
  avatar_path text,
  cover_path text,
  favorite_games text[] not null default '{}',
  platforms text[] not null default '{}',
  country text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint username_format check (username ~ '^[a-z0-9_]{3,20}$'),
  constraint username_reserved check (username not in ('admin','moderator','support','gaminghub','system')),
  constraint display_name_length check (char_length(display_name) <= 40),
  constraint bio_length check (char_length(bio) <= 200),
  constraint games_allowed check (
    favorite_games <@ array['fortnite','gta','roblox','minecraft','eafc','cod','valorant','cs','lol']::text[]
    and cardinality(favorite_games) <= 9),
  constraint platforms_allowed check (
    platforms <@ array['pc','playstation','xbox','switch','mobile']::text[]
    and cardinality(platforms) <= 5),
  constraint country_format check (country ~ '^[A-Z]{2}$'),
  -- a user may only point at files inside their own storage folder
  constraint avatar_own_folder check (avatar_path like id::text || '/%'),
  constraint cover_own_folder check (cover_path like id::text || '/%')
);

create index profiles_created_at_idx on public.profiles (created_at desc) where username is not null;

-- Roles live in their own table so nobody can promote themselves.
create table public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role public.app_role not null default 'user',
  created_at timestamptz not null default now()
);

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id);
  insert into public.user_roles (user_id) values (new.id);
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin');
$$;

-- Privileges: start from nothing, grant only what is needed.
revoke all on public.profiles, public.user_roles from anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

grant select on public.profiles to authenticated;
grant update (username, display_name, bio, avatar_path, cover_path, favorite_games, platforms, country)
  on public.profiles to authenticated;
grant select on public.user_roles to authenticated;

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;

create policy profiles_select on public.profiles for select to authenticated
  using (username is not null or id = (select auth.uid()));
create policy profiles_update_own on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy roles_select_own on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()));

-- Storage: public read by URL, writes only inside your own folder (or by an admin).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('avatars', 'avatars', true, 2097152, array['image/jpeg','image/png','image/webp']),
  ('covers',  'covers',  true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy media_select_own on storage.objects for select to authenticated
  using (bucket_id in ('avatars','covers')
    and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin()));
create policy media_insert_own on storage.objects for insert to authenticated
  with check (bucket_id in ('avatars','covers')
    and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy media_update_own on storage.objects for update to authenticated
  using (bucket_id in ('avatars','covers')
    and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin()))
  with check (bucket_id in ('avatars','covers')
    and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin()));
create policy media_delete_own on storage.objects for delete to authenticated
  using (bucket_id in ('avatars','covers')
    and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin()));
