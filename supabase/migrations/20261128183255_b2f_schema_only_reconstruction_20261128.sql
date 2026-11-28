-- APEXIA B2-F schema-only reconstruction from live production catalogs.

-- Captured 2026-11-28 Asia/Kolkata. No rows, auth users, secrets, storage objects, or provider data copied.

-- Current schema snapshot only; NOT a reconstructed historical migration chain.

-- Provider-managed extension objects and supabase_admin default ACLs are excluded; see paired audit report.

CREATE SCHEMA IF NOT EXISTS jobs AUTHORIZATION postgres;

CREATE SEQUENCE "jobs"."authority_id_seq" AS bigint INCREMENT BY 1 START WITH 1 CACHE 1 NO CYCLE;

CREATE SEQUENCE "jobs"."department_id_seq" AS bigint INCREMENT BY 1 START WITH 1 CACHE 1 NO CYCLE;

CREATE SEQUENCE "jobs"."exam_id_seq" AS bigint INCREMENT BY 1 START WITH 1 CACHE 1 NO CYCLE;

CREATE SEQUENCE "jobs"."job_notices_id_seq" AS bigint INCREMENT BY 1 START WITH 1 CACHE 1 NO CYCLE;

CREATE SEQUENCE "jobs"."jobs_audit_id_seq" AS bigint INCREMENT BY 1 START WITH 1 CACHE 1 NO CYCLE;

CREATE SEQUENCE "jobs"."post_id_seq" AS bigint INCREMENT BY 1 START WITH 1 CACHE 1 NO CYCLE;

CREATE SEQUENCE "jobs"."vacancy_id_seq" AS bigint INCREMENT BY 1 START WITH 1 CACHE 1 NO CYCLE;

CREATE TABLE "jobs"."authority" (
  "id" bigint DEFAULT nextval('jobs.authority_id_seq'::regclass) NOT NULL,
  "slug" text NOT NULL,
  "corpus_id" text NOT NULL,
  "name" text NOT NULL,
  "name_bn" text,
  "host" text,
  "category" text NOT NULL,
  "roles" text[] NOT NULL,
  "public_label" text DEFAULT 'Official'::text NOT NULL,
  "status" text DEFAULT 'active'::text NOT NULL,
  "origin" text NOT NULL,
  "confidence" text,
  "contact" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "notes" text,
  "source_file" text[] DEFAULT '{}'::text[] NOT NULL,
  "source_url" text,
  "snapshot_at" timestamp with time zone DEFAULT now() NOT NULL,
  "contact_state" text,
  "url_found_by" text,
  "evidence_url" text,
  "read_url" text
);

CREATE TABLE "jobs"."authority_post" (
  "authority_slug" text NOT NULL,
  "post_slug" text NOT NULL
);

CREATE TABLE "jobs"."department" (
  "id" bigint DEFAULT nextval('jobs.department_id_seq'::regclass) NOT NULL,
  "slug" text NOT NULL,
  "corpus_id" text NOT NULL,
  "name" text NOT NULL,
  "name_bn" text,
  "parent_slug" text,
  "origin" text DEFAULT 'corpus'::text NOT NULL,
  "source_file" text[] DEFAULT '{}'::text[] NOT NULL,
  "source_url" text,
  "snapshot_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "jobs"."exam" (
  "id" bigint DEFAULT nextval('jobs.exam_id_seq'::regclass) NOT NULL,
  "slug" text NOT NULL,
  "corpus_id" text NOT NULL,
  "name" text NOT NULL,
  "name_bn" text,
  "authority_slugs" text[] DEFAULT '{}'::text[] NOT NULL,
  "stages" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "subjects" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "posts_covered" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "origin" text DEFAULT 'corpus'::text NOT NULL,
  "source_file" text[] DEFAULT '{}'::text[] NOT NULL,
  "source_url" text,
  "snapshot_at" timestamp with time zone DEFAULT now() NOT NULL,
  "variants" jsonb
);

CREATE TABLE "jobs"."exam_authority" (
  "exam_slug" text NOT NULL,
  "authority_slug" text NOT NULL,
  "role" text DEFAULT 'conducting'::text NOT NULL
);

CREATE TABLE "jobs"."exam_post" (
  "exam_slug" text NOT NULL,
  "post_slug" text NOT NULL,
  "evidence_file" text,
  "evidence_line" integer,
  "evidence_text" text
);

CREATE TABLE "jobs"."job_notices" (
  "id" bigint DEFAULT nextval('jobs.job_notices_id_seq'::regclass) NOT NULL,
  "host" text NOT NULL,
  "item_key" text NOT NULL,
  "kind" text DEFAULT 'notice'::text NOT NULL,
  "title" text NOT NULL,
  "memo" text,
  "href" text,
  "start_date" date,
  "end_date" date,
  "state" text DEFAULT 'published'::text NOT NULL,
  "stage" integer DEFAULT 1 NOT NULL,
  "payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "signature" text,
  "first_seen" timestamp with time zone DEFAULT now() NOT NULL,
  "last_seen" timestamp with time zone DEFAULT now() NOT NULL,
  "kind_family" text,
  "deadline" date,
  "validity_end" date,
  "parent_key" text,
  "date_flags" text[] DEFAULT '{}'::text[] NOT NULL,
  "public_state" text DEFAULT 'notice'::text NOT NULL,
  "corpus_id" text,
  "slug" text,
  "origin" text DEFAULT 'corpus'::text NOT NULL,
  "source_file" text[] DEFAULT '{}'::text[] NOT NULL,
  "source_url" text,
  "snapshot_at" timestamp with time zone DEFAULT now() NOT NULL,
  "authority_slug" text,
  "parent_state" text
);

CREATE TABLE "jobs"."job_sources" (
  "host" text NOT NULL,
  "name" text NOT NULL,
  "category" text NOT NULL,
  "cadence" text NOT NULL,
  "status" text NOT NULL,
  "watch_urls" text[] DEFAULT '{}'::text[] NOT NULL,
  "parser" text DEFAULT 'unassigned'::text NOT NULL,
  "enabled" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "confidence" text,
  "provenance" text DEFAULT 'corpus'::text NOT NULL,
  "public_label" text DEFAULT 'Official'::text NOT NULL,
  "wrap_aliases" text[] DEFAULT '{}'::text[] NOT NULL,
  "egress" text,
  "diag_conclusion" text,
  "diag_at" timestamp with time zone,
  "diag_detail" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "corpus_id" text,
  "slug" text,
  "origin" text DEFAULT 'corpus'::text NOT NULL,
  "source_file" text[] DEFAULT '{}'::text[] NOT NULL,
  "source_url" text,
  "snapshot_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "jobs"."jobs_audit" (
  "id" bigint DEFAULT nextval('jobs.jobs_audit_id_seq'::regclass) NOT NULL,
  "at" timestamp with time zone DEFAULT now() NOT NULL,
  "action" text NOT NULL,
  "host" text,
  "item_key" text,
  "actor" text DEFAULT 'engine'::text NOT NULL,
  "detail" jsonb DEFAULT '{}'::jsonb NOT NULL
);

