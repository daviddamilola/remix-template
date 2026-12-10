# Deploying

This app server-renders, so it needs a Node process — not a static upload.

## A note on "free"

Free tiers move around; check the host's current pricing before relying on these.

| Host             | Genuinely free?   | Catch                                                                                                           |
| ---------------- | ----------------- | --------------------------------------------------------------------------------------------------------------- |
| Render           | Yes, with a catch | Free web services **sleep after ~15 minutes idle**, so the next visitor waits through a cold start              |
| Fly.io           | Trial allowance   | No true free tier any more, but small apps stay cheap                                                           |
| Railway          | **No**            | No ongoing free tier. New accounts get a one-time trial credit (around $5), then Hobby starts at about $5/month |
| Vercel / Netlify | Yes, but          | Free for non-commercial (Vercel Hobby) / within quota (Netlify), **but Remix v2 needs an adapter** — see below  |

For zero budget, Render's free tier is the simplest working option, cold starts
and all. Railway is the better home once there is a database alongside it.

## Railway

`railway.json` builds the committed `Dockerfile` and healthchecks `/healthz`.

```bash
yarn dlx @railway/cli up
```

Railway injects `$PORT`; `remix-serve` reads it. Set `APP_NAME` and any secrets
as runtime variables. Nothing here needs to be a build argument — unlike a
client-bundled framework, Remix reads config at request time.

## Render

`render.yaml` defines a free Node web service with a `/healthz` healthcheck.
Create a Blueprint at dashboard.render.com and point it at this repo.

Mind the free-tier sleep. An always-warm instance is the $7/month plan.

## Docker anywhere else

The `Dockerfile` is a four-stage build: install, build, reinstall production-only
dependencies, then copy just `build/`, `public/` and those dependencies into a
slim runtime image that runs as a non-root user.

```bash
docker build -t my-app .
docker run -p 3000:3000 -e APP_NAME="My App" my-app
```

It listens on `$PORT`, defaulting to 3000, which suits Fly.io, Cloud Run and
most container hosts.

## Vercel

Remix v2 on Vercel needs the `@vercel/remix` preset, which is **not** committed
here on purpose: its latest release tracks Remix 2.16.x while this template is
on 2.17.5, so pinning it would quietly hold the framework back.

If you want Vercel, either accept that pin:

```bash
yarn add @vercel/remix
```

```ts
// vite.config.ts
import { vitePlugin as remix } from "@remix-run/dev";
import { vercelPreset } from "@vercel/remix/vite";

export default defineConfig({
  plugins: [remix({ presets: [vercelPreset()] })],
});
```

…or use the `react-router` branch, where Vercel support is current via
`@vercel/react-router`. That is the better answer if Vercel is a requirement.

## Netlify

Same situation: Remix v2 needs `@netlify/remix-adapter`, plus a
`netlify.toml` and a serverless function entry point. The adapter is maintained
but the setup is more involved than one config file, so it is left out rather
than half-committed. The Netlify docs for Remix walk through it, or use the
`react-router` branch.
