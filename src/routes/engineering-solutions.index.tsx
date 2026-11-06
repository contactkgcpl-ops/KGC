import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { engineeringServices, images } from "@/data/services";
import { CTASection, PageHero, Reveal } from "@/components/site/primitives";

export const Route = createFileRoute("/engineering-solutions/")({
  head: () => ({
    meta: [
      { title: "Engineering Solutions — KGC" },
      { name: "description", content: "Turnkey plant setup, industrial and process engineering, automation, commissioning and Industry 4.0 solutions." },
      { property: "og:title", content: "Engineering Solutions — KGC" },
      { property: "og:description", content: "Develop, optimise and modernise industrial facilities." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Division 02 · Engineering Solutions" title="Facilities engineered to perform." text="Develop, optimise and modernise industrial facilities through practical engineering solutions." image={images.engineeringImg} />
      <section className="py-24">
        <div className="container-x space-y-24">
          {engineeringServices.map((s, i) => (
            <Reveal key={s.slug}>
              <div className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative overflow-hidden">
                  <img src={s.image} alt={s.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <span className="tech absolute top-0 left-0 bg-navy px-4 py-2 text-xs tracking-[0.14em] text-on-dark">{s.code}</span>
                </div>
                <div>
                  <span className="tech text-6xl font-light text-silver">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-3xl font-bold text-navy md:text-4xl">{s.title}</h2>
                  <p className="mt-4 text-lg text-muted-foreground">{s.overview}</p>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {s.offer.map((o) => (
                      <li key={o} className="flex gap-2 text-[15px] text-foreground"><span className="mt-2 size-1.5 shrink-0 bg-primary" />{o}</li>
                    ))}
                  </ul>
                  <Link to="/engineering-solutions/$slug" params={{ slug: s.slug }} className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-navy hover:text-primary">
                    View service details <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
