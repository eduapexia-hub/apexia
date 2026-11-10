-- Apexia Step 522: authentic news-wire & media-house sources (owner direction).
-- These feed Tier-2 drafts / CA candidates ONLY (never Tier-1 auto-publish,
-- which still requires an official .gov/.in portal + notification number + date).
insert into public.sources (name, url, kind, poll_minutes) values
('APEXIA-PTI Wire','https://ptinews.com','press',60),
('APEXIA-ANI Wire','https://aninews.in','press',60),
('APEXIA-NewsOnAir (AIR)','https://newsonair.gov.in','press',120),
('APEXIA-PIB Kolkata','https://pib.gov.in/PressReleasePage.aspx?PRID=0&reg=3&lang=1','press',120),
('APEXIA-Indian Express Education','https://indianexpress.com/section/education/','press',120),
('APEXIA-TOI Education','https://timesofindia.indiatimes.com/education','press',120),
('APEXIA-HT Education','https://www.hindustantimes.com/education','press',120),
('APEXIA-The Hindu Education','https://www.thehindu.com/education/','press',180),
('APEXIA-NDTV Education','https://www.ndtv.com/education','press',120),
('APEXIA-Anandabazar Job News','https://www.anandabazar.com/career','press',120),
('APEXIA-Zee 24 Ghanta','https://zeenews.india.com/bengali/kolkata','press',120),
('APEXIA-ABP Ananda Kolkata','https://bengali.abplive.com/district/kolkata','press',120)
on conflict do nothing;

-- Reclassify already-published engine items whose titles are result lists
-- (owner screenshots showed them under a misleading default before the fix).
update public.feed_items set item_type = 'Result'
where item_type = 'Notification'
  and (title ilike '%recommended%' or title ilike '%merit list%' or title ilike '%result%');
