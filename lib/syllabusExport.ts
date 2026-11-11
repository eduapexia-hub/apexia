/* Step 579: build-time static syllabus-map export (Directive Step 4, B4).
   Source of truth for exam->syllabus relationships is Supabase
   `syllabus_map` (published rows). scripts/gen-syllabus-map.mjs runs on
   every build: if published DB rows exist they win; otherwise it falls
   back to the reconciled examPaths profiles and marks source accordingly.
   The exported JSON is committed as a validated snapshot so dev/tsc work
   without a build; examPaths consults it first, code profiles remain the
   fallback — public hubs never query the DB live. */
import data from "./syllabus-export.json";
import type { Priority } from "./examPaths";

interface ExportShape {
  version: number; source: string; hash: string;
  profiles: Record<string, Record<string, Record<string, string>>>;
}
const exp = data as unknown as ExportShape;

export const syllabusExportMeta = { version: exp.version, source: exp.source, hash: exp.hash };

export function exportedPriority(profileId: string, subject: string, unitSlug: string): Priority | undefined {
  const v = exp.profiles?.[profileId]?.[subject]?.[unitSlug];
  return v === "must" || v === "important" || v === "advanced" ? v : undefined;
}
