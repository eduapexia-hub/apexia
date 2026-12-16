#!/usr/bin/env bash
set -euo pipefail

# CI uses a disposable runner-local PostgreSQL 17 cluster to avoid external
# container-registry availability. Keep the container mode for local callers
# that explicitly provide PG_CONTAINER_ID.
if [[ -n "${PG_CONTAINER_ID:-}" ]]; then
  psql_file() {
    docker exec -i "$PG_CONTAINER_ID" psql -U postgres -d apexia_test -X -v ON_ERROR_STOP=1 -f -
  }

  psql_value() {
    docker exec "$PG_CONTAINER_ID" psql -U postgres -d apexia_test -X -A -t -q -v ON_ERROR_STOP=1 -c "$1"
  }
else
  psql_file() {
    sudo -u postgres psql -p "${PGPORT:-5432}" -d apexia_test -X -v ON_ERROR_STOP=1 -f -
  }

  psql_value() {
    sudo -u postgres psql -p "${PGPORT:-5432}" -d apexia_test -X -A -t -q -v ON_ERROR_STOP=1 -c "$1"
  }
fi

server_version="$(psql_value 'SHOW server_version_num')"
if [[ "$server_version" -lt 170000 || "$server_version" -ge 180000 ]]; then
  echo "Expected PostgreSQL 17, received server_version_num=$server_version" >&2
  exit 1
fi

psql_file < supabase/tests/b2g93-migration-fixture.sql

# Apply the exact repository candidates to a disposable clean PostgreSQL 17 database.
psql_file < supabase/migrations/20261210113000_b2g9_mail_atomic_daily_cap_20261210.sql
psql_file < supabase/migrations/20261210124000_b2g93_push_rate_limit_production_candidate_20261210.sql
psql_file < supabase/tests/b2g93-migration-assertions.sql
# Rehearse the exact 25-table MAINTAIN scope and future public-object defaults,
# including a synthetic inverse, in a transaction that is rolled back.
psql_file < supabase/tests/b2g93-least-privilege-contract.sql

tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT

mail_a="00000000-0000-4000-8000-000000000020"
mail_b="00000000-0000-4000-8000-000000000021"
psql_file <<SQL
INSERT INTO public.mail_log (id, kind, to_email, subject, ref_key, status)
VALUES
  ('$mail_a', 'instant', 'parallel-a@example.test', 'parallel', 'fixture:parallel-a', 'pending'),
  ('$mail_b', 'instant', 'parallel-b@example.test', 'parallel', 'fixture:parallel-b', 'pending');
UPDATE public.mail_log
SET status = 'failed', last_attempt_at = NULL
WHERE id IN (
  '00000000-0000-4000-8000-000000000001',
  '00000000-0000-4000-8000-000000000002',
  '00000000-0000-4000-8000-000000000003',
  '00000000-0000-4000-8000-000000000004',
  '00000000-0000-4000-8000-000000000005',
  '00000000-0000-4000-8000-000000000006'
);
SQL

# Competing mail reservations must serialize: exactly one gets the final slot.
psql_value "SELECT public.reserve_mail_daily_slot('$mail_a', 1)" > "$tmp_dir/mail-a" &
mail_pid_a=$!
psql_value "SELECT public.reserve_mail_daily_slot('$mail_b', 1)" > "$tmp_dir/mail-b" &
mail_pid_b=$!
wait "$mail_pid_a"
wait "$mail_pid_b"

mail_a_result="$(tr -d '\r\n' < "$tmp_dir/mail-a")"
mail_b_result="$(tr -d '\r\n' < "$tmp_dir/mail-b")"
mail_pair="$(printf '%s\n%s\n' "$mail_a_result" "$mail_b_result" | LC_ALL=C sort | paste -sd, -)"
if [[ "$mail_pair" != "capped,reserved" ]]; then
  echo "Expected one reserved and one capped concurrent mail attempt; received $mail_a_result / $mail_b_result" >&2
  exit 1
fi

mail_state="$(psql_value "SELECT count(*) FILTER (WHERE id IN ('$mail_a', '$mail_b') AND status = 'pending' AND last_attempt_at IS NOT NULL)::text || ':' || count(*) FILTER (WHERE id IN ('$mail_a', '$mail_b') AND status = 'failed')::text FROM public.mail_log")"
if [[ "$mail_state" != "1:1" ]]; then
  echo "Concurrent mail reservation state mismatch: $mail_state" >&2
  exit 1
fi

# Concurrent increments for one push bucket must also serialize at the row level.
push_bucket="$(printf 'b%.0s' {1..64})"
psql_value "SELECT public.consume_push_rate_limit('$push_bucket', 1, 60)" > "$tmp_dir/push-a" &
push_pid_a=$!
psql_value "SELECT public.consume_push_rate_limit('$push_bucket', 1, 60)" > "$tmp_dir/push-b" &
push_pid_b=$!
wait "$push_pid_a"
wait "$push_pid_b"

push_a_result="$(tr -d '\r\n' < "$tmp_dir/push-a")"
push_b_result="$(tr -d '\r\n' < "$tmp_dir/push-b")"
push_pair="$(printf '%s\n%s\n' "$push_a_result" "$push_b_result" | LC_ALL=C sort | paste -sd, -)"
if [[ "$push_pair" != "f,t" ]]; then
  echo "Expected one admitted and one throttled concurrent push request; received $push_a_result / $push_b_result" >&2
  exit 1
fi

push_count="$(psql_value "SELECT request_count FROM public.push_rate_limits WHERE bucket_key = '$push_bucket'")"
if [[ "$push_count" != "2" ]]; then
  echo "Concurrent push bucket count mismatch: $push_count" >&2
  exit 1
fi

echo "PASS: exact B2G-9.3 candidate SQL executed on disposable PostgreSQL 17; ACL, UTC reservation, throttle rollover and concurrent cap contracts passed."
echo "LIMIT: synthetic fixture only; this is not the authoritative production schema baseline or rollout approval."