CREATE TABLE "jobs"."jobs_live_version" (
  "id" integer DEFAULT 1 NOT NULL,
  "version" bigint DEFAULT 1 NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "jobs"."notice_vacancy" (
  "notice_slug" text NOT NULL,
  "vacancy_slug" text NOT NULL
);

CREATE TABLE "jobs"."post" (
  "id" bigint DEFAULT nextval('jobs.post_id_seq'::regclass) NOT NULL,
  "slug" text NOT NULL,
  "corpus_id" text NOT NULL,
  "name" text NOT NULL,
  "name_bn" text,
  "group_code" text,
  "department_slug" text,
  "origin" text DEFAULT 'corpus'::text NOT NULL,
  "source_file" text[] DEFAULT '{}'::text[] NOT NULL,
  "source_url" text,
  "snapshot_at" timestamp with time zone DEFAULT now() NOT NULL,
  "qualification" text,
  "selection" text,
  "exam_hint" text,
  "authority_label" text,
  "group_source" text,
  "exam_link_state" text
);

CREATE TABLE "jobs"."post_department" (
  "post_slug" text NOT NULL,
  "department_slug" text NOT NULL
);

CREATE TABLE "jobs"."register" (
  "key" text NOT NULL,
  "title" text NOT NULL,
  "total" integer DEFAULT 0 NOT NULL,
  "named" integer DEFAULT 0 NOT NULL,
  "source" text DEFAULT 'corpus'::text NOT NULL
);

CREATE TABLE "jobs"."register_member" (
  "register_key" text NOT NULL,
  "authority_slug" text NOT NULL,
  "ordinal" integer DEFAULT 0 NOT NULL
);

CREATE TABLE "jobs"."vacancy" (
  "id" bigint DEFAULT nextval('jobs.vacancy_id_seq'::regclass) NOT NULL,
  "slug" text NOT NULL,
  "corpus_id" text NOT NULL,
  "title" text NOT NULL,
  "authority_slug" text NOT NULL,
  "posts" text[] DEFAULT '{}'::text[] NOT NULL,
  "notice_ref" text,
  "posted_on" date,
  "deadline" date,
  "selection_method" text,
  "origin" text DEFAULT 'corpus'::text NOT NULL,
  "source_file" text[] DEFAULT '{}'::text[] NOT NULL,
  "source_url" text,
  "snapshot_at" timestamp with time zone DEFAULT now() NOT NULL,
  "kind" text DEFAULT 'application-window'::text NOT NULL
);

CREATE TABLE "jobs"."vacancy_post" (
  "vacancy_slug" text NOT NULL,
  "post_slug" text NOT NULL
);

CREATE TABLE "jobs"."vacancy_supersedes" (
  "vacancy_slug" text NOT NULL,
  "superseded_by" text NOT NULL,
  "reason" text
);

CREATE TABLE "jobs"."watch_config" (
  "authority_slug" text NOT NULL,
  "host" text,
  "cadence" text DEFAULT 'WARM'::text NOT NULL,
  "listing_url" text,
  "parser_family" text DEFAULT 'unassigned'::text NOT NULL,
  "methods" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "tls_profile" text,
  "deep_links" text[] DEFAULT '{}'::text[] NOT NULL,
  "district_path" text,
  "requests_per_day" integer DEFAULT 4 NOT NULL,
  "enabled" boolean DEFAULT true NOT NULL,
  "verified_by" text DEFAULT 'agent'::text NOT NULL,
  "verified_at" timestamp with time zone DEFAULT now() NOT NULL,
  "route_note" text
);

CREATE TABLE "public"."apexia_editorial_blueprint_upload_chunks" (
  "bundle_sha256" text NOT NULL,
  "part_no" integer NOT NULL,
  "contents" text NOT NULL
);

CREATE TABLE "public"."apexia_editorial_blueprint_versions" (
  "bundle_sha256" text NOT NULL,
  "layer_status" text NOT NULL,
  "official_eligibility_verified" boolean DEFAULT false NOT NULL,
  "official_pattern_verified" boolean DEFAULT false NOT NULL,
  "disclaimer" text NOT NULL,
  "layer_mapping" jsonb NOT NULL,
  "document" jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "public"."attempts" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid,
  "test_id" uuid,
  "score" numeric,
  "max_score" numeric,
  "answers" jsonb,
  "submitted_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."audit_logs" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "actor" uuid,
  "action" text NOT NULL,
  "entity" text,
  "entity_id" text,
  "detail" jsonb,
  "created_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."chapters" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL,
  "subject_id" uuid,
  "title_en" text NOT NULL,
  "title_bn" text,
  "title_hi" text,
  "sort" integer DEFAULT 0
);

CREATE TABLE "public"."current_affairs" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "ca_date" date NOT NULL,
  "category" text NOT NULL,
  "title_en" text NOT NULL,
  "title_bn" text,
  "title_hi" text,
  "points_en" jsonb NOT NULL,
  "why_en" text,
  "source_url" text NOT NULL,
  "source_name" text,
  "status" text DEFAULT 'draft'::text,
  "created_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."email_jobs" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid,
  "email" text NOT NULL,
  "kind" text DEFAULT 'digest'::text,
  "subject" text NOT NULL,
  "body_html" text NOT NULL,
  "exam_slugs" text[] DEFAULT '{}'::text[],
  "priority" integer DEFAULT 0,
  "status" text DEFAULT 'queued'::text,
  "created_at" timestamp with time zone DEFAULT now(),
  "sent_at" timestamp with time zone
);

CREATE TABLE "public"."exam_families" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL,
  "title_en" text NOT NULL,
  "title_bn" text,
  "title_hi" text,
  "icon" text,
  "sort" integer DEFAULT 0,
  "created_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."exams" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL,
  "family_id" uuid,
  "name_en" text NOT NULL,
  "name_bn" text,
  "name_hi" text,
  "body" text,
  "qualification" text,
  "exam_type" text DEFAULT 'FULL_PREP'::text,
  "in_short_en" text,
  "in_short_bn" text,
  "in_short_hi" text,
  "status" text DEFAULT 'draft'::text,
  "source_url" text,
  "notification_no" text,
  "published_date" date,
  "last_verified_at" date,
  "verified_by" text,
  "created_at" timestamp with time zone DEFAULT now(),
  "updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."feed_items" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "source_id" uuid,
  "source_url" text NOT NULL,
  "title" text NOT NULL,
  "body" text,
  "item_type" text DEFAULT 'Notification'::text,
  "notification_no" text,
  "apply_start" date,
  "apply_last" date,
  "exam_date" date,
  "result_date" date,
  "published_date" date,
  "exam_slugs" text[] DEFAULT '{}'::text[],
  "priority_score" integer DEFAULT 0,
  "tier" integer DEFAULT 2,
  "status" text DEFAULT 'draft'::text,
  "dedup_key" text,
  "raw" jsonb,
  "created_at" timestamp with time zone DEFAULT now(),
  "last_verified_at" date,
  "is_reported" boolean DEFAULT false
);

CREATE TABLE "public"."follows" (
  "user_id" uuid NOT NULL,
  "exam_id" uuid NOT NULL
);

CREATE TABLE "public"."lesson_progress" (
  "user_id" uuid NOT NULL,
  "lesson_id" uuid NOT NULL,
  "done_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."lessons" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL,
  "chapter_id" uuid,
  "title_en" text NOT NULL,
  "title_bn" text,
  "title_hi" text,
  "in_short_en" text,
  "in_short_bn" text,
  "in_short_hi" text,
  "body_en" text,
  "body_bn" text,
  "body_hi" text,
  "is_free" boolean DEFAULT true,
  "mins" integer DEFAULT 10,
  "sort" integer DEFAULT 0,
  "status" text DEFAULT 'draft'::text,
  "created_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."mail_log" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "kind" text NOT NULL,
  "to_email" text NOT NULL,
  "subject" text NOT NULL,
  "ref_key" text NOT NULL,
  "status" text DEFAULT 'sent'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "public"."notifications_posts" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL,
  "exam_id" uuid,
  "post_type" text,
  "title_en" text NOT NULL,
  "title_bn" text,
  "body_en" text,
  "vacancy" integer,
  "fee_text" text,
  "apply_start" date,
  "apply_last" date,
  "exam_date" date,
  "source_url" text NOT NULL,
  "notification_no" text,
  "published_date" date NOT NULL,
  "last_verified_at" date NOT NULL,
  "status" text DEFAULT 'draft'::text,
  "created_at" timestamp with time zone DEFAULT now(),
  "highlight_level" text DEFAULT 'normal'::text,
  "highlight_until" date,
  "exam_slugs" text[] DEFAULT '{}'::text[],
  "result_date" date,
  "feed_status" text DEFAULT 'official'::text,
  "priority_score" integer DEFAULT 0
);

CREATE TABLE "public"."plans" (
  "id" text NOT NULL,
  "name" text NOT NULL,
  "months" integer NOT NULL,
  "price" integer NOT NULL,
  "enabled" boolean DEFAULT true,
  "sort" integer DEFAULT 0
);

CREATE TABLE "public"."profiles" (
  "id" uuid NOT NULL,
  "name" text,
  "target_exam" text,
  "qualification" text,
  "lang" text DEFAULT 'en'::text,
  "role" text DEFAULT 'student'::text,
  "created_at" timestamp with time zone DEFAULT now(),
  "target_exams" text[] DEFAULT '{}'::text[],
  "category" text,
  "dob" date,
  "email_pref" text DEFAULT 'digest'::text,
  "email_consent" boolean DEFAULT false,
  "last_seen_at" timestamp with time zone,
  "applicant_category" text,
  "email_alerts" boolean DEFAULT true,
  "email_digest" boolean DEFAULT true,
  "onboarded_at" timestamp with time zone,
  "alert_email" text,
  "signup_city" text,
  "signup_region" text,
  "district" text
);

