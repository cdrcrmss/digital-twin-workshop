import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Braces, Github, Layers3, Linkedin, MapPin, Terminal, Network, Award } from 'lucide-react';
import { AIChat } from './components/AIChat';
import { Navigation } from './components/Navigation';
import { CVViewer } from './components/CVViewer';
import { ProjectCard } from './components/ProjectCard';
import { PortfolioFooter } from './components/PortfolioFooter';
import { projects } from './lib/projects';

const capabilities = [
  { icon: Braces, title: 'Web development', description: 'Responsive interfaces with clear structure and attention to the details.', skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { icon: Terminal, title: 'Backend & data', description: 'APIs and data integrations that connect an interface to useful functionality.', skills: ['Node.js', 'Python', 'SQL', 'REST APIs'] },
  { icon: Layers3, title: 'AI & developer tools', description: 'Exploring how retrieval and language models can make applications more useful.', skills: ['Upstash Vector', 'Groq', 'MCP', 'Git & GitHub'] },
];

export default function Home() {
  return <div className="portfolio-shell">
    <a className="skip-link" href="#main-content">Skip to content</a><Navigation /><AIChat />
    <main id="main-content">
      <section className="portfolio-hero portfolio-container" aria-labelledby="hero-heading">
        <div className="hero-copy"><div className="eyebrow hero-eyebrow"><span className="status-dot" />DEVELOPMENT · DATA · TECHNOLOGY</div>
          <h1 id="hero-heading">Thoughtful code.<br />Useful solutions.<br /><span>A human touch.</span></h1>
          <p className="hero-intro">Hi, I&apos;m <strong>Cedric Ramos</strong> — a developer turning ideas into practical digital experiences.</p>
          <p className="hero-description">From web applications and inventory systems to AI integration, I enjoy building, solving problems, and learning along the way.</p>
          <div className="hero-buttons"><Link className="portfolio-button primary" href="/projects">Explore my work <ArrowUpRight size={18} /></Link><CVViewer /></div>
          <div className="hero-location"><MapPin size={14} /><span>Cauayan City, Philippines</span><span className="location-divider" /><a href="https://github.com/cdrcrmss" target="_blank" rel="noopener noreferrer" aria-label="Cedric on GitHub"><Github size={17} /></a><a href="https://www.linkedin.com/in/cedric-ramos-548971286/" target="_blank" rel="noopener noreferrer" aria-label="Cedric on LinkedIn"><Linkedin size={17} /></a></div>
        </div>
        <div className="hero-portrait"><div className="portrait-topline"><span>A LITTLE ABOUT THE PERSON</span><span>↘</span></div><div className="portrait-frame"><Image src="/cedric-photo.jpg" alt="Cedric Ramos" width={640} height={720} priority sizes="(max-width: 760px) 90vw, 40vw" /><span className="portrait-caption">Curious by nature.<br />A builder by choice.</span></div><div className="portrait-bottomline"><span>BASED IN THE PHILIPPINES</span><span>OPEN TO OPPORTUNITIES</span></div></div>
        <a href="#work" className="hero-scroll"><ArrowDown size={15} />A selection of what I&apos;ve built</a>
      </section>
      <div className="stack-strip"><div className="portfolio-container"><span className="eyebrow">MY EVERYDAY TOOLKIT</span><div><span>Next.js</span><span>React</span><span>TypeScript</span><span>Python</span><span>Tailwind CSS</span><span>Git</span></div></div></div>
      <section className="portfolio-section portfolio-container" id="work" aria-labelledby="work-heading"><div className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2 id="work-heading">Ideas put into practice<span className="brand-dot">.</span></h2></div><Link className="text-link" href="/projects">Explore the projects <ArrowUpRight size={16} /></Link></div><div className="work-grid">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div></section>
      <section className="about-section" id="about" aria-labelledby="about-heading"><div className="portfolio-container about-grid"><div><span className="eyebrow">02 / THE PERSON BEHIND THE CODE</span><h2 id="about-heading">A builder&apos;s mindset.<br /><span className="muted-heading">A learner&apos;s curiosity.</span></h2><a className="text-link" href="/Cedric-Ramos-CV.pdf" target="_blank" rel="noopener noreferrer">Get to know my background <ArrowUpRight size={16} /></a></div><div className="about-copy"><p>I&apos;m Cedric, a developer from Cauayan City, Philippines. I enjoy turning an idea into something people can use — from the first interface to the code behind it.</p><p>My work spans web development, AI integration, and a capstone Supplies and Equipment Inventory System with Predictive Analytics. Alongside building software, I&apos;ve earned the Certiport IT Specialist — Networking certification.</p><p>I&apos;m open to opportunities across software and IT where I can contribute, learn from others, and keep developing practical skills.</p><div className="about-note"><span className="status-dot" />Interested in opportunities & collaboration</div></div></div></section>
      <section className="portfolio-section portfolio-container" id="skills" aria-labelledby="skills-heading"><div className="section-heading"><div><span className="eyebrow">03 / WHAT I WORK WITH</span><h2 id="skills-heading">The tools behind the work<span className="brand-dot">.</span></h2></div><p className="section-aside">A growing toolkit.<br />Put into practice through projects.</p></div><div className="capability-grid">{capabilities.map(({ icon: Icon, title, description, skills }) => <article className="capability-card" key={title}><Icon size={24} strokeWidth={1.5} /><h3>{title}</h3><p>{description}</p><ul className="tech-tags">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div></section>
      <section className="credentials-section portfolio-container" id="credentials" aria-labelledby="credentials-heading"><div className="section-heading"><div><span className="eyebrow">04 / CONTINUED LEARNING</span><h2 id="credentials-heading">Building a stronger foundation<span className="brand-dot">.</span></h2></div></div><article className="credential-card"><div className="credential-icon"><Network size={30} strokeWidth={1.5} /></div><div><span className="eyebrow">CERTIPORT · IT SPECIALIST</span><h3>Networking</h3><p>Awarded October 22, 2026 · Certiport</p><a href="/Cedric-Ramos-Networking-Certificate.pdf" target="_blank" rel="noopener noreferrer" className="text-link credential-link">View certificate <ArrowUpRight size={15} /></a></div><span className="credential-badge"><Award size={17} />Certification</span></article></section>
      <section className="contact-section portfolio-container" id="contact" aria-labelledby="contact-heading"><div className="contact-panel"><div><span className="eyebrow">05 / LET&apos;S CONNECT</span><h2 id="contact-heading">Good work starts<br />with a conversation.</h2><p>Have an opportunity, a project, or an idea?<br />I&apos;d love to hear about it.</p></div><div className="contact-actions"><a className="portfolio-button primary" href="mailto:cedricramos52@gmail.com">Let&apos;s talk <ArrowUpRight size={18} /></a><a className="contact-email" href="mailto:cedricramos52@gmail.com">cedricramos52@gmail.com</a><a className="text-link" href="https://www.linkedin.com/in/cedric-ramos-548971286/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a><span className="contact-small">Explore my background with the AI assistant.</span></div></div></section>
    </main><PortfolioFooter />
  </div>;
}
