import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Cedric Ramos | Software & IT Portfolio",
  description: "Projects and credentials of Cedric Ramos, a developer from the Philippines working with Laravel, Next.js, AI integration, and inventory management systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'light') {
                  document.documentElement.classList.add('light');
                } else {
                  document.documentElement.classList.remove('light');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body
        className="antialiased transition-colors duration-300"
      >
        {children}
      </body>
    </html>
  );
}
