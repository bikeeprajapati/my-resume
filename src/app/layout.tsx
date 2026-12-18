import type { Metadata } from 'next';
import { Anton, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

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
  title: 'Bikee Prajapati | AI Dispatch & Agentic Systems',
  description:
    'Interactive AI engineering portfolio of Bikee Prajapati showcasing agentic workflows, hybrid RAG pipelines, and production FastAPI inference systems.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Bikee Prajapati | AI Dispatch & Agentic Systems',
    description:
      'Production AI systems, LangGraph agents, hybrid RAG pipelines, and live GitHub telemetry.',
    siteName: 'Bikee Prajapati',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bikee Prajapati | AI Dispatch & Agentic Systems',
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
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#0A0B0F] text-[#F6F4EE] antialiased halftone-bg">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_12%,rgba(255,59,48,0.12),transparent_36%),radial-gradient(circle_at_85%_18%,rgba(45,127,249,0.14),transparent_40%),radial-gradient(circle_at_50%_85%,rgba(255,184,0,0.08),transparent_42%)]"
        />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
