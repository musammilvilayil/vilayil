import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://vilayilgardens.in'),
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
  return <html lang="en"><body>{children}</body></html>;
}
