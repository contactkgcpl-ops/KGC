import { createFileRoute } from "@tanstack/react-router";
import { approach } from "@/data/site";
import { CTASection, PageHero, Reveal } from "@/components/site/primitives";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "My Consulting Approach — Er. Keval Gandhi" },
      {
        name: "description",
        content:
          "A five-stage approach: understand the business, evaluate the system, identify opportunities, recommend practical actions and support monitoring.",
      },
      { property: "og:title", content: "My Consulting Approach — Er. Keval Gandhi" },
      { property: "og:description", content: "A disciplined path from understanding to results." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="My approach"
        title="A disciplined path from understanding to results."
        text="Every engagement follows the same logic: understand first, measure on the shop floor, then recommend what is practical for your plant."
      />
      <section className="section-space">
        <ol className="container-x space-y-px bg-border">
          {approach.map((a, i) => (
            <Reveal
              key={a.t}
              className="grid gap-8 bg-background py-10 md:grid-cols-[60px_minmax(0,1fr)_200px] lg:grid-cols-[100px_minmax(0,1fr)_320px] md:items-center"
            >
              <span className="tech text-5xl font-light text-primary">0{i + 1}</span>
              <div>
                <h2 className="text-2xl font-bold text-navy md:text-3xl">{a.t}</h2>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  {a.d}
                </p>
              </div>
              <img
                src={a.image}
                alt=""
                loading="lazy"
                className="aspect-[3/2] w-full bg-muted object-cover"
              />
            </Reveal>
          ))}
        </ol>
      </section>
      <CTASection />
    </>
  );
}
