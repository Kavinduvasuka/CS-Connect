-- CS Connect V7.2: run once in Supabase SQL Editor
begin;
create table public.cs_artwork72 (
 id uuid primary key default gen_random_uuid(), creator uuid not null default auth.uid() references public.profiles(id), designer uuid not null references public.profiles(id), title text not null, design_type text not null, dimensions text not null default '', deadline timestamptz not null, brief text not null default '', status text not null default 'assigned' check(status in ('assigned','in_progress','submitted','revision','pending_approval','approved','forwarded','published','rejected')), files jsonb not null default '[]', history jsonb not null default '[]', reference_path text, comments text not null default '', caption text not null default '', platform text not null default '', published_url text not null default '', created_at timestamptz not null default now()
);
create table public.cs_brand72 (id uuid primary key default gen_random_uuid(), name text not null, category text not null, path text not null unique, created_at timestamptz default now());
alter table public.cs_artwork72 enable row level security;
alter table public.cs_brand72 enable row level security;
revoke all on public.cs_artwork72,public.cs_brand72 from anon,authenticated;
grant select,insert,update on public.cs_artwork72 to authenticated;
grant select,insert,delete on public.cs_brand72 to authenticated;
create policy artwork_read on public.cs_artwork72 for select to authenticated using (cs_private.has_role(array['marketing','president']) or (designer=auth.uid() and cs_private.has_role(array['designer'])) or (status in ('forwarded','published') and cs_private.has_role(array['social-media'])));
create policy artwork_create on public.cs_artwork72 for insert to authenticated with check (cs_private.has_role(array['marketing']) and creator=auth.uid() and status='assigned' and files='[]' and history='[]' and (reference_path is null or reference_path like auth.uid()::text||'/reference/%') and caption='' and platform='' and published_url='' and exists(select 1 from public.profiles p where p.id=designer and p.role='designer' and p.status='active'));
create policy artwork_update on public.cs_artwork72 for update to authenticated using (cs_private.has_role(array['marketing','president']) or (designer=auth.uid() and cs_private.has_role(array['designer'])) or (status in ('forwarded','published') and cs_private.has_role(array['social-media']))) with check (true);
create function cs_private.artwork72_guard() returns trigger language plpgsql set search_path='' as $$
declare r text; allowed boolean:=false;
begin
 select role into r from public.profiles where id=auth.uid() and status='active';
 if r is null then raise exception 'Active account required'; end if;
 if new.id<>old.id or new.creator<>old.creator or new.designer<>old.designer or new.title<>old.title or new.design_type<>old.design_type or new.dimensions<>old.dimensions or new.deadline<>old.deadline or new.brief<>old.brief or new.reference_path is distinct from old.reference_path or new.created_at<>old.created_at then raise exception 'Assignment identity and brief are immutable'; end if;
 if r='designer' and old.designer=auth.uid() then allowed:=(old.status in ('assigned','revision') and new.status='in_progress') or (old.status in ('assigned','in_progress','revision') and new.status='submitted' and jsonb_typeof(new.files)='array' and jsonb_array_length(new.files)>0 and not exists(select 1 from jsonb_array_elements_text(new.files) f where f not like auth.uid()::text||'/'||old.id::text||'/%')); end if;
 if r='marketing' then allowed:=(old.status='submitted' and new.status in ('revision','pending_approval')) or (old.status='approved' and new.status='forwarded'); end if;
 if r='president' then allowed:=old.status='pending_approval' and new.status in ('approved','revision','rejected'); end if;
 if r='social-media' then allowed:=old.status='forwarded' and new.status='published' and new.published_url ~ '^https://'; end if;
 if not allowed then raise exception 'Invalid or unauthorized workflow transition'; end if;
 if new.files is distinct from old.files and not (r='designer' and new.status='submitted') then raise exception 'Only designer can submit files'; end if;
 if (new.caption<>old.caption or new.platform<>old.platform) and not (r='marketing' and new.status='forwarded') then raise exception 'Only marketing can set publication brief'; end if;
 if new.published_url<>old.published_url and not (r='social-media' and new.status='published') then raise exception 'Only social media can record publication'; end if;
 new.history:=old.history||jsonb_build_array(jsonb_build_object('status',new.status,'actor',auth.uid(),'at',now(),'comments',new.comments,'files',new.files));
 return new;
end $$;
create trigger artwork72_guard before update on public.cs_artwork72 for each row execute function cs_private.artwork72_guard();
create policy brand_read on public.cs_brand72 for select to authenticated using (cs_private.has_role(array['designer','marketing']));
create policy brand_insert on public.cs_brand72 for insert to authenticated with check (cs_private.has_role(array[]::text[]) and path like auth.uid()::text||'/%');
create policy brand_delete on public.cs_brand72 for delete to authenticated using (cs_private.has_role(array[]::text[]));
insert into storage.buckets(id,name,public,file_size_limit) values ('cs-artwork72','cs-artwork72',false,52428800),('cs-brand72','cs-brand72',false,52428800);
create policy artwork72_upload on storage.objects for insert to authenticated with check (bucket_id='cs-artwork72' and (storage.foldername(name))[1]=auth.uid()::text and (cs_private.has_role(array['marketing']) or (cs_private.has_role(array['designer']) and exists(select 1 from public.cs_artwork72 a where a.id::text=(storage.foldername(name))[2] and a.designer=auth.uid() and a.status in ('assigned','in_progress','revision')))));
create policy artwork72_download on storage.objects for select to authenticated using (bucket_id='cs-artwork72' and (cs_private.has_role(array['marketing','president']) or exists(select 1 from public.cs_artwork72 a where (a.id::text=(storage.foldername(name))[2] or a.reference_path=name) and ((a.designer=auth.uid() and cs_private.has_role(array['designer'])) or (a.status in ('forwarded','published') and cs_private.has_role(array['social-media']))))));
create policy brand72_upload on storage.objects for insert to authenticated with check (bucket_id='cs-brand72' and cs_private.has_role(array[]::text[]) and (storage.foldername(name))[1]=auth.uid()::text);
create policy brand72_download on storage.objects for select to authenticated using (bucket_id='cs-brand72' and cs_private.has_role(array['designer','marketing']));
commit;
