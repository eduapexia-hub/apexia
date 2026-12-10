const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escape untrusted values before inserting them into HTML text or quoted attributes. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}

/**
 * Accept only absolute HTTPS links without credentials or non-standard ports.
 * This is an injection/scheme guard, not an official-domain allowlist.
 */
export function safeHttpsUrl(value: unknown, fallback: string): string {
  if (typeof value !== "string" || value.length > 2048 || /[\u0000-\u0020\u007f]/.test(value)) {
    return fallback;
  }

  try {
    const parsed = new URL(value);
    if (
      parsed.protocol !== "https:" ||
      !parsed.hostname ||
      parsed.username !== "" ||
      parsed.password !== "" ||
      (parsed.port !== "" && parsed.port !== "443")
    ) {
      return fallback;
    }
    return parsed.href;
  } catch {
    return fallback;
  }
}

/** Remove line breaks/control characters and bound the externally displayed mail subject. */
export function safeMailSubject(value: unknown, fallback = "Apexia update"): string {
  const clean = String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
  return clean || fallback;
}
