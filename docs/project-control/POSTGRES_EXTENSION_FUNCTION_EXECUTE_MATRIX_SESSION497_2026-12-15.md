# PostgreSQL extension function EXECUTE matrix — Session 497

**Date:** 15 December 2026; project grpljrehqhauydoxvgwx; PostgreSQL 17.11.0.018; PR #32; starting SHA `d3336418f2ffa2a54771245cd99ab2429eb014de`.

## Method
Read-only join of pg_depend/pg_extension to pg_proc/pg_namespace. Records signature, extension/routine owner, kind, SECURITY DEFINER, NULL proacl and effective has_function_privilege(role, oid, EXECUTE) for six roles. Effective checks include inherited/PUBLIC grants, not a grantor-level ACL listing. NULL proacl means PostgreSQL default function ACL, not a separate pg_default_acl assessment. No routine bodies, cron command bodies, row values or secrets read. No writes.

## Population
| Extension | Routines | Owner |
|---|---:|---|
| pg_cron | 7 | supabase_admin |
| pg_net | 12 | supabase_admin |
| pg_stat_statements | 3 | postgres |
| pgcrypto | 36 | postgres |
| plpgsql | 3 | supabase_admin |
| supabase_vault | 5 | supabase_admin |
| uuid-ossp | 10 | postgres |
| **Total** | **76** | **49 postgres-owned; 27 supabase_admin-owned** |

## Effective EXECUTE
| Role | Effective EXECUTE |
|---|---:|
| anon | 68/76 |
| authenticated | 68/76 |
| service_role | 71/76 |
| supabase_read_only_user | 68/76 |
| dashboard_user | 69/76 |
| postgres | 74/76 |

SECURITY DEFINER routines: 2; NULL proacl routines: 15.

## Schema USAGE
| Schema | anon | authenticated | service_role | read-only | dashboard |
|---|---|---|---|---|---|
| cron | No | No | No | Yes | No |
| extensions | Yes | Yes | Yes | Yes | Yes |
| net | Yes | Yes | Yes | Yes | Yes |
| pg_catalog | Yes | Yes | Yes | Yes | Yes |
| vault | No | No | Yes | Yes | No |

## Interpretation
- net: anon/authenticated have schema USAGE and EXECUTE on all 12 routines. Conditional API-exposure risk if managed Exposed Schemas/per-function settings include them; HTTP exposure is not proven.
- extensions: anon/authenticated have schema USAGE and EXECUTE on 48/49 postgres-owned routines; pg_stat_statements_reset is the exception. Actual reachability depends on managed settings.
- cron: 5/7 routines allow EXECUTE to anon/authenticated, but both lack schema USAGE; routine grants alone do not establish an API route.
- vault: anon/authenticated lack schema USAGE and EXECUTE. create_secret and update_secret are SECURITY DEFINER and service_role-executable, not anon/authenticated.
- Owner split: 49 postgres-owned / 27 supabase_admin-owned. Role metadata reports supabase_admin superuser and postgres non-superuser; this does not identify the managed extension installation/upgrade actor.
- Managed Data API enabled state, Exposed Schemas and per-function controls remain UNKNOWN. Session496 found no database/role pgrst.db_schemas override; this does not disclose Dashboard settings.
- External net/extensions RPC consumers remain unconfirmed. Reuse Sessions494–496 caller/cron/statistics evidence; no repeat source scans. No blanket revocation proposed.
- F9.3-010 remains a hard production DDL/ACL/RPC blocker pending authoritative CLI schema-only baseline and migration provenance.

