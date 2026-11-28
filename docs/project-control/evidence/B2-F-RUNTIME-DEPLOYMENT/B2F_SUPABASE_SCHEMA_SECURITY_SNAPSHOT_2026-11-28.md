# B2-F — Supabase deployed schema and security dependency snapshot

**Captured:** 2026-11-28 (Session 64)  
**Method:** Supabase MCP read-only metadata and PostgreSQL catalog queries against the existing project.  
**Database writes:** None. No DDL, DML, grants, revokes, policies, Auth changes, extension changes, migrations, or configuration changes.  
**Scope:** All base tables in `public` and `jobs`, plus indexes, policies, views, SECURITY DEFINER functions, and non-internal triggers.  
**Provenance caveat:** This is a live catalog snapshot, not a historical migration chain or proof of the original authoring process.

## Inventory

- 46 base tables: 27 in `public`, 19 in `jobs`.
- 87 indexes in the two schemas.
- 45 RLS policies.
- 8 views.
- 9 SECURITY DEFINER / flagged-path functions.
- 3 non-internal triggers.
- All 46 base tables reported RLS enabled by Supabase table metadata.
- Supabase migration inventory remains empty (verified separately).

## Base table definitions

### `public.exam_families`

- Rows reported by metadata: 8
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `slug` | `text` | NO |  |  |
| `title_en` | `text` | NO |  |  |
| `title_bn` | `text` | YES |  |  |
| `title_hi` | `text` | YES |  |  |
| `icon` | `text` | YES |  |  |
| `sort` | `integer` | YES | 0 |  |
| `created_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

Foreign keys:
- `exams_family_id_fkey`: (family_id) → `public.exam_families` (id)

### `public.exams`

- Rows reported by metadata: 43
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `slug` | `text` | NO |  |  |
| `family_id` | `uuid` | YES |  |  |
| `name_en` | `text` | NO |  |  |
| `name_bn` | `text` | YES |  |  |
| `name_hi` | `text` | YES |  |  |
| `body` | `text` | YES |  |  |
| `qualification` | `text` | YES |  |  |
| `exam_type` | `text` | YES | 'FULL_PREP'::text | exam_type = ANY (ARRAY['FULL_PREP'::text, 'SCREENING_PREP'::text, 'INFO_ONLY'::text]) |
| `in_short_en` | `text` | YES |  |  |
| `in_short_bn` | `text` | YES |  |  |
| `in_short_hi` | `text` | YES |  |  |
| `status` | `text` | YES | 'draft'::text | status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]) |
| `source_url` | `text` | YES |  |  |
| `notification_no` | `text` | YES |  |  |
| `published_date` | `date` | YES |  |  |
| `last_verified_at` | `date` | YES |  |  |
| `verified_by` | `text` | YES |  |  |
| `created_at` | `timestamp with time zone` | YES | now() |  |
| `updated_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

Foreign keys:
- `follows_exam_id_fkey`: (exam_id) → `public.exams` (id)
- `exams_family_id_fkey`: (family_id) → `public.exam_families` (id)
- `syllabus_map_exam_id_fkey`: (exam_id) → `public.exams` (id)
- `questions_pyq_exam_id_fkey`: (pyq_exam_id) → `public.exams` (id)
- `tests_exam_id_fkey`: (exam_id) → `public.exams` (id)
- `notifications_posts_exam_id_fkey`: (exam_id) → `public.exams` (id)

### `public.subjects`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `slug` | `text` | NO |  |  |
| `name_en` | `text` | NO |  |  |
| `name_bn` | `text` | YES |  |  |
| `name_hi` | `text` | YES |  |  |
| `icon` | `text` | YES |  |  |
| `tagline_en` | `text` | YES |  |  |
| `sort` | `integer` | YES | 0 |  |

- Primary key: `id`

Foreign keys:
- `syllabus_map_subject_id_fkey`: (subject_id) → `public.subjects` (id)
- `questions_subject_id_fkey`: (subject_id) → `public.subjects` (id)
- `chapters_subject_id_fkey`: (subject_id) → `public.subjects` (id)

### `public.chapters`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `slug` | `text` | NO |  |  |
| `subject_id` | `uuid` | YES |  |  |
| `title_en` | `text` | NO |  |  |
| `title_bn` | `text` | YES |  |  |
| `title_hi` | `text` | YES |  |  |
| `sort` | `integer` | YES | 0 |  |

- Primary key: `id`

Foreign keys:
- `chapters_subject_id_fkey`: (subject_id) → `public.subjects` (id)
- `syllabus_map_chapter_id_fkey`: (chapter_id) → `public.chapters` (id)
- `lessons_chapter_id_fkey`: (chapter_id) → `public.chapters` (id)

### `public.lessons`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `slug` | `text` | NO |  |  |
| `chapter_id` | `uuid` | YES |  |  |
| `title_en` | `text` | NO |  |  |
| `title_bn` | `text` | YES |  |  |
| `title_hi` | `text` | YES |  |  |
| `in_short_en` | `text` | YES |  |  |
| `in_short_bn` | `text` | YES |  |  |
| `in_short_hi` | `text` | YES |  |  |
| `body_en` | `text` | YES |  |  |
| `body_bn` | `text` | YES |  |  |
| `body_hi` | `text` | YES |  |  |
| `is_free` | `boolean` | YES | true |  |
| `mins` | `integer` | YES | 10 |  |
| `sort` | `integer` | YES | 0 |  |
| `status` | `text` | YES | 'draft'::text | status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]) |
| `created_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

Foreign keys:
- `lessons_chapter_id_fkey`: (chapter_id) → `public.chapters` (id)
- `lesson_progress_lesson_id_fkey`: (lesson_id) → `public.lessons` (id)

### `public.syllabus_map`

- Rows reported by metadata: 6015
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `exam_id` | `uuid` | YES |  |  |
| `subject_id` | `uuid` | YES |  |  |
| `chapter_id` | `uuid` | YES |  |  |
| `weightage` | `integer` | YES |  |  |
| `requirement_key` | `text` | YES |  |  |
| `exam_slug` | `text` | YES |  |  |
| `subject_slug` | `text` | YES |  |  |
| `chapter_slug` | `text` | YES |  |  |
| `priority` | `text` | YES |  | priority = ANY (ARRAY['must'::text, 'important'::text, 'advanced'::text]) |
| `coverage` | `text` | YES | 'partial'::text | coverage = ANY (ARRAY['full'::text, 'partial'::text, 'unique'::text, 'shared'::text]) |
| `depth_note` | `text` | YES |  |  |
| `source_ref` | `text` | YES |  |  |
| `verification_status` | `text` | YES | 'provisional'::text | verification_status = ANY (ARRAY['verified'::text, 'provisional'::text, 'historical'::text]) |
| `verified_on` | `date` | YES |  |  |
| `syllabus_version` | `text` | YES | '2026-cycle'::text |  |
| `status` | `text` | YES | 'draft'::text | status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text, 'superseded'::text]) |
| `updated_by` | `uuid` | YES |  |  |
| `created_at` | `timestamp with time zone` | YES | now() |  |
| `updated_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

Foreign keys:
- `syllabus_map_chapter_id_fkey`: (chapter_id) → `public.chapters` (id)
- `syllabus_map_exam_id_fkey`: (exam_id) → `public.exams` (id)
- `syllabus_map_subject_id_fkey`: (subject_id) → `public.subjects` (id)

### `public.questions`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `q_en` | `text` | NO |  |  |
| `q_bn` | `text` | YES |  |  |
| `q_hi` | `text` | YES |  |  |
| `options_en` | `jsonb` | NO |  |  |
| `options_bn` | `jsonb` | YES |  |  |
| `options_hi` | `jsonb` | YES |  |  |
| `answer_idx` | `integer` | NO |  | answer_idx >= 0 AND answer_idx <= 3 |
| `why_en` | `text` | NO |  |  |
| `why_bn` | `text` | YES |  |  |
| `why_hi` | `text` | YES |  |  |
| `subject_id` | `uuid` | YES |  |  |
| `topic` | `text` | YES |  |  |
| `difficulty` | `integer` | YES | 1 | difficulty >= 1 AND difficulty <= 3 |
| `source_type` | `text` | YES | 'ORIGINAL'::text | source_type = ANY (ARRAY['ORIGINAL'::text, 'PYQ'::text]) |
| `pyq_exam_id` | `uuid` | YES |  |  |
| `pyq_year` | `integer` | YES |  |  |
| `pyq_shift` | `text` | YES |  |  |
| `source_url` | `text` | YES |  |  |
| `status` | `text` | YES | 'draft'::text | status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]) |
| `created_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

Foreign keys:
- `questions_subject_id_fkey`: (subject_id) → `public.subjects` (id)
- `questions_pyq_exam_id_fkey`: (pyq_exam_id) → `public.exams` (id)
- `test_questions_question_id_fkey`: (question_id) → `public.questions` (id)

### `public.tests`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `slug` | `text` | NO |  |  |
| `title_en` | `text` | NO |  |  |
| `title_bn` | `text` | YES |  |  |
| `exam_id` | `uuid` | YES |  |  |
| `is_free` | `boolean` | YES | true |  |
| `minutes` | `integer` | NO |  |  |
| `marks_per_q` | `numeric` | YES | 1 |  |
| `negative` | `numeric` | YES | 0.25 |  |
| `shuffle` | `boolean` | YES | false |  |
| `status` | `text` | YES | 'draft'::text | status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]) |
| `created_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

