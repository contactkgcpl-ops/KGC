import { ArrowUpRight } from "lucide-react";
import type { BusinessVertical } from "@/data/site";

export function BusinessVerticalCard({ v }: { v: BusinessVertical }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-shadow hover:shadow-lift">
      <div className="overflow-hidden">
        <img
          src={v.image}
          alt=""
          loading="lazy"
          className="image-hover aspect-[16/10] w-full bg-muted object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <span className="tech text-xs text-primary">{v.n}</span>
        <h3 className="mt-3 text-xl font-bold text-navy">{v.title}</h3>
        <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-primary">{v.brand}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{v.description}</p>
        <ul className="mt-5 flex-1 space-y-2 border-t border-border pt-5">
          {v.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm font-medium text-navy">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              {h}
            </li>
          ))}
        </ul>
        {v.url ? (
          <a
            href={v.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${v.cta} (opens in a new tab)`}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {v.cta}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </a>
        ) : (
          <span className="mt-6 inline-flex w-fit items-center border border-border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {v.cta}
          </span>
        )}
      </div>
    </article>
  );
}
