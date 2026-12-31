begin;

-- Marketing Head and Super Admin can permanently delete artwork tasks.
grant delete on table public.cs_artwork72 to authenticated;

drop policy if exists artwork72_task_delete on public.cs_artwork72;
create policy artwork72_task_delete
on public.cs_artwork72
for delete
to authenticated
using (cs_private.has_role(array['marketing']::text[]));

-- Allow the same roles to clean up the private uploads attached to a deleted task.
drop policy if exists artwork72_storage_delete on storage.objects;
create policy artwork72_storage_delete
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'cs-artwork72'
  and cs_private.has_role(array['marketing']::text[])
);

commit;
