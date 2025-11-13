import { type BetterAuthOptions, betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin, openAPI } from "better-auth/plugins";
import { env } from "../config/env";
import { db } from "../db/client";
import { accounts, sessions, users, verifications } from "../db/schema/auth";

export const auth = betterAuth<BetterAuthOptions>({
  basePath: "/auth",
  plugins: [openAPI(), admin()],
  database: drizzleAdapter(db, {
    provider: "pg",
    usePlural: true,
    schema: {
      users,
      sessions,
      accounts,
      verifications,
    },
  }),
  trustedOrigins: [env.CORS_ORIGIN || ""],
  emailAndPassword: {
    enabled: true,
  },
  advanced: {
    disableOriginCheck: env.NODE_ENV === "development",
    defaultCookieAttributes: {
      sameSite: "none",
      secure: true,
      httpOnly: true,
    },
    database: {
      generateId: false,
    },
  },
});
