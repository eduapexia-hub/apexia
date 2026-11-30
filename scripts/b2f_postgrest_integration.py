#!/usr/bin/env python3
"""Validation-only real Auth/JWT and PostgREST integration probe for B2F.

Requires SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.
The service-role key must be supplied as a protected GitHub Actions secret.
Creates random synthetic Auth users and resource fixtures, then deletes them.
Stage 1/Stage 2 persistence rows are intentionally immutable to service_role;
the script prints a narrowly scoped SQL cleanup statement for those rows.
Never run against production.
"""
from __future__ import annotations

import json
import os
import secrets
import sys
import uuid
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "app" / "jobs" / "_watch"))

from contract import build_stage1, build_stage2  # noqa: E402
from persistence import M5SupabasePersister  # noqa: E402

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
ANON_KEY = os.environ.get("SUPABASE_ANON_KEY", "")
SERVICE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
ENRICHMENT_VERSION = "b2f-http-integration-1"


def request(method: str, path: str, api_key: str, *, token: str | None = None,
            payload=None, prefer: str | None = None):
    headers = {
        "apikey": api_key,
        "Authorization": f"Bearer {token or api_key}",
        "Accept": "application/json",
    }
    data = None
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    if prefer:
        headers["Prefer"] = prefer
    req = Request(f"{SUPABASE_URL}{path}", data=data, headers=headers, method=method)
    try:
        with urlopen(req, timeout=25) as response:
            raw = response.read()
            parsed = json.loads(raw.decode("utf-8")) if raw else None
            return response.status, parsed
    except HTTPError as exc:
        raw = exc.read(2048).decode("utf-8", errors="replace")
        try:
            parsed = json.loads(raw) if raw else None
        except json.JSONDecodeError:
            parsed = None
        return exc.code, parsed
    except URLError as exc:
        raise RuntimeError(f"Supabase transport failed for {method} {path}: {exc.reason}") from None


def require_status(status: int, allowed: tuple[int, ...], label: str):
    if status not in allowed:
        raise RuntimeError(f"{label}: unexpected HTTP {status}")


def create_auth_user(label: str):
    email = f"b2f-{label}-{uuid.uuid4().hex}@example.invalid"
    password = secrets.token_urlsafe(32)
    status, body = request(
        "POST", "/auth/v1/admin/users", SERVICE_KEY,
        payload={
            "email": email,
            "password": password,
            "email_confirm": True,
            "user_metadata": {"name": f"B2F synthetic {label}"},
        },
    )
    require_status(status, (200, 201), f"create synthetic {label} user")
    user_id = (body or {}).get("id")
    if not user_id:
        raise RuntimeError(f"create synthetic {label} user: response omitted id")
    return {"id": user_id, "email": email, "password": password}


def sign_in(user):
    status, body = request(
        "POST", "/auth/v1/token?grant_type=password", ANON_KEY,
        payload={"email": user["email"], "password": user["password"]},
    )
    require_status(status, (200,), "Auth password sign-in")
    token = (body or {}).get("access_token")
    if not token:
        raise RuntimeError("Auth password sign-in: response omitted access_token")
    return token


def set_owner_role(user_id: str):
    query = urlencode({"id": f"eq.{user_id}"})
    status, body = request(
        "PATCH", f"/rest/v1/profiles?{query}", SERVICE_KEY,
        payload={"role": "owner"}, prefer="return=representation",
    )
    require_status(status, (200, 204), "set synthetic owner profile role")
    if isinstance(body, list) and body and body[0].get("role") != "owner":
        raise RuntimeError("synthetic owner profile role did not persist")
    status, rows = request(
        "GET", f"/rest/v1/profiles?{query}&select=id,role&limit=1", SERVICE_KEY,
    )
    require_status(status, (200,), "read synthetic owner profile")
    if not isinstance(rows, list) or len(rows) != 1 or rows[0].get("role") != "owner":
        raise RuntimeError("synthetic owner profile role read-back failed")


def resource_row(resource_id: str, title: str, status: str):
    return {
        "id": resource_id,
        "title": title,
        "description": "Synthetic B2F validation-only fixture; automatically cleaned.",
        "file_url": f"https://example.invalid/b2f-auth/{resource_id}.pdf",
        "file_kind": "PDF",
        "is_premium": False,
        "status": status,
    }


