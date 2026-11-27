import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "@/components/Icons";
import { Mark } from "@/components/Logo";
import { BrandPromise, CtaBand, d, Eyebrow, PageHero, PromiseSection, Shell } from "@/components/ui";
import { AUDIENCE, BRAND_COMMITMENT, MISSION, ROMAN, TEAM, VALUES, VISION, WHO_WE_ARE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Who We Are",
  description:
    "House Mattas Properties Ltd is a forward-thinking real estate agency, property solutions and investment advisory company helping clients make smarter property decisions in Lagos.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Company Profile"
        image="/images/lagos-tower-dusk.jpg"
        alt="A Lagos residential tower at dusk above the palms"
        position="center 30%"
        title={
          <>
            <span>
              <span style={d(450)}>Trust is not optional.</span>
            </span>
            <span>
              <span style={d(580)}>
                It is <em className="text-amber-soft">everything.</em>
              </span>
            </span>
          </>
        }
        intro={<p>{WHO_WE_ARE.body[0]}</p>}
      />

      {/* ───────── Story ───────── */}
      <section aria-labelledby="story-title" className="py-24 sm:py-32">
        <Shell className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="reveal lg:sticky lg:top-32">
              <Eyebrow>Who We Are</Eyebrow>
              <h2 id="story-title" className="display mt-7 text-[clamp(2.2rem,4vw,3.4rem)] text-navy">
                Your trusted partner <em className="text-amber-ink">on the ground.</em>
              </h2>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="dropcap reveal text-[1.15rem] leading-[1.85] text-ink" style={d(100)}>
              {WHO_WE_ARE.body[1]}
            </p>
            <p className="reveal mt-7 text-[1.05rem] leading-[1.85] text-muted" style={d(200)}>
              {WHO_WE_ARE.body[2]}
            </p>
            <div className="reveal mt-12 grid grid-cols-2 gap-4 sm:gap-6" style={d(300)}>
              <div className="unveil frame relative aspect-[4/5] overflow-hidden">
                <Image src="/images/family-home.jpg" alt="A family smiling outside the front door of their home" fill sizes="(min-width:1024px) 28vw, 45vw" className="object-cover" />
              </div>
              <div className="unveil frame relative mt-12 aspect-[4/5] overflow-hidden" style={d(200)}>
                <Image src="/images/plans-review.jpg" alt="Hands reviewing architectural drawings for a new development" fill sizes="(min-width:1024px) 28vw, 45vw" className="object-cover" />
              </div>
            </div>
          </div>
        </Shell>
      </section>

      {/* ───────── Vision & Mission ───────── */}
      <section aria-label="Vision and mission" className="bg-linen py-24 sm:py-32">
        <Shell className="grid gap-6 lg:grid-cols-2">
          <article className="reveal relative flex flex-col overflow-hidden bg-navy p-9 text-paper sm:p-12 lg:p-14">
            <Mark tone="light" className="pointer-events-none absolute -right-10 bottom-36 h-56 w-auto opacity-[0.07] lg:h-72" />
            <p className="eyebrow text-amber">Our Vision</p>
            <h2 className="display mt-8 text-[clamp(1.9rem,3vw,2.6rem)] !leading-[1.15]">{VISION.statement}</h2>
            <span className="min-h-10 flex-1" aria-hidden="true" />
            <p className="border-t border-paper/15 pt-8 leading-[1.8] text-paper/75">
              {VISION.detail}
            </p>
          </article>

          <article className="reveal border border-navy/15 bg-paper p-9 sm:p-12 lg:p-14" style={d(150)}>
            <p className="eyebrow text-amber-ink">Our Mission</p>
            <h2 className="display mt-8 text-[clamp(1.9rem,3vw,2.6rem)] !leading-[1.15] text-navy">{MISSION.statement}</h2>
            <p className="mt-10 font-serif text-lg italic text-navy/70">We achieve this by:</p>
            <ol className="mt-4">
              {MISSION.points.map((m, i) => (
                <li key={m} className="flex gap-4 border-t border-navy/10 py-3.5 text-[0.98rem] leading-relaxed text-ink">
                  <span className="numeral w-6 shrink-0 text-amber-ink">{i + 1}.</span>
                  {m}
                </li>
              ))}
            </ol>
          </article>
        </Shell>
      </section>

      {/* ───────── Core values ───────── */}
      <section aria-labelledby="values-title" className="py-24 sm:py-32">
        <Shell>
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="reveal">
                <Eyebrow>Our Core Values</Eyebrow>
              </div>
              <h2 id="values-title" className="display reveal mt-7 text-[clamp(2.3rem,5vw,4.4rem)] text-navy" style={d(100)}>
                The principles behind <em className="text-amber-ink">every transaction.</em>
              </h2>
            </div>
          </div>
          <ol className="border-t border-navy/15">
            {VALUES.map((v, i) => (
              <li
                key={v}
                className="reveal group grid grid-cols-[3.5rem_1fr] items-baseline border-b border-navy/15 py-5 transition-colors duration-500 hover:bg-linen sm:grid-cols-[6rem_1fr_auto] sm:px-4 sm:py-6"
                style={d(i * 60)}
              >
                <span className="numeral text-xl text-amber-ink sm:text-2xl">{ROMAN[i]}</span>
                <span className="font-serif text-[clamp(2rem,5.4vw,4.6rem)] leading-none text-navy transition-transform duration-700 ease-classic group-hover:translate-x-3">
                  {v}
                </span>
                <span className="hidden h-px w-24 bg-amber opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:block" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </Shell>
      </section>

      {/* ───────── Team ───────── */}
      <section aria-labelledby="team-title" className="bg-linen py-24 sm:py-32">
        <Shell className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="unveil frame relative aspect-[3/2] overflow-hidden [--mask:var(--color-linen)]">
              <Image
                src="/images/team-meeting-lagos.jpg"
                alt="Professionals in discussion around a table in a Lagos office"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <blockquote className="reveal mt-10 border-l-2 border-amber pl-7 font-serif text-[1.5rem] italic leading-snug text-navy sm:text-[1.75rem]" style={d(200)}>
              {TEAM.strength}
            </blockquote>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="reveal">
              <Eyebrow>Our Team</Eyebrow>
            </div>
            <h2 id="team-title" className="display reveal mt-7 text-[clamp(2.1rem,4vw,3.4rem)] text-navy" style={d(100)}>
              Great real estate requires <em className="text-amber-ink">great people.</em>
            </h2>
            <p className="reveal mt-7 leading-[1.8] text-muted" style={d(150)}>
              {TEAM.intro}
            </p>
            <ul className="reveal mt-6 grid gap-x-6 sm:grid-cols-2" style={d(200)}>
              {TEAM.areas.map((a) => (
                <li key={a} className="flex items-center gap-3 border-b border-navy/12 py-3 text-[0.98rem] text-ink">
                  <Check className="shrink-0 text-amber-ink" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="reveal mt-7 leading-[1.8] text-muted" style={d(250)}>
              {TEAM.partners}
            </p>
          </div>
        </Shell>
      </section>

      {/* ───────── Target audience ───────── */}
      <section id="audience" aria-labelledby="audience-title" className="py-24 sm:py-32">
        <Shell className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="reveal">
              <Eyebrow>Our Target Audience</Eyebrow>
            </div>
            <h2 id="audience-title" className="display reveal mt-7 text-[clamp(2.1rem,4vw,3.4rem)] text-navy" style={d(100)}>
              House Mattas serves a broad range of <em className="text-amber-ink">property clients.</em>
            </h2>
          </div>
          <ul className="grid gap-px self-end bg-navy/12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {AUDIENCE.map((a, i) => (
              <li key={a} className={`reveal flex items-center gap-5 bg-paper px-2 py-6 sm:px-6 ${i === AUDIENCE.length - 1 ? "sm:col-span-2" : ""}`} style={d(i * 60)}>
                <span className="numeral w-6 text-lg text-amber-ink">{i + 1}</span>
                <span className="font-serif text-[1.55rem] leading-tight text-navy">{a}</span>
              </li>
            ))}
          </ul>
        </Shell>
      </section>

      <PromiseSection />
      <BrandPromise tone="linen" />
      <section aria-label="Our commitment" className="bg-linen pb-24">
        <Shell>
          <p className="reveal mx-auto max-w-3xl text-center font-serif text-[1.6rem] italic leading-snug text-navy">
            {BRAND_COMMITMENT}
          </p>
        </Shell>
      </section>
      <CtaBand />
    </>
  );
}
