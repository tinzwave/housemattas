import type { Metadata } from "next";
import Image from "next/image";
import EnquiryForm from "@/components/EnquiryForm";
import { ICONS } from "@/components/Icons";
import { CtaBand, d, Eyebrow, PageHero, Shell } from "@/components/ui";
import { AUDIENCE, MATTA_SURE, WHY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Matta-Sure™ — Property Verification & Investment Due Diligence",
  description:
    "Verify Before You Invest. Matta-Sure™ helps prospective buyers and investors make informed decisions before committing their money: background checks, inspection, document review, due diligence and more.",
  alternates: { canonical: "/matta-sure" },
};

const CHECK_ICONS = [ICONS.search, ICONS.inspect, ICONS.documents, ICONS.scale, ICONS.location, ICONS.chart, ICONS.opinion];

export default function MattaSurePage() {
  return (
    <>
      <PageHero
        crumb="Matta-Sure™"
        eyebrow={MATTA_SURE.kind}
        image="/images/verify-documents.jpg"
        alt="A man carefully reading property documents in a folder"
        position="70% center"
        title={
          <>
            <span>
              <span style={d(450)}>
                Matta-Sure<span className="align-super text-[0.35em] text-amber">™</span>
              </span>
            </span>
            <span>
              <span style={d(580)}>
                <em className="text-amber-soft">{MATTA_SURE.tagline}</em>
              </span>
            </span>
          </>
        }
        intro={<p>{MATTA_SURE.intro}</p>}
      />

      {/* ───────── The checks ───────── */}
      <section aria-labelledby="checks-title" className="py-24 sm:py-32">
        <Shell>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="reveal">
                <Eyebrow>What We Check</Eyebrow>
              </div>
              <h2 id="checks-title" className="display reveal mt-7 text-[clamp(2.3rem,5vw,4.4rem)] text-navy" style={d(100)}>
                We help clients assess property opportunities <em className="text-amber-ink">through:</em>
              </h2>
            </div>
            <p className="reveal max-w-md text-[1.02rem] leading-relaxed text-muted lg:col-span-5" style={d(200)}>
              {WHY[1].text}
            </p>
          </div>

          <ol className="mt-16 grid gap-px bg-navy/12 sm:grid-cols-2 lg:grid-cols-4">
            {MATTA_SURE.checks.map((c, i) => {
              const Icon = CHECK_ICONS[i];
              const last = i === MATTA_SURE.checks.length - 1;
              return (
                <li
                  key={c}
                  className={`reveal group relative flex flex-col bg-paper p-8 transition-colors duration-500 hover:bg-navy sm:p-9 ${
                    last ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                  style={d((i % 4) * 90)}
                >
                  <div className="flex items-start justify-between">
                    <Icon className="h-12 w-12 text-amber-ink transition-colors group-hover:text-amber" />
                    <span className="numeral text-2xl text-navy/30 transition-colors group-hover:text-paper/40">0{i + 1}</span>
                  </div>
                  <h3 className="mt-14 font-serif text-[1.6rem] leading-tight text-navy transition-colors group-hover:text-paper">{c}</h3>
                </li>
              );
            })}
            <li className="reveal hidden flex-col justify-between bg-amber p-8 text-navy-deep sm:p-9 lg:flex" style={d(270)}>
              <p className="eyebrow">Matta-Sure™</p>
              <p className="font-serif text-[1.6rem] leading-tight">
                Information first.
                <br />
                <em>Commitment second.</em>
              </p>
            </li>
          </ol>
        </Shell>
      </section>

      {/* ───────── Statement ───────── */}
      <section aria-label="Our position" className="relative isolate overflow-hidden bg-navy-deep py-28 text-paper sm:py-40">
        <Image src="/images/floor-plan.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" />
        <div className="absolute inset-0 -z-10 bg-navy-deep/70" />
        <Shell className="text-center">
          <p className="reveal ornament mx-auto max-w-xs">
            <span className="diamond" aria-hidden="true" />
          </p>
          <p className="display mt-10 text-[clamp(2.5rem,7vw,6.5rem)] !leading-[1.05]">
            <span className="reveal block text-paper/60">{MATTA_SURE.closer[0]}</span>
            <span className="reveal block italic text-amber-soft" style={d(160)}>
              {MATTA_SURE.closer[1]}
            </span>
          </p>
          <p className="reveal mx-auto mt-10 max-w-xl text-lg leading-relaxed text-paper/70" style={d(300)}>
            {WHY[0].text}
          </p>
        </Shell>
      </section>

      {/* ───────── Who it's for + Request ───────── */}
      <section id="request" aria-labelledby="request-title" className="py-24 sm:py-32">
        <Shell className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="reveal">
              <Eyebrow>Who It’s For</Eyebrow>
            </div>
            <h2 className="display reveal mt-7 text-[clamp(2.1rem,4vw,3.4rem)] text-navy" style={d(100)}>
              For anyone about to make a <em className="text-amber-ink">major commitment.</em>
            </h2>
            <ul className="reveal mt-10 border-t border-navy/12" style={d(200)}>
              {AUDIENCE.map((a) => (
                <li key={a} className="flex items-center gap-4 border-b border-navy/12 py-3.5 font-serif text-xl text-navy">
                  <span className="diamond" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal border border-navy/15 bg-paper p-7 shadow-[0_40px_80px_-50px_rgb(13_29_58/0.45)] sm:p-12 lg:col-span-6 lg:col-start-7" style={d(150)}>
            <p className="eyebrow text-amber-ink">Request a Matta-Sure™ Check</p>
            <h2 id="request-title" className="display mt-5 text-[clamp(2rem,3.4vw,2.8rem)] text-navy">
              Tell us about the property.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">An advisor will respond on WhatsApp.</p>
            <div className="mt-10">
              <EnquiryForm variant="matta-sure" />
            </div>
          </div>
        </Shell>
      </section>

      <CtaBand />
    </>
  );
}
