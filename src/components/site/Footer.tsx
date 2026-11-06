import { Link } from "@tanstack/react-router";
import { Linkedin, Youtube, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { consultingServices, engineeringServices } from "@/data/services";
import { Logo } from "./Logo";
import { navItems } from "./Header";

export function Footer() {
  return (
    <footer className="blueprint bg-navy text-on-dark-muted">
      <div className="container-x grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Integrated industrial consulting and engineering for manufacturers who want better operations and stronger
            facilities.
          </p>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Twitter, Youtube].map((I, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social profile (placeholder)"
                className="grid size-9 place-items-center border border-line-dark transition-colors hover:border-primary hover:text-primary"
              >
                <I className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <FooterCol title="Company">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} className="hover:text-on-dark">
              {n.label}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Industrial Consulting">
          {consultingServices.map((s) => (
            <Link key={s.slug} to="/industrial-consulting/$slug" params={{ slug: s.slug }} className="hover:text-on-dark">
              {s.title}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Engineering Solutions">
          {engineeringServices.map((s) => (
            <Link key={s.slug} to="/engineering-solutions/$slug" params={{ slug: s.slug }} className="hover:text-on-dark">
              {s.title}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Contact">
          <span className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" />Office address placeholder, City, Country</span>
          <span className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0 text-primary" />+00 000 000 0000</span>
          <span className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0 text-primary" />info@kgc-example.com</span>
        </FooterCol>
      </div>
      <div className="border-t border-line-dark">
        <div className="container-x tech flex flex-col justify-between gap-2 py-6 text-xs sm:flex-row">
          <span>© {new Date().getFullYear()} KGC. All rights reserved.</span>
          <span>Engineering Better Operations. Building Stronger Industries.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="tech mb-5 text-xs font-medium uppercase tracking-[0.16em] text-on-dark">{title}</h4>
      <div className="flex flex-col gap-3 text-sm">{children}</div>
    </div>
  );
}
