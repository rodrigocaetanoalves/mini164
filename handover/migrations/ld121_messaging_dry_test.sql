begin;
-- run ld121_messaging_up.sql here
do $t$
declare
  lg text[] := '{}';
  A uuid := gen_random_uuid(); B uuid := gen_random_uuid(); C uuid := gen_random_uuid();
  D uuid := gen_random_uuid(); E uuid := gen_random_uuid(); F uuid := gen_random_uuid();
  g uuid[] := '{}'; u uuid; i int; j jsonb; cab uuid; cac uuid; ceb uuid; mA uuid; n int; t text;
  adm0 int;
begin
  insert into auth.users (id, email, aud, role, instance_id)
  select x, 'ld121-'||left(x::text,8)||'@example.invalid', 'authenticated','authenticated','00000000-0000-0000-0000-000000000000'
    from unnest(array[A,B,C,D,E,F]) x;
  for i in 1..21 loop u := gen_random_uuid(); g := g || u;
    insert into auth.users (id, email, aud, role, instance_id) values (u, 'ld121g'||i||'@example.invalid','authenticated','authenticated','00000000-0000-0000-0000-000000000000'); end loop;
  insert into public.profiles (id) select x from unnest(array[A,B,C,D,E,F]) x on conflict do nothing;
  update public.profiles set role = 'admin' where id = D;
  select count(*) into adm0 from private.admin_actions;
  lg := array_append(lg, 'profiles made: ' || (select count(*) from public.profiles where id = any(array[A,B,C,D,E,F])));

  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (public.my_message_privacy() = 'everyone') then lg := array_append(lg, 'PASS default privacy everyone'); else lg := array_append(lg, 'FAIL default privacy everyone'); end if;
  if (public.can_message(B)->>'result' = 'request') then lg := array_append(lg, 'PASS can_message A to B is request'); else lg := array_append(lg, 'FAIL can_message A to B is request'); end if;
  j := public.send_message(B, '  Hello B  '); cab := (j->>'conversation_id')::uuid; mA := (j->>'message_id')::uuid;
  if (j->>'status' = 'request') then lg := array_append(lg, 'PASS first send is request'); else lg := array_append(lg, 'FAIL first send is request'); end if;
  begin perform public.send_message(B, 'again'); lg := array_append(lg, 'FAIL second message before accept no error'); exception when others then if sqlstate = 'MS003' then lg := array_append(lg, 'PASS second message before accept MS003'); else lg := array_append(lg, 'FAIL second message before accept got ' || sqlstate || ' ' || sqlerrm); end if; end;
  if (public.can_message(B)->>'reason' = 'request_pending') then lg := array_append(lg, 'PASS can_message now no request_pending'); else lg := array_append(lg, 'FAIL can_message now no request_pending'); end if;
  if ((select count(*) from public.my_conversations('inbox')) = 1) then lg := array_append(lg, 'PASS A inbox shows pending request'); else lg := array_append(lg, 'FAIL A inbox shows pending request'); end if;
  begin perform public.send_message(C, '   '); lg := array_append(lg, 'FAIL empty body no error'); exception when others then if sqlstate = '22023' then lg := array_append(lg, 'PASS empty body 22023'); else lg := array_append(lg, 'FAIL empty body got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform public.send_message(C, repeat('x', 2001)); lg := array_append(lg, 'FAIL body over 2000 no error'); exception when others then if sqlstate = '22001' then lg := array_append(lg, 'PASS body over 2000 22001'); else lg := array_append(lg, 'FAIL body over 2000 got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform public.send_message(A, 'me'); lg := array_append(lg, 'FAIL message to self no error'); exception when others then if sqlstate = '22023' then lg := array_append(lg, 'PASS message to self 22023'); else lg := array_append(lg, 'FAIL message to self got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims','',true);
  if ((select count(*) from public.notifications where user_id = B and kind = 'message_request' and actor_id = A) = 1) then lg := array_append(lg, 'PASS one message_request notification for B'); else lg := array_append(lg, 'FAIL one message_request notification for B'); end if;
  if ((select body from public.messages where id = mA) = 'Hello B') then lg := array_append(lg, 'PASS body trimmed'); else lg := array_append(lg, 'FAIL body trimmed'); end if;

  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', B::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if ((select count(*) from public.my_conversations('requests')) = 1) then lg := array_append(lg, 'PASS B requests box 1'); else lg := array_append(lg, 'FAIL B requests box 1'); end if;
  if ((select count(*) from public.my_conversations('inbox')) = 0) then lg := array_append(lg, 'PASS B inbox 0'); else lg := array_append(lg, 'FAIL B inbox 0'); end if;
  if (public.messages_unread_total() = 1) then lg := array_append(lg, 'PASS B badge 1'); else lg := array_append(lg, 'FAIL B badge 1'); end if;
  if ((select count(*) from public.messages where conversation_id = cab) = 1) then lg := array_append(lg, 'PASS B can read the request via RLS'); else lg := array_append(lg, 'FAIL B can read the request via RLS'); end if;


  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', C::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if ((select count(*) from public.conversations) = 0) then lg := array_append(lg, 'PASS C sees no conversations (RLS)'); else lg := array_append(lg, 'FAIL C sees no conversations (RLS)'); end if;
  if ((select count(*) from public.messages) = 0) then lg := array_append(lg, 'PASS C sees no messages (RLS)'); else lg := array_append(lg, 'FAIL C sees no messages (RLS)'); end if;
  if ((select count(*) from public.conversation_members_state) = 0) then lg := array_append(lg, 'PASS C sees no member state (RLS)'); else lg := array_append(lg, 'FAIL C sees no member state (RLS)'); end if;
  begin perform * from public.conversation_messages(cab); lg := array_append(lg, 'FAIL C reads A-B messages via RPC no error'); exception when others then if sqlstate = 'P0002' then lg := array_append(lg, 'PASS C reads A-B messages via RPC P0002'); else lg := array_append(lg, 'FAIL C reads A-B messages via RPC got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform public.report_message(mA, 'spam', null); lg := array_append(lg, 'FAIL C reports A message no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS C reports A message 42501'); else lg := array_append(lg, 'FAIL C reports A message got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform public.decline_message_request(cab); lg := array_append(lg, 'FAIL C declines A-B no error'); exception when others then if sqlstate = 'P0002' then lg := array_append(lg, 'PASS C declines A-B P0002'); else lg := array_append(lg, 'FAIL C declines A-B got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform count(*) from public.message_reports; lg := array_append(lg, 'FAIL C selects message_reports no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS C selects message_reports 42501'); else lg := array_append(lg, 'FAIL C selects message_reports got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin insert into public.messages (conversation_id, sender_id, body) values (cab, C, 'x'); lg := array_append(lg, 'FAIL C inserts message directly no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS C inserts message directly 42501'); else lg := array_append(lg, 'FAIL C inserts message directly got ' || sqlstate || ' ' || sqlerrm); end if; end;

  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  begin perform public.accept_message_request(cab); lg := array_append(lg, 'FAIL requester accepts own request no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS requester accepts own request 42501'); else lg := array_append(lg, 'FAIL requester accepts own request got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', B::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (public.decline_message_request(cab) = 'declined') then lg := array_append(lg, 'PASS B declines'); else lg := array_append(lg, 'FAIL B declines'); end if;
  if ((select count(*) from public.my_conversations('requests')) = 0) then lg := array_append(lg, 'PASS declined gone from B requests'); else lg := array_append(lg, 'FAIL declined gone from B requests'); end if;
  if (public.messages_unread_total() = 0) then lg := array_append(lg, 'PASS declined gone from B badge'); else lg := array_append(lg, 'FAIL declined gone from B badge'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if ((select status from public.my_conversations('inbox') limit 1) = 'request') then lg := array_append(lg, 'PASS A still sees pending after decline'); else lg := array_append(lg, 'FAIL A still sees pending after decline'); end if;
  begin perform public.send_message(B, 'hello?'); lg := array_append(lg, 'FAIL A still one message only no error'); exception when others then if sqlstate = 'MS003' then lg := array_append(lg, 'PASS A still one message only MS003'); else lg := array_append(lg, 'FAIL A still one message only got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims','',true);
  if ((select count(*) from public.notifications where user_id = A) = 0) then lg := array_append(lg, 'PASS A not told of decline'); else lg := array_append(lg, 'FAIL A not told of decline'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', B::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  j := public.send_message(A, 'Hi A, reply');
  if (j->>'status' = 'active') then lg := array_append(lg, 'PASS recipient reply makes active'); else lg := array_append(lg, 'FAIL recipient reply makes active'); end if;
  if ((select count(*) from public.my_conversations('inbox')) = 1) then lg := array_append(lg, 'PASS B inbox shows it again'); else lg := array_append(lg, 'FAIL B inbox shows it again'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (public.messages_unread_total() = 1) then lg := array_append(lg, 'PASS A badge 1'); else lg := array_append(lg, 'FAIL A badge 1'); end if;
  if ((select body from public.conversation_messages(cab) limit 1) = 'Hi A, reply') then lg := array_append(lg, 'PASS newest first'); else lg := array_append(lg, 'FAIL newest first'); end if;
  if ((select count(*) from public.conversation_messages(cab, (select created_at from public.messages where conversation_id = cab order by created_at desc limit 1), 50)) = 1) then lg := array_append(lg, 'PASS paging p_before'); else lg := array_append(lg, 'FAIL paging p_before'); end if;
  if ((select last_from_me = false and unread = 1 and last_body = 'Hi A, reply' from public.my_conversations('inbox') limit 1)) then lg := array_append(lg, 'PASS inbox row fields'); else lg := array_append(lg, 'FAIL inbox row fields'); end if;
  perform public.mark_conversation_read(cab);
  if (public.messages_unread_total() = 0) then lg := array_append(lg, 'PASS mark read clears badge'); else lg := array_append(lg, 'FAIL mark read clears badge'); end if;
  if ((select count(*) from public.notifications where user_id = A and kind = 'message_request') = 0) then lg := array_append(lg, 'PASS no extra notification per message'); else lg := array_append(lg, 'FAIL no extra notification per message'); end if;

  -- privacy
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', C::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  perform public.set_message_privacy('friends');
  begin perform public.set_message_privacy('nobody'); lg := array_append(lg, 'FAIL bad privacy level no error'); exception when others then if sqlstate = '22023' then lg := array_append(lg, 'PASS bad privacy level 22023'); else lg := array_append(lg, 'FAIL bad privacy level got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (public.can_message(C)->>'reason' = 'privacy_friends') then lg := array_append(lg, 'PASS friends-only gives no'); else lg := array_append(lg, 'FAIL friends-only gives no'); end if;
  begin perform public.send_message(C, 'hi'); lg := array_append(lg, 'FAIL friends-only send no error'); exception when others then if sqlstate = 'MS002' then lg := array_append(lg, 'PASS friends-only send MS002'); else lg := array_append(lg, 'FAIL friends-only send got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', C::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  perform public.set_message_privacy('fof');
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (public.can_message(C)->>'reason' = 'privacy_fof') then lg := array_append(lg, 'PASS fof, not fof gives no'); else lg := array_append(lg, 'FAIL fof, not fof gives no'); end if;
  begin perform public.send_message(C, 'hi'); lg := array_append(lg, 'FAIL fof send no error'); exception when others then if sqlstate = 'MS002' then lg := array_append(lg, 'PASS fof send MS002'); else lg := array_append(lg, 'FAIL fof send got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims','',true);
  insert into public.friendships (user_low, user_high) values (least(B,C), greatest(B,C)), (least(A,B), greatest(A,B));
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (public.can_message(C)->>'reason' = 'friend_of_friend') then lg := array_append(lg, 'PASS friend of friend gives request'); else lg := array_append(lg, 'FAIL friend of friend gives request'); end if;
  if (public.can_message(B)->>'result' = 'yes') then lg := array_append(lg, 'PASS friends give yes'); else lg := array_append(lg, 'FAIL friends give yes'); end if;
  j := public.send_message(C, 'Hi C'); cac := (j->>'conversation_id')::uuid;
  if (j->>'status' = 'request') then lg := array_append(lg, 'PASS fof request created'); else lg := array_append(lg, 'FAIL fof request created'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims','',true);
  insert into public.friendships (user_low, user_high) values (least(A,C), greatest(A,C));
  if ((select status from public.conversations where id = cac) = 'active') then lg := array_append(lg, 'PASS becoming friends activates'); else lg := array_append(lg, 'FAIL becoming friends activates'); end if;

  -- block
  insert into public.user_blocks (blocker_id, blocked_id) values (C, A);
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  begin perform public.send_message(C, 'x'); lg := array_append(lg, 'FAIL blocked A to C no error'); exception when others then if sqlstate = 'MS001' then lg := array_append(lg, 'PASS blocked A to C MS001'); else lg := array_append(lg, 'FAIL blocked A to C got ' || sqlstate || ' ' || sqlerrm); end if; end;
  if ((select count(*) from public.my_conversations('inbox') where conversation_id = cac) = 0) then lg := array_append(lg, 'PASS blocked conversation out of inbox'); else lg := array_append(lg, 'FAIL blocked conversation out of inbox'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', C::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  begin perform public.send_message(A, 'x'); lg := array_append(lg, 'FAIL blocked C to A no error'); exception when others then if sqlstate = 'MS001' then lg := array_append(lg, 'PASS blocked C to A MS001'); else lg := array_append(lg, 'FAIL blocked C to A got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims','',true);
  delete from public.user_blocks where blocker_id = C;

  -- accept flow
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', E::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  j := public.send_message(B, 'Hi B from E'); ceb := (j->>'conversation_id')::uuid;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', B::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (public.accept_message_request(ceb) = 'active') then lg := array_append(lg, 'PASS B accepts'); else lg := array_append(lg, 'FAIL B accepts'); end if;

  -- archive
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  perform public.archive_conversation(cab);
  if ((select count(*) from public.my_conversations('inbox') where conversation_id = cab) = 0) then lg := array_append(lg, 'PASS archived out of inbox'); else lg := array_append(lg, 'FAIL archived out of inbox'); end if;
  if ((select count(*) from public.my_conversations('archived') where conversation_id = cab) = 1) then lg := array_append(lg, 'PASS archived box has it'); else lg := array_append(lg, 'FAIL archived box has it'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', B::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  perform public.send_message(A, 'ping');
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if ((select count(*) from public.my_conversations('inbox') where conversation_id = cab) = 1) then lg := array_append(lg, 'PASS new message unarchives'); else lg := array_append(lg, 'FAIL new message unarchives'); end if;

  -- reports and admin
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', B::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (public.report_message(mA, 'spam', 'test') = 'ok') then lg := array_append(lg, 'PASS B reports A message'); else lg := array_append(lg, 'FAIL B reports A message'); end if;
  begin perform public.report_message(mA, 'spam', null); lg := array_append(lg, 'FAIL report twice no error'); exception when others then if sqlstate = '23505' then lg := array_append(lg, 'PASS report twice 23505'); else lg := array_append(lg, 'FAIL report twice got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform public.report_message(mA, 'rude', null); lg := array_append(lg, 'FAIL bad reason no error'); exception when others then if sqlstate = '22023' then lg := array_append(lg, 'PASS bad reason 22023'); else lg := array_append(lg, 'FAIL bad reason got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform public.report_message((select id from public.messages where sender_id = B limit 1), 'spam', null); lg := array_append(lg, 'FAIL report own message no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS report own message 42501'); else lg := array_append(lg, 'FAIL report own message got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform * from public.admin_list_message_reports('open'); lg := array_append(lg, 'FAIL non-admin list reports no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS non-admin list reports 42501'); else lg := array_append(lg, 'FAIL non-admin list reports got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform public.admin_set_message_hidden(mA, true); lg := array_append(lg, 'FAIL non-admin hide no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS non-admin hide 42501'); else lg := array_append(lg, 'FAIL non-admin hide got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', D::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if ((select count(*) from public.messages) = 0) then lg := array_append(lg, 'PASS admin sees no conversations directly'); else lg := array_append(lg, 'FAIL admin sees no conversations directly'); end if;
  if ((select count(*) from public.admin_list_message_reports('open')) = 1) then lg := array_append(lg, 'PASS admin report list 1'); else lg := array_append(lg, 'FAIL admin report list 1'); end if;
  if ((public.admin_set_message_hidden(mA, true)->>'reports_actioned')::int = 1) then lg := array_append(lg, 'PASS admin hides'); else lg := array_append(lg, 'FAIL admin hides'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', A::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if ((select count(*) from public.conversation_messages(cab) where id = mA) = 0) then lg := array_append(lg, 'PASS hidden message left out'); else lg := array_append(lg, 'FAIL hidden message left out'); end if;
  if ((select count(*) from public.messages where id = mA) = 0) then lg := array_append(lg, 'PASS hidden message out of RLS'); else lg := array_append(lg, 'FAIL hidden message out of RLS'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims','',true);
  if ((select count(*) from private.admin_actions) - adm0 = 2) then lg := array_append(lg, 'PASS admin actions logged (2)'); else lg := array_append(lg, 'FAIL admin actions logged (3)'); end if;

  -- rate limits
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', E::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  for i in 1..29 loop perform public.send_message(B, 'm'||i); end loop;
  begin perform public.send_message(B, 'one too many'); lg := array_append(lg, 'FAIL 31st message in a minute no error'); exception when others then if sqlstate = 'MS004' then lg := array_append(lg, 'PASS 31st message in a minute MS004'); else lg := array_append(lg, 'FAIL 31st message in a minute got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', F::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  for i in 1..20 loop perform public.send_message(g[i], 'req'||i); end loop;
  begin perform public.send_message(g[21], 'req21'); lg := array_append(lg, 'FAIL 21st request in a day no error'); exception when others then if sqlstate = 'MS004' then lg := array_append(lg, 'PASS 21st request in a day MS004'); else lg := array_append(lg, 'FAIL 21st request in a day got ' || sqlstate || ' ' || sqlerrm); end if; end;

  -- anon
  perform set_config('role','none',true); perform set_config('request.jwt.claims','',true); perform set_config('role','anon',true);
  begin perform count(*) from public.messages; lg := array_append(lg, 'FAIL anon select messages no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS anon select messages 42501'); else lg := array_append(lg, 'FAIL anon select messages got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform public.send_message(B, 'x'); lg := array_append(lg, 'FAIL anon send_message no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS anon send_message 42501'); else lg := array_append(lg, 'FAIL anon send_message got ' || sqlstate || ' ' || sqlerrm); end if; end;
  begin perform public.can_message(B); lg := array_append(lg, 'FAIL anon can_message no error'); exception when others then if sqlstate = '42501' then lg := array_append(lg, 'PASS anon can_message 42501'); else lg := array_append(lg, 'FAIL anon can_message got ' || sqlstate || ' ' || sqlerrm); end if; end;
  perform set_config('role','none',true); perform set_config('request.jwt.claims','',true);

  -- account deletion
  delete from auth.users where id = A;
  if ((select count(*) from public.messages where sender_id = A) = 0) then lg := array_append(lg, 'PASS deleting A removes A messages'); else lg := array_append(lg, 'FAIL deleting A removes A messages'); end if;
  if ((select count(*) from public.conversations where A in (user_a, user_b)) = 0) then lg := array_append(lg, 'PASS deleting A removes A conversations'); else lg := array_append(lg, 'FAIL deleting A removes A conversations'); end if;

  raise exception 'TESTLOG%', E'\n' || array_to_string(lg, E'\n');
end $t$;
rollback;
