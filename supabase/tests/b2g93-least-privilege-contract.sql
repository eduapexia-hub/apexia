\set ON_ERROR_STOP on
BEGIN;
SET LOCAL TIME ZONE 'UTC';

-- Synthetic PG17 fixture only. This reproduces the exact 25 public relations
-- on which anon/authenticated currently have MAINTAIN. Three already exist in
-- b2g93-migration-fixture.sql; the rest are empty tables created only here.
DO $seed$
DECLARE
  v_table text;
  v_tables text[] := ARRAY[
    'attempts','audit_logs','chapters','current_affairs','email_jobs',
    'exam_families','exams','feed_items','follows','lesson_progress',
    'lessons','mail_log','notifications_posts','plans','profiles',
    'push_log','push_subscriptions','questions','resources','site_settings',
    'sources','subjects','syllabus_map','test_questions','tests'
  ];
BEGIN
  FOREACH v_table IN ARRAY v_tables LOOP
    IF to_regclass(format('public.%I', v_table)) IS NULL THEN
      EXECUTE format('CREATE TABLE public.%I (id bigint PRIMARY KEY)', v_table);
    END IF;
  END LOOP;
END
$seed$;

-- Seed the observed direct privilege state: all eight PG17 table privileges
-- for anon/authenticated, plus service_role's separate maintenance grants.
GRANT SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN
ON TABLE
  public.attempts, public.audit_logs, public.chapters, public.current_affairs,
  public.email_jobs, public.exam_families, public.exams, public.feed_items,
  public.follows, public.lesson_progress, public.lessons, public.mail_log,
  public.notifications_posts, public.plans, public.profiles, public.push_log,
  public.push_subscriptions, public.questions, public.resources, public.site_settings,
  public.sources, public.subjects, public.syllabus_map, public.test_questions, public.tests
TO anon, authenticated, service_role;

DO $baseline$
DECLARE
  v_role text;
  v_table text;
  v_tables text[] := ARRAY[
    'attempts','audit_logs','chapters','current_affairs','email_jobs',
    'exam_families','exams','feed_items','follows','lesson_progress',
    'lessons','mail_log','notifications_posts','plans','profiles',
    'push_log','push_subscriptions','questions','resources','site_settings',
    'sources','subjects','syllabus_map','test_questions','tests'
  ];
  v_privilege text;
  v_preserved text[] := ARRAY[
    'SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER'
  ];
BEGIN
  FOREACH v_role IN ARRAY ARRAY['anon','authenticated'] LOOP
    FOREACH v_table IN ARRAY v_tables LOOP
      IF NOT has_table_privilege(v_role, format('public.%I', v_table), 'MAINTAIN') THEN
        RAISE EXCEPTION 'fixture did not seed MAINTAIN for % on %', v_role, v_table;
      END IF;
      FOREACH v_privilege IN ARRAY v_preserved LOOP
        IF NOT has_table_privilege(v_role, format('public.%I', v_table), v_privilege) THEN
          RAISE EXCEPTION 'fixture did not seed % for % on %', v_privilege, v_role, v_table;
        END IF;
      END LOOP;
    END LOOP;
  END LOOP;
END
$baseline$;

-- Candidate direct-object change under test: remove MAINTAIN only. No blanket
-- REVOKE ALL is used here; existing row-level application privileges survive.
REVOKE MAINTAIN ON TABLE
  public.attempts, public.audit_logs, public.chapters, public.current_affairs,
  public.email_jobs, public.exam_families, public.exams, public.feed_items,
  public.follows, public.lesson_progress, public.lessons, public.mail_log,
  public.notifications_posts, public.plans, public.profiles, public.push_log,
  public.push_subscriptions, public.questions, public.resources, public.site_settings,
  public.sources, public.subjects, public.syllabus_map, public.test_questions, public.tests
FROM anon, authenticated;

