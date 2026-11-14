import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { contact } from "@/data/site";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/primitives";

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
        text="Whether you are evaluating a new project, improving production efficiency or seeking better control over manufacturing costs — tell me about your requirement."
      />
      <section className="section-space">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-6">
            {info.map((x) => (
              <div key={x.l} className="flex gap-4 border-b border-border pb-6">
                <x.icon className="mt-1 size-5 text-primary" />
                <div className="min-w-0">
                  <div className="tech text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {x.l}
                  </div>
                  {x.href ? (
                    <a
                      href={x.href}
                      target={x.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="mt-1 block break-all font-display text-lg font-semibold text-navy hover:text-primary"
                    >
                      {x.v}
                    </a>
                  ) : (
                    <div className="mt-1 font-display text-lg font-semibold text-navy">{x.v}</div>
                  )}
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
