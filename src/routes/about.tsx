import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/data/services";
import { CTASection, PageHero, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About KGC — Integrated Industrial Partner" },
      { name: "description", content: "KGC combines operational consulting and engineering expertise to help manufacturers solve complex industrial challenges." },
      { property: "og:title", content: "About KGC" },
      { property: "og:description", content: "A complete industrial partner for manufacturers." },
    ],
  }),
  component: Page,
});

const values = [
  { t: "Practical over theoretical", d: "Recommendations sized to your plant, people and budget." },
  { t: "Integrated thinking", d: "Consulting insight and engineering capability working as one." },
  { t: "Evidence-led", d: "Decisions grounded in shop-floor observation and data." },
  { t: "Long-term partnership", d: "We stay engaged as operations evolve and scale." },
];

function Page() {
  return (
    <>
      <PageHero eyebrow="About KGC" title="A Complete Industrial Partner for Manufacturers." text="We combine operational consulting and engineering expertise to help manufacturing businesses solve complex industrial challenges." image={images.aboutImg} />
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <SectionHeading eyebrow="Who we are" title="Consultants who understand engineering. Engineers who understand business." />
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>KGC was formed around a simple observation: manufacturers lose time and money when operational advice and engineering execution live in separate silos.</p>
            <p>Our Industrial Consulting division diagnoses cost, quality, planning and yield challenges. Our Engineering Solutions division designs, optimises and modernises the facilities where those improvements take place.</p>
            <p>Together, they give factory owners, plant heads and enterprise leaders one accountable partner — from first assessment to stable, improved operations.</p>
          </div>
        </div>
      </section>
      <section className="bg-navy py-24">
        <div className="container-x">
          <SectionHeading dark eyebrow="Our principles" title="How we work." />
          <div className="mt-14 grid gap-px bg-line-dark md:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 80} className="bg-navy p-8">
                <span className="tech text-sm text-primary">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-on-dark">{v.t}</h3>
                <p className="mt-2 text-on-dark-muted">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
