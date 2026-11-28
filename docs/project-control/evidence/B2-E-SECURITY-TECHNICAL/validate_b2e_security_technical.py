"""Deterministic B2-E security/technical scope validator; no network or writes."""
import ast
import csv
import re
import subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parents[4]
BASE_SHA = "cc8fee36b18250a33097a2ca5011a89d734b1bfc"
PURE_MODULES = (
 "app/jobs/_watch/contract.py","app/jobs/_watch/discovery.py","app/jobs/_watch/family_reader.py",
 "app/jobs/_watch/reader_table.py","app/jobs/_watch/source_capture.py","app/jobs/_watch/wp_dispatch.py",
 "app/jobs/_watch/wp_html.py","app/jobs/_watch/wp_profiles.py","app/jobs/_watch/wp_rest.py",
 "app/jobs/_watch/custom_wbcsc_reader.py","app/jobs/_watch/wbsetcl_reader.py")
ALLOWED_CHANGED = (
 "app/jobs/_watch/family_reader.py","app/jobs/_watch/wp_dispatch.py","app/jobs/_watch/wp_html.py","app/jobs/_watch/wp_rest.py",
 "app/jobs/_tests/m5/test_b2e_security_technical.py",".github/workflows/b2e-security-technical-validation.yml",
 "docs/project-control/evidence/B2-E-SECURITY-TECHNICAL/","docs/project-control/evidence/B2-A-SESSION49-RECOVERY/B2_REQUIREMENT_EVIDENCE_INVENTORY.csv",
 "docs/project-control/evidence/B2-A-SESSION49-RECOVERY/B2_GAP_BLOCKER_MATRIX.csv",
 "docs/project-control/CURRENT_STATE.md","docs/project-control/MASTER_ROADMAP.md","docs/project-control/WORK_REGISTER.csv",
 "docs/project-control/ACCEPTANCE_GATES.md","docs/project-control/BLOCKERS.md","docs/project-control/EVIDENCE_INDEX.md",
 "docs/project-control/SESSION_LOG.md","docs/project-control/README.md","docs/project-control/BRANCH_AUTHORITY.md",
 "docs/project-control/session-reports/README.md",
 "docs/project-control/session-reports/SESSION-2026-11-28-59-senior-B2-E-security-and-technical-validation.md")
FORBIDDEN_IMPORTS = {"requests","httpx","aiohttp","socket","subprocess","urllib.request"}
FORBIDDEN_PATTERNS = (re.compile(r"\b(?:eval|exec)\s*\("),re.compile(r"\bshell\s*=\s*True\b"),
 re.compile(r"\bverify\s*=\s*False\b"),re.compile(r"_create_unverified_context"),re.compile(r"pickle\.(?:load|loads)\s*\("))
def require(condition,message):
 if not condition: raise SystemExit("FAIL: "+message)
def main():
 require((ROOT/".git").exists(),"validator requires a full Git checkout")
 changed=subprocess.check_output(["git","diff","--name-only",BASE_SHA+"...HEAD"],cwd=ROOT,text=True).splitlines()
 unexpected=[p for p in changed if not any(p==a or p.startswith(a) for a in ALLOWED_CHANGED)]
 require(not unexpected,"B2-E changed paths outside allowlist: "+", ".join(unexpected))
 for relative in PURE_MODULES:
  path=ROOT/relative; require(path.is_file(),"missing M5 reader module: "+relative)
  source=path.read_text(encoding="utf-8"); tree=ast.parse(source,filename=relative)
  for node in ast.walk(tree):
   names=set()
   if isinstance(node,ast.Import): names={a.name for a in node.names}
   elif isinstance(node,ast.ImportFrom): names={node.module or ""}
   blocked={name for name in names if name in FORBIDDEN_IMPORTS}
   require(not blocked,relative+" imports network/process module(s): "+", ".join(sorted(blocked)))
  for pattern in FORBIDDEN_PATTERNS:
   require(not pattern.search(source),relative+" contains prohibited execution/TLS/pickle pattern "+pattern.pattern)
 workflow=(ROOT/".github/workflows/b2e-security-technical-validation.yml").read_text(encoding="utf-8")
 require("contents: read" in workflow,"B2-E workflow must be read-only")
 require("contents: write" not in workflow,"B2-E workflow must not request write permission")
 require("pull_request_target" not in workflow,"privileged pull_request_target trigger is prohibited")
 require("github.event.pull_request.head.sha || github.sha" in workflow,"workflow must check out exact candidate SHA")
 inventory=ROOT/"docs/project-control/evidence/B2-A-SESSION49-RECOVERY/B2_REQUIREMENT_EVIDENCE_INVENTORY.csv"
 with inventory.open(encoding="utf-8-sig",newline="") as stream: rows=list(csv.DictReader(stream))
 ids=[row["requirement_id"] for row in rows]; require(len(ids)==len(set(ids)),"B2 inventory IDs must be unique")
 b2d=next((row for row in rows if row["requirement_id"]=="B2-D"),None)
 b2e=next((row for row in rows if row["requirement_id"]=="B2-E"),None)
 require(b2d is not None and "COMPLETE_WITH_QUALIFICATIONS" in b2d["validation_status"],"B2-D qualified acceptance must remain visible")
 require(b2e is not None,"B2-E inventory row is missing")
 print("B2-E security/change-boundary validator PASS")
 print(f"Changed paths checked: {len(changed)}; M5 pure modules checked: {len(PURE_MODULES)}")
 print("Workflow permissions: contents: read; no privileged pull_request_target trigger")
 print("B2-D remains separately qualified; B2-E does not close B2/G-02/CF-M5-07/M5")
if __name__=="__main__": main()
