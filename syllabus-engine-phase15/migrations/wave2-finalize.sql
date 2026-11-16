with assembled as (
 select string_agg(contents,'' order by part_no) as payload, count(*) as n, min(part_no) as first, max(part_no) as last
 from public.apexia_editorial_blueprint_upload_chunks
 where bundle_sha256='f775555964f99c23424d185edf8857d8656f229b8be5fa7746de4331a7fe4e85'
), verified as (
 select payload::jsonb as doc from assembled
 where n=80 and first=0 and last=79
 and encode(extensions.digest(convert_to(payload,'UTF8'),'sha256'),'hex')='f775555964f99c23424d185edf8857d8656f229b8be5fa7746de4331a7fe4e85'
 and exists (select 1 from public.apexia_editorial_blueprint_versions where bundle_sha256='ce2b5ad09f49f844ab42cb064381c4c205b0b4aaf2efaf454355da4519e63f6f')
), inserted as (
 insert into public.apexia_editorial_blueprint_versions(bundle_sha256,layer_status,official_eligibility_verified,official_pattern_verified,disclaimer,layer_mapping,document)
 select 'f775555964f99c23424d185edf8857d8656f229b8be5fa7746de4331a7fe4e85','POPULATED_EDITORIAL_BASELINE_V1',false,false,
 'Owner-directed editorial study blueprint; not an official syllabus, eligibility determination, current selection scheme, or completeness certification.',
 '{"officialEvidenceLayer":"source-specific status and caveats retained","editorialBlueprintLayer":"owner-directed curriculum study plan; not official coverage","portfolioScope":"portfolio unions are not independently verified routes"}'::jsonb,doc from verified
 where jsonb_array_length(doc->'profiles')=50 and jsonb_array_length(doc->'subjectClusters')=16 and jsonb_array_length(doc->'microTopics')=238 and jsonb_array_length(doc->'overlapMatrix')=2500
 and (select sum(jsonb_array_length(t->'subConceptRecords')) from jsonb_array_elements(doc->'microTopics') t)=1905
 and not exists(select 1 from jsonb_array_elements(doc->'overlapMatrix') x where x->'officialEvidenceOverlapPct' is distinct from 'null'::jsonb)
 on conflict (bundle_sha256) do nothing returning bundle_sha256
) select count(*) as inserted_rows from inserted;
