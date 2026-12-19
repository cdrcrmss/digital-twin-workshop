import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { SiteShell } from '../components/SiteShell';
import { ProjectCaseStudy } from '../components/ProjectCard';
import { projects } from '../lib/projects';
import { profile } from '../lib/profile';

export const metadata: Metadata = {
  title: 'Projects | Cedric Ramos',
  description: 'Case studies of Cedric Ramos’s inventory management, web development, and AI integration projects.',
};

export default function ProjectsPage() {
  return (
    <SiteShell className="container projects-page">
      <Link href="/" className="text-link back-link"><ArrowLeft size={15} />Back to home</Link>
      <header className="page-intro">
        <span className="kicker">Case studies</span>
        <h1>Projects</h1>
        <p>A closer look at what I&apos;ve built — the problem behind each project, how I approached it, and the technology involved.</p>
      </header>

      <div className="case-list">
        {projects.map((project, index) => <ProjectCaseStudy key={project.id} project={project} index={index} />)}
      </div>

      <div className="page-end">
        <p>Want to see more of my code?</p>
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
          <Github size={15} /> GitHub profile
        </a>
        <Link href="/documentation" className="text-link">Technical notes <ArrowUpRight size={15} /></Link>
      </div>
    </SiteShell>
  );
}