Foreign keys:
- `test_questions_test_id_fkey`: (test_id) → `public.tests` (id)
- `attempts_test_id_fkey`: (test_id) → `public.tests` (id)
- `tests_exam_id_fkey`: (exam_id) → `public.exams` (id)

### `public.test_questions`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `test_id` | `uuid` | NO |  |  |
| `question_id` | `uuid` | NO |  |  |
| `sort` | `integer` | YES | 0 |  |

- Primary key: `test_id`, `question_id`

Foreign keys:
- `test_questions_question_id_fkey`: (question_id) → `public.questions` (id)
- `test_questions_test_id_fkey`: (test_id) → `public.tests` (id)

### `public.notifications_posts`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `slug` | `text` | NO |  |  |
| `exam_id` | `uuid` | YES |  |  |
| `post_type` | `text` | YES |  | post_type = ANY (ARRAY['Notification'::text, 'Admit Card'::text, 'Answer Key'::text, 'Result'::text]) |
| `title_en` | `text` | NO |  |  |
| `title_bn` | `text` | YES |  |  |
| `body_en` | `text` | YES |  |  |
| `vacancy` | `integer` | YES |  |  |
| `fee_text` | `text` | YES |  |  |
| `apply_start` | `date` | YES |  |  |
| `apply_last` | `date` | YES |  |  |
| `exam_date` | `date` | YES |  |  |
| `source_url` | `text` | NO |  |  |
| `notification_no` | `text` | YES |  |  |
| `published_date` | `date` | NO |  |  |
| `last_verified_at` | `date` | NO |  |  |
| `status` | `text` | YES | 'draft'::text | status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]) |
| `created_at` | `timestamp with time zone` | YES | now() |  |
| `highlight_level` | `text` | YES | 'normal'::text | highlight_level = ANY (ARRAY['normal'::text, 'big'::text, 'mega'::text]) |
| `highlight_until` | `date` | YES |  |  |
| `exam_slugs` | `ARRAY` | YES | '{}'::text[] |  |
| `result_date` | `date` | YES |  |  |
| `feed_status` | `text` | YES | 'official'::text | feed_status = ANY (ARRAY['official'::text, 'reported'::text, 'auto'::text]) |
| `priority_score` | `integer` | YES | 0 |  |

- Primary key: `id`

Foreign keys:
- `notifications_posts_exam_id_fkey`: (exam_id) → `public.exams` (id)

### `public.current_affairs`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `ca_date` | `date` | NO |  |  |
| `category` | `text` | NO |  |  |
| `title_en` | `text` | NO |  |  |
| `title_bn` | `text` | YES |  |  |
| `title_hi` | `text` | YES |  |  |
| `points_en` | `jsonb` | NO |  |  |
| `why_en` | `text` | YES |  |  |
| `source_url` | `text` | NO |  |  |
| `source_name` | `text` | YES |  |  |
| `status` | `text` | YES | 'draft'::text | status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text]) |
| `created_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

### `public.profiles`

- Rows reported by metadata: 1
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO |  |  |
| `name` | `text` | YES |  |  |
| `target_exam` | `text` | YES |  |  |
| `qualification` | `text` | YES |  |  |
| `lang` | `text` | YES | 'en'::text |  |
| `role` | `text` | YES | 'student'::text | role = ANY (ARRAY['student'::text, 'editor'::text, 'admin'::text, 'owner'::text]) |
| `created_at` | `timestamp with time zone` | YES | now() |  |
| `target_exams` | `ARRAY` | YES | '{}'::text[] |  |
| `category` | `text` | YES |  |  |
| `dob` | `date` | YES |  |  |
| `email_pref` | `text` | YES | 'digest'::text | email_pref = ANY (ARRAY['instant'::text, 'digest'::text, 'weekly'::text, 'none'::text]) |
| `email_consent` | `boolean` | YES | false |  |
| `last_seen_at` | `timestamp with time zone` | YES |  |  |
| `applicant_category` | `text` | YES |  |  |
| `email_alerts` | `boolean` | YES | true |  |
| `email_digest` | `boolean` | YES | true |  |
| `onboarded_at` | `timestamp with time zone` | YES |  |  |
| `alert_email` | `text` | YES |  |  |
| `signup_city` | `text` | YES |  |  |
| `signup_region` | `text` | YES |  |  |
| `district` | `text` | YES |  |  |

- Primary key: `id`

Foreign keys:
- `profiles_id_fkey`: (id) → `auth.users` (id)

### `public.lesson_progress`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `user_id` | `uuid` | NO |  |  |
| `lesson_id` | `uuid` | NO |  |  |
| `done_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `user_id`, `lesson_id`

Foreign keys:
- `lesson_progress_lesson_id_fkey`: (lesson_id) → `public.lessons` (id)
- `lesson_progress_user_id_fkey`: (user_id) → `auth.users` (id)

### `public.attempts`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `user_id` | `uuid` | YES |  |  |
| `test_id` | `uuid` | YES |  |  |
| `score` | `numeric` | YES |  |  |
| `max_score` | `numeric` | YES |  |  |
| `answers` | `jsonb` | YES |  |  |
| `submitted_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

Foreign keys:
- `attempts_test_id_fkey`: (test_id) → `public.tests` (id)
- `attempts_user_id_fkey`: (user_id) → `auth.users` (id)

### `public.follows`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `user_id` | `uuid` | NO |  |  |
| `exam_id` | `uuid` | NO |  |  |

- Primary key: `user_id`, `exam_id`

Foreign keys:
- `follows_exam_id_fkey`: (exam_id) → `public.exams` (id)
- `follows_user_id_fkey`: (user_id) → `auth.users` (id)

### `public.site_settings`

- Rows reported by metadata: 1
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `key` | `text` | NO |  |  |
| `value` | `jsonb` | NO |  |  |
| `updated_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `key`

### `public.plans`

- Rows reported by metadata: 4
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `text` | NO |  |  |
| `name` | `text` | NO |  |  |
| `months` | `integer` | NO |  |  |
| `price` | `integer` | NO |  |  |
| `enabled` | `boolean` | YES | true |  |
| `sort` | `integer` | YES | 0 |  |

- Primary key: `id`

### `public.audit_logs`

