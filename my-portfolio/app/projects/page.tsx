import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { AIChat } from '../components/AIChat';
import { ProjectCard } from '../components/ProjectCard';
import { PortfolioFooter } from '../components/PortfolioFooter';
import { projects } from '../lib/projects';

export const metadata: Metadata = { title: 'Selected Work | Cedric Ramos', description: 'Explore Cedric Ramos’s inventory management capstone, web development, and AI integration projects.' };

export default function ProjectsPage() {
  return <div className="portfolio-shell"><a className="skip-link" href="#main-content">Skip to content</a><Navigation /><AIChat /><main id="main-content" className="portfolio-container projects-main"><Link href="/" className="text-link back-link"><ArrowLeft size={15} />Back to home</Link><div className="projects-intro"><span className="eyebrow">IDEAS, BUILT INTO SOMETHING REAL</span><h1>Selected work<span className="brand-dot">.</span></h1><p>Hands-on projects in software, inventory management, and AI. Explore the problems behind the work and how the pieces fit together.</p></div><div className="work-grid">{projects.map(project => <ProjectCard key={project.id} project={project} details />)}</div><div className="projects-endnote"><p>Want to explore the web and AI implementation further?</p><a href="https://github.com/cdrcrmss/digital-twin-workshop" target="_blank" rel="noopener noreferrer" className="text-link">Browse the repository <ArrowUpRight size={16} /></a><Link href="/documentation" className="text-link">Read the technical notes <ArrowUpRight size={16} /></Link></div></main><PortfolioFooter /></div>;
}
