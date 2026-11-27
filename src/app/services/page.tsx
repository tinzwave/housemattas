import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, WhatsApp } from "@/components/Icons";
import { CtaBand, d, Eyebrow, PageHero, Shell } from "@/components/ui";
import { AUDIENCE, ROMAN, SERVICES, WHY, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Property sales, property development, property management, facility management, land acquisition & advisory, brokerage, and property verification & due diligence in Lagos.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Our Services"
        image="/images/residence-modern.jpg"
        alt="A modern three-storey residence behind a clipped hedge"
        position="center 45%"
        title={
          <>
            <span>
              <span style={d(450)}>Multiple solutions,</span>
            </span>
            <span>
              <span style={d(580)}>
                <em className="text-amber-soft">under one roof.</em>
              </span>
            </span>
          </>
        }
        intro={<p>{WHY[4].text}</p>}
      >
        <ul className="fade-up mt-12 hidden flex-wrap gap-x-8 gap-y-3 border-t border-paper/15 pt-6 lg:flex" style={d(1100)}>
          {SERVICES.map((s, i) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="flex items-baseline gap-2 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-paper/70 hover:text-amber">
                <span className="numeral text-sm normal-case tracking-normal text-amber">{ROMAN[i]}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* ───────── Each service ───────── */}
      <section aria-label="Services in detail" className="py-20 sm:py-28">
        <Shell>
          {SERVICES.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="grid gap-10 border-b border-navy/12 py-16 first:pt-0 last:border-b-0 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-14"
              >
                <div className={`lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <div className="unveil frame relative aspect-[4/3] overflow-hidden">
                    <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 46vw, 100vw" className="object-cover" />
                  </div>
                </div>
                <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                  <p className="reveal numeral text-[4.5rem] leading-none text-amber-ink/80 sm:text-[5.5rem]">{ROMAN[i]}</p>
                  <h2 className="display reveal mt-4 text-[clamp(2.1rem,3.8vw,3.3rem)] text-navy" style={d(100)}>
                    {s.title}
                  </h2>
                  <span className="rule-grow reveal mt-6 block h-px w-20 bg-amber" style={d(150)} aria-hidden="true" />
                  <p className="reveal mt-6 text-[1.08rem] leading-[1.85] text-muted" style={d(200)}>
                    {s.summary}
                  </p>
                  <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row" style={d(250)}>
                    <a
                      href={wa(`Hello House Mattas, I'd like to enquire about ${s.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-navy"
                    >
                      <WhatsApp width={15} height={15} /> Enquire on WhatsApp
                    </a>
                    {s.slug === "verification" && (
                      <Link href="/matta-sure" className="btn btn-line">
                        About Matta-Sure™ <ArrowRight />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </Shell>
      </section>

      {/* ───────── Who we serve ───────── */}
      <section aria-labelledby="clients-title" className="grain blueprint relative overflow-hidden bg-navy py-24 text-paper sm:py-28">
        <Shell className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <div className="reveal">
              <Eyebrow tone="light">Our Target Audience</Eyebrow>
            </div>
            <h2 id="clients-title" className="display reveal mt-7 text-[clamp(2.2rem,4.2vw,3.6rem)]" style={d(100)}>
              Whoever you are, there’s a <em className="text-amber-soft">right decision</em> to be made.
            </h2>
          </div>
          <ul className="flex flex-wrap gap-3 lg:col-span-7">
            {AUDIENCE.map((a, i) => (
              <li key={a} className="reveal" style={d(i * 60)}>
                <span className="inline-flex min-h-[48px] items-center border border-paper/25 px-5 font-serif text-xl italic text-paper/90">
                  {a}
                </span>
              </li>
            ))}
          </ul>
        </Shell>
      </section>

      <CtaBand />
    </>
  );
}
