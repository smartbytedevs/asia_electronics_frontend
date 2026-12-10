import { createAuthClient } from "better-auth/react";

/**
 * Browser-side Better Auth client.
 *
 * The browser must call the exact origin that is serving the app so the
 * `/api/auth/*` request, the session cookie, and the Better Auth `baseURL`
 * all agree (including whether the user is on the `www` or apex domain).
 *
 * Production URLs are intentionally hardcoded so a missing or stale
 * deployment environment variable cannot route auth traffic to the wrong
 * host. The server-side fallback only applies during SSR, where there is no
 * `window`; browsers always use their own current origin.
 */
const PRODUCTION_BASE_URL = "https://www.asiaelectronicsonline.com";
const AUTH_BASE_PATH = "/api/auth";

const resolvedBaseUrl =
  typeof window !== "undefined" ? window.location.origin : PRODUCTION_BASE_URL;

export const authClient = createAuthClient({
  baseURL: resolvedBaseUrl,
  basePath: AUTH_BASE_PATH,
});
