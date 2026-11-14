import { createFileRoute } from "@tanstack/react-router";
import { industries } from "@/data/site";
import { CTASection, PageHero, Reveal } from "@/components/site/primitives";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Industries — Food Manufacturing Sectors | Er. Keval Gandhi" },
      {
        name: "description",
        content:
          "Consulting for spices & masala, food premixes, packaged foods & FMCG, food processing & packaging, private label and new food manufacturing projects.",
      },
      { property: "og:title", content: "Industries — Er. Keval Gandhi" },
      { property: "og:description", content: "Focused on food manufacturing." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Industries & applications"
        title="Focused on food manufacturing."
        text="My work is concentrated in food production environments, where raw material, yield and packaging costs decide profitability."
      />
      <section className="section-space">
        <div className="container-x space-y-16">
          {industries.map((ind, i) => (
            <Reveal
              key={ind.name}
              className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <img
                src={ind.image}
                alt={ind.name}
                loading="lazy"
                className="aspect-[16/10] w-full bg-muted object-cover"
              />
              <div>
                <span className="tech text-sm text-primary">0{i + 1}</span>
                <h2 className="mt-3 text-3xl font-bold text-navy">{ind.name}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{ind.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
