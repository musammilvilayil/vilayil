'use client';

import { ArrowUpRight } from 'lucide-react';
import { BackgroundVideo } from './BackgroundVideo';
import { useLanguage } from './LanguageProvider';
import { Reveal } from './motion';
import { WhatsAppIcon } from './icons';
import { waLink } from '@/lib/site';
import { videos } from '@/lib/videos';

export function Process() {
  const { t } = useLanguage();
  const p = t.process;

  return (
    <section aria-labelledby="process-title" className="section-pad bg-cream">
      <div className="site-container grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-20">
        <Reveal variant="image" className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-sage lg:aspect-[4/5]">
          <BackgroundVideo
            sources={videos.gardener.sources}
            poster={videos.gardener.poster}
            label={p.videoLabel}
            sizes="(min-width: 1024px) 44vw, 100vw"
          />
          <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest">
            {t.intro.caption}
          </span>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">{p.eyebrow}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="process-title" className="heading-xl mt-5 text-forest">
              {p.title}
            </h2>
          </Reveal>

          <ol className="mt-10 space-y-0">
            {p.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={150 + i * 100} className="relative grid grid-cols-[56px_1fr] gap-5 pb-9 last:pb-0">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-forest/20 bg-cream font-serif text-[20px] text-forest">
                  {i + 1}
                </span>
                {i < p.steps.length - 1 && <span className="absolute left-7 top-14 h-[calc(100%-56px)] w-px bg-forest/15" aria-hidden="true" />}
                <div className="pt-2.5">
                  <h3 className="font-serif text-[23px] leading-tight text-forest">{step.title}</h3>
                  <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-charcoal/70">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={480}>
            <a href={waLink(p.message)} target="_blank" rel="noopener noreferrer" className="btn btn-forest mt-10">
              <WhatsAppIcon size={18} />
              {p.cta}
              <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
