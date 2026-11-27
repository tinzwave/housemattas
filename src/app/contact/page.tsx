import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { Globe, Phone, Pin, Play, WhatsApp } from "@/components/Icons";
import { d, Eyebrow, PageHero, Shell } from "@/components/ui";
import { SITE, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Whether you are looking to buy, sell, develop, invest, acquire land, manage a property or verify an opportunity, House Mattas Properties Ltd is ready to help. Call 0915 233 0362 or 0916 764 3036.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Let’s Build Your Property Future"
        image="/images/handshake-lagos.jpg"
        alt="Professionals shaking hands at a meeting in Lagos"
        position="center 30%"
        title={
          <>
            <span>
              <span style={d(450)}>House Mattas is</span>
            </span>
            <span>
              <span style={d(580)}>
                <em className="text-amber-soft">ready to help.</em>
              </span>
            </span>
          </>
        }
        intro={
          <p>
            Whether you are looking to buy, sell, develop, invest, acquire land, manage a property or verify an
            opportunity—speak with us.
          </p>
        }
      />

      <section aria-label="Contact details and enquiry form" className="py-24 sm:py-32">
        <Shell className="grid gap-16 lg:grid-cols-12">
          {/* Details */}
          <div className="lg:col-span-5">
            <div className="reveal">
              <Eyebrow>Reach Us Directly</Eyebrow>
            </div>

            <ul className="mt-10 border-t border-navy/12">
              {SITE.phones.map((p, i) => (
                <li key={p.intl} className="reveal border-b border-navy/12" style={d(i * 80)}>
                  <a href={`tel:${p.intl}`} className="group flex items-center justify-between gap-4 py-6">
                    <span>
                      <span className="eyebrow block text-muted">Telephone {i === 0 ? "· WhatsApp" : ""}</span>
                      <span className="mt-2 block font-serif text-[2rem] leading-none text-navy transition-colors group-hover:text-amber-ink">
                        {p.display}
                      </span>
                    </span>
                    <Phone className="h-5 w-5 text-amber-ink" />
                  </a>
                </li>
              ))}
              <li className="reveal border-b border-navy/12" style={d(160)}>
                <a href={SITE.url} className="group flex items-center justify-between gap-4 py-6">
                  <span>
                    <span className="eyebrow block text-muted">Website</span>
                    <span className="mt-2 block font-serif text-2xl text-navy group-hover:text-amber-ink">www.housemattas.com</span>
                  </span>
                  <Globe className="h-5 w-5 text-amber-ink" />
                </a>
              </li>
              <li className="reveal border-b border-navy/12 py-6" style={d(220)}>
                <span className="eyebrow block text-muted">Location</span>
                <span className="mt-2 flex items-center justify-between font-serif text-2xl text-navy">
                  {SITE.location}
                  <Pin className="h-5 w-5 text-amber-ink" />
                </span>
              </li>
            </ul>

            <div className="reveal mt-10" style={d(260)}>
              <p className="eyebrow text-muted">Follow {SITE.handle}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {SITE.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center border border-navy/20 px-5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-navy transition-colors hover:border-navy hover:bg-navy hover:text-paper"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={SITE.youtube.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 flex items-center gap-5 bg-navy p-5 text-paper transition-colors hover:bg-navy-deep"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-amber text-navy-deep">
                  <Play className="h-5 w-5" />
                </span>
                <span>
                  <span className="eyebrow block text-paper/60">Watch on YouTube</span>
                  <span className="mt-1 block font-serif text-xl">{SITE.youtube.label}</span>
                </span>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="reveal border border-navy/15 bg-paper p-7 shadow-[0_40px_80px_-50px_rgb(13_29_58/0.45)] sm:p-12" style={d(120)}>
              <p className="eyebrow text-amber-ink">Send an Enquiry</p>
              <h2 className="display mt-5 text-[clamp(2rem,3.4vw,2.8rem)] text-navy">How can we help?</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Choose what you’d like to do and add a few details. An advisor will continue the conversation on
                WhatsApp.
              </p>
              <div className="mt-10">
                <EnquiryForm />
              </div>
            </div>
            <a
              href={wa("Hello House Mattas, I'd like to speak with an advisor.")}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal mt-6 flex items-center justify-center gap-3 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-navy hover:text-amber-ink"
              style={d(200)}
            >
              <WhatsApp width={16} height={16} /> Or open WhatsApp directly
            </a>
          </div>
        </Shell>
      </section>
    </>
  );
}
