create extension if not exists pgcrypto;

create schema if not exists private;

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  nickname text,
  avatar_url text,
  role text not null default 'user' check (role in ('user', 'admin')),
  vip_status boolean not null default false,
  vip_start_at timestamptz,
  vip_end_at timestamptz,
  daily_quota integer not null default 3,
  used_quota integer not null default 0,
  last_quota_reset_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description text not null,
  city text not null,
  province text,
  category text not null,
  budget_level text not null,
  recommended_days integer not null default 2,
  recommended_duration text,
  recommended_season text,
  suitable_for text[] not null default '{}',
  tags text[] not null default '{}',
  cover_image_url text not null,
  hero_image_url text,
  gallery text[] not null default '{}',
  average_cost text,
  difficulty text,
  address text,
  transport text,
  tips text[] not null default '{}',
  highlights jsonb not null default '[]'::jsonb,
  route_suggestions jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.scenery (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description text not null,
  city text not null,
  province text,
  category text not null,
  budget_level text not null,
  recommended_days integer not null default 1,
  recommended_duration text,
  recommended_season text,
  suitable_for text[] not null default '{}',
  tags text[] not null default '{}',
  cover_image_url text not null,
  hero_image_url text,
  gallery text[] not null default '{}',
  average_cost text,
  difficulty text,
  address text,
  transport text,
  tips text[] not null default '{}',
  highlights jsonb not null default '[]'::jsonb,
  route_suggestions jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.foods (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description text not null,
  city text not null,
  province text,
  category text not null,
  budget_level text not null,
  recommended_days integer not null default 1,
  recommended_duration text,
  recommended_season text,
  suitable_for text[] not null default '{}',
  tags text[] not null default '{}',
  cover_image_url text not null,
  hero_image_url text,
  gallery text[] not null default '{}',
  average_cost text,
  difficulty text,
  address text,
  transport text,
  tips text[] not null default '{}',
  highlights jsonb not null default '[]'::jsonb,
  route_suggestions jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cultures (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description text not null,
  city text not null,
  province text,
  category text not null,
  budget_level text not null,
  recommended_days integer not null default 1,
  recommended_duration text,
  recommended_season text,
  suitable_for text[] not null default '{}',
  tags text[] not null default '{}',
  cover_image_url text not null,
  hero_image_url text,
  gallery text[] not null default '{}',
  average_cost text,
  difficulty text,
  address text,
  transport text,
  tips text[] not null default '{}',
  highlights jsonb not null default '[]'::jsonb,
  route_suggestions jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.entertainments (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description text not null,
  city text not null,
  province text,
  category text not null,
  budget_level text not null,
  recommended_days integer not null default 1,
  recommended_duration text,
  recommended_season text,
  suitable_for text[] not null default '{}',
  tags text[] not null default '{}',
  cover_image_url text not null,
  hero_image_url text,
  gallery text[] not null default '{}',
  average_cost text,
  difficulty text,
  address text,
  transport text,
  tips text[] not null default '{}',
  highlights jsonb not null default '[]'::jsonb,
  route_suggestions jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.featured_topics (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description text not null,
  city text not null,
  province text,
  category text not null,
  budget_level text not null,
  recommended_days integer not null default 3,
  recommended_duration text,
  recommended_season text,
  suitable_for text[] not null default '{}',
  tags text[] not null default '{}',
  cover_image_url text not null,
  hero_image_url text,
  gallery text[] not null default '{}',
  average_cost text,
  difficulty text,
  address text,
  transport text,
  tips text[] not null default '{}',
  highlights jsonb not null default '[]'::jsonb,
  route_suggestions jsonb not null default '[]'::jsonb,
  featured boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  item_type text not null check (item_type in ('city', 'scenery', 'food', 'culture', 'entertainment', 'featured', 'planner_result')),
  item_id uuid not null,
  item_slug text,
  title text not null,
  cover_image_url text,
  created_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);

create table if not exists public.planner_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  item_type text not null check (item_type in ('city', 'scenery', 'food', 'culture', 'entertainment', 'featured')),
  item_id uuid not null,
  title text not null,
  city text,
  cover_image_url text,
  priority integer not null default 100,
  notes text,
  created_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);

create table if not exists public.planner_inputs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  total_days integer not null check (total_days > 0),
  cities text[] not null default '{}',
  city_day_allocation jsonb not null default '{}'::jsonb,
  preferences text[] not null default '{}',
  pace text not null check (pace in ('轻松', '适中', '紧凑')),
  budget text not null check (budget in ('经济', '中等', '高品质')),
  extra_requirements text,
  source_items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.planner_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  input_id uuid references public.planner_inputs(id) on delete set null,
  title text not null,
  summary text,
  ai_result jsonb not null,
  status text not null default 'saved' check (status in ('draft', 'saved')),
  is_favorited boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.generation_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  request_payload jsonb not null,
  result_payload jsonb not null,
  quota_cost integer not null default 1,
  created_at timestamptz not null default now()
);

create table if not exists public.vip_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_name text not null,
  plan_type text not null,
  price numeric(10, 2) not null,
  payment_status text not null default 'paid',
  payment_method text not null default 'mock',
  is_mock_payment boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.metro_cities (
  id uuid primary key default gen_random_uuid(),
  city_name_zh text not null unique,
  city_name_en text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.metro_lines (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references public.metro_cities(id) on delete cascade,
  line_name_zh text not null,
  line_name_en text not null,
  color text not null,
  created_at timestamptz not null default now(),
  unique (city_id, line_name_zh)
);

create table if not exists public.metro_stations (
  id uuid primary key default gen_random_uuid(),
  line_id uuid not null references public.metro_lines(id) on delete cascade,
  station_name_zh text not null,
  station_name_en text not null,
  station_order integer not null,
  created_at timestamptz not null default now(),
  unique (line_id, station_order)
);

create table if not exists public.user_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  preferred_cities text[] not null default '{}',
  preferred_tags text[] not null default '{}',
  preferred_budget text,
  preferred_pace text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.recommendation_tags (
  id uuid primary key default gen_random_uuid(),
  tag_name text not null unique,
  tag_group text not null default '玩法',
  created_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.handle_new_user_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, nickname, role, vip_status, daily_quota, used_quota, last_quota_reset_at)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'nickname', split_part(new.email, '@', 1), '旅行者'),
    'user',
    false,
    3,
    0,
    now()
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke all on function public.handle_new_user_profile() from public;
revoke all on function public.handle_new_user_profile() from anon;
revoke all on function public.handle_new_user_profile() from authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user_profile();

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where user_id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_planner_results_updated_at on public.planner_results;
create trigger set_planner_results_updated_at before update on public.planner_results
for each row execute function public.set_updated_at();

drop trigger if exists set_user_preferences_updated_at on public.user_preferences;
create trigger set_user_preferences_updated_at before update on public.user_preferences
for each row execute function public.set_updated_at();

drop trigger if exists set_cities_updated_at on public.cities;
create trigger set_cities_updated_at before update on public.cities for each row execute function public.set_updated_at();
drop trigger if exists set_scenery_updated_at on public.scenery;
create trigger set_scenery_updated_at before update on public.scenery for each row execute function public.set_updated_at();
drop trigger if exists set_foods_updated_at on public.foods;
create trigger set_foods_updated_at before update on public.foods for each row execute function public.set_updated_at();
drop trigger if exists set_cultures_updated_at on public.cultures;
create trigger set_cultures_updated_at before update on public.cultures for each row execute function public.set_updated_at();
drop trigger if exists set_entertainments_updated_at on public.entertainments;
create trigger set_entertainments_updated_at before update on public.entertainments for each row execute function public.set_updated_at();
drop trigger if exists set_featured_topics_updated_at on public.featured_topics;
create trigger set_featured_topics_updated_at before update on public.featured_topics for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.cities enable row level security;
alter table public.scenery enable row level security;
alter table public.foods enable row level security;
alter table public.cultures enable row level security;
alter table public.entertainments enable row level security;
alter table public.featured_topics enable row level security;
alter table public.favorites enable row level security;
alter table public.planner_items enable row level security;
alter table public.planner_inputs enable row level security;
alter table public.planner_results enable row level security;
alter table public.generation_history enable row level security;
alter table public.vip_orders enable row level security;
alter table public.metro_cities enable row level security;
alter table public.metro_lines enable row level security;
alter table public.metro_stations enable row level security;
alter table public.user_preferences enable row level security;
alter table public.recommendation_tags enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.cities, public.scenery, public.foods, public.cultures, public.entertainments, public.featured_topics to anon, authenticated;
grant select on public.metro_cities, public.metro_lines, public.metro_stations, public.recommendation_tags to anon, authenticated;
grant select, insert on public.profiles to authenticated;
grant update (nickname, avatar_url, updated_at) on public.profiles to authenticated;
grant select, insert, delete on public.favorites to authenticated;
grant select, insert, update, delete on public.planner_items to authenticated;
grant select, insert, delete on public.planner_inputs to authenticated;
grant select, insert, update, delete on public.planner_results to authenticated;
grant select, insert on public.generation_history to authenticated;
grant select on public.vip_orders to authenticated;
grant select, insert, update on public.user_preferences to authenticated;

drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles for select
to authenticated
using ((select auth.uid()) = user_id or private.is_admin());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "public_select_cities" on public.cities;
create policy "public_select_cities" on public.cities for select to anon, authenticated using (true);
drop policy if exists "admin_manage_cities" on public.cities;
drop policy if exists "admin_insert_cities" on public.cities;
create policy "admin_insert_cities" on public.cities for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_cities" on public.cities;
create policy "admin_update_cities" on public.cities for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_cities" on public.cities;
create policy "admin_delete_cities" on public.cities for delete to authenticated using (private.is_admin());

drop policy if exists "public_select_scenery" on public.scenery;
create policy "public_select_scenery" on public.scenery for select to anon, authenticated using (true);
drop policy if exists "admin_manage_scenery" on public.scenery;
drop policy if exists "admin_insert_scenery" on public.scenery;
create policy "admin_insert_scenery" on public.scenery for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_scenery" on public.scenery;
create policy "admin_update_scenery" on public.scenery for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_scenery" on public.scenery;
create policy "admin_delete_scenery" on public.scenery for delete to authenticated using (private.is_admin());

drop policy if exists "public_select_foods" on public.foods;
create policy "public_select_foods" on public.foods for select to anon, authenticated using (true);
drop policy if exists "admin_manage_foods" on public.foods;
drop policy if exists "admin_insert_foods" on public.foods;
create policy "admin_insert_foods" on public.foods for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_foods" on public.foods;
create policy "admin_update_foods" on public.foods for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_foods" on public.foods;
create policy "admin_delete_foods" on public.foods for delete to authenticated using (private.is_admin());

drop policy if exists "public_select_cultures" on public.cultures;
create policy "public_select_cultures" on public.cultures for select to anon, authenticated using (true);
drop policy if exists "admin_manage_cultures" on public.cultures;
drop policy if exists "admin_insert_cultures" on public.cultures;
create policy "admin_insert_cultures" on public.cultures for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_cultures" on public.cultures;
create policy "admin_update_cultures" on public.cultures for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_cultures" on public.cultures;
create policy "admin_delete_cultures" on public.cultures for delete to authenticated using (private.is_admin());

drop policy if exists "public_select_entertainments" on public.entertainments;
create policy "public_select_entertainments" on public.entertainments for select to anon, authenticated using (true);
drop policy if exists "admin_manage_entertainments" on public.entertainments;
drop policy if exists "admin_insert_entertainments" on public.entertainments;
create policy "admin_insert_entertainments" on public.entertainments for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_entertainments" on public.entertainments;
create policy "admin_update_entertainments" on public.entertainments for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_entertainments" on public.entertainments;
create policy "admin_delete_entertainments" on public.entertainments for delete to authenticated using (private.is_admin());

drop policy if exists "public_select_featured_topics" on public.featured_topics;
create policy "public_select_featured_topics" on public.featured_topics for select to anon, authenticated using (true);
drop policy if exists "admin_manage_featured_topics" on public.featured_topics;
drop policy if exists "admin_insert_featured_topics" on public.featured_topics;
create policy "admin_insert_featured_topics" on public.featured_topics for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_featured_topics" on public.featured_topics;
create policy "admin_update_featured_topics" on public.featured_topics for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_featured_topics" on public.featured_topics;
create policy "admin_delete_featured_topics" on public.featured_topics for delete to authenticated using (private.is_admin());

drop policy if exists "favorites_select_own" on public.favorites;
create policy "favorites_select_own" on public.favorites for select to authenticated
using ((select auth.uid()) = user_id or private.is_admin());
drop policy if exists "favorites_insert_own" on public.favorites;
create policy "favorites_insert_own" on public.favorites for insert to authenticated
with check ((select auth.uid()) = user_id);
drop policy if exists "favorites_delete_own" on public.favorites;
create policy "favorites_delete_own" on public.favorites for delete to authenticated
using ((select auth.uid()) = user_id or private.is_admin());

drop policy if exists "planner_items_select_own" on public.planner_items;
create policy "planner_items_select_own" on public.planner_items for select to authenticated
using ((select auth.uid()) = user_id or private.is_admin());
drop policy if exists "planner_items_insert_own" on public.planner_items;
create policy "planner_items_insert_own" on public.planner_items for insert to authenticated
with check ((select auth.uid()) = user_id);
drop policy if exists "planner_items_update_own" on public.planner_items;
create policy "planner_items_update_own" on public.planner_items for update to authenticated
using ((select auth.uid()) = user_id or private.is_admin())
with check ((select auth.uid()) = user_id or private.is_admin());
drop policy if exists "planner_items_delete_own" on public.planner_items;
create policy "planner_items_delete_own" on public.planner_items for delete to authenticated
using ((select auth.uid()) = user_id or private.is_admin());

drop policy if exists "planner_inputs_select_own" on public.planner_inputs;
create policy "planner_inputs_select_own" on public.planner_inputs for select to authenticated
using ((select auth.uid()) = user_id or private.is_admin());
drop policy if exists "planner_inputs_insert_own" on public.planner_inputs;
create policy "planner_inputs_insert_own" on public.planner_inputs for insert to authenticated
with check ((select auth.uid()) = user_id);
drop policy if exists "planner_inputs_delete_own" on public.planner_inputs;
create policy "planner_inputs_delete_own" on public.planner_inputs for delete to authenticated
using ((select auth.uid()) = user_id or private.is_admin());

drop policy if exists "planner_results_select_own" on public.planner_results;
create policy "planner_results_select_own" on public.planner_results for select to authenticated
using ((select auth.uid()) = user_id or private.is_admin());
drop policy if exists "planner_results_insert_own" on public.planner_results;
create policy "planner_results_insert_own" on public.planner_results for insert to authenticated
with check ((select auth.uid()) = user_id);
drop policy if exists "planner_results_update_own" on public.planner_results;
create policy "planner_results_update_own" on public.planner_results for update to authenticated
using ((select auth.uid()) = user_id or private.is_admin())
with check ((select auth.uid()) = user_id or private.is_admin());
drop policy if exists "planner_results_delete_own" on public.planner_results;
create policy "planner_results_delete_own" on public.planner_results for delete to authenticated
using ((select auth.uid()) = user_id or private.is_admin());

drop policy if exists "generation_history_select_own" on public.generation_history;
create policy "generation_history_select_own" on public.generation_history for select to authenticated
using ((select auth.uid()) = user_id or private.is_admin());
drop policy if exists "generation_history_insert_own" on public.generation_history;
create policy "generation_history_insert_own" on public.generation_history for insert to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "vip_orders_select_own" on public.vip_orders;
create policy "vip_orders_select_own" on public.vip_orders for select to authenticated
using ((select auth.uid()) = user_id or private.is_admin());

drop policy if exists "public_select_metro_cities" on public.metro_cities;
create policy "public_select_metro_cities" on public.metro_cities for select to anon, authenticated using (true);
drop policy if exists "admin_manage_metro_cities" on public.metro_cities;
drop policy if exists "admin_insert_metro_cities" on public.metro_cities;
create policy "admin_insert_metro_cities" on public.metro_cities for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_metro_cities" on public.metro_cities;
create policy "admin_update_metro_cities" on public.metro_cities for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_metro_cities" on public.metro_cities;
create policy "admin_delete_metro_cities" on public.metro_cities for delete to authenticated using (private.is_admin());

drop policy if exists "public_select_metro_lines" on public.metro_lines;
create policy "public_select_metro_lines" on public.metro_lines for select to anon, authenticated using (true);
drop policy if exists "admin_manage_metro_lines" on public.metro_lines;
drop policy if exists "admin_insert_metro_lines" on public.metro_lines;
create policy "admin_insert_metro_lines" on public.metro_lines for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_metro_lines" on public.metro_lines;
create policy "admin_update_metro_lines" on public.metro_lines for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_metro_lines" on public.metro_lines;
create policy "admin_delete_metro_lines" on public.metro_lines for delete to authenticated using (private.is_admin());

drop policy if exists "public_select_metro_stations" on public.metro_stations;
create policy "public_select_metro_stations" on public.metro_stations for select to anon, authenticated using (true);
drop policy if exists "admin_manage_metro_stations" on public.metro_stations;
drop policy if exists "admin_insert_metro_stations" on public.metro_stations;
create policy "admin_insert_metro_stations" on public.metro_stations for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_metro_stations" on public.metro_stations;
create policy "admin_update_metro_stations" on public.metro_stations for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_metro_stations" on public.metro_stations;
create policy "admin_delete_metro_stations" on public.metro_stations for delete to authenticated using (private.is_admin());

drop policy if exists "user_preferences_select_own" on public.user_preferences;
create policy "user_preferences_select_own" on public.user_preferences for select to authenticated
using ((select auth.uid()) = user_id or private.is_admin());
drop policy if exists "user_preferences_insert_own" on public.user_preferences;
create policy "user_preferences_insert_own" on public.user_preferences for insert to authenticated
with check ((select auth.uid()) = user_id);
drop policy if exists "user_preferences_update_own" on public.user_preferences;
create policy "user_preferences_update_own" on public.user_preferences for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "public_select_recommendation_tags" on public.recommendation_tags;
create policy "public_select_recommendation_tags" on public.recommendation_tags for select to anon, authenticated using (true);
drop policy if exists "admin_manage_recommendation_tags" on public.recommendation_tags;
drop policy if exists "admin_insert_recommendation_tags" on public.recommendation_tags;
create policy "admin_insert_recommendation_tags" on public.recommendation_tags for insert to authenticated with check (private.is_admin());
drop policy if exists "admin_update_recommendation_tags" on public.recommendation_tags;
create policy "admin_update_recommendation_tags" on public.recommendation_tags for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy if exists "admin_delete_recommendation_tags" on public.recommendation_tags;
create policy "admin_delete_recommendation_tags" on public.recommendation_tags for delete to authenticated using (private.is_admin());

create index if not exists idx_profiles_user_id on public.profiles(user_id);
create index if not exists idx_favorites_user_item on public.favorites(user_id, item_type, item_id);
create index if not exists idx_planner_items_user_priority on public.planner_items(user_id, priority, created_at);
create index if not exists idx_planner_inputs_user_created on public.planner_inputs(user_id, created_at desc);
create index if not exists idx_planner_results_user_created on public.planner_results(user_id, created_at desc);
create index if not exists idx_planner_results_input_id on public.planner_results(input_id);
create index if not exists idx_generation_history_user_created on public.generation_history(user_id, created_at desc);
create index if not exists idx_vip_orders_user_created on public.vip_orders(user_id, created_at desc);
create index if not exists idx_metro_lines_city on public.metro_lines(city_id);
create index if not exists idx_metro_stations_line_order on public.metro_stations(line_id, station_order);

create index if not exists idx_cities_filters on public.cities(city, category, budget_level, recommended_days, recommended_season);
create index if not exists idx_scenery_filters on public.scenery(city, category, budget_level, recommended_days, recommended_season);
create index if not exists idx_foods_filters on public.foods(city, category, budget_level, recommended_days, recommended_season);
create index if not exists idx_cultures_filters on public.cultures(city, category, budget_level, recommended_days, recommended_season);
create index if not exists idx_entertainments_filters on public.entertainments(city, category, budget_level, recommended_days, recommended_season);
create index if not exists idx_featured_topics_filters on public.featured_topics(city, category, budget_level, recommended_days, recommended_season);
