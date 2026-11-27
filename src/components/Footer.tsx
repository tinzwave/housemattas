import Link from "next/link";
import Logo from "./Logo";
import { ArrowUpRight, Globe, Phone, Pin, Play } from "./Icons";
import { NAV, SERVICES, SITE } from "@/lib/site";
import { Shell } from "./ui";

/** Cached so the year is fixed at build/revalidation time (Cache Components). */
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="relative bg-navy-deep text-paper/75">
      {/* Signature line from the logo */}
      <div className="border-b border-paper/10">
        <Shell className="flex flex-col items-start justify-between gap-6 py-14 sm:py-16 lg:flex-row lg:items-center">
          <p className="font-serif text-[clamp(1.8rem,3.6vw,3rem)] italic leading-tight text-paper">
            <span className="text-amber">…</span>
            {SITE.logoLine}
          </p>
          <Link href="/contact" className="btn btn-amber shrink-0">
            Start a Conversation <ArrowUpRight />
          </Link>
        </Shell>
      </div>

      <Shell className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo tone="light" size="md" />
          <p className="mt-7 max-w-sm text-[0.95rem] leading-relaxed">
            We don’t just find properties. We help you make the right property decisions.
          </p>
          <p className="eyebrow mt-7 text-[0.6rem] text-paper/50">{SITE.descriptor.replaceAll("·", "•")}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="eyebrow mb-5 text-amber">Company</p>
          <ul className="space-y-3 text-[0.95rem]">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-paper">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="eyebrow mb-5 text-amber">Services</p>
          <ul className="space-y-3 text-[0.95rem]">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="hover:text-paper">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow mb-5 text-amber">Reach Us</p>
          <ul className="space-y-3.5 text-[0.95rem]">
            {SITE.phones.map((p) => (
              <li key={p.intl}>
                <a href={`tel:${p.intl}`} className="flex items-center gap-3 hover:text-paper">
                  <Phone className="text-amber" /> {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={SITE.url} className="flex items-center gap-3 hover:text-paper">
                <Globe className="text-amber" /> www.housemattas.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Pin className="text-amber" /> {SITE.location}
            </li>
            <li>
              <a href={SITE.youtube.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-paper">
                <Play className="text-amber" /> {SITE.youtube.label}
              </a>
            </li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.68rem] font-bold uppercase tracking-[0.18em]">
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-line hover:text-amber">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-paper/50">{SITE.handle}</p>
        </div>
      </Shell>

      <div className="border-t border-paper/10">
        <Shell className="flex flex-col gap-3 py-7 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {SITE.name}. All rights reserved.
          </p>
          <p className="tracking-[0.18em]">{SITE.rc}</p>
        </Shell>
      </div>
    </footer>
  );
}
