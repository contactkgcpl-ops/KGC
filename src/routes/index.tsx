import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { approach, challenges, essentials, img, industries, services, spiceSigmaSteps, tagline, contact } from "@/data/site";
import { CTASection, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Er. Keval Gandhi — Food Industry Consultant | Manufacturing & Process Engineering" },
      { name: "description", content: "Er. Keval Gandhi helps food manufacturers control manufacturing costs, optimise processes, plan new plants and build sustainable manufacturing systems." },
      { property: "og:title", content: "Er. Keval Gandhi — Food Industry Consultant" },
      { property: "og:description", content: "Engineering better manufacturing. Building more profitable food businesses." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy">
        <div className="container-x grid items-end gap-10 pt-16 lg:grid-cols-[1.15fr_1fr] lg:pt-20">
          <div className="pb-16 lg:pb-24">
            <div className="eyebrow on-dark-eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current" />Food Industry Consultant · Process Engineering Advisor</div>
            <h1 className="mt-7 text-[2.5rem] font-extrabold leading-[1.04] text-on-dark sm:text-6xl">
              Engineering Better Manufacturing. Building More Profitable Food Businesses.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-on-dark-muted">
              I am Er. Keval Gandhi, a food industry consultant specialising in manufacturing processes, engineering, cost management and business strategy.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-on-dark-muted">
              I work with food manufacturing businesses to understand operational challenges, improve production systems, strengthen cost visibility and identify opportunities for sustainable growth.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/contact">Discuss Your Requirements <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline-dark"><Link to="/expertise">Explore My Expertise</Link></Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden bg-card">
              <img src={img.portrait} alt="Er. Keval Gandhi, food industry consultant" width={1275} height={1211} className="aspect-[1/1] w-full object-cover object-top" />
            </div>
            <div className="absolute bottom-6 left-0 bg-navy px-5 py-4 lg:-left-8">
              <div className="font-display text-sm font-bold tracking-[0.12em] text-on-dark">ER. KEVAL GANDHI</div>
              <div className="tech mt-1 text-[11px] tracking-[0.16em] text-on-dark-muted">FOOD INDUSTRY CONSULTANT</div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeading eyebrow="Professional introduction" title="Practical Industry Knowledge. Engineering-Led Thinking." />
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>I work at the intersection of food manufacturing, process engineering, cost management and business strategy — helping food businesses make better operational decisions and build stronger manufacturing systems.</p>
            <p>My approach starts with how a business actually operates: what it produces, what it costs, where resources are being lost, how efficiently production runs, and where real opportunities for improvement exist.</p>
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
      <section className="bg-muted py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Areas of expertise" title="Where I help food manufacturers." />
            <Button asChild variant="outline"><Link to="/expertise">All expertise <ArrowRight /></Link></Button>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-6">
            {services.map((s, i) => (
              <Link key={s.slug} to="/expertise/$slug" params={{ slug: s.slug }} className={`group flex flex-col border border-border bg-card transition-shadow hover:shadow-lift ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
                <img src={s.image} alt="" loading="lazy" className={`w-full bg-muted object-cover ${i < 2 ? "aspect-[16/8]" : "aspect-[16/10]"}`} />
                <div className="flex flex-1 flex-col p-7">
                  <span className="tech text-xs text-primary">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold text-navy group-hover:text-primary">{s.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] text-muted-foreground">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy">Read more <ArrowUpRight className="size-4" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why my expertise matters" title="Profit in food manufacturing is won or lost on the shop floor." />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Most of these challenges are connected. A process loss becomes a costing error; a costing error becomes a pricing decision. I look at the process, the cost structure and the management system together — so the fix addresses the cause, not just the symptom.
            </p>
          </div>
          <ul className="grid gap-px self-start bg-border sm:grid-cols-2">
            {challenges.map((c, i) => (
              <li key={c} className="flex gap-4 bg-card p-6"><span className="tech text-xs text-primary">{String(i + 1).padStart(2, "0")}</span><span className="font-medium text-navy">{c}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-muted py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Industries & applications" title="Focused on food manufacturing." />
            <Button asChild variant="outline"><Link to="/industries">All industries <ArrowRight /></Link></Button>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <div key={ind.name} className="bg-card">
                <img src={ind.image} alt={ind.name} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <h3 className="p-6 text-lg font-bold text-navy">{ind.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-navy py-24 md:py-32">
        <div className="container-x">
          <SectionHeading dark eyebrow="My consulting approach" title="A disciplined path from understanding to results." />
          <ol className="mt-14 grid gap-px bg-line-dark md:grid-cols-5">
            {approach.map((a, i) => (
              <li key={a.t} className="bg-navy p-7">
                <span className="tech text-sm on-dark-eyebrow">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-on-dark">{a.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">{a.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SPICE SIGMA */}
      <section className="py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <img src={img.spiceLab} alt="Spice Sigma factory audit and precision costing laboratory" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <div>
            <SectionHeading eyebrow="Specialised expertise" title="Spice Sigma™ Factory Audit & Precision Costing" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Conceptualised by me and powered by Salvin Industries, Spice Sigma™ is a practical 4-step factory audit and precision costing system built specifically for spice processing plants and grinding mills.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-px bg-border">
              {spiceSigmaSteps.map((s) => (
                <div key={s.n} className="bg-card p-5"><span className="tech text-xs text-primary">{s.n}</span><div className="mt-2 font-bold text-navy">{s.t}</div><div className="text-sm text-muted-foreground">{s.d}</div></div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild><Link to="/spice-sigma">About Spice Sigma <ArrowRight /></Link></Button>
              <Button asChild variant="outline"><a href={contact.spiceSigmaUrl} target="_blank" rel="noreferrer">Visit platform <ExternalLink /></a></Button>
            </div>
          </div>
        </div>
      </section>

      {/* PROFILE */}
      <section className="bg-muted py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <img src={img.portrait} alt="Er. Keval Gandhi" loading="lazy" className="aspect-[4/5] w-full bg-card object-cover object-top" />
          <div>
            <SectionHeading eyebrow="Professional profile" title="Er. Keval Gandhi" />
            <p className="tech mt-3 text-sm uppercase tracking-[0.14em] text-muted-foreground">Food Industry Consultant · Manufacturing & Process Engineering Advisor</p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Food manufacturing is more than producing a product. It requires the right processes, suitable machinery, disciplined cost management, efficient operations and a clear understanding of profitability.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              My focus is helping food businesses approach these challenges systematically — from planning a new manufacturing facility to reviewing the performance of an existing operation.
            </p>
            <Button asChild size="lg" className="mt-9"><Link to="/about">Know More About Keval Gandhi <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
