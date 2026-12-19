-- Paimon careers table. Leaves public.career_applications unchanged.
-- Run in the Supabase SQL editor, or run supabase/setup.sql.

create table if not exists public.paimon_career_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  role text,
  name text not null,
  email text not null,
  linkedin text,
  github text,
  work_location text not null,
  resume_path text,
  resume_url text,
  phone text,
  telegram text,
  cover_letter text,
  blockchain_project text,
  status text not null default 'new',
  notes text,
  updated_at timestamptz not null default now(),
  applicant_ip text,
  applicant_os text,
  wallet_installed boolean
);

create index if not exists paimon_career_applications_created_at_idx
  on public.paimon_career_applications (created_at desc);

create index if not exists paimon_career_applications_email_idx
  on public.paimon_career_applications (email);

create index if not exists paimon_career_applications_status_idx
  on public.paimon_career_applications (status);

alter table public.paimon_career_applications
  drop constraint if exists paimon_career_applications_status_check;

alter table public.paimon_career_applications
  add constraint paimon_career_applications_status_check
  check (status in ('new', 'reviewing', 'interview', 'offer', 'hired', 'rejected'));

alter table public.paimon_career_applications enable row level security;

grant usage on schema public to anon, authenticated;
grant insert, select, update, delete on table public.paimon_career_applications to anon, authenticated;

drop policy if exists "Anyone can submit paimon career applications" on public.paimon_career_applications;
create policy "Anyone can submit paimon career applications"
  on public.paimon_career_applications
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins can read paimon career applications" on public.paimon_career_applications;
create policy "Admins can read paimon career applications"
  on public.paimon_career_applications
  for select
  to anon, authenticated
  using (public.is_career_admin());

drop policy if exists "Admins can update paimon career applications" on public.paimon_career_applications;
create policy "Admins can update paimon career applications"
  on public.paimon_career_applications
  for update
  to anon, authenticated
  using (public.is_career_admin())
  with check (public.is_career_admin());

drop policy if exists "Admins can delete paimon career applications" on public.paimon_career_applications;
create policy "Admins can delete paimon career applications"
  on public.paimon_career_applications
  for delete
  to anon, authenticated
  using (public.is_career_admin());

create or replace function public.paimon_admin_list_applications(admin_password text)
returns setof public.paimon_career_applications
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_password_matches(admin_password) then
    raise exception 'unauthorized';
  end if;

  return query
    select *
    from public.paimon_career_applications
    order by created_at desc
    limit 500;
end;
$$;

create or replace function public.paimon_admin_update_application(
  admin_password text,
  application_id uuid,
  next_status text,
  next_notes text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_password_matches(admin_password) then
    raise exception 'unauthorized';
  end if;
  if next_status not in ('new', 'reviewing', 'interview', 'offer', 'hired', 'rejected') then
    raise exception 'unknown status';
  end if;

  update public.paimon_career_applications
  set
    status = next_status,
    notes = nullif(btrim(next_notes), ''),
    updated_at = now()
  where id = application_id;
end;
$$;

create or replace function public.paimon_admin_delete_application(
  admin_password text,
  application_id uuid
)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  stored_path text;
begin
  if not public.admin_password_matches(admin_password) then
    raise exception 'unauthorized';
  end if;

  select resume_path into stored_path
  from public.paimon_career_applications
  where id = application_id;

  delete from public.paimon_career_applications
  where id = application_id;

  return stored_path;
end;
$$;

revoke all on function public.paimon_admin_list_applications(text) from public;
revoke all on function public.paimon_admin_update_application(text, uuid, text, text) from public;
revoke all on function public.paimon_admin_delete_application(text, uuid) from public;
grant execute on function public.paimon_admin_list_applications(text) to anon, authenticated;
grant execute on function public.paimon_admin_update_application(text, uuid, text, text) to anon, authenticated;
grant execute on function public.paimon_admin_delete_application(text, uuid) to anon, authenticated;

notify pgrst, 'reload schema';
