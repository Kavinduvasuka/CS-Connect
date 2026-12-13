create or replace function cs_private.delete_attendance_session104(sid uuid, expected_saved_at timestamptz, expected_closed boolean) returns integer language plpgsql security definer set search_path = '' as $fn$
declare s public.attendance_sessions%rowtype; n integer;
begin
 if auth.uid() is null or not cs_private.attendance_secretary101() then raise exception 'Secretary access required'; end if;
 select * into s from public.attendance_sessions where id=sid for update;
 if not found then raise exception 'Session no longer exists'; end if;
 if s.saved_at is distinct from expected_saved_at or s.closed is distinct from expected_closed then raise exception 'Session changed. Refresh before deleting.'; end if;
 delete from public.attendance_records where session_id=sid;
 get diagnostics n=row_count;
 delete from public.attendance_sessions where id=sid;
 return n;
end $fn$;
revoke all on function cs_private.delete_attendance_session104(uuid,timestamptz,boolean) from public, anon;
grant execute on function cs_private.delete_attendance_session104(uuid,timestamptz,boolean) to authenticated;
create or replace function public.cs_delete_attendance_session104(sid uuid,expected_saved_at timestamptz,expected_closed boolean) returns integer language sql security invoker set search_path='' as $fn$ select cs_private.delete_attendance_session104(sid,expected_saved_at,expected_closed) $fn$;
revoke all on function public.cs_delete_attendance_session104(uuid,timestamptz,boolean) from public, anon;
grant execute on function public.cs_delete_attendance_session104(uuid,timestamptz,boolean) to authenticated;