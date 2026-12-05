-- Xsatori Labs investor relations platform (Supabase project "Xsatori Labs Investors").
-- Browsers never get table access except admins (RLS: is_admin()). Investors and the
-- public go through security-definer functions; files are served only by the
-- get-document Edge Function using the service role, which is never exposed to clients.


-- ================================================================ reference data
create table public.ventures (
  slug         text primary key check (slug ~ '^[a-z0-9_-]{2,40}$'),
  name         text not null,
  sort_order   int  not null default 100,
  is_public    boolean not null default true,    -- selectable on the public form
  is_portfolio boolean not null default false,   -- consolidated package for anyone verified
  active       boolean not null default true,
  created_at   timestamptz not null default now()
);
insert into public.ventures (slug, name, sort_order, is_public, is_portfolio) values
  ('xsatori','Xsatori',10,true,false),
  ('rydehop','RydeHop',20,true,false),
  ('pulcie','Pulcie',30,true,false),
  ('buildmyboo','Build My Boo',40,true,false),
  ('hookahroyale','Hookah Royale',50,true,false),
  ('portfolio','Xsatori Labs portfolio overview',90,false,true);

-- Admin sign-in emails are added by the owner after setup (see setup notes).
create table public.admins (
  email    text primary key check (email = lower(email)),
  added_at timestamptz not null default now()
);

-- ================================================================ CRM
create table public.investors (
  id               uuid primary key default gen_random_uuid(),
  email            text unique check (email = lower(email)),   -- may be unknown for outbound prospects
  full_name        text not null,
  phone            text,
  company          text,
  title            text,
  website          text,
  linkedin         text,
  city             text,
  country          text,
  investor_type    text check (investor_type in ('Angel investor','Angel group','Venture fund','Family office',
                     'Accelerator','Corporate or strategic investor','Marketing or operating partner',
                     'Industry partner','Potential acquirer','Other')),
  focus_industries text[] not null default '{}',
  check_size       text,
  accredited       text,
  areas            text[] not null default '{}',
  message          text,
  origin           text not null default 'inbound' check (origin in ('inbound','outbound')),
  lead_source      text,
  campaign         text,
  referrer         text,
  utm              jsonb not null default '{}',
  status           text not null default 'new' check (status in
                     ('prospect','new','contacted','meeting','diligence','partnered','invested','passed','not_a_fit')),
  next_follow_up   date,
  notes            text,
  consent_at       timestamptz,
  user_id          uuid unique references auth.users(id) on delete set null,
  verified_at      timestamptz,
  nda_status       text not null default 'none' check (nda_status in ('none','sent','signed','expired')),
  nda_signed_at    date,
  nda_expires_at   date,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index on public.investors (status);
create index on public.investors (next_follow_up);

create table public.investor_ventures (
  investor_id  uuid not null references public.investors(id) on delete cascade,
  venture      text not null references public.ventures(slug) on update cascade,
  source       text not null default 'requested' check (source in ('requested','matched')),
  added_at     timestamptz not null default now(),
  primary key (investor_id, venture)
);

create table public.activities (
  id           bigint generated always as identity primary key,
  investor_id  uuid not null references public.investors(id) on delete cascade,
  kind         text not null check (kind in ('email','call','meeting','linkedin','note','other')),
  occurred_at  timestamptz not null default now(),
  summary      text not null,
  created_by   uuid default auth.uid(),
  created_at   timestamptz not null default now()
);
create index on public.activities (investor_id, occurred_at desc);

-- Every public form submission, verbatim and immutable.
create table public.form_submissions (
  id           bigint generated always as identity primary key,
  investor_id  uuid references public.investors(id) on delete set null,
  received_at  timestamptz not null default now(),
  email        text,
  ip           text,
  outcome      text not null check (outcome in ('created','filled_blanks','logged_only','rate_limited','rejected_bot','invalid')),
  payload      jsonb not null
);
create index on public.form_submissions (ip, received_at);
create index on public.form_submissions (email, received_at);

-- ================================================================ access grants (approval audit trail)
create table public.access_grants (
  id            uuid primary key default gen_random_uuid(),
  investor_id   uuid not null references public.investors(id) on delete cascade,
  venture       text not null references public.ventures(slug) on update cascade,
  level         text not null check (level in ('restricted','nda')),   -- nda includes restricted
  granted_at    timestamptz not null default now(),
  granted_by    uuid,
  granted_by_email text,
  reason        text,
  expires_at    timestamptz,
  revoked_at    timestamptz,
  revoked_by    uuid,
  revoked_by_email text,
  revoke_reason text
);
create index on public.access_grants (investor_id, venture);

-- ================================================================ documents (versioned)
create table public.documents (
  id              uuid primary key default gen_random_uuid(),
  venture         text not null references public.ventures(slug) on update cascade,
  title           text not null,
  description     text,
  category        text not null check (category in ('executive_summary','product_overview','product_demo',
                    'pitch_deck','commercialization_budget','financial_projections','ownership_structure',
                    'investment_terms','due_diligence','portfolio_overview','other')),
  tier            text not null check (tier in ('general','restricted','nda')),
  active          boolean not null default true,
  available_until timestamptz,
  sort_order      int not null default 100,
  created_at      timestamptz not null default now()
);

create table public.document_versions (
  id            uuid primary key default gen_random_uuid(),
  document_id   uuid not null references public.documents(id) on delete cascade,
  version       int not null,
  storage_path  text not null unique,
  file_name     text not null,
  content_type  text,
  size_bytes    bigint,
  notes         text,
  is_current    boolean not null default false,
  uploaded_at   timestamptz not null default now(),
  uploaded_by   uuid default auth.uid(),
  unique (document_id, version)
);
create unique index document_versions_one_current on public.document_versions (document_id) where is_current;

create table public.document_events (
  id           bigint generated always as identity primary key,
  investor_id  uuid references public.investors(id) on delete set null,
  document_id  uuid references public.documents(id) on delete set null,
  version_id   uuid references public.document_versions(id) on delete set null,
  event        text not null check (event in ('requested','served','denied')),
  bytes        bigint,
  ip           text,
  user_agent   text,
  at           timestamptz not null default now()
);
create index on public.document_events (investor_id, at desc);

-- ================================================================ audit log
create table public.audit_log (
  id          bigint generated always as identity primary key,
  at          timestamptz not null default now(),
  actor       uuid,
  actor_email text,
  action      text not null,
  table_name  text,
  record_id   text,
  details     jsonb
);

-- ================================================================ helpers
create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
create trigger investors_touch before update on public.investors
  for each row execute function public.touch_updated_at();

create or replace function public.auth_email() returns text
language sql stable security definer set search_path = '' as $$
  select u.email from auth.users u where u.id = auth.uid() and u.email_confirmed_at is not null
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins a where lower(a.email::text) = lower(public.auth_email()))
$$;

