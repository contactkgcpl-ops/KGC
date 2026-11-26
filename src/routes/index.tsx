import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  approach,
  challenges,
  essentials,
  img,
  industries,
  services,
  spiceSigmaSteps,
  tagline,
  contact,
  verticals,
} from "@/data/site";
import { BusinessVerticalCard } from "@/components/site/BusinessVerticalCard";
import { ExpertisePanel } from "@/components/site/ExpertisePanel";
import { CTASection, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        title: "Er. Keval Gandhi — Food Industry Consultant | Manufacturing & Process Engineering",
      },
      {
        name: "description",
        content:
          "Er. Keval Gandhi helps food manufacturers control manufacturing costs, optimise processes, plan new plants and build sustainable manufacturing systems.",
      },
      { property: "og:title", content: "Er. Keval Gandhi — Food Industry Consultant" },
      {
        property: "og:description",
        content: "Engineering better manufacturing. Building more profitable food businesses.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy">
        <div className="container-x home-hero-layout grid items-center gap-8 md:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0">
            <div className="home-hero-eyebrow eyebrow on-dark-eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-current" />
              Food Industry Consultant · Process Engineering Advisor
            </div>
            <h1 className="entrance entrance-heading mt-6 max-w-2xl heading-page home-hero-heading font-extrabold text-on-dark">
              Engineering Better Manufacturing. Building More Profitable Food Businesses.
            </h1>
            <p className="entrance entrance-copy mt-6 max-w-xl text-base leading-relaxed text-on-dark-muted lg:text-lg">
              I am Er. Keval Gandhi, a food industry consultant specialising in manufacturing
              processes, engineering, cost management and business strategy.
            </p>
            <p className="entrance entrance-copy mt-4 max-w-xl text-base leading-relaxed text-on-dark-muted">
              I work with food manufacturing businesses to understand operational challenges,
              improve production systems, strengthen cost visibility and identify opportunities for
              sustainable growth.
            </p>
            <div className="entrance entrance-actions mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/contact">
                  Discuss Your Requirements <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-dark">
                <Link to="/expertise">Explore My Expertise</Link>
              </Button>
            </div>
          </div>
          <figure className="home-hero-portrait home-hero-portrait-entrance mx-auto w-full md:ml-auto md:mr-0">
            <div className="relative aspect-[853/1280]">
              <img
                src={img.heroPortrait}
                alt="Black-and-white professional portrait of Er. Keval Gandhi, food industry consultant"
                width={853}
                height={1280}
                fetchPriority="high"
                className="portrait-image home-hero-image"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="bg-muted section-space">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Professional ecosystem"
              title="Four Verticals. One Connected Vision."
              text="Beyond individual consulting engagements, Keval Gandhi's professional ecosystem extends across four distinct business and knowledge verticals, connecting industrial project execution, food supply chain development, audit frameworks and academic initiatives."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {verticals.map((v, i) => (
              <Reveal key={v.n} delay={i * 100} className="h-full">
                <BusinessVerticalCard v={v} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-space">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeading
            eyebrow="Professional introduction"
            title="Practical Industry Knowledge. Engineering-Led Thinking."
          />
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              I work at the intersection of food manufacturing, process engineering, cost management
              and business strategy — helping food businesses make better operational decisions and
              build stronger manufacturing systems.
            </p>
            <p>
              My approach starts with how a business actually operates: what it produces, what it
              costs, where resources are being lost, how efficiently production runs, and where real
              opportunities for improvement exist.
            </p>
            <p className="font-display text-xl font-semibold text-navy">{tagline}</p>
          </div>
        </div>
        <div className="container-x mt-16 grid gap-px bg-border md:grid-cols-3">
          {essentials.map((e, i) => (
            <Reveal key={e.t} delay={i * 80} className="bg-card p-8">
              <span className="tech text-xs text-primary">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold text-navy">{e.t}</h3>
              <p className="mt-2 text-muted-foreground">{e.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="bg-muted section-space">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Areas of expertise" title="Where I help food manufacturers." />
            <Button asChild variant="outline">
              <Link to="/expertise">
                All expertise <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-6">
            {services.map((s, i) => (
              <Reveal
                key={s.slug}
                delay={(i % 3) * 80}
                className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <Link
                  to="/expertise/$slug"
                  params={{ slug: s.slug }}
                  className={`h-full group reveal-item flex flex-col border border-border bg-card transition-shadow hover:shadow-lift `}
                >
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className={`image-hover w-full bg-muted object-cover ${i < 2 ? "aspect-[16/8]" : "aspect-[16/10]"}`}
                  />
                  <div className="flex flex-1 flex-col p-7">
                    <span className="tech text-xs text-primary">0{i + 1}</span>
                    <h3 className="mt-3 text-xl font-bold text-navy group-hover:text-primary">
                      {s.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] text-muted-foreground">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy">
                      Read more <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section-space">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Why my expertise matters"
              title="Profit in food manufacturing is won or lost on the shop floor."
            />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Most of these challenges are connected. A process loss becomes a costing error; a
              costing error becomes a pricing decision. I look at the process, the cost structure
              and the management system together — so the fix addresses the cause, not just the
              symptom.
            </p>
          </div>
          <ul className="grid gap-px self-start bg-border sm:grid-cols-2">
            {challenges.map((c, i) => (
              <li key={c} className="flex gap-4 bg-card p-6">
                <span className="tech text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium text-navy">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-muted section-space">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Industries & applications"
              title="Focused on food manufacturing."
            />
            <Button asChild variant="outline">
              <Link to="/industries">
                All industries <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <div key={ind.name} className="bg-card">
                <img
                  src={ind.image}
                  alt={ind.name}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <h3 className="p-6 text-lg font-bold text-navy">{ind.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-navy section-space">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="My consulting approach"
              title="A disciplined path from understanding to results."
            />
          </Reveal>
          <ol className="mt-14 grid sm:gap-px sm:bg-line-dark sm:grid-cols-2 lg:grid-cols-5">
            {approach.map((a, i) => (
              <Reveal key={a.t} delay={i * 100} className="bg-navy">
                <li className="relative h-full border-l border-line-dark py-6 pl-8 sm:border-l-0 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute top-7 left-0 size-2 -translate-x-1/2 rounded-full bg-primary sm:hidden"
                  />
                  <span className="tech text-sm on-dark-eyebrow">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold text-on-dark">{a.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">{a.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* SPICE SIGMA */}
      <section className="section-space">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <img
            src={img.spiceLab}
            alt="Spice Sigma factory audit and precision costing laboratory"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div>
            <SectionHeading
              eyebrow="Specialised expertise"
              title="Spice Sigma™ Factory Audit & Precision Costing"
            />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Conceptualised by me and powered by Salvin Industries, Spice Sigma™ is a practical
              4-step factory audit and precision costing system built specifically for spice
              processing plants and grinding mills.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-px bg-border">
              {spiceSigmaSteps.map((s) => (
                <div key={s.n} className="bg-card p-5">
                  <span className="tech text-xs text-primary">{s.n}</span>
                  <div className="mt-2 font-bold text-navy">{s.t}</div>
                  <div className="text-sm text-muted-foreground">{s.d}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/spice-sigma">
                  About Spice Sigma <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href={contact.spiceSigmaUrl} target="_blank" rel="noreferrer">
                  Visit platform <ExternalLink />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* PROFILE */}
      <section className="bg-muted section-space">
        <div className="container-x grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <figure className="max-w-sm">
              <img
                src={img.portrait}
                alt="Er. Keval Gandhi"
                width={1275}
                height={1211}
                loading="lazy"
                className="aspect-[1275/1211] w-full bg-card object-contain"
              />
              <figcaption className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
                {contact.subtitle}
              </figcaption>
            </figure>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Professional profile" title="Er. Keval Gandhi" />

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Food manufacturing is more than producing a product. It requires the right processes,
              suitable machinery, disciplined cost management, efficient operations and a clear
              understanding of profitability.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              My focus is helping food businesses approach these challenges systematically — from
              planning a new manufacturing facility to reviewing the performance of an existing
              operation.
            </p>
            <div className="mt-8">
              <ExpertisePanel />
            </div>
            <Button asChild size="lg" className="mt-9">
              <Link to="/about">
                Know More About Keval Gandhi <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
