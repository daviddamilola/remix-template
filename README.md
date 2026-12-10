# Remix template

A server-rendered Remix application with the production details handled:
environment variables validated at startup, a typed API client, an error
boundary, a health endpoint, tests, and a Docker image that runs as non-root.

Click **Use this template** on GitHub, or:

```bash
gh repo create my-app --template daviddamilola/remix-template --private --clone
```

## Two branches

This repo carries both halves of the Remix story, because Remix and React Router
merged:

| Branch         | What it is                         | Use it when                                                             |
| -------------- | ---------------------------------- | ----------------------------------------------------------------------- |
| `main`         | **Remix v2** (2.17.x) on Vite 6    | You want the stable, widely-documented Remix everyone has written about |
| `react-router` | **React Router v8** framework mode | You are starting fresh and want the actively developed successor        |

Remix v2 is still published and maintained, but the `create-remix` CLI now
redirects to `create-react-router`: v2 is the end of that line, and new
framework-mode work happens in React Router. React Router is at **v8**, not v7 —
v7 was superseded, so this repo tracks v8 rather than shipping a version behind.

To start from the successor instead:

```bash
git checkout react-router
```

## Stack (`main`)

| Concern    | Choice                             |
| ---------- | ---------------------------------- |
| Framework  | Remix v2.17 (Vite 6, single fetch) |
| UI         | React 18                           |
| Styling    | Tailwind CSS 4                     |
| Validation | Zod 4                              |
| Tests      | Vitest 5 + Testing Library         |
| Lint       | oxlint                             |
| Server     | `remix-serve` (Express)            |
| Runtime    | Node 24 LTS                        |

Remix v2's own template ships an ESLint 8 setup. ESLint 8 is long past
end-of-life, and its Remix plugin set has patchy flat-config support, so this
template lints with oxlint instead — fast, no plugin matrix to maintain, and it
covers the react-hooks and jsx-a11y rules that matter here.

## Getting started

```bash
yarn install
cp .env.example .env
yarn dev
```

The app runs at http://localhost:3000.

## Scripts

| Script               | What it does                   |
| -------------------- | ------------------------------ |
| `yarn dev`           | Dev server with HMR            |
| `yarn build`         | Production build into `build/` |
| `yarn start`         | Serve the production build     |
| `yarn typecheck`     | `tsc`, no emit                 |
| `yarn lint`          | oxlint                         |
| `yarn format`        | Prettier write                 |
| `yarn test`          | Vitest once                    |
| `yarn test:coverage` | Vitest with a coverage report  |

## Layout

```
app/
  root.tsx            document shell, Layout export, ErrorBoundary
  entry.client.tsx    hydration
  entry.server.tsx    streaming SSR
  routes/
    _index.tsx        home route with a loader
    healthz.ts        resource route: readiness probe, no UI
  lib/
    env.server.ts     Zod-validated server config; throws on startup
    api-client.ts     typed fetch wrapper, responses schema-checked
  styles/tailwind.css Tailwind entry
test/setup.ts         Testing Library setup
```

## Environment variables

Everything in `.env` is server-side. Remix has no `PUBLIC_` prefix convention:
to get a value to the browser, return it from a loader. `app/lib/env.server.ts`
parses `process.env` with Zod at import time, so a missing value is a startup
failure with a readable message rather than an `undefined` three layers deep.

That module also throws if it is ever imported from client code. Remix strips
`.server` files from the client build, but an accidental re-export can defeat
that, and leaking a secret is expensive enough to warrant the belt and braces.

## Notes on the future flags

`vite.config.ts` turns on all five v3 future flags, including
`v3_singleFetch`. With single fetch, loaders return **plain objects** rather
than `json(...)` responses — see `app/routes/_index.tsx`. If you copy loader
code from an older tutorial, that is the difference you will trip over.

## Deploying

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Docker, Railway and Render are
configured and verified. Vercel and Netlify need adapter packages for Remix v2;
the doc explains which, and why they are not committed here.

## CI

`.github/workflows/ci.yml` runs typecheck, lint, test and build on every push to
`main` and every pull request. Dependabot opens grouped dependency PRs weekly.

## License

MIT — see [LICENSE](LICENSE).
