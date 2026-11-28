#!/usr/bin/env python3
"""Loopback-only HTTP smoke test for the generated Cloudflare Pages static export."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.request import urlopen
import json

OUT = Path("out").resolve()
ROUTES = [
    ("/", "index.html", "html"), ("/practice.html", "practice.html", "html"),
    ("/daily-quiz.html", "daily-quiz.html", "html"), ("/pyq.html", "pyq.html", "html"),
    ("/tests.html", "tests.html", "html"), ("/tests/auto.html", "tests/auto.html", "html"),
    ("/tests/exam.html", "tests/exam.html", "html"), ("/tests/series.html", "tests/series.html", "html"),
    ("/exams.html", "exams.html", "html"), ("/learn.html", "learn.html", "html"),
    ("/sw.js", "sw.js", "text"), ("/bank/manifest.json", "bank/manifest.json", "json"),
    ("/bank/sampler.json", "bank/sampler.json", "json"),
]

def main():
    if not OUT.is_dir():
        raise SystemExit("FAIL: ./out static export directory is missing")
    missing = [target for _, target, _ in ROUTES if not (OUT / target).is_file()]
    if missing:
        raise SystemExit("FAIL: missing required export files: " + ", ".join(missing))
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(OUT)))
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    failures = []
    try:
        base = f"http://127.0.0.1:{server.server_port}"
        for route, target, kind in ROUTES:
            try:
                with urlopen(base + route, timeout=10) as response:
                    body, status = response.read(), response.status
                    content_type = response.headers.get("Content-Type", "")
                if status != 200 or not body:
                    raise ValueError(f"HTTP {status}, {len(body)} bytes")
                if kind == "html" and b"<html" not in body.lower():
                    raise ValueError("response is not an HTML document")
                if kind == "json":
                    json.loads(body.decode("utf-8"))
                print(f"PASS {route} -> {target} ({status}, {len(body)} bytes, {content_type})")
            except Exception as exc:
                failures.append(f"{route}: {type(exc).__name__}: {exc}")
                print(f"FAIL {route}: {type(exc).__name__}: {exc}")
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)
    if failures:
        raise SystemExit(f"B2-F static HTTP smoke FAILED: {len(failures)}/{len(ROUTES)} routes")
    print(f"B2-F static HTTP smoke PASS: {len(ROUTES)}/{len(ROUTES)} routes")
    print("LIMIT: local static HTTP only; no browser, Cloudflare edge or Supabase claim")

if __name__ == "__main__":
    main()
