import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { BRAND_PROMISE, INTENTS, PROMISE, SITE, wa } from "@/lib/site";
import { ArrowRight, Phone, WhatsApp } from "./Icons";
import { Mark } from "./Logo";

/** Stagger helper for .reveal / .unveil delays */
export const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${tone === "light" ? "text-amber" : "text-amber-ink"} ${className}`}>
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Opening band for inner pages: photograph, navy veil, breadcrumb, title. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  alt,
  crumb,
  children,
  position = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: string;
  alt: string;
  crumb: string;
  children?: ReactNode;
  position?: string;
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-navy-deep text-paper">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="kenburns -z-20 object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(13_29_58/0.94)_0%,rgb(13_29_58/0.82)_45%,rgb(13_29_58/0.45)_100%)]" />
      <Shell className="relative flex min-h-[78svh] flex-col justify-end pb-14 pt-40 lg:min-h-[640px] lg:pb-20">
        <nav aria-label="Breadcrumb" className="fade-up mb-10" style={d(300)}>
          <ol className="flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-paper/60">
            <li>
              <Link href="/" className="hover:text-amber">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="diamond !h-1 !w-1" />
            <li aria-current="page" className="text-paper/90">
              {crumb}
            </li>
          </ol>
        </nav>
        <p className="eyebrow fade-up mb-6 flex items-center gap-4 text-amber" style={d(400)}>
          <span className="h-px w-8 bg-current" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="display rise max-w-5xl text-[clamp(2.7rem,7vw,6rem)]">{title}</h1>
        {intro && (
          <div className="fade-up mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-paper/80 sm:text-lg" style={d(900)}>
            {intro}
          </div>
        )}
        {children}
      </Shell>
    </section>
  );
}

/** "We don't just … / We …" — the four-line promise from the profile. */
export function PromiseSection() {
  return (
    <section aria-labelledby="promise-title" className="grain blueprint relative overflow-hidden bg-navy-deep py-24 text-paper sm:py-32">
      <Shell>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="reveal lg:sticky lg:top-32">
              <Eyebrow tone="light">Our Promise</Eyebrow>
              <h2 id="promise-title" className="display mt-6 text-[clamp(2.4rem,4.4vw,3.8rem)]">
                More than a <em className="text-amber">transaction.</em>
              </h2>
              <Mark tone="light" className="mt-12 hidden h-16 w-auto opacity-90 lg:block" />
            </div>
          </div>
          <ol className="lg:col-span-8">
            {PROMISE.map(([not, is], i) => (
              <li key={is} className="reveal grid gap-3 border-t border-paper/12 py-9 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_1fr] sm:py-11" style={d(i * 120)}>
                <span className="numeral pt-1 text-2xl text-amber/80">{["i", "ii", "iii", "iv"][i]}.</span>
                <p className="font-serif text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.15]">
                  <span className="block text-paper/55">{not}</span>
                  <span className="block italic text-amber-soft">{is}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Shell>
    </section>
  );
}

/** Brand promise set large: Building Comfort. Securing Futures. Creating Legacies. */
export function BrandPromise({ tone = "paper" }: { tone?: "paper" | "linen" }) {
  return (
    <section aria-label="Brand promise" className={`${tone === "linen" ? "bg-linen" : "bg-paper"} py-20 sm:py-28`}>
      <Shell className="text-center">
        <p className="reveal ornament mx-auto max-w-xs">
          <span className="diamond" aria-hidden="true" />
        </p>
        <p className="display mt-10 text-[clamp(2.4rem,7vw,6.4rem)] !leading-[1.04] text-navy">
          {BRAND_PROMISE.map((line, i) => (
            <span key={line} className="reveal block" style={d(i * 140)}>
              {i === 1 ? <em className="text-amber-ink">{line}</em> : line}
            </span>
          ))}
        </p>
        <p className="reveal mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-muted" style={d(450)}>
          At House Mattas Properties Ltd, we believe that the right property can become more than a building or a
          piece of land—it can become a foundation for security, income, growth and generational wealth.
        </p>
      </Shell>
    </section>
  );
}

/** Closing call to action, shared by every page. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-navy text-paper">
      <Image
        src="/images/lagos-waterfront.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[center_35%] opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(24_51_98/0.97)_0%,rgb(24_51_98/0.9)_55%,rgb(24_51_98/0.6)_100%)]" />
      <Shell className="grid gap-12 py-24 sm:py-28 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div className="reveal">
            <Eyebrow tone="light">Let’s Build Your Property Future</Eyebrow>
          </div>
          <h2 id="cta-title" className="display reveal mt-6 text-[clamp(2.4rem,5.2vw,4.6rem)]" style={d(100)}>
            Whatever your next move, <em className="text-amber-soft">House Mattas</em> is ready to help.
          </h2>
          <ul className="reveal mt-10 flex flex-wrap gap-2.5" style={d(200)} aria-label="How we can help">
            {INTENTS.map((i) => (
              <li key={i}>
                <Link
                  href={`/contact?interest=${encodeURIComponent(i)}`}
                  className="inline-flex min-h-[42px] items-center border border-paper/30 px-4 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-paper/85 transition-colors duration-300 hover:border-amber hover:bg-amber hover:text-navy-deep"
                >
                  {i}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal lg:col-span-5 lg:pl-10" style={d(300)}>
          <div className="border-l border-amber/60 pl-7">
            <p className="eyebrow text-paper/60">Call or WhatsApp</p>
            {SITE.phones.map((p) => (
              <a key={p.intl} href={`tel:${p.intl}`} className="mt-3 flex items-center gap-3 font-serif text-3xl hover:text-amber">
                <Phone className="text-amber" />
                {p.display}
              </a>
            ))}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={wa("Hello House Mattas, I'd like to discuss a property decision.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-amber"
              >
                <WhatsApp width={16} height={16} /> WhatsApp Us
              </a>
              <Link href="/contact" className="btn btn-line-light">
                Send an Enquiry <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </Shell>
    </section>
  );
}
