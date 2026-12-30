import type { Metadata, Viewport } from 'next';
import { Figtree, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Header, Footer } from '@/components/public-site/SafeSite';
import { business } from '@/components/public-site/site-data';

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-figtree',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FAF8F4',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(business.site),
  title: {
    default: 'FixandSell | Home Appliance Repair in Delhi NCR',
    template: '%s | FixandSell',
  },
  description:
    'Doorstep AC, fridge, washing machine, microwave and RO purifier repairs in Delhi NCR. Call or WhatsApp FixandSell for availability and estimates.',
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: business.name,
  url: business.site,
  ...(business.phone ? { telephone: business.phone } : {}),
  areaServed: { '@type': 'AdministrativeArea', name: business.area },
  ...(business.email ? { email: business.email } : {}),
  ...(business.profileUrl ? { sameAs: [business.profileUrl] } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${plexMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
        <a className="fs-skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