create or replace function public.audit_trigger() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_id text; v_details jsonb;
begin
  if tg_op = 'DELETE' then v_id := (to_jsonb(old)->>'id'); v_details := jsonb_build_object('old', to_jsonb(old));
  elsif tg_op = 'INSERT' then v_id := coalesce(to_jsonb(new)->>'id', to_jsonb(new)->>'email', to_jsonb(new)->>'slug'); v_details := jsonb_build_object('new', to_jsonb(new));
  else
    v_id := coalesce(to_jsonb(new)->>'id', to_jsonb(new)->>'email', to_jsonb(new)->>'slug');
    select jsonb_object_agg(n.key, jsonb_build_object('from', o.value, 'to', n.value)) into v_details
      from jsonb_each(to_jsonb(new)) n join jsonb_each(to_jsonb(old)) o using (key)
     where n.value is distinct from o.value and n.key <> 'updated_at';
    if v_details is null then return new; end if;
  end if;
  insert into public.audit_log (actor, actor_email, action, table_name, record_id, details)
  values (auth.uid(), public.auth_email(), lower(tg_op), tg_table_name, v_id, v_details);
  return coalesce(new, old);
end $$;

create trigger audit_access_grants after insert or update or delete on public.access_grants for each row execute function public.audit_trigger();
create trigger audit_investors after insert or update or delete on public.investors for each row execute function public.audit_trigger();
create trigger audit_documents after insert or update or delete on public.documents for each row execute function public.audit_trigger();
create trigger audit_document_versions after insert or update or delete on public.document_versions for each row execute function public.audit_trigger();
create trigger audit_admins after insert or update or delete on public.admins for each row execute function public.audit_trigger();
create trigger audit_ventures after insert or update or delete on public.ventures for each row execute function public.audit_trigger();

