import type { Metadata, Viewport } from 'next';
import { Inter, Noto_Sans_Malayalam, Playfair_Display } from 'next/font/google';
import { dictionaries } from '@/lib/content';
import { PHONE_TEL, SITE_URL } from '@/lib/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-playfair', display: 'swap' });
const malayalam = Noto_Sans_Malayalam({ subsets: ['malayalam'], variable: '--font-malayalam', display: 'swap', preload: false });

const title = 'Vilayil Gardens | Plant Nursery, Garden Design & Landscaping in Kollam';
const description =
  'Plant nursery and garden services in Mynagappally, Kollam, near Karunagappally. Indoor and outdoor plants, garden setup, landscaping, terrace gardening and garden maintenance. Enquire on WhatsApp.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Vilayil Gardens' },
  description,
  applicationName: 'Vilayil Gardens',
  keywords: [
    'plant nursery Kollam',
    'plants in Kollam',
    'garden design Kollam',
    'landscaping Kollam',
    'terrace gardening Kollam',
    'plant nursery near Karunagappally',
    'garden maintenance Kollam',
    'Mynagappally nursery',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Vilayil Gardens',
    locale: 'en_IN',
    title: 'Vilayil Gardens — Plants, Garden Design & Landscaping in Kollam',
    description: 'Plants, garden setup, landscaping, terrace gardens and garden care from Mynagappally, Kollam. Grow Beautiful Spaces.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Vilayil Gardens — Grow Beautiful Spaces' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vilayil Gardens — Plants & Garden Services in Kollam',
    description: 'Plants, garden setup, landscaping, terrace gardens and garden care in Mynagappally, Kollam.',
    images: ['/images/og-image.jpg'],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: '#183C2B',
  width: 'device-width',
  initialScale: 1,
};

function structuredData() {
  const services = dictionaries.en.services.items.map((item) => item.title);
  return [
    {
      '@context': 'https://schema.org',
      '@type': ['LocalBusiness', 'GardenStore'],
      '@id': `${SITE_URL}/#business`,
      name: 'Vilayil Gardens',
      slogan: 'Grow Beautiful Spaces.',
      description: 'Plant nursery, garden setup, landscaping, terrace gardening and garden maintenance services in Mynagappally, Kollam, Kerala.',
      url: SITE_URL,
      telephone: PHONE_TEL,
      image: `${SITE_URL}/images/og-image.jpg`,
      logo: `${SITE_URL}/icon.svg`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mynagappally',
        addressRegion: 'Kerala',
        addressCountry: 'IN',
      },
      areaServed: ['Mynagappally', 'Kollam', 'Kerala'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Plants and garden services',
        itemListElement: services.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Vilayil Gardens',
      inLanguage: ['en-IN', 'ml-IN'],
      publisher: { '@id': `${SITE_URL}/#business` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: dictionaries.en.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${malayalam.variable}`}>
      <head>
        <noscript>
          <style>{'.reveal,.reveal-fade,.reveal-img{opacity:1!important;transform:none!important;clip-path:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
        {children}
      </body>
    </html>
  );
}
