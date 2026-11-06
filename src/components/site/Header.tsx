import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About KGC" },
  { to: "/industrial-consulting", label: "Industrial Consulting" },
  { to: "/engineering-solutions", label: "Engineering Solutions" },
  { to: "/industries", label: "Industries" },
  { to: "/methodology", label: "Methodology" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled ? "border-line-dark bg-navy/95 backdrop-blur" : "border-transparent bg-navy"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-6">
        <Link to="/" aria-label="KGC home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          {navItems.slice(1, 7).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative text-[13.5px] font-medium text-on-dark-muted transition-colors hover:text-on-dark data-[status=active]:text-on-dark"
              activeProps={{ "data-status": "active" } as never}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 xl:flex">
          <Link to="/contact" className="text-[13.5px] font-medium text-on-dark-muted hover:text-on-dark">
            Contact
          </Link>
          <Button asChild>
            <Link to="/contact">Discuss Your Project</Link>
          </Button>
        </div>
        <button
          className="text-on-dark xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <div className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-navy xl:hidden">
          <nav className="container-x flex flex-col py-6" aria-label="Mobile">
            {navItems.map((n, i) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-line-dark py-4 font-display text-xl font-semibold text-on-dark"
              >
                <span className="tech text-xs text-primary">0{i + 1}</span>
                {n.label}
              </Link>
            ))}
            <Button asChild size="lg" className="mt-8">
              <Link to="/contact" onClick={() => setOpen(false)}>
                Discuss Your Project
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
