import Link from 'next/link';

export function PortfolioFooter() {
  return <footer className="portfolio-footer"><div className="portfolio-container footer-inner"><Link href="/" className="wordmark">Cedric Ramos<span className="brand-dot">.</span></Link><p>Built with care. Always learning.</p><div><a href="https://github.com/cdrcrmss" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="mailto:cedricramos52@gmail.com">Email ↗</a><Link href="/documentation">Technical notes ↗</Link></div></div></footer>;
}
