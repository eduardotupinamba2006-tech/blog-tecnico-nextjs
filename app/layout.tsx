import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevNotes — Blog Técnico",
  description: "Blog técnico estático gerado com Next.js (App Router) e SSG.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        <header className="site-header">
          <a href="/" className="logo">📘 DevNotes</a>
          <span className="tag">Next.js · SSG</span>
        </header>
        {children}
        <footer className="site-footer">
          <p>Blog técnico gerado estaticamente com Next.js (App Router).</p>
        </footer>
      </body>
    </html>
  );
}
