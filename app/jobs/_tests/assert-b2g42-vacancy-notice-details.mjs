import assert from "node:assert/strict";
import { vacancyNoticeSourceLinks, recordedNoticeState } from "../_gen/vacancy-notice-detail.mjs";

const v = { source_url: "https://recruit.example/vacancy.pdf" };
const n = { href: "https://recruit.example/notice.pdf", public_state: "closed" };

assert.deepEqual(vacancyNoticeSourceLinks(v, n), [
  { href: "https://recruit.example/vacancy.pdf", label: "Source document recorded on the vacancy" },
  { href: "https://recruit.example/notice.pdf", label: "Linked notice document" },
]);
assert.deepEqual(vacancyNoticeSourceLinks({ source_url: "https://same.example/doc.pdf" }, { href: "https://same.example/doc.pdf" }), [
  { href: "https://same.example/doc.pdf", label: "Source document recorded on the vacancy" },
]);
assert.deepEqual(vacancyNoticeSourceLinks({}, { href: "https://notice.example/doc.pdf" }), [
  { href: "https://notice.example/doc.pdf", label: "Linked notice document" },
]);
assert.deepEqual(vacancyNoticeSourceLinks({ source_url: "http://insecure.example/a" }, { href: "javascript:alert(1)" }), []);
assert.deepEqual(vacancyNoticeSourceLinks({ source_url: "https://user:pass@host.example/a" }, { href: "ftp://host.example/a" }), []);
assert.equal(recordedNoticeState(n), "closed");
assert.equal(recordedNoticeState({ public_state: "  source-state-unrecognized  " }), "source-state-unrecognized");
assert.equal(recordedNoticeState({ public_state: null }), null);
assert.equal(recordedNoticeState({}), null);

// Source-record state remains a separate raw fact; helper never derives a deadline status from it.
assert.equal(recordedNoticeState({ public_state: "open" }), "open");
console.log("B2G-4.2 vacancy/notice detail fixtures: PASS (10 assertions)");
