import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { industries, images } from "@/data/services";
import { CTASection, PageHero } from "@/components/site/primitives";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve — KGC" },
      { name: "description", content: "Consulting and engineering for food & beverage, pharmaceuticals, chemicals, FMCG, agro-processing, packaging, automotive and textiles." },
      { property: "og:title", content: "Industries — KGC" },
      { property: "og:description", content: "Sector depth across manufacturing." },
    ],
  }),
  component: Page,
});

function Page() {
  const [active, setActive] = useState(0);
  const ind = industries[active]!;
  return (
    <>
      <PageHero eyebrow="Industries" title="Sector depth across manufacturing." text="Every industry has its own constraints. We bring cross-sector perspective with sector-specific understanding." image={images.engineeringImg} />
      <section className="py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <ul className="border-t border-border">
            {industries.map((x, i) => (
              <li key={x.name}>
                <button
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-baseline gap-5 border-b border-border py-5 text-left transition-colors ${i === active ? "text-primary" : "text-navy hover:text-primary"}`}
                >
                  <span className="tech text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-2xl font-bold md:text-3xl">{x.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="relative min-h-[420px] overflow-hidden lg:sticky lg:top-28 lg:h-[560px]">
            <img key={ind.name} src={ind.image} alt={ind.name} className="absolute inset-0 h-full w-full object-cover animate-in fade-in duration-500" />
            <div className="img-shade absolute inset-0" />
            <div className="absolute right-0 bottom-0 left-0 p-8 md:p-10">
              <h2 className="text-3xl font-bold text-on-dark md:text-4xl">{ind.name}</h2>
              <p className="mt-3 max-w-md text-lg text-on-dark-muted">{ind.text}</p>
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
