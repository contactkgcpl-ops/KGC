import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL from the previous site version.
export const Route = createFileRoute("/methodology")({
  beforeLoad: () => {
    throw redirect({ to: "/approach", statusCode: 301 });
  },
});
