import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/site";

export function ExpertisePanel() {
  return (
    <aside className="border-t border-border pt-6">
      <h3 className="eyebrow">Areas of expertise</h3>
      <ul className="mt-4 divide-y divide-border">
        {services.map((service) => (
          <li key={service.slug}>
            <Link
              to="/expertise/$slug"
              params={{ slug: service.slug }}
              className="flex items-start justify-between gap-4 py-3 text-sm font-medium text-navy transition-colors hover:text-primary"
            >
              {service.title}
              <ArrowUpRight className="mt-0.5 size-4 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
