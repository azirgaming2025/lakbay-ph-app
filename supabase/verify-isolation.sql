begin;
insert into auth.users(id,aud,role,email) values
 ('10000000-0000-4000-8000-000000000001','authenticated','authenticated','lakbay-test-a@example.invalid'),
 ('10000000-0000-4000-8000-000000000002','authenticated','authenticated','lakbay-test-b@example.invalid');
insert into public.lakbay_profiles(user_id) values('10000000-0000-4000-8000-000000000001'),('10000000-0000-4000-8000-000000000002');
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
do $$
declare result jsonb;n integer;
begin
 if(select count(*) from public.lakbay_profiles)<>1 then raise exception 'FAIL: profile isolation';end if;
 update public.lakbay_profiles set revision=99 where user_id='10000000-0000-4000-8000-000000000002';
 get diagnostics n=row_count;if n<>0 then raise exception 'FAIL: other profile updated';end if;
 result:=public.lakbay_save_profile('{"saved":["bega-falls"],"plan":[]}',0);
 if(result->>'revision')::integer<>1 then raise exception 'FAIL: profile save';end if;
 result:=public.lakbay_save_profile('{"saved":[],"plan":[]}',0);
 if not(result->>'conflict')::boolean then raise exception 'FAIL: conflict detection';end if;
 if exists(select 1 from public.lakbay_admins) then raise exception 'FAIL: admin escalation';end if;
 begin
  insert into public.lakbay_corrections(entity_id,value) values('lakbay-test','{}');
  raise exception 'FAIL: traveler wrote correction';
 exception when insufficient_privilege then null;end;
 for n in 1..20 loop insert into public.lakbay_reports(user_id,entity_id,kind,message) values(auth.uid(),'bega-falls','destination','Temporary isolation test only');end loop;
 begin
  insert into public.lakbay_reports(user_id,entity_id,kind,message) values(auth.uid(),'bega-falls','destination','Temporary isolation test only');
  raise exception 'FAIL: missing rate limit';
 exception when raise_exception then if sqlerrm not like '%daily report limit%' then raise;end if;end;
end $$;
reset role;
set local role anon;
do $$begin
 if has_table_privilege('anon','public.lakbay_profiles','SELECT') then raise exception 'FAIL: anonymous private access';end if;
 if not has_table_privilege('anon','public.lakbay_catalogue','SELECT') then raise exception 'FAIL: public catalogue unavailable';end if;
end $$;
reset role;
rollback;
select 'PASS: private profiles isolated, atomic revision conflict, admin denial, anonymous denial, and daily report limit. Temporary users and reports rolled back.' as verification;
