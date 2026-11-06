import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gauge, Cog, Cpu, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { consultingServices, engineeringServices, images, industries, insights } from "@/data/services";
import { CTASection, Reveal, SectionHeading } from "@/components/site/primitives";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KGC — Engineering Better Operations. Building Stronger Industries." },
      { name: "description", content: "Integrated industrial consulting and engineering for manufacturers: cost, quality, planning, plant setup, automation and Industry 4.0." },
      { property: "og:title", content: "KGC — Integrated Industrial Consulting & Engineering" },
      { property: "og:description", content: "Practical consulting and engineering capabilities that help manufacturers improve performance." },
    ],
  }),
  component: Home,
});

const pillars = [
  { icon: Gauge, title: "Operational Excellence", text: "Cost, quality, planning and yield disciplines that strengthen everyday performance." },
  { icon: Cog, title: "Engineering Capability", text: "Plant setup, process and industrial engineering for facilities built to perform." },
  { icon: Cpu, title: "Intelligent Manufacturing", text: "Automation and Industry 4.0 roadmaps that turn data into control." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy">
        <div className="blueprint absolute inset-0" />
        <div className="relative grid lg:min-h-[calc(100vh-72px)] lg:grid-cols-[1.05fr_1fr]">
          <div className="container-x flex flex-col justify-center py-20 lg:mr-0 lg:max-w-[700px] lg:py-24 lg:pr-12">
            <div className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-primary" />Integrated Industrial Consulting & Engineering</div>
            <h1 className="mt-7 text-[2.6rem] font-extrabold leading-[1.02] text-on-dark sm:text-6xl xl:text-7xl">
              Engineering Better Operations. <span className="text-primary">Building Stronger Industries.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-on-dark-muted">
              Practical consulting and engineering capabilities that help manufacturers improve performance, strengthen processes and move confidently into the future.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/contact">Discuss Your Project <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline-dark"><Link to="/industrial-consulting">Explore Our Expertise</Link></Button>
            </div>
            <div className="tech mt-14 grid max-w-md grid-cols-2 gap-6 border-t border-line-dark pt-6 text-xs uppercase tracking-[0.14em] text-on-dark-muted">
              <div><span className="block font-display text-3xl font-bold normal-case tracking-tight text-on-dark">2</span>Integrated divisions</div>
              <div><span className="block font-display text-3xl font-bold normal-case tracking-tight text-on-dark">12</span>Specialist services</div>
            </div>
          </div>
          <div className="relative min-h-[420px]">
            <img src={images.heroImg} alt="Engineers examining industrial machinery in a modern plant" width={1280} height={1536} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-transparent" />
            <div className="absolute right-6 bottom-6 left-6 border border-line-dark bg-navy/80 p-5 backdrop-blur md:left-auto md:w-80">
              <div className="tech flex justify-between text-[11px] uppercase tracking-[0.14em] text-on-dark-muted"><span>Line OEE · Sample</span><span className="text-primary">Live</span></div>
              <div className="mt-3 flex h-14 items-end gap-1.5">
                {[40, 55, 48, 62, 58, 70, 66, 78, 74, 85].map((h, i) => (
                  <span key={i} className={`flex-1 ${i === 9 ? "bg-primary" : "bg-on-dark/25"}`} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="tech mt-2 text-[11px] text-on-dark-muted">Illustrative dashboard visual</div>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="border-b border-border bg-card">
        <div className="container-x grid md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className={`py-10 md:px-8 ${i > 0 ? "border-t border-border md:border-t-0 md:border-l" : "md:pl-0"}`}>
              <p.icon className="size-7 text-primary" strokeWidth={1.5} />
              <h3 className="mt-5 text-xl font-bold text-navy">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="relative">
            <img src={images.aboutImg} alt="KGC engineers reviewing plant layouts" loading="lazy" width={1024} height={1280} className="aspect-[4/5] w-full object-cover" />
            <div className="absolute -right-4 -bottom-6 hidden bg-primary p-6 text-primary-foreground md:block">
              <div className="tech text-xs uppercase tracking-[0.14em] opacity-80">One partner</div>
              <div className="font-display text-xl font-bold">Strategy to shop floor</div>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="About KGC" title="A Complete Industrial Partner for Manufacturers." />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Most manufacturers work with consultants who diagnose and engineers who build — rarely together. KGC brings both under one roof, so operational insight flows directly into engineering decisions.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              From cost leakages and quality gaps to new plant layouts and automation roadmaps, we help owners and plant leaders solve complex industrial challenges with practical, measurable action.
            </p>
            <Button asChild variant="outline" size="lg" className="mt-9"><Link to="/about">Learn More About KGC <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <Division
        dark
        eyebrow="Division 01"
        title="Industrial Consulting"
        text="Improve operational performance, strengthen management systems and unlock manufacturing efficiency."
        image={images.consultingImg}
        list={consultingServices.map((s) => ({ slug: s.slug, title: s.title }))}
        kind="consulting"
      />
      <Division
        eyebrow="Division 02"
        title="Engineering Solutions"
        text="Develop, optimise and modernise industrial facilities through practical engineering solutions."
        image={images.engineeringImg}
        list={engineeringServices.map((s) => ({ slug: s.slug, title: s.title }))}
        kind="engineering"
        reverse
      />

      {/* INDUSTRIES */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Industries" title="Sector depth across manufacturing." />
            <Button asChild variant="outline"><Link to="/industries">All industries <ArrowRight /></Link></Button>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-4 md:grid-rows-2">
            {industries.slice(0, 5).map((ind, i) => (
              <Link key={ind.name} to="/industries" className={`group relative overflow-hidden ${i === 0 ? "md:col-span-2 md:row-span-2" : ""} min-h-60`}>
                <img src={ind.image} alt={ind.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="img-shade absolute inset-0" />
                <div className="absolute right-0 bottom-0 left-0 p-6">
                  <h3 className={`font-bold text-on-dark ${i === 0 ? "text-3xl" : "text-xl"}`}>{ind.name}</h3>
                  {i === 0 && <p className="mt-2 max-w-sm text-on-dark-muted">{ind.text}</p>}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section className="relative bg-navy py-24 md:py-32">
        <div className="blueprint absolute inset-0" />
        <div className="container-x relative">
          <SectionHeading dark eyebrow="Methodology" title="A disciplined path from diagnosis to results." className="mb-16" />
          <ProcessTimeline />
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Projects & Experience" title="Case studies, coming soon." text="This showcase is prepared for verified project case studies. Placeholders below indicate the intended layout." />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {["Consulting engagement", "Engineering project", "Integrated programme"].map((t, i) => (
              <div key={t} className={`flex flex-col justify-between border border-dashed border-navy/25 bg-card p-8 ${i === 0 ? "md:row-span-2 min-h-96" : "min-h-56"}`}>
                <span className="tech text-xs uppercase tracking-[0.14em] text-muted-foreground">Case study placeholder · 0{i + 1}</span>
                <div>
                  <div className="mb-4 h-px w-12 bg-primary" />
                  <h3 className="text-xl font-bold text-navy">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Industry · Scope · Outcome — to be added.</p>
                </div>
              </div>
            ))}
            <div className="flex min-h-36 items-center border border-dashed border-navy/25 bg-card p-8 md:col-span-2">
              <span className="text-muted-foreground">Additional project cards will appear here.</span>
            </div>
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="bg-card py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Insights" title="Perspectives for plant leaders." />
            <Button asChild variant="outline"><Link to="/insights">All insights <ArrowRight /></Link></Button>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {insights.slice(0, 3).map((a) => (
              <Link key={a.title} to="/insights" className="group">
                <div className="overflow-hidden"><img src={a.image} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="tech mt-5 flex justify-between text-xs uppercase tracking-[0.14em]"><span className="text-primary">{a.cat}</span><span className="text-muted-foreground">{a.read}</span></div>
                <h3 className="mt-3 text-xl font-bold leading-snug text-navy group-hover:text-primary">{a.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading eyebrow="Contact" title="Let's Discuss Your Next Industrial Project." text="Whether you're tackling cost, quality or capacity — or planning a new facility — tell us where you are and where you want to be." />
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}

function Division({
  dark, eyebrow, title, text, image, list, kind, reverse,
}: {
  dark?: boolean; eyebrow: string; title: string; text: string; image: string;
  list: { slug: string; title: string }[]; kind: "consulting" | "engineering"; reverse?: boolean;
}) {
  return (
    <section className={dark ? "bg-steel" : "bg-silver/50"}>
      <div className={`grid lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="relative min-h-80">
          <img src={image} alt={title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="px-6 py-20 md:px-16 lg:py-28">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className={`mt-4 text-4xl font-extrabold md:text-5xl ${dark ? "text-on-dark" : "text-navy"}`}>{title}</h2>
          <p className={`mt-5 max-w-lg text-lg ${dark ? "text-on-dark-muted" : "text-muted-foreground"}`}>{text}</p>
          <ul className={`mt-10 grid border-t sm:grid-cols-2 ${dark ? "border-line-dark" : "border-navy/15"}`}>
            {list.map((s, i) => (
              <li key={s.slug}>
                {kind === "consulting" ? (
                  <Link to="/industrial-consulting/$slug" params={{ slug: s.slug }} className={`group flex items-center justify-between gap-3 border-b py-4 pr-4 ${dark ? "border-line-dark text-on-dark" : "border-navy/15 text-navy"}`}>
                    <span><span className="tech mr-3 text-xs text-primary">0{i + 1}</span>{s.title}</span>
                    <ArrowUpRight className="size-4 opacity-40 transition group-hover:text-primary group-hover:opacity-100" />
                  </Link>
                ) : (
                  <Link to="/engineering-solutions/$slug" params={{ slug: s.slug }} className={`group flex items-center justify-between gap-3 border-b py-4 pr-4 ${dark ? "border-line-dark text-on-dark" : "border-navy/15 text-navy"}`}>
                    <span><span className="tech mr-3 text-xs text-primary">0{i + 1}</span>{s.title}</span>
                    <ArrowUpRight className="size-4 opacity-40 transition group-hover:text-primary group-hover:opacity-100" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-10">
            <Link to={kind === "consulting" ? "/industrial-consulting" : "/engineering-solutions"}>Explore Services <ArrowRight /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
