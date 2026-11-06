import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";

export function ServiceCard({ s, index }: { s: Service; index: number }) {
  const props =
    s.division === "consulting"
      ? ({ to: "/industrial-consulting/$slug", params: { slug: s.slug } } as const)
      : ({ to: "/engineering-solutions/$slug", params: { slug: s.slug } } as const);
  return (
    <Link
      {...props}
      className="group relative flex h-full flex-col border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-lift"
    >
      <div className="flex items-center justify-between">
        <span className="tech text-xs tracking-[0.14em] text-muted-foreground">{s.code}</span>
        <span className="tech text-4xl font-light text-silver transition-colors group-hover:text-primary">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-8 text-xl font-bold text-navy">{s.title}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">{s.short}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-primary">
        View service <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
      <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}
