import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Bot, Github, LayoutTemplate, PackageSearch } from 'lucide-react';
import type { PortfolioProject, ProjectIcon } from '../lib/projects';

const icons: Record<ProjectIcon, typeof Bot> = {
  inventory: PackageSearch,
  ai: Bot,
  web: LayoutTemplate,
};

export function ProjectCover({ project }: { project: PortfolioProject }) {
  if (project.image) {
    return (
      <div className="project-cover has-image">
        <Image src={project.image} alt={`${project.title} screenshot`} fill sizes="(max-width: 900px) 100vw, 50vw" />
      </div>
    );
  }
  const Icon = icons[project.icon];
  return (
    <div className={`project-cover cover-${project.icon}`} aria-hidden="true">
      <div className="cover-grid" />
      <div className="cover-content">
        <span className="cover-icon"><Icon size={30} strokeWidth={1.6} /></span>
        <span className="cover-category">{project.category}</span>
        <span className="cover-tech">{project.technologies.slice(0, 4).join(' · ')}</span>
      </div>
    </div>
  );
}

function ProjectLinks({ project }: { project: PortfolioProject }) {
  if (!project.demoUrl && !project.sourceUrl) return null;
  return (
    <div className="project-links">
      {project.demoUrl && (
        <Link className="btn btn-solid btn-sm" href={project.demoUrl}>
          {project.demoLabel ?? 'Live demo'} <ArrowUpRight size={15} />
        </Link>
      )}
      {project.sourceUrl && (
        <a className="btn btn-ghost btn-sm" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
          <Github size={15} /> Source code
        </a>
      )}
    </div>
  );
}

/** Compact card used in the home page project grid. */
export function ProjectCard({ project, featured = false }: { project: PortfolioProject; featured?: boolean }) {
  return (
    <article className={`work-card${featured ? ' is-featured' : ''}`}>
      <Link href={`/projects#${project.id}`} className="project-cover-link" aria-label={`Read more about ${project.title}`}>
        <ProjectCover project={project} />
      </Link>
      <div className="project-body">
        <span className="kicker">{project.category}</span>
        <h3>
          <Link href={`/projects#${project.id}`}>{project.title}</Link>
        </h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <Link href={`/projects#${project.id}`} className="text-link">
          View case study <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}

/** Full case-study layout used on the projects page. */
export function ProjectCaseStudy({ project, index }: { project: PortfolioProject; index: number }) {
  return (
    <article className="case-study" id={project.id}>
      <ProjectCover project={project} />
      <div className="case-body">
        <div className="case-head">
          <span className="kicker">{String(index + 1).padStart(2, '0')} · {project.category}</span>
          <h2>{project.title}</h2>
          <p className="lead">{project.description}</p>
        </div>

        <dl className="case-meta">
          {project.role && <div><dt>Role</dt><dd>{project.role}</dd></div>}
          {project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}
          <div><dt>Stack</dt><dd>{project.technologies.join(', ')}</dd></div>
        </dl>

        <div className="case-columns">
          <div>
            <h3>The challenge</h3>
            <p>{project.challenge}</p>
          </div>
          <div>
            <h3>The approach</h3>
            <p>{project.implementation}</p>
          </div>
        </div>

        <h3>Key features</h3>
        <ul className="check-list">
          {project.features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>

        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
