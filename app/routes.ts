import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  // Resource route: exports a loader and no component, so it returns raw data.
  route("healthz", "routes/healthz.ts"),
] satisfies RouteConfig;
