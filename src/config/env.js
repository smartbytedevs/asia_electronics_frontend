// Production service URLs are hardcoded so deployment environment variables
// cannot accidentally point the frontend at another store's backend or the
// wrong auth host.
const PRODUCTION_API_BASE_URL =
  "https://asia-electronics-backend-qqm1.onrender.com/api/v1";
const PRODUCTION_AUTH_BASE_URL = "https://www.asiaelectronicsonline.com";
const AUTH_BASE_PATH = "/api/auth";
const TRUSTED_ORIGINS = [
  "https://www.asiaelectronicsonline.com",
  "https://asiaelectronicsonline.com",
];

/**
 * Server-side configuration.
 *
 * Do not import this module from client components: the auth values are
 * server-only. The browser auth client (`src/lib/auth-client.js`) resolves its
 * own origin from `window.location.origin` so `/api/auth/*` stays on whichever
 * production host (www or apex) the user is browsing.
 *
 * Backend API traffic goes to the hardcoded production API base URL above.
 * Better Auth stays routed through this Next.js app at `/api/auth`.
 */
export const env = {
  api: {
    baseUrl: PRODUCTION_API_BASE_URL,
  },
  auth: {
    baseUrl: PRODUCTION_AUTH_BASE_URL,
    basePath: AUTH_BASE_PATH,
    trustedOrigins: TRUSTED_ORIGINS,
  },
};