CREATE TABLE "public"."push_log" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "kind" text NOT NULL,
  "ref_key" text NOT NULL,
  "sent" integer DEFAULT 0,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "public"."push_subscriptions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "endpoint" text NOT NULL,
  "subscription" jsonb NOT NULL,
  "targets" text[] DEFAULT '{}'::text[],
  "alerts" boolean DEFAULT true,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "last_seen_at" timestamp with time zone DEFAULT now() NOT NULL,
  "last_notified_at" timestamp with time zone
);

CREATE TABLE "public"."questions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "q_en" text NOT NULL,
  "q_bn" text,
  "q_hi" text,
  "options_en" jsonb NOT NULL,
  "options_bn" jsonb,
  "options_hi" jsonb,
  "answer_idx" integer NOT NULL,
  "why_en" text NOT NULL,
  "why_bn" text,
  "why_hi" text,
  "subject_id" uuid,
  "topic" text,
  "difficulty" integer DEFAULT 1,
  "source_type" text DEFAULT 'ORIGINAL'::text,
  "pyq_exam_id" uuid,
  "pyq_year" integer,
  "pyq_shift" text,
  "source_url" text,
  "status" text DEFAULT 'draft'::text,
  "created_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."resources" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "title" text NOT NULL,
  "description" text,
  "file_url" text NOT NULL,
  "storage_path" text,
  "file_kind" text DEFAULT 'PDF'::text NOT NULL,
  "subject" text,
  "exam_slug" text,
  "is_premium" boolean DEFAULT false NOT NULL,
  "status" text DEFAULT 'published'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "public"."site_settings" (
  "key" text NOT NULL,
  "value" jsonb NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."sources" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "url" text NOT NULL,
  "kind" text DEFAULT 'portal'::text,
  "exams" text[] DEFAULT '{}'::text[],
  "poll_minutes" integer DEFAULT 30,
  "enabled" boolean DEFAULT true,
  "last_checked_at" timestamp with time zone,
  "last_hash" text,
  "last_status" text,
  "created_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."subjects" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL,
  "name_en" text NOT NULL,
  "name_bn" text,
  "name_hi" text,
  "icon" text,
  "tagline_en" text,
  "sort" integer DEFAULT 0
);

CREATE TABLE "public"."syllabus_map" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "exam_id" uuid,
  "subject_id" uuid,
  "chapter_id" uuid,
  "weightage" integer,
  "requirement_key" text,
  "exam_slug" text,
  "subject_slug" text,
  "chapter_slug" text,
  "priority" text,
  "coverage" text DEFAULT 'partial'::text,
  "depth_note" text,
  "source_ref" text,
  "verification_status" text DEFAULT 'provisional'::text,
  "verified_on" date,
  "syllabus_version" text DEFAULT '2026-cycle'::text,
  "status" text DEFAULT 'draft'::text,
  "updated_by" uuid,
  "created_at" timestamp with time zone DEFAULT now(),
  "updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE "public"."test_questions" (
  "test_id" uuid NOT NULL,
  "question_id" uuid NOT NULL,
  "sort" integer DEFAULT 0
);

CREATE TABLE "public"."tests" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL,
  "title_en" text NOT NULL,
  "title_bn" text,
  "exam_id" uuid,
  "is_free" boolean DEFAULT true,
  "minutes" integer NOT NULL,
  "marks_per_q" numeric DEFAULT 1,
  "negative" numeric DEFAULT 0.25,
  "shuffle" boolean DEFAULT false,
  "status" text DEFAULT 'draft'::text,
  "created_at" timestamp with time zone DEFAULT now()
);

ALTER TABLE "jobs"."authority" ADD CONSTRAINT "authority_pkey" PRIMARY KEY (id);

ALTER TABLE "jobs"."authority_post" ADD CONSTRAINT "authority_post_pkey" PRIMARY KEY (authority_slug, post_slug);

ALTER TABLE "jobs"."department" ADD CONSTRAINT "department_pkey" PRIMARY KEY (id);

ALTER TABLE "jobs"."exam" ADD CONSTRAINT "exam_pkey" PRIMARY KEY (id);

ALTER TABLE "jobs"."exam_authority" ADD CONSTRAINT "exam_authority_pkey" PRIMARY KEY (exam_slug, authority_slug, role);

ALTER TABLE "jobs"."exam_post" ADD CONSTRAINT "exam_post_pkey" PRIMARY KEY (exam_slug, post_slug);

ALTER TABLE "jobs"."job_notices" ADD CONSTRAINT "job_notices_pkey" PRIMARY KEY (id);

ALTER TABLE "jobs"."job_sources" ADD CONSTRAINT "job_sources_pkey" PRIMARY KEY (host);

ALTER TABLE "jobs"."jobs_audit" ADD CONSTRAINT "jobs_audit_pkey" PRIMARY KEY (id);

ALTER TABLE "jobs"."jobs_live_version" ADD CONSTRAINT "jobs_live_version_pkey" PRIMARY KEY (id);

ALTER TABLE "jobs"."notice_vacancy" ADD CONSTRAINT "notice_vacancy_pkey" PRIMARY KEY (notice_slug, vacancy_slug);

ALTER TABLE "jobs"."post" ADD CONSTRAINT "post_pkey" PRIMARY KEY (id);

ALTER TABLE "jobs"."post_department" ADD CONSTRAINT "post_department_pkey" PRIMARY KEY (post_slug, department_slug);

ALTER TABLE "jobs"."register" ADD CONSTRAINT "register_pkey" PRIMARY KEY (key);

ALTER TABLE "jobs"."register_member" ADD CONSTRAINT "register_member_pkey" PRIMARY KEY (register_key, authority_slug);

ALTER TABLE "jobs"."vacancy" ADD CONSTRAINT "vacancy_pkey" PRIMARY KEY (id);

ALTER TABLE "jobs"."vacancy_post" ADD CONSTRAINT "vacancy_post_pkey" PRIMARY KEY (vacancy_slug, post_slug);

ALTER TABLE "jobs"."vacancy_supersedes" ADD CONSTRAINT "vacancy_supersedes_pkey" PRIMARY KEY (vacancy_slug, superseded_by);

ALTER TABLE "jobs"."watch_config" ADD CONSTRAINT "watch_config_pkey" PRIMARY KEY (authority_slug);

ALTER TABLE "public"."apexia_editorial_blueprint_upload_chunks" ADD CONSTRAINT "apexia_editorial_blueprint_upload_chunks_pkey" PRIMARY KEY (bundle_sha256, part_no);

ALTER TABLE "public"."apexia_editorial_blueprint_versions" ADD CONSTRAINT "apexia_editorial_blueprint_versions_pkey" PRIMARY KEY (bundle_sha256);

ALTER TABLE "public"."attempts" ADD CONSTRAINT "attempts_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."audit_logs" ADD CONSTRAINT "audit_logs_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."chapters" ADD CONSTRAINT "chapters_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."current_affairs" ADD CONSTRAINT "current_affairs_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."email_jobs" ADD CONSTRAINT "email_jobs_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."exam_families" ADD CONSTRAINT "exam_families_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."exams" ADD CONSTRAINT "exams_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."feed_items" ADD CONSTRAINT "feed_items_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."follows" ADD CONSTRAINT "follows_pkey" PRIMARY KEY (user_id, exam_id);

ALTER TABLE "public"."lesson_progress" ADD CONSTRAINT "lesson_progress_pkey" PRIMARY KEY (user_id, lesson_id);

ALTER TABLE "public"."lessons" ADD CONSTRAINT "lessons_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."mail_log" ADD CONSTRAINT "mail_log_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."notifications_posts" ADD CONSTRAINT "notifications_posts_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."plans" ADD CONSTRAINT "plans_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."profiles" ADD CONSTRAINT "profiles_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."push_log" ADD CONSTRAINT "push_log_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."push_subscriptions" ADD CONSTRAINT "push_subscriptions_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."questions" ADD CONSTRAINT "questions_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."resources" ADD CONSTRAINT "resources_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."site_settings" ADD CONSTRAINT "site_settings_pkey" PRIMARY KEY (key);

ALTER TABLE "public"."sources" ADD CONSTRAINT "sources_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."subjects" ADD CONSTRAINT "subjects_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."syllabus_map" ADD CONSTRAINT "syllabus_map_pkey" PRIMARY KEY (id);

ALTER TABLE "public"."test_questions" ADD CONSTRAINT "test_questions_pkey" PRIMARY KEY (test_id, question_id);

ALTER TABLE "public"."tests" ADD CONSTRAINT "tests_pkey" PRIMARY KEY (id);

