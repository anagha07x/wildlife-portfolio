import type { Metadata } from 'next';
import { Cinzel, IBM_Plex_Mono, Instrument_Serif, Newsreader } from 'next/font/google';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import './globals.css';
import './secondary.css';

const instrument = Instrument_Serif({ subsets: ['latin'], weight: ['400'], style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap' });
const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-cinzel', display: 'swap' });
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex', display: 'swap' });
const newsreader = Newsreader({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-newsreader', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://wildframe.example'),
  title: { default: 'Wildframe — Wildlife, met at its own pace', template: '%s — Wildframe' },
  description: 'Wildlife photographs and field journals made with patience, distance, and respect for habitat.',
  openGraph: { type: 'website', title: 'Wildframe — Wildlife, met at its own pace', description: 'Wildlife photographs and field journals made with patience, distance, and respect for habitat.' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${instrument.variable} ${cinzel.variable} ${plex.variable} ${newsreader.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
