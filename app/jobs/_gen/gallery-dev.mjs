// Development only: writes the M2b component gallery to public/jobs/_gallery/ (LD5/LD6).
// Production builds never call this. The production gate (app/jobs/_tests/m2b/gallery-gate.mjs)
// fails the build if the gallery or any fixture reaches out/.
import { renderGallery } from "./gallery.mjs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const r = renderGallery(ROOT);
console.log(`gallery-dev: wrote public/${r.file} (${r.bytes} B) · labelled fixtures: ${r.fixtures}`);
