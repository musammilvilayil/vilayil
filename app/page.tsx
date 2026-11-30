import { LanguageProvider } from '@/components/LanguageProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { Hero } from '@/components/Hero';
import { Intro } from '@/components/Intro';
import { PlantCatalogue } from '@/components/PlantCatalogue';
import { Services } from '@/components/Services';
import { Story } from '@/components/Story';
import { Process } from '@/components/Process';
import { Gallery } from '@/components/Gallery';
import { About } from '@/components/About';
import { Faq } from '@/components/Faq';
import { Contact } from '@/components/Contact';
import { SiteFooter } from '@/components/SiteFooter';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <LanguageProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Intro />
        <PlantCatalogue />
        <Services />
        <Story />
        <Process />
        <Gallery />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </LanguageProvider>
  );
}
