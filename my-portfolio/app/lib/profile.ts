/**
 * Single source of truth for the portfolio's personal content.
 * Update this file (and projects.ts) to change what the site shows —
 * sections with empty lists are hidden automatically.
 */

export interface TimelineEntry {
  title: string;
  organization: string;
  period: string;
  location?: string;
  description?: string;
  highlights?: string[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  summary: string;
  about: string[];
  location: string;
  email: string;
  availability: string;
  photo: string;
  resumeUrl: string;
  links: { github: string; linkedin: string };
  focusAreas: string[];
}

export const profile: Profile = {
  name: 'Cedric Ramos',
  role: 'Full Stack Developer',
  tagline: 'I build reliable web applications and practical AI-powered tools.',
  summary:
    'Developer from the Philippines working across Laravel, Next.js, and TypeScript — from inventory systems with predictive analytics to retrieval-augmented AI assistants.',
  about: [
    "I'm a developer based in Cauayan City, Philippines. I enjoy taking an idea from a rough requirement to something people can actually use — designing the interface, building the backend, and shipping it.",
    'My recent work includes a Supplies & Equipment Inventory System with Predictive Analytics, which I developed for my capstone and documented in the accompanying paper, and a Digital Twin assistant that answers questions about my background using vector search and a large language model.',
    "I hold the Certiport IT Specialist — Networking certification and I'm looking for opportunities in software development and IT where I can contribute from day one and keep growing.",
  ],
  location: 'Cauayan City, Philippines',
  email: 'cedricramos52@gmail.com',
  availability: 'Open to opportunities',
  photo: '/cedric-photo.jpg',
  resumeUrl: '/Cedric-Ramos-CV.pdf',
  links: {
    github: 'https://github.com/cdrcrmss',
    linkedin: 'https://www.linkedin.com/in/cedric-ramos-548971286/',
  },
  focusAreas: ['Web development', 'AI integration', 'Inventory systems'],
};

/** Work experience — newest first. Leave empty to hide the section. */
export const experience: TimelineEntry[] = [];

/** Education — newest first. Leave empty to hide the section. */
export const education: TimelineEntry[] = [];

export const skillGroups: SkillGroup[] = [
  { title: 'Frontend', skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Responsive design'] },
  { title: 'Backend & data', skills: ['Laravel', 'PHP', 'Node.js', 'Python', 'SQL', 'REST APIs'] },
  { title: 'AI & tooling', skills: ['Upstash Vector', 'Groq / LLaMA', 'RAG', 'MCP', 'Git & GitHub', 'Vercel'] },
];

export const certifications: Certification[] = [
  {
    name: 'IT Specialist — Networking',
    issuer: 'Certiport',
    date: 'October 2026',
    url: '/Cedric-Ramos-Networking-Certificate.pdf',
  },
];
