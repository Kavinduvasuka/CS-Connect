begin;
drop policy if exists artwork_task_creator_profile_read on public.profiles;
create policy artwork_task_creator_profile_read
on public.profiles
for select
to authenticated
using (
  cs_private.has_role(array['marketing']::text[])
  and exists (
    select 1
    from public.cs_artwork72 a
    where a.creator = profiles.id
  )
);
commit;