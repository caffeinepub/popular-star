import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-load pages
const HubPage = lazy(() =>
  import("@/pages/Hub").then((m) => ({ default: m.HubPage })),
);
const UtoobPage = lazy(() =>
  import("@/pages/Utoob").then((m) => ({ default: m.UtoobPage })),
);
const UploadVideoPage = lazy(() =>
  import("@/pages/UploadVideo").then((m) => ({ default: m.UploadVideoPage })),
);

// ─── Routes ───────────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const hubRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HubPage />
    </Suspense>
  ),
});

const utoobRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/utoob",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <UtoobPage />
    </Suspense>
  ),
});

const uploadVideoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/upload-video",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <UploadVideoPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  hubRoute,
  utoobRoute,
  uploadVideoRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ─── Page loader fallback ─────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground text-sm font-body">Loading…</p>
      </div>
    </div>
  );
}

// ─── App root ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="bottom-center" />
    </>
  );
}
