'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { Reveal } from './motion';
import { WhatsAppIcon } from './icons';
import { galleryImages } from '@/lib/gallery';
import { waLink } from '@/lib/site';

export function Gallery() {
  const { t, lang } = useLanguage();
  const g = t.gallery;
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);

  const total = galleryImages.length;
  const open = (i: number, trigger: HTMLElement) => {
    lastTrigger.current = trigger;
    setIndex(i);
  };
  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + total) % total)), [total]);

  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [index, close, step]);

  const current = index !== null ? galleryImages[index] : null;

  return (
    <section id="gallery" className="section-pad bg-white" aria-labelledby="gallery-title">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">{g.eyebrow}</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="gallery-title" className="heading-xl mt-5 max-w-[600px] text-forest">
                {g.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="body-md max-w-[500px]">{g.text}</p>
          </Reveal>
        </div>

        <p className="mt-8 inline-flex items-start gap-2 rounded-full bg-sage-soft px-4 py-2 text-[12px] leading-snug text-forest/80">
          <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
          {g.note}
        </p>

        <div className="masonry mt-10">
          {galleryImages.map((img, i) => (
            <Reveal as="figure" key={img.src} variant="image" delay={(i % 3) * 90} className="masonry-item">
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                className="group relative block w-full overflow-hidden rounded-[2px] bg-sage-soft text-left"
                aria-label={`${g.open}: ${img.title[lang]}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw"
                  className="h-auto w-full transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-forest-deep/75 via-forest-deep/0 to-transparent p-5 opacity-0 transition-opacity duration-500 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage">{img.tag[lang]}</span>
                  <span className="mt-1 font-serif text-[20px] leading-snug text-white">{img.title[lang]}</span>
                </span>
                <span className="pointer-events-none absolute right-3 top-3 hidden h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-forest opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:flex">
                  <Expand size={15} />
                </span>
              </button>
              <figcaption className="flex items-baseline justify-between gap-3 border-b border-forest/10 px-1 py-3">
                <span className="min-w-0 font-serif text-[15px] leading-snug text-forest md:text-[17px]">{img.title[lang]}</span>
                <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.14em] text-leaf/75">{String(i + 1).padStart(2, '0')}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>

      {current && index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title[lang]}
          className="lightbox fixed inset-0 z-[70] flex flex-col bg-forest-deep/95 text-cream backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStart.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
            touchStart.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-5">
            <p className="text-[12px] tracking-[0.14em] text-cream/60">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
            <button ref={closeRef} type="button" onClick={close} className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 hover:bg-cream/10" aria-label={g.close}>
              <X size={20} />
            </button>
          </div>

          <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="lightbox-img object-contain px-2 md:px-24" />
            <button type="button" onClick={() => step(-1)} className="lightbox-nav left-2 md:left-6" aria-label={g.prev}>
              <ArrowLeft size={20} />
            </button>
            <button type="button" onClick={() => step(1)} className="lightbox-nav right-2 md:right-6" aria-label={g.next}>
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="flex flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-8 md:py-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage">{current.tag[lang]}</p>
              <p className="mt-1 font-serif text-[20px] md:text-[24px]">{current.title[lang]}</p>
              <p className="mt-1 text-[11px] text-cream/50">{g.note}</p>
            </div>
            <a
              href={waLink(g.message(current.title[lang]))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-sage px-5 py-3 text-[13px] font-semibold text-forest md:self-auto"
            >
              <WhatsAppIcon size={16} />
              {g.share}
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
