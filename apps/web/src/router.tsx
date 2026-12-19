import {
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
  Outlet,
} from "@tanstack/react-router";
import { HomePage } from "./routes/home.tsx";

const rootRoute = createRootRoute({ component: Outlet });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

// import.meta.env.DEV is replaced with a literal at build time, so the dead branch
// (and the dynamic import inside it) is dropped from the production bundle.
const devRoutes = import.meta.env.DEV
  ? [
      createRoute({
        getParentRoute: () => rootRoute,
        path: "/dev/ui",
        component: lazyRouteComponent(() => import("./dev/ui-showcase.tsx")),
      }),
    ]
  : [];

const routeTree = rootRoute.addChildren([indexRoute, ...devRoutes]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
