import type { MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { env } from "~/lib/env.server";

export const meta: MetaFunction = () => [{ title: "Remix Template" }];

/**
 * Loaders run on the server only. With the v3_singleFetch future flag enabled,
 * a plain object is returned rather than a `json()` response.
 */
export async function loader() {
  return { appName: env.APP_NAME };
}

export default function Index() {
  const { appName } = useLoaderData<typeof loader>();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Ready to build</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">
        {appName} — server-rendered routes, validated environment variables, a typed API client and
        a health endpoint, already wired up.
      </p>

      <ul className="mt-6 list-inside list-disc space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
        <li>
          Routes live in <code className="font-mono">app/routes</code>, named by the flat file
          convention.
        </li>
        <li>
          Server config goes in <code className="font-mono">app/lib/env.server.ts</code>; it throws
          at startup if a required value is missing.
        </li>
        <li>
          <code className="font-mono">/healthz</code> is the readiness probe used by the Railway and
          Render configs.
        </li>
      </ul>
    </main>
  );
}
