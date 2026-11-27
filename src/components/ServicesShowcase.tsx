"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ROMAN, SERVICES } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

/**
 * A ledger of services. On desktop the photograph beside it changes to
 * match the line under the cursor; on phones each line carries its own image.
 */
export default function ServicesShowcase() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <div className="unveil frame relative aspect-[4/5] overflow-hidden bg-navy">
            {SERVICES.map((s, i) => (
              <Image
                key={s.slug}
                src={s.image}
                alt={i === active ? s.alt : ""}
                fill
                sizes="(min-width:1024px) 40vw, 0px"
                className={`object-cover transition-opacity duration-700 ease-classic ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 z-[2] bg-[linear-gradient(to_top,rgb(13_29_58/0.85),rgb(13_29_58/0))] p-8 pt-24">
              <p className="numeral text-4xl text-amber">{ROMAN[active]}</p>
              <p className="mt-1 font-serif text-2xl text-paper">{SERVICES[active].title}</p>
            </div>
          </div>
        </div>
      </div>

      <ol className="lg:col-span-7">
        {SERVICES.map((s, i) => (
          <li key={s.slug} className="border-t border-navy/12 last:border-b">
            <Link
              href={`/services#${s.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[3.25rem_1fr_auto] items-start gap-x-4 py-7 sm:grid-cols-[4.5rem_1fr_auto] sm:py-8"
            >
              <span
                className={`numeral pt-1 text-2xl transition-colors duration-500 ${
                  i === active ? "text-amber-ink" : "text-navy/35"
                }`}
              >
                {ROMAN[i]}
              </span>
              <span>
                <span
                  className={`block font-serif text-[1.7rem] leading-tight transition-colors duration-500 sm:text-[2.1rem] ${
                    i === active ? "text-navy" : "text-navy/80"
                  }`}
                >
                  {s.title}
                </span>
                <span className="mt-2 block max-w-xl text-[0.95rem] leading-relaxed text-muted">{s.summary}</span>
                <span className="relative mt-5 block aspect-[16/9] overflow-hidden lg:hidden">
                  <Image src={s.image} alt={s.alt} fill sizes="(max-width:1023px) 85vw, 0px" className="object-cover" />
                </span>
              </span>
              <span
                className={`mt-1.5 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 ease-classic ${
                  i === active
                    ? "rotate-45 border-amber bg-amber text-navy-deep"
                    : "border-navy/20 text-navy/60"
                }`}
              >
                <ArrowUpRight />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
