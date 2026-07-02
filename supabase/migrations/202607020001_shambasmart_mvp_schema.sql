create extension if not exists postgis;
create extension if not exists pgcrypto;

create type public.user_role as enum ('farmer', 'agronomist', 'farm_manager', 'organization_admin', 'admin');
create type public.farm_status as enum ('active', 'harvested', 'fallow', 'attention');
create type public.priority_level as enum ('low', 'medium', 'high', 'critical');
create type public.recommendation_state as enum ('new', 'accepted', 'completed', 'dismissed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role public.user_role not null default 'farmer',
  country text not null default 'Rwanda',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.farms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  crop text not null,
  location_text text not null,
  planting_date date,
  status public.farm_status not null default 'active',
  area_hectares numeric(12, 3),
  latest_health_score numeric(5, 2),
  latest_ndvi numeric(4, 3),
  water_risk text not null default 'moderate',
  post_harvest_risk text not null default 'moderate',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.farm_boundaries (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  geom geometry(Polygon, 4326) not null,
  area_hectares numeric(12, 3) generated always as (st_area(geom::geography) / 10000.0) stored,
  centroid geometry(Point, 4326) generated always as (st_centroid(geom)) stored,
  validation_status text not null default 'valid',
  last_editor_id uuid not null references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint farm_boundaries_valid_polygon check (st_isvalid(geom))
);

create table public.farm_shares (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  role public.user_role not null default 'agronomist',
  created_at timestamptz not null default now(),
  unique (farm_id, profile_id)
);

create table public.crops (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  name text not null,
  growth_stage text,
  expected_harvest_date date,
  created_at timestamptz not null default now()
);

create table public.satellite_images (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  acquisition_date date not null,
  cloud_cover numeric(5, 2) not null default 0,
  source text not null,
  metadata jsonb not null default '{}'::jsonb,
  layer_url text,
  status text not null default 'available',
  created_at timestamptz not null default now()
);

create table public.ndvi_results (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  satellite_image_id uuid references public.satellite_images(id) on delete set null,
  acquisition_date date not null,
  mean numeric(4, 3) not null,
  min numeric(4, 3) not null,
  max numeric(4, 3) not null,
  stressed_area_pct numeric(5, 2) not null default 0,
  healthy_area_pct numeric(5, 2) not null default 0,
  layer_url text,
  status text not null default 'complete',
  created_at timestamptz not null default now()
);

create table public.sensors (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  name text not null,
  type text not null,
  location geometry(Point, 4326),
  battery_pct numeric(5, 2),
  connectivity text not null default 'online',
  created_at timestamptz not null default now()
);

create table public.sensor_readings (
  id uuid primary key default gen_random_uuid(),
  sensor_id uuid not null references public.sensors(id) on delete cascade,
  farm_id uuid not null references public.farms(id) on delete cascade,
  reading_type text not null,
  value numeric not null,
  unit text not null,
  recorded_at timestamptz not null,
  battery_pct numeric(5, 2),
  connectivity text not null default 'online',
  stale boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.ai_recommendations (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  category text not null,
  priority public.priority_level not null default 'medium',
  confidence numeric(4, 3) not null,
  explanation text not null,
  suggested_action text not null,
  evidence_sources text[] not null default '{}',
  state public.recommendation_state not null default 'new',
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid references public.farms(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  severity public.priority_level not null default 'medium',
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  type text not null,
  title text not null,
  storage_path text,
  generated_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  farm_id uuid references public.farms(id) on delete cascade,
  action text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index farms_owner_id_idx on public.farms(owner_id);
create index farm_boundaries_farm_id_idx on public.farm_boundaries(farm_id);
create index farm_boundaries_geom_idx on public.farm_boundaries using gist(geom);
create index farm_shares_profile_id_idx on public.farm_shares(profile_id);
create index satellite_images_farm_date_idx on public.satellite_images(farm_id, acquisition_date desc);
create index ndvi_results_farm_date_idx on public.ndvi_results(farm_id, acquisition_date desc);
create index sensors_farm_id_idx on public.sensors(farm_id);
create index sensor_readings_farm_time_idx on public.sensor_readings(farm_id, recorded_at desc);
create index ai_recommendations_farm_time_idx on public.ai_recommendations(farm_id, created_at desc);
create index notifications_profile_time_idx on public.notifications(profile_id, created_at desc);
create index reports_farm_time_idx on public.reports(farm_id, generated_at desc);

grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

alter table public.profiles enable row level security;
alter table public.farms enable row level security;
alter table public.farm_boundaries enable row level security;
alter table public.farm_shares enable row level security;
alter table public.crops enable row level security;
alter table public.satellite_images enable row level security;
alter table public.ndvi_results enable row level security;
alter table public.sensors enable row level security;
alter table public.sensor_readings enable row level security;
alter table public.ai_recommendations enable row level security;
alter table public.notifications enable row level security;
alter table public.reports enable row level security;
alter table public.activity_logs enable row level security;

create policy "profiles_select_self" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profiles_update_self" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "profiles_insert_self" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);

create policy "farms_owner_select" on public.farms for select to authenticated
using (
  owner_id = (select auth.uid())
  or exists (select 1 from public.farm_shares fs where fs.farm_id = id and fs.profile_id = (select auth.uid()))
);
create policy "farms_owner_insert" on public.farms for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "farms_owner_update" on public.farms for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "farms_owner_delete" on public.farms for delete to authenticated using (owner_id = (select auth.uid()));

create policy "farm_shares_owner_manage" on public.farm_shares for all to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())))
with check (exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())));

