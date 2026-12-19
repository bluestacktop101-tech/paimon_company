-- Create paimon_career_applications on THIS project (must match NEXT_PUBLIC_SUPABASE_URL):
-- the Supabase SQL editor for this project
--
-- After running: Table Editor should show paimon_career_applications.
-- If API still says "schema cache", wait ~10s or Dashboard → Settings → API → Reload schema.
-- This setup leaves public.career_applications unchanged.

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
grant insert on table public.paimon_career_applications to anon, authenticated;

drop policy if exists "Anyone can submit paimon career applications" on public.paimon_career_applications;
create policy "Anyone can submit paimon career applications"
  on public.paimon_career_applications
  for insert
  to anon, authenticated
  with check (true);

-- Resume storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'career-resumes',
  'career-resumes',
  false,
  10485760,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update set
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Anyone can upload career resumes" on storage.objects;
create policy "Anyone can upload career resumes"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'career-resumes');

-- Let the /admin page read and update Paimon career applications.
-- Then open /admin and sign in. The first successful sign-in stores the
-- password hash from ADMIN_PASSWORD. Until that happens, nobody can read rows.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.admin_credentials (
  id int primary key check (id = 1),
  password_hash text not null
);

alter table public.admin_credentials enable row level security;
revoke all on table public.admin_credentials from public, anon, authenticated;

create or replace function public.is_career_admin()
returns boolean
language plpgsql
stable
security definer
set search_path = public, extensions
as $$
declare
  supplied text;
  ok boolean;
begin
  supplied := nullif(current_setting('request.headers', true)::json->>'x-admin-password', '');
  if supplied is null then
    return false;
  end if;

  select password_hash = crypt(supplied, password_hash)
    into ok
  from public.admin_credentials
  where id = 1;

  return coalesce(ok, false);
end;
$$;

create or replace function public.admin_is_configured()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_credentials where id = 1);
$$;

create or replace function public.bootstrap_admin_password(new_password text)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  if exists (select 1 from public.admin_credentials where id = 1) then
    raise exception 'already configured';
  end if;
  if new_password is null or char_length(new_password) < 8 then
    raise exception 'password too short';
  end if;

  insert into public.admin_credentials (id, password_hash)
  values (1, crypt(new_password, gen_salt('bf')));
end;
$$;

create or replace function public.admin_password_matches(admin_password text)
returns boolean
language plpgsql
stable
security definer
set search_path = public, extensions
as $$
declare
  ok boolean;
begin
  if admin_password is null or admin_password = '' then
    return false;
  end if;

  select password_hash = crypt(admin_password, password_hash)
    into ok
  from public.admin_credentials
  where id = 1;

  return coalesce(ok, false);
end;
$$;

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

revoke all on function public.is_career_admin() from public;
revoke all on function public.admin_is_configured() from public;
revoke all on function public.bootstrap_admin_password(text) from public;
revoke all on function public.admin_password_matches(text) from public, anon, authenticated;
revoke all on function public.paimon_admin_list_applications(text) from public;
revoke all on function public.paimon_admin_update_application(text, uuid, text, text) from public;
revoke all on function public.paimon_admin_delete_application(text, uuid) from public;
grant execute on function public.is_career_admin() to anon, authenticated;
grant execute on function public.admin_is_configured() to anon, authenticated;
grant execute on function public.bootstrap_admin_password(text) to anon, authenticated;
grant execute on function public.paimon_admin_list_applications(text) to anon, authenticated;
grant execute on function public.paimon_admin_update_application(text, uuid, text, text) to anon, authenticated;
grant execute on function public.paimon_admin_delete_application(text, uuid) to anon, authenticated;

grant select, update, delete on table public.paimon_career_applications to anon, authenticated;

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

drop policy if exists "Admins can read career resumes" on storage.objects;
create policy "Admins can read career resumes"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'career-resumes' and public.is_career_admin());

drop policy if exists "Admins can delete career resumes" on storage.objects;
create policy "Admins can delete career resumes"
  on storage.objects
  for delete
  to anon, authenticated
  using (bucket_id = 'career-resumes' and public.is_career_admin());

notify pgrst, 'reload schema';
