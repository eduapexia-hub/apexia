-- M5 Stage 1 / Stage 2 persistence contract
-- Validation project only. Stage 1 is immutable; Stage 2 is append-only.
-- Canonical SHA-256 is verified by the trusted application boundary; PostgreSQL
-- enforces hash shape and consistency between the relational key and JSON payload.

CREATE TABLE public.m5_stage1_cards (
    card_sha256 text PRIMARY KEY
        CHECK (card_sha256 ~ '^[0-9a-f]{64}$'),
    schema_version text NOT NULL
        CHECK (schema_version = 'm5-contract/1'),
    authority_slug text NOT NULL CHECK (length(btrim(authority_slug)) > 0),
    host text NOT NULL CHECK (length(btrim(host)) > 0),
    source_url text NOT NULL CHECK (length(btrim(source_url)) > 0),
    listing_url text NOT NULL CHECK (length(btrim(listing_url)) > 0),
    origin text NOT NULL CHECK (length(btrim(origin)) > 0),
    card_json jsonb NOT NULL
        CHECK (jsonb_typeof(card_json) = 'object')
        CHECK (card_json ?& ARRAY[
            'schema_version', 'authority_slug', 'origin', 'host',
            'source_url', 'listing_url', 'title', 'description',
            'dates', 'attachments', 'capture', 'limitations',
            'source_fields', 'card_sha256'
        ])
        CHECK (jsonb_typeof(card_json->'dates') = 'object')
        CHECK (jsonb_typeof(card_json->'attachments') = 'array')
        CHECK (jsonb_typeof(card_json->'capture') = 'object')
        CHECK (jsonb_typeof(card_json->'limitations') = 'array')
        CHECK (jsonb_typeof(card_json->'source_fields') = 'object')
        CHECK (card_json->>'card_sha256' = card_sha256)
        CHECK (card_json->>'schema_version' = schema_version)
        CHECK (card_json->>'authority_slug' = authority_slug)
        CHECK (card_json->>'host' = host)
        CHECK (card_json->>'source_url' = source_url)
        CHECK (card_json->>'listing_url' = listing_url)
        CHECK (card_json->>'origin' = origin),
    captured_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.m5_stage1_cards IS
'Immutable M5 source-verbatim Stage 1 cards. Canonical SHA-256 must be verified by trusted application code before insert and after read-back.';

CREATE TABLE public.m5_stage2_enrichments (
    stage1_card_sha256 text NOT NULL
        REFERENCES public.m5_stage1_cards(card_sha256) ON DELETE RESTRICT,
    schema_version text NOT NULL
        CHECK (schema_version = 'm5-contract/1'),
    enrichment_version text NOT NULL
        CHECK (length(btrim(enrichment_version)) > 0),
    enrichment_json jsonb NOT NULL
        CHECK (jsonb_typeof(enrichment_json) = 'object')
        CHECK (enrichment_json ?& ARRAY[
            'schema_version', 'stage1_card_sha256', 'kind',
            'kind_label', 'kind_rule', 'kind_derived_from',
            'start_date_iso', 'start_date_derived_from',
            'end_date_iso', 'end_date_derived_from',
            'attachment_count'
        ])
        CHECK (enrichment_json->>'schema_version' = schema_version)
        CHECK (enrichment_json->>'stage1_card_sha256' = stage1_card_sha256),
    created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (stage1_card_sha256, enrichment_version)
);

COMMENT ON TABLE public.m5_stage2_enrichments IS
'Append-only, versioned M5 Stage 2 enrichments. Each row references one immutable Stage 1 checksum.';

CREATE FUNCTION public.m5_reject_immutable_mutation()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog
AS $function$
BEGIN
    RAISE EXCEPTION 'M5 persistence records are append-only; UPDATE and DELETE are prohibited'
        USING ERRCODE = '55000';
END;
$function$;

REVOKE ALL ON FUNCTION public.m5_reject_immutable_mutation() FROM PUBLIC, anon, authenticated, service_role;

CREATE TRIGGER m5_stage1_immutable
BEFORE UPDATE OR DELETE ON public.m5_stage1_cards
FOR EACH ROW EXECUTE FUNCTION public.m5_reject_immutable_mutation();

CREATE TRIGGER m5_stage2_append_only
BEFORE UPDATE OR DELETE ON public.m5_stage2_enrichments
FOR EACH ROW EXECUTE FUNCTION public.m5_reject_immutable_mutation();

ALTER TABLE public.m5_stage1_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.m5_stage2_enrichments ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.m5_stage1_cards FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public.m5_stage2_enrichments FROM PUBLIC, anon, authenticated, service_role;

GRANT SELECT, INSERT ON TABLE public.m5_stage1_cards TO service_role;
GRANT SELECT, INSERT ON TABLE public.m5_stage2_enrichments TO service_role;
