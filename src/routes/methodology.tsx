import { createFileRoute } from "@tanstack/react-router";
import { methodology } from "@/data/services";
import { CTASection, PageHero, Reveal, SectionHeading } from "@/components/site/primitives";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Our Methodology — KGC" },
      { name: "description", content: "KGC's five-stage methodology: Discover, Assess & Analyse, Plan & Engineer, Implement, Monitor & Improve." },
      { property: "og:title", content: "Methodology — KGC" },
      { property: "og:description", content: "A disciplined path from diagnosis to results." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Methodology" title="A disciplined path from diagnosis to results." text="Five stages that keep every engagement focused, transparent and tied to your business goals." />
      <section className="relative bg-steel py-24">
        <div className="blueprint absolute inset-0" />
        <div className="container-x relative"><ProcessTimeline /></div>
      </section>
      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="In detail" title="What happens at each stage." />
          <div className="mt-14 space-y-4">
            {methodology.map((m, i) => (
              <Reveal key={m.n} delay={i * 60}>
                <div className="grid gap-6 border border-border bg-card p-8 md:grid-cols-[120px_1fr_1.4fr]">
                  <span className="tech text-5xl font-light text-primary">{m.n}</span>
                  <div><h3 className="text-2xl font-bold text-navy">{m.title}</h3><p className="mt-2 text-foreground">{m.text}</p></div>
                  <p className="text-muted-foreground">{m.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
