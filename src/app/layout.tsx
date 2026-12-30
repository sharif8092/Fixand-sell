import type { Metadata, Viewport } from 'next';
import { Urbanist, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Header, Footer } from '@/components/public-site/SafeSite';
import { business } from '@/components/public-site/site-data';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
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
    <html lang="en" className={`${urbanist.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
        <a className="fs-skip" href="#main">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
