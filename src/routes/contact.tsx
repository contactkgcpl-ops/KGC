import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/primitives";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact KGC — Discuss Your Project" },
      { name: "description", content: "Let's discuss your next industrial project. Send an enquiry to KGC's consulting and engineering team." },
      { property: "og:title", content: "Contact KGC" },
      { property: "og:description", content: "Let's Discuss Your Next Industrial Project." },
    ],
  }),
  component: Page,
});

const info = [
  { icon: MapPin, l: "Office", v: "Office address placeholder, City, Country" },
  { icon: Phone, l: "Phone", v: "+00 000 000 0000" },
  { icon: Mail, l: "Email", v: "info@kgc-example.com" },
  { icon: Clock, l: "Response", v: "Within two working days" },
];

function Page() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's Discuss Your Next Industrial Project." text="Tell us about your operation, facility or project. We'll respond with a clear, practical next step." />
      <section className="py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-6">
            {info.map((x) => (
              <div key={x.l} className="flex gap-4 border-b border-border pb-6">
                <x.icon className="mt-1 size-5 text-primary" />
                <div>
                  <div className="tech text-xs uppercase tracking-[0.14em] text-muted-foreground">{x.l}</div>
                  <div className="mt-1 font-display text-lg font-semibold text-navy">{x.v}</div>
                </div>
              </div>
            ))}
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
