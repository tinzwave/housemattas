import type { Metadata } from "next";
import Image from "next/image";
import EnquiryForm from "@/components/EnquiryForm";
import { ICONS } from "@/components/Icons";
import { CtaBand, d, Eyebrow, PageHero, Shell } from "@/components/ui";
import { MAINLAND } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Mainland Apartment Project — Short-Let & Serviced Apartments",
  description:
    "A strategic real estate development initiative creating quality serviced and short-let apartments in carefully selected locations within the Lagos Mainland.",
  alternates: { canonical: "/mainland-apartment-project" },
};

const DEMAND_ICONS = [ICONS.key, ICONS.bell, ICONS.briefcase, ICONS.sofa, ICONS.income, ICONS.managed];

const VALUE_FOR = [
  { who: "Occupants", line: "Comfortable, functional apartments for short stays, business travel and temporary housing." },
  { who: "Investors", line: "Commercially viable, income-generating real estate assets in well-positioned locations." },
  { who: "Property Owners", line: "Professionally managed rental accommodation that maximises the value of the asset." },
];

const GALLERY = [
  { src: "/images/apartment-suite.jpg", alt: "Apartment bedroom with framed art and a woven headboard", cls: "col-span-2 row-span-2" },
  { src: "/images/serviced-bedroom.jpg", alt: "Serviced apartment bedroom with upholstered panels", cls: "" },
  { src: "/images/apartment-bedroom.jpg", alt: "Warmly lit apartment bedroom with built-in wardrobe", cls: "" },
];

export default function MainlandPage() {
  return (
    <>
      <PageHero
        crumb="Mainland Project"
        eyebrow={MAINLAND.kind}
        image="/images/apartment-lounge.jpg"
        alt="A bright apartment lounge with grey sofa and copper curtains"
        position="center 55%"
        title={
          <>
            <span>
              <span style={d(450)}>The Mainland</span>
            </span>
            <span>
              <span style={d(580)}>
                <em className="text-amber-soft">Apartment</em> Project
              </span>
            </span>
          </>
        }
        intro={<p>{MAINLAND.intro}</p>}
      />

      {/* ───────── Demand ───────── */}
      <section aria-labelledby="demand-title" className="py-24 sm:py-32">
        <Shell className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="reveal lg:sticky lg:top-32">
              <Eyebrow>The Opportunity</Eyebrow>
              <h2 id="demand-title" className="display mt-7 text-[clamp(2.2rem,4vw,3.4rem)] text-navy">
                Designed to respond to <em className="text-amber-ink">growing demand.</em>
              </h2>
              <p className="mt-7 leading-[1.8] text-muted">
                The project is designed to respond to the growing demand for:
              </p>
            </div>
          </div>
          <ol className="grid gap-px self-start bg-navy/12 sm:grid-cols-2 lg:col-span-8">
            {MAINLAND.demand.map((m, i) => {
              const Icon = DEMAND_ICONS[i];
              return (
                <li key={m} className="reveal group flex items-center gap-6 bg-paper p-7 sm:p-9" style={d((i % 2) * 100 + Math.floor(i / 2) * 60)}>
                  <Icon className="h-12 w-12 shrink-0 text-amber-ink transition-transform duration-500 ease-classic group-hover:-translate-y-1" />
                  <div>
                    <span className="numeral text-sm text-navy/40">0{i + 1}</span>
                    <p className="font-serif text-[1.55rem] leading-tight text-navy">{m}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Shell>
      </section>

      {/* ───────── Objective ───────── */}
      <section aria-labelledby="objective-title" className="grain blueprint relative overflow-hidden bg-navy py-24 text-paper sm:py-32">
        <Shell>
          <div className="max-w-4xl">
            <div className="reveal">
              <Eyebrow tone="light">Our Objective</Eyebrow>
            </div>
            <h2 id="objective-title" className="display reveal mt-8 text-[clamp(2rem,4.2vw,3.6rem)] !leading-[1.12]" style={d(100)}>
              To create <em className="text-amber-soft">well-positioned, functional</em> and commercially viable apartment
              assets that deliver value to occupants, investors and property owners.
            </h2>
          </div>
          <div className="mt-16 grid border-t border-paper/15 md:grid-cols-3">
            {VALUE_FOR.map((v, i) => (
              <div key={v.who} className="reveal border-b border-paper/15 py-9 md:border-b-0 md:border-r md:px-9 md:first:pl-0 md:last:border-r-0" style={d(i * 120)}>
                <p className="numeral text-2xl text-amber">{["i", "ii", "iii"][i]}.</p>
                <h3 className="mt-4 font-serif text-[1.9rem]">{v.who}</h3>
                <p className="mt-3 leading-relaxed text-paper/70">{v.line}</p>
              </div>
            ))}
          </div>
        </Shell>
      </section>

      {/* ───────── Imagery ───────── */}
      <section aria-label="The kind of spaces we create" className="py-24 sm:py-32">
        <Shell>
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="reveal">
                <Eyebrow>The Standard</Eyebrow>
              </div>
              <h2 className="display reveal mt-6 text-[clamp(2rem,4vw,3.4rem)] text-navy" style={d(100)}>
                Quality serviced &amp; short-let living.
              </h2>
            </div>
            <p className="reveal text-xs uppercase tracking-[0.18em] text-muted" style={d(200)}>
              Imagery is illustrative
            </p>
          </div>
          <div className="grid auto-rows-[38vw] grid-cols-2 gap-3 sm:auto-rows-[22vw] sm:gap-5 lg:auto-rows-[260px] lg:grid-cols-4">
            {GALLERY.map((g, i) => (
              <div key={g.src} className={`unveil frame relative overflow-hidden ${g.cls} lg:col-span-2`} style={d(i * 150)}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </Shell>
      </section>

      {/* ───────── Register interest ───────── */}
      <section id="register" aria-labelledby="register-title" className="bg-linen py-24 sm:py-32">
        <Shell className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="reveal">
              <Eyebrow>Register Your Interest</Eyebrow>
            </div>
            <h2 id="register-title" className="display reveal mt-7 text-[clamp(2.2rem,4vw,3.4rem)] text-navy" style={d(100)}>
              Be part of the <em className="text-amber-ink">Mainland</em> story.
            </h2>
            <p className="reveal mt-7 max-w-md leading-[1.8] text-muted" style={d(200)}>
              Whether you are an investor, a property owner, a corporate client or looking for a comfortable stay,
              speak with our team about The Mainland Apartment Project.
            </p>
          </div>
          <div className="reveal border border-navy/15 bg-paper p-7 sm:p-12 lg:col-span-6 lg:col-start-7" style={d(150)}>
            <EnquiryForm variant="mainland" />
          </div>
        </Shell>
      </section>

      <CtaBand />
    </>
  );
}