- Rows reported by metadata: 876
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `actor` | `uuid` | YES |  |  |
| `action` | `text` | NO |  |  |
| `entity` | `text` | YES |  |  |
| `entity_id` | `text` | YES |  |  |
| `detail` | `jsonb` | YES |  |  |
| `created_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

### `public.resources`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `title` | `text` | NO |  |  |
| `description` | `text` | YES |  |  |
| `file_url` | `text` | NO |  |  |
| `storage_path` | `text` | YES |  |  |
| `file_kind` | `text` | NO | 'PDF'::text |  |
| `subject` | `text` | YES |  |  |
| `exam_slug` | `text` | YES |  |  |
| `is_premium` | `boolean` | NO | false |  |
| `status` | `text` | NO | 'published'::text | status = ANY (ARRAY['draft'::text, 'published'::text]) |
| `created_at` | `timestamp with time zone` | NO | now() |  |

- Primary key: `id`

### `public.sources`

- Rows reported by metadata: 24
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `name` | `text` | NO |  |  |
| `url` | `text` | NO |  |  |
| `kind` | `text` | YES | 'portal'::text | kind = ANY (ARRAY['portal'::text, 'rss'::text, 'gazette'::text, 'press'::text]) |
| `exams` | `ARRAY` | YES | '{}'::text[] |  |
| `poll_minutes` | `integer` | YES | 30 |  |
| `enabled` | `boolean` | YES | true |  |
| `last_checked_at` | `timestamp with time zone` | YES |  |  |
| `last_hash` | `text` | YES |  |  |
| `last_status` | `text` | YES |  |  |
| `created_at` | `timestamp with time zone` | YES | now() |  |

- Primary key: `id`

Foreign keys:
- `feed_items_source_id_fkey`: (source_id) → `public.sources` (id)

### `public.feed_items`

- Rows reported by metadata: 1651
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `source_id` | `uuid` | YES |  |  |
| `source_url` | `text` | NO |  |  |
| `title` | `text` | NO |  |  |
| `body` | `text` | YES |  |  |
| `item_type` | `text` | YES | 'Notification'::text | item_type = ANY (ARRAY['Notification'::text, 'Admit Card'::text, 'Answer Key'::text, 'Result'::text, 'Rule Change'::text, 'Syllabus'::text, 'Current Affairs'::text]) |
| `notification_no` | `text` | YES |  |  |
| `apply_start` | `date` | YES |  |  |
| `apply_last` | `date` | YES |  |  |
| `exam_date` | `date` | YES |  |  |
| `result_date` | `date` | YES |  |  |
| `published_date` | `date` | YES |  |  |
| `exam_slugs` | `ARRAY` | YES | '{}'::text[] |  |
| `priority_score` | `integer` | YES | 0 |  |
| `tier` | `integer` | YES | 2 | tier = ANY (ARRAY[0, 1, 2]) |
| `status` | `text` | YES | 'draft'::text | status = ANY (ARRAY['draft'::text, 'published'::text, 'ignored'::text, 'merged'::text, 'archived'::text]) |
| `dedup_key` | `text` | YES |  |  |
| `raw` | `jsonb` | YES |  |  |
| `created_at` | `timestamp with time zone` | YES | now() |  |
| `last_verified_at` | `date` | YES |  |  |
| `is_reported` | `boolean` | YES | false |  |

- Primary key: `id`

Foreign keys:
- `feed_items_source_id_fkey`: (source_id) → `public.sources` (id)

### `public.email_jobs`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `user_id` | `uuid` | YES |  |  |
| `email` | `text` | NO |  |  |
| `kind` | `text` | YES | 'digest'::text | kind = ANY (ARRAY['instant'::text, 'digest'::text, 'weekly'::text]) |
| `subject` | `text` | NO |  |  |
| `body_html` | `text` | NO |  |  |
| `exam_slugs` | `ARRAY` | YES | '{}'::text[] |  |
| `priority` | `integer` | YES | 0 |  |
| `status` | `text` | YES | 'queued'::text | status = ANY (ARRAY['queued'::text, 'sent'::text, 'failed'::text, 'skipped'::text]) |
| `created_at` | `timestamp with time zone` | YES | now() |  |
| `sent_at` | `timestamp with time zone` | YES |  |  |

- Primary key: `id`

Foreign keys:
- `email_jobs_user_id_fkey`: (user_id) → `auth.users` (id)

### `public.mail_log`

- Rows reported by metadata: 1
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `kind` | `text` | NO |  | kind = ANY (ARRAY['instant'::text, 'digest'::text, 'test'::text]) |
| `to_email` | `text` | NO |  |  |
| `subject` | `text` | NO |  |  |
| `ref_key` | `text` | NO |  |  |
| `status` | `text` | NO | 'sent'::text |  |
| `created_at` | `timestamp with time zone` | NO | now() |  |

- Primary key: `id`

### `public.push_subscriptions`

- Rows reported by metadata: 1
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `endpoint` | `text` | NO |  |  |
| `subscription` | `jsonb` | NO |  |  |
| `targets` | `ARRAY` | YES | '{}'::text[] |  |
| `alerts` | `boolean` | YES | true |  |
| `created_at` | `timestamp with time zone` | NO | now() |  |
| `last_seen_at` | `timestamp with time zone` | NO | now() |  |
| `last_notified_at` | `timestamp with time zone` | YES |  |  |

- Primary key: `id`

### `public.push_log`

- Rows reported by metadata: 1482
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `uuid` | NO | gen_random_uuid() |  |
| `kind` | `text` | NO |  | kind = ANY (ARRAY['news'::text, 'reengage'::text, 'deadline'::text, 'test'::text]) |
| `ref_key` | `text` | NO |  |  |
| `sent` | `integer` | YES | 0 |  |
| `created_at` | `timestamp with time zone` | NO | now() |  |

- Primary key: `id`

### `public.apexia_editorial_blueprint_versions`

- Rows reported by metadata: 6
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `bundle_sha256` | `text` | NO |  | bundle_sha256 ~ '^[0-9a-f]{64}$'::text |
| `layer_status` | `text` | NO |  | layer_status = 'POPULATED_EDITORIAL_BASELINE_V1'::text |
| `official_eligibility_verified` | `boolean` | NO | false | official_eligibility_verified = false |
| `official_pattern_verified` | `boolean` | NO | false | official_pattern_verified = false |
| `disclaimer` | `text` | NO |  |  |
| `layer_mapping` | `jsonb` | NO |  |  |
| `document` | `jsonb` | NO |  |  |
| `created_at` | `timestamp with time zone` | NO | now() |  |

- Primary key: `bundle_sha256`

### `public.apexia_editorial_blueprint_upload_chunks`

- Rows reported by metadata: 795
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `bundle_sha256` | `text` | NO |  | bundle_sha256 ~ '^[0-9a-f]{64}$'::text |
| `part_no` | `integer` | NO |  | part_no >= 0 |
| `contents` | `text` | NO |  |  |

- Primary key: `bundle_sha256`, `part_no`

### `jobs.job_sources`

- Rows reported by metadata: 215
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `host` | `text` | NO |  |  |
| `name` | `text` | NO |  |  |
| `category` | `text` | NO |  |  |
| `cadence` | `text` | NO |  | cadence = ANY (ARRAY['HOT'::text, 'WARM'::text, 'COOL'::text, 'COLD'::text, 'none'::text]) |
| `status` | `text` | NO |  |  |
| `watch_urls` | `ARRAY` | NO | '{}'::text[] |  |
| `parser` | `text` | NO | 'unassigned'::text |  |
| `enabled` | `boolean` | NO | true |  |
| `created_at` | `timestamp with time zone` | NO | now() |  |
| `confidence` | `text` | YES |  | confidence IS NULL OR (confidence = ANY (ARRAY['A'::text, 'B'::text, 'C'::text])) |
| `provenance` | `text` | NO | 'corpus'::text | provenance = ANY (ARRAY['corpus'::text, 'research-added'::text]) |
| `public_label` | `text` | NO | 'Official'::text |  |
| `wrap_aliases` | `ARRAY` | NO | '{}'::text[] |  |
| `egress` | `text` | YES |  |  |
| `diag_conclusion` | `text` | YES |  |  |
| `diag_at` | `timestamp with time zone` | YES |  |  |
| `diag_detail` | `jsonb` | NO | '{}'::jsonb |  |
| `corpus_id` | `text` | YES |  |  |
| `slug` | `text` | YES |  |  |
| `origin` | `text` | NO | 'corpus'::text |  |
| `source_file` | `ARRAY` | NO | '{}'::text[] |  |
| `source_url` | `text` | YES |  |  |
| `snapshot_at` | `timestamp with time zone` | NO | now() |  |

- Primary key: `host`

Foreign keys:
- `job_notices_host_fkey`: (host) → `jobs.job_sources` (host)

### `jobs.job_notices`

- Rows reported by metadata: 7
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `bigint` | NO | nextval('jobs.job_notices_id_seq'::regclass) |  |
| `host` | `text` | NO |  |  |
| `item_key` | `text` | NO |  |  |
| `kind` | `text` | NO | 'notice'::text |  |
| `title` | `text` | NO |  |  |
| `memo` | `text` | YES |  |  |
| `href` | `text` | YES |  |  |
| `start_date` | `date` | YES |  |  |
| `end_date` | `date` | YES |  |  |
| `state` | `text` | NO | 'published'::text | state = ANY (ARRAY['published'::text, 'pending'::text, 'demoted'::text, 'archived'::text]) |
| `stage` | `integer` | NO | 1 |  |
| `payload` | `jsonb` | NO | '{}'::jsonb |  |
| `signature` | `text` | YES |  |  |
| `first_seen` | `timestamp with time zone` | NO | now() |  |
| `last_seen` | `timestamp with time zone` | NO | now() |  |
| `kind_family` | `text` | YES |  | kind_family IS NULL OR (kind_family = ANY (ARRAY['application'::text, 'modification'::text, 'cancellation'::text, 'outcome'::text, 'schedule'::text, 'information'::text])) |
| `deadline` | `date` | YES |  |  |
| `validity_end` | `date` | YES |  |  |
| `parent_key` | `text` | YES |  |  |
| `date_flags` | `ARRAY` | NO | '{}'::text[] |  |
| `public_state` | `text` | NO | 'notice'::text | public_state = ANY (ARRAY['open'::text, 'closing-soon'::text, 'closed'::text, 'upcoming'::text, 'cancelled'::text, 'result'::text, 'panel'::text, 'notice'::text]) |
| `corpus_id` | `text` | YES |  |  |
| `slug` | `text` | YES |  |  |
| `origin` | `text` | NO | 'corpus'::text |  |
| `source_file` | `ARRAY` | NO | '{}'::text[] |  |
| `source_url` | `text` | YES |  |  |
| `snapshot_at` | `timestamp with time zone` | NO | now() |  |
| `authority_slug` | `text` | YES |  |  |
| `parent_state` | `text` | YES |  |  |

- Primary key: `id`

Foreign keys:
- `job_notices_host_fkey`: (host) → `jobs.job_sources` (host)

### `jobs.jobs_live_version`

- Rows reported by metadata: 1
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `integer` | NO | 1 | id = 1 |
| `version` | `bigint` | NO | 1 |  |
| `updated_at` | `timestamp with time zone` | NO | now() |  |

- Primary key: `id`

### `jobs.jobs_audit`

- Rows reported by metadata: 5
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `bigint` | NO | nextval('jobs.jobs_audit_id_seq'::regclass) |  |
| `at` | `timestamp with time zone` | NO | now() |  |
| `action` | `text` | NO |  |  |
| `host` | `text` | YES |  |  |
| `item_key` | `text` | YES |  |  |
| `actor` | `text` | NO | 'engine'::text |  |
| `detail` | `jsonb` | NO | '{}'::jsonb |  |

- Primary key: `id`

### `jobs.authority`

- Rows reported by metadata: 268
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `bigint` | NO | nextval('jobs.authority_id_seq'::regclass) |  |
| `slug` | `text` | NO |  |  |
| `corpus_id` | `text` | NO |  |  |
| `name` | `text` | NO |  |  |
| `name_bn` | `text` | YES |  |  |
| `host` | `text` | YES |  |  |
| `category` | `text` | NO |  |  |
| `roles` | `ARRAY` | NO |  | cardinality(roles) >= 1 |
| `public_label` | `text` | NO | 'Official'::text |  |
| `status` | `text` | NO | 'active'::text | status = ANY (ARRAY['active'::text, 'declared'::text, 'legacy'::text, 'merger-pending'::text, 'retired'::text, 'dissolved'::text, 'unknown'::text]) |
| `origin` | `text` | NO |  | origin = ANY (ARRAY['corpus'::text, 'named-no-URL'::text, 'added'::text, 'research-added'::text]) |
| `confidence` | `text` | YES |  |  |
| `contact` | `jsonb` | NO | '{}'::jsonb |  |
| `notes` | `text` | YES |  |  |
| `source_file` | `ARRAY` | NO | '{}'::text[] |  |
| `source_url` | `text` | YES |  |  |
| `snapshot_at` | `timestamp with time zone` | NO | now() |  |
| `contact_state` | `text` | YES |  |  |
| `url_found_by` | `text` | YES |  |  |
| `evidence_url` | `text` | YES |  |  |
| `read_url` | `text` | YES |  |  |

- Primary key: `id`

Foreign keys:
- `exam_authority_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)
- `vacancy_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)
- `authority_post_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)
- `register_member_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)
- `watch_config_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)