ALTER TABLE "jobs"."authority" ADD CONSTRAINT "authority_corpus_id_key" UNIQUE (corpus_id);

ALTER TABLE "jobs"."authority" ADD CONSTRAINT "authority_host_key" UNIQUE (host);

ALTER TABLE "jobs"."authority" ADD CONSTRAINT "authority_slug_key" UNIQUE (slug);

ALTER TABLE "jobs"."department" ADD CONSTRAINT "department_corpus_id_key" UNIQUE (corpus_id);

ALTER TABLE "jobs"."department" ADD CONSTRAINT "department_slug_key" UNIQUE (slug);

ALTER TABLE "jobs"."exam" ADD CONSTRAINT "exam_corpus_id_key" UNIQUE (corpus_id);

ALTER TABLE "jobs"."exam" ADD CONSTRAINT "exam_slug_key" UNIQUE (slug);

ALTER TABLE "jobs"."job_notices" ADD CONSTRAINT "job_notices_host_item_key_key" UNIQUE (host, item_key);

ALTER TABLE "jobs"."post" ADD CONSTRAINT "post_corpus_id_key" UNIQUE (corpus_id);

ALTER TABLE "jobs"."post" ADD CONSTRAINT "post_slug_key" UNIQUE (slug);

ALTER TABLE "jobs"."vacancy" ADD CONSTRAINT "vacancy_corpus_id_key" UNIQUE (corpus_id);

ALTER TABLE "jobs"."vacancy" ADD CONSTRAINT "vacancy_slug_key" UNIQUE (slug);

ALTER TABLE "public"."chapters" ADD CONSTRAINT "chapters_subject_id_slug_key" UNIQUE (subject_id, slug);

ALTER TABLE "public"."exam_families" ADD CONSTRAINT "exam_families_slug_key" UNIQUE (slug);

ALTER TABLE "public"."exams" ADD CONSTRAINT "exams_slug_key" UNIQUE (slug);

ALTER TABLE "public"."feed_items" ADD CONSTRAINT "feed_items_dedup_key_key" UNIQUE (dedup_key);

ALTER TABLE "public"."lessons" ADD CONSTRAINT "lessons_chapter_id_slug_key" UNIQUE (chapter_id, slug);

ALTER TABLE "public"."mail_log" ADD CONSTRAINT "mail_log_ref_key_key" UNIQUE (ref_key);

ALTER TABLE "public"."notifications_posts" ADD CONSTRAINT "notifications_posts_slug_key" UNIQUE (slug);

ALTER TABLE "public"."push_log" ADD CONSTRAINT "push_log_ref_key_key" UNIQUE (ref_key);

ALTER TABLE "public"."push_subscriptions" ADD CONSTRAINT "push_subscriptions_endpoint_key" UNIQUE (endpoint);

ALTER TABLE "public"."subjects" ADD CONSTRAINT "subjects_slug_key" UNIQUE (slug);

ALTER TABLE "public"."syllabus_map" ADD CONSTRAINT "syllabus_map_exam_id_chapter_id_key" UNIQUE (exam_id, chapter_id);

ALTER TABLE "public"."tests" ADD CONSTRAINT "tests_slug_key" UNIQUE (slug);

ALTER TABLE "jobs"."authority" ADD CONSTRAINT "authority_origin_check" CHECK (origin = ANY (ARRAY['corpus'::text, 'named-no-URL'::text, 'added'::text, 'research-added'::text]));

ALTER TABLE "jobs"."authority" ADD CONSTRAINT "authority_roles_check" CHECK (cardinality(roles) >= 1);

ALTER TABLE "jobs"."authority" ADD CONSTRAINT "authority_status_check" CHECK (status = ANY (ARRAY['active'::text, 'declared'::text, 'legacy'::text, 'merger-pending'::text, 'retired'::text, 'dissolved'::text, 'unknown'::text]));

ALTER TABLE "jobs"."exam_authority" ADD CONSTRAINT "exam_authority_role_check" CHECK (role = ANY (ARRAY['conducting'::text, 'requiring'::text, 'advertising'::text, 'appointing'::text]));

ALTER TABLE "jobs"."job_notices" ADD CONSTRAINT "deadline_only_for_applications" CHECK (deadline IS NULL OR kind_family = 'application'::text);

ALTER TABLE "jobs"."job_notices" ADD CONSTRAINT "job_notices_kind_family_check" CHECK (kind_family IS NULL OR (kind_family = ANY (ARRAY['application'::text, 'modification'::text, 'cancellation'::text, 'outcome'::text, 'schedule'::text, 'information'::text])));

ALTER TABLE "jobs"."job_notices" ADD CONSTRAINT "job_notices_public_state_check" CHECK (public_state = ANY (ARRAY['open'::text, 'closing-soon'::text, 'closed'::text, 'upcoming'::text, 'cancelled'::text, 'result'::text, 'panel'::text, 'notice'::text]));

ALTER TABLE "jobs"."job_notices" ADD CONSTRAINT "job_notices_state_check" CHECK (state = ANY (ARRAY['published'::text, 'pending'::text, 'demoted'::text, 'archived'::text]));

ALTER TABLE "jobs"."job_sources" ADD CONSTRAINT "job_sources_cadence_check" CHECK (cadence = ANY (ARRAY['HOT'::text, 'WARM'::text, 'COOL'::text, 'COLD'::text, 'none'::text]));

ALTER TABLE "jobs"."job_sources" ADD CONSTRAINT "job_sources_confidence_check" CHECK (confidence IS NULL OR (confidence = ANY (ARRAY['A'::text, 'B'::text, 'C'::text])));

ALTER TABLE "jobs"."job_sources" ADD CONSTRAINT "job_sources_provenance_check" CHECK (provenance = ANY (ARRAY['corpus'::text, 'research-added'::text]));

ALTER TABLE "jobs"."jobs_live_version" ADD CONSTRAINT "single_row" CHECK (id = 1);

ALTER TABLE "jobs"."post" ADD CONSTRAINT "post_group_code_check" CHECK (group_code = ANY (ARRAY['A'::text, 'B'::text, 'C'::text, 'D'::text]));

ALTER TABLE "jobs"."vacancy_supersedes" ADD CONSTRAINT "vacancy_supersedes_check" CHECK (vacancy_slug <> superseded_by);

ALTER TABLE "jobs"."watch_config" ADD CONSTRAINT "watch_config_cadence_check" CHECK (cadence = ANY (ARRAY['HOT'::text, 'WARM'::text, 'COOL'::text, 'COLD'::text, 'none'::text]));

ALTER TABLE "public"."apexia_editorial_blueprint_upload_chunks" ADD CONSTRAINT "apexia_editorial_blueprint_upload_chunks_bundle_sha256_check" CHECK (bundle_sha256 ~ '^[0-9a-f]{64}$'::text);

ALTER TABLE "public"."apexia_editorial_blueprint_upload_chunks" ADD CONSTRAINT "apexia_editorial_blueprint_upload_chunks_part_no_check" CHECK (part_no >= 0);

ALTER TABLE "public"."apexia_editorial_blueprint_versions" ADD CONSTRAINT "apexia_editorial_blueprint_v_official_eligibility_verifie_check" CHECK (official_eligibility_verified = false);

ALTER TABLE "public"."apexia_editorial_blueprint_versions" ADD CONSTRAINT "apexia_editorial_blueprint_vers_official_pattern_verified_check" CHECK (official_pattern_verified = false);

ALTER TABLE "public"."apexia_editorial_blueprint_versions" ADD CONSTRAINT "apexia_editorial_blueprint_versions_bundle_sha256_check" CHECK (bundle_sha256 ~ '^[0-9a-f]{64}$'::text);

ALTER TABLE "public"."apexia_editorial_blueprint_versions" ADD CONSTRAINT "apexia_editorial_blueprint_versions_layer_status_check" CHECK (layer_status = 'POPULATED_EDITORIAL_BASELINE_V1'::text);

ALTER TABLE "public"."current_affairs" ADD CONSTRAINT "current_affairs_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]));

ALTER TABLE "public"."email_jobs" ADD CONSTRAINT "email_jobs_kind_check" CHECK (kind = ANY (ARRAY['instant'::text, 'digest'::text, 'weekly'::text]));

ALTER TABLE "public"."email_jobs" ADD CONSTRAINT "email_jobs_status_check" CHECK (status = ANY (ARRAY['queued'::text, 'sent'::text, 'failed'::text, 'skipped'::text]));

