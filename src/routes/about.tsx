import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { essentials, img, services, tagline } from "@/data/site";
import { ExpertisePanel } from "@/components/site/ExpertisePanel";
import { CTASection, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About Er. Keval Gandhi — Food Industry Consultant" },
      {
        name: "description",
        content:
          "Profile of Er. Keval Gandhi: engineering-led food industry consulting in manufacturing processes, cost management, plant planning and business strategy.",
      },
      { property: "og:title", content: "About Er. Keval Gandhi" },
      {
        property: "og:description",
        content: "Practical thinking. Engineering perspective. Business-focused solutions.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="bg-navy hero-space">
        <div className="container-x entrance">
          <div className="eyebrow on-dark-eyebrow">About Keval</div>
          <h1 className="mt-6 heading-page font-extrabold text-on-dark">Er. Keval Gandhi</h1>
          <p className="mt-4 max-w-2xl text-on-dark-muted">
            Food Industry Consultant · Manufacturing & Process Engineering Advisor
          </p>
          <p className="mt-6 text-lg text-on-dark-muted">
            Practical thinking. Engineering perspective. Business-focused solutions.
          </p>
        </div>
      </section>
      <section className="section-space">
        <div className="container-x grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <figure className="max-w-sm">
              <img
                src={img.portrait}
                alt="Er. Keval Gandhi"
                width={1275}
                height={1211}
                className="aspect-[1275/1211] w-full bg-muted object-contain"
              />
              <figcaption className="mt-5 border-t border-border pt-4 font-display text-sm font-semibold text-navy">
                {tagline}
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Introduction"
              title="An engineer's view of the food business."
            />
            <div className="mt-6 grid gap-8 xl:grid-cols-[1.2fr_1fr]">
              <div className="space-y-5 text-base text-muted-foreground">
                <p>
                  I work at the intersection of food manufacturing, process engineering, cost
                  management and business strategy. My work helps food businesses make better
                  operational decisions and build stronger manufacturing systems.
                </p>
                <p>
                  Food manufacturing is more than producing a product. It requires the right
                  processes, suitable machinery, disciplined cost management, efficient operations
                  and a clear understanding of profitability.
                </p>
                <p>
                  My professional focus is on helping businesses approach these challenges
                  systematically — from planning a new manufacturing facility to reviewing the
                  performance of an existing operation.
                </p>
              </div>
              <ExpertisePanel />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted section-space">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Industry knowledge"
              title="Rooted in how food plants actually run."
            />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              My work centres on spice and masala processing, food premixes, packaged foods and FMCG
              production, food processing and packaging, private label manufacturing and new food
              manufacturing projects. In each, I look at what is produced, what it truly costs,
              where resources are lost and how efficiently production runs.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="Consulting philosophy" title="Three essentials." />
            <div className="mt-8 space-y-px bg-border">
              {essentials.map((e) => (
                <div key={e.t} className="bg-card p-6">
                  <h3 className="font-bold text-navy">{e.t}</h3>
                  <p className="mt-1 text-muted-foreground">{e.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 font-display text-lg font-semibold text-navy">{tagline}</p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-x">
          <SectionHeading eyebrow="Areas of specialisation" title="What I focus on." />
          <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 60} className="bg-card">
                <Link
                  to="/expertise/$slug"
                  params={{ slug: s.slug }}
                  className="block h-full p-6 hover:bg-muted"
                >
                  <span className="tech text-xs text-primary">0{i + 1}</span>
                  <h3 className="mt-3 font-bold text-navy">{s.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid gap-8 border border-border p-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-xl font-bold text-navy">Signature work: Spice Sigma™</h3>
              <p className="mt-2 text-muted-foreground">
                A 4-step factory audit and precision costing system for spice processing plants,
                conceptualised by me and powered by Salvin Industries.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/spice-sigma">
                Learn more <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