def get_resources(token: str, ids: list[str]):
    query = urlencode({
        "select": "id,status,title",
        "id": f"in.({','.join(ids)})",
        "order": "id.asc",
    })
    status, rows = request(
        "GET", f"/rest/v1/resources?{query}", ANON_KEY, token=token,
    )
    require_status(status, (200,), "read resources with JWT")
    if not isinstance(rows, list):
        raise RuntimeError("resources JWT read did not return an array")
    return rows


def delete_auth_user(user_id: str):
    status, _ = request("DELETE", f"/auth/v1/admin/users/{user_id}", SERVICE_KEY)
    require_status(status, (200, 204, 404), "delete synthetic Auth user")


def validate_target():
    if not SUPABASE_URL or not ANON_KEY or not SERVICE_KEY:
        raise RuntimeError("SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY are required")
    parsed = urlsplit(SUPABASE_URL)
    if (
        parsed.scheme != "https"
        or parsed.hostname != "pvrkpqtajiitmogvorwz.supabase.co"
        or parsed.port not in (None, 443)
        or parsed.username is not None
        or parsed.password is not None
        or parsed.path not in ("", "/")
        or parsed.query
        or parsed.fragment
    ):
        raise RuntimeError("Refusing to run: SUPABASE_URL is not the exact approved B2F validation project")
    if ANON_KEY == SERVICE_KEY:
        raise RuntimeError("Refusing to run: anon and service-role credentials must be distinct")