ALTER TABLE "public"."exams" ADD CONSTRAINT "exams_exam_type_check" CHECK (exam_type = ANY (ARRAY['FULL_PREP'::text, 'SCREENING_PREP'::text, 'INFO_ONLY'::text]));

ALTER TABLE "public"."exams" ADD CONSTRAINT "exams_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]));

ALTER TABLE "public"."feed_items" ADD CONSTRAINT "feed_items_item_type_check" CHECK (item_type = ANY (ARRAY['Notification'::text, 'Admit Card'::text, 'Answer Key'::text, 'Result'::text, 'Rule Change'::text, 'Syllabus'::text, 'Current Affairs'::text]));

ALTER TABLE "public"."feed_items" ADD CONSTRAINT "feed_items_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'ignored'::text, 'merged'::text, 'archived'::text]));

ALTER TABLE "public"."feed_items" ADD CONSTRAINT "feed_items_tier_check" CHECK (tier = ANY (ARRAY[0, 1, 2]));

ALTER TABLE "public"."lessons" ADD CONSTRAINT "lessons_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]));

ALTER TABLE "public"."mail_log" ADD CONSTRAINT "mail_log_kind_check" CHECK (kind = ANY (ARRAY['instant'::text, 'digest'::text, 'test'::text]));

ALTER TABLE "public"."notifications_posts" ADD CONSTRAINT "notifications_posts_feed_status_check" CHECK (feed_status = ANY (ARRAY['official'::text, 'reported'::text, 'auto'::text]));

ALTER TABLE "public"."notifications_posts" ADD CONSTRAINT "notifications_posts_highlight_level_check" CHECK (highlight_level = ANY (ARRAY['normal'::text, 'big'::text, 'mega'::text]));

ALTER TABLE "public"."notifications_posts" ADD CONSTRAINT "notifications_posts_post_type_check" CHECK (post_type = ANY (ARRAY['Notification'::text, 'Admit Card'::text, 'Answer Key'::text, 'Result'::text]));

ALTER TABLE "public"."notifications_posts" ADD CONSTRAINT "notifications_posts_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]));

ALTER TABLE "public"."profiles" ADD CONSTRAINT "profiles_email_pref_check" CHECK (email_pref = ANY (ARRAY['instant'::text, 'digest'::text, 'weekly'::text, 'none'::text]));

ALTER TABLE "public"."profiles" ADD CONSTRAINT "profiles_role_check" CHECK (role = ANY (ARRAY['student'::text, 'editor'::text, 'admin'::text, 'owner'::text]));

ALTER TABLE "public"."push_log" ADD CONSTRAINT "push_log_kind_check" CHECK (kind = ANY (ARRAY['news'::text, 'reengage'::text, 'deadline'::text, 'test'::text]));

ALTER TABLE "public"."questions" ADD CONSTRAINT "questions_answer_idx_check" CHECK (answer_idx >= 0 AND answer_idx <= 3);

ALTER TABLE "public"."questions" ADD CONSTRAINT "questions_difficulty_check" CHECK (difficulty >= 1 AND difficulty <= 3);

ALTER TABLE "public"."questions" ADD CONSTRAINT "questions_pyq_provenance" CHECK (source_type <> 'PYQ'::text OR pyq_exam_id IS NOT NULL AND pyq_year IS NOT NULL);

ALTER TABLE "public"."questions" ADD CONSTRAINT "questions_source_type_check" CHECK (source_type = ANY (ARRAY['ORIGINAL'::text, 'PYQ'::text]));

ALTER TABLE "public"."questions" ADD CONSTRAINT "questions_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]));

ALTER TABLE "public"."resources" ADD CONSTRAINT "resources_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text]));

ALTER TABLE "public"."sources" ADD CONSTRAINT "sources_kind_check" CHECK (kind = ANY (ARRAY['portal'::text, 'rss'::text, 'gazette'::text, 'press'::text]));

ALTER TABLE "public"."syllabus_map" ADD CONSTRAINT "syllabus_map_coverage_check" CHECK (coverage = ANY (ARRAY['full'::text, 'partial'::text, 'unique'::text, 'shared'::text]));

ALTER TABLE "public"."syllabus_map" ADD CONSTRAINT "syllabus_map_priority_check" CHECK (priority = ANY (ARRAY['must'::text, 'important'::text, 'advanced'::text]));

ALTER TABLE "public"."syllabus_map" ADD CONSTRAINT "syllabus_map_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text, 'superseded'::text]));

ALTER TABLE "public"."syllabus_map" ADD CONSTRAINT "syllabus_map_verification_status_check" CHECK (verification_status = ANY (ARRAY['verified'::text, 'provisional'::text, 'historical'::text]));

ALTER TABLE "public"."tests" ADD CONSTRAINT "tests_status_check" CHECK (status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]));

