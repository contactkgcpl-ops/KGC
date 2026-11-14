import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/site";
import { Logo } from "./Logo";

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Keval" },
  { to: "/expertise", label: "Expertise" },
  { to: "/industries", label: "Industries" },
  { to: "/approach", label: "My Approach" },
  { to: "/spice-sigma", label: "Spice Sigma" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

const linkCls = "text-[13.5px] font-medium text-on-dark-muted transition-colors hover:text-on-dark";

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
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${scrolled ? "border-line-dark bg-navy/95 backdrop-blur" : "border-transparent bg-navy"}`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-6">
        <Link to="/" aria-label="Er. Keval Gandhi — home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          {navItems.slice(1, 7).map((n) =>
            n.to === "/expertise" ? (
              <div key={n.to} className="group relative">
                <Link
                  to="/expertise"
                  className={`${linkCls} inline-flex items-center gap-1`}
                  activeProps={{ className: "!text-on-dark" }}
                >
                  Expertise{" "}
                  <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute top-full left-1/2 w-96 -translate-x-1/2 pt-4 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="border border-border bg-card p-2 shadow-lift">
                    {services.map((s, i) => (
                      <Link
                        key={s.slug}
                        to="/expertise/$slug"
                        params={{ slug: s.slug }}
                        className="flex gap-3 px-4 py-3 text-sm text-navy hover:bg-muted"
                      >
                        <span className="tech text-xs text-primary">0{i + 1}</span>
                        {s.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={n.to}
                to={n.to}
                className={linkCls}
                activeProps={{ className: "!text-on-dark" }}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>
        <div className="hidden items-center gap-4 xl:flex">
          <Link to="/contact" className={linkCls}>
            Contact
          </Link>
          <Button asChild variant="outline-dark">
            <Link to="/contact">Discuss Your Requirements</Link>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-on-dark hover:bg-steel hover:text-on-dark xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </Button>
      </div>
    </header>
      {open && (
        <div className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto bg-navy xl:hidden">
          <nav className="container-x flex flex-col py-6" aria-label="Mobile">
            {navItems.map((n) => (
              <div key={n.to} className="border-b border-line-dark">
                <Link
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-xl font-semibold text-on-dark"
                >
                  {n.label}
                </Link>
                {n.to === "/expertise" && (
                  <div className="flex flex-col gap-3 pb-4 pl-4">
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        to="/expertise/$slug"
                        params={{ slug: s.slug }}
                        onClick={() => setOpen(false)}
                        className="text-sm text-on-dark-muted"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Button asChild size="lg" className="mt-8">
              <Link to="/contact" onClick={() => setOpen(false)}>
                Discuss Your Requirements
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </>
  );
}
