// Independently pinned structural descriptor for the B2G-1 14-table NUMBERS source scope.
// Generated from the exact schema-only migration blob below; this is NOT a live-schema proof
// and intentionally excludes FKs, indexes, policies, triggers, functions and other DB objects.
import { createHash } from "node:crypto";
export const CANONICAL_SCHEMA_DESCRIPTOR = Object.freeze({
  "descriptor_id": "apexia.b2g1.jobs-source-schema",
  "descriptor_version": 1,
  "source_schema_reference": {
    "path": "supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql",
    "blob_sha1": "b5cf29aae63cc21d15372d62198e318718a2d7b0"
  },
  "scope": "14 NUMBERS source tables; column SQL definitions and primary keys only; excludes foreign keys, indexes, policies, triggers, functions and all other database objects; not a complete database-schema fingerprint",
  "tables": {
    "jobs.authority": {
      "columns": [
        {
          "name": "id",
          "definition": "bigint DEFAULT nextval('jobs.authority_id_seq'::regclass) NOT NULL"
        },
        {
          "name": "slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "corpus_id",
          "definition": "text NOT NULL"
        },
        {
          "name": "name",
          "definition": "text NOT NULL"
        },
        {
          "name": "name_bn",
          "definition": "text"
        },
        {
          "name": "host",
          "definition": "text"
        },
        {
          "name": "category",
          "definition": "text NOT NULL"
        },
        {
          "name": "roles",
          "definition": "text[] NOT NULL"
        },
        {
          "name": "public_label",
          "definition": "text DEFAULT 'Official'::text NOT NULL"
        },
        {
          "name": "status",
          "definition": "text DEFAULT 'active'::text NOT NULL"
        },
        {
          "name": "origin",
          "definition": "text NOT NULL"
        },
        {
          "name": "confidence",
          "definition": "text"
        },
        {
          "name": "contact",
          "definition": "jsonb DEFAULT '{}'::jsonb NOT NULL"
        },
        {
          "name": "notes",
          "definition": "text"
        },
        {
          "name": "source_file",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "source_url",
          "definition": "text"
        },
        {
          "name": "snapshot_at",
          "definition": "timestamp with time zone DEFAULT now() NOT NULL"
        },
        {
          "name": "contact_state",
          "definition": "text"
        },
        {
          "name": "url_found_by",
          "definition": "text"
        },
        {
          "name": "evidence_url",
          "definition": "text"
        },
        {
          "name": "read_url",
          "definition": "text"
        }
      ],
      "primary_key": [
        "id"
      ]
    },
    "jobs.authority_post": {
      "columns": [
        {
          "name": "authority_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "post_slug",
          "definition": "text NOT NULL"
        }
      ],
      "primary_key": [
        "authority_slug",
        "post_slug"
      ]
    },
    "jobs.department": {
      "columns": [
        {
          "name": "id",
          "definition": "bigint DEFAULT nextval('jobs.department_id_seq'::regclass) NOT NULL"
        },
        {
          "name": "slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "corpus_id",
          "definition": "text NOT NULL"
        },
        {
          "name": "name",
          "definition": "text NOT NULL"
        },
        {
          "name": "name_bn",
          "definition": "text"
        },
        {
          "name": "parent_slug",
          "definition": "text"
        },
        {
          "name": "origin",
          "definition": "text DEFAULT 'corpus'::text NOT NULL"
        },
        {
          "name": "source_file",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "source_url",
          "definition": "text"
        },
        {
          "name": "snapshot_at",
          "definition": "timestamp with time zone DEFAULT now() NOT NULL"
        }
      ],
      "primary_key": [
        "id"
      ]
    },
    "jobs.exam": {
      "columns": [
        {
          "name": "id",
          "definition": "bigint DEFAULT nextval('jobs.exam_id_seq'::regclass) NOT NULL"
        },
        {
          "name": "slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "corpus_id",
          "definition": "text NOT NULL"
        },
        {
          "name": "name",
          "definition": "text NOT NULL"
        },
        {
          "name": "name_bn",
          "definition": "text"
        },
        {
          "name": "authority_slugs",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "stages",
          "definition": "jsonb DEFAULT '[]'::jsonb NOT NULL"
        },
        {
          "name": "subjects",
          "definition": "jsonb DEFAULT '[]'::jsonb NOT NULL"
        },
        {
          "name": "posts_covered",
          "definition": "jsonb DEFAULT '[]'::jsonb NOT NULL"
        },
        {
          "name": "origin",
          "definition": "text DEFAULT 'corpus'::text NOT NULL"
        },
        {
          "name": "source_file",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "source_url",
          "definition": "text"
        },
        {
          "name": "snapshot_at",
          "definition": "timestamp with time zone DEFAULT now() NOT NULL"
        },
        {
          "name": "variants",
          "definition": "jsonb"
        }
      ],
      "primary_key": [
        "id"
      ]
    },
    "jobs.exam_authority": {
      "columns": [
        {
          "name": "exam_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "authority_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "role",
          "definition": "text DEFAULT 'conducting'::text NOT NULL"
        }
      ],
      "primary_key": [
        "exam_slug",
        "authority_slug",
        "role"
      ]
    },
    "jobs.exam_post": {
      "columns": [
        {
          "name": "exam_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "post_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "evidence_file",
          "definition": "text"
        },
        {
          "name": "evidence_line",
          "definition": "integer"
        },
        {
          "name": "evidence_text",
          "definition": "text"
        }
      ],
      "primary_key": [
        "exam_slug",
        "post_slug"
      ]
    },
    "jobs.job_notices": {
      "columns": [
        {
          "name": "id",
          "definition": "bigint DEFAULT nextval('jobs.job_notices_id_seq'::regclass) NOT NULL"
        },
        {
          "name": "host",
          "definition": "text NOT NULL"
        },
        {
          "name": "item_key",
          "definition": "text NOT NULL"
        },
        {
          "name": "kind",
          "definition": "text DEFAULT 'notice'::text NOT NULL"
        },
        {
          "name": "title",
          "definition": "text NOT NULL"
        },
        {
          "name": "memo",
          "definition": "text"
        },
        {
          "name": "href",
          "definition": "text"
        },
        {
          "name": "start_date",
          "definition": "date"
        },
        {
          "name": "end_date",
          "definition": "date"
        },
        {
          "name": "state",
          "definition": "text DEFAULT 'published'::text NOT NULL"
        },
        {
          "name": "stage",
          "definition": "integer DEFAULT 1 NOT NULL"
        },
        {
          "name": "payload",
          "definition": "jsonb DEFAULT '{}'::jsonb NOT NULL"
        },
        {
          "name": "signature",
          "definition": "text"
        },
        {
          "name": "first_seen",
          "definition": "timestamp with time zone DEFAULT now() NOT NULL"
        },
        {
          "name": "last_seen",
          "definition": "timestamp with time zone DEFAULT now() NOT NULL"
        },
        {
          "name": "kind_family",
          "definition": "text"
        },
        {
          "name": "deadline",
          "definition": "date"
        },
        {
          "name": "validity_end",
          "definition": "date"
        },
        {
          "name": "parent_key",
          "definition": "text"
        },
        {
          "name": "date_flags",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "public_state",
          "definition": "text DEFAULT 'notice'::text NOT NULL"
        },
        {
          "name": "corpus_id",
          "definition": "text"
        },
        {
          "name": "slug",
          "definition": "text"
        },
        {
          "name": "origin",
          "definition": "text DEFAULT 'corpus'::text NOT NULL"
        },
        {
          "name": "source_file",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "source_url",
          "definition": "text"
        },
        {
          "name": "snapshot_at",
          "definition": "timestamp with time zone DEFAULT now() NOT NULL"
        },
        {
          "name": "authority_slug",
          "definition": "text"
        },
        {
          "name": "parent_state",
          "definition": "text"
        }
      ],
      "primary_key": [
        "id"
      ]
    },
    "jobs.notice_vacancy": {
      "columns": [
        {
          "name": "notice_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "vacancy_slug",
          "definition": "text NOT NULL"
        }
      ],
      "primary_key": [
        "notice_slug",
        "vacancy_slug"
      ]
    },
    "jobs.post": {
      "columns": [
        {
          "name": "id",
          "definition": "bigint DEFAULT nextval('jobs.post_id_seq'::regclass) NOT NULL"
        },
        {
          "name": "slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "corpus_id",
          "definition": "text NOT NULL"
        },
        {
          "name": "name",
          "definition": "text NOT NULL"
        },
        {
          "name": "name_bn",
          "definition": "text"
        },
        {
          "name": "group_code",
          "definition": "text"
        },
        {
          "name": "department_slug",
          "definition": "text"
        },
        {
          "name": "origin",
          "definition": "text DEFAULT 'corpus'::text NOT NULL"
        },
        {
          "name": "source_file",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "source_url",
          "definition": "text"
        },
        {
          "name": "snapshot_at",
          "definition": "timestamp with time zone DEFAULT now() NOT NULL"
        },
        {
          "name": "qualification",
          "definition": "text"
        },
        {
          "name": "selection",
          "definition": "text"
        },
        {
          "name": "exam_hint",
          "definition": "text"
        },
        {
          "name": "authority_label",
          "definition": "text"
        },
        {
          "name": "group_source",
          "definition": "text"
        },
        {
          "name": "exam_link_state",
          "definition": "text"
        }
      ],
      "primary_key": [
        "id"
      ]
    },
    "jobs.post_department": {
      "columns": [
        {
          "name": "post_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "department_slug",
          "definition": "text NOT NULL"
        }
      ],
      "primary_key": [
        "post_slug",
        "department_slug"
      ]
    },
    "jobs.register": {
      "columns": [
        {
          "name": "key",
          "definition": "text NOT NULL"
        },
        {
          "name": "title",
          "definition": "text NOT NULL"
        },
        {
          "name": "total",
          "definition": "integer DEFAULT 0 NOT NULL"
        },
        {
          "name": "named",
          "definition": "integer DEFAULT 0 NOT NULL"
        },
        {
          "name": "source",
          "definition": "text DEFAULT 'corpus'::text NOT NULL"
        }
      ],
      "primary_key": [
        "key"
      ]
    },
    "jobs.register_member": {
      "columns": [
        {
          "name": "register_key",
          "definition": "text NOT NULL"
        },
        {
          "name": "authority_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "ordinal",
          "definition": "integer DEFAULT 0 NOT NULL"
        }
      ],
      "primary_key": [
        "register_key",
        "authority_slug"
      ]
    },
    "jobs.vacancy": {
      "columns": [
        {
          "name": "id",
          "definition": "bigint DEFAULT nextval('jobs.vacancy_id_seq'::regclass) NOT NULL"
        },
        {
          "name": "slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "corpus_id",
          "definition": "text NOT NULL"
        },
        {
          "name": "title",
          "definition": "text NOT NULL"
        },
        {
          "name": "authority_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "posts",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "notice_ref",
          "definition": "text"
        },
        {
          "name": "posted_on",
          "definition": "date"
        },
        {
          "name": "deadline",
          "definition": "date"
        },
        {
          "name": "selection_method",
          "definition": "text"
        },
        {
          "name": "origin",
          "definition": "text DEFAULT 'corpus'::text NOT NULL"
        },
        {
          "name": "source_file",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "source_url",
          "definition": "text"
        },
        {
          "name": "snapshot_at",
          "definition": "timestamp with time zone DEFAULT now() NOT NULL"
        },
        {
          "name": "kind",
          "definition": "text DEFAULT 'application-window'::text NOT NULL"
        }
      ],
      "primary_key": [
        "id"
      ]
    },
    "jobs.watch_config": {
      "columns": [
        {
          "name": "authority_slug",
          "definition": "text NOT NULL"
        },
        {
          "name": "host",
          "definition": "text"
        },
        {
          "name": "cadence",
          "definition": "text DEFAULT 'WARM'::text NOT NULL"
        },
        {
          "name": "listing_url",
          "definition": "text"
        },
        {
          "name": "parser_family",
          "definition": "text DEFAULT 'unassigned'::text NOT NULL"
        },
        {
          "name": "methods",
          "definition": "jsonb DEFAULT '[]'::jsonb NOT NULL"
        },
        {
          "name": "tls_profile",
          "definition": "text"
        },
        {
          "name": "deep_links",
          "definition": "text[] DEFAULT '{}'::text[] NOT NULL"
        },
        {
          "name": "district_path",
          "definition": "text"
        },
        {
          "name": "requests_per_day",
          "definition": "integer DEFAULT 4 NOT NULL"
        },
        {
          "name": "enabled",
          "definition": "boolean DEFAULT true NOT NULL"
        },
        {
          "name": "verified_by",
          "definition": "text DEFAULT 'agent'::text NOT NULL"
        },
        {
          "name": "verified_at",
          "definition": "timestamp with time zone DEFAULT now() NOT NULL"
        },
        {
          "name": "route_note",
          "definition": "text"
        }
      ],
      "primary_key": [
        "authority_slug"
      ]
    }
  }
});
function canonicalize(value){
 if(value===null||typeof value!=="object") return JSON.stringify(value);
 if(Array.isArray(value)) return "["+value.map(canonicalize).join(",")+"]";
 return "{"+Object.keys(value).sort().map(key=>JSON.stringify(key)+":"+canonicalize(value[key])).join(",")+"}";
}
export const EXPECTED_SCHEMA_DESCRIPTOR_ID = CANONICAL_SCHEMA_DESCRIPTOR.descriptor_id;
export const EXPECTED_SCHEMA_DESCRIPTOR_VERSION = CANONICAL_SCHEMA_DESCRIPTOR.descriptor_version;
export const EXPECTED_SCHEMA_FINGERPRINT = createHash("sha256").update(canonicalize(CANONICAL_SCHEMA_DESCRIPTOR),"utf8").digest("hex");
