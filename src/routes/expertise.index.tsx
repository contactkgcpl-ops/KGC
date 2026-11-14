import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/site";
import { CTASection, PageHero, Reveal } from "@/components/site/primitives";

export const Route = createFileRoute("/expertise/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Areas of Expertise — Er. Keval Gandhi, Food Industry Consultant" },
      {
        name: "description",
        content:
          "Cost control audits, turnkey food processing projects, process engineering, product costing & MIS, and food business feasibility by Er. Keval Gandhi.",
      },
      { property: "og:title", content: "Areas of Expertise — Er. Keval Gandhi" },
      {
        property: "og:description",
        content: "Five focused consulting services for food manufacturers.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title="Five areas where I help food manufacturers."
        text="Each engagement connects engineering decisions with business performance — from the cost of a single SKU to the layout of a new plant."
      />
      <section className="section-space">
        <div className="container-x divide-y divide-border border-y border-border">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <Link
                to="/expertise/$slug"
                params={{ slug: s.slug }}
                className="group grid items-center gap-6 py-10 md:grid-cols-[44px_minmax(0,1fr)_180px_24px] lg:grid-cols-[80px_minmax(0,1fr)_260px_40px]"
              >
                <span className="tech text-3xl font-light text-silver group-hover:text-primary">
                  0{i + 1}
                </span>
                <div>
                  <h2 className="text-2xl font-bold text-navy group-hover:text-primary md:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-muted-foreground">{s.short}</p>
                </div>
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  className="hidden aspect-[3/2] w-full bg-muted object-cover md:block"
                />
                <ArrowUpRight className="hidden size-6 text-navy transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:block" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