-- Grant bookkeeping: who granted/revoked, stamped from the session; grants are never rewritten or deleted.
create or replace function public.stamp_grant() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.granted_at := now(); new.granted_by := auth.uid(); new.granted_by_email := public.auth_email();
    new.revoked_at := null; new.revoked_by := null; new.revoked_by_email := null; new.revoke_reason := null;
  else
    if new.investor_id <> old.investor_id or new.venture <> old.venture or new.level <> old.level
       or new.granted_at <> old.granted_at or new.granted_by is distinct from old.granted_by
       or new.expires_at is distinct from old.expires_at or new.reason is distinct from old.reason then
      raise exception 'grants cannot be rewritten; revoke and grant again';
    end if;
    if old.revoked_at is not null then raise exception 'a revoked grant cannot be changed'; end if;
    if new.revoked_at is not null then
      if coalesce(trim(new.revoke_reason),'') = '' then raise exception 'a revoke reason is required'; end if;
      new.revoked_at := now(); new.revoked_by := auth.uid(); new.revoked_by_email := public.auth_email();
    end if;
  end if;
  return new;
end $$;
create trigger access_grants_stamp before insert or update on public.access_grants
  for each row execute function public.stamp_grant();
create or replace function public.no_delete() returns trigger language plpgsql set search_path = '' as $$
begin raise exception '% rows cannot be changed or deleted', tg_table_name; end $$;
create trigger access_grants_no_delete before delete on public.access_grants for each row execute function public.no_delete();
create trigger audit_log_no_change before update or delete on public.audit_log for each row execute function public.no_delete();
create trigger form_submissions_no_change before update or delete on public.form_submissions for each row execute function public.no_delete();
create trigger document_events_no_change before update or delete on public.document_events for each row execute function public.no_delete();

-- ================================================================ access rules
-- First verified visit: attach the auth user to the lead with the same confirmed email,
-- only if that lead is not already bound. Afterwards access goes by user id only.
create or replace function public.bind_investor() returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_email text := public.auth_email(); v_id uuid;
begin
  if auth.uid() is null or v_email is null then return null; end if;
  select id into v_id from public.investors where user_id = auth.uid();
  if v_id is not null then return v_id; end if;
  update public.investors set user_id = auth.uid(), verified_at = coalesce(verified_at, now())
   where lower(email::text) = lower(v_email) and user_id is null
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.investor_doc_state(p_investor uuid, p_document uuid) returns text
language plpgsql stable security definer set search_path = '' as $$
declare d record; i record;
begin
  select doc.*, v.is_portfolio, v.active as venture_active into d
    from public.documents doc join public.ventures v on v.slug = doc.venture where doc.id = p_document;
  select * into i from public.investors where id = p_investor;
  if d.id is null or i.id is null or not d.active or not d.venture_active
     or (d.available_until is not null and d.available_until <= now()) then return 'hidden'; end if;
  if d.is_portfolio then
    if not exists (select 1 from public.investor_ventures where investor_id = p_investor) then return 'hidden'; end if;
  elsif not exists (select 1 from public.investor_ventures where investor_id = p_investor and venture = d.venture) then
    return 'hidden';
  end if;
  if not exists (select 1 from public.document_versions where document_id = p_document and is_current) then
    return 'pending_upload';
  end if;
  if d.tier = 'general' then return 'available'; end if;
  if not exists (select 1 from public.access_grants g
                  where g.investor_id = p_investor and g.venture = d.venture and g.revoked_at is null
                    and (g.expires_at is null or g.expires_at > now())
                    and (g.level = 'nda' or d.tier = 'restricted')) then
    return 'needs_approval';
  end if;
  if d.tier = 'nda' and not (i.nda_status = 'signed' and coalesce(i.nda_expires_at, 'infinity'::date) >= current_date) then
    return 'needs_nda';
  end if;
  return 'available';
