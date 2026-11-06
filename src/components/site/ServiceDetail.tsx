import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, AlertTriangle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Service } from "@/data/services";
import { consultingServices, engineeringServices } from "@/data/services";
import { CTASection, FAQ, Reveal, SectionHeading } from "./primitives";
import { EnquiryForm } from "./EnquiryForm";

export function ServiceDetail({ s }: { s: Service }) {
  const isC = s.division === "consulting";
  const list = isC ? consultingServices : engineeringServices;
  const divLabel = isC ? "Industrial Consulting" : "Engineering Solutions";
  const idx = list.findIndex((x) => x.slug === s.slug);
  const next = list[(idx + 1) % list.length]!;
  const nextLink = isC
    ? ({ to: "/industrial-consulting/$slug", params: { slug: next.slug } } as const)
    : ({ to: "/engineering-solutions/$slug", params: { slug: next.slug } } as const);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div className="blueprint absolute inset-0" />
        <div className="container-x relative grid gap-10 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div className="flex flex-col justify-center">
            <Link
              to={isC ? "/industrial-consulting" : "/engineering-solutions"}
              className="tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-on-dark-muted hover:text-primary"
            >
              <ArrowLeft className="size-3.5" /> {divLabel}
            </Link>
            <div className="eyebrow mt-8">{s.code} · Service</div>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] text-on-dark md:text-6xl">{s.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">{s.overview}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href="#enquire">Enquire about this service <ArrowRight /></a></Button>
              <Button asChild size="lg" variant="outline-dark"><a href="#offer">What we offer</a></Button>
            </div>
          </div>
          <div className="relative">
            <img src={s.image} alt={s.title} className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto" />
            <div className="absolute -bottom-px left-0 bg-primary px-5 py-4 text-primary-foreground">
              <div className="tech text-xs uppercase tracking-[0.14em] opacity-80">Deliverables</div>
              <div className="font-display text-2xl font-bold">{s.deliverables.length} outputs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky nav */}
      <div className="sticky top-18 z-30 hidden border-b border-border bg-card/95 backdrop-blur md:block">
        <div className="container-x tech flex gap-8 overflow-x-auto py-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {[
            ["why", "Why it matters"], ["offer", "What we offer"], ["problems", "Problems we solve"],
            ["deliverables", "Deliverables"], ["approach", "Approach"], ["faq", "FAQ"],
          ].map(([id, l]) => (
            <a key={id} href={`#${id}`} className="whitespace-nowrap hover:text-primary">{l}</a>
          ))}
        </div>
      </div>

      {/* Why */}
      <section id="why" className="scroll-mt-32 py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Why this service matters" title="The operational case." />
          <Reveal>
            <p className="font-display text-2xl leading-snug font-medium text-navy md:text-3xl">{s.why}</p>
          </Reveal>
        </div>
      </section>

      {/* Offer + activities */}
      <section id="offer" className="scroll-mt-32 bg-card py-24">
        <div className="container-x">
          <SectionHeading eyebrow="What we offer" title="Scope of work." />
          <div className="mt-14 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
            {s.offer.map((o, i) => (
              <div key={o} className="border-r border-b border-border bg-card p-7">
                <span className="tech text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-display text-lg font-semibold text-navy">{o}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold text-navy">Key activities</h3>
              <ol className="mt-6 space-y-4">
                {s.activities.map((a, i) => (
                  <li key={a} className="flex gap-4 border-b border-border pb-4">
                    <span className="tech text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-foreground">{a}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div id="problems" className="scroll-mt-32 bg-navy p-8 md:p-10">
              <h3 className="text-2xl font-bold text-on-dark">Problems we help solve</h3>
              <ul className="mt-6 space-y-5">
                {s.problems.map((p) => (
                  <li key={p} className="flex gap-3 text-on-dark-muted">
                    <AlertTriangle className="mt-0.5 size-5 shrink-0 text-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section id="deliverables" className="scroll-mt-32 py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading eyebrow="Typical deliverables" title="What you receive." text="Clear, practical outputs your team can act on — not reports that sit on a shelf." />
          <div className="space-y-3">
            {s.deliverables.map((d) => (
              <div key={d} className="flex items-center gap-4 border border-border bg-card px-6 py-5 shadow-card">
                <FileText className="size-5 text-primary" />
                <span className="font-display font-semibold text-navy">{d}</span>
                <Check className="ml-auto size-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="scroll-mt-32 bg-steel py-24">
        <div className="container-x">
          <SectionHeading dark eyebrow="Our approach" title="How we work on this engagement." />
          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {s.approach.map((a, i) => (
              <div key={a.title} className="border-t-2 border-primary pt-6">
                <span className="tech text-sm text-on-dark-muted">Step {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-xl font-bold text-on-dark">{a.title}</h3>
                <p className="mt-2 text-on-dark-muted">{a.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 border-t border-line-dark pt-8">
            <span className="tech text-xs uppercase tracking-[0.16em] text-on-dark-muted">Applicable industries</span>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.industries.map((i) => (
                <span key={i} className="border border-line-dark px-4 py-2 text-sm text-on-dark">{i}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-32 py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions." />
          <FAQ items={s.faqs} />
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="scroll-mt-24 bg-silver/60 py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="Enquire" title={`Discuss ${s.title} for your operation.`} text="Tell us about your facility and challenge. We'll suggest a practical scope and next step." />
            <Link {...nextLink} className="group mt-12 block border-t border-navy/20 pt-6">
              <span className="tech text-xs uppercase tracking-[0.16em] text-muted-foreground">Next service</span>
              <span className="mt-2 flex items-center gap-2 font-display text-xl font-bold text-navy group-hover:text-primary">
                {next.title} <ArrowRight className="size-5" />
              </span>
            </Link>
          </div>
          <EnquiryForm defaultInterest={divLabel} />
        </div>
      </section>
      <CTASection />
    </>
  );
}
