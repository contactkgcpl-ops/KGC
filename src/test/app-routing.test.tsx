import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("Personal site structure", () => {
  it("has exactly the five expertise pages from kgcpl.com, each routable", async () => {
    const { services } = await import("@/data/site");
    expect(services).toHaveLength(5);
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const s of services) {
      expect(router.matchRoutes(`/expertise/${s.slug}`).at(-1)?.routeId).toBe("/expertise/$slug");
    }
  });

  it("keeps old service URLs routable for redirects", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/industrial-consulting/cost-control-audit").at(-1)?.routeId).toBe("/industrial-consulting/$");
    expect(router.matchRoutes("/methodology").at(-1)?.routeId).toBe("/methodology");
  });
});
