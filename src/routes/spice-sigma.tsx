import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, img, spiceSigmaSteps } from "@/data/site";
import { CTASection, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/spice-sigma")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Spice Sigma™ Factory Audit & Precision Costing — Er. Keval Gandhi" },
      {
        name: "description",
        content:
          "Spice Sigma™: a 4-step factory audit and precision costing system for spice processing plants and grinding mills, conceptualised by Er. Keval Gandhi.",
      },
      { property: "og:title", content: "Spice Sigma™ — Factory Audit & Precision Costing" },
      {
        property: "og:description",
        content: "Verified shop-floor measurements and actual cost per kilogram for spice plants.",
      },
    ],
  }),
  component: Page,
});

const losses = [
  "Unmeasured moisture variation",
  "Grinding powder shrinkage",
  "Cyclone and dust leaks",
  "Machine downtime",
  "Unknown energy cost per kg",
  "Estimated rather than actual batch cost",
];

function Page() {
  return (
    <>
      <section className="bg-navy">
        <div className="container-x grid items-center gap-10 hero-space md:grid-cols-[1.22fr_1fr] lg:gap-14">
          <div className="entrance">
            <div className="eyebrow on-dark-eyebrow">Specialised expertise</div>
            <h1 className="mt-6 heading-page font-extrabold text-on-dark">
              Spice Sigma™ Factory Audit & Precision Costing
            </h1>
            <p className="mt-6 text-lg text-on-dark-muted">
              Conceptualised by <strong className="text-on-dark">Er. Keval Gandhi</strong> · Powered
              by <strong className="text-on-dark">Salvin Industries</strong>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/contact">
                  Book a factory audit <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-dark">
                <a href={contact.spiceSigmaUrl} target="_blank" rel="noreferrer">
                  Visit Spice Sigma platform <ExternalLink />
                </a>
              </Button>
            </div>
          </div>
          <img
            src={img.spiceLab}
            alt="Spice Sigma audit laboratory"
            width={1200}
            height={900}
            className="portrait-entrance aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>
      <section className="section-space">
        <Reveal className="container-x grid items-start gap-10 lg:grid-cols-[1.22fr_1fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Purpose"
              title="Replacing guesswork with verified measurement."
            />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Spice Sigma™ is a practical 4-step factory audit (SS4) and precision costing system
              built specifically for spice processing plants and grinding mills. It replaces
              assumptions with verified shop-floor measurements and an actual cost per kilogram.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Whether handling chilli, turmeric, coriander, cumin, black pepper or blended masalas,
              small unmeasured losses quietly erode margins.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-navy">Where spice plants lose margin</h3>
            <div className="mt-6 grid gap-px bg-border sm:grid-cols-2">
              {losses.map((l, i) => (
                <Reveal
                  key={l}
                  delay={i * 80}
                  className="flex min-h-24 items-center bg-muted p-5"
                >
                  <span className="font-medium text-navy">{l}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
      <section className="bg-navy section-space">
        <div className="container-x">
          <SectionHeading dark eyebrow="The SS4 audit" title="Four steps. One connected audit." />
          <ol className="mt-12 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {spiceSigmaSteps.map((s, i) => (
              <li
                key={s.n}
                className="relative border-l border-line-dark pb-8 pl-6 sm:border-t sm:border-l-0 sm:pt-6 sm:pr-6 sm:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-1 top-0 size-2 rounded-full bg-primary sm:-top-1 sm:left-0"
                />
                <Reveal delay={i * 100} className="h-full">
                  <span className="tech text-3xl font-light on-dark-eyebrow">{s.n}</span>
                  <h3 className="mt-4 min-h-7 text-xl font-bold text-on-dark">{s.t}</h3>
                  <p className="mt-3 text-on-dark-muted">{s.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-sm text-on-dark-muted">
            The scope of each audit is agreed with the plant beforehand. Details of the Spice Sigma
            platform and its tools are available on the Salvin Industries website.
          </p>
        </div>
      </section>
      <CTASection
        title="Want to know your actual cost per kg?"
        text="Discuss a Spice Sigma™ factory audit for your spice processing plant or grinding mill."
      />
    </>
  );
}