DO $direct_forward$
DECLARE
  v_role text;
  v_table text;
  v_tables text[] := ARRAY[
    'attempts','audit_logs','chapters','current_affairs','email_jobs',
    'exam_families','exams','feed_items','follows','lesson_progress',
    'lessons','mail_log','notifications_posts','plans','profiles',
    'push_log','push_subscriptions','questions','resources','site_settings',
    'sources','subjects','syllabus_map','test_questions','tests'
  ];
  v_privilege text;
  v_preserved text[] := ARRAY[
    'SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER'
  ];
BEGIN
  FOREACH v_role IN ARRAY ARRAY['anon','authenticated'] LOOP
    FOREACH v_table IN ARRAY v_tables LOOP
      IF has_table_privilege(v_role, format('public.%I', v_table), 'MAINTAIN') THEN
        RAISE EXCEPTION 'MAINTAIN unexpectedly remains for % on %', v_role, v_table;
      END IF;
      FOREACH v_privilege IN ARRAY v_preserved LOOP
        IF NOT has_table_privilege(v_role, format('public.%I', v_table), v_privilege) THEN
          RAISE EXCEPTION 'narrow revoke removed unrelated % for % on %', v_privilege, v_role, v_table;
        END IF;
      END LOOP;
    END LOOP;
  END LOOP;

  FOREACH v_table IN ARRAY v_tables LOOP
    IF NOT has_table_privilege('service_role', format('public.%I', v_table), 'MAINTAIN') THEN
      RAISE EXCEPTION 'narrow client revoke changed service_role MAINTAIN on %', v_table;
    END IF;
  END LOOP;
END
$direct_forward$;

-- Simulate the currently observed postgres-owned future-public-object defaults.
-- This is a synthetic starting state; the production migration provenance is
-- still unavailable and no production defaults are changed by this test.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT ALL PRIVILEGES ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT ALL PRIVILEGES ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT EXECUTE ON FUNCTIONS TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres
  GRANT EXECUTE ON FUNCTIONS TO PUBLIC;

CREATE FUNCTION public.b2g93_before_default_revoke()
RETURNS integer LANGUAGE sql IMMUTABLE AS $fn$ SELECT 1 $fn$;

DO $default_baseline$
BEGIN
  IF NOT has_function_privilege('anon','public.b2g93_before_default_revoke()','EXECUTE')
     OR NOT has_function_privilege('authenticated','public.b2g93_before_default_revoke()','EXECUTE')
     OR NOT has_function_privilege('service_role','public.b2g93_before_default_revoke()','EXECUTE') THEN
    RAISE EXCEPTION 'synthetic function default baseline was not seeded';
  END IF;
END
$default_baseline$;

-- Candidate future-public-object policy: remove broad browser defaults, retain
-- service_role defaults, and remove PostgreSQL's global default PUBLIC EXECUTE.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL PRIVILEGES ON TABLES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL PRIVILEGES ON SEQUENCES FROM anon, authenticated;
-- Model a postgres-owned extension schema before the global default change.
-- Existing extension functions keep their explicit/effective ACL after the
-- default changes; a newly-created function by postgres does not inherit PUBLIC.
CREATE SCHEMA extensions;
GRANT USAGE ON SCHEMA extensions TO anon, authenticated, service_role, supabase_read_only_user;
CREATE FUNCTION extensions.b2g93_existing_extension_function()
RETURNS integer LANGUAGE sql IMMUTABLE AS $extension_existing$ SELECT 8 $extension_existing$;
-- Mirror the exact pgcrypto overload signatures used by Phase-15 SQL.
-- These are synthetic postgres-owned functions, created before the global
-- default change to model existing extension-member ACLs.
CREATE FUNCTION extensions.digest(text, text)
RETURNS bytea LANGUAGE sql IMMUTABLE STRICT
AS $digest_text$ SELECT pg_catalog.decode('00', 'hex') $digest_text$;

CREATE FUNCTION extensions.digest(bytea, text)
RETURNS bytea LANGUAGE sql IMMUTABLE STRICT
AS $digest_bytes$ SELECT pg_catalog.decode('00', 'hex') $digest_bytes$;


