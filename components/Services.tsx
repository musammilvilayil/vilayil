'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { Reveal } from './motion';
import { WhatsAppIcon } from './icons';
import { waLink } from '@/lib/site';

const serviceImages: Record<string, string> = {
  supply: '/images/services/plant-supply-nursery.jpg',
  setup: '/images/services/garden-setup-planting.jpg',
  landscaping: '/images/services/landscaping-garden-path.jpg',
  terrace: '/images/services/terrace-garden.jpg',
  maintenance: '/images/services/garden-maintenance.jpg',
  consultation: '/images/services/garden-consultation.jpg',
};

export function Services() {
  const { t } = useLanguage();
  const s = t.services;
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="section-pad relative overflow-clip bg-forest text-cream" aria-labelledby="services-title">
      <div className="leaf-texture pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
      <div className="site-container relative">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">{s.eyebrow}</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="services-title" className="heading-xl mt-5 max-w-[620px]">
                {s.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="body-md max-w-[500px] !text-cream/75">{s.text}</p>
          </Reveal>
        </div>

        {/* Desktop: list with a sticky image that follows hover/focus */}
        <div className="mt-16 hidden gap-16 lg:grid lg:grid-cols-[1.15fr_.85fr]">
          <ol className="border-t border-cream/15">
            {s.items.map((item, i) => (
              <li key={item.key} className="border-b border-cream/15">
                <div
                  className={`service-row group grid grid-cols-[64px_1fr_auto] items-start gap-4 py-7 ${active === i ? 'is-active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="pt-2 font-serif text-[15px] italic text-sage/70">0{i + 1}</span>
                  <div>
                    <h3 className="service-title font-serif text-[34px] leading-[1.1] tracking-[-0.01em]">{item.title}</h3>
                    <p className="service-text mt-3 max-w-[460px] text-[15px] leading-relaxed text-cream/70">{item.text}</p>
                  </div>
                  <a
                    href={waLink(s.message(item.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-link mt-2 flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 transition"
                    aria-label={`${s.enquire}: ${item.title}`}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </li>
            ))}
          </ol>

          <div className="relative">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-forest-deep">
                {s.items.map((item, i) => (
                  <Image
                    key={item.key}
                    src={serviceImages[item.key]}
                    alt={item.alt}
                    fill
                    sizes="36vw"
                    className={`object-cover transition-[opacity,transform] duration-700 ease-soft ${active === i ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'}`}
                    aria-hidden={active !== i}
                  />
                ))}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-forest-deep/80 to-transparent p-6 pt-20">
                  <p className="font-serif text-[22px] italic">{s.items[active].title}</p>
                  <a
                    href={waLink(s.message(s.items[active].title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[13px] font-semibold text-forest transition hover:bg-sage"
                  >
                    <WhatsAppIcon size={15} />
                    {s.enquire}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & tablet: swipeable slides */}
        <div className="mt-12 lg:hidden">
          <div className="snap-rail no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-8 sm:px-8" aria-label={s.swipe}>
            {s.items.map((item, i) => (
              <article key={item.key} className="w-[82%] shrink-0 snap-start sm:w-[46%]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-forest-deep">
                  <Image src={serviceImages[item.key]} alt={item.alt} fill sizes="(min-width: 640px) 46vw, 82vw" className="object-cover" />
                  <span className="absolute left-3 top-3 font-serif text-[14px] italic text-white/90">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-serif text-[26px] leading-tight">{item.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-cream/70">{item.text}</p>
                <a href={waLink(s.message(item.title))} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-sage">
                  <WhatsAppIcon size={16} />
                  {s.enquire}
                </a>
              </article>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-3 text-[12px] uppercase tracking-[0.16em] text-cream/50">
            <span className="h-px w-8 bg-cream/30" aria-hidden="true" />
            {s.swipe}
          </p>
        </div>
      </div>
    </section>
  );
}
