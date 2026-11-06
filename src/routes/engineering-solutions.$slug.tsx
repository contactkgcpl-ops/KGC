import { createFileRoute, notFound } from "@tanstack/react-router";
import { engineeringServices } from "@/data/services";
import { ServiceDetail } from "@/components/site/ServiceDetail";

export const Route = createFileRoute("/engineering-solutions/$slug")({
  loader: ({ params }) => {
    const s = engineeringServices.find((x) => x.slug === params.slug);
    if (!s) throw notFound();
    return { slug: s.slug, title: s.title, overview: s.overview };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Engineering Solutions | KGC` },
          { name: "description", content: loaderData.overview },
          { property: "og:title", content: `${loaderData.title} — KGC` },
          { property: "og:description", content: loaderData.overview },
        ]
      : [{ title: "Service unavailable — KGC" }, { name: "robots", content: "noindex" }],
  }),
  component: Page,
});

function Page() {
  const { slug } = Route.useLoaderData();
  const s = engineeringServices.find((x) => x.slug === slug)!;
  return <ServiceDetail key={s.slug} s={s} />;
}
