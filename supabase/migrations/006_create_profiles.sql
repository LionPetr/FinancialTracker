create table public.profiles (
    id uuid primary key references auth.users (id) on delete cascade, 
    monthly_income_cents integer,
    display_name text
);

alter table public.profiles enable row level security;

create policy "Select own profile"
    on public.profiles for select 
    to authenticated 
    using (id = auth.uid());

create policy "Update own profile"
    on public.profiles for update 
    to authenticated
    using (id = auth.uid())
    with check (id = auth.uid());

insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;

create function public.create_new_user_profile()
returns trigger
language  plpgsql
security definer
set search_path = public 
as $$
begin
    insert into public.profiles (id)
    values (new.id);
    return new;
end;
$$;

create trigger on_auth_user_created
    after insert on auth.users
    for each row 
    execute function public.create_new_user_profile();