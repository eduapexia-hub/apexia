/* Apexia Live Pool — STEP 16 public read-bridge.
   Turns published Supabase rows (added by the owner in Admin Content Editors)
   into the exact shapes the public pages already use. Seed data stays the
   fallback everywhere: if the DB is empty/unreachable, pages look identical
   to before. RLS guarantees only published rows are ever visible here. */
import { getSupabase } from "@/lib/supabase";
import { dbPublished, dbList, type DbRow } from "@/lib/bridge";
import type { BankQ } from "@/lib/questionbank";
import type { MockTest, TestQ } from "@/lib/tests";

const str = (v: unknown, d = "") => (v === null || v === undefined ? d : String(v));
const num = (v: unknown, d = 0) => { const n = Number(v); return Number.isFinite(n) ? n : d; };
const clampDiff = (v: unknown): 1 | 2 | 3 => { const n = num(v, 1); return n <= 1 ? 1 : n >= 3 ? 3 : 2; };

let subjectsCache: Promise<Map<string, string>> | null = null;
export function subjectNameMap(): Promise<Map<string, string>> {
  if (!subjectsCache) subjectsCache = (async () => {
    const r = await dbList("subjects", { select: "id, name_en" });
    return new Map((r.ok ? r.data ?? [] : []).map((s) => [str(s.id), str(s.name_en)]));
  })();
  return subjectsCache;
}

/** Published DB questions → BankQ pool entries (merged with seed on pages). */
export async function fetchDbQuestions(strict = false): Promise<BankQ[]> {
  try {
    let rows: DbRow[];
    let names: Map<string, string>;
    if (strict) {
      const [questionsResult, subjectsResult] = await Promise.all([
        dbList("questions", { eq: ["status", "published"], limit: 1000 }),
        dbList("subjects", { select: "id, name_en" }),
      ]);
      if (!questionsResult.ok) throw new Error(questionsResult.error ?? "Published questions unavailable");
      if (!subjectsResult.ok) throw new Error(subjectsResult.error ?? "Subject lookup unavailable");
      rows = questionsResult.data ?? [];
      names = new Map((subjectsResult.data ?? []).map((s) => [str(s.id), str(s.name_en)]));
    } else {
      const [questionRows, subjectNames] = await Promise.all([dbPublished("questions", { limit: 1000 }), subjectNameMap()]);
      rows = questionRows;
      names = subjectNames;
    }
    const arr = (v: unknown) => (Array.isArray(v) && (v as unknown[]).length >= 2 ? (v as unknown[]).map((o) => str(o)) : undefined);
    return rows.filter((r) => Array.isArray(r.options_en) && (r.options_en as unknown[]).length >= 2).map((r) => ({
      q: str(r.q_en), options: (r.options_en as unknown[]).map((o) => str(o)), answer: num(r.answer_idx),
      why: str(r.why_en), subject: names.get(str(r.subject_id)) || str(r.topic, "General"), topic: str(r.topic, "General"),
      source: r.source_type === "PYQ" ? `PYQ ${str(r.pyq_year)}` : "Admin Question Bank",
      sourceType: r.source_type === "PYQ" ? "PYQ" as const : "ORIGINAL" as const, difficulty: clampDiff(r.difficulty),
      qBn: str(r.q_bn) || undefined, optionsBn: arr(r.options_bn), whyBn: str(r.why_bn) || undefined,
      qHi: str(r.q_hi) || undefined, optionsHi: arr(r.options_hi), whyHi: str(r.why_hi) || undefined,
    })).filter((q) => q.q && q.why);
  } catch (error) {
    if (strict) throw error;
    return [];
  }
}

/** Published DB tests with attached questions → playable MockTest shapes. */
export async function fetchDbTests(): Promise<MockTest[]> {
    const sb = getSupabase();
    if (!sb) throw new Error("Supabase client unavailable");
    const { data: testRows, error: testError } = await sb.from("tests").select("*").eq("status", "published").limit(200);
    if (testError) throw testError;
    const tests = (testRows ?? []) as DbRow[];
    if (!tests.length) return [];
    const names = await subjectNameMap();
    const out: MockTest[] = [];
    for (const t of tests) {
      const links = await sb.from("test_questions").select("question_id, sort").eq("test_id", str(t.id)).order("sort");
      if (links.error) throw links.error;
      const ids = (links.data ?? []).map((l) => str((l as DbRow).question_id));
      if (!ids.length) continue;
      const qs = await sb.from("questions").select("*").in("id", ids).eq("status", "published");
      if (qs.error) throw qs.error;
      const byId = new Map((qs.data ?? []).map((q) => [str((q as DbRow).id), q as DbRow]));
      const questions: TestQ[] = ids.map((id) => byId.get(id)).filter(Boolean).map((r) => ({
        q: str(r!.q_en), options: ((r!.options_en as unknown[]) ?? []).map((o) => str(o)), answer: num(r!.answer_idx),
        why: str(r!.why_en), subject: names.get(str(r!.subject_id)) || str(r!.topic, "General"), topic: str(r!.topic, "General"),
      })).filter((q) => q.q && q.options.length >= 2);
      if (!questions.length) continue;
      out.push({
        slug: `db-${str(t.slug)}`, title: str(t.title_en), exam: "Admin Mock · Live from Database",
        free: t.is_free !== false, minutes: num(t.minutes, 20), marksPerQ: num(t.marks_per_q, 1),
        negative: num(t.negative, 0.25), questions,
      });
    }
    return out;
}

export type DbLesson = { id: string; slug: string; title: string; titleBn: string; titleHi: string; inShort: string; inShortBn: string; inShortHi: string; body: string; bodyBn: string; bodyHi: string; free: boolean; mins: number };
export type DbChapter = { id: string; slug: string; title: string; lessons: DbLesson[] };
export type DbSubject = { id: string; slug: string; name: string; icon: string; tagline: string; chapters: DbChapter[] };

/** Published lessons tree (subjects/chapters are public-read; lessons published-only). */
export async function fetchDbLearnTree(strict = false): Promise<DbSubject[]> {
  try {
    const [subs, chas] = await Promise.all([
      dbList("subjects", { order: "sort" }),
      dbList("chapters", { order: "sort" }),
    ]);
    if (!subs.ok) {
      if (strict) throw new Error(subs.error ?? "Published subject list unavailable");
      return [];
    }
    if (!chas.ok && strict) throw new Error(chas.error ?? "Published chapter list unavailable");
    let less: DbRow[];
    if (strict) {
      const lessons = await dbList("lessons", { eq: ["status", "published"], limit: 500 });
      if (!lessons.ok) throw new Error(lessons.error ?? "Published lesson list unavailable");
      less = lessons.data ?? [];
    } else {
      less = await dbPublished("lessons", { limit: 500 });
    }
    const lessByChapter = new Map<string, DbLesson[]>();
    for (const l of less) {
      const arr = lessByChapter.get(str(l.chapter_id)) ?? [];
      arr.push({ id: str(l.id), slug: str(l.slug), title: str(l.title_en), titleBn: str(l.title_bn), titleHi: str(l.title_hi), inShort: str(l.in_short_en), inShortBn: str(l.in_short_bn), inShortHi: str(l.in_short_hi), body: str(l.body_en), bodyBn: str(l.body_bn), bodyHi: str(l.body_hi), free: l.is_free !== false, mins: num(l.mins, 10) });
      lessByChapter.set(str(l.chapter_id), arr);
    }
    const chBySubject = new Map<string, DbChapter[]>();
    for (const chapter of chas.ok ? chas.data ?? [] : []) {
      const arr = chBySubject.get(str(chapter.subject_id)) ?? [];
      arr.push({ id: str(chapter.id), slug: str(chapter.slug), title: str(chapter.title_en), lessons: lessByChapter.get(str(chapter.id)) ?? [] });
      chBySubject.set(str(chapter.subject_id), arr);
    }
    return (subs.data ?? []).map((s) => ({
      id: str(s.id), slug: str(s.slug), name: str(s.name_en), icon: str(s.icon, "📘"), tagline: str(s.tagline_en),
      chapters: (chBySubject.get(str(s.id)) ?? []).filter((chapter) => chapter.lessons.length > 0),
    })).filter((subject) => subject.chapters.length > 0);
  } catch (error) {
    if (strict) throw error;
    return [];
  }
}

/** One published exam by slug (for the live exam viewer). */
export async function fetchDbExam(slug: string): Promise<DbRow | null> {
  const sb = getSupabase();
  if (!sb) throw new Error("Supabase client unavailable");
  const { data, error } = await sb.from("exams").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  if (error) throw error;
  return data ? (data as DbRow) : null;
}

export type ExamHubData = {
  exam: DbRow;
  notices: DbRow[];
  tests: { slug: string; title: string; minutes: number; free: boolean; count: number }[];
  pyqs: BankQ[];
};

/** STEP 20: everything a full Exam Hub needs for a database exam —
    its verified notices, its playable tests and its verified PYQs. */
export async function fetchExamHubData(slug: string, strict = false): Promise<ExamHubData | null> {
  try {
    const sb = getSupabase(); if (!sb) { if (strict) throw new Error("Supabase client unavailable"); return null; }
    const exam = await fetchDbExam(slug);
    if (!exam) return null;
    const examId = str(exam.id);
    const [noticesRes, testsRes, pyqRes, names] = await Promise.all([
      sb.from("notifications_posts").select("*").eq("exam_id", examId).eq("status", "published").order("published_date", { ascending: false }),
      sb.from("tests").select("*").eq("exam_id", examId).eq("status", "published").order("created_at"),
      sb.from("questions").select("*").eq("pyq_exam_id", examId).eq("source_type", "PYQ").eq("status", "published"),
      subjectNameMap(),
    ]);
    if (strict && noticesRes.error) throw noticesRes.error;
    if (strict && testsRes.error) throw testsRes.error;
    if (strict && pyqRes.error) throw pyqRes.error;
    const tests: ExamHubData["tests"] = [];
    for (const t of testsRes.data ?? []) {
      const cnt = await sb.from("test_questions").select("*", { count: "exact", head: true }).eq("test_id", str((t as DbRow).id));
      if (strict && cnt.error) throw cnt.error;
      tests.push({ slug: str((t as DbRow).slug), title: str((t as DbRow).title_en), minutes: num((t as DbRow).minutes, 20), free: (t as DbRow).is_free !== false, count: cnt.count ?? 0 });
    }
    const pyqs: BankQ[] = (pyqRes.data ?? []).map((r) => {
      const row = r as DbRow;
      return {
        q: str(row.q_en), options: ((row.options_en as unknown[]) ?? []).map((o) => str(o)), answer: num(row.answer_idx),
        why: str(row.why_en), subject: names.get(str(row.subject_id)) || str(row.topic, "General"), topic: str(row.topic, "General"),
        source: `PYQ ${str(row.pyq_year)}`, sourceType: "PYQ" as const, difficulty: clampDiff(row.difficulty),
        qBn: str(row.q_bn) || undefined, whyBn: str(row.why_bn) || undefined, qHi: str(row.q_hi) || undefined, whyHi: str(row.why_hi) || undefined,
      };
    }).filter((q) => q.q && q.options.length >= 2);
    return { exam, notices: (noticesRes.data ?? []) as DbRow[], tests: tests.filter((t) => t.count > 0), pyqs };
  } catch (error) { if (strict) throw error; return null; }
}
