-- Apexia Step 517 (Sprint S2): seed the Auto-Intelligence source registry.
-- Run AFTER step515_liveboard.sql. Idempotent-ish: delete same-name rows first.
delete from public.sources where name like 'APEXIA-%';
insert into public.sources (name, url, kind, poll_minutes) values
('APEXIA-WBPSC Notices','https://psc.wb.gov.in/Home/Page/Recruitment','portal',30),
('APEXIA-WBPRB Notices','https://prb.wb.gov.in/pages/recruitment.php','portal',30),
('APEXIA-Kolkata Police','https://kolkatapolice.gov.in/recruitment','portal',60),
('APEXIA-WBBPE Primary','https://wbbpe.wb.gov.in/Home/Notice','portal',30),
('APEXIA-WBSSC','https://wbssc.gov.in','portal',30),
('APEXIA-WBCSC College Service','https://wbcsc.org.in','portal',60),
('APEXIA-WBHRB Health','https://wbhrb.in','portal',60),
('APEXIA-WBMSC Municipal','https://mscwb.org','portal',60),
('APEXIA-WB Finance Notifications','https://finance.wb.gov.in/Home/Notification','gazette',60),
('APEXIA-WB Govt Portal','https://wb.gov.in','portal',120),
('APEXIA-PIB Releases','https://pib.gov.in/AllRel.aspx?reg=3&lang=1','press',120),
('APEXIA-WB Health Dept','https://health.wb.gov.in','portal',120);

-- Schedule the fetcher every 30 minutes (requires pg_cron + pg_net extensions
-- and the function deployed as "feed-fetcher" with secret APEXIA_FEED_KEY):
-- select cron.schedule('apexia-feed', '*/30 * * * *', $$
--   select net.http_post(
--     url := 'https://grpljrehqhauydoxvgwx.supabase.co/functions/v1/feed-fetcher',
--     headers := '{"x-apexia-key":"<APEXIA_FEED_KEY>"}'::jsonb, body := '{}'::jsonb);
-- $$);
