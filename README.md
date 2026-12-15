# Portfolio site

Next.js static portfolio shell. The design and navigation are in place; page content is intentionally blank until the owner provides their details.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

The static export is written to `out/`. Set `NEXT_PUBLIC_SITE_URL` in `.env` before building to populate the sitemap and sitemap reference in `robots.txt` for the deployed domain.

Google Search Console verification is configured through `GOOGLE_SITE_VERIFICATION`; add the token after creating the Search Console property, rebuild, verify ownership, and submit the generated sitemap.
