export interface PortfolioProject {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  challenge: string;
  implementation: string;
  features: string[];
  sourceUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  visual: 'inventory' | 'twin' | 'portfolio';
}

export const projects: PortfolioProject[] = [
  {
    id: 'inventory-system', number: '01', category: 'CAPSTONE PROJECT',
    title: 'Supplies & Equipment Inventory System',
    description: 'A capstone project combining supplies and equipment inventory management with predictive analytics.',
    technologies: ['Laravel', 'Inventory management', 'Predictive analytics'],
    challenge: 'Bring supplies and equipment inventory information together in a system that also supports predictive analysis.',
    implementation: 'I independently developed the Laravel system and authored the accompanying capstone paper, combining software implementation and academic documentation.',
    features: ['Supplies and equipment inventory', 'Predictive analytics'],
    sourceUrl: 'https://github.com/cdrcrmss/seims', visual: 'inventory',
  },
  {
    id: 'digital-twin', number: '02', category: 'AI / WEB DEVELOPMENT', title: 'Digital Twin',
    description: 'A conversational guide to my professional background, connecting natural-language questions with profile information through retrieval-augmented generation.',
    technologies: ['Next.js', 'TypeScript', 'Upstash Vector', 'Groq', 'Python'],
    challenge: 'Help visitors explore a professional profile through questions while grounding answers in relevant source material.',
    implementation: 'Combined a React chat interface with an API route, semantic retrieval in Upstash Vector, and language-model response generation. The repository also includes a separate MCP server for tool-based access.',
    features: ['Semantic retrieval of professional profile content', 'Chat history and conversation export', 'Separate MCP integration for AI tools'],
    sourceUrl: 'https://github.com/cdrcrmss/digital-twin-workshop', demoUrl: '/demo', demoLabel: 'Explore demo', visual: 'twin',
  },
  {
    id: 'portfolio', number: '03', category: 'WEB DEVELOPMENT', title: 'Developer Portfolio',
    description: 'A personal portfolio bringing projects, technical skills, and a downloadable résumé together with an integrated AI assistant.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    challenge: 'Give recruiters a clear path from an introduction to project details, technical capabilities, and contact information.',
    implementation: 'Built a responsive Next.js application with reusable components, persistent theme preferences, project case studies, a PDF résumé, and an AI chat interface.',
    features: ['Responsive desktop and mobile layouts', 'Persistent light and dark themes', 'Project details and direct résumé access'],
    sourceUrl: 'https://github.com/cdrcrmss/digital-twin-workshop', demoUrl: '/', demoLabel: 'View portfolio', visual: 'portfolio',
  },
];
