import { createFileRoute, notFound } from "@tanstack/react-router";
import { getService } from "@/data/site";
import { ServiceDetail } from "@/components/site/ServiceDetail";

export const Route = createFileRoute("/expertise/$slug")({
  loader: ({ params }) => {
    const s = getService(params.slug);
    if (!s) throw notFound();
    return { slug: s.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? getService(loaderData.slug) : undefined;
    if (!s) return { meta: [{ title: "Service not found — Er. Keval Gandhi" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: s.seo.title },
        { name: "description", content: s.seo.description },
        { property: "og:title", content: s.seo.title },
        { property: "og:description", content: s.seo.description },
      ],
    };
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useLoaderData();
  return <ServiceDetail s={getService(slug)!} />;
}
