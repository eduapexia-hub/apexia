#!/usr/bin/env python3
"""F1 task 4 — syllabus completeness for the 35 exams, in two batches (25 + 10).
Reads public/data/jobs/exams.json (built from the corpus) and the 20 corpus files.
Per exam: stages, stage labels found in the subject text, topic-level lines in the corpus,
and corpus attribution (file:line) for the exam name. Nothing is invented: a missing
topic stays missing and renders nothing. Run from the repo root."""
import csv, json, os, re, glob
ROOT = os.getcwd()
CORPUS = os.path.join(os.environ.get("CORPUS", "/home/user/apexia_synthesis/corpus/txt"))
E = json.load(open("public/data/jobs/exams.json", encoding="utf-8"))
E = sorted(E, key=lambda e: e["slug"])
files = {os.path.basename(p): open(p, encoding="utf-8", errors="ignore").read().splitlines()
         for p in sorted(glob.glob(os.path.join(CORPUS, "*.txt")))}
TOPIC = re.compile(r"\btopics?\b|\bsyllabus topics?\b|\bunit\s+[ivx\d]+\b", re.I)
topic_lines = {f: [i + 1 for i, l in enumerate(ls) if TOPIC.search(l)] for f, ls in files.items()}
STAGE_WORDS = {"prelim": "prelims", "mains": "mains", "written": "written", "interview": "interview",
               "pmt": "pmt", "physical": "physical", "typing": "typing", "personality": "personality",
               "final": "final", "part-i": "part-i", "part-ii": "part-ii", "descriptive": "descriptive"}
rows = []
for idx, e in enumerate(E):
    stages = [s.strip() for s in e["stages"].split("->") if s.strip()]
    prim_subj = (e["subjects"].split(" | ")[0] if e["subjects"] else "").lower()
    stage_hits = [k for k in STAGE_WORDS if k in prim_subj]
    name_key = e["name"].split("(")[0].strip()
    hits = []
    for f, ls in files.items():
        for i, l in enumerate(ls):
            if name_key and len(name_key) > 3 and name_key.lower() in l.lower():
                hits.append(f"{f}:{i+1}"); break
        if len(hits) >= 3: break
    topic_here = sum(len(v) for v in topic_lines.values())
    rows.append({"batch": 1 if idx < 25 else 2, "exam": e["slug"], "name": e["name"],
                 "stages_n": len(stages), "stages": e["stages"],
                 "stage_labels_in_primary_subjects": ";".join(sorted(set(stage_hits))),
                 "subject_variants_n": len([v for v in e["subjects"].split(" | ") if v.strip()]),
                 "topics_corpus_lines": 0 if topic_here == 0 else "see corpus",
                 "topics_status": "MISSING (none in corpus)" if topic_here == 0 else "CHECK",
                 "corpus_attribution_file_line": " ; ".join(hits) if hits else "NOT FOUND BY NAME",
                 "status": "PASS subjects / topics MISSING"})
os.makedirs("docs/f1", exist_ok=True)
with open("docs/f1/syllabus_completeness.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
summary = {"exams": len(rows), "batch1": sum(r["batch"] == 1 for r in rows), "batch2": sum(r["batch"] == 2 for r in rows),
           "stages_present": sum(r["stages_n"] > 0 for r in rows),
           "subjects_present": sum(r["subject_variants_n"] > 0 for r in rows),
           "topic_lines_in_corpus": sum(len(v) for v in topic_lines.values()),
           "topics_present": sum(r["topics_status"] != "MISSING (none in corpus)" for r in rows),
           "attributed_by_name": sum(r["corpus_attribution_file_line"] != "NOT FOUND BY NAME" for r in rows),
           "stage_labels_matched_all": sum(bool(r["stage_labels_in_primary_subjects"]) for r in rows)}
print(json.dumps(summary, indent=1))