DO $extension_existing_acl$
BEGIN
  IF NOT has_function_privilege('anon','extensions.b2g93_existing_extension_function()','EXECUTE')
     OR NOT has_function_privilege('authenticated','extensions.b2g93_existing_extension_function()','EXECUTE') THEN
    RAISE EXCEPTION 'synthetic existing extension function did not inherit initial PUBLIC EXECUTE';
  END IF;
END
$extension_existing_acl$;

-- This provider-owned creator is deliberately separate from postgres. The
-- postgres-only default change must not rewrite another creator's defaults.
CREATE SCHEMA b2g93_provider_owned AUTHORIZATION supabase_admin;
GRANT USAGE ON SCHEMA b2g93_provider_owned TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE EXECUTE ON FUNCTIONS FROM anon, authenticated;

-- PostgreSQL 17's built-in global function default grants EXECUTE to PUBLIC.
-- A schema-scoped REVOKE cannot remove that inherited grant; the global change
-- below is required, and its cross-schema impact must be separately reviewed.
CREATE FUNCTION public.b2g93_schema_revoke_only()
RETURNS integer LANGUAGE sql IMMUTABLE AS $fn$ SELECT 2 $fn$;

DO $public_default_control$
BEGIN
  IF NOT has_function_privilege('anon','public.b2g93_schema_revoke_only()','EXECUTE')
     OR NOT has_function_privilege('authenticated','public.b2g93_schema_revoke_only()','EXECUTE') THEN
    RAISE EXCEPTION 'expected implicit global PUBLIC EXECUTE to survive schema-only revoke';
  END IF;
END
$public_default_control$;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres
  REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

CREATE TABLE public.b2g93_future_public_table (id bigint);
CREATE SEQUENCE public.b2g93_future_public_sequence;
CREATE FUNCTION public.b2g93_future_public_function()
RETURNS integer LANGUAGE sql IMMUTABLE AS $fn$ SELECT 3 $fn$;

CREATE SCHEMA jobs;
GRANT USAGE ON SCHEMA jobs TO anon, authenticated, service_role;
CREATE FUNCTION jobs.b2g93_future_jobs_function()
RETURNS integer LANGUAGE sql IMMUTABLE AS $fn$ SELECT 4 $fn$;

-- Existing digest overload ACLs survive the later global default change.
-- The four roles mirror the observed caller/consumer groups; direct calls
-- exercise both overload signatures after the default has been narrowed.
DO $existing_digest_acl$
DECLARE
  v_role name;
BEGIN
  FOREACH v_role IN ARRAY ARRAY['anon','authenticated','service_role','supabase_read_only_user']::name[] LOOP
    IF NOT has_function_privilege(v_role,'extensions.digest(text,text)','EXECUTE')
       OR NOT has_function_privilege(v_role,'extensions.digest(bytea,text)','EXECUTE') THEN
      RAISE EXCEPTION 'existing pgcrypto digest overloads lost EXECUTE for %', v_role;
    END IF;
  END LOOP;
END
$existing_digest_acl$;

SET LOCAL ROLE anon;
SELECT extensions.digest('fixture', 'sha256');
RESET ROLE;

SET LOCAL ROLE authenticated;
SELECT extensions.digest(pg_catalog.convert_to('fixture', 'UTF8'), 'sha256');
RESET ROLE;

SET LOCAL ROLE service_role;
SELECT extensions.digest('fixture', 'sha256');
RESET ROLE;

SET LOCAL ROLE supabase_read_only_user;
SELECT extensions.digest(pg_catalog.convert_to('fixture', 'UTF8'), 'sha256');
RESET ROLE;

DO $future_forward$
DECLARE
  v_privilege text;
  v_table_privileges text[] := ARRAY[
    'SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER','MAINTAIN'
  ];
  v_sequence_privileges text[] := ARRAY['USAGE','SELECT','UPDATE'];
