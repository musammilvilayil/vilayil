import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vilayil-gardens.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Vilayil Gardens | Plants, Gardening & Landscaping in Kollam',
    template: '%s | Vilayil Gardens',
  },
  description: 'Explore plants, garden setup, landscaping, terrace gardening and garden maintenance from Vilayil Gardens in Mynagappally, Kollam, Kerala.',
  keywords: ['plant nursery Kollam','plants in Mynagappally','garden setup Kollam','landscaping Kollam','terrace gardening Kerala','garden maintenance Kollam'],
  openGraph: {
    title: 'Vilayil Gardens | Plants & Gardening Services in Kollam',
    description: 'Plants, garden setup, landscaping and garden care in Mynagappally, Kollam.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Vilayil Gardens',
  },
  twitter: { card: 'summary_large_image', title: 'Vilayil Gardens', description: 'Plants & Gardening Services in Kollam' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const businessData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Vilayil Gardens",
    description: "Plant nursery, garden setup, landscaping and garden maintenance services in Mynagappally, Kollam, Kerala.",
    url: siteUrl,
    telephone: "+919072313280",
    areaServed: ["Mynagappally", "Kollam", "Kerala"],
  };
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet" /></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }} />{children}</body></html>;
}
