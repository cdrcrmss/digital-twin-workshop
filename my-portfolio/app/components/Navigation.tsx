'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    { href: '/projects', label: 'Selected work' },
    { href: '/#about', label: 'About' },
    { href: '/#credentials', label: 'Credentials' },
    { href: '/#contact', label: 'Contact' },
  ];
  return (
    <nav className="portfolio-nav" aria-label="Main navigation">
      <div className="portfolio-container nav-inner">
        <Link href="/" className="wordmark" aria-label="Cedric Ramos home"><span className="monogram">cr.</span><span>Cedric Ramos<span className="brand-dot">.</span></span></Link>
        <div className="nav-actions">
          <div className="desktop-links">{links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined}>{link.label}</Link>)}</div>
          <ThemeToggle />
          <a className="nav-resume" href="/Cedric-Ramos-CV.pdf" target="_blank" rel="noopener noreferrer">Résumé <ArrowUpRight size={15} /></a>
          <button className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
      {open && <div className="mobile-links" id="mobile-navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}</div>}
    </nav>
  );
}
