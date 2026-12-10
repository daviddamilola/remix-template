# Deploying

This app server-renders, so it needs a Node process — not a static upload.

## A note on "free"

Free tiers move around; check the host's current pricing before relying on these.

| Host    | Genuinely free?   | Catch                                                                          |
| ------- | ----------------- | ------------------------------------------------------------------------------ |
| Vercel  | Yes, Hobby        | **Non-commercial use only.** Works via `@vercel/react-router`                  |
| Render  | Yes, with a catch | Free web services **sleep after ~15 minutes idle**                             |
| Railway | **No**            | No ongoing free tier: a one-time trial credit (around $5), then about $5/month |
| Fly.io  | Trial allowance   | No true free tier, but small apps stay cheap                                   |

## Railway

`railway.json` builds the committed `Dockerfile` and healthchecks `/healthz`.

```bash
yarn dlx @railway/cli up
```

Railway injects `$PORT`, which `@react-router/serve` reads. Set `APP_NAME` and
any secrets as runtime variables — nothing here needs to be a build argument.

## Render

`render.yaml` defines a free Node web service with a `/healthz` healthcheck.
Create a Blueprint at dashboard.render.com and point it at this repo. Mind the
free-tier sleep.

## Vercel

Unlike the Remix v2 branch, Vercel support here is current:

```bash
yarn add @vercel/react-router
```

```ts
// react-router.config.ts
import type { Config } from "@react-router/dev/config";
import { vercelPreset } from "@vercel/react-router/vite";

export default {
  ssr: true,
  presets: [vercelPreset()],
} satisfies Config;
```

Then connect the repo at vercel.com.

## Docker anywhere else

A four-stage build: install, build, reinstall production-only dependencies, then
copy just `build/` and those dependencies into a slim runtime image running as a
non-root user.

```bash
docker build -t my-app .
docker run -p 3000:3000 -e APP_NAME="My App" my-app
```

It listens on `$PORT`, defaulting to 3000.
