-- Ventures the signed-in investor has requested or been matched to (shown in the portal even before documents exist).
create or replace function public.get_my_ventures() returns table (slug text, name text)
language plpgsql security definer set search_path = '' as $$
declare v_inv uuid := public.bind_investor();
begin
  if v_inv is null then return; end if;
  return query select v.slug, v.name from public.investor_ventures iv join public.ventures v on v.slug = iv.venture
   where iv.investor_id = v_inv and v.active order by v.sort_order;
end $$;
revoke execute on function public.get_my_ventures() from public, anon;
grant execute on function public.get_my_ventures() to authenticated;
