# B2 Session 31 + Sessions 35–43 — reproducible validation results

- Candidate SHA tested: b166b31227d68537a440069cb15b45dd6fb3ec0a
- Date: 2026-11-28 (Asia/Kolkata)
- Scope: B2 evidence CSV integrity, 28-row route capture addendum, Session 31-37 non-corpus identity continuity, Session 38 family/platform rechecks, Session 39 WBSETCL capture integrity, Session 41 family evidence adjudication, Session 42 WBSETCL reader completeness, Session 43 WBSSC route capture and M5 offline unit tests.
- No canonical data, assignments, application data, database, security or deployment state was changed.

## Results

### B2 CSV integrity validator
- Command: /opt/hostedtoolcache/Python/3.13.18/x64/bin/python docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/validate_b2_csv_integrity.py
- Exit code: 0

      "blank_keys": 0,
      "duplicate_keys": 0,
      "malformed_rows": []
    },
    "B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv": {
      "rows": 5,
      "expected_rows": 5,
      "columns": 12,
      "key": "candidate_id",
      "unique_keys": 5,
      "blank_keys": 0,
      "duplicate_keys": 0,
      "malformed_rows": []
    }
  },
  "field_comparisons": {
    "historic_host_match": 214,
    "historic_name_match": 214,
    "historic_url_normalized_match": 214,
    "historic_status_match": 214,
    "historic_public_label_match": 207,
    "p4_host_match": 145,
    "assignment_slug_match": 62,
    "assignment_host_match": 62,
    "assignment_name_match": 62,
    "route_register_match": 44
  },
  "discrepancy_counts": {
    "PARSER_TAXONOMY_DIFFERENCE": 19,
    "LISTING_ROUTE_LITERAL_DIFFERENCE": 44,
    "PUBLIC_LABEL_DIFFERENCE": 7
  },
  "route_status_counts": {
    "NORMALIZED_DIFFERENT": 36,
    "NO_CURRENT_ROUTE": 7,
    "NORMALIZED_EQUIVALENT": 1
  },
  "hostless_partition": {
    "university_candidates": 28,
    "b1_candidate_links": 20,
    "neither": 2
  },
  "failures": [],
  "result": "PASS"
}

### B2 final integrity validator
- Command: /opt/hostedtoolcache/Python/3.13.18/x64/bin/python docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/validate_b2_final_integrity.py
- Exit code: 0

{
  "csv_files": 20,
  "data_rows": 1756,
  "failures": [],
  "result": "PASS"
}

### M5 offline unit suite
- Command: /opt/hostedtoolcache/Python/3.13.18/x64/bin/python -m unittest discover -s app/jobs/_tests/m5 -p test_*.py -v
- Exit code: 1

test_missing_pagination_metadata_is_partial (test_wp_rest.CollectionTests.test_missing_pagination_metadata_is_partial) ... ok
test_multi_page_and_all_attachments (test_wp_rest.CollectionTests.test_multi_page_and_all_attachments) ... ok
test_non_list_existing_attachments_fails_closed_without_exception (test_wp_rest.CollectionTests.test_non_list_existing_attachments_fails_closed_without_exception) ... ok
test_rel_next_chain_completes_without_wp_pagination_headers (test_wp_rest.CollectionTests.test_rel_next_chain_completes_without_wp_pagination_headers) ... ok
test_resolver_does_not_mutate_input_result (test_wp_rest.CollectionTests.test_resolver_does_not_mutate_input_result) ... ok
test_rest_error_and_bad_shape_are_not_empty (test_wp_rest.CollectionTests.test_rest_error_and_bad_shape_are_not_empty) ... ok
test_stage1_adapter_preserves_raw_wordpress_record_and_uses_real_contract (test_wp_rest.CollectionTests.test_stage1_adapter_preserves_raw_wordpress_record_and_uses_real_contract) ... ok
test_total_pages_without_next_link_is_partial_and_not_guessed (test_wp_rest.CollectionTests.test_total_pages_without_next_link_is_partial_and_not_guessed) ... ok
test_unresolved_media_relation_blocks_stage1_publication (test_wp_rest.CollectionTests.test_unresolved_media_relation_blocks_stage1_publication) ... ok
test_403_is_restricted_not_empty (test_wp_rest.DiscoveryTests.test_403_is_restricted_not_empty) ... ok
test_advertised_api_root (test_wp_rest.DiscoveryTests.test_advertised_api_root) ... ok
test_custom_type_uses_rest_base_and_excludes_private (test_wp_rest.DiscoveryTests.test_custom_type_uses_rest_base_and_excludes_private) ... ok
test_malformed_api_index_is_not_empty (test_wp_rest.DiscoveryTests.test_malformed_api_index_is_not_empty) ... ok
test_provisional_root_not_claimed_live (test_wp_rest.DiscoveryTests.test_provisional_root_not_claimed_live) ... ok

