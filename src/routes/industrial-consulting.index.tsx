import { createFileRoute } from "@tanstack/react-router";
import { consultingServices, images } from "@/data/services";
import { CTASection, PageHero, SectionHeading } from "@/components/site/primitives";
import { ServiceCard } from "@/components/site/ServiceCard";

export const Route = createFileRoute("/industrial-consulting/")({
  head: () => ({
    meta: [
      { title: "Industrial Consulting — KGC" },
      { name: "description", content: "Cost control, production planning, quality, yield, food safety and MIS consulting for manufacturers." },
      { property: "og:title", content: "Industrial Consulting — KGC" },
      { property: "og:description", content: "Improve operational performance and unlock manufacturing efficiency." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Division 01 · Industrial Consulting" title="Sharper operations, stronger management systems." text="Improve operational performance, strengthen management systems and unlock manufacturing efficiency." image={images.consultingImg} />
      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Services" title="Six focused consulting services." text="Each service is a structured engagement with defined activities, deliverables and a clear path to action." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {consultingServices.map((s, i) => <ServiceCard key={s.slug} s={s} index={i} />)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
