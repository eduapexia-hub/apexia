import { escapeHtml, safeHttpsUrl, safeMailSubject } from "./mail-content.ts";

function assertEquals(actual: unknown, expected: unknown, label: string): void {
  if (actual !== expected) {
    throw new Error(label + ": expected " + JSON.stringify(expected) + ", received " + JSON.stringify(actual));
  }
}

Deno.test("escapeHtml encodes all HTML text/attribute metacharacters", () => {
  assertEquals(
    escapeHtml('A&B <notice> "quoted" ' + "'single'"),
    "A&amp;B &lt;notice&gt; &quot;quoted&quot; &#39;single&#39;",
    "HTML escaping",
  );
});

Deno.test("safeHttpsUrl accepts normalized HTTPS source URLs", () => {
  const url = "https://recruitment.example.gov.in/notice?id=42";
  assertEquals(safeHttpsUrl(url, "/daily"), url, "HTTPS URL");
});

Deno.test("safeHttpsUrl rejects unsafe schemes, credentials, nonstandard ports and controls", () => {
  const fallback = "https://apexiawb.pages.dev/daily";
  const invalid = [
    "javascript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "http://example.gov.in/notice",
    "https://user:secret@example.gov.in/notice",
    "https://example.gov.in:8443/notice",
    "https://example.gov.in/notice\nX-Injected: yes",
    "not a URL",
  ];
  for (const value of invalid) {
    assertEquals(safeHttpsUrl(value, fallback), fallback, "fallback for " + JSON.stringify(value));
  }
  assertEquals(safeHttpsUrl(null, fallback), fallback, "fallback for non-string");
});

Deno.test("safeMailSubject strips control characters and bounds length", () => {
  assertEquals(safeMailSubject("Update\r\nBcc: victim@example.org"), "Update Bcc: victim@example.org", "header controls");
  assertEquals(safeMailSubject("   "), "Apexia update", "empty subject fallback");
  assertEquals(safeMailSubject("x".repeat(250)).length, 180, "maximum subject length");
});
