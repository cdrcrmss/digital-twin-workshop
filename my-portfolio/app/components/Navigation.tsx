'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { profile } from '../lib/profile';

const links = [
  { href: '/#about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#credentials', label: 'Credentials' },
  { href: '/#contact', label: 'Contact' },
];

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="container nav-inner" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label={`${profile.name} — home`}>
          <span className="brand-mark">CR</span>
          <span className="brand-text">
            <strong>{profile.name}</strong>
            <small>{profile.role}</small>
          </span>
        </Link>

        <ul className="nav-links">
          {links.map(link => (
            <li key={link.href}>
              <Link href={link.href} aria-current={pathname === link.href ? 'page' : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <ThemeToggle />
          <a className="btn btn-solid btn-sm nav-resume" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            <FileText size={15} />
            Résumé
          </a>
          <button
            className="icon-btn nav-menu"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mobile-nav" id="mobile-navigation">
          {links.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
        </div>
      )}
    </header>
  );
}
