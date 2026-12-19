import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { SiteShell } from './components/SiteShell';
import { ProjectCard } from './components/ProjectCard';
import { projects } from './lib/projects';
import {
  certifications,
  education,
  experience,
  profile,
  skillGroups,
  type TimelineEntry,
} from './lib/profile';

function SectionHeader({ id, kicker, title, children }: { id: string; kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="section-header">
      <div>
        <span className="kicker">{kicker}</span>
        <h2 id={id}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="timeline">
      {entries.map(entry => (
        <li key={`${entry.title}-${entry.period}`}>
          <div className="timeline-head">
            <div>
              <h3>{entry.title}</h3>
              <p className="timeline-org">
                {entry.organization}
                {entry.location && <span> · {entry.location}</span>}
              </p>
            </div>
            <span className="timeline-period">{entry.period}</span>
          </div>
          {entry.description && <p>{entry.description}</p>}
          {entry.highlights && entry.highlights.length > 0 && (
            <ul className="check-list">
              {entry.highlights.map(item => <li key={item}>{item}</li>)}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  const [featured, ...otherProjects] = projects;
  const facts = [
    { value: String(projects.length), label: 'Featured projects' },
    { value: String(certifications.length), label: certifications.length === 1 ? 'Certification' : 'Certifications' },
    { value: String(skillGroups.reduce((total, group) => total + group.skills.length, 0)), label: 'Tools & technologies' },
  ];
  const hasBackground = experience.length > 0 || education.length > 0;

  return (
    <SiteShell>
      {/* Hero */}
      <section className="hero container" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <span className="pill"><span className="pulse" />{profile.availability}</span>
          <h1 id="hero-heading">
            {profile.name}
            <span>{profile.role}</span>
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <Link className="btn btn-solid" href="/projects">
              View my work <ArrowRight size={17} />
            </Link>
            <a className="btn btn-ghost" href={profile.resumeUrl} download>
              <Download size={17} /> Download résumé
            </a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15} />{profile.location}</span>
            <span className="social">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait">
            <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={560} height={640} priority sizes="(max-width: 900px) 80vw, 420px" />
          </div>
          <div className="hero-card">
            <span className="kicker">Focus areas</span>
            <ul>
              {profile.focusAreas.map(area => <li key={area}>{area}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="facts" aria-label="At a glance">
        <div className="container facts-grid">
          {facts.map(fact => (
            <div key={fact.label} className="fact">
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </div>
          ))}
          <div className="fact">
            <strong className="fact-text">Laravel · Next.js</strong>
            <span>Primary frameworks</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section container" id="about" aria-labelledby="about-heading">
        <div className="about">
          <SectionHeader id="about-heading" kicker="About" title="A developer who likes to ship." />
          <div className="about-text">
            {profile.about.map(paragraph => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      {/* Experience & education (shown once filled in lib/profile.ts) */}
      {hasBackground && (
        <section className="section section-alt" id="experience" aria-labelledby="experience-heading">
          <div className="container">
            <SectionHeader id="experience-heading" kicker="Background" title="Experience & education" />
            <div className="background-grid">
              {experience.length > 0 && (
                <div>
                  <h3 className="column-title"><Briefcase size={18} />Experience</h3>
                  <Timeline entries={experience} />
                </div>
              )}
              {education.length > 0 && (
                <div>
                  <h3 className="column-title"><GraduationCap size={18} />Education</h3>
                  <Timeline entries={education} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      <section className={`section${hasBackground ? '' : ' section-alt'}`} id="work" aria-labelledby="work-heading">
        <div className="container">
          <SectionHeader id="work-heading" kicker="Selected work" title="Projects I've built">
            <Link className="text-link" href="/projects">All case studies <ArrowUpRight size={15} /></Link>
          </SectionHeader>
          <div className="project-grid">
            {featured && <ProjectCard project={featured} featured />}
            {otherProjects.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section container" id="skills" aria-labelledby="skills-heading">
        <SectionHeader id="skills-heading" kicker="Skills" title="Tools I work with" />
        <div className="skills-grid">
          {skillGroups.map(group => (
            <div key={group.title} className="skill-card">
              <h3>{group.title}</h3>
              <ul className="tags">
                {group.skills.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Credentials */}
      {certifications.length > 0 && (
        <section className="section section-tight container" id="credentials" aria-labelledby="credentials-heading">
          <SectionHeader id="credentials-heading" kicker="Credentials" title="Certifications" />
          <div className="cert-grid">
            {certifications.map(cert => (
              <article key={cert.name} className="cert-card">
                <span className="cert-icon"><Award size={22} /></span>
                <div>
                  <h3>{cert.name}</h3>
                  <p>{cert.issuer} · {cert.date}</p>
                </div>
                {cert.url && (
                  <a className="text-link" href={cert.url} target="_blank" rel="noopener noreferrer">
                    View <ArrowUpRight size={15} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="section container" id="contact" aria-labelledby="contact-heading">
        <div className="contact">
          <div>
            <span className="kicker">Contact</span>
            <h2 id="contact-heading">Let&apos;s work together.</h2>
            <p>Have a role, a project, or a question? I&apos;d be glad to hear from you.</p>
          </div>
          <div className="contact-actions">
            <a className="btn btn-solid" href={`mailto:${profile.email}`}>
              <Mail size={17} /> {profile.email}
            </a>
            <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={17} /> Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
