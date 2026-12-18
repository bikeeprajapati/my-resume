import type { Metadata } from 'next';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bikeeprajapati.com.np';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Bikee Prajapati | AI & Agentic Systems Engineer',
  description:
    'Dynamic AI engineering portfolio of Bikee Prajapati showcasing agentic workflows, hybrid RAG pipelines, and production FastAPI inference systems.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Bikee Prajapati | AI & Agentic Systems Engineer',
    description:
      'Production AI systems, LangGraph agents, hybrid RAG pipelines, and live GitHub telemetry.',
    siteName: 'Bikee Prajapati',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bikee Prajapati | AI & Agentic Systems Engineer',
    description:
      'Production AI systems, LangGraph agents, hybrid RAG pipelines, and live GitHub telemetry.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[#060D0B] text-[#E6F4F1] antialiased robotic-grid-bg">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(16,185,129,0.12),transparent_42%),radial-gradient(circle_at_85%_18%,rgba(139,92,246,0.11),transparent_40%),radial-gradient(circle_at_50%_90%,rgba(6,182,212,0.08),transparent_45%)]"
        />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
