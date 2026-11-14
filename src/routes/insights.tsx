import { createFileRoute } from "@tanstack/react-router";
import { CTASection, PageHero } from "@/components/site/primitives";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Insights — Er. Keval Gandhi" },
      {
        name: "description",
        content:
          "Articles and perspectives on food manufacturing cost, process engineering and plant planning by Er. Keval Gandhi — coming soon.",
      },
      { property: "og:title", content: "Insights — Er. Keval Gandhi" },
      { property: "og:description", content: "Perspectives for food manufacturers — coming soon." },
    ],
  }),
  component: Page,
});

const themes = [
  "Manufacturing cost & profitability",
  "Process engineering & efficiency",
  "Product costing & MIS",
  "Planning new food plants",
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Perspectives for food manufacturers."
        text="Articles are being prepared. They will cover the themes below."
      />
      <section className="section-space">
        <div className="container-x grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {themes.map((t, i) => (
            <div key={t} className="bg-card p-8">
              <span className="tech text-xs text-primary">0{i + 1}</span>
              <h2 className="mt-4 text-xl font-bold text-navy">{t}</h2>
              <p className="tech mt-6 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Coming soon
              </p>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
