import type { Metadata } from 'next'
import './globals.css'
import SiteHeader from '../components/site-header'
import SiteFooter from '../components/site-footer'

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) } : {}),
  title: { default: 'Saaiil Basnet | Backend Developer', template: '%s | Saaiil Basnet' },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION }
  } : {}),
  description: 'Saaiil Basnet is a backend developer focused on Node.js, NestJS, PostgreSQL, and REST APIs, with a growing interest in AI/ML.',
  openGraph: { siteName: 'Saaiil Basnet' },
  icons: { icon: '/favicon.svg' }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader /><main className="content">{children}</main><SiteFooter /></body></html>
}
