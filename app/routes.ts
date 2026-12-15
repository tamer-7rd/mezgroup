import { route, type RouteConfig } from "@react-router/dev/routes";
import { pages } from "./config/pages.ts";

export default [
  route("/", "routes/start.tsx"),
  ...pages.map(({ id, segment }) =>
    route(segment ? `:lang/${segment}` : ":lang", "routes/page.tsx", {
      id,
      caseSensitive: true,
    }),
  ),
  route("*", "routes/not-found.tsx", { id: "not-found" }),
] satisfies RouteConfig;
