import type { Metadata } from 'next';
import { Anton, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import StringOfLight from '@/components/StringOfLight';
import Footer from '@/components/Footer';

const anton = Anton({ weight: "400", subsets: ['latin'], variable: '--font-anton' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });

export const metadata: Metadata = {
  title: 'Classified Dossier | Full Stack Developer',
  description: 'part time full stack developer and full time batman',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${anton.variable} ${jetbrains.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="bg-deep-shadow text-white relative min-h-screen selection:bg-bat-silver selection:text-deep-shadow antialiased">
        <StringOfLight />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
