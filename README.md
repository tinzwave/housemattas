# House Mattas Properties Ltd — Website

Next.js 16 (App Router) · React 19 · Tailwind CSS 4. Same stack as the Xyrous Home build.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | Content (all copy from the client's company profile) |
|---|---|
| `/` | Hero, Who We Are, Services, Matta-Sure™, Mainland Apartment Project, Why Choose Us, Who We Serve, Our Promise, Brand Promise |
| `/about` | Who We Are, Vision, Mission, Core Values, Team, Target Audience, Promise |
| `/services` | All seven services in detail, with WhatsApp enquiry per service |
| `/matta-sure` | Matta-Sure™ verification product + request form |
| `/mainland-apartment-project` | Project overview, demand, objective, register-interest form |
| `/contact` | Phones, socials, YouTube, enquiry form (`?interest=Buy` etc. pre-selects) |

Every piece of business content lives in **`src/lib/site.ts`**. Change it there and it updates everywhere.

## Brand

- Navy `#183362` and amber `#FEA503`, sampled from the client's logo.
- The logo mark is redrawn as a crisp SVG in `src/components/Logo.tsx` (also `src/app/icon.svg` for the favicon).
  The original JPEG is kept at `public/brand/house-mattas-logo-original.jpg`.
- Type: EB Garamond (matches the logo's serif) + Mulish.

## To confirm with the client

| Where | What |
|---|---|
| `site.ts` → `SITE.whatsapp` | Which number is on WhatsApp (currently 0915 233 0362) |
| `site.ts` → `SITE.youtube.href` | Real URL for the "House Mattas TV Show" channel (currently a YouTube search link) |
| `site.ts` → `SITE.socials` | Confirm each profile URL for @housemattasproperties |
| Office address | Not in the profile. Add to `SITE` and the JSON-LD in `layout.tsx` when available |
| Email | Not in the profile. Add if they want one shown |
| Photography | Free Pexels stock (see below). Swap in the client's real photos using the same filenames |

Short service descriptions on `/services` were written from the profile's own language (mission, "Why choose us"),
because the profile lists service names only. Ask the client to approve them.

## Media credits

Photography from Pexels (free for commercial use under the Pexels licence). Photo IDs:
32656347 (Lagos aerial), 20430716, 34557960, 35329736, 31015267, 5648196, 8369219, 36601725, 6614757,
271667, 30688596, 30677598, 7577378, 17174768, 7031594, 6782353, 6527029, 5883728, 8135502, 18254581.
