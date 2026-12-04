# Validation

See `reports/PERFORMANCE.md` for the previous mobile lab baseline scores and `reports/lighthouse/` for the full audit reports.

- Source imports/media/CSS parsing/compatibility: `npm run check`.
- Production bundle: `npm run build`.
- Main pages checked at 360, 390, 768, 1024 and 1440 pixel widths.
- Shared header/footer count, no horizontal document overflow, no uncaught React errors and no failed local resources checked.
- Header mobile navigation tested.
- Existing route and booking-embed checks recorded in `reports/route-checks.json`. No form submission was performed.
- Production dependency audit: 0 known vulnerabilities at the checked date.

The five-page content structure was retained. The homepage header and Hair Care footer now share one implementation. The supplied brand palette is applied to the interface; WhatsApp remains native green.

Native Safari/WebKit was not available for a browser-engine test. A transparent still fallback is used there because the source archive did not contain a Safari HEVC-alpha logo. The transparent MOV master and VP9-alpha WebM are both included.

Local Lighthouse tests use simulated mobile conditions on the production build. Local analytics are disabled to avoid contaminating client accounts. Live scores and Core Web Vitals still depend on hosting, caching, production third-party scripts and real traffic.

## Screenshot corrections

The latest revision was checked across all five pages at 360, 390, 768, 1024, 1366 and 1440 pixels (30 cases). See `reports/visual-corrections.json`.

- All shared footers use Coffee Bean #704C2E.
- Consultation sections use explicit contrasting backgrounds and text. Measured text/button contrast is at least 4.5:1.
- Travel hero no longer inherits the old 150px / 70px top padding.
- Home and Hair Care overlay the header over their hero, then switch to a solid header and coloured logo when scrolling.
- Hair consultation booking navigation passed. No failed local resources or uncaught browser errors were observed.

The existing Lighthouse reports predate these visual corrections; they are baseline reports, not a new audit of this revision.
