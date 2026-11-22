begin;
create table if not exists public.lakbay_admins (
 user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.lakbay_admins enable row level security;
revoke all on public.lakbay_admins from anon,authenticated;
grant select on public.lakbay_admins to authenticated;
create policy lakbay_admin_self on public.lakbay_admins for select to authenticated using(user_id=(select auth.uid()));

create table if not exists public.lakbay_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 profile jsonb not null default '{"saved":[],"plan":[],"name":"","date":"","notes":"","budget":{}}',
 revision bigint not null default 0 check(revision>=0),
 updated_at timestamptz not null default now(),
 constraint lakbay_profile_size check(jsonb_typeof(profile)='object' and octet_length(profile::text)<=65536)
);
alter table public.lakbay_profiles enable row level security;
revoke all on public.lakbay_profiles from anon,authenticated;
grant select,insert,update on public.lakbay_profiles to authenticated;
create policy lakbay_profile_read on public.lakbay_profiles for select to authenticated using(user_id=(select auth.uid()));
create policy lakbay_profile_insert on public.lakbay_profiles for insert to authenticated with check(user_id=(select auth.uid()));
create policy lakbay_profile_update on public.lakbay_profiles for update to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));

create or replace function public.lakbay_save_profile(p_profile jsonb,p_revision bigint)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare v_revision bigint;v_time timestamptz;
begin
 if auth.uid() is null then raise exception 'Sign in required';end if;
 if p_revision<0 or p_revision is null or jsonb_typeof(p_profile)<>'object' or octet_length(p_profile::text)>65536 then raise exception 'Invalid travel profile';end if;
 insert into public.lakbay_profiles(user_id) values(auth.uid()) on conflict(user_id) do nothing;
 update public.lakbay_profiles set profile=p_profile,revision=revision+1,updated_at=now()
 where user_id=auth.uid() and revision=p_revision returning revision,updated_at into v_revision,v_time;
 if not found then return jsonb_build_object('conflict',true);end if;
 return jsonb_build_object('revision',v_revision,'updatedAt',v_time);
end $$;
revoke all on function public.lakbay_save_profile(jsonb,bigint) from public,anon;
grant execute on function public.lakbay_save_profile(jsonb,bigint) to authenticated;

create table if not exists public.lakbay_reports (
 id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,
 entity_id text not null check(entity_id~'^[a-z0-9-]{1,100}$'),kind text not null check(kind in('destination','property')),
 message text not null check(length(message) between 10 and 2000),status text not null default 'open' check(status in('open','resolved','dismissed')),
 created_at timestamptz not null default now()
);
create index if not exists lakbay_reports_user_created on public.lakbay_reports(user_id,created_at desc);
create index if not exists lakbay_reports_created on public.lakbay_reports(created_at desc);
alter table public.lakbay_reports enable row level security;
revoke all on public.lakbay_reports from anon,authenticated;
grant select on public.lakbay_reports to authenticated;
grant insert(user_id,entity_id,kind,message) on public.lakbay_reports to authenticated;
grant update(status) on public.lakbay_reports to authenticated;
create policy lakbay_reports_read on public.lakbay_reports for select to authenticated using(user_id=(select auth.uid()) or exists(select 1 from public.lakbay_admins where user_id=(select auth.uid())));
create policy lakbay_reports_insert on public.lakbay_reports for insert to authenticated with check(user_id=(select auth.uid()));
create policy lakbay_reports_admin_update on public.lakbay_reports for update to authenticated using(exists(select 1 from public.lakbay_admins where user_id=(select auth.uid()))) with check(exists(select 1 from public.lakbay_admins where user_id=(select auth.uid())));
create or replace function public.lakbay_report_limit() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if auth.uid() is null or new.user_id<>auth.uid() then raise exception 'Sign in required';end if;
 perform pg_advisory_xact_lock(217502,hashtext(auth.uid()::text));
 if(select count(*) from public.lakbay_reports where user_id=auth.uid() and created_at>now()-interval '1 day')>=20 then raise exception 'daily report limit';end if;
 new.created_at=now();new.status='open';return new;
end $$;
revoke all on function public.lakbay_report_limit() from public,anon,authenticated;
create trigger lakbay_report_rate before insert on public.lakbay_reports for each row execute function public.lakbay_report_limit();

create table if not exists public.lakbay_corrections (
 entity_id text primary key check(entity_id~'^[a-z0-9-]{1,100}$'),value jsonb not null check(jsonb_typeof(value)='object' and octet_length(value::text)<=16000),updated_at timestamptz not null default now()
);
alter table public.lakbay_corrections enable row level security;
revoke all on public.lakbay_corrections from anon,authenticated;
grant select on public.lakbay_corrections to anon,authenticated;
grant insert,update on public.lakbay_corrections to authenticated;
create policy lakbay_corrections_read on public.lakbay_corrections for select to anon,authenticated using(true);
create policy lakbay_corrections_admin_insert on public.lakbay_corrections for insert to authenticated with check(exists(select 1 from public.lakbay_admins where user_id=(select auth.uid())));
create policy lakbay_corrections_admin_update on public.lakbay_corrections for update to authenticated using(exists(select 1 from public.lakbay_admins where user_id=(select auth.uid()))) with check(exists(select 1 from public.lakbay_admins where user_id=(select auth.uid())));

create table if not exists public.lakbay_catalogue (
 id text not null,kind text not null check(kind in('destination','property')),details jsonb not null check(jsonb_typeof(details)='object'),updated_at timestamptz not null default now(),primary key(kind,id)
);
alter table public.lakbay_catalogue enable row level security;
revoke all on public.lakbay_catalogue from anon,authenticated;
grant select on public.lakbay_catalogue to anon,authenticated;
grant insert,update on public.lakbay_catalogue to authenticated;
create policy lakbay_catalogue_read on public.lakbay_catalogue for select to anon,authenticated using(true);
create policy lakbay_catalogue_admin_insert on public.lakbay_catalogue for insert to authenticated with check(exists(select 1 from public.lakbay_admins where user_id=(select auth.uid())));
create policy lakbay_catalogue_admin_update on public.lakbay_catalogue for update to authenticated using(exists(select 1 from public.lakbay_admins where user_id=(select auth.uid()))) with check(exists(select 1 from public.lakbay_admins where user_id=(select auth.uid())));
commit;
