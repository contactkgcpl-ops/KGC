import { createFileRoute } from "@tanstack/react-router";
import { insights } from "@/data/services";
import { CTASection, PageHero } from "@/components/site/primitives";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Insights — KGC" },
      { name: "description", content: "Perspectives on manufacturing excellence, production planning, cost optimisation, quality, automation and Industry 4.0." },
      { property: "og:title", content: "Insights — KGC" },
      { property: "og:description", content: "Perspectives for plant leaders." },
    ],
  }),
  component: Page,
});

function Page() {
  const lead = insights[0]!; const rest = insights.slice(1);
  return (
    <>
      <PageHero eyebrow="Insights" title="Perspectives for plant leaders." text="Practical thinking on operations, engineering and the future of manufacturing. Sample articles for prototype review." />
      <section className="py-24">
        <div className="container-x">
          <article className="group grid gap-8 border-b border-border pb-16 lg:grid-cols-[1.4fr_1fr]">
            <div className="overflow-hidden"><img src={lead.image} alt="" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
            <div className="flex flex-col justify-center">
              <span className="eyebrow">{lead.cat} · Featured</span>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-navy md:text-4xl">{lead.title}</h2>
              <p className="mt-4 text-muted-foreground">Sample excerpt — article content will be supplied by the KGC team.</p>
              <span className="tech mt-6 text-xs uppercase tracking-[0.14em] text-muted-foreground">{lead.read} read</span>
            </div>
          </article>
          <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <article key={a.title} className="group cursor-pointer">
                <div className="overflow-hidden"><img src={a.image} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="tech mt-5 flex justify-between text-xs uppercase tracking-[0.14em]"><span className="text-primary">{a.cat}</span><span className="text-muted-foreground">{a.read}</span></div>
                <h3 className="mt-3 text-xl font-bold leading-snug text-navy group-hover:text-primary">{a.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
