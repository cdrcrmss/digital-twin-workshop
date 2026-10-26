import { ArrowUpRight, Download } from 'lucide-react';

export function CVViewer() {
  return <div className="resume-actions"><a href="/Cedric-Ramos-CV.pdf" target="_blank" rel="noopener noreferrer" className="portfolio-button secondary">View résumé <ArrowUpRight size={17} /></a><a href="/Cedric-Ramos-CV.pdf" download className="resume-download" aria-label="Download résumé PDF"><Download size={18} /></a></div>;
}
