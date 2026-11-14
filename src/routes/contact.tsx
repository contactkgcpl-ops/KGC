import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/site";
import { PageHero, Reveal } from "@/components/site/primitives";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Contact Er. Keval Gandhi — Food Industry Consultant" },
      {
        name: "description",
        content:
          "Discuss your food manufacturing project, cost control or plant planning requirement with Er. Keval Gandhi. Email, phone or WhatsApp.",
      },
      { property: "og:title", content: "Contact Er. Keval Gandhi" },
      { property: "og:description", content: "Let's discuss your manufacturing challenges." },
    ],
  }),
  component: Page,
});

const info = [
  { icon: Mail, l: "Email", v: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, l: "Phone", v: contact.phoneDisplay, href: contact.phoneHref },
  { icon: MessageCircle, l: "WhatsApp", v: "Chat on WhatsApp", href: contact.whatsapp },
  { icon: MapPin, l: "Location", v: contact.region },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Discuss Your Manufacturing Challenges."
        text="Whether you are evaluating a new project, improving production efficiency or seeking better control over manufacturing costs — reach out directly."
      />
      <section className="section-space">
        <div className="container-x max-w-3xl">
          <div className="grid gap-px bg-border sm:grid-cols-2">
            {info.map((x, i) => (
              <Reveal key={x.l} delay={i * 80} className="bg-card">
                <a
                  href={x.href}
                  target={x.href?.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex h-full flex-col gap-4 p-8"
                >
                  <x.icon className="size-6 text-primary" />
                  <div>
                    <div className="tech text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      {x.l}
                    </div>
                    <div className="mt-1 break-all font-display text-lg font-semibold text-navy group-hover:text-primary">
                      {x.v}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle /> Chat on WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`mailto:${contact.email}`}>
                  <Mail /> Send an Email
                </a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              I respond personally to every enquiry, usually within one working day.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
