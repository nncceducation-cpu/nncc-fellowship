create table if not exists public.research_usage (day date primary key, calls int not null);
alter table public.research_usage enable row level security;
revoke all on public.research_usage from public, anon, authenticated;
create or replace function public.research_budget() returns boolean language plpgsql security invoker set search_path='' as $$
begin
 insert into public.research_usage values(current_date,1)
 on conflict(day) do update set calls=public.research_usage.calls+1 where public.research_usage.calls<100;
 return found;
end $$;
revoke all on function public.research_budget() from public, anon, authenticated;
grant execute on function public.research_budget() to service_role;
grant select,insert,update on public.research_usage to service_role;