======================================================================
ERROR: test_b2_session44_notice_extraction (unittest.loader._FailedTest.test_b2_session44_notice_extraction)
----------------------------------------------------------------------
ImportError: Failed to import test module: test_b2_session44_notice_extraction
Traceback (most recent call last):
  File "/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/unittest/loader.py", line 403, in _find_test_path
    module = self._get_module_from_name(name)
  File "/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/unittest/loader.py", line 346, in _get_module_from_name
    __import__(name)
    ~~~~~~~~~~^^^^^^
  File "/home/runner/work/apexia/apexia/app/jobs/_tests/m5/test_b2_session44_notice_extraction.py", line 7, in <module>
    from b2_session44_extract_notice import DEFAULT_PDF, EXPECTED_SHA256, extract_pdf
  File "/home/runner/work/apexia/apexia/scripts/b2_session44_extract_notice.py", line 14, in <module>
    from pypdf import PdfReader
ModuleNotFoundError: No module named 'pypdf'


======================================================================
FAIL: test_all_three_pagination_pages_and_terminal_state_are_proven (test_b2_session45_wbsidcl_evidence_integrity.Session45WBSIDCLevidenceIntegrityTests.test_all_three_pagination_pages_and_terminal_state_are_proven)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/runner/work/apexia/apexia/app/jobs/_tests/m5/test_b2_session45_wbsidcl_evidence_integrity.py", line 64, in test_all_three_pagination_pages_and_terminal_state_are_proven
    self.assertIsNotNone(tbody, f"page {page} has no notice tbody")
    ~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: unexpectedly None : page 1 has no notice tbody

----------------------------------------------------------------------
Ran 233 tests in 0.598s

FAILED (failures=1, errors=1)

### 28-row route capture integrity
- Result: PASS
- Counts: {"candidate_rows": 28, "fetched": 9, "robots_skipped": 19, "robots_statuses": {"FETCHED:200": 6, "HTTP_ERROR:204": 17, "HTTP_ERROR:403": 1, "HTTP_ERROR:404": 4}, "route_statuses": {"FETCHED:200": 9, "SKIPPED_ROBOTS_POLICY:None": 19}}

### Project-control register integrity
- Result: PASS
- Counts: {"b2_status": "IN_PROGRESS", "residual_rows": 24, "work_register_rows": 17}

