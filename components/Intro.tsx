'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { Reveal, useParallax } from './motion';

export function Intro() {
  const { t } = useLanguage();
  const c = t.intro;
  const parallax = useParallax<HTMLDivElement>(28);

  return (
    <section id="intro" className="section-pad relative overflow-hidden bg-cream">
      <div className="site-container grid items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-20">
        {/* Image composition */}
        <div className="relative order-2 lg:order-1">
          <Reveal variant="image" className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-sage sm:aspect-[5/6] lg:aspect-[4/5]">
            <div ref={parallax} className="absolute inset-0 will-change-transform">
              <Image
                src="/images/garden/kerala-tiled-villa-garden.jpg"
                alt="Traditional Kerala house with a tiled roof surrounded by palms, lawn and potted plants"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal
            variant="image"
            delay={200}
            className="absolute -bottom-10 right-4 w-[42%] overflow-hidden border-[6px] border-cream bg-sage shadow-[0_30px_60px_-30px_rgba(16,41,29,.45)] sm:right-8 md:-bottom-12 lg:-right-10"
          >
            <div className="relative aspect-[3/4]">
              <Image
                src="/images/garden/hands-peace-lily.jpg"
                alt="Gloved hands holding a peace lily in a terracotta pot"
                fill
                sizes="(min-width: 1024px) 20vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-charcoal/50">{c.caption}</p>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow">{c.eyebrow}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-xl mt-5 text-forest">{c.title}</h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="body-lg mt-7">{c.p1}</p>
            <p className="body-lg mt-5">{c.p2}</p>
          </Reveal>

          <ol className="mt-10 border-t border-forest/15">
            {c.points.map((point, i) => (
              <Reveal as="li" key={point.title} delay={220 + i * 90} className="grid grid-cols-[44px_1fr] gap-4 border-b border-forest/15 py-5">
                <span className="pt-1 font-serif text-[15px] italic text-leaf">0{i + 1}</span>
                <span>
                  <span className="block font-serif text-[21px] text-forest">{point.title}</span>
                  <span className="mt-1.5 block text-[14.5px] leading-relaxed text-charcoal/75">{point.text}</span>
                </span>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={420}>
            <a href="#services" className="link-arrow mt-8">
              {c.link}
              <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
