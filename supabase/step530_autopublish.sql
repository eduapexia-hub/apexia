-- Apexia Step 530: lightning-first auto-publish (owner law: score > 40 goes
-- live the moment the engine catches it). is_reported keeps wires/media
-- honestly labelled until an official twin confirms them.
alter table public.feed_items add column if not exists is_reported boolean default false;
-- Backfill: everything currently published came from official portals.
update public.feed_items set is_reported = false where status = 'published' and is_reported is null;
