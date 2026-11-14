import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setV(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setV(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${v ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <div className={`eyebrow flex items-center gap-3 ${dark ? "on-dark-eyebrow" : ""}`}>
        <span className="h-px w-8 bg-current" />
        {eyebrow}
      </div>
      <h2 className={`mt-5 heading-section font-bold ${dark ? "text-on-dark" : "text-navy"}`}>
        {title}
      </h2>
      {text && (
        <p
          className={`mt-5 text-lg leading-relaxed ${dark ? "text-on-dark-muted" : "text-muted-foreground"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy">
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
        </>
      )}
      <div className="container-x relative hero-space entrance">
        <div className="eyebrow on-dark-eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-current" />
          {eyebrow}
        </div>
        <h1 className="mt-6 max-w-4xl heading-page font-extrabold text-on-dark">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-dark-muted">{text}</p>
      </div>
    </section>
  );
}

export function CTASection({
  title = "Let's Discuss Your Manufacturing Challenges.",
  text = "Whether you are evaluating a new manufacturing project, looking to improve production efficiency or seeking better control over manufacturing costs, let's discuss your requirements.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-navy section-space">
      <Reveal className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-w-2xl">
            <h2 className="heading-section font-bold text-on-dark">{title}</h2>
            <p className="mt-5 text-on-dark-muted">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button asChild size="lg">
              <Link to="/contact">
                Connect with Keval Gandhi <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline-dark">
              <Link to="/approach">My Approach</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {items.map((f, i) => (
        <AccordionItem key={i} value={`f${i}`} className="border-border">
          <AccordionTrigger className="py-6 text-left font-display text-lg font-semibold text-navy hover:no-underline hover:text-primary">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <Button
      size="icon"
      title="Back to top"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed right-5 bottom-22 z-40 grid size-11 place-items-center bg-primary text-primary-foreground shadow-lift transition-all ${
        show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" />
    </Button>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Er. Keval Gandhi on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-40 grid size-13 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-lift transition-transform hover:scale-105"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}
