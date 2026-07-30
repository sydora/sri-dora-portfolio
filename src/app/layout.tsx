import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sri Dora — AI Engineering Student | Portfolio',
  description:
    'Portfolio of Sri Yenumula Dora — B.Tech Artificial Intelligence student specializing in Generative AI, Machine Learning, Digital Twins, and Intelligent Automation.',
  keywords: [
    'Sri Dora',
    'AI Engineer',
    'Machine Learning',
    'Generative AI',
    'Portfolio',
    'Digital Twin',
    'SteelPulse AI',
    'NeuroTwin AI',
  ],
  authors: [{ name: 'Sri Yenumula Dora' }],
  openGraph: {
    title: 'Sri Dora — AI Engineering Student',
    description:
      'Building intelligent systems with Generative AI, Machine Learning, and Digital Twin Technology.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sri Dora — AI Engineering Student',
    description:
      'Building intelligent systems with Generative AI, Machine Learning, and Digital Twin Technology.',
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
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#0a0a0a] text-white noise">
        {children}
      </body>
    </html>
  );
}