BEGIN
  FOREACH v_privilege IN ARRAY v_table_privileges LOOP
    IF has_table_privilege('anon','public.b2g93_future_public_table',v_privilege)
       OR has_table_privilege('authenticated','public.b2g93_future_public_table',v_privilege) THEN
      RAISE EXCEPTION 'future public table unexpectedly grants % to browser roles', v_privilege;
    END IF;
    IF NOT has_table_privilege('service_role','public.b2g93_future_public_table',v_privilege) THEN
      RAISE EXCEPTION 'future public table lost service_role % default', v_privilege;
    END IF;
  END LOOP;

  FOREACH v_privilege IN ARRAY v_sequence_privileges LOOP
    IF has_sequence_privilege('anon','public.b2g93_future_public_sequence',v_privilege)
       OR has_sequence_privilege('authenticated','public.b2g93_future_public_sequence',v_privilege) THEN
      RAISE EXCEPTION 'future public sequence unexpectedly grants % to browser roles', v_privilege;
    END IF;
    IF NOT has_sequence_privilege('service_role','public.b2g93_future_public_sequence',v_privilege) THEN
      RAISE EXCEPTION 'future public sequence lost service_role % default', v_privilege;
    END IF;
  END LOOP;

  IF has_function_privilege('anon','public.b2g93_future_public_function()','EXECUTE')
     OR has_function_privilege('authenticated','public.b2g93_future_public_function()','EXECUTE')
     OR NOT has_function_privilege('service_role','public.b2g93_future_public_function()','EXECUTE')
     OR has_function_privilege('anon','jobs.b2g93_future_jobs_function()','EXECUTE')
     OR has_function_privilege('authenticated','jobs.b2g93_future_jobs_function()','EXECUTE') THEN
    RAISE EXCEPTION 'future function defaults did not enforce the intended client/service boundary';
  END IF;
END
$future_forward$;

-- Exact logical inverse for this synthetic starting state. This restores the
-- observed client defaults and PUBLIC's effective function EXECUTE baseline.
-- It is not a production rollback script; production inverse SQL must be built
-- from a fresh schema/ACL/grantor capture.
GRANT MAINTAIN ON TABLE
  public.attempts, public.audit_logs, public.chapters, public.current_affairs,
  public.email_jobs, public.exam_families, public.exams, public.feed_items,
  public.follows, public.lesson_progress, public.lessons, public.mail_log,
  public.notifications_posts, public.plans, public.profiles, public.push_log,
  public.push_subscriptions, public.questions, public.resources, public.site_settings,
  public.sources, public.subjects, public.syllabus_map, public.test_questions, public.tests
TO anon, authenticated;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT ALL PRIVILEGES ON TABLES TO anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT ALL PRIVILEGES ON SEQUENCES TO anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT EXECUTE ON FUNCTIONS TO anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres
  GRANT EXECUTE ON FUNCTIONS TO PUBLIC;

CREATE TABLE public.b2g93_rollback_public_table (id bigint);
CREATE SEQUENCE public.b2g93_rollback_public_sequence;
CREATE FUNCTION public.b2g93_rollback_public_function()
RETURNS integer LANGUAGE sql IMMUTABLE AS $fn$ SELECT 5 $fn$;
CREATE FUNCTION jobs.b2g93_rollback_jobs_function()
RETURNS integer LANGUAGE sql IMMUTABLE AS $fn$ SELECT 6 $fn$;

DO $rollback$
DECLARE
  v_privilege text;
  v_table_privileges text[] := ARRAY[
    'SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER','MAINTAIN'
  ];
  v_sequence_privileges text[] := ARRAY['USAGE','SELECT','UPDATE'];
