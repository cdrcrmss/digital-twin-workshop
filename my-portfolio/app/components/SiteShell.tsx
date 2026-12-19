import type { ReactNode } from 'react';
import { Navigation } from './Navigation';
import { AIChat } from './AIChat';
import { PortfolioFooter } from './PortfolioFooter';

/** Shared frame (skip link, navigation, AI chat, footer) for the redesigned pages. */
export function SiteShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content" className={className}>
        {children}
      </main>
      <PortfolioFooter />
      <AIChat />
    </div>
  );
}
