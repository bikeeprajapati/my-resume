import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bikee Prajapati | AI & Agentic Systems Engineer',
  description: 'Dynamic AI engineering portfolio for Bikee Prajapati.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#060D0B] text-[#E6F4F1] antialiased">{children}</body>
    </html>
  );
}