BEGIN
  FOREACH v_privilege IN ARRAY v_table_privileges LOOP
    IF NOT has_table_privilege('anon','public.b2g93_rollback_public_table',v_privilege)
       OR NOT has_table_privilege('authenticated','public.b2g93_rollback_public_table',v_privilege) THEN
      RAISE EXCEPTION 'rollback failed to restore future table % to client roles', v_privilege;
    END IF;
  END LOOP;

  FOREACH v_privilege IN ARRAY v_sequence_privileges LOOP
    IF NOT has_sequence_privilege('anon','public.b2g93_rollback_public_sequence',v_privilege)
       OR NOT has_sequence_privilege('authenticated','public.b2g93_rollback_public_sequence',v_privilege) THEN
      RAISE EXCEPTION 'rollback failed to restore future sequence % to client roles', v_privilege;
    END IF;
  END LOOP;

  IF NOT has_function_privilege('anon','public.b2g93_rollback_public_function()','EXECUTE')
     OR NOT has_function_privilege('authenticated','public.b2g93_rollback_public_function()','EXECUTE')
     OR NOT has_function_privilege('anon','jobs.b2g93_rollback_jobs_function()','EXECUTE')
     OR NOT has_function_privilege('authenticated','jobs.b2g93_rollback_jobs_function()','EXECUTE') THEN
    RAISE EXCEPTION 'rollback failed to restore effective function EXECUTE defaults';
  END IF;

  FOREACH v_privilege IN ARRAY v_table_privileges LOOP
    IF NOT has_table_privilege('anon','public.attempts',v_privilege)
       OR NOT has_table_privilege('authenticated','public.attempts',v_privilege) THEN
      RAISE EXCEPTION 'rollback failed to restore direct-table privilege %', v_privilege;
    END IF;
  END LOOP;
END
$rollback$;


-- The preceding synthetic inverse correctly restored the original
-- defaults. Re-enter the forward state for the independent dependency tests
-- below; the enclosing transaction is still rolled back at file end.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE EXECUTE ON FUNCTIONS FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres
  REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

-- These new objects are created after the postgres-only global revoke.
CREATE FUNCTION extensions.b2g93_future_extension_function()
RETURNS integer LANGUAGE sql IMMUTABLE AS $extension_future$ SELECT 9 $extension_future$;

SET LOCAL ROLE supabase_admin;
CREATE FUNCTION b2g93_provider_owned.b2g93_provider_future_function()
RETURNS integer LANGUAGE sql IMMUTABLE AS $provider_future$ SELECT 10 $provider_future$;
RESET ROLE;

DO $cross_schema_creator_boundary$
DECLARE
  v_provider_owner name;
BEGIN
  IF NOT has_function_privilege('anon','extensions.b2g93_existing_extension_function()','EXECUTE')
     OR NOT has_function_privilege('authenticated','extensions.b2g93_existing_extension_function()','EXECUTE') THEN
    RAISE EXCEPTION 'global default change retroactively changed an existing extension function';
  END IF;

  IF has_function_privilege('anon','extensions.b2g93_future_extension_function()','EXECUTE')
     OR has_function_privilege('authenticated','extensions.b2g93_future_extension_function()','EXECUTE')
     OR NOT has_function_privilege('postgres','extensions.b2g93_future_extension_function()','EXECUTE') THEN
    RAISE EXCEPTION 'postgres-owned future extension function did not reflect the global PUBLIC default boundary';
  END IF;

  SELECT r.rolname INTO v_provider_owner
  FROM pg_proc p JOIN pg_roles r ON r.oid=p.proowner
  WHERE p.oid='b2g93_provider_owned.b2g93_provider_future_function()'::regprocedure;

  IF v_provider_owner IS DISTINCT FROM 'supabase_admin'::name
     OR NOT has_function_privilege('anon','b2g93_provider_owned.b2g93_provider_future_function()','EXECUTE')
     OR NOT has_function_privilege('authenticated','b2g93_provider_owned.b2g93_provider_future_function()','EXECUTE') THEN
    RAISE EXCEPTION 'postgres global default change unexpectedly altered provider-owned function creation';
  END IF;
