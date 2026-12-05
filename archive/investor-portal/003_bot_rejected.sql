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