### `jobs.department`

- Rows reported by metadata: 50
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `bigint` | NO | nextval('jobs.department_id_seq'::regclass) |  |
| `slug` | `text` | NO |  |  |
| `corpus_id` | `text` | NO |  |  |
| `name` | `text` | NO |  |  |
| `name_bn` | `text` | YES |  |  |
| `parent_slug` | `text` | YES |  |  |
| `origin` | `text` | NO | 'corpus'::text |  |
| `source_file` | `ARRAY` | NO | '{}'::text[] |  |
| `source_url` | `text` | YES |  |  |
| `snapshot_at` | `timestamp with time zone` | NO | now() |  |

- Primary key: `id`

Foreign keys:
- `department_parent_slug_fkey`: (parent_slug) → `jobs.department` (slug)
- `post_department_slug_fkey`: (department_slug) → `jobs.department` (slug)
- `post_department_department_slug_fkey`: (department_slug) → `jobs.department` (slug)

### `jobs.exam`

- Rows reported by metadata: 35
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `bigint` | NO | nextval('jobs.exam_id_seq'::regclass) |  |
| `slug` | `text` | NO |  |  |
| `corpus_id` | `text` | NO |  |  |
| `name` | `text` | NO |  |  |
| `name_bn` | `text` | YES |  |  |
| `authority_slugs` | `ARRAY` | NO | '{}'::text[] |  |
| `stages` | `jsonb` | NO | '[]'::jsonb |  |
| `subjects` | `jsonb` | NO | '[]'::jsonb |  |
| `posts_covered` | `jsonb` | NO | '[]'::jsonb |  |
| `origin` | `text` | NO | 'corpus'::text |  |
| `source_file` | `ARRAY` | NO | '{}'::text[] |  |
| `source_url` | `text` | YES |  |  |
| `snapshot_at` | `timestamp with time zone` | NO | now() |  |
| `variants` | `jsonb` | YES |  |  |

- Primary key: `id`

Foreign keys:
- `exam_authority_exam_slug_fkey`: (exam_slug) → `jobs.exam` (slug)
- `exam_post_exam_slug_fkey`: (exam_slug) → `jobs.exam` (slug)

### `jobs.post`

- Rows reported by metadata: 348
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `bigint` | NO | nextval('jobs.post_id_seq'::regclass) |  |
| `slug` | `text` | NO |  |  |
| `corpus_id` | `text` | NO |  |  |
| `name` | `text` | NO |  |  |
| `name_bn` | `text` | YES |  |  |
| `group_code` | `text` | YES |  | group_code = ANY (ARRAY['A'::text, 'B'::text, 'C'::text, 'D'::text]) |
| `department_slug` | `text` | YES |  |  |
| `origin` | `text` | NO | 'corpus'::text |  |
| `source_file` | `ARRAY` | NO | '{}'::text[] |  |
| `source_url` | `text` | YES |  |  |
| `snapshot_at` | `timestamp with time zone` | NO | now() |  |
| `qualification` | `text` | YES |  |  |
| `selection` | `text` | YES |  |  |
| `exam_hint` | `text` | YES |  |  |
| `authority_label` | `text` | YES |  |  |
| `group_source` | `text` | YES |  |  |
| `exam_link_state` | `text` | YES |  |  |

- Primary key: `id`

Foreign keys:
- `vacancy_post_post_slug_fkey`: (post_slug) → `jobs.post` (slug)
- `post_department_post_slug_fkey`: (post_slug) → `jobs.post` (slug)
- `exam_post_post_slug_fkey`: (post_slug) → `jobs.post` (slug)
- `post_department_slug_fkey`: (department_slug) → `jobs.department` (slug)
- `authority_post_post_slug_fkey`: (post_slug) → `jobs.post` (slug)

### `jobs.vacancy`

- Rows reported by metadata: 7
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `id` | `bigint` | NO | nextval('jobs.vacancy_id_seq'::regclass) |  |
| `slug` | `text` | NO |  |  |
| `corpus_id` | `text` | NO |  |  |
| `title` | `text` | NO |  |  |
| `authority_slug` | `text` | NO |  |  |
| `posts` | `ARRAY` | NO | '{}'::text[] |  |
| `notice_ref` | `text` | YES |  |  |
| `posted_on` | `date` | YES |  |  |
| `deadline` | `date` | YES |  |  |
| `selection_method` | `text` | YES |  |  |
| `origin` | `text` | NO | 'corpus'::text |  |
| `source_file` | `ARRAY` | NO | '{}'::text[] |  |
| `source_url` | `text` | YES |  |  |
| `snapshot_at` | `timestamp with time zone` | NO | now() |  |
| `kind` | `text` | NO | 'application-window'::text |  |

- Primary key: `id`

Foreign keys:
- `vacancy_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)
- `vacancy_post_vacancy_slug_fkey`: (vacancy_slug) → `jobs.vacancy` (slug)
- `notice_vacancy_vacancy_slug_fkey`: (vacancy_slug) → `jobs.vacancy` (slug)
- `vacancy_supersedes_vacancy_slug_fkey`: (vacancy_slug) → `jobs.vacancy` (slug)
- `vacancy_supersedes_superseded_by_fkey`: (superseded_by) → `jobs.vacancy` (slug)

### `jobs.exam_authority`

- Rows reported by metadata: 59
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `exam_slug` | `text` | NO |  |  |
| `authority_slug` | `text` | NO |  |  |
| `role` | `text` | NO | 'conducting'::text | role = ANY (ARRAY['conducting'::text, 'requiring'::text, 'advertising'::text, 'appointing'::text]) |

- Primary key: `exam_slug`, `authority_slug`, `role`

Foreign keys:
- `exam_authority_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)
- `exam_authority_exam_slug_fkey`: (exam_slug) → `jobs.exam` (slug)

### `jobs.exam_post`

- Rows reported by metadata: 145
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `exam_slug` | `text` | NO |  |  |
| `post_slug` | `text` | NO |  |  |
| `evidence_file` | `text` | YES |  |  |
| `evidence_line` | `integer` | YES |  |  |
| `evidence_text` | `text` | YES |  |  |

- Primary key: `exam_slug`, `post_slug`

Foreign keys:
- `exam_post_post_slug_fkey`: (post_slug) → `jobs.post` (slug)
- `exam_post_exam_slug_fkey`: (exam_slug) → `jobs.exam` (slug)

### `jobs.post_department`

- Rows reported by metadata: 238
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `post_slug` | `text` | NO |  |  |
| `department_slug` | `text` | NO |  |  |

- Primary key: `post_slug`, `department_slug`

Foreign keys:
- `post_department_department_slug_fkey`: (department_slug) → `jobs.department` (slug)
- `post_department_post_slug_fkey`: (post_slug) → `jobs.post` (slug)

### `jobs.authority_post`

- Rows reported by metadata: 380
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `authority_slug` | `text` | NO |  |  |
| `post_slug` | `text` | NO |  |  |

- Primary key: `authority_slug`, `post_slug`

