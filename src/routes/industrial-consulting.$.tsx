import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL from the previous site version — sends visitors to the new Expertise page.
export const Route = createFileRoute("/industrial-consulting/$")({
  beforeLoad: () => {
    throw redirect({ to: "/expertise", statusCode: 301 });
  },
});
