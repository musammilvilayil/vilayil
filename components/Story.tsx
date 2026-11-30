'use client';

import Image from 'next/image';
import { BackgroundVideo } from './BackgroundVideo';
import { useLanguage } from './LanguageProvider';
import { Reveal, useParallax } from './motion';
import { videos } from '@/lib/videos';

const strip = [
  { src: '/images/garden/palm-lined-garden-path.jpg', alt: 'Narrow garden path lined with palms, ferns and red-leaved plants' },
  { src: '/images/garden/heliconia-hanging.jpg', alt: 'Hanging red and yellow heliconia flowers against dark leaves' },
  { src: '/images/garden/palms-by-pond.jpg', alt: 'Coconut palms and green lawn beside a still pond in Kerala' },
];

export function Story() {
  const { t } = useLanguage();
  const s = t.story;
  const parallax = useParallax<HTMLDivElement>(40);

  return (
    <section aria-labelledby="story-title" className="relative bg-forest-deep text-white">
      <div className="relative isolate flex min-h-[88svh] items-end overflow-hidden md:min-h-[92vh] md:items-center">
        <div ref={parallax} className="absolute inset-0 -z-10 will-change-transform">
          <BackgroundVideo
            sources={videos.monsoon.sources}
            mobileSources={videos.monsoon.mobileSources}
            poster={videos.monsoon.poster}
            label={s.videoLabel}
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/45 to-forest-deep/10 md:bg-gradient-to-r md:from-forest-deep/85 md:via-forest-deep/40 md:to-transparent" aria-hidden="true" />

        <div className="site-container py-20 md:py-28">
          <div className="max-w-[640px]">
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">{s.eyebrow}</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="story-title" className="mt-5 font-serif text-[clamp(2.6rem,8vw,5.6rem)] font-medium leading-[1] tracking-[-0.03em]">
                {s.title}
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-7 max-w-[520px] text-[16px] leading-[1.75] text-white/80 md:text-[18px]">{s.text}</p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Image strip – swipeable on mobile */}
      <div className="site-container relative -mt-2 pb-20 md:-mt-24 md:pb-28">
        <div className="snap-rail no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {strip.map((img, i) => (
            <Reveal
              as="figure"
              key={img.src}
              variant="image"
              delay={i * 120}
              className={`w-[72%] shrink-0 snap-start md:w-auto ${i === 1 ? 'md:translate-y-14' : ''}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-forest">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 30vw, 72vw" className="object-cover transition-transform duration-[1.4s] ease-soft hover:scale-105" />
              </div>
              <figcaption className="mt-3 flex items-center gap-3 text-[13px] text-white/70">
                <span className="font-serif italic text-sage">0{i + 1}</span>
                {s.strip[i]}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
