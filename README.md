# Saaiil Basnet — Portfolio

A personal portfolio built with Next.js, React, and TypeScript. It highlights my backend development work, projects, education, and technical skills. The Blog page is currently an empty placeholder.

## Run locally

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:5000](http://localhost:5000) in your browser.

## Build

Create a production build and static export:

```bash
npm run build
```

The exported site is written to the `out/` directory.

## Deployment

The site is hosted on Vercel. Push changes to the connected repository to start a deployment.

## SEO and analytics settings

Set these environment variables in Vercel before deploying:

- `NEXT_PUBLIC_SITE_URL`: the canonical production URL, used by metadata, `sitemap.xml`, and `robots.txt`.
- `GOOGLE_SITE_VERIFICATION`: the content value from Google Search Console’s HTML tag verification method.
- `NEXT_PUBLIC_GTM_ID`: the Google Tag Manager container ID, starting with `GTM-`.

The GTM container can send Analytics data after a GA4 tag is configured and published in Google Tag Manager. The sitemap includes the home, About, and Blog pages plus published blog posts. `robots.txt` allows search crawlers and points to the sitemap.
