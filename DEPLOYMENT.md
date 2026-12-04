# Deployment

## Apache / cPanel / Hostinger static document root

1. Run `npm install`, `npm run check`, `npm run build`.
2. Upload everything **inside `dist/`**, including hidden `.htaccess`, to the domain's document root.
3. Ensure Apache `mod_rewrite` and `.htaccess` overrides are allowed.
4. Keep `assets/`, `media/` and `styles/` directories at that same root level.
5. Check direct URLs and refresh each service page.

The bundled `.htaccess` includes SPA fallback, MIME types, compression where available and media/font caching. A host may restrict these modules; configure equivalent settings in its control panel if necessary. Do not serve the source folder or run the Vite development server publicly as production hosting.

## Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- `_redirects` and `_headers` are included in the production output.

## Vercel

Use the included `vercel.json`, build `npm run build`, output `dist`.

## Nginx

Use the production output as the web root and configure:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

Enable gzip/Brotli for text assets and cache fonts/hashed JS. Ensure actual `/styles/` and `/media/` files are served as files. Videos need normal byte-range support.

## After deployment

- Refresh all five main URLs directly, rather than testing only clicks from Home.
- Confirm the phone, email, external social links, WhatsApp and booking form redirects.
- Test one genuine form submission with the client's approval; local checks did not send leads.
- Re-run Google PageSpeed Insights on the final public URLs. Local lab scores do not predict origin TTFB, third-party tags or field traffic exactly.
- If replacing images at the same URL, invalidate the CDN/browser cache or version the filename.

The `.mov` under `brand-source` is an editing asset, intentionally outside the deployed `dist`. The browser logo versions and transparent still fallbacks are in `dist/media/brand`.
