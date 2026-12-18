import type { Metadata } from 'next';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { CyberBackdrop } from '@/components/CyberBackdrop';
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
      <body className="min-h-screen bg-[#03070A] text-[#EAFCFF] antialiased robotic-grid-bg">
        <CyberBackdrop />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