## Full function-level matrix
| Extension | Schema | Routine signature | Extension owner | Routine owner | Kind | anon | authenticated | service_role | read-only | dashboard | postgres | SECURITY DEFINER | ACL default |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| pg_cron | cron | alter_job(job_id bigint, schedule text, command text, database text, username text, active boolean) | supabase_admin | supabase_admin | function | No | No | No | No | No | Yes | No | No |
| pg_cron | cron | job_cache_invalidate() | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pg_cron | cron | schedule(job_name text, schedule text, command text) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pg_cron | cron | schedule(schedule text, command text) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pg_cron | cron | schedule_in_database(job_name text, schedule text, command text, database text, username text, active boolean) | supabase_admin | supabase_admin | function | No | No | No | No | No | Yes | No | No |
| pg_cron | cron | unschedule(job_id bigint) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pg_cron | cron | unschedule(job_name text) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pg_net | net | _await_response(request_id bigint) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | _encode_url_with_params_array(url text, params_array text[]) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | _http_collect_response(request_id bigint, async boolean) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | _urlencode_string(string character varying) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | check_worker_is_up() | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | http_collect_response(request_id bigint, async boolean) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | http_delete(url text, params jsonb, headers jsonb, timeout_milliseconds integer, body jsonb) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | http_get(url text, params jsonb, headers jsonb, timeout_milliseconds integer) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | http_post(url text, body jsonb, params jsonb, headers jsonb, timeout_milliseconds integer) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | wait_until_running() | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | wake() | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_net | net | worker_restart() | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| pg_stat_statements | extensions | pg_stat_statements(showtext boolean, OUT userid oid, OUT dbid oid, OUT toplevel boolean, OUT queryid bigint, OUT query text, OUT plans bigint, OUT total_plan_time double precision, OUT min_plan_time double precision, OUT max_plan_time double precision, OUT mean_plan_time double precision, OUT stddev_plan_time double precision, OUT calls bigint, OUT total_exec_time double precision, OUT min_exec_time double precision, OUT max_exec_time double precision, OUT mean_exec_time double precision, OUT stddev_exec_time double precision, OUT rows bigint, OUT shared_blks_hit bigint, OUT shared_blks_read bigint, OUT shared_blks_dirtied bigint, OUT shared_blks_written bigint, OUT local_blks_hit bigint, OUT local_blks_read bigint, OUT local_blks_dirtied bigint, OUT local_blks_written bigint, OUT temp_blks_read bigint, OUT temp_blks_written bigint, OUT shared_blk_read_time double precision, OUT shared_blk_write_time double precision, OUT local_blk_read_time double precision, OUT local_blk_write_time double precision, OUT temp_blk_read_time double precision, OUT temp_blk_write_time double precision, OUT wal_records bigint, OUT wal_fpi bigint, OUT wal_bytes numeric, OUT jit_functions bigint, OUT jit_generation_time double precision, OUT jit_inlining_count bigint, OUT jit_inlining_time double precision, OUT jit_optimization_count bigint, OUT jit_optimization_time double precision, OUT jit_emission_count bigint, OUT jit_emission_time double precision, OUT jit_deform_count bigint, OUT jit_deform_time double precision, OUT stats_since timestamp with time zone, OUT minmax_stats_since timestamp with time zone) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pg_stat_statements | extensions | pg_stat_statements_info(OUT dealloc bigint, OUT stats_reset timestamp with time zone) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pg_stat_statements | extensions | pg_stat_statements_reset(userid oid, dbid oid, queryid bigint, minmax_only boolean) | postgres | postgres | function | No | No | No | No | Yes | Yes | No | No |
| pgcrypto | extensions | armor(bytea) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | armor(bytea, text[], text[]) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | crypt(text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | dearmor(text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | decrypt(bytea, bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | decrypt_iv(bytea, bytea, bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | digest(bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | digest(text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | encrypt(bytea, bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | encrypt_iv(bytea, bytea, bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | gen_random_bytes(integer) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | gen_random_uuid() | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | gen_salt(text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | gen_salt(text, integer) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | hmac(bytea, bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | hmac(text, text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_armor_headers(text, OUT key text, OUT value text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_key_id(bytea) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_decrypt(bytea, bytea) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_decrypt(bytea, bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_decrypt(bytea, bytea, text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_decrypt_bytea(bytea, bytea) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_decrypt_bytea(bytea, bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_decrypt_bytea(bytea, bytea, text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_encrypt(text, bytea) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_encrypt(text, bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_encrypt_bytea(bytea, bytea) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_pub_encrypt_bytea(bytea, bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_sym_decrypt(bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_sym_decrypt(bytea, text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_sym_decrypt_bytea(bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_sym_decrypt_bytea(bytea, text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_sym_encrypt(text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_sym_encrypt(text, text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_sym_encrypt_bytea(bytea, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| pgcrypto | extensions | pgp_sym_encrypt_bytea(bytea, text, text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| plpgsql | pg_catalog | plpgsql_call_handler() | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| plpgsql | pg_catalog | plpgsql_inline_handler(internal) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| plpgsql | pg_catalog | plpgsql_validator(oid) | supabase_admin | supabase_admin | function | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| supabase_vault | vault | _crypto_aead_det_decrypt(message bytea, additional bytea, key_id bigint, context bytea, nonce bytea) | supabase_admin | supabase_admin | function | No | No | Yes | No | No | Yes | No | No |
| supabase_vault | vault | _crypto_aead_det_encrypt(message bytea, additional bytea, key_id bigint, context bytea, nonce bytea) | supabase_admin | supabase_admin | function | No | No | No | No | No | No | No | No |
| supabase_vault | vault | _crypto_aead_det_noncegen() | supabase_admin | supabase_admin | function | No | No | No | No | No | No | No | No |
| supabase_vault | vault | create_secret(new_secret text, new_name text, new_description text, new_key_id uuid) | supabase_admin | supabase_admin | function | No | No | Yes | No | No | Yes | Yes | No |
| supabase_vault | vault | update_secret(secret_id uuid, new_secret text, new_name text, new_description text, new_key_id uuid) | supabase_admin | supabase_admin | function | No | No | Yes | No | No | Yes | Yes | No |
| uuid-ossp | extensions | uuid_generate_v1() | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| uuid-ossp | extensions | uuid_generate_v1mc() | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| uuid-ossp | extensions | uuid_generate_v3(namespace uuid, name text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| uuid-ossp | extensions | uuid_generate_v4() | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| uuid-ossp | extensions | uuid_generate_v5(namespace uuid, name text) | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| uuid-ossp | extensions | uuid_nil() | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| uuid-ossp | extensions | uuid_ns_dns() | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| uuid-ossp | extensions | uuid_ns_oid() | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| uuid-ossp | extensions | uuid_ns_url() | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| uuid-ossp | extensions | uuid_ns_x500() | postgres | postgres | function | Yes | Yes | Yes | Yes | Yes | Yes | No | No |