import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { contact, services, tagline } from "@/data/site";
import { Logo } from "./Logo";
import { navItems } from "./Header";

export function Footer() {
  return (
    <footer className="bg-navy text-on-dark-muted">
      <div className="container-x grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.5fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Independent consulting for food manufacturers — manufacturing processes, engineering, cost management and business strategy.
          </p>
        </div>
        <FooterCol title="Navigate">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} className="hover:text-on-dark">{n.label}</Link>
          ))}
        </FooterCol>
        <FooterCol title="Expertise">
          {services.map((s) => (
            <Link key={s.slug} to="/expertise/$slug" params={{ slug: s.slug }} className="hover:text-on-dark">{s.title}</Link>
          ))}
        </FooterCol>
        <FooterCol title="Contact">
          <a href={`mailto:${contact.email}`} className="flex gap-2 break-all hover:text-on-dark"><Mail className="mt-0.5 size-4 shrink-0" />{contact.email}</a>
          <a href={contact.phoneHref} className="flex gap-2 hover:text-on-dark"><Phone className="mt-0.5 size-4 shrink-0" />{contact.phoneDisplay}</a>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="flex gap-2 hover:text-on-dark"><MessageCircle className="mt-0.5 size-4 shrink-0" />Chat on WhatsApp</a>
          <span className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0" />{contact.region}</span>
        </FooterCol>
      </div>
      <div className="border-t border-line-dark">
        <div className="container-x tech flex flex-col justify-between gap-2 py-6 text-xs sm:flex-row">
          <span>© {new Date().getFullYear()} Er. Keval Gandhi · KGC</span>
          <span>{tagline}</span>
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