Foreign keys:
- `authority_post_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)
- `authority_post_post_slug_fkey`: (post_slug) → `jobs.post` (slug)

### `jobs.vacancy_post`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `vacancy_slug` | `text` | NO |  |  |
| `post_slug` | `text` | NO |  |  |

- Primary key: `vacancy_slug`, `post_slug`

Foreign keys:
- `vacancy_post_post_slug_fkey`: (post_slug) → `jobs.post` (slug)
- `vacancy_post_vacancy_slug_fkey`: (vacancy_slug) → `jobs.vacancy` (slug)

### `jobs.notice_vacancy`

- Rows reported by metadata: 7
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `notice_slug` | `text` | NO |  |  |
| `vacancy_slug` | `text` | NO |  |  |

- Primary key: `notice_slug`, `vacancy_slug`

Foreign keys:
- `notice_vacancy_vacancy_slug_fkey`: (vacancy_slug) → `jobs.vacancy` (slug)

### `jobs.vacancy_supersedes`

- Rows reported by metadata: 0
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `vacancy_slug` | `text` | NO |  |  |
| `superseded_by` | `text` | NO |  |  |
| `reason` | `text` | YES |  |  |

- Primary key: `vacancy_slug`, `superseded_by`

Foreign keys:
- `vacancy_supersedes_vacancy_slug_fkey`: (vacancy_slug) → `jobs.vacancy` (slug)
- `vacancy_supersedes_superseded_by_fkey`: (superseded_by) → `jobs.vacancy` (slug)

### `jobs.register`

- Rows reported by metadata: 4
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `key` | `text` | NO |  |  |
| `title` | `text` | NO |  |  |
| `total` | `integer` | NO | 0 |  |
| `named` | `integer` | NO | 0 |  |
| `source` | `text` | NO | 'corpus'::text |  |

- Primary key: `key`

Foreign keys:
- `register_member_register_key_fkey`: (register_key) → `jobs.register` (key)

### `jobs.register_member`

- Rows reported by metadata: 70
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `register_key` | `text` | NO |  |  |
| `authority_slug` | `text` | NO |  |  |
| `ordinal` | `integer` | NO | 0 |  |

- Primary key: `register_key`, `authority_slug`

Foreign keys:
- `register_member_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)
- `register_member_register_key_fkey`: (register_key) → `jobs.register` (key)

### `jobs.watch_config`

- Rows reported by metadata: 218
- RLS enabled: true

| Column | Type | Nullability | Default | Check |
|---|---|---|---|---|
| `authority_slug` | `text` | NO |  |  |
| `host` | `text` | YES |  |  |
| `cadence` | `text` | NO | 'WARM'::text | cadence = ANY (ARRAY['HOT'::text, 'WARM'::text, 'COOL'::text, 'COLD'::text, 'none'::text]) |
| `listing_url` | `text` | YES |  |  |
| `parser_family` | `text` | NO | 'unassigned'::text |  |
| `methods` | `jsonb` | NO | '[]'::jsonb |  |
| `tls_profile` | `text` | YES |  |  |
| `deep_links` | `ARRAY` | NO | '{}'::text[] |  |
| `district_path` | `text` | YES |  |  |
| `requests_per_day` | `integer` | NO | 4 |  |
| `enabled` | `boolean` | NO | true |  |
| `verified_by` | `text` | NO | 'agent'::text |  |
| `verified_at` | `timestamp with time zone` | NO | now() |  |
| `route_note` | `text` | YES |  |  |

- Primary key: `authority_slug`

Foreign keys:
- `watch_config_authority_slug_fkey`: (authority_slug) → `jobs.authority` (slug)

## Index definitions

