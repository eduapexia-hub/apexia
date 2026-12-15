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

ROLLBACK;
