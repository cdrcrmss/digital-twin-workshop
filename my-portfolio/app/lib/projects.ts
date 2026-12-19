export type ProjectIcon = 'inventory' | 'ai' | 'web';

export interface PortfolioProject {
  id: string;
  category: string;
  title: string;
  /** One or two sentences shown on project cards. */
  description: string;
  role?: string;
  year?: string;
  technologies: string[];
  challenge: string;
  implementation: string;
  features: string[];
  /** Optional screenshot in /public, e.g. '/projects/seims.png'. Falls back to a generated cover. */
  image?: string;
  icon: ProjectIcon;
  sourceUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
}

export const projects: PortfolioProject[] = [
  {
    id: 'inventory-system',
    category: 'Capstone project',
    title: 'Supplies & Equipment Inventory System',
    description:
      'An inventory management system for supplies and equipment, extended with predictive analytics to help anticipate future needs.',
    role: 'Sole developer & author',
    technologies: ['Laravel', 'PHP', 'SQL', 'Predictive analytics'],
    challenge:
      'Bring supplies and equipment records together in one system, and use that history to support forecasting rather than only record-keeping.',
    implementation:
      'I independently developed the Laravel application and authored the accompanying capstone paper, covering both the software implementation and its academic documentation.',
    features: ['Supplies and equipment inventory tracking', 'Predictive analytics on inventory data', 'Capstone paper documenting design and results'],
    icon: 'inventory',
    sourceUrl: 'https://github.com/cdrcrmss/seims',
  },
  {
    id: 'digital-twin',
    category: 'AI · Web development',
    title: 'Digital Twin Assistant',
    description:
      'A conversational assistant that answers questions about my professional background using retrieval-augmented generation.',
    role: 'Design & development',
    technologies: ['Next.js', 'TypeScript', 'Upstash Vector', 'Groq', 'Python', 'MCP'],
    challenge:
      'Let visitors explore a professional profile by asking questions, while keeping answers grounded in real source material.',
    implementation:
      'A React chat interface calls a Next.js API route that runs semantic search in Upstash Vector and generates a response with a LLaMA model on Groq. The repository also ships an MCP server so AI tools can query the same profile.',
    features: ['Semantic retrieval over profile content', 'Chat history and conversation export', 'MCP server for tool-based access'],
    icon: 'ai',
    sourceUrl: 'https://github.com/cdrcrmss/digital-twin-workshop',
    demoUrl: '/demo',
    demoLabel: 'Try the demo',
  },
  {
    id: 'portfolio',
    category: 'Web development',
    title: 'Developer Portfolio',
    description:
      'This site — a fast, responsive portfolio that brings projects, skills, and a résumé together with an integrated AI assistant.',
    role: 'Design & development',
    technologies: ['Next.js', 'React', 'TypeScript', 'CSS', 'Vercel'],
    challenge:
      'Give recruiters a clear path from a first impression to project details, skills, and a way to get in touch.',
    implementation:
      'Built with the Next.js App Router, data-driven content, persistent light and dark themes, and an embedded AI chat backed by the Digital Twin API.',
    features: ['Responsive desktop and mobile layouts', 'Light and dark themes', 'Content managed from typed data files'],
    icon: 'web',
    sourceUrl: 'https://github.com/cdrcrmss/digital-twin-workshop',
  },
];
