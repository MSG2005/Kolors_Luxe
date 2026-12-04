# Kolors Luxe — start here

This is the complete five-page React project, including local pictures, optimized videos, local fonts, transparent logo assets and a production build. It is not a partial update.

## Run on Windows

1. Extract the entire ZIP to a new, clean folder; do not merge it into the earlier project. Do not run it inside the ZIP viewer.
2. Install Node.js **22.12 or newer** (Node.js 24 LTS recommended).
3. Open Command Prompt inside the extracted `kolors-luxe` folder — the one containing `package.json`.
4. Run:

```cmd
npm install
npm run dev
```

The homepage opens automatically. Keep that terminal open. To stop, press Ctrl+C.

## Build for hosting

```cmd
npm run check
npm run build
```

Upload the **contents of `dist`** to the document root. The ZIP also includes a build made during delivery, so that directory is ready to inspect/deploy; rebuild it after editing source files.

`npm run preview` previews a fresh production build locally.

See `EDITING_GUIDE.md` for exact file locations and `DEPLOYMENT.md` for hosting rules.

## Transparent logo — important

The included animated browser version is VP9 WebM with an alpha channel. A transparent ProRes 4444 `.mov` editing master is included under `brand-source/`.

The ProRes MOV is **not** a Safari HEVC-alpha web export. Safari receives a transparent still fallback, so there is no white/black background box. To animate on Safari as well, export a genuine HEVC-with-alpha MOV from a compatible encoder, place it in `public/media/brand/`, and set `site.logo.safariHevcAlpha` in `src/config/site.js` to its URL. Do not rename the ProRes master to pretend it is HEVC.

Header animation starts after critical content has loaded; footer animation waits until the footer approaches the viewport. Reduced-motion users receive the transparent still.

## Performance results

See `reports/PERFORMANCE.md` and the included Lighthouse HTML reports. Scores are local mobile lab measurements of the production build, not a guarantee of live Google PageSpeed or field Core Web Vitals. Hosting, caching, third-party tags, device and connection change the results.