- `jobs.authority_corpus_id_key` on `authority`: `CREATE UNIQUE INDEX authority_corpus_id_key ON jobs.authority USING btree (corpus_id)`
- `jobs.authority_host_idx` on `authority`: `CREATE INDEX authority_host_idx ON jobs.authority USING btree (host)`
- `jobs.authority_host_key` on `authority`: `CREATE UNIQUE INDEX authority_host_key ON jobs.authority USING btree (host)`
- `jobs.authority_pkey` on `authority`: `CREATE UNIQUE INDEX authority_pkey ON jobs.authority USING btree (id)`
- `jobs.authority_roles_idx` on `authority`: `CREATE INDEX authority_roles_idx ON jobs.authority USING gin (roles)`
- `jobs.authority_slug_key` on `authority`: `CREATE UNIQUE INDEX authority_slug_key ON jobs.authority USING btree (slug)`
- `jobs.authority_post_pkey` on `authority_post`: `CREATE UNIQUE INDEX authority_post_pkey ON jobs.authority_post USING btree (authority_slug, post_slug)`
- `jobs.department_corpus_id_key` on `department`: `CREATE UNIQUE INDEX department_corpus_id_key ON jobs.department USING btree (corpus_id)`
- `jobs.department_pkey` on `department`: `CREATE UNIQUE INDEX department_pkey ON jobs.department USING btree (id)`
- `jobs.department_slug_key` on `department`: `CREATE UNIQUE INDEX department_slug_key ON jobs.department USING btree (slug)`
- `jobs.exam_authority_slugs_idx` on `exam`: `CREATE INDEX exam_authority_slugs_idx ON jobs.exam USING gin (authority_slugs)`
- `jobs.exam_corpus_id_key` on `exam`: `CREATE UNIQUE INDEX exam_corpus_id_key ON jobs.exam USING btree (corpus_id)`
- `jobs.exam_pkey` on `exam`: `CREATE UNIQUE INDEX exam_pkey ON jobs.exam USING btree (id)`
- `jobs.exam_slug_key` on `exam`: `CREATE UNIQUE INDEX exam_slug_key ON jobs.exam USING btree (slug)`
- `jobs.exam_authority_pkey` on `exam_authority`: `CREATE UNIQUE INDEX exam_authority_pkey ON jobs.exam_authority USING btree (exam_slug, authority_slug, role)`
- `jobs.exam_post_pkey` on `exam_post`: `CREATE UNIQUE INDEX exam_post_pkey ON jobs.exam_post USING btree (exam_slug, post_slug)`
- `jobs.job_notices_deadline_idx` on `job_notices`: `CREATE INDEX job_notices_deadline_idx ON jobs.job_notices USING btree (public_state, deadline)`
- `jobs.job_notices_host_idx` on `job_notices`: `CREATE INDEX job_notices_host_idx ON jobs.job_notices USING btree (host, first_seen DESC)`
- `jobs.job_notices_host_item_key_key` on `job_notices`: `CREATE UNIQUE INDEX job_notices_host_item_key_key ON jobs.job_notices USING btree (host, item_key)`
- `jobs.job_notices_kind_idx` on `job_notices`: `CREATE INDEX job_notices_kind_idx ON jobs.job_notices USING btree (kind)`
- `jobs.job_notices_live_idx` on `job_notices`: `CREATE INDEX job_notices_live_idx ON jobs.job_notices USING btree (state, end_date DESC NULLS LAST)`
- `jobs.job_notices_parent_idx` on `job_notices`: `CREATE INDEX job_notices_parent_idx ON jobs.job_notices USING btree (parent_key)`
- `jobs.job_notices_pkey` on `job_notices`: `CREATE UNIQUE INDEX job_notices_pkey ON jobs.job_notices USING btree (id)`
- `jobs.job_notices_source_idx` on `job_sources`: `CREATE INDEX job_notices_source_idx ON jobs.job_sources USING btree (diag_conclusion)`
- `jobs.job_sources_pkey` on `job_sources`: `CREATE UNIQUE INDEX job_sources_pkey ON jobs.job_sources USING btree (host)`
- `jobs.jobs_audit_pkey` on `jobs_audit`: `CREATE UNIQUE INDEX jobs_audit_pkey ON jobs.jobs_audit USING btree (id)`
- `jobs.jobs_live_version_pkey` on `jobs_live_version`: `CREATE UNIQUE INDEX jobs_live_version_pkey ON jobs.jobs_live_version USING btree (id)`
- `jobs.notice_vacancy_pkey` on `notice_vacancy`: `CREATE UNIQUE INDEX notice_vacancy_pkey ON jobs.notice_vacancy USING btree (notice_slug, vacancy_slug)`
- `jobs.post_corpus_id_key` on `post`: `CREATE UNIQUE INDEX post_corpus_id_key ON jobs.post USING btree (corpus_id)`
- `jobs.post_pkey` on `post`: `CREATE UNIQUE INDEX post_pkey ON jobs.post USING btree (id)`
- `jobs.post_slug_key` on `post`: `CREATE UNIQUE INDEX post_slug_key ON jobs.post USING btree (slug)`
- `jobs.post_department_pkey` on `post_department`: `CREATE UNIQUE INDEX post_department_pkey ON jobs.post_department USING btree (post_slug, department_slug)`
- `jobs.register_pkey` on `register`: `CREATE UNIQUE INDEX register_pkey ON jobs.register USING btree (key)`
- `jobs.register_member_pkey` on `register_member`: `CREATE UNIQUE INDEX register_member_pkey ON jobs.register_member USING btree (register_key, authority_slug)`
- `jobs.vacancy_authority_idx` on `vacancy`: `CREATE INDEX vacancy_authority_idx ON jobs.vacancy USING btree (authority_slug)`
- `jobs.vacancy_corpus_id_key` on `vacancy`: `CREATE UNIQUE INDEX vacancy_corpus_id_key ON jobs.vacancy USING btree (corpus_id)`
- `jobs.vacancy_deadline_idx` on `vacancy`: `CREATE INDEX vacancy_deadline_idx ON jobs.vacancy USING btree (deadline DESC NULLS LAST)`
- `jobs.vacancy_pkey` on `vacancy`: `CREATE UNIQUE INDEX vacancy_pkey ON jobs.vacancy USING btree (id)`
- `jobs.vacancy_slug_key` on `vacancy`: `CREATE UNIQUE INDEX vacancy_slug_key ON jobs.vacancy USING btree (slug)`
- `jobs.vacancy_post_pkey` on `vacancy_post`: `CREATE UNIQUE INDEX vacancy_post_pkey ON jobs.vacancy_post USING btree (vacancy_slug, post_slug)`
- `jobs.vacancy_supersedes_pkey` on `vacancy_supersedes`: `CREATE UNIQUE INDEX vacancy_supersedes_pkey ON jobs.vacancy_supersedes USING btree (vacancy_slug, superseded_by)`
- `jobs.watch_config_pkey` on `watch_config`: `CREATE UNIQUE INDEX watch_config_pkey ON jobs.watch_config USING btree (authority_slug)`
- `public.apexia_editorial_blueprint_upload_chunks_pkey` on `apexia_editorial_blueprint_upload_chunks`: `CREATE UNIQUE INDEX apexia_editorial_blueprint_upload_chunks_pkey ON public.apexia_editorial_blueprint_upload_chunks USING btree (bundle_sha256, part_no)`
- `public.apexia_editorial_blueprint_versions_pkey` on `apexia_editorial_blueprint_versions`: `CREATE UNIQUE INDEX apexia_editorial_blueprint_versions_pkey ON public.apexia_editorial_blueprint_versions USING btree (bundle_sha256)`
- `public.attempts_pkey` on `attempts`: `CREATE UNIQUE INDEX attempts_pkey ON public.attempts USING btree (id)`
- `public.audit_logs_pkey` on `audit_logs`: `CREATE UNIQUE INDEX audit_logs_pkey ON public.audit_logs USING btree (id)`
- `public.chapters_pkey` on `chapters`: `CREATE UNIQUE INDEX chapters_pkey ON public.chapters USING btree (id)`
- `public.chapters_subject_id_slug_key` on `chapters`: `CREATE UNIQUE INDEX chapters_subject_id_slug_key ON public.chapters USING btree (subject_id, slug)`
- `public.current_affairs_pkey` on `current_affairs`: `CREATE UNIQUE INDEX current_affairs_pkey ON public.current_affairs USING btree (id)`
- `public.email_jobs_pkey` on `email_jobs`: `CREATE UNIQUE INDEX email_jobs_pkey ON public.email_jobs USING btree (id)`
- `public.exam_families_pkey` on `exam_families`: `CREATE UNIQUE INDEX exam_families_pkey ON public.exam_families USING btree (id)`
- `public.exam_families_slug_key` on `exam_families`: `CREATE UNIQUE INDEX exam_families_slug_key ON public.exam_families USING btree (slug)`
- `public.exams_pkey` on `exams`: `CREATE UNIQUE INDEX exams_pkey ON public.exams USING btree (id)`
- `public.exams_slug_key` on `exams`: `CREATE UNIQUE INDEX exams_slug_key ON public.exams USING btree (slug)`
- `public.feed_items_dedup_key_key` on `feed_items`: `CREATE UNIQUE INDEX feed_items_dedup_key_key ON public.feed_items USING btree (dedup_key)`
- `public.feed_items_pkey` on `feed_items`: `CREATE UNIQUE INDEX feed_items_pkey ON public.feed_items USING btree (id)`
- `public.idx_feed_route` on `feed_items`: `CREATE INDEX idx_feed_route ON public.feed_items USING btree (status, tier, priority_score DESC, created_at DESC)`
- `public.follows_pkey` on `follows`: `CREATE UNIQUE INDEX follows_pkey ON public.follows USING btree (user_id, exam_id)`
- `public.lesson_progress_pkey` on `lesson_progress`: `CREATE UNIQUE INDEX lesson_progress_pkey ON public.lesson_progress USING btree (user_id, lesson_id)`
- `public.lessons_chapter_id_slug_key` on `lessons`: `CREATE UNIQUE INDEX lessons_chapter_id_slug_key ON public.lessons USING btree (chapter_id, slug)`
- `public.lessons_pkey` on `lessons`: `CREATE UNIQUE INDEX lessons_pkey ON public.lessons USING btree (id)`
- `public.mail_log_pkey` on `mail_log`: `CREATE UNIQUE INDEX mail_log_pkey ON public.mail_log USING btree (id)`
- `public.mail_log_ref_key_key` on `mail_log`: `CREATE UNIQUE INDEX mail_log_ref_key_key ON public.mail_log USING btree (ref_key)`
- `public.idx_notices_live` on `notifications_posts`: `CREATE INDEX idx_notices_live ON public.notifications_posts USING btree (status, apply_last, exam_date, published_date DESC)`
- `public.notifications_posts_pkey` on `notifications_posts`: `CREATE UNIQUE INDEX notifications_posts_pkey ON public.notifications_posts USING btree (id)`
- `public.notifications_posts_slug_key` on `notifications_posts`: `CREATE UNIQUE INDEX notifications_posts_slug_key ON public.notifications_posts USING btree (slug)`
- `public.plans_pkey` on `plans`: `CREATE UNIQUE INDEX plans_pkey ON public.plans USING btree (id)`
- `public.profiles_pkey` on `profiles`: `CREATE UNIQUE INDEX profiles_pkey ON public.profiles USING btree (id)`
- `public.push_log_pkey` on `push_log`: `CREATE UNIQUE INDEX push_log_pkey ON public.push_log USING btree (id)`
- `public.push_log_ref_key_key` on `push_log`: `CREATE UNIQUE INDEX push_log_ref_key_key ON public.push_log USING btree (ref_key)`
- `public.push_subscriptions_endpoint_key` on `push_subscriptions`: `CREATE UNIQUE INDEX push_subscriptions_endpoint_key ON public.push_subscriptions USING btree (endpoint)`
- `public.push_subscriptions_pkey` on `push_subscriptions`: `CREATE UNIQUE INDEX push_subscriptions_pkey ON public.push_subscriptions USING btree (id)`
- `public.questions_pkey` on `questions`: `CREATE UNIQUE INDEX questions_pkey ON public.questions USING btree (id)`
- `public.resources_pkey` on `resources`: `CREATE UNIQUE INDEX resources_pkey ON public.resources USING btree (id)`
- `public.site_settings_pkey` on `site_settings`: `CREATE UNIQUE INDEX site_settings_pkey ON public.site_settings USING btree (key)`
- `public.sources_pkey` on `sources`: `CREATE UNIQUE INDEX sources_pkey ON public.sources USING btree (id)`
- `public.subjects_pkey` on `subjects`: `CREATE UNIQUE INDEX subjects_pkey ON public.subjects USING btree (id)`
- `public.subjects_slug_key` on `subjects`: `CREATE UNIQUE INDEX subjects_slug_key ON public.subjects USING btree (slug)`
- `public.syllabus_map_chapter_idx` on `syllabus_map`: `CREATE INDEX syllabus_map_chapter_idx ON public.syllabus_map USING btree (subject_slug, chapter_slug)`
- `public.syllabus_map_exam_id_chapter_id_key` on `syllabus_map`: `CREATE UNIQUE INDEX syllabus_map_exam_id_chapter_id_key ON public.syllabus_map USING btree (exam_id, chapter_id)`
- `public.syllabus_map_exam_status_idx` on `syllabus_map`: `CREATE INDEX syllabus_map_exam_status_idx ON public.syllabus_map USING btree (exam_slug, status)`
- `public.syllabus_map_exam_subject_chapter_uidx` on `syllabus_map`: `CREATE UNIQUE INDEX syllabus_map_exam_subject_chapter_uidx ON public.syllabus_map USING btree (exam_slug, subject_slug, chapter_slug) WHERE (exam_slug IS NOT NULL)`
- `public.syllabus_map_pkey` on `syllabus_map`: `CREATE UNIQUE INDEX syllabus_map_pkey ON public.syllabus_map USING btree (id)`
- `public.syllabus_map_requirement_key_uidx` on `syllabus_map`: `CREATE UNIQUE INDEX syllabus_map_requirement_key_uidx ON public.syllabus_map USING btree (requirement_key) WHERE (requirement_key IS NOT NULL)`
- `public.test_questions_pkey` on `test_questions`: `CREATE UNIQUE INDEX test_questions_pkey ON public.test_questions USING btree (test_id, question_id)`
- `public.tests_pkey` on `tests`: `CREATE UNIQUE INDEX tests_pkey ON public.tests USING btree (id)`
- `public.tests_slug_key` on `tests`: `CREATE UNIQUE INDEX tests_slug_key ON public.tests USING btree (slug)`

