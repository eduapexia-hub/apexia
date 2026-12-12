import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("install prompt is constrained to the viewport and wraps its content", () => {
  const pwa = read("../../components/PwaSetup.tsx");
  assert.match(pwa, /width: "min\(92vw, 34rem\)"/);
  assert.match(pwa, /maxWidth: "calc\(100vw - 24px\)"/);
  assert.match(pwa, /flexWrap: "wrap"/);
  assert.match(pwa, /whiteSpace: "normal"/);
  assert.match(pwa, /overflowWrap: "anywhere"/);
  assert.ok(pwa.includes('height: "max-content", maxHeight: hasStatusNotice ? `max(0px, calc(100vh - ${statusStackHeight}px - max(8px, env(safe-area-inset-top, 0px)) - env(safe-area-inset-bottom, 0px) - 28px))` : `calc(100vh - env(safe-area-inset-bottom, 0px) - 24px)`, overflowY: "auto"'));
  assert.doesNotMatch(pwa, /fontSize: 13, fontWeight: 800, whiteSpace: "nowrap"/);
});

test("install button text meets normal-text contrast against its darkest gradient stop", () => {
  const pwa = read("../../components/PwaSetup.tsx");
  assert.match(pwa, /color: "#654000", border: "2px solid #654000", borderRadius: 999, padding: "8px 16px"/);
});

test("install and dismiss control boundaries meet non-text contrast requirements", () => {
  const pwa = read("../../components/PwaSetup.tsx");
  assert.match(pwa, /border: "2px solid #654000"/);
  assert.match(pwa, /border: "1px solid #654000"/);
});

test("install prompt respects the bottom safe area", () => {
  const pwa = read("../../components/PwaSetup.tsx");
  assert.match(pwa, /bottom: "calc\(16px \+ env\(safe-area-inset-bottom, 0px\)\)"/);
});

test("install and dismiss controls have usable touch targets and an accessible name", () => {
  const pwa = read("../../components/PwaSetup.tsx");
  assert.match(pwa, /minHeight: 44/);
  assert.match(pwa, /minWidth: 44, minHeight: 44/);
  assert.match(pwa, /aria-label="Dismiss install prompt"/);
  assert.match(pwa, /role="group"\s+aria-label="Install Apexia"/);
});

test("global focus-visible indicator remains present", () => {
  const css = read("../../app/globals.css");
  assert.match(css, /:focus-visible\s*\{[^}]*outline:\s*3px solid/);
  assert.match(css, /outline-offset:\s*2px/);
});

test("reduced-motion preference disables the existing decorative motion", () => {
  const css = read("../../app/globals.css");
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /\.ticker-track, \.mega-throb, \.mega-pulse-card, \.mega-float, \.mega-dot \{ animation: none; \}/);
});

test("PWA offline state limits claims to previously saved integrity-checked content", () => {
  const pwa = read("../../components/PwaSetup.tsx");
  assert.match(pwa, /role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(pwa, /Previously saved, integrity-checked public pages, lessons and seed mocks may be available/i);
  assert.match(pwa, /live services and unsaved content need a connection/i);
  assert.doesNotMatch(pwa, /everything works offline|all content is available offline/i);
  assert.doesNotMatch(pwa, /caches\.open|caches\.match|cache\.put/);
});


test("install prompt moves below the measured notice stack and remains internally scrollable", () => {
  const pwa = read("../../components/PwaSetup.tsx");
  assert.ok(pwa.includes('top: hasStatusNotice ? `calc(max(8px, env(safe-area-inset-top, 0px)) + ${statusStackHeight}px + 12px)` : undefined'));
  assert.ok(pwa.includes('maxHeight: hasStatusNotice ? `max(0px, calc(100vh - ${statusStackHeight}px - max(8px, env(safe-area-inset-top, 0px)) - env(safe-area-inset-bottom, 0px) - 28px))` : `calc(100vh - env(safe-area-inset-bottom, 0px) - 24px)`'));
  assert.match(pwa, /overflowY: "auto"/);
  assert.ok(pwa.includes("setStatusStackHeight(node.getBoundingClientRect().height)"));
});

test("PWA status notices share a measured responsive stack instead of fixed offsets", () => {
  const pwa = read("../../components/PwaSetup.tsx");
  assert.match(pwa, /statusStackRef = useRef<HTMLDivElement | null>/);
  assert.match(pwa, /new ResizeObserver\(measure\)/);
  assert.match(pwa, /getBoundingClientRect\(\)\.height/);
  assert.match(pwa, /flexDirection: "column"/);
  assert.match(pwa, /gap: 8/);
  assert.match(pwa, /pointerEvents: "none"/);
  assert.match(pwa, /pointerEvents: "auto"/);
  assert.doesNotMatch(pwa, /top: offline \? 64 : 8/);
  assert.doesNotMatch(pwa, /top: offline \|\| registrationError \? 120 : 8/);
});
