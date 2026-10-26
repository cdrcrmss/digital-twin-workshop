import Link from 'next/link';
import { ArrowUpRight, Braces, Github, Layers3, Sparkles, Package, TrendingUp } from 'lucide-react';
import type { PortfolioProject } from '../lib/projects';

export function ProjectVisual({ variant }: { variant: PortfolioProject['visual'] }) {
  return <div className={`project-visual visual-${variant}`} aria-hidden="true">
    {variant === 'inventory' ? <div className="inventory-preview"><div className="preview-toolbar"><Package size={16} /><strong>Inventory intelligence</strong><span>CAPSTONE</span></div><div className="inventory-title">A clearer view.<br /><em>A step ahead.</em></div><div className="inventory-modules"><span><Package size={22} />Supplies & equipment</span><span><TrendingUp size={22} />Predictive analytics</span></div><span className="concept-label">PROJECT CONCEPT / NOT A PRODUCT SCREENSHOT</span></div> : variant === 'twin' ? <div className="twin-preview"><div className="preview-toolbar"><span className="preview-dots">● ● ●</span><span>digital twin / assistant</span><Sparkles size={13} /></div><div className="preview-conversation"><div className="preview-question">What has Cedric been building?</div><div className="preview-answer"><span className="preview-avatar">cr.</span><div><strong>Let&apos;s explore his work.</strong><p>Web applications. Thoughtful interfaces.<br />AI-powered experiences.</p><span className="source-chip">↗ Grounded in profile context</span></div></div></div><div className="pipeline"><span>Question</span><i>→</i><span>Vector search</span><i>→</i><span>Response</span></div></div> : <div className="portfolio-preview"><div className="mini-nav"><strong>cr.</strong><span>Work &nbsp; About &nbsp; Contact</span></div><div className="mini-body"><span className="mini-eyebrow">DEVELOPER & CREATIVE PROBLEM SOLVER</span><strong>Ideas into<br /><em>digital experiences.</em></strong><span className="mini-button">Explore my work ↗</span></div><div className="mini-cards"><span><Braces size={20} />Web development</span><span><Layers3 size={20} />AI integration</span></div></div>}
    <span className="visual-label">{variant === 'inventory' ? 'ORGANIZE → ANTICIPATE' : variant === 'twin' ? 'RETRIEVAL → GENERATION' : 'DESIGN → DEVELOPMENT'}</span>
  </div>;
}

export function ProjectCard({ project, details = false }: { project: PortfolioProject; details?: boolean }) {
  return <article className="work-card" id={project.id}>
    <Link href={`/projects#${project.id}`} className="project-visual-link" aria-label={`Read about ${project.title}`}><ProjectVisual variant={project.visual} /></Link>
    <div className="work-card-content"><div className="project-meta"><span>{project.category}</span><span>/{project.number}</span></div><h3><Link href={`/projects#${project.id}`}>{project.title}</Link><ArrowUpRight size={22} /></h3><p>{project.description}</p><ul className="tech-tags" aria-label={project.visual === 'inventory' ? 'Project focus' : 'Technologies'}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
    {details && <details className="case-study"><summary>Inside the project <span>+</span></summary><div><h4>The challenge</h4><p>{project.challenge}</p><h4>Project overview</h4><p>{project.implementation}</p><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div></details>}
    <div className="project-links">{project.demoUrl && <Link href={project.demoUrl}>{project.demoLabel}<ArrowUpRight size={15} /></Link>}{project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer"><Github size={15} />Source code</a>}{!details && <Link href={`/projects#${project.id}`} className="case-study-link">Project details <ArrowUpRight size={15} /></Link>}</div></div>
  </article>;
}
