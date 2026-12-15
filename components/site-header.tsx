'use client'

import { useState } from 'react'

const nav = [
  ['Home', '/'], ['About', '/about-me/'], ['Blog', '/blog/']
]

export function ContactLinks({ className, showLabels = false, onNavigate }: {
  className: string
  showLabels?: boolean
  onNavigate?: () => void
}) {
  return <div className={className}>
    <a className="contact-link" href="https://github.com/saaiilbasnet" aria-label="GitHub" target="_blank" rel="noreferrer" onClick={onNavigate}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.78 2.57 3.32 1.8.1-.74.39-1.25.7-1.54-2.48-.28-5.09-1.24-5.09-5.5 0-1.22.43-2.22 1.15-3.01-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.79 1.14 1.8 1.14 3.01 0 4.27-2.61 5.21-5.1 5.49.4.34.74 1.02.74 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
      {showLabels && <span>GitHub</span>}
    </a>
    <a className="contact-link" href="https://www.linkedin.com/in/saaiilbasnet/" aria-label="LinkedIn" target="_blank" rel="noreferrer" onClick={onNavigate}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V8.98h3.56v11.47ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z"/></svg>
      {showLabels && <span>LinkedIn</span>}
    </a>
    <a className="contact-link" href="mailto:basnetssahil@gmail.com" aria-label="Email Saaiil Basnet" onClick={onNavigate}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>
      {showLabels && <span>Email</span>}
    </a>
  </div>
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return <header className="site-header">
    <div className="header-inner">
      <a className="brand" href="/" aria-label="Home">
        <span className="brand-mark-frame">
          <img className="brand-mark" src="/portfolio_image.jpg" alt="" width="48" height="48" />
        </span>
        <span>Saaiil Basnet</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        <span className="nav-disabled" aria-disabled="true">Résumé</span>
      </nav>
      <ContactLinks className="navbar-socials desktop-socials" />
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </div>
    {menuOpen && <nav className="mobile-nav-panel" id="mobile-navigation" aria-label="Mobile navigation">
      {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      <span className="nav-disabled" aria-disabled="true">Résumé</span>
    </nav>}
  </header>
}
