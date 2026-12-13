import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Header, Footer } from '@/components/site';
import { assetPath } from '@/lib/paths';
import './globals.css';

const manrope = localFont({
  src: '../public/fonts/manrope.woff2', weight: '200 800', variable: '--font-manrope', display: 'swap',
});
const dmSans = localFont({
  src: '../public/fonts/dm-sans.woff2', weight: '100 1000', variable: '--font-dm-sans', display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'Veyra Textiles | Woven for possibilities', template: '%s | Veyra Textiles' },
  description: 'Explore a fictional Surat textile supplier, an illustrative fabric catalogue, and a local-only B2B enquiry demonstration.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  icons: { icon: assetPath('/favicon.svg') },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
