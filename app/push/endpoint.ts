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

const APP_ORIGINS = {
  production: "https://apexiawb.pages.dev",
  validation: "https://senior-b2f-r018-hardening-20.apexiawb.pages.dev",
} as const;

export type ApexiaEnvironment = keyof typeof PROJECT_REFS;

export function resolvePushFunctionUrl(
  configuredUrl: string | undefined | null,
  environment: string | undefined | null,
  runtimeOrigin?: string | null,
): string | null {
  if (!configuredUrl || configuredUrl.trim() !== configuredUrl) return null;
  if (environment !== "production" && environment !== "validation") return null;

  if (runtimeOrigin && runtimeOrigin !== APP_ORIGINS[environment]) return null;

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


/**
 * Resolve at call time, not module initialization, so the browser's actual
 * origin is checked. A preview running with accidentally copied production
 * build variables still cannot call the production Supabase function.
 */
export function getPushFunctionUrl(): string | null {
  const runtimeOrigin = typeof window === "undefined" ? null : window.location.origin;
  return resolvePushFunctionUrl(
    process.env.NEXT_PUBLIC_PUSH_FUNCTION_URL,
    process.env.NEXT_PUBLIC_APEXIA_ENV,
    runtimeOrigin,
  );
}
