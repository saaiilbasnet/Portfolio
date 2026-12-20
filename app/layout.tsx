import type { Metadata } from 'next'
import './globals.css'
import SiteHeader from '../components/site-header'
import SiteFooter from '../components/site-footer'
import site from '../content/site.json'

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
  return <html lang="en"><body><SiteHeader /><main className="content">{children}</main><SiteFooter /></body></html>
}