## RLS policies

- `jobs.job_notices` / `public reads published notices`: SELECT TO anon, authenticated; USING `(state = 'published'::text)`; WITH CHECK ``
- `jobs.job_sources` / `public reads the source register`: SELECT TO anon, authenticated; USING `true`; WITH CHECK ``
- `jobs.jobs_live_version` / `public reads the live version`: SELECT TO anon, authenticated; USING `true`; WITH CHECK ``
- `public.apexia_editorial_blueprint_versions` / `public read editorial blueprint`: SELECT TO anon, authenticated; USING `((layer_status = 'POPULATED_EDITORIAL_BASELINE_V1'::text) AND (official_eligibility_verified = false) AND (official_pattern_verified = false))`; WITH CHECK ``
- `public.attempts` / `own attempts`: ALL TO public; USING `(auth.uid() = user_id)`; WITH CHECK `(auth.uid() = user_id)`
- `public.audit_logs` / `owner audit insert`: INSERT TO public; USING ``; WITH CHECK `is_owner_admin()`
- `public.audit_logs` / `owner audit read`: SELECT TO public; USING `is_owner_admin()`; WITH CHECK ``
- `public.chapters` / `owner write chapters`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.chapters` / `public read chapters`: SELECT TO public; USING `true`; WITH CHECK ``
- `public.current_affairs` / `owner write ca`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.current_affairs` / `public read published ca`: SELECT TO public; USING `(status = 'published'::text)`; WITH CHECK ``
- `public.email_jobs` / `email_jobs_owner_all`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.exam_families` / `owner write exam_families`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.exam_families` / `public read families`: SELECT TO public; USING `true`; WITH CHECK ``
- `public.exams` / `owner write exams`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.exams` / `public read published exams`: SELECT TO public; USING `(status = 'published'::text)`; WITH CHECK ``
- `public.feed_items` / `feed_items_owner_all`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.feed_items` / `feed_items_public_read`: SELECT TO public; USING `(status = 'published'::text)`; WITH CHECK ``
- `public.follows` / `own follows`: ALL TO public; USING `(auth.uid() = user_id)`; WITH CHECK `(auth.uid() = user_id)`
- `public.lesson_progress` / `own progress`: ALL TO public; USING `(auth.uid() = user_id)`; WITH CHECK `(auth.uid() = user_id)`
- `public.lessons` / `owner write lessons`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.lessons` / `public read published lessons`: SELECT TO public; USING `(status = 'published'::text)`; WITH CHECK ``
- `public.notifications_posts` / `owner write notices`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.notifications_posts` / `public read published notices`: SELECT TO public; USING `(status = 'published'::text)`; WITH CHECK ``
- `public.plans` / `owner write plans`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.plans` / `public read plans`: SELECT TO public; USING `true`; WITH CHECK ``
- `public.profiles` / `apexia own profile delete`: DELETE TO authenticated; USING `(auth.uid() = id)`; WITH CHECK ``
- `public.profiles` / `apexia own profile insert`: INSERT TO authenticated; USING ``; WITH CHECK `((auth.uid() = id) AND (role = 'student'::text))`
- `public.profiles` / `apexia own profile read`: SELECT TO authenticated; USING `(auth.uid() = id)`; WITH CHECK ``
- `public.profiles` / `apexia own profile update`: UPDATE TO authenticated; USING `(auth.uid() = id)`; WITH CHECK `((auth.uid() = id) AND (NOT (role IS DISTINCT FROM apexia_current_profile_role())))`
- `public.profiles` / `owner reads all profiles`: SELECT TO public; USING `is_owner_admin()`; WITH CHECK ``
- `public.questions` / `owner write questions`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.questions` / `public read published questions`: SELECT TO public; USING `(status = 'published'::text)`; WITH CHECK ``
- `public.resources` / `resources_owner_write`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.resources` / `resources_public_read`: SELECT TO public; USING `((status = 'published'::text) OR is_owner_admin())`; WITH CHECK ``
- `public.site_settings` / `owner write settings`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.site_settings` / `public read settings`: SELECT TO public; USING `true`; WITH CHECK ``
- `public.sources` / `sources_owner_all`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.subjects` / `owner write subjects`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.subjects` / `public read subjects`: SELECT TO public; USING `true`; WITH CHECK ``
- `public.syllabus_map` / `owner write syllabus_map`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.syllabus_map` / `public read published syllabus_map`: SELECT TO public; USING `(status = 'published'::text)`; WITH CHECK ``
- `public.test_questions` / `owner write test_questions`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.tests` / `owner write tests`: ALL TO public; USING `is_owner_admin()`; WITH CHECK `is_owner_admin()`
- `public.tests` / `public read published tests`: SELECT TO public; USING `(status = 'published'::text)`; WITH CHECK ``

## Views and dependency surface

### `jobs.authority_public`

- Owner: `postgres`; options: `none`; ACL: `{postgres=arwdDxtm/postgres,service_role=arwdDxtm/postgres,anon=r/postgres,authenticated=r/postgres}`

```sql
 SELECT slug,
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
```

### `jobs.exam_public`

- Owner: `postgres`; options: `none`; ACL: `{postgres=arwdDxtm/postgres,service_role=arwdDxtm/postgres,anon=r/postgres,authenticated=r/postgres}`

```sql
 SELECT slug,
    name,
    name_bn,
    authority_slugs,
    stages,
    subjects,
    posts_covered,
    source_url
   FROM jobs.exam e;
```

### `jobs.notice_public`

- Owner: `postgres`; options: `none`; ACL: `{postgres=arwdDxtm/postgres,service_role=arwdDxtm/postgres,anon=r/postgres,authenticated=r/postgres}`

```sql
 SELECT host,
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
```

### `jobs.post_public`

- Owner: `postgres`; options: `none`; ACL: `{postgres=arwdDxtm/postgres,service_role=arwdDxtm/postgres,anon=r/postgres,authenticated=r/postgres}`

```sql
 SELECT slug,
    name,
    name_bn,
    group_code,
    department_slug,
    source_url
   FROM jobs.post p;
```

### `jobs.register_public`

- Owner: `postgres`; options: `none`; ACL: `{postgres=arwdDxtm/postgres,service_role=arwdDxtm/postgres,anon=r/postgres,authenticated=r/postgres}`

```sql
 SELECT r.key,
    r.title,
    r.total,
    r.named,
    COALESCE(array_agg(m.authority_slug ORDER BY m.ordinal) FILTER (WHERE m.authority_slug IS NOT NULL), '{}'::text[]) AS members
   FROM jobs.register r
     LEFT JOIN jobs.register_member m ON m.register_key = r.key
  GROUP BY r.key, r.title, r.total, r.named;
```

### `jobs.source_public`

- Owner: `postgres`; options: `none`; ACL: `{postgres=arwdDxtm/postgres,service_role=arwdDxtm/postgres,anon=r/postgres,authenticated=r/postgres}`

```sql
 SELECT slug,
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
```

### `jobs.vacancy_public`

- Owner: `postgres`; options: `none`; ACL: `{postgres=arwdDxtm/postgres,service_role=arwdDxtm/postgres,anon=r/postgres,authenticated=r/postgres}`

```sql
 SELECT slug,
    title,
    authority_slug,
    posts,
    notice_ref,
    posted_on,
    deadline,
    selection_method,
    source_url
   FROM jobs.vacancy v;
```

### `jobs.watch_public`

- Owner: `postgres`; options: `none`; ACL: `{postgres=arwdDxtm/postgres,service_role=arwdDxtm/postgres,anon=r/postgres,authenticated=r/postgres}`

```sql
 SELECT authority_slug,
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
```

## SECURITY DEFINER and flagged-path functions

### `jobs.bump_live_version()`

- Owner: `postgres`; SECURITY DEFINER: false; config: `none`; ACL: `(default)`

```sql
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
$function$

```

### `jobs.search(q text)`

- Owner: `postgres`; SECURITY DEFINER: true; config: `search_path=jobs, pg_temp`; ACL: `{postgres=X/postgres,anon=X/postgres,authenticated=X/postgres}`

```sql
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
$function$

```

### `public.apexia_current_profile_role()`

- Owner: `postgres`; SECURITY DEFINER: true; config: `search_path=public, pg_temp`; ACL: `{postgres=X/postgres,anon=X/postgres,authenticated=X/postgres,service_role=X/postgres}`

```sql
CREATE OR REPLACE FUNCTION public.apexia_current_profile_role()
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
 SELECT role FROM public.profiles WHERE id = auth.uid()
$function$

```

### `public.handle_new_user()`

- Owner: `postgres`; SECURITY DEFINER: true; config: `search_path=public`; ACL: `{=X/postgres,postgres=X/postgres,anon=X/postgres,authenticated=X/postgres,service_role=X/postgres}`

```sql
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
end $function$

```

### `public.is_owner_admin()`

- Owner: `postgres`; SECURITY DEFINER: true; config: `search_path=public, pg_temp`; ACL: `{=X/postgres,postgres=X/postgres,anon=X/postgres,authenticated=X/postgres,service_role=X/postgres}`