def main():
    # Validate the exact target before making any Auth or PostgREST request.
    validate_target()

    users = []
    resource_ids = []
    persistence_hash = None
    owner_created_id = str(uuid.uuid4())
    published_id = str(uuid.uuid4())
    draft_id = str(uuid.uuid4())
    student_attempt_id = str(uuid.uuid4())
    resource_ids.extend([published_id, draft_id, owner_created_id, student_attempt_id])

    try:
        student = create_auth_user("student")
        users.append(student)
        owner = create_auth_user("owner")
        users.append(owner)
        set_owner_role(owner["id"])

        student_token = sign_in(student)
        owner_token = sign_in(owner)

        status, created = request(
            "POST", "/rest/v1/resources", SERVICE_KEY,
            payload=[
                resource_row(published_id, "B2F JWT published fixture", "published"),
                resource_row(draft_id, "B2F JWT draft fixture", "draft"),
            ],
            prefer="return=representation",
        )
        require_status(status, (201,), "create synthetic resources")
        if not isinstance(created, list) or len(created) != 2:
            raise RuntimeError("synthetic resource creation did not return two rows")

        anon_rows = get_resources(ANON_KEY, [published_id, draft_id])
        student_rows = get_resources(student_token, [published_id, draft_id])
        owner_rows = get_resources(owner_token, [published_id, draft_id])
        if {row["id"] for row in anon_rows} != {published_id}:
            raise RuntimeError("anon did not see exactly the published resource")
        if {row["id"] for row in student_rows} != {published_id}:
            raise RuntimeError("student JWT did not see exactly the published resource")
        if {row["id"] for row in owner_rows} != {published_id, draft_id}:
            raise RuntimeError("owner JWT did not see both published and draft resources")
        print("PASS Auth-issued JWT reads: anon=published-only; student=published-only; owner=published+draft")

        status, _ = request(
            "POST", "/rest/v1/resources", ANON_KEY, token=student_token,
            payload=[resource_row(student_attempt_id, "B2F student insert must fail", "published")],
            prefer="return=representation",
        )
        require_status(status, (401, 403), "student JWT resource INSERT denial")
        print(f"PASS student JWT INSERT denied (HTTP {status})")

        query = urlencode({"id": f"eq.{published_id}"})
        status, _ = request(
            "PATCH", f"/rest/v1/resources?{query}", ANON_KEY, token=student_token,
            payload={"title": "B2F student update must not persist"},
            prefer="return=representation",
        )
        require_status(status, (200, 204, 401, 403), "student JWT resource UPDATE denial")
        service_status, stored = request(
            "GET", f"/rest/v1/resources?{query}&select=id,title,status", SERVICE_KEY,
        )
        require_status(service_status, (200,), "verify student update did not persist")
        if not isinstance(stored, list) or len(stored) != 1 or stored[0].get("title") != "B2F JWT published fixture":
            raise RuntimeError("student JWT UPDATE changed the published resource")
        print("PASS student JWT UPDATE blocked; service-role read-back unchanged")

        status, owner_inserted = request(
            "POST", "/rest/v1/resources", ANON_KEY, token=owner_token,
            payload=[resource_row(owner_created_id, "B2F owner insert fixture", "draft")],
            prefer="return=representation",
        )
        require_status(status, (201,), "owner JWT resource INSERT")
        if not isinstance(owner_inserted, list) or len(owner_inserted) != 1:
            raise RuntimeError("owner JWT INSERT did not return one row")
        owner_query = urlencode({"id": f"eq.{owner_created_id}"})
        status, owner_updated = request(
            "PATCH", f"/rest/v1/resources?{owner_query}", ANON_KEY, token=owner_token,
            payload={"title": "B2F owner update passed"},
            prefer="return=representation",
        )
        require_status(status, (200,), "owner JWT resource UPDATE")
        if not isinstance(owner_updated, list) or len(owner_updated) != 1 or owner_updated[0].get("title") != "B2F owner update passed":
            raise RuntimeError("owner JWT UPDATE did not return the updated row")
        print("PASS owner JWT INSERT and UPDATE")

        capture = {
            "method": "b2f-validation-http-test",
            "captured_at": datetime.now(timezone.utc).isoformat(),
            "page": 1,
        }
        item = {
            "title": "B2F synthetic persistence integration fixture",
            "description": "Synthetic validation-only fixture; never a real notice.",
            "start_raw": None,
            "start_date": None,
            "end_raw": None,
            "end_date": None,
            "attachments": [],
            "limitations": ["synthetic_validation_fixture"],
            "source_fields": {"test_fixture": True},
        }
        card = build_stage1(
            item,
            authority_slug="b2f-ci-http",
            host="example.invalid",
            source_url="https://example.invalid/b2f-ci/source",
            listing_url="https://example.invalid/b2f-ci/list",
            capture=capture,
            origin="synthetic_validation_test",
        )
        enrichment = build_stage2(card)
        persistence_hash = card["card_sha256"]
        print(f"PERSISTENCE_CLEANUP_CARD_SHA256={persistence_hash}")
        result = {
            "state": "ITEMS",
            "reason_code": "COMPLETE_BATCH_EMITTED",
            "stage1_cards": [card],
            "stage2_records": [enrichment],
        }
        persister = M5SupabasePersister(SUPABASE_URL, SERVICE_KEY)
        first = persister.persist_batch(result, enrichment_version=ENRICHMENT_VERSION)
        second = persister.persist_batch(result, enrichment_version=ENRICHMENT_VERSION)
        if first.get("state") != "PERSISTED" or second.get("state") != "PERSISTED":
            raise RuntimeError("Stage 1/Stage 2 REST persistence did not complete")
        if (
            first.get("stage1_inserted_or_verified") != 1
            or first.get("stage2_inserted_or_verified") != 1
            or second.get("stage1_inserted_or_verified") != 1
            or second.get("stage2_inserted_or_verified") != 1
        ):
            raise RuntimeError("Stage 1/Stage 2 REST write/read-back counts are incorrect")
        print("PASS Stage 1/Stage 2 service-role PostgREST write/read-back and idempotent retry")

        stage1_query = urlencode({"card_sha256": f"eq.{persistence_hash}"})
        stage2_query = urlencode({
            "stage1_card_sha256": f"eq.{persistence_hash}",
            "enrichment_version": f"eq.{ENRICHMENT_VERSION}",
        })
        for table, query in (
            ("m5_stage1_cards", stage1_query),
            ("m5_stage2_enrichments", stage2_query),
        ):
            status, _ = request(
                "PATCH", f"/rest/v1/{table}?{query}", SERVICE_KEY,
                payload={"schema_version": "tamper-attempt"},
                prefer="return=representation",
            )
            require_status(status, (401, 403), f"{table} UPDATE denial")
            status, _ = request("DELETE", f"/rest/v1/{table}?{query}", SERVICE_KEY)
            require_status(status, (401, 403), f"{table} DELETE denial")
        persister.persist_batch(result, enrichment_version=ENRICHMENT_VERSION)
        print("PASS Stage 1/Stage 2 REST UPDATE/DELETE denied; immutable read-back preserved")
        print(f"PERSISTENCE_CLEANUP_ENRICHMENT_VERSION={ENRICHMENT_VERSION}")
        print("PERSISTENCE_CLEANUP_REQUIRED=true")
    finally:
        cleanup_errors = []
        if resource_ids:
            try:
                query = urlencode({"id": f"in.({','.join(resource_ids)})"})
                status, _ = request("DELETE", f"/rest/v1/resources?{query}", SERVICE_KEY)
                if status not in (200, 204):
                    cleanup_errors.append(f"resource DELETE returned HTTP {status}")
                verify_status, remaining = request(
                    "GET", f"/rest/v1/resources?{query}&select=id", SERVICE_KEY,
                )
                require_status(verify_status, (200,), "verify resource fixture cleanup")
                if not isinstance(remaining, list) or remaining:
                    cleanup_errors.append("resource fixtures remain after cleanup")
            except Exception as exc:
                cleanup_errors.append(f"resource fixture cleanup/verification failed: {type(exc).__name__}")

        for user in reversed(users):
            try:
                delete_auth_user(user["id"])
                user_path = f"/auth/v1/admin/users/{user['id']}"
                verify_status, _ = request("GET", user_path, SERVICE_KEY)
                if verify_status != 404:
                    cleanup_errors.append(f"Auth user deletion not verified for synthetic user {user['id']}")
                profile_query = urlencode({"id": f"eq.{user['id']}"})
                profile_status, profiles = request(
                    "GET", f"/rest/v1/profiles?{profile_query}&select=id&limit=1", SERVICE_KEY,
                )
                require_status(profile_status, (200,), "verify synthetic profile cleanup")
                if not isinstance(profiles, list) or profiles:
                    cleanup_errors.append(f"profile remains for synthetic user {user['id']}")
            except Exception as exc:
                cleanup_errors.append(f"Auth/profile cleanup failed for synthetic user {user['id']}: {type(exc).__name__}")

        if persistence_hash:
            cleanup_sql = (
                "-- Run only in the SQL editor for apexia-b2f-validation (pvrkpqtajiitmogvorwz).\n"
                "-- Narrowly disables only the two M5 immutability triggers for this exact synthetic key.\n"
                "BEGIN;\n"
                "ALTER TABLE public.m5_stage2_enrichments DISABLE TRIGGER m5_stage2_append_only;\n"
                "ALTER TABLE public.m5_stage1_cards DISABLE TRIGGER m5_stage1_immutable;\n"
                "DELETE FROM public.m5_stage2_enrichments WHERE stage1_card_sha256 = '" + persistence_hash +
                "' AND enrichment_version = '" + ENRICHMENT_VERSION + "';\n"
                "DELETE FROM public.m5_stage1_cards WHERE card_sha256 = '" + persistence_hash + "';\n"
                "ALTER TABLE public.m5_stage1_cards ENABLE TRIGGER m5_stage1_immutable;\n"
                "ALTER TABLE public.m5_stage2_enrichments ENABLE TRIGGER m5_stage2_append_only;\n"
                "COMMIT;\n"
                "SELECT 'm5_stage1_cards' AS table_name, count(*) AS remaining FROM public.m5_stage1_cards WHERE card_sha256 = '" + persistence_hash + "' "
                "UNION ALL SELECT 'm5_stage2_enrichments', count(*) FROM public.m5_stage2_enrichments WHERE stage1_card_sha256 = '" + persistence_hash +
                "' AND enrichment_version = '" + ENRICHMENT_VERSION + "';"
            )
            print("PERSISTENCE_CLEANUP_SQL_BEGIN")
            print(cleanup_sql)
            print("PERSISTENCE_CLEANUP_SQL_END")
            print("PERSISTENCE_FIXTURE_CLEANUP=REQUIRES_VALIDATION_DB_OWNER_SQL_AND_ZERO_ROW_VERIFICATION")

        if cleanup_errors:
            for error in cleanup_errors:
                print(f"FAIL CLEANUP: {error}")
            # Preserve an earlier test exception; otherwise fail the workflow.
            if sys.exc_info()[0] is None:
                raise RuntimeError("Synthetic resource/Auth/profile cleanup was not fully verified")
        else:
            print("RESOURCE_AND_AUTH_FIXTURE_CLEANUP=VERIFIED")


if __name__ == "__main__":
    main()