END
$cross_schema_creator_boundary$;

-- Existing routines are not retroactively changed by ALTER DEFAULT PRIVILEGES.
-- The default policy only affects objects created after it is changed.
DO $existing_function_unchanged$
BEGIN
  IF NOT has_function_privilege('anon','public.b2g93_before_default_revoke()','EXECUTE')
     OR NOT has_function_privilege('authenticated','public.b2g93_before_default_revoke()','EXECUTE') THEN
    RAISE EXCEPTION 'global default-ACL change unexpectedly modified a pre-existing function ACL';
  END IF;

  -- This existing aggregate is separately changed by the candidate's explicit
  -- per-function ACL migration; it is not an effect of ALTER DEFAULT PRIVILEGES.
  IF has_function_privilege('anon','public.mail_sent_today()','EXECUTE')
     OR has_function_privilege('authenticated','public.mail_sent_today()','EXECUTE')
     OR NOT has_function_privilege('service_role','public.mail_sent_today()','EXECUTE') THEN
    RAISE EXCEPTION 'mail_sent_today direct ACL does not match its service-role-only candidate disposition';
  END IF;
END
$existing_function_unchanged$;

-- A future RLS policy helper is not executable by client roles after the
-- global PUBLIC + public-schema defaults are narrowed. Policy evaluation
-- therefore requires an explicit EXECUTE grant for each policy target role.
CREATE TABLE public.b2g93_policy_fixture (
  id integer PRIMARY KEY,
  visible boolean NOT NULL DEFAULT true
);
INSERT INTO public.b2g93_policy_fixture (id, visible) VALUES (1, true);
ALTER TABLE public.b2g93_policy_fixture ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.b2g93_policy_fixture TO anon, authenticated;

CREATE FUNCTION public.b2g93_policy_helper()
RETURNS boolean
LANGUAGE sql
STABLE
AS $policy_fn$ SELECT true $policy_fn$;

CREATE POLICY b2g93_policy_anon
ON public.b2g93_policy_fixture
FOR SELECT TO anon
USING (public.b2g93_policy_helper());

CREATE POLICY b2g93_policy_authenticated
ON public.b2g93_policy_fixture
FOR SELECT TO authenticated
USING (public.b2g93_policy_helper());

DO $policy_default_denied$
BEGIN
  IF has_function_privilege('anon','public.b2g93_policy_helper()','EXECUTE')
     OR has_function_privilege('authenticated','public.b2g93_policy_helper()','EXECUTE') THEN
    RAISE EXCEPTION 'future policy helper unexpectedly inherited client EXECUTE';
  END IF;
END
$policy_default_denied$;

GRANT EXECUTE ON FUNCTION public.b2g93_policy_helper() TO anon, authenticated;

DO $policy_explicit_grant$
BEGIN
  IF NOT has_function_privilege('anon','public.b2g93_policy_helper()','EXECUTE')
     OR NOT has_function_privilege('authenticated','public.b2g93_policy_helper()','EXECUTE') THEN
    RAISE EXCEPTION 'explicit policy-helper grants did not reach both policy target roles';
  END IF;
END
$policy_explicit_grant$;

SET LOCAL ROLE anon;
DO $policy_anon_read$
DECLARE
  v_rows integer;
BEGIN
  SELECT count(*) INTO v_rows FROM public.b2g93_policy_fixture;
  IF v_rows <> 1 THEN
    RAISE EXCEPTION 'anon RLS policy/helper read returned % rows, expected 1', v_rows;
  END IF;
END
$policy_anon_read$;
RESET ROLE;

SET LOCAL ROLE authenticated;
DO $policy_authenticated_read$
DECLARE
  v_rows integer;
BEGIN
  SELECT count(*) INTO v_rows FROM public.b2g93_policy_fixture;
  IF v_rows <> 1 THEN
    RAISE EXCEPTION 'authenticated RLS policy/helper read returned % rows, expected 1', v_rows;
  END IF;
