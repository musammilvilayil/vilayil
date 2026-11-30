'use client';

import { ArrowDown, ArrowRight } from 'lucide-react';
import { BackgroundVideo } from './BackgroundVideo';
import { useLanguage } from './LanguageProvider';
import { WhatsAppIcon } from './icons';
import { waLink } from '@/lib/site';
import { videos } from '@/lib/videos';

export function Hero() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep text-white">
      <BackgroundVideo
        sources={videos.hero.sources}
        mobileSources={videos.hero.mobileSources}
        poster={videos.hero.poster}
        label={h.videoLabel}
        priority
        posterQuality={85}
        className="-z-10"
        posterClassName="object-[30%_50%] md:object-center"
      />
      <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />

      <div className="site-container flex flex-1 flex-col justify-end pb-10 pt-28 md:justify-center md:pb-24 md:pt-32">
        <div className="max-w-[820px]">
          <p className="hero-in eyebrow-light" style={{ ['--d' as string]: '100ms' }}>
            <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-sage/70 align-middle" aria-hidden="true" />
            {h.eyebrow}
          </p>
          <h1 className="hero-in mt-5 font-serif text-[clamp(2.9rem,9.5vw,6.6rem)] font-medium leading-[0.98] tracking-[-0.035em]" style={{ ['--d' as string]: '220ms' }}>
            {h.titleA}{' '}
            <em className="font-normal italic text-sage">{h.titleB}</em>
          </h1>
          <p className="hero-in mt-6 max-w-[520px] text-[16px] leading-[1.7] text-white/85 md:mt-8 md:text-[18px]" style={{ ['--d' as string]: '360ms' }}>
            {h.sub}
          </p>
          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row md:mt-10" style={{ ['--d' as string]: '480ms' }}>
            <a href="#plants" className="btn btn-cream group">
              {h.primary}
              <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href={waLink(t.contact.generalMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              <WhatsAppIcon size={18} />
              {h.secondary}
            </a>
          </div>
        </div>
      </div>

      <div className="hero-in relative border-t border-white/15" style={{ ['--d' as string]: '650ms' }}>
        <div className="site-container flex items-center justify-between gap-6 py-4 md:py-5">
          <ul className="no-scrollbar -mx-1 flex gap-x-6 overflow-x-auto whitespace-nowrap px-1 text-[12.5px] text-white/75 md:gap-x-9 md:text-[13px]">
            {h.strip.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="h-1 w-1 rounded-full bg-sage" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <a href="#intro" className="hidden shrink-0 items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-white/70 transition hover:text-white md:flex">
            {h.scroll}
            <ArrowDown size={15} className="scroll-cue" />
          </a>
        </div>
      </div>
    </section>
  );
}
