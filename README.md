# Remix template — `react-router` branch

**React Router v8, framework mode.** This is the successor to Remix v2: the
loader/action model moved into React Router, and new framework work happens
here. The `main` branch of this repo carries the Remix v2 version if you want
the older, more heavily documented stack.

```bash
git checkout main          # Remix v2.17
git checkout react-router  # this branch, React Router v8
```

> React Router is at **v8**. v7 is a major version behind, so this branch tracks
> v8 rather than shipping something already superseded.

## Stack

| Concern    | Choice                                 |
| ---------- | -------------------------------------- |
| Framework  | React Router 8.5 (framework mode, SSR) |
| Build      | Vite 8                                 |
| UI         | React 19                               |
| Styling    | Tailwind CSS 4                         |
| Validation | Zod 4                                  |
| Tests      | Vitest 5 + Testing Library             |
| Lint       | oxlint                                 |
| Server     | `@react-router/serve`                  |
| Runtime    | Node 24 LTS                            |

## Getting started

```bash
yarn install
cp .env.example .env
yarn dev
```

The app runs at http://localhost:5173.

## Scripts

| Script               | What it does                      |
| -------------------- | --------------------------------- |
| `yarn dev`           | Dev server with HMR               |
| `yarn build`         | Production build into `build/`    |
| `yarn start`         | Serve the production build        |
| `yarn typecheck`     | `react-router typegen` then `tsc` |
| `yarn lint`          | oxlint                            |
| `yarn format`        | Prettier write                    |
| `yarn test`          | Vitest once                       |
| `yarn test:coverage` | Vitest with a coverage report     |

`yarn typecheck` runs `react-router typegen` first: the per-route types that
`./+types/<route>` imports are generated, and `tsc` fails without them.

## Layout

```
app/
  root.tsx           document shell, Layout export, ErrorBoundary
  routes.ts          the route table — routes are declared here, not by filename
  routes/
    home.tsx         index route with a loader
    about.tsx        second route
    healthz.ts       resource route: readiness probe, no component
  lib/
    env.server.ts    Zod-validated server config; throws on startup
    api-client.ts    typed fetch wrapper, responses schema-checked
  app.css            Tailwind entry
test/setup.ts        Testing Library setup
```

## How this differs from Remix v2

- **Routes are declared, not discovered.** `app/routes.ts` is the route table;
  there is no flat-file naming convention to learn.
- **Types are generated per route.** `import type { Route } from "./+types/home"`
  gives you `Route.ComponentProps`, `Route.MetaArgs` and friends, with
  `loaderData` typed from your own loader's return value.
- **Imports come from `react-router`**, not `@remix-run/*`.

The scaffold's own reference docs are kept in `.agents/skills/react-router/` —
useful both for you and for any coding agent working in this repo.

## Deploying

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Docker, Railway and Render are
configured and verified; Vercel works through `@vercel/react-router`.

## License

MIT — see [LICENSE](LICENSE).