END
$policy_authenticated_read$;
RESET ROLE;

-- Trigger execution is driven by the trigger attachment. Once postgres has
-- created the trigger, the invoking client role need not receive direct
-- EXECUTE on the trigger function. The CREATE TRIGGER operation itself does
-- require EXECUTE for the role creating the trigger.
CREATE TABLE public.b2g93_trigger_fixture (
  id integer PRIMARY KEY,
  trigger_ran boolean NOT NULL DEFAULT false
);
GRANT INSERT ON public.b2g93_trigger_fixture TO anon;
ALTER TABLE public.b2g93_trigger_fixture ENABLE ROW LEVEL SECURITY;
CREATE POLICY b2g93_trigger_anon_insert
ON public.b2g93_trigger_fixture
FOR INSERT TO anon
WITH CHECK (true);

CREATE FUNCTION public.b2g93_trigger_flag()
RETURNS trigger
LANGUAGE plpgsql
AS $trigger_fn$
BEGIN
  NEW.trigger_ran := true;
  RETURN NEW;
END
$trigger_fn$;

DO $trigger_function_default_denied$
BEGIN
  IF has_function_privilege('anon','public.b2g93_trigger_flag()','EXECUTE')
     OR has_function_privilege('authenticated','public.b2g93_trigger_flag()','EXECUTE') THEN
    RAISE EXCEPTION 'future trigger function unexpectedly grants client EXECUTE';
  END IF;
END
$trigger_function_default_denied$;

CREATE TRIGGER b2g93_trigger_flag
BEFORE INSERT ON public.b2g93_trigger_fixture
FOR EACH ROW EXECUTE FUNCTION public.b2g93_trigger_flag();

SET LOCAL ROLE anon;
INSERT INTO public.b2g93_trigger_fixture (id) VALUES (1);
RESET ROLE;

DO $trigger_runtime_without_client_execute$
DECLARE
  v_trigger_ran boolean;
BEGIN
  IF has_function_privilege('anon','public.b2g93_trigger_flag()','EXECUTE') THEN
    RAISE EXCEPTION 'trigger test accidentally granted anon direct EXECUTE';
  END IF;
  SELECT trigger_ran INTO v_trigger_ran
  FROM public.b2g93_trigger_fixture WHERE id=1;
  IF v_trigger_ran IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'trigger did not execute when anon inserted without direct function EXECUTE';
  END IF;
END
$trigger_runtime_without_client_execute$;

-- Model the separate Supabase Auth table-owner path. The auth.users owner is
-- supabase_auth_admin, while the trigger routine can be postgres-owned. A
-- global postgres default revoke means a newly-created trigger routine must
-- be granted to the role that creates/recreates the Auth trigger.
CREATE SCHEMA auth AUTHORIZATION supabase_auth_admin;
CREATE TABLE auth.users (
  id integer PRIMARY KEY,
  trigger_ran boolean NOT NULL DEFAULT false
);
ALTER TABLE auth.users OWNER TO supabase_auth_admin;
GRANT USAGE ON SCHEMA public TO supabase_auth_admin;

CREATE FUNCTION public.b2g93_auth_trigger()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $auth_trigger_fn$
BEGIN
  NEW.trigger_ran := true;
  RETURN NEW;
END
$auth_trigger_fn$;

DO $auth_trigger_default_denied$
BEGIN
  IF has_function_privilege('supabase_auth_admin','public.b2g93_auth_trigger()','EXECUTE')
     OR has_function_privilege('anon','public.b2g93_auth_trigger()','EXECUTE')
     OR has_function_privilege('authenticated','public.b2g93_auth_trigger()','EXECUTE') THEN
    RAISE EXCEPTION 'future Auth trigger did not start with the expected narrow ACL';
  END IF;
END
$auth_trigger_default_denied$;

