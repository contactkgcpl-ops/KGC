import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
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
      className={`fixed right-5 bottom-5 z-40 grid size-11 place-items-center bg-primary text-primary-foreground shadow-lift transition-all ${
        show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" />
    </Button>
  );
}