ALTER TABLE "jobs"."authority_post" ADD CONSTRAINT "authority_post_authority_slug_fkey" FOREIGN KEY (authority_slug) REFERENCES jobs.authority(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."authority_post" ADD CONSTRAINT "authority_post_post_slug_fkey" FOREIGN KEY (post_slug) REFERENCES jobs.post(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."department" ADD CONSTRAINT "department_parent_slug_fkey" FOREIGN KEY (parent_slug) REFERENCES jobs.department(slug) ON DELETE SET NULL;

ALTER TABLE "jobs"."exam_authority" ADD CONSTRAINT "exam_authority_authority_slug_fkey" FOREIGN KEY (authority_slug) REFERENCES jobs.authority(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."exam_authority" ADD CONSTRAINT "exam_authority_exam_slug_fkey" FOREIGN KEY (exam_slug) REFERENCES jobs.exam(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."exam_post" ADD CONSTRAINT "exam_post_exam_slug_fkey" FOREIGN KEY (exam_slug) REFERENCES jobs.exam(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."exam_post" ADD CONSTRAINT "exam_post_post_slug_fkey" FOREIGN KEY (post_slug) REFERENCES jobs.post(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."job_notices" ADD CONSTRAINT "job_notices_host_fkey" FOREIGN KEY (host) REFERENCES jobs.job_sources(host) ON DELETE CASCADE;

ALTER TABLE "jobs"."notice_vacancy" ADD CONSTRAINT "notice_vacancy_vacancy_slug_fkey" FOREIGN KEY (vacancy_slug) REFERENCES jobs.vacancy(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."post" ADD CONSTRAINT "post_department_slug_fkey" FOREIGN KEY (department_slug) REFERENCES jobs.department(slug) ON DELETE SET NULL;

ALTER TABLE "jobs"."post_department" ADD CONSTRAINT "post_department_department_slug_fkey" FOREIGN KEY (department_slug) REFERENCES jobs.department(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."post_department" ADD CONSTRAINT "post_department_post_slug_fkey" FOREIGN KEY (post_slug) REFERENCES jobs.post(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."register_member" ADD CONSTRAINT "register_member_authority_slug_fkey" FOREIGN KEY (authority_slug) REFERENCES jobs.authority(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."register_member" ADD CONSTRAINT "register_member_register_key_fkey" FOREIGN KEY (register_key) REFERENCES jobs.register(key) ON DELETE CASCADE;

ALTER TABLE "jobs"."vacancy" ADD CONSTRAINT "vacancy_authority_slug_fkey" FOREIGN KEY (authority_slug) REFERENCES jobs.authority(slug) ON DELETE RESTRICT;

ALTER TABLE "jobs"."vacancy_post" ADD CONSTRAINT "vacancy_post_post_slug_fkey" FOREIGN KEY (post_slug) REFERENCES jobs.post(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."vacancy_post" ADD CONSTRAINT "vacancy_post_vacancy_slug_fkey" FOREIGN KEY (vacancy_slug) REFERENCES jobs.vacancy(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."vacancy_supersedes" ADD CONSTRAINT "vacancy_supersedes_superseded_by_fkey" FOREIGN KEY (superseded_by) REFERENCES jobs.vacancy(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."vacancy_supersedes" ADD CONSTRAINT "vacancy_supersedes_vacancy_slug_fkey" FOREIGN KEY (vacancy_slug) REFERENCES jobs.vacancy(slug) ON DELETE CASCADE;

ALTER TABLE "jobs"."watch_config" ADD CONSTRAINT "watch_config_authority_slug_fkey" FOREIGN KEY (authority_slug) REFERENCES jobs.authority(slug) ON DELETE CASCADE;

ALTER TABLE "public"."attempts" ADD CONSTRAINT "attempts_test_id_fkey" FOREIGN KEY (test_id) REFERENCES tests(id);

ALTER TABLE "public"."attempts" ADD CONSTRAINT "attempts_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."chapters" ADD CONSTRAINT "chapters_subject_id_fkey" FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE;

ALTER TABLE "public"."email_jobs" ADD CONSTRAINT "email_jobs_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."exams" ADD CONSTRAINT "exams_family_id_fkey" FOREIGN KEY (family_id) REFERENCES exam_families(id);

ALTER TABLE "public"."feed_items" ADD CONSTRAINT "feed_items_source_id_fkey" FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE SET NULL;

ALTER TABLE "public"."follows" ADD CONSTRAINT "follows_exam_id_fkey" FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE;

ALTER TABLE "public"."follows" ADD CONSTRAINT "follows_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."lesson_progress" ADD CONSTRAINT "lesson_progress_lesson_id_fkey" FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE;

ALTER TABLE "public"."lesson_progress" ADD CONSTRAINT "lesson_progress_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."lessons" ADD CONSTRAINT "lessons_chapter_id_fkey" FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE;

ALTER TABLE "public"."notifications_posts" ADD CONSTRAINT "notifications_posts_exam_id_fkey" FOREIGN KEY (exam_id) REFERENCES exams(id);

ALTER TABLE "public"."profiles" ADD CONSTRAINT "profiles_id_fkey" FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."questions" ADD CONSTRAINT "questions_pyq_exam_id_fkey" FOREIGN KEY (pyq_exam_id) REFERENCES exams(id);

ALTER TABLE "public"."questions" ADD CONSTRAINT "questions_subject_id_fkey" FOREIGN KEY (subject_id) REFERENCES subjects(id);

ALTER TABLE "public"."syllabus_map" ADD CONSTRAINT "syllabus_map_chapter_id_fkey" FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE;

ALTER TABLE "public"."syllabus_map" ADD CONSTRAINT "syllabus_map_exam_id_fkey" FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE;

ALTER TABLE "public"."syllabus_map" ADD CONSTRAINT "syllabus_map_subject_id_fkey" FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE;

ALTER TABLE "public"."test_questions" ADD CONSTRAINT "test_questions_question_id_fkey" FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE;

ALTER TABLE "public"."test_questions" ADD CONSTRAINT "test_questions_test_id_fkey" FOREIGN KEY (test_id) REFERENCES tests(id) ON DELETE CASCADE;

ALTER TABLE "public"."tests" ADD CONSTRAINT "tests_exam_id_fkey" FOREIGN KEY (exam_id) REFERENCES exams(id);

CREATE INDEX authority_host_idx ON jobs.authority USING btree (host);

CREATE INDEX authority_roles_idx ON jobs.authority USING gin (roles);

CREATE INDEX exam_authority_slugs_idx ON jobs.exam USING gin (authority_slugs);

CREATE INDEX job_notices_deadline_idx ON jobs.job_notices USING btree (public_state, deadline);

CREATE INDEX job_notices_host_idx ON jobs.job_notices USING btree (host, first_seen DESC);

CREATE INDEX job_notices_kind_idx ON jobs.job_notices USING btree (kind);

CREATE INDEX job_notices_live_idx ON jobs.job_notices USING btree (state, end_date DESC NULLS LAST);

CREATE INDEX job_notices_parent_idx ON jobs.job_notices USING btree (parent_key);

CREATE INDEX job_notices_source_idx ON jobs.job_sources USING btree (diag_conclusion);

CREATE INDEX vacancy_authority_idx ON jobs.vacancy USING btree (authority_slug);

CREATE INDEX vacancy_deadline_idx ON jobs.vacancy USING btree (deadline DESC NULLS LAST);

CREATE INDEX idx_feed_route ON public.feed_items USING btree (status, tier, priority_score DESC, created_at DESC);

CREATE INDEX idx_notices_live ON public.notifications_posts USING btree (status, apply_last, exam_date, published_date DESC);

CREATE INDEX syllabus_map_chapter_idx ON public.syllabus_map USING btree (subject_slug, chapter_slug);

CREATE INDEX syllabus_map_exam_status_idx ON public.syllabus_map USING btree (exam_slug, status);

CREATE UNIQUE INDEX syllabus_map_exam_subject_chapter_uidx ON public.syllabus_map USING btree (exam_slug, subject_slug, chapter_slug) WHERE (exam_slug IS NOT NULL);

CREATE UNIQUE INDEX syllabus_map_requirement_key_uidx ON public.syllabus_map USING btree (requirement_key) WHERE (requirement_key IS NOT NULL);

ALTER SEQUENCE "jobs"."authority_id_seq" OWNED BY "jobs"."authority"."id";

ALTER SEQUENCE "jobs"."department_id_seq" OWNED BY "jobs"."department"."id";

ALTER SEQUENCE "jobs"."exam_id_seq" OWNED BY "jobs"."exam"."id";

ALTER SEQUENCE "jobs"."job_notices_id_seq" OWNED BY "jobs"."job_notices"."id";

ALTER SEQUENCE "jobs"."jobs_audit_id_seq" OWNED BY "jobs"."jobs_audit"."id";

ALTER SEQUENCE "jobs"."post_id_seq" OWNED BY "jobs"."post"."id";

ALTER SEQUENCE "jobs"."vacancy_id_seq" OWNED BY "jobs"."vacancy"."id";

CREATE OR REPLACE FUNCTION jobs.bump_live_version()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
begin
    update jobs.jobs_live_version
       set version = version + 1, updated_at = now()
     where id = 1;
    return null;
end;
$function$;

CREATE OR REPLACE FUNCTION jobs.search(q text)
 RETURNS TABLE(kind text, slug text, title text, subtitle text, url text, rank real)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'jobs', 'pg_temp'
AS $function$
  with needle as (select '%' || lower(coalesce(q, '')) || '%' as n),
  a as (
    select 'authority'::text as kind, au.slug, au.name as title,
           coalesce(au.category, '') || ' · ' || coalesce(au.host, 'listed body') as subtitle,
           coalesce('https://' || au.host, '') as url,
           (case when lower(au.name) like (select n from needle) then 1.0 else 0.0 end
            + case when lower(coalesce(au.host,'')) like (select n from needle) then 0.5 else 0.0 end)::real as rank
    from jobs.authority au
    where lower(au.name) like (select n from needle) or lower(coalesce(au.host,'')) like (select n from needle)
  ),
  ex as (
    select 'exam'::text, x.slug, x.name, coalesce(array_to_string(x.authority_slugs, ', '), ''), '', 1.0::real
    from jobs.exam x where lower(x.name) like (select n from needle)
  ),
  po as (
    select 'post'::text, y.slug, y.name, coalesce(y.group_code, ''), '', 0.9::real
    from jobs.post y where lower(y.name) like (select n from needle)
  ),
  no as (
    select 'notice'::text, jn.item_key as slug, jn.title,
           coalesce(jn.host, '') || coalesce(' · ' || jn.kind, '') as subtitle,
           coalesce(jn.href, '') as url, 0.8::real
    from jobs.job_notices jn
    where jn.state = 'published' and lower(jn.title) like (select n from needle)
  )
  select * from (select * from a union all select * from ex union all select * from po union all select * from no) r
  order by rank desc, title asc limit 40
$function$;

CREATE OR REPLACE FUNCTION public.apexia_current_profile_role()
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
 SELECT role FROM public.profiles WHERE id = auth.uid()
$function$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  insert into public.profiles (id, name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)), 'student')
  on conflict (id) do nothing;
  return new;
end $function$;

CREATE OR REPLACE FUNCTION public.is_owner_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
 SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'owner')
$function$;

CREATE OR REPLACE FUNCTION public.mail_sent_today()
 RETURNS integer
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select count(*)::int from public.mail_log
  where status = 'sent' and created_at >= date_trunc('day', now());
$function$;

CREATE OR REPLACE FUNCTION public.prevent_profile_role_escalation()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  request_role text := current_setting('role', true);
  trusted boolean := request_role IN ('service_role', 'postgres', 'supabase_admin')
    OR (coalesce(request_role,'none') IN ('none','') AND session_user IN ('postgres','supabase_admin'));
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NOT trusted AND (NEW.role IS DISTINCT FROM 'student') THEN
      RAISE EXCEPTION 'permission denied: authenticated users cannot assign privileged roles' USING ERRCODE = '42501';
    END IF;
  ELSIF NOT trusted AND NEW.role IS DISTINCT FROM OLD.role THEN
    RAISE EXCEPTION 'permission denied: authenticated users cannot modify their own role' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.push_sub_count()
 RETURNS integer
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select count(*)::int from public.push_subscriptions where alerts;
$function$;

CREATE OR REPLACE FUNCTION public.touch_syllabus_map()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$ begin new.updated_at = now(); return new; end $function$;

CREATE VIEW "jobs"."authority_public" AS SELECT slug,
    name,
    name_bn,
    host,
    category,
    roles,
    public_label,
    status,
    origin,
    contact,
    notes,
    source_url
   FROM jobs.authority a
  WHERE status <> 'retired'::text OR host IS NOT NULL;

CREATE VIEW "jobs"."exam_public" AS SELECT slug,
    name,
    name_bn,
    authority_slugs,
    stages,
    subjects,
    posts_covered,
    source_url
   FROM jobs.exam e;

CREATE VIEW "jobs"."notice_public" AS SELECT host,
    item_key,
    kind,
    title,
    memo,
    href,
    start_date,
    end_date,
    deadline,
    public_state,
    authority_slug
   FROM jobs.job_notices n
  WHERE state = 'published'::text;

CREATE VIEW "jobs"."post_public" AS SELECT slug,
    name,
    name_bn,
    group_code,
    department_slug,
    source_url
   FROM jobs.post p;

CREATE VIEW "jobs"."register_public" AS SELECT r.key,
    r.title,
    r.total,
    r.named,
    COALESCE(array_agg(m.authority_slug ORDER BY m.ordinal) FILTER (WHERE m.authority_slug IS NOT NULL), '{}'::text[]) AS members
   FROM jobs.register r
     LEFT JOIN jobs.register_member m ON m.register_key = r.key
  GROUP BY r.key, r.title, r.total, r.named;

CREATE VIEW "jobs"."source_public" AS SELECT slug,
    name,
    host,
    category,
    cadence,
    status,
    public_label,
    watch_urls,
    parser
   FROM jobs.job_sources s
  WHERE enabled;

CREATE VIEW "jobs"."vacancy_public" AS SELECT slug,
    title,
    authority_slug,
    posts,
    notice_ref,
    posted_on,
    deadline,
    selection_method,
    source_url
   FROM jobs.vacancy v;

CREATE VIEW "jobs"."watch_public" AS SELECT authority_slug,
    host,
    cadence,
    listing_url,
    parser_family,
    methods,
    tls_profile,
    deep_links,
    district_path
   FROM jobs.watch_config w
  WHERE enabled;

ALTER TABLE "jobs"."authority" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."authority_post" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."department" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."exam" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."exam_authority" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."exam_post" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."job_notices" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."job_sources" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."jobs_audit" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."jobs_live_version" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."notice_vacancy" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."post" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."post_department" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."register" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."register_member" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."vacancy" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."vacancy_post" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."vacancy_supersedes" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "jobs"."watch_config" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."apexia_editorial_blueprint_upload_chunks" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."apexia_editorial_blueprint_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."attempts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."audit_logs" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."chapters" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."current_affairs" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."email_jobs" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."exam_families" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."exams" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."feed_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."follows" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."lesson_progress" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."lessons" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."mail_log" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."notifications_posts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."plans" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."profiles" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."push_log" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."push_subscriptions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."questions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."resources" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."site_settings" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."sources" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."subjects" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."syllabus_map" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."test_questions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."tests" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public reads published notices" ON "jobs"."job_notices" AS PERMISSIVE FOR SELECT TO "anon", "authenticated" USING ((state = 'published'::text));

CREATE POLICY "public reads the source register" ON "jobs"."job_sources" AS PERMISSIVE FOR SELECT TO "anon", "authenticated" USING (true);

CREATE POLICY "public reads the live version" ON "jobs"."jobs_live_version" AS PERMISSIVE FOR SELECT TO "anon", "authenticated" USING (true);

CREATE POLICY "public read editorial blueprint" ON "public"."apexia_editorial_blueprint_versions" AS PERMISSIVE FOR SELECT TO "anon", "authenticated" USING (((layer_status = 'POPULATED_EDITORIAL_BASELINE_V1'::text) AND (official_eligibility_verified = false) AND (official_pattern_verified = false)));

CREATE POLICY "own attempts" ON "public"."attempts" AS PERMISSIVE FOR ALL TO PUBLIC USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "owner audit insert" ON "public"."audit_logs" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_owner_admin());

CREATE POLICY "owner audit read" ON "public"."audit_logs" AS PERMISSIVE FOR SELECT TO PUBLIC USING (is_owner_admin());

CREATE POLICY "owner write chapters" ON "public"."chapters" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read chapters" ON "public"."chapters" AS PERMISSIVE FOR SELECT TO PUBLIC USING (true);

CREATE POLICY "owner write ca" ON "public"."current_affairs" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read published ca" ON "public"."current_affairs" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((status = 'published'::text));

CREATE POLICY "email_jobs_owner_all" ON "public"."email_jobs" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "owner write exam_families" ON "public"."exam_families" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read families" ON "public"."exam_families" AS PERMISSIVE FOR SELECT TO PUBLIC USING (true);

CREATE POLICY "owner write exams" ON "public"."exams" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read published exams" ON "public"."exams" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((status = 'published'::text));

CREATE POLICY "feed_items_owner_all" ON "public"."feed_items" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "feed_items_public_read" ON "public"."feed_items" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((status = 'published'::text));

CREATE POLICY "own follows" ON "public"."follows" AS PERMISSIVE FOR ALL TO PUBLIC USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "own progress" ON "public"."lesson_progress" AS PERMISSIVE FOR ALL TO PUBLIC USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "owner write lessons" ON "public"."lessons" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read published lessons" ON "public"."lessons" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((status = 'published'::text));

CREATE POLICY "owner write notices" ON "public"."notifications_posts" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read published notices" ON "public"."notifications_posts" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((status = 'published'::text));

CREATE POLICY "owner write plans" ON "public"."plans" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read plans" ON "public"."plans" AS PERMISSIVE FOR SELECT TO PUBLIC USING (true);

CREATE POLICY "apexia own profile delete" ON "public"."profiles" AS PERMISSIVE FOR DELETE TO "authenticated" USING ((auth.uid() = id));

CREATE POLICY "apexia own profile insert" ON "public"."profiles" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK (((auth.uid() = id) AND (role = 'student'::text)));

CREATE POLICY "apexia own profile read" ON "public"."profiles" AS PERMISSIVE FOR SELECT TO "authenticated" USING ((auth.uid() = id));

CREATE POLICY "apexia own profile update" ON "public"."profiles" AS PERMISSIVE FOR UPDATE TO "authenticated" USING ((auth.uid() = id)) WITH CHECK (((auth.uid() = id) AND (NOT (role IS DISTINCT FROM apexia_current_profile_role()))));

CREATE POLICY "owner reads all profiles" ON "public"."profiles" AS PERMISSIVE FOR SELECT TO PUBLIC USING (is_owner_admin());

CREATE POLICY "owner write questions" ON "public"."questions" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read published questions" ON "public"."questions" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((status = 'published'::text));

CREATE POLICY "resources_owner_write" ON "public"."resources" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "resources_public_read" ON "public"."resources" AS PERMISSIVE FOR SELECT TO PUBLIC USING (((status = 'published'::text) OR is_owner_admin()));

CREATE POLICY "owner write settings" ON "public"."site_settings" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read settings" ON "public"."site_settings" AS PERMISSIVE FOR SELECT TO PUBLIC USING (true);

CREATE POLICY "sources_owner_all" ON "public"."sources" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "owner write subjects" ON "public"."subjects" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read subjects" ON "public"."subjects" AS PERMISSIVE FOR SELECT TO PUBLIC USING (true);

CREATE POLICY "owner write syllabus_map" ON "public"."syllabus_map" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read published syllabus_map" ON "public"."syllabus_map" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((status = 'published'::text));

CREATE POLICY "owner write test_questions" ON "public"."test_questions" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "owner write tests" ON "public"."tests" AS PERMISSIVE FOR ALL TO PUBLIC USING (is_owner_admin()) WITH CHECK (is_owner_admin());

CREATE POLICY "public read published tests" ON "public"."tests" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((status = 'published'::text));

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

CREATE TRIGGER trg_job_notices_version AFTER INSERT OR DELETE OR UPDATE ON jobs.job_notices FOR EACH STATEMENT EXECUTE FUNCTION jobs.bump_live_version();

CREATE TRIGGER trg_prevent_profile_role_escalation BEFORE INSERT OR UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION prevent_profile_role_escalation();

CREATE TRIGGER syllabus_map_touch BEFORE UPDATE ON syllabus_map FOR EACH ROW EXECUTE FUNCTION touch_syllabus_map();

GRANT USAGE ON SCHEMA "jobs" TO "anon";

GRANT USAGE ON SCHEMA "jobs" TO "authenticated";

GRANT USAGE ON SCHEMA "jobs" TO "service_role";

GRANT USAGE ON SCHEMA "public" TO PUBLIC;

GRANT USAGE ON SCHEMA "public" TO "anon";

GRANT USAGE ON SCHEMA "public" TO "authenticated";

GRANT USAGE ON SCHEMA "public" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."authority" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."authority_post" TO "service_role";

GRANT SELECT ON TABLE "jobs"."authority_public" TO "anon";

GRANT SELECT ON TABLE "jobs"."authority_public" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."authority_public" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."department" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."exam" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."exam_authority" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."exam_post" TO "service_role";

GRANT SELECT ON TABLE "jobs"."exam_public" TO "anon";

GRANT SELECT ON TABLE "jobs"."exam_public" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."exam_public" TO "service_role";

GRANT SELECT ON TABLE "jobs"."job_notices" TO "anon";

GRANT SELECT ON TABLE "jobs"."job_notices" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."job_notices" TO "service_role";

GRANT SELECT ON TABLE "jobs"."job_sources" TO "anon";

GRANT SELECT ON TABLE "jobs"."job_sources" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."job_sources" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."jobs_audit" TO "service_role";

GRANT SELECT ON TABLE "jobs"."jobs_live_version" TO "anon";

GRANT SELECT ON TABLE "jobs"."jobs_live_version" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."jobs_live_version" TO "service_role";

GRANT SELECT ON TABLE "jobs"."notice_public" TO "anon";

GRANT SELECT ON TABLE "jobs"."notice_public" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."notice_public" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."notice_vacancy" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."post" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."post_department" TO "service_role";

GRANT SELECT ON TABLE "jobs"."post_public" TO "anon";

GRANT SELECT ON TABLE "jobs"."post_public" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."post_public" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."register" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."register_member" TO "service_role";

GRANT SELECT ON TABLE "jobs"."register_public" TO "anon";

GRANT SELECT ON TABLE "jobs"."register_public" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."register_public" TO "service_role";

GRANT SELECT ON TABLE "jobs"."source_public" TO "anon";

GRANT SELECT ON TABLE "jobs"."source_public" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."source_public" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."vacancy" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."vacancy_post" TO "service_role";

GRANT SELECT ON TABLE "jobs"."vacancy_public" TO "anon";

GRANT SELECT ON TABLE "jobs"."vacancy_public" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."vacancy_public" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."vacancy_supersedes" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."watch_config" TO "service_role";

GRANT SELECT ON TABLE "jobs"."watch_public" TO "anon";

GRANT SELECT ON TABLE "jobs"."watch_public" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "jobs"."watch_public" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."apexia_editorial_blueprint_upload_chunks" TO "service_role";

GRANT SELECT ON TABLE "public"."apexia_editorial_blueprint_versions" TO "anon";

GRANT SELECT ON TABLE "public"."apexia_editorial_blueprint_versions" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."apexia_editorial_blueprint_versions" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."attempts" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."attempts" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."attempts" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."audit_logs" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."audit_logs" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."audit_logs" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."chapters" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."chapters" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."chapters" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."current_affairs" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."current_affairs" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."current_affairs" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."email_jobs" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."email_jobs" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."email_jobs" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."exam_families" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."exam_families" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."exam_families" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."exams" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."exams" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."exams" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."feed_items" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."feed_items" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."feed_items" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."follows" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."follows" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."follows" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."lesson_progress" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."lesson_progress" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."lesson_progress" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."lessons" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."lessons" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."lessons" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."mail_log" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."mail_log" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."mail_log" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."notifications_posts" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."notifications_posts" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."notifications_posts" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."plans" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."plans" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."plans" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profiles" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profiles" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profiles" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."push_log" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."push_log" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."push_log" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."push_subscriptions" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."push_subscriptions" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."push_subscriptions" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."questions" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."questions" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."questions" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."resources" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."resources" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."resources" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."site_settings" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."site_settings" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."site_settings" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."sources" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."sources" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."sources" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."subjects" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."subjects" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."subjects" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."syllabus_map" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."syllabus_map" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."syllabus_map" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."test_questions" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."test_questions" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."test_questions" TO "service_role";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."tests" TO "anon";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."tests" TO "authenticated";

GRANT DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."tests" TO "service_role";

GRANT SELECT, UPDATE, USAGE ON SEQUENCE "jobs"."authority_id_seq" TO "service_role";

GRANT SELECT, UPDATE, USAGE ON SEQUENCE "jobs"."department_id_seq" TO "service_role";

GRANT SELECT, UPDATE, USAGE ON SEQUENCE "jobs"."exam_id_seq" TO "service_role";

GRANT SELECT, USAGE ON SEQUENCE "jobs"."job_notices_id_seq" TO "authenticated";

GRANT SELECT, UPDATE, USAGE ON SEQUENCE "jobs"."job_notices_id_seq" TO "service_role";

GRANT SELECT, USAGE ON SEQUENCE "jobs"."jobs_audit_id_seq" TO "authenticated";

GRANT SELECT, UPDATE, USAGE ON SEQUENCE "jobs"."jobs_audit_id_seq" TO "service_role";

GRANT SELECT, UPDATE, USAGE ON SEQUENCE "jobs"."post_id_seq" TO "service_role";

GRANT SELECT, UPDATE, USAGE ON SEQUENCE "jobs"."vacancy_id_seq" TO "service_role";

REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM PUBLIC, anon, authenticated, service_role;

REVOKE ALL ON ALL FUNCTIONS IN SCHEMA jobs FROM PUBLIC, anon, authenticated, service_role;

GRANT EXECUTE ON FUNCTION "jobs"."bump_live_version"() TO PUBLIC;

GRANT EXECUTE ON FUNCTION "jobs"."search"(q text) TO "anon";

GRANT EXECUTE ON FUNCTION "jobs"."search"(q text) TO "authenticated";

GRANT EXECUTE ON FUNCTION "public"."apexia_current_profile_role"() TO "anon";

GRANT EXECUTE ON FUNCTION "public"."apexia_current_profile_role"() TO "authenticated";

GRANT EXECUTE ON FUNCTION "public"."apexia_current_profile_role"() TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."handle_new_user"() TO PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."handle_new_user"() TO "anon";

GRANT EXECUTE ON FUNCTION "public"."handle_new_user"() TO "authenticated";

GRANT EXECUTE ON FUNCTION "public"."handle_new_user"() TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."is_owner_admin"() TO PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."is_owner_admin"() TO "anon";

GRANT EXECUTE ON FUNCTION "public"."is_owner_admin"() TO "authenticated";

GRANT EXECUTE ON FUNCTION "public"."is_owner_admin"() TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."mail_sent_today"() TO PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."mail_sent_today"() TO "anon";

GRANT EXECUTE ON FUNCTION "public"."mail_sent_today"() TO "authenticated";

GRANT EXECUTE ON FUNCTION "public"."mail_sent_today"() TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."prevent_profile_role_escalation"() TO "anon";

GRANT EXECUTE ON FUNCTION "public"."prevent_profile_role_escalation"() TO "authenticated";

GRANT EXECUTE ON FUNCTION "public"."prevent_profile_role_escalation"() TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."push_sub_count"() TO PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."push_sub_count"() TO "anon";

GRANT EXECUTE ON FUNCTION "public"."push_sub_count"() TO "authenticated";

GRANT EXECUTE ON FUNCTION "public"."push_sub_count"() TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."touch_syllabus_map"() TO PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."touch_syllabus_map"() TO "anon";

GRANT EXECUTE ON FUNCTION "public"."touch_syllabus_map"() TO "authenticated";

GRANT EXECUTE ON FUNCTION "public"."touch_syllabus_map"() TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT SELECT ON SEQUENCES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT UPDATE ON SEQUENCES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT USAGE ON SEQUENCES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT DELETE ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT INSERT ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT MAINTAIN ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT REFERENCES ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT SELECT ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT TRIGGER ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT TRUNCATE ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "jobs" GRANT UPDATE ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT DELETE ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT INSERT ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT SELECT ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT UPDATE ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT DELETE ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT INSERT ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT SELECT ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT UPDATE ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT DELETE ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT INSERT ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT SELECT ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA "public" GRANT UPDATE ON TABLES TO "service_role";

