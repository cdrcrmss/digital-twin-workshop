import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import './site.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-site', display: 'swap' });

export const metadata: Metadata = {
  title: 'Cedric Ramos | Full Stack Developer',
  description:
    'Portfolio of Cedric Ramos, a full stack developer from the Philippines working with Laravel, Next.js, TypeScript, and AI integration.',
  openGraph: {
    title: 'Cedric Ramos | Full Stack Developer',
    description: 'Projects, skills, and credentials of Cedric Ramos — Laravel, Next.js, and AI integration.',
    images: ['/cedric-photo.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.classList.toggle('light',localStorage.getItem('theme')==='light')}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
