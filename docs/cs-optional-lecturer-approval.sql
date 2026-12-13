CREATE OR REPLACE FUNCTION cs_private.artwork72_guard()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare r text; allowed boolean:=false;
begin
select role into r from public.profiles where id=auth.uid() and status='active';
if r is null then raise exception 'Active account required';end if;
if new.id<>old.id or new.creator<>old.creator or new.designer<>old.designer or new.title<>old.title or new.design_type<>old.design_type or new.dimensions<>old.dimensions or new.deadline<>old.deadline or new.brief<>old.brief or new.reference_path is distinct from old.reference_path or new.created_at<>old.created_at then raise exception 'Assignment identity and brief are immutable';end if;
if r='designer' and old.designer=auth.uid() then allowed:=(old.status in ('assigned','revision') and new.status='in_progress') or (old.status in ('assigned','in_progress','revision') and new.status='submitted' and jsonb_typeof(new.files)='array' and jsonb_array_length(new.files)>0 and not exists(select 1 from jsonb_array_elements_text(new.files) f where f not like auth.uid()::text||'/'||old.id::text||'/%'));end if;
if r='marketing' then allowed:=(old.status='submitted' and new.status in ('revision','pending_approval')) or (old.status='approved' and new.status='forwarded');end if;
if r in ('president','vice-president','super_admin') then allowed:=(old.status='pending_approval' and new.status in ('approved','revision','rejected')) or (old.status='approved' and new.status='approved' and old.lecturer_status='not_sent' and new.lecturer_status='pending') or (old.status='approved' and old.lecturer_status='rejected' and new.status='revision');end if;
if r='faculty-reviewer' then allowed:=old.status in ('approved','forwarded','published') and new.status=old.status and old.lecturer_status='pending' and new.lecturer_status in ('approved','rejected');end if;
if r='social-media' then allowed:=old.status='forwarded' and new.status='published' and new.published_url is not distinct from old.published_url;end if;
if not allowed then raise exception 'Invalid or unauthorized workflow transition';end if;
if new.files is distinct from old.files and not (r='designer' and new.status='submitted') then raise exception 'Only designer can submit files';end if;
if (new.caption<>old.caption or new.platform<>old.platform) and not (r='marketing' and new.status='forwarded') then raise exception 'Only marketing can set publication brief';end if;
if new.published_url<>old.published_url then raise exception 'Publication URL cannot change';end if;
if new.president_comment is distinct from old.president_comment or new.lecturer_comment is distinct from old.lecturer_comment then raise exception 'Review comments are server managed';end if;
if new.lecturer_status is distinct from old.lecturer_status and not ((r in ('president','vice-president','super_admin') and old.status='approved' and old.lecturer_status='not_sent' and new.lecturer_status='pending') or r='faculty-reviewer') then raise exception 'Lecturer stage is protected';end if;
if r in ('president','vice-president','super_admin') and old.status='pending_approval' then new.president_comment:=new.comments;new.lecturer_status:='not_sent';new.lecturer_comment:='';end if;
if r='faculty-reviewer' then new.lecturer_comment:=new.comments;end if;
if new.status='revision' then new.lecturer_status:='not_sent';end if;
new.history:=old.history||jsonb_build_array(jsonb_build_object('status',new.status,'lecturer_status',new.lecturer_status,'actor_role',r,'actor',auth.uid(),'at',now(),'comments',new.comments,'files',new.files));
return new;end $function$
;
create policy artwork_social_review_read on public.cs_artwork72 for select to authenticated using (cs_private.has_role(array['social-media']::text[]) and status in ('pending_approval','approved','rejected','revision'));