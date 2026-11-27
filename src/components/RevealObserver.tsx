"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = ".reveal:not(.is-in), .unveil:not(.is-in), [data-reveal]:not(.is-in)";

/**
 * One observer for the whole site. Elements with .reveal, .unveil or
 * [data-reveal] settle into place as they enter the viewport. Re-scans on
 * route change so every page gets the same treatment.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 },
    );

    const scan = () => document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    const mo = new MutationObserver(scan);

    // Wait until the document has fully loaded (and React has hydrated the
    // streamed page) before touching classes, so hydration never sees a
    // mismatch. The opening curtain covers this brief delay.
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => {
        scan();
        mo.observe(document.body, { childList: true, subtree: true });
      }, 120);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
