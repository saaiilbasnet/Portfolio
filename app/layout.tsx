import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import SiteHeader from '../components/site-header'
import SiteFooter from '../components/site-footer'
import site from '../content/site.json'

const configuredTagManagerId = process.env.NEXT_PUBLIC_GTM_ID
const googleTagManagerId = configuredTagManagerId && /^GTM-[A-Z0-9]+$/i.test(configuredTagManagerId)
  ? configuredTagManagerId
  : undefined

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) } : {}),
  title: { default: site.seoTitle, template: `%s | ${site.name}` },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION }
  } : {}),
  description: site.seoDescription,
  openGraph: { siteName: site.name },
  icons: { icon: '/favicon.svg' }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en">
    <head>{googleTagManagerId && <Script id="google-tag-manager" strategy="beforeInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${googleTagManagerId}');`}
    </Script>}</head>
    <body>
    {googleTagManagerId && <>
      <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" /></noscript>
    </>}
    <SiteHeader />
    <main className="content">{children}</main>
    <SiteFooter />
    </body>
  </html>
}
