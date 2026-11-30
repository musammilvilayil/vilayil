import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vilayil Gardens | Plants & Gardening Services in Kollam',
  description: 'Plants, garden setup, landscaping and garden maintenance in Mynagappally, Kollam. Contact Vilayil Gardens for plant and garden enquiries.',
  metadataBase: new URL('https://vilayilgardens.in'),
  openGraph: { title: 'Vilayil Gardens', description: 'Plants & Gardening Services in Kollam', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