end $$;

-- ================================================================ public API
create or replace function public.submit_investor_lead(p jsonb) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_headers json := nullif(current_setting('request.headers', true), '')::json;
  v_ip text := trim(split_part(coalesce(v_headers->>'cf-connecting-ip', v_headers->>'x-forwarded-for', ''), ',', 1));
  v_email text := lower(trim(coalesce(p->>'email','')));
  v_name text := left(trim(coalesce(p->>'full_name','')), 200);
  v_ventures text[]; v_id uuid; v_new boolean := false;
begin
  -- bot traps: honeypot field or a form filled in under 2.5 seconds; logged, not stored as a lead,
  -- and reported as 'rejected' so the page sends no verification email and shows no confirmation
  if coalesce(p->>'hp','') <> '' or coalesce(nullif(p->>'elapsed_ms','')::bigint, 0) < 2500 then
    insert into public.form_submissions (email, ip, outcome, payload) values (nullif(v_email,''), v_ip, 'rejected_bot', p);
    return 'rejected';
  end if;
  -- rate limits: 5 per IP per hour, 3 per email per hour, 300 per hour overall
  if (v_ip <> '' and (select count(*) from public.form_submissions where ip = v_ip and received_at > now() - interval '1 hour') >= 5)
     or (select count(*) from public.form_submissions where email = v_email and received_at > now() - interval '1 hour') >= 3
     or (select count(*) from public.form_submissions where received_at > now() - interval '1 hour') >= 300 then
    insert into public.form_submissions (email, ip, outcome, payload) values (nullif(v_email,''), v_ip, 'rate_limited', p);
    return 'rate_limited';
  end if;

  select array_agg(v.slug) into v_ventures
    from jsonb_array_elements_text(coalesce(p->'ventures','[]')) s(slug)
    join public.ventures v on v.slug = s.slug and v.active and v.is_public;

  if v_name = '' or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or coalesce((p->>'consent')::boolean,false) is not true
     or coalesce(array_length(v_ventures,1),0) = 0 or length(coalesce(p->>'message','')) > 5000 then
    insert into public.form_submissions (email, ip, outcome, payload) values (nullif(v_email,''), v_ip, 'invalid', p);
    return 'invalid';
  end if;

  select id into v_id from public.investors where email = v_email;
  -- A verified investor's record is changed only by them (portal) or an admin. Log and stop.
  if v_id is not null and exists (select 1 from public.investors where id = v_id and user_id is not null) then
    insert into public.form_submissions (investor_id, email, ip, outcome, payload) values (v_id, v_email, v_ip, 'logged_only', p);
    return 'ok';
  end if;
  if v_id is null then
    insert into public.investors (email, full_name, phone, company, country, investor_type, accredited, areas, message,
                                  origin, lead_source, campaign, referrer, utm, status, consent_at)
    values (v_email, v_name, nullif(left(p->>'phone',50),''), nullif(left(p->>'company',200),''), nullif(left(p->>'country',100),''),
            (select t from unnest(array['Angel investor','Angel group','Venture fund','Family office','Accelerator',
               'Corporate or strategic investor','Marketing or operating partner','Industry partner','Potential acquirer','Other']) t
               where t = p->>'investor_type'),
            nullif(left(p->>'accredited',100),''),
            coalesce(array(select left(jsonb_array_elements_text(p->'areas'),60)), '{}'), left(p->>'message',5000),
            'inbound', left(coalesce(nullif(p->'utm'->>'utm_source',''), nullif(p->>'ref',''), 'website'),100),
            nullif(left(p->'utm'->>'utm_campaign',100),''), nullif(left(p->>'referrer',300),''),
            coalesce(p->'utm','{}'), 'new', now())
    returning id into v_id;
    v_new := true;
  else
    -- Never overwrite what is on file from an unauthenticated form: fill blanks and add interests only.
    -- The full submission is kept in form_submissions for review.
    update public.investors i set
      phone        = coalesce(i.phone, nullif(left(p->>'phone',50),'')),
      company      = coalesce(i.company, nullif(left(p->>'company',200),'')),
      country      = coalesce(i.country, nullif(left(p->>'country',100),'')),
      accredited   = coalesce(i.accredited, nullif(left(p->>'accredited',100),'')),
      areas        = array(select distinct unnest(i.areas || coalesce(array(select left(jsonb_array_elements_text(p->'areas'),60)),'{}'))),
      consent_at   = coalesce(i.consent_at, now()),
      status       = case when i.status = 'prospect' then 'new' else i.status end
    where i.id = v_id;
  end if;

  insert into public.investor_ventures (investor_id, venture, source)
  select v_id, unnest(v_ventures), 'requested'
  on conflict (investor_id, venture) do update set source = 'requested';

  insert into public.form_submissions (investor_id, email, ip, outcome, payload)
  values (v_id, v_email, v_ip, case when v_new then 'created' else 'filled_blanks' end, p);
  return 'ok';
