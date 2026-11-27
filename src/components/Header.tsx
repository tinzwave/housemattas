"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { NAV, SITE, wa } from "@/lib/site";
import { ArrowRight, Phone, WhatsApp } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;
  const light = !solid;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        {/* Utility rail — collapses once the page scrolls */}
        <div
          className={`hidden overflow-hidden border-b border-paper/10 bg-navy-deep text-paper/75 transition-[max-height,opacity] duration-500 ease-classic lg:block ${
            solid ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-10 max-w-[1320px] items-center justify-between px-8 text-[0.68rem] font-semibold tracking-[0.14em]">
            <p className="flex items-center gap-4 uppercase">
              <span>{SITE.rc}</span>
              <span className="diamond !h-1 !w-1" aria-hidden="true" />
              <span>{SITE.location}</span>
            </p>
            <div className="flex items-center gap-6">
              {SITE.phones.map((p) => (
                <a key={p.intl} href={`tel:${p.intl}`} className="flex items-center gap-2 hover:text-amber">
                  <Phone width={13} height={13} />
                  {p.display}
                </a>
              ))}
              <span className="h-3 w-px bg-paper/20" aria-hidden="true" />
              <span className="normal-case tracking-[0.06em] text-paper/60">{SITE.handle}</span>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={`transition-[background-color,box-shadow,padding] duration-500 ease-classic ${
            solid
              ? "bg-paper/95 py-3 shadow-[0_1px_0_rgb(24_51_98/0.1)] backdrop-blur-md"
              : "bg-transparent py-5"
          }`}
        >
          <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
            <Link href="/" aria-label="House Mattas Properties Ltd — home" className="relative z-[60]">
              <Logo tone={light ? "light" : "dark"} size="sm" />
            </Link>

            <nav aria-label="Primary" className="hidden xl:block">
              <ul className="flex items-center gap-8">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={isActive(n.href) ? "page" : undefined}
                      className={`link-line [--rest:0] text-[0.7rem] font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${
                        isActive(n.href)
                          ? light
                            ? "text-amber"
                            : "text-amber-ink"
                          : light
                            ? "text-paper/85 hover:text-paper"
                            : "text-navy/75 hover:text-navy"
                      }`}
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="relative z-[60] flex items-center gap-3">
              <Link href="/contact" className="btn btn-amber hidden !min-h-[44px] !px-5 sm:inline-flex">
                Speak to an Advisor
              </Link>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="site-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className={`flex h-11 w-11 flex-col items-center justify-center gap-[7px] xl:hidden ${
                  light ? "text-paper" : "text-navy"
                }`}
              >
                <span
                  className={`block h-px w-7 bg-current transition-transform duration-500 ease-classic ${
                    open ? "translate-y-[4px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-7 bg-current transition-transform duration-500 ease-classic ${
                    open ? "-translate-y-[4px] -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen menu (mobile & tablet) */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
        className={`blueprint fixed inset-0 z-40 flex flex-col bg-navy-deep text-paper transition-[clip-path] duration-[800ms] ease-classic xl:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav aria-label="Mobile" className="relative flex flex-1 flex-col justify-center overflow-y-auto px-6 pt-28 sm:px-10">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} className="overflow-hidden border-b border-paper/10">
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`group flex items-baseline gap-5 py-3.5 transition-transform duration-700 ease-classic ${
                    open ? "translate-y-0" : "translate-y-full"
                  }`}
                  style={{ transitionDelay: open ? `${180 + i * 60}ms` : "0ms" }}
                >
                  <span className="numeral w-7 text-lg text-amber">{["i", "ii", "iii", "iv", "v", "vi"][i]}</span>
                  <span className="font-serif text-[2.1rem] leading-none transition-colors group-hover:text-amber group-aria-[current=page]:text-amber sm:text-5xl">
                    {n.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative grid gap-4 border-t border-paper/10 px-6 py-6 sm:grid-cols-2 sm:px-10">
          <div>
            <p className="eyebrow mb-2 text-paper/50">Call us</p>
            {SITE.phones.map((p) => (
              <a key={p.intl} href={`tel:${p.intl}`} className="block font-serif text-2xl leading-snug">
                {p.display}
              </a>
            ))}
          </div>
          <a
            href={wa("Hello House Mattas, I'd like to speak with an advisor.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-amber w-full self-end"
          >
            <WhatsApp width={16} height={16} /> Chat on WhatsApp <ArrowRight />
          </a>
        </div>
      </div>
    </>
  );
}