create policy "farm_child_select" on public.farm_boundaries for select to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and (f.owner_id = (select auth.uid()) or exists (select 1 from public.farm_shares fs where fs.farm_id = f.id and fs.profile_id = (select auth.uid())))));
create policy "farm_child_modify" on public.farm_boundaries for all to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())))
with check (exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())) and last_editor_id = (select auth.uid()));

create policy "crops_owner_all" on public.crops for all to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())))
with check (exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())));

create policy "satellite_select_shared" on public.satellite_images for select to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and (f.owner_id = (select auth.uid()) or exists (select 1 from public.farm_shares fs where fs.farm_id = f.id and fs.profile_id = (select auth.uid())))));
create policy "ndvi_select_shared" on public.ndvi_results for select to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and (f.owner_id = (select auth.uid()) or exists (select 1 from public.farm_shares fs where fs.farm_id = f.id and fs.profile_id = (select auth.uid())))));

create policy "sensors_select_shared" on public.sensors for select to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and (f.owner_id = (select auth.uid()) or exists (select 1 from public.farm_shares fs where fs.farm_id = f.id and fs.profile_id = (select auth.uid())))));
create policy "sensor_readings_select_shared" on public.sensor_readings for select to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and (f.owner_id = (select auth.uid()) or exists (select 1 from public.farm_shares fs where fs.farm_id = f.id and fs.profile_id = (select auth.uid())))));

create policy "recommendations_select_shared" on public.ai_recommendations for select to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and (f.owner_id = (select auth.uid()) or exists (select 1 from public.farm_shares fs where fs.farm_id = f.id and fs.profile_id = (select auth.uid())))));
create policy "reports_select_shared" on public.reports for select to authenticated
using (exists (select 1 from public.farms f where f.id = farm_id and (f.owner_id = (select auth.uid()) or exists (select 1 from public.farm_shares fs where fs.farm_id = f.id and fs.profile_id = (select auth.uid())))));

create policy "notifications_self" on public.notifications for all to authenticated
using (profile_id = (select auth.uid()))
with check (profile_id = (select auth.uid()));

create policy "activity_logs_owner_select" on public.activity_logs for select to authenticated
using (actor_id = (select auth.uid()) or exists (select 1 from public.farms f where f.id = farm_id and f.owner_id = (select auth.uid())));
