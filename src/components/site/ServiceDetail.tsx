import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, services, type Service } from "@/data/site";
import { CTASection, Reveal, SectionHeading } from "./primitives";

export function ServiceDetail({ s }: { s: Service }) {
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length] ?? s;
  return (
    <>
      <section className="bg-navy">
        <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-24">
          <div>
            <div className="eyebrow on-dark-eyebrow">Expertise · 0{idx + 1}</div>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-on-dark md:text-5xl">
              {s.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">{s.short}</p>
            <Button asChild size="lg" className="mt-9">
              <a href="#consult">
                Discuss this service <ArrowRight />
              </a>
            </Button>
          </div>
          <img src={s.image} alt={s.title} className="aspect-[4/3] w-full bg-card object-cover" />
        </div>
      </section>

      <section className="section-space">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What it means" title="The service, explained." />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{s.meaning}</p>
          </div>
          <div>
            <SectionHeading eyebrow="Why it matters" title="Why it's important." />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{s.importance}</p>
          </div>
        </div>
      </section>

      <section className="bg-muted section-space">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading eyebrow="Challenges addressed" title="Problems I typically see." />
          <ul className="grid gap-px bg-border sm:grid-cols-2">
            {s.challenges.map((c) => (
              <li key={c} className="bg-card p-6 text-[15px] text-navy">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-space">
        <div className="container-x">
          <blockquote className="max-w-4xl border-l-2 border-primary pl-8">
            <div className="eyebrow">My perspective</div>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug text-navy md:text-3xl">
              "{s.perspective}"
            </p>
            <footer className="tech mt-5 text-sm text-muted-foreground">— Er. Keval Gandhi</footer>
          </blockquote>
        </div>
      </section>

      <section className="bg-muted section-space">
        <div className="container-x">
          <SectionHeading eyebrow="Scope of work" title="What the engagement covers." />
          <div className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {s.scope.map((x, i) => (
              <Reveal key={x.t} delay={(i % 3) * 60} className="bg-card p-7">
                <span className="tech text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold text-navy">{x.t}</h3>
                <p className="mt-2 text-[15px] text-muted-foreground">{x.d}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            <span className="tech mr-2 self-center text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Technical areas
            </span>
            {s.technical.map((t) => (
              <span
                key={t}
                className="tech border border-border bg-card px-3 py-1.5 text-xs text-navy"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy section-space">
        <div className="container-x">
          <SectionHeading dark eyebrow="Consulting approach" title="How I work on this." />
          <ol className="mt-12 grid gap-px bg-line-dark sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {s.approach.map((a, i) => (
              <li key={a.t} className="bg-navy p-6">
                <span className="tech text-sm on-dark-eyebrow">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-on-dark">{a.t}</h3>
                <p className="mt-2 text-sm text-on-dark-muted">{a.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-space">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <List title="Expected deliverables" items={s.deliverables} />
          <List title="Potential business benefits" items={s.benefits} />
          <List title="Applicable industries" items={s.industries} />
        </div>
        <p className="container-x mt-8 text-xs text-muted-foreground">
          Exact scope and deliverables are agreed for each engagement.
        </p>
      </section>

      <section id="consult" className="scroll-mt-24 bg-muted section-space">
        <div className="container-x">
          <SectionHeading
            eyebrow="Consultation"
            title="Discuss this with me."
            text={`Tell me about your ${s.title.toLowerCase()} requirement over WhatsApp, email or a call — I'll respond personally.`}
          />
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle /> Chat on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${contact.email}`}>
                <Mail /> {contact.email}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={contact.phoneHref}>
                <Phone /> {contact.phoneDisplay}
              </a>
            </Button>
          </div>
          <Link
            to="/expertise/$slug"
            params={{ slug: next.slug }}
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-primary"
          >
            Next: {next.title} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
      <CTASection />
    </>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="border-b border-border pb-4 text-xl font-bold text-navy">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((d) => (
          <li key={d} className="flex gap-3 text-[15px] text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}