```sql
CREATE OR REPLACE FUNCTION public.is_owner_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
 SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'owner')
$function$

```

### `public.mail_sent_today()`

- Owner: `postgres`; SECURITY DEFINER: true; config: `search_path=public`; ACL: `{=X/postgres,postgres=X/postgres,anon=X/postgres,authenticated=X/postgres,service_role=X/postgres}`

```sql
CREATE OR REPLACE FUNCTION public.mail_sent_today()
 RETURNS integer
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select count(*)::int from public.mail_log
  where status = 'sent' and created_at >= date_trunc('day', now());
$function$

```

### `public.prevent_profile_role_escalation()`

- Owner: `postgres`; SECURITY DEFINER: true; config: `search_path=public, pg_temp`; ACL: `{postgres=X/postgres,anon=X/postgres,authenticated=X/postgres,service_role=X/postgres}`

```sql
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
$function$

```

### `public.push_sub_count()`

- Owner: `postgres`; SECURITY DEFINER: true; config: `search_path=public`; ACL: `{=X/postgres,postgres=X/postgres,anon=X/postgres,authenticated=X/postgres,service_role=X/postgres}`

```sql
CREATE OR REPLACE FUNCTION public.push_sub_count()
 RETURNS integer
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select count(*)::int from public.push_subscriptions where alerts;
$function$

```

### `public.touch_syllabus_map()`

- Owner: `postgres`; SECURITY DEFINER: false; config: `none`; ACL: `{=X/postgres,postgres=X/postgres,anon=X/postgres,authenticated=X/postgres,service_role=X/postgres}`

```sql
CREATE OR REPLACE FUNCTION public.touch_syllabus_map()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$ begin new.updated_at = now(); return new; end $function$

```

## Non-internal triggers

- `jobs.job_notices.trg_job_notices_version` (enabled code `O`): `CREATE TRIGGER trg_job_notices_version AFTER INSERT OR DELETE OR UPDATE ON jobs.job_notices FOR EACH STATEMENT EXECUTE FUNCTION jobs.bump_live_version()`
- `public.profiles.trg_prevent_profile_role_escalation` (enabled code `O`): `CREATE TRIGGER trg_prevent_profile_role_escalation BEFORE INSERT OR UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION prevent_profile_role_escalation()`
- `public.syllabus_map.syllabus_map_touch` (enabled code `O`): `CREATE TRIGGER syllabus_map_touch BEFORE UPDATE ON syllabus_map FOR EACH ROW EXECUTE FUNCTION touch_syllabus_map()`

## Interpretation and safety notes

- The `jobs` schema contains 19 base tables, including 268 authority rows, 35 exam rows, 215 job-source rows, 7 job-notice rows, 218 watch-config rows, and supporting join/register/audit/version tables.
- The `jobs` schema exposes eight views to anon/authenticated; their exact projections and definitions are included above. These views currently use view-owner privileges (no `security_invoker=true` option in the live catalog).
- Only `jobs.job_notices`, `jobs.job_sources`, and `jobs.jobs_live_version` have explicit anon/authenticated SELECT policies. The other 16 jobs tables have RLS enabled but no policy; they are fail-closed for ordinary client roles absent another privileged path.
- Four public operational tables have RLS enabled and no policies: `apexia_editorial_blueprint_upload_chunks`, `mail_log`, `push_log`, and `push_subscriptions`.
- Security-definer functions have distinct purposes: search RPC; profile-role and owner/admin RLS helpers; user-creation and role-escalation triggers; and operational count helpers. Their EXECUTE ACLs must be treated individually, not blanket-revoked.
- `jobs.bump_live_version()` is a trigger function with a mutable default search path; the other mutable-path finding is `public.touch_syllabus_map()`.
- This snapshot does not infer historical provenance, intended product visibility, or permission correctness. Any remediation must be object-specific and validated without risking live data.


## Supplemental security dependency checks (Session 64)

- `public` schema USAGE is granted to PUBLIC; `jobs` schema USAGE is granted to anon and authenticated. This confirms the schema namespaces are reachable to API roles, but object ACLs and RLS still determine effective access.
- Client SELECT grants in `jobs` are limited to the eight `*_public` views plus the three policy-backed base tables `job_notices`, `job_sources`, and `jobs_live_version`. The 16 other jobs base tables have no client policy; service_role has operational table privileges.
- The live public schema has anon/authenticated table grants across numerous content and operational tables; RLS policies therefore remain a critical security boundary. Four public operational tables have RLS enabled and no policies: `apexia_editorial_blueprint_upload_chunks`, `mail_log`, `push_log`, and `push_subscriptions`. Their no-policy state is fail-closed under normal RLS enforcement, but broad grants warrant review; do not treat grant presence alone as data exposure.
- The public RLS policy dependency query found `public.is_owner_admin()` referenced by owner/admin policies across audit_logs, chapters, current_affairs, email_jobs, exam_families, exams, feed_items, lessons, notifications_posts, plans, profiles, questions, resources, site_settings, sources, subjects, syllabus_map, test_questions and tests. `public.apexia_current_profile_role()` is referenced by the authenticated profile-update policy. Neither helper can be indiscriminately revoked from authenticated without redesigning and retesting its policy path.
- Trigger inventory including `auth` found four enabled non-internal triggers relevant to reviewed functions:
  - `auth.users.on_auth_user_created` → `public.handle_new_user()` (AFTER INSERT)
  - `public.profiles.trg_prevent_profile_role_escalation` → `public.prevent_profile_role_escalation()` (BEFORE INSERT OR UPDATE)
  - `public.syllabus_map.syllabus_map_touch` → `public.touch_syllabus_map()` (BEFORE UPDATE)
  - `jobs.job_notices.trg_job_notices_version` → `jobs.bump_live_version()` (AFTER INSERT/UPDATE/DELETE, statement-level)
- Trigger-only functions do not need direct client RPC EXECUTE grants merely to fire through their trigger. The profile helpers have separate policy/trigger dependencies and must be evaluated separately.
- Full 46-table metadata, columns, defaults/checks, primary/foreign keys, 87 indexes, 45 policies, eight view definitions/ACLs, nine SECURITY DEFINER or flagged-path function definitions/ACLs, and three triggers within public/jobs are preserved in `B2F_SUPABASE_SCHEMA_SECURITY_SNAPSHOT_2026-11-28.md`. The separate auth.users trigger is recorded above.

## Repository baseline comparison (Session 64)

- The tracked `supabase/schema.sql` defines 18 public tables, while deployed public contains 27. Nine live public tables are not defined in that file: `resources`, `sources`, `feed_items`, `email_jobs`, `mail_log`, `push_subscriptions`, `push_log`, `apexia_editorial_blueprint_versions`, and `apexia_editorial_blueprint_upload_chunks`.
- Several live public tables have material column drift from `supabase/schema.sql`; examples include expanded `profiles` and `syllabus_map` definitions. The live snapshot is authoritative for what exists now; repo SQL is a partial design/bootstrap artifact, not a faithful complete dump of deployed state.
- Neither the two tracked public migrations nor `supabase/schema.sql` defines the deployed 19-table `jobs` schema. Supabase migration inventory is empty. No historical migration row has been fabricated.
- The schema snapshot is catalog-derived metadata, not executable restore SQL. It does not contain row data, secrets, auth users, storage objects, extension configuration, grants outside recorded object ACLs, or a complete database dump.

## Session 64 disposition

Read-only reconstruction only. No Supabase writes, DDL, DML, grants/revokes, policy changes, Auth setting changes, extension changes, migration operations, backup/restore, or deployment occurred. Zero-cost constraint observed. B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED.


## Default-privilege and client ACL review (Session 64)

Read-only inspection of `pg_default_acl`, relation grants and sequence ACLs revealed a significant additional least-privilege issue:

- For new tables created by either `postgres` or `supabase_admin` in `public`, default privileges grant all table privileges (`arwdDxtm`) to `anon`, `authenticated` and `service_role`.
- For new sequences in `public`, default privileges grant `SELECT/USAGE/UPDATE` to `anon`, `authenticated` and `service_role`.
- For new functions in `public`, default privileges grant `EXECUTE` to `anon`, `authenticated` and `service_role`.
- The `jobs` schema default privileges are materially narrower: tables and sequences default to service_role only.
- Existing public schema table grants currently give anon/authenticated all seven table privileges on 25 of 27 tables; SELECT is granted on 26 of 27. RLS policies are the effective row boundary. This is not by itself proof of successful unauthorised writes, but the privilege breadth is unnecessary for many tables and makes correct RLS policy maintenance essential.
- In `jobs`, anon/authenticated SELECT is granted to eight views plus `job_notices`, `job_sources`, and `jobs_live_version`; no client DML grants on jobs base tables were found. Authenticated also has SELECT/USAGE on `job_notices_id_seq` and `jobs_audit_id_seq`, which should be reviewed for necessity.
- This default ACL issue is systemic and should be addressed before adding further public-schema objects. Candidate fix is to narrow default privileges for both object-creating roles, then grant only required table/sequence/function privileges object-by-object. Do not apply until the existing application access matrix and migration ownership are fully reconciled.

