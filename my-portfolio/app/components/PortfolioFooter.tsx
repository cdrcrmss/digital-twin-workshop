import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../lib/profile';

export function PortfolioFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js and deployed on Vercel.
        </p>
        <div className="footer-links">
          <Link href="/documentation">Technical notes</Link>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