end $$;

create or replace function public.public_ventures() returns table (slug text, name text)
language sql stable security definer set search_path = '' as $$
  select slug, name from public.ventures where active and is_public order by sort_order
$$;

-- ================================================================ investor portal API
create or replace function public.get_my_investor_materials()
returns table (venture text, venture_name text, document_id uuid, title text, description text,
               category text, tier text, state text, version int, updated_at timestamptz)
language plpgsql security definer set search_path = '' as $$
declare v_inv uuid := public.bind_investor();
begin
  if v_inv is null then return; end if;
  return query
    select x.venture, x.name, x.id, x.title, x.description, x.category, x.tier, x.state, x.version, x.uploaded_at
      from (select d.venture, v.name, d.id, d.title, d.description, d.category, d.tier, v.sort_order,
                   d.sort_order as dso, public.investor_doc_state(v_inv, d.id) as state, dv.version, dv.uploaded_at
              from public.documents d
              join public.ventures v on v.slug = d.venture
              left join public.document_versions dv on dv.document_id = d.id and dv.is_current) x
     where x.state not in ('hidden','pending_upload')
     order by x.sort_order, x.dso, x.title;
end $$;

-- Verified investors can add ventures to their own request from the portal.
create or replace function public.request_my_venture(p_venture text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_inv uuid := public.bind_investor();
begin
  if v_inv is null then raise exception 'not verified'; end if;
  if not exists (select 1 from public.ventures where slug = p_venture and active and is_public) then raise exception 'unknown venture'; end if;
  insert into public.investor_ventures (investor_id, venture, source) values (v_inv, p_venture, 'requested')
  on conflict (investor_id, venture) do update set source = 'requested';
end $$;

-- ================================================================ download API (service role only)
create or replace function public.authorize_download(p_user uuid, p_document uuid, p_ip text, p_ua text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_inv uuid; v_state text; v_ver record; v_event bigint;
begin
  select id into v_inv from public.investors where user_id = p_user;
  v_state := case when v_inv is null then 'hidden' else public.investor_doc_state(v_inv, p_document) end;
  select * into v_ver from public.document_versions where document_id = p_document and is_current;
  if v_state <> 'available' or v_ver.id is null then
    insert into public.document_events (investor_id, document_id, event, ip, user_agent)
    values (v_inv, (select id from public.documents where id = p_document), 'denied', p_ip, left(p_ua,300));
    return null;
  end if;
  insert into public.document_events (investor_id, document_id, version_id, event, ip, user_agent)
  values (v_inv, p_document, v_ver.id, 'requested', p_ip, left(p_ua,300)) returning id into v_event;
  return jsonb_build_object('event_id', v_event, 'storage_path', v_ver.storage_path,
                            'file_name', v_ver.file_name, 'content_type', v_ver.content_type);
end $$;

create or replace function public.mark_served(p_event bigint, p_bytes bigint) returns void
language sql security definer set search_path = '' as $$
  insert into public.document_events (investor_id, document_id, version_id, event, bytes, ip, user_agent)
  select investor_id, document_id, version_id, 'served', p_bytes, ip, user_agent
    from public.document_events where id = p_event and event = 'requested'
$$;

-- ================================================================ admin API
create or replace function public.admin_add_version(p_document uuid, p_path text, p_file_name text,
  p_content_type text, p_size bigint, p_notes text) returns int
language plpgsql security definer set search_path = '' as $$
declare v_next int;
begin
  if not public.is_admin() then raise exception 'not authorized'; end if;
  select coalesce(max(version),0) + 1 into v_next from public.document_versions where document_id = p_document;
  update public.document_versions set is_current = false where document_id = p_document and is_current;
  insert into public.document_versions (document_id, version, storage_path, file_name, content_type, size_bytes, notes, is_current, uploaded_by)
  values (p_document, v_next, p_path, p_file_name, p_content_type, p_size, p_notes, true, auth.uid());
  return v_next;
end $$;

create or replace function public.admin_set_current_version(p_version uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_doc uuid;
begin
  if not public.is_admin() then raise exception 'not authorized'; end if;
  select document_id into v_doc from public.document_versions where id = p_version;
  if v_doc is null then raise exception 'no such version'; end if;
  update public.document_versions set is_current = false where document_id = v_doc and is_current;
  update public.document_versions set is_current = true where id = p_version;
end $$;

-- CSV import: p_rows is a JSON array of objects keyed by column name. Matches by email
-- (or name + company when no email); fills blanks on matches, creates outbound prospects otherwise.
create or replace function public.admin_import_investors(p_rows jsonb, p_source text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r jsonb; v_id uuid; v_created int := 0; v_updated int := 0; v_skipped int := 0;
        v_email text; v_name text; v_type text; v_ventures text[]; v_date date;
begin
  if not public.is_admin() then raise exception 'not authorized'; end if;
  for r in select * from jsonb_array_elements(p_rows) loop
    v_email := nullif(lower(trim(r->>'email')), '');
    v_name := nullif(trim(coalesce(r->>'full_name', r->>'name')), '');
    if v_name is null then v_skipped := v_skipped + 1; continue; end if;
    if v_email is not null and v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then v_email := null; end if;
    v_type := (select t from unnest(array['Angel investor','Angel group','Venture fund','Family office','Accelerator',
               'Corporate or strategic investor','Marketing or operating partner','Industry partner','Potential acquirer','Other']) t
               where lower(t) = lower(trim(r->>'investor_type')));
    begin v_date := nullif(trim(r->>'next_follow_up'),'')::date; exception when others then v_date := null; end;
    v_id := null;
    if v_email is not null then select id into v_id from public.investors where email = v_email;
    else select id into v_id from public.investors where email is null and lower(full_name) = lower(v_name)
           and lower(coalesce(company,'')) = lower(coalesce(trim(r->>'company'),'')) limit 1;
    end if;
    if v_id is null then
      insert into public.investors (email, full_name, phone, company, title, website, linkedin, city, country,
        investor_type, focus_industries, check_size, origin, lead_source, campaign, status, next_follow_up, notes)
      values (v_email, v_name, nullif(r->>'phone',''), nullif(r->>'company',''), nullif(r->>'title',''),
        nullif(r->>'website',''), nullif(r->>'linkedin',''), nullif(r->>'city',''), nullif(r->>'country',''),
        coalesce(v_type,'Other'),
        coalesce(array(select trim(x) from unnest(string_to_array(r->>'focus_industries', ';')) x where trim(x) <> ''), '{}'),
        nullif(r->>'check_size',''), 'outbound', coalesce(nullif(r->>'lead_source',''), nullif(p_source,''), 'import'),
        nullif(r->>'campaign',''), 'prospect', v_date, nullif(r->>'notes',''))
      returning id into v_id;
      v_created := v_created + 1;
    else
      update public.investors i set
        phone = coalesce(i.phone, nullif(r->>'phone','')), company = coalesce(i.company, nullif(r->>'company','')),
        title = coalesce(i.title, nullif(r->>'title','')), website = coalesce(i.website, nullif(r->>'website','')),
        linkedin = coalesce(i.linkedin, nullif(r->>'linkedin','')), city = coalesce(i.city, nullif(r->>'city','')),
        country = coalesce(i.country, nullif(r->>'country','')), check_size = coalesce(i.check_size, nullif(r->>'check_size','')),
        next_follow_up = coalesce(i.next_follow_up, v_date),
        notes = case when nullif(r->>'notes','') is null then i.notes else concat_ws(E'\n', i.notes, r->>'notes') end
      where i.id = v_id;
      v_updated := v_updated + 1;
    end if;
    select array_agg(v.slug) into v_ventures
      from unnest(string_to_array(coalesce(r->>'ventures',''), ';')) s(x)
      join public.ventures v on v.slug = lower(trim(s.x)) or lower(v.name) = lower(trim(s.x));
    if v_ventures is not null then
      insert into public.investor_ventures (investor_id, venture, source)
      select v_id, unnest(v_ventures), 'matched' on conflict do nothing;
    end if;
  end loop;
  insert into public.audit_log (actor, actor_email, action, table_name, details)
  values (auth.uid(), public.auth_email(), 'import', 'investors',
          jsonb_build_object('created', v_created, 'updated', v_updated, 'skipped', v_skipped, 'source', p_source));
  return jsonb_build_object('created', v_created, 'updated', v_updated, 'skipped', v_skipped);
end $$;

-- ================================================================ pipeline view (admins only, via RLS)
create or replace view public.investor_pipeline with (security_invoker = true) as
select i.id, i.full_name, i.email::text as email, i.phone, i.company, i.title, i.website, i.linkedin,
       i.city, i.country, i.investor_type, array_to_string(i.focus_industries, '; ') as focus_industries,
       i.check_size, i.accredited, array_to_string(i.areas, '; ') as areas, i.origin, i.lead_source,
       i.campaign, i.status, i.next_follow_up, i.verified_at is not null as email_verified, i.nda_status,
       (select string_agg(iv.venture, '; ' order by iv.venture) from public.investor_ventures iv where iv.investor_id = i.id) as ventures,
       (select string_agg(distinct g.venture || ':' || g.level, '; ') from public.access_grants g
         where g.investor_id = i.id and g.revoked_at is null and (g.expires_at is null or g.expires_at > now())) as active_grants,
       (select count(*) from public.document_events e where e.investor_id = i.id and e.event = 'requested') as download_requests,
       (select count(*) from public.document_events e where e.investor_id = i.id and e.event = 'served') as downloads_completed,
       (select max(e.at) from public.document_events e where e.investor_id = i.id and e.event = 'served') as last_download,
       (select max(a.occurred_at) from public.activities a where a.investor_id = i.id) as last_activity,
       i.notes, i.created_at
  from public.investors i;

-- ================================================================ RLS & privileges
do $$ declare t text; begin
  foreach t in array array['ventures','admins','investors','investor_ventures','activities','form_submissions',
                           'access_grants','documents','document_versions','document_events','audit_log'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('create policy "admins full access" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;
grant select, insert, update, delete on public.ventures, public.admins, public.investors, public.investor_ventures,
  public.activities, public.documents, public.document_versions to authenticated;
grant select, insert, update on public.access_grants to authenticated;
grant select on public.form_submissions, public.document_events, public.audit_log to authenticated;
revoke all on public.investor_pipeline from anon, authenticated;
grant select on public.investor_pipeline to authenticated;
grant usage on all sequences in schema public to authenticated;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.submit_investor_lead(jsonb), public.public_ventures() to anon, authenticated;
grant execute on function public.get_my_investor_materials(), public.request_my_venture(text), public.public_ventures(), public.is_admin(),
  public.admin_add_version(uuid,text,text,text,bigint,text), public.admin_set_current_version(uuid),
  public.admin_import_investors(jsonb,text) to authenticated;
-- RLS policies and triggers call these on the user's behalf
grant execute on function public.is_admin(), public.auth_email() to authenticated;
grant execute on function public.authorize_download(uuid,uuid,text,text), public.mark_served(bigint,bigint) to service_role;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;

-- ================================================================ storage (private; admins manage, investors never read directly)
insert into storage.buckets (id, name, public) values ('investor-materials', 'investor-materials', false)
on conflict (id) do update set public = false;
create policy "admins manage investor materials" on storage.objects for all to authenticated
  using (bucket_id = 'investor-materials' and public.is_admin())
  with check (bucket_id = 'investor-materials' and public.is_admin());
