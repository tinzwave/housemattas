import Image from "next/image";
import Link from "next/link";
import Seal from "@/components/Seal";
import ServicesShowcase from "@/components/ServicesShowcase";
import { ArrowRight, ArrowUpRight, Check, ICONS } from "@/components/Icons";
import { BrandPromise, CtaBand, d, Eyebrow, PromiseSection, Shell } from "@/components/ui";
import { AUDIENCE, BRAND_PROMISE, MAINLAND, MATTA_SURE, SITE, WHO_WE_ARE, WHY } from "@/lib/site";

const CHECK_ICONS = [ICONS.search, ICONS.inspect, ICONS.documents, ICONS.scale, ICONS.location, ICONS.chart, ICONS.opinion];

export default function Home() {
  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section
        aria-label="Welcome to House Mattas Properties"
        className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep text-paper"
      >
        <Image
          src="/images/lagos-aerial.jpg"
          alt="Lagos from above: residential towers, new developments and the Atlantic beyond"
          fill
          priority
          sizes="100vw"
          className="kenburns -z-20 object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(98deg,rgb(13_29_58/0.95)_0%,rgb(13_29_58/0.86)_42%,rgb(13_29_58/0.35)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-[linear-gradient(to_top,rgb(13_29_58/0.9),rgb(13_29_58/0))]" />

        <Shell className="flex flex-1 flex-col justify-center pb-10 pt-36 lg:pt-44">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <p className="eyebrow fade-up mb-8 flex items-center gap-4 text-amber" style={d(1500)}>
                <span className="h-px w-10 bg-current" aria-hidden="true" />
                <span className="sm:hidden">Real Estate · Lagos</span>
                <span className="hidden sm:inline">{SITE.descriptor}</span>
              </p>

              <h1 className="display rise text-[clamp(2.9rem,7.6vw,7rem)]">
                <span>
                  <span style={d(1550)}>We don’t just</span>
                </span>
                <span>
                  <span style={d(1680)}>find properties.</span>
                </span>
              </h1>
              <p className="fade-up mt-5 max-w-3xl font-serif text-[clamp(1.5rem,3vw,2.5rem)] italic leading-snug text-amber-soft" style={d(1950)}>
                We help you make the right property decisions.
              </p>

              <p className="fade-up mt-8 max-w-xl text-[1.05rem] leading-relaxed text-paper/80" style={d(2150)}>
                A forward-thinking real estate agency, property solutions and investment advisory company—your
                trusted partner on the ground in Lagos.
              </p>

              <div className="fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={d(2300)}>
                <Link href="/services" className="btn btn-amber">
                  Explore Our Services <ArrowRight />
                </Link>
                <Link href="/matta-sure" className="btn btn-line-light">
                  Verify Before You Invest <ArrowRight />
                </Link>
              </div>
            </div>

            <div className="fade-up hidden justify-end lg:col-span-3 lg:flex" style={d(2400)}>
              <Seal className="w-52 text-paper/85 xl:w-60" />
            </div>
          </div>
        </Shell>

        {/* Brand promise rail */}
        <div className="fade-up border-t border-paper/12" style={d(2550)}>
          <Shell className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-serif text-[0.98rem] italic text-paper/85 min-[400px]:text-[1.05rem] sm:gap-x-4 sm:text-xl">
              {BRAND_PROMISE.map((b, i) => (
                <span key={b} className="flex items-center gap-2.5 whitespace-nowrap sm:gap-4">
                  {i > 0 && <span className="diamond" aria-hidden="true" />}
                  {b.replace(".", "")}
                </span>
              ))}
            </p>
            <p className="eyebrow text-[0.62rem] text-paper/55">{SITE.rc}</p>
          </Shell>
        </div>
      </section>

      {/* ───────────────────────── Who we are ───────────────────────── */}
      <section aria-labelledby="who-title" className="py-24 sm:py-32 lg:py-40">
        <Shell className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="reveal">
              <Eyebrow>Who We Are</Eyebrow>
            </div>
            <h2 id="who-title" className="display reveal mt-7 text-[clamp(2.3rem,5vw,4.4rem)] text-navy" style={d(100)}>
              In real estate, trust is not optional—it is <em className="text-amber-ink">everything.</em>
            </h2>
            <div className="mt-12 grid gap-8 text-[1.04rem] leading-[1.8] text-muted md:grid-cols-2">
              <p className="dropcap reveal" style={d(200)}>
                {WHO_WE_ARE.body[0]}
              </p>
              <p className="reveal" style={d(300)}>
                {WHO_WE_ARE.body[1]}
              </p>
            </div>
            <div className="reveal mt-12 flex flex-wrap items-center gap-x-10 gap-y-6 border-t border-navy/12 pt-8" style={d(400)}>
              <Link href="/about" className="link-line text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-navy">
                Our Story, Vision &amp; Values <ArrowRight />
              </Link>
              <p className="font-serif text-xl italic text-navy/70">…{SITE.logoLine}</p>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative ml-8 sm:ml-16 lg:ml-6">
              <div className="absolute -bottom-6 -left-6 top-10 right-10 border border-amber sm:-left-8" aria-hidden="true" />
              <div className="unveil frame relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/lagos-waterfront.jpg"
                  alt="A landmark Lagos tower beside the lagoon on a clear afternoon"
                  fill
                  sizes="(min-width:1024px) 36vw, 85vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="reveal relative -mt-20 mr-6 w-[68%] bg-navy p-7 text-paper shadow-[0_30px_60px_-30px_rgb(13_29_58/0.6)] sm:p-8 lg:-ml-4" style={d(300)}>
              <p className="eyebrow text-amber">On the ground</p>
              <p className="mt-3 font-serif text-[1.35rem] leading-snug">
                Focused on Lagos and its evolving property market.
              </p>
            </div>
          </div>
        </Shell>
      </section>

      {/* ───────────────────────── Services ───────────────────────── */}
      <section aria-labelledby="services-title" className="bg-linen py-24 sm:py-32">
        <Shell>
          <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="reveal">
                <Eyebrow>Our Services</Eyebrow>
              </div>
              <h2 id="services-title" className="display reveal mt-7 text-[clamp(2.3rem,5vw,4.4rem)] text-navy" style={d(100)}>
                Multiple solutions, <em className="text-amber-ink">under one roof.</em>
              </h2>
            </div>
            <p className="reveal max-w-md text-[1.02rem] leading-relaxed text-muted lg:col-span-5" style={d(200)}>
              From acquisition and development to management and advisory—we identify, verify, assess, market,
              develop and facilitate access to credible real estate opportunities.
            </p>
          </div>
          <ServicesShowcase />
        </Shell>
      </section>

      {/* ───────────────────────── Matta-Sure™ ───────────────────────── */}
      <section aria-labelledby="matta-title" className="grain blueprint relative overflow-hidden bg-navy py-24 text-paper sm:py-32 lg:py-36">
        <Shell>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="reveal">
                <Eyebrow tone="light">Our Products — No. 1</Eyebrow>
              </div>
              <p className="reveal mt-8 font-serif text-[clamp(3rem,6vw,5rem)] leading-none" style={d(100)}>
                Matta-Sure<span className="align-super text-[0.4em] text-amber">™</span>
              </p>
              <p className="reveal mt-4 text-sm font-bold uppercase tracking-[0.18em] text-paper/65" style={d(150)}>
                {MATTA_SURE.kind}
              </p>
              <h2 id="matta-title" className="display reveal mt-10 text-[clamp(2.2rem,4vw,3.4rem)] italic text-amber-soft" style={d(200)}>
                {MATTA_SURE.tagline}
              </h2>
              <p className="reveal mt-7 max-w-md leading-[1.8] text-paper/75" style={d(250)}>
                {MATTA_SURE.intro}
              </p>

              <div className="unveil frame relative mt-12 aspect-[16/11] overflow-hidden [--mask:var(--color-navy)]" style={d(200)}>
                <Image
                  src="/images/verify-documents.jpg"
                  alt="A man in a camel coat carefully reading property documents"
                  fill
                  sizes="(min-width:1024px) 38vw, 90vw"
                  className="object-cover object-[60%_center]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <p className="reveal eyebrow mb-8 text-paper/55">We help clients assess property opportunities through</p>
              <ol className="grid border-t border-paper/15 sm:grid-cols-2">
                {MATTA_SURE.checks.map((c, i) => {
                  const Icon = CHECK_ICONS[i];
                  return (
                    <li
                      key={c}
                      className={`reveal group flex items-start gap-5 border-b border-paper/15 py-7 sm:px-2 ${
                        i % 2 === 0 ? "sm:border-r sm:pr-8" : "sm:pl-8"
                      } ${i === MATTA_SURE.checks.length - 1 ? "sm:col-span-2 sm:border-r-0" : ""}`}
                      style={d(i * 80)}
                    >
                      <Icon className="shrink-0 text-amber transition-transform duration-500 ease-classic group-hover:-translate-y-1" />
                      <div>
                        <span className="numeral text-sm text-paper/45">0{i + 1}</span>
                        <p className="mt-1 font-serif text-[1.45rem] leading-snug">{c}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="reveal mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                <p className="font-serif text-[1.7rem] leading-tight sm:text-[2rem]">
                  <span className="block text-paper/60">{MATTA_SURE.closer[0]}</span>
                  <span className="block italic text-amber-soft">{MATTA_SURE.closer[1]}</span>
                </p>
                <Link href="/matta-sure" className="btn btn-amber shrink-0">
                  Request a Check <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </Shell>
      </section>

      {/* ───────────────────────── Mainland Apartment Project ───────────────────────── */}
      <section aria-labelledby="mainland-title" className="overflow-hidden py-24 sm:py-32 lg:py-40">
        <Shell className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="relative lg:col-span-7">
            <div className="unveil frame relative aspect-[4/3] overflow-hidden lg:-ml-[max(0px,calc((100vw-1320px)/2+2rem))] lg:aspect-[4/3.3]">
              <Image
                src="/images/apartment-living.jpg"
                alt="A bright serviced apartment living room with teal sofa and city light"
                fill
                sizes="(min-width:1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="unveil absolute -bottom-12 -right-4 hidden aspect-[3/4] w-[32%] lg:-right-8 overflow-hidden border-[10px] border-paper shadow-[0_30px_60px_-30px_rgb(13_29_58/0.5)] sm:block" style={d(300)}>
              <Image
                src="/images/apartment-suite.jpg"
                alt="A calm apartment bedroom with framed art and a woven headboard"
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-4">
            <div className="reveal">
              <Eyebrow>Our Projects — No. 2</Eyebrow>
            </div>
            <h2 id="mainland-title" className="display reveal mt-7 text-[clamp(2.3rem,4.6vw,4rem)] text-navy" style={d(100)}>
              The Mainland <em className="text-amber-ink">Apartment</em> Project
            </h2>
            <p className="reveal mt-4 text-sm font-bold uppercase tracking-[0.16em] text-navy/60" style={d(150)}>
              {MAINLAND.kind}
            </p>
            <p className="reveal mt-7 leading-[1.8] text-muted" style={d(200)}>
              {MAINLAND.intro}
            </p>
            <p className="reveal eyebrow mt-10 text-navy/60" style={d(250)}>
              Designed to respond to growing demand for
            </p>
            <ul className="reveal mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2" style={d(300)}>
              {MAINLAND.demand.map((m) => (
                <li key={m} className="flex items-start gap-3 text-[0.98rem] text-ink">
                  <Check className="mt-1 shrink-0 text-amber-ink" />
                  {m}
                </li>
              ))}
            </ul>
            <Link href="/mainland-apartment-project" className="btn btn-navy reveal mt-12" style={d(350)}>
              Discover the Project <ArrowRight />
            </Link>
          </div>
        </Shell>
      </section>

      {/* ───────────────────────── Why choose ───────────────────────── */}
      <section aria-labelledby="why-title" className="border-t border-navy/10 bg-paper pb-24 pt-20 sm:pb-32 sm:pt-28">
        <Shell>
          <div className="mx-auto max-w-3xl text-center">
            <div className="reveal flex justify-center">
              <Eyebrow>Why Choose House Mattas?</Eyebrow>
            </div>
            <h2 id="why-title" className="display reveal mt-7 text-[clamp(2.3rem,5vw,4.4rem)] text-navy" style={d(100)}>
              Seven reasons clients <em className="text-amber-ink">return to us.</em>
            </h2>
          </div>

          <ol className="mt-16 grid border-l border-t border-navy/12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <li
                key={w.title}
                className={`reveal group relative border-b border-r border-navy/12 p-7 transition-colors duration-500 hover:bg-navy sm:p-9 ${
                  i === 6 ? "lg:col-span-2" : ""
                }`}
                style={d((i % 4) * 90)}
              >
                <span className="numeral text-3xl text-amber-ink transition-colors group-hover:text-amber">
                  {["i", "ii", "iii", "iv", "v", "vi", "vii"][i]}
                </span>
                <h3 className="mt-4 font-serif text-[1.65rem] sm:mt-8 leading-tight text-navy transition-colors group-hover:text-paper">
                  {w.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted transition-colors group-hover:text-paper/75">
                  {w.text}
                </p>
                <span className="absolute left-0 top-0 h-[3px] w-0 bg-amber transition-[width] duration-700 ease-classic group-hover:w-full" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </Shell>
      </section>

      {/* ───────────────────────── Who we serve ───────────────────────── */}
      <section aria-labelledby="serve-title" className="overflow-hidden bg-linen py-20 sm:py-24">
        <Shell className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="reveal">
              <Eyebrow>Who We Serve</Eyebrow>
            </div>
            <h2 id="serve-title" className="display reveal mt-6 text-[clamp(2rem,4vw,3.4rem)] text-navy" style={d(100)}>
              A broad range of property clients.
            </h2>
          </div>
          <Link href="/about#audience" className="reveal link-line text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-navy" style={d(200)}>
            More about us <ArrowUpRight />
          </Link>
        </Shell>
        <div className="border-y border-navy/12 py-7" aria-label="Our clients">
          <div className="ticker">
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {AUDIENCE.map((a) => (
                  <li key={a} className="flex items-center">
                    <span className="px-8 font-serif text-[clamp(1.8rem,3.4vw,3rem)] italic text-navy">{a}</span>
                    <span className="diamond" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <PromiseSection />
      <BrandPromise />
      <CtaBand />
    </>
  );
}
