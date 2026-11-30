-- Déclic : schéma initial. À lancer dans Supabase > SQL Editor.

-- Profil : un par utilisateur, créé automatiquement à l'inscription.
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null default '',
  plan text not null default 'free' check (plan in ('free','premium')),
  project jsonb not null default '{}',
  project_updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- Progression : une ligne par leçon (évite l'écrasement entre appareils).
create table public.lesson_progress (
  user_id uuid not null references auth.users on delete cascade,
  lesson_id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- Jours d'activité (séries).
create table public.activity (
  user_id uuid not null references auth.users on delete cascade,
  day date not null,
  primary key (user_id, day)
);

alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.activity enable row level security;

create policy "profil personnel" on public.profiles for select using (auth.uid() = id);
-- Le plan n'est PAS modifiable par l'utilisateur : seules ces colonnes le sont.
create policy "maj profil personnel" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
revoke update on public.profiles from authenticated;
grant update (display_name, project, project_updated_at) on public.profiles to authenticated;

create policy "progression personnelle" on public.lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "activité personnelle" on public.activity for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Création automatique du profil à l'inscription.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', ''));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Rattrapage (à lancer si des utilisateurs existaient avant ce script) :
-- insert into public.profiles (id) select id from auth.users on conflict do nothing;