### Four WordPress HTML reader profiles against latest captured pages
- Result: PASS
- {"assignment_id": "M5-FA-006", "host": "calcuttatramways.com", "html_reader_items": 1, "html_reader_state": "ITEMS", "job_like_custom_types": [], "latest_route_http_status": 200, "latest_route_sha256": "10c19c56f861f3a86241aaa666f9e61f423c4aa3ddd20353652a8dba4670f3a3", "pagination_complete": true, "profile_id": "CTC-CAREER-CONTRACTUAL-BUS-DRIVER-LINK-GROUP-2026-11-25", "public_wp_v2_type_count": 15, "rest_interpretation": "No job-specific custom WP v2 type was exposed; the verified reader contract is the source-specific HTML profile, not a WP REST job feed.", "row_errors": 0}
- {"assignment_id": "M5-FA-032", "host": "scertwb.org", "html_reader_items": 8, "html_reader_state": "ITEMS", "job_like_custom_types": [], "latest_route_http_status": 200, "latest_route_sha256": "fd9154bc4ddc396332f96df8c843e9479457e26cee47334bd0bbefc7000ef9b1", "pagination_complete": true, "profile_id": "SCERTWB-NOTIFICATIONS-TABLE-2026-11-25", "public_wp_v2_type_count": 15, "rest_interpretation": "No job-specific custom WP v2 type was exposed; the verified reader contract is the source-specific HTML profile, not a WP REST job feed.", "row_errors": 0}
- {"assignment_id": "M5-FA-037", "host": "warehousingwb.com", "html_reader_items": 26, "html_reader_state": "ITEMS", "job_like_custom_types": [], "latest_route_http_status": 200, "latest_route_sha256": "32094bef8196dc0aafb6a2df5e5d34d4074288cf00807d807cb9c951aef3bac7", "pagination_complete": true, "profile_id": "WBSWC-JOB-OPPORTUNITIES-TABLE-2026-11-25", "public_wp_v2_type_count": 11, "rest_interpretation": "No job-specific custom WP v2 type was exposed; the verified reader contract is the source-specific HTML profile, not a WP REST job feed.", "row_errors": 0}
- {"assignment_id": "M5-FA-060", "host": "wbtidcl.com", "html_reader_items": 4, "html_reader_state": "ITEMS", "job_like_custom_types": [], "latest_route_http_status": 200, "latest_route_sha256": "15d42ba4aa54a3352cab847d06aac4bf94624156e7f038eb440738feae888ad7", "pagination_complete": true, "profile_id": "WBTIDCL-CAREERS-TABLE-2026-11-25", "public_wp_v2_type_count": 15, "rest_interpretation": "No job-specific custom WP v2 type was exposed; the verified reader contract is the source-specific HTML profile, not a WP REST job feed.", "row_errors": 0}

### 15-row family/reader addendum + Session 38 platform recheck integrity
- Result: PASS
- Counts: {"p4_only_rows": 11, "p4_route_captured_family_unresolved": 1, "rows": 15, "session38_family_promotions": 0, "session38_platform_rows": 11, "session41_assignment_changes": 0, "session41_family_rows": 1, "verified_html_profiles": 4}

### Non-corpus identity batches and Sessions 35–37 key/identity reconciliation
- Result: PASS
- Counts: {"audit_rows": 54, "canonical_or_assignment_changes": 0, "cumulative_reviewed": 54, "historical_batches": {"SESSION31": 14, "SESSION32": 6, "SESSION33": 6, "SESSION34": 6}, "prior_unique_canonical_keys_after_kalyani_mapping": 32, "prior_unique_raw_keys": 32, "reconciliation_rows": 54, "remaining_noncorpus_rows": 0, "session35_rows": 6, "session36_rows": 6, "session37_rows": 10}

### Session 39 WBSETCL robots-first capture integrity
- Result: PASS
- Counts: {"career_body_sha256": "5463af70abe922dfbf01a242d054dade254cf16322e773cff690c7e3d6f1f25b", "external_application_portal_fetched": false, "fetched_complete_routes": 2, "pdf_body_sha256": "148cdc4dd163c5cd87c31125803916ff64827e0baf1de99381c494e624e581c8", "pdf_bytes": 632086, "robots_http_status": 404, "routes": 2}

### Session 42 WBSETCL reader completeness integrity
- Result: PASS
- Counts: {"full_page_fixture_sha256": "5463af70abe922dfbf01a242d054dade254cf16322e773cff690c7e3d6f1f25b", "html_tr_count": 19, "notice_references": 17, "notice_rows": 18, "pagination_state": "CLIENT_SIDE_DATATABLE; ALL_ROWS_IN_INITIAL_HTML; AJAX_AND_SERVER_SIDE_NOT_OBSERVED; UI_NOT_INTERACTED", "parser_items": 18, "parser_notice_refs": 17, "parser_unreferenced": 1, "rows": 1, "unnumbered_recruitment_rows": 1}

### Session 43 WBSSC route/capture integrity
- Result: PASS
- Counts: {"external_hosts_fetched": 0, "large_pdf_state": "TOO_LARGE_NOT_SAVED", "listing_bytes": 81233, "listing_links": 73, "panel_pdf_bytes": 45586, "robots_http_status": 200, "routes": 4, "scribe_pdf_bytes": 61186}

Overall result: FAIL

A PASS here establishes structural reproducibility and offline regression only. It does not establish legal identity for all 268 authorities, route completeness, pagination completeness, classifier accuracy, persistence readiness or M5 acceptance.
