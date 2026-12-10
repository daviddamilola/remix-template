import { z } from "zod";

// Guards against this module reaching a browser bundle. React Router strips
// `.server` modules from the client build, but an accidental re-export can
// defeat that, and a leaked secret is expensive.
if (typeof window !== "undefined") {
  throw new Error("env.server.ts was imported in the browser. Read it from a loader or action.");
}

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  APP_NAME: z.string().min(1).default("React Router Template"),

  // Examples — uncomment and the app refuses to start without them:
  // DATABASE_URL: z.url(),
  // SESSION_SECRET: z.string().min(32),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid server environment variables:\n${z.prettifyError(parsed.error)}\n` +
      `Check your environment against .env.example.`,
  );
}

export const env = parsed.data;
