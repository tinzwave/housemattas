import type { Metadata, Viewport } from "next";
import { EB_Garamond, Mulish } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { Mark } from "@/components/Logo";
import { SERVICES, SITE } from "@/lib/site";
import "./globals.css";

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const title = "House Mattas Properties Ltd | Real Estate, Property Solutions & Investment Advisory in Lagos";
const description =
  "We don’t just find properties. We help you make the right property decisions. Property sales, development, management, land acquisition, brokerage and Matta-Sure™ property verification in Lagos.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: "%s | House Mattas Properties Ltd" },
  description,
  keywords: [
    "real estate Lagos",
    "property verification Lagos",
    "property due diligence Nigeria",
    "land acquisition Lagos",
    "property management Lagos",
    "short-let apartments Lagos Mainland",
    "serviced apartments Lagos",
    "real estate investment advisory Nigeria",
    "diaspora property Nigeria",
    "House Mattas",
    "Matta-Sure",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: SITE.name,
    title,
    description,
    images: [{ url: "/images/lagos-aerial.jpg", width: 2400, height: 1599, alt: "Lagos skyline and the Atlantic" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/lagos-aerial.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1d3a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  slogan: SITE.tagline,
  description,
  url: SITE.url,
  telephone: SITE.phones.map((p) => p.intl),
  logo: `${SITE.url}/brand/house-mattas-logo-original.jpg`,
  image: `${SITE.url}/images/lagos-aerial.jpg`,
  identifier: SITE.rc,
  areaServed: { "@type": "City", name: "Lagos" },
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  sameAs: SITE.socials.map((s) => s.href),
  knowsAbout: SERVICES.map((s) => s.title),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${garamond.variable} ${mulish.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        {/* Opening curtain: mark, a single amber rule, then the page */}
        <div
          aria-hidden="true"
          className="curtain pointer-events-none fixed inset-0 z-[90] flex flex-col items-center justify-center bg-navy-deep"
        >
          <Mark tone="light" className="mark h-14 w-auto" />
          <span className="mt-8 block h-px w-36 overflow-hidden bg-paper/10">
            <span className="bar block h-full w-full origin-left bg-amber" />
          </span>
        </div>

        <RevealObserver />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
