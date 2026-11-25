#!/usr/bin/env python3
"""Break-it proof (directive §10): PASS baseline -> defect causes FAIL -> restore causes PASS.

Each defect is applied to a TEMPORARY COPY of app/jobs/_watch and app/jobs/_tests/m5. The repository
working tree is never mutated. Output is recorded to docs/m5/evidence/breakit/breakit_results.txt
with the raw unittest exit code and the sha256 of the untouched source file before and after.
"""
import hashlib
import os
import shutil
import subprocess
import sys
import tempfile

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
SRC_WATCH = os.path.join(REPO, "app/jobs/_watch")
SRC_TESTS = os.path.join(REPO, "app/jobs/_tests/m5")
OUT = os.path.join(REPO, "docs/m5/evidence/breakit/breakit_results.txt")

# (label, file relative to _watch, exact old text, new text, test module that must fail)
DEFECTS = [
    ("D1 panel-door false positive re-enabled", "contract.py",
     r'("panel", r"\bpann?el\b(?!\s+doors?\b)"', r'("panel", r"\bpann?el\b"',
     "test_classification_cases"),
    ("D2 amendment-act false positive re-enabled", "contract.py",
     r'\bamendment\s+(?:to|of|in)\b|', r'amendment|',
     "test_classification_cases"),
    ("D3 tender guard removed", "contract.py",
     "            if tender and kind in TENDER_BLOCKED:\n                continue  # tender-type titles are never Application/Result/Panel; keep looking\n",
     "",
     "test_classification_cases"),
    ("D4 only first attachment kept", "reader_table.py",
     '            atts.append({"url": urljoin(listing_url, lk["href"].strip()), "label": _norm("".join(lk["text"]))})',
     '            atts.append({"url": urljoin(listing_url, lk["href"].strip()), "label": _norm("".join(lk["text"]))}); break',
     "test_contract"),
    ("D5 Stage 2 accepts altered card", "contract.py",
     '    if card["card_sha256"] != expect:\n        raise CardError("stage1 card altered: card_sha256 does not match body")',
     '    if False:\n        raise CardError("stage1 card altered: card_sha256 does not match body")',
     "test_contract"),
]


def sha(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest()


def run_suite(root):
    env = dict(os.environ, PYTHONDONTWRITEBYTECODE="1")
    p = subprocess.run([sys.executable, "-m", "unittest", "discover", "-s", os.path.join(root, "app/jobs/_tests/m5"),
                        "-p", "test_*.py"], cwd=root, capture_output=True, text=True, env=env)
    tail = (p.stderr or "").strip().splitlines()[-3:]
    return p.returncode, tail


def make_copy(tmp):
    root = tempfile.mkdtemp(prefix="repo_", dir=tmp)
    os.makedirs(os.path.join(root, "app/jobs"), exist_ok=True)
    shutil.copytree(SRC_WATCH, os.path.join(root, "app/jobs/_watch"))
    shutil.copytree(SRC_TESTS, os.path.join(root, "app/jobs/_tests/m5"),
                    ignore=shutil.ignore_patterns("__pycache__"))
    return root


def main():
    lines = []
    before = {f: sha(os.path.join(SRC_WATCH, f)) for f in ("contract.py", "reader_table.py")}
    with tempfile.TemporaryDirectory() as tmp:
        base_root = make_copy(tmp)
        rc, tail = run_suite(base_root)
        lines.append(f"BASELINE exit={rc} :: {' | '.join(tail)}")
        for label, fname, old, new, _module in DEFECTS:
            root = make_copy(tmp)
            target = os.path.join(root, "app/jobs/_watch", fname)
            text = open(target, encoding="utf-8").read()
            if text.count(old) != 1:
                lines.append(f"{label}: SKIPPED (anchor count {text.count(old)})")
                continue
            open(target, "w", encoding="utf-8").write(text.replace(old, new))
            rc_bad, tail_bad = run_suite(root)
            lines.append(f"{label} -> exit={rc_bad} ({'FAIL as required' if rc_bad else 'NOT DETECTED'}) :: {' | '.join(tail_bad)}")
            # restore: fresh copy from the untouched source
            root2 = make_copy(tmp)
            rc_ok, tail_ok = run_suite(root2)
            lines.append(f"{label} restored -> exit={rc_ok} ({'PASS' if rc_ok == 0 else 'FAIL'})")
    after = {f: sha(os.path.join(SRC_WATCH, f)) for f in ("contract.py", "reader_table.py")}
    lines.append("source sha256 before: " + json_dump(before))
    lines.append("source sha256 after : " + json_dump(after))
    lines.append("source unchanged by proof: " + str(before == after))
    text = "\n".join(lines) + "\n"
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    open(OUT, "w", encoding="utf-8").write(text)
    print(text)
    return 0 if before == after else 1


def json_dump(d):
    return "{" + ", ".join(f"{k}={v[:16]}" for k, v in sorted(d.items())) + "}"


if __name__ == "__main__":
    sys.exit(main())
