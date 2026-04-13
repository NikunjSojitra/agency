import type { Metadata } from 'next';
import { Playfair_Display, Open_Sans, Berkshire_Swash } from 'next/font/google';
import './globals.css';
import { CursorProvider } from '@/components/cursor/useCursor';
import { Cursor } from '@/components/cursor/Cursor';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';
import { Preloader } from '@/components/ui/Preloader';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-ui',
  display: 'swap',
});
const berkshire = Berkshire_Swash({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display',
  display: 'swap',
});

import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { NeatGradientBackground } from '@/components/ui/NeatGradientBackground';

export const metadata: Metadata = {
  metadataBase: new URL('https://lumina.studio'),
  title: {
    template: '%s | Lumina Studio',
    default: 'Lumina Studio — Creative Agency',
  },
  description: 'A creative studio building brands, platforms, and digital experiences for ambitious companies.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${berkshire.variable}`}>
      <body suppressHydrationWarning>
        {/* <NeatGradientBackground /> */}
        <SmoothScroll>
          <Preloader />
          <CursorProvider>
            <Cursor />
            <Navbar />
            <PageTransition>
              <main>{children}</main>
            </PageTransition>
            <Footer />
          </CursorProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
