'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/gallery', label: 'Gallery' },
  { href: '/videos', label: 'Cinema' },
  { href: '/stories', label: 'Field stories' },
  { href: '/locations', label: 'Locations' },
  { href: '/about', label: 'About' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="wordmark" aria-label="Wildframe home" onClick={() => setOpen(false)}>
          <span className="wordmark-mark" aria-hidden="true">W</span>
          <span>Wildframe</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <span className={`menu-lines ${open ? 'is-open' : ''}`} aria-hidden="true"><i /><i /></span>
        </button>
        <nav id="primary-navigation" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link className="nav-contact" href="/contact" onClick={() => setOpen(false)}>Enquiries <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link href="/" className="footer-wordmark">Wildframe</Link>
        <p>Wildlife photography made at the animal’s pace.</p>
        <Link className="footer-contact" href="/contact">Prints, licensing & field work <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Wildframe</span>
        <span>Field images are made without baiting or pursuit.</span>
        <Link href="/about">Field practice</Link>
      </div>
    </footer>
  );
}