SET LOCAL ROLE supabase_auth_admin;
DO $auth_trigger_create_denied$
BEGIN
  BEGIN
    EXECUTE 'CREATE TRIGGER b2g93_auth_trigger AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.b2g93_auth_trigger()';
    RAISE EXCEPTION 'CREATE TRIGGER unexpectedly succeeded without function EXECUTE';
  EXCEPTION
    WHEN insufficient_privilege THEN
      NULL;
  END;
END
$auth_trigger_create_denied$;
RESET ROLE;

GRANT EXECUTE ON FUNCTION public.b2g93_auth_trigger() TO supabase_auth_admin;

SET LOCAL ROLE supabase_auth_admin;
CREATE TRIGGER b2g93_auth_trigger
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.b2g93_auth_trigger();
RESET ROLE;

DO $auth_trigger_explicit_grant$
BEGIN
  IF NOT has_function_privilege('supabase_auth_admin','public.b2g93_auth_trigger()','EXECUTE')
     OR has_function_privilege('anon','public.b2g93_auth_trigger()','EXECUTE')
     OR has_function_privilege('authenticated','public.b2g93_auth_trigger()','EXECUTE') THEN
    RAISE EXCEPTION 'Auth trigger explicit EXECUTE grant crossed an unintended role boundary';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgrelid='auth.users'::regclass
      AND tgname='b2g93_auth_trigger'
      AND NOT tgisinternal
  ) THEN
    RAISE EXCEPTION 'Auth table owner with explicit EXECUTE could not create its trigger';
  END IF;
END
$auth_trigger_explicit_grant$;

-- Jobs has no schema-specific postgres function default ACL. After the global
-- PUBLIC default is removed, a new Jobs function requires an explicit grant
-- to any intended API/worker caller; the application does not inherit a
-- client or service_role EXECUTE grant in that schema.
DO $jobs_future_function_initial$
BEGIN
  IF has_function_privilege('anon','jobs.b2g93_future_jobs_function()','EXECUTE')
     OR has_function_privilege('authenticated','jobs.b2g93_future_jobs_function()','EXECUTE')
     OR has_function_privilege('service_role','jobs.b2g93_future_jobs_function()','EXECUTE') THEN
    RAISE EXCEPTION 'future Jobs function unexpectedly inherited EXECUTE';
  END IF;
END
$jobs_future_function_initial$;

GRANT EXECUTE ON FUNCTION jobs.b2g93_future_jobs_function() TO service_role;

DO $jobs_future_function_explicit$
BEGIN
  IF has_function_privilege('anon','jobs.b2g93_future_jobs_function()','EXECUTE')
     OR has_function_privilege('authenticated','jobs.b2g93_future_jobs_function()','EXECUTE')
     OR NOT has_function_privilege('service_role','jobs.b2g93_future_jobs_function()','EXECUTE') THEN
    RAISE EXCEPTION 'explicit Jobs service_role function grant failed least-privilege assertion';
  END IF;
END
$jobs_future_function_explicit$;

-- postgres-owned storage schema defaults exist separately in production. A
-- global PUBLIC EXECUTE revoke does not erase these schema-specific additions.
CREATE SCHEMA storage;
GRANT USAGE ON SCHEMA storage TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA storage
  GRANT EXECUTE ON FUNCTIONS TO anon, authenticated, service_role;

CREATE FUNCTION storage.b2g93_future_storage_function()
RETURNS integer
LANGUAGE sql
IMMUTABLE
AS $storage_fn$ SELECT 7 $storage_fn$;

DO $storage_schema_default_survives$
BEGIN
  IF NOT has_function_privilege('anon','storage.b2g93_future_storage_function()','EXECUTE')
     OR NOT has_function_privilege('authenticated','storage.b2g93_future_storage_function()','EXECUTE')
     OR NOT has_function_privilege('service_role','storage.b2g93_future_storage_function()','EXECUTE') THEN
    RAISE EXCEPTION 'storage schema-specific function default did not remain additive after global PUBLIC revoke';
  END IF;
END
$storage_schema_default_survives$;


ROLLBACK;
