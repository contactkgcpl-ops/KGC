import { useState } from "react";
import { methodology } from "@/data/services";

export function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const step = methodology[active]!;
  return (
    <div>
      <div className="relative grid grid-cols-1 gap-2 sm:grid-cols-5" role="tablist" aria-label="Methodology stages">
        <div className="absolute top-[22px] right-0 left-0 hidden h-px bg-line-dark sm:block" />
        <div
          className="absolute top-[22px] left-0 hidden h-px bg-primary transition-all duration-500 sm:block"
          style={{ width: `${(active / (methodology.length - 1)) * 100}%` }}
        />
        {methodology.map((m, i) => (
          <button
            key={m.n}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            className="group relative flex items-center gap-4 text-left sm:flex-col sm:items-start"
          >
            <span
              className={`tech relative z-10 grid size-11 shrink-0 place-items-center border text-sm transition-colors ${
                i <= active ? "border-primary bg-primary text-primary-foreground" : "border-line-dark bg-navy text-on-dark-muted"
              }`}
            >
              {m.n}
            </span>
            <span className={`font-display text-lg font-semibold ${i === active ? "text-on-dark" : "text-on-dark-muted group-hover:text-on-dark"}`}>
              {m.title}
            </span>
          </button>
        ))}
      </div>
      <div key={active} className="mt-12 grid gap-8 border-t border-line-dark pt-10 animate-in fade-in duration-500 md:grid-cols-[auto_1fr]">
        <div className="tech text-7xl font-light text-primary md:text-8xl">{step.n}</div>
        <div>
          <h3 className="text-2xl font-bold text-on-dark md:text-3xl">{step.title}</h3>
          <p className="mt-3 text-lg text-on-dark">{step.text}</p>
          <p className="mt-3 max-w-2xl text-on-dark-muted">{step.detail}</p>
        </div>
      </div>
    </div>
  );
}
