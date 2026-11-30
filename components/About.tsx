'use client';

import Image from 'next/image';
import { Check, MapPin } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { Reveal, useParallax } from './motion';
import { WhatsAppIcon } from './icons';
import { waLink } from '@/lib/site';

export function About() {
  const { t } = useLanguage();
  const a = t.about;
  const parallax = useParallax<HTMLDivElement>(24);

  return (
    <section id="about" className="section-pad relative overflow-hidden bg-sage-soft" aria-labelledby="about-title">
      <div className="site-container grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">{a.eyebrow}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="about-title" className="heading-xl mt-5 text-forest">
              {a.title}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="body-lg mt-7">{a.p1}</p>
            <p className="body-lg mt-5">{a.p2}</p>
          </Reveal>

          <Reveal delay={240} className="mt-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-leaf">{a.expectTitle}</p>
            <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {a.expect.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-forest">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={320} className="mt-10 flex flex-col gap-4 border-t border-forest/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2.5 text-[15px] font-medium text-forest">
              <MapPin size={18} className="text-leaf" />
              {a.location}
            </p>
            <a href={waLink(a.directionsMessage)} target="_blank" rel="noopener noreferrer" className="link-arrow">
              <WhatsAppIcon size={16} />
              {a.directions}
            </a>
          </Reveal>
        </div>

        <div className="relative">
          <div className="grid grid-cols-[1.2fr_.8fr] gap-4 md:gap-5">
            <Reveal variant="image" className="relative row-span-2 h-full min-h-[320px] overflow-hidden rounded-[2px] bg-sage">
              <div ref={parallax} className="absolute inset-0 will-change-transform">
                <Image
                  src="/images/garden/kerala-house-foliage.jpg"
                  alt="Kerala house with a tiled roof among coconut palms and thick green plants"
                  fill
                  sizes="(min-width: 1024px) 28vw, 58vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal variant="image" delay={150} className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-sage">
              <Image
                src="/images/garden/backwaters-coconut-palms.jpg"
                alt="Coconut palms and houses along the backwaters in Kerala"
                fill
                sizes="(min-width: 1024px) 18vw, 38vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal variant="image" delay={250} className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-sage">
              <Image
                src="/images/garden/gardener-watering.jpg"
                alt="Gardener watering a hedge with an orange watering can"
                fill
                sizes="(min-width: 1024px) 18vw, 38vw"
                className="object-cover"
              />
            </Reveal>
          </div>
          <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-charcoal/50">{a.caption}</p>
        </div>
      </div>
    </section>
  );
}
