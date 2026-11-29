/**
 * Resolve the public push endpoint from explicit build-time configuration.
 * No fallback is permitted: a missing or cross-environment value disables
 * the browser push transport rather than risking a request to another project.
 */
const PROJECT_REFS = {
  production: "grpljrehqhauydoxvgwx",
  validation: "pvrkpqtajiitmogvorwz",
} as const;

const PUSH_FUNCTION_PATH = "/functions/v1/push-lifeline";

export type ApexiaEnvironment = keyof typeof PROJECT_REFS;

export function resolvePushFunctionUrl(
  configuredUrl: string | undefined | null,
  environment: string | undefined | null,
): string | null {
  if (!configuredUrl || configuredUrl.trim() !== configuredUrl) return null;
  if (environment !== "production" && environment !== "validation") return null;

  const expectedHost = `${PROJECT_REFS[environment]}.supabase.co`;
  try {
    const url = new URL(configuredUrl);
    if (
      url.protocol !== "https:" ||
      url.hostname !== expectedHost ||
      url.pathname !== PUSH_FUNCTION_PATH ||
      url.username !== "" ||
      url.password !== "" ||
      url.port !== "" ||
      url.search !== "" ||
      url.hash !== ""
    ) return null;
    return url.toString();
  } catch {
    return null;
  }
}
