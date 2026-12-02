alter table subscriptions
  add column if not exists revenue_cat_customer_id text,
  add column if not exists plan_tier text not null default 'starter',
  add column if not exists features jsonb not null default '{}',
  add column if not exists expires_at timestamptz,
  add column if not exists store text, -- 'stripe' | 'google_play' | 'microsoft_store'

alter table profiles
  add column if not exists revenue_cat_user_id text;

create table if not exists plan_definitions (
  id uuid primary key default gen_random_uuid(),
  tier text not null unique,
  name text not null,
  price_monthly_cents int not null default 0,
  price_yearly_cents int not null default 0,
  features jsonb not null default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into plan_definitions (tier, name, price_monthly_cents, price_yearly_cents, features) values
  ('starter', 'Starter', 0, 0, '{"jobs": true, "clients": true, "inventory": false, "compliance": false, "financials": false, "gantt": false, "msds": false, "voice_notes": false, "photo_geotagging": false, "blueprint_annotator": false, "weather_scheduling": false, "crew_chat": false, "portals": false, "max_jobs": 5, "max_users": 3}'),
  ('pro', 'Pro', 4900, 49000, '{"jobs": true, "clients": true, "inventory": true, "compliance": true, "financials": true, "gantt": true, "msds": true, "voice_notes": true, "photo_geotagging": true, "blueprint_annotator": true, "weather_scheduling": true, "crew_chat": true, "portals": true, "max_jobs": 100, "max_users": 25}'),
  ('enterprise', 'Enterprise', 14900, 149000, '{"jobs": true, "clients": true, "inventory": true, "compliance": true, "financials": true, "gantt": true, "msds": true, "voice_notes": true, "photo_geotagging": true, "blueprint_annotator": true, "weather_scheduling": true, "crew_chat": true, "portals": true, "max_jobs": null, "max_users": null}');

alter table profiles enable row level security;

create policy if not exists "tenant read plan_definitions" on plan_definitions
  for select using (true);

create policy if not exists "subscriptions full access for tenant" on subscriptions
  for all using (tenant_id = (auth.jwt() ->> 'tenant_id')::uuid)
  with check (tenant_id = (auth.jwt() ->> 'tenant_id')::uuid);

create index if not exists idx_subscriptions_tenant on subscriptions(tenant_id);
create index if not exists idx_profiles_revenue_cat on profiles(revenue_cat_user_id);
