# Where to edit

| Change | File/folder |
| --- | --- |
| Brand palette, shared spacing, responsive rules | `src/styles/theme.css` |
| Phone, email, site URL, menu items, logo URLs | `src/config/site.js` |
| Hero photos, treatment videos and poster paths | `src/config/media.json` |
| Main Home page structure | `src/pages/Home.jsx` |
| Body Glow page structure | `src/pages/BodyGlow.jsx` |
| Skin page structure | `src/pages/GlowHub.jsx` |
| Hair page structure | `src/pages/HairCare.jsx` |
| Travel page structure | `src/pages/TravelInformation.jsx` |
| Shared homepage-style header | `src/components/layout/Header.jsx` |
| Shared Hair Care-style footer | `src/components/layout/Footer.jsx` |
| Transparent logo player/fallback | `src/components/brand/Logo.jsx` |
| WhatsApp button | `src/components/WhatsApp.jsx` |
| Home FAQs and answers | `src/data/homeFaqs.jsx` |
| Individual section content/layout | `src/sections/<page>/components/` |
| Existing booking and policy content | `src/sections/<page>/support/` |
| Route paths and redirects | `src/config/routes.js` |
| Page titles/descriptions | `src/pageMeta.json`, `src/pageDescriptions.json` |
| Analytics and form embed helper | `src/components/Analytics.jsx` |
| Page-specific legacy/utility CSS | `src/styles/pages/<page>.css` |
| Shared reusable UI primitives | `src/components/ui/` |
| Local photo/video/font files | `public/media/` |
| Transparent MOV editing master | `brand-source/logo-transparent.mov` |
| Generated production version | `dist/` — do not edit directly |

## Palette

The top of `src/styles/theme.css` is the authoritative palette:

- Bright Snow: `#FBFAF9`
- Coffee Bean: `#704C2E`
- Faded Copper: `#9D795F`
- Ink Black: `#001A23`
- Ink Black 2: `#0D1821`

The matching HSL tokens below those values support the existing utility styles. Update both representations when replacing a brand colour. WhatsApp intentionally retains native green; photographs and original logo artwork retain their media colours. Transparency/shadows/gradients blend the five UI colours.

Copper is used mainly for decoration, borders and accents. Small text uses Coffee/Ink on light backgrounds and Snow on dark backgrounds for readability.

## Content and media edits

The top-level page file shows section order. Open the imported section component to change its text/layout. Home FAQ content is extracted into its own data file so the Home page is not buried under hundreds of answers.

Put replacement media into the corresponding folder under `public/media`, then change its URL in `src/config/media.json`. URLs begin `/media/...`; do not include `public` in a browser URL. Keep the actual file extension accurate.

## Styles and builds

`npm run dev` and `npm run build` run `scripts/styles.mjs`. It copies page styles, removes unused utility selectors and synchronizes the critical shared styles/hero preloads in `index.html`.

After CSS changes while the server is running, restart the server or run `npm run styles` and refresh. Do not edit generated `public/styles` or `dist` as the source of truth.

The original utility rules are retained as CSS for design continuity. This project does not generate new Tailwind utilities: for newly invented class names, add corresponding CSS in `theme.css` or the page stylesheet.

Use `npx prettier --write src` for consistent source formatting. `npm run check` checks local media/import references and the CSS compatibility fixes.

## Booking and tracking

The existing GoHighLevel embeds remain on their booking pages. No new backend or form endpoint has been invented. Form helper scripts load only on booking routes. No test leads were submitted.

Analytics are skipped on localhost to prevent test traffic entering live accounts. On a production hostname the existing Meta/GTM IDs are retained and loaded after a short idle delay. Review configured GTM triggers for the `virtual_page_view` event if you track SPA navigation there. Confirm the real form submission and provider-side redirects after deployment.

## Consultation sections and hero spacing

`src/components/sections/ConsultationCTA.jsx` and `src/styles/theme.css` control shared consultation section surfaces, text and buttons. Page-specific copy stays in each page's CTASection.tsx / CtaSection.tsx. The footer background is defined in `.site-footer` in theme.css.

Home and Hair Care use overlay headers. Keep the route lists in Header.jsx, App.jsx and index.html consistent if changing which pages have overlay heroes. Travel top spacing uses `.travel-hero` and `.travel-hero-content` in theme.css.
