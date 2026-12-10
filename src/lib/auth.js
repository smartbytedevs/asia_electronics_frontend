import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getBetterAuthDb, getBetterAuthMongoClient } from "@/lib/mongodb";

// Production URLs are intentionally hardcoded so a missing or stale
// deployment environment variable cannot break sign-in, CORS, or JWT
// issuer/audience validation.
const PRODUCTION_BASE_URL = "https://www.asiaelectronicsonline.com";
const AUTH_BASE_PATH = "/api/auth";
const TRUSTED_ORIGINS = [
  "https://www.asiaelectronicsonline.com",
  "https://asiaelectronicsonline.com",
];

// Better Auth can only be imported from the server, so BETTER_AUTH_* (non
// NEXT_PUBLIC) variables are safe to read here.
const jwtAlgorithm = process.env.BETTER_AUTH_JWT_ALGORITHM ?? "RS256";
const jwtExpirationTime = process.env.BETTER_AUTH_JWT_EXPIRATION_TIME ?? "15m";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: PRODUCTION_BASE_URL,
  basePath: AUTH_BASE_PATH,
  // Trust both production hosts: the canonical `www` origin and the apex
  // domain, so requests from either host pass Better Auth's origin checks.
  trustedOrigins: TRUSTED_ORIGINS,
  // Persistent storage via MongoDB (native driver). Collections are singular
  // (`user`, `session`, `account`, `verification`, `jwks`) so they never
  // collide with the backend `users` collection. Users and sessions survive
  // frontend restarts.
  database: mongodbAdapter(getBetterAuthDb(), {
    client: getBetterAuthMongoClient(),
    usePlural: false,
    transaction: true,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    jwt({
      jwks: {
        keyPairConfig: { alg: jwtAlgorithm, modulusLength: 2048 },
      },
      jwt: {
        issuer: PRODUCTION_BASE_URL,
        audience: PRODUCTION_BASE_URL,
        expirationTime: jwtExpirationTime,
      },
    }),
  ],
});
