'use client';

import { Plus } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { Reveal } from './motion';
import { WhatsAppIcon } from './icons';
import { waLink } from '@/lib/site';

export function Faq() {
  const { t } = useLanguage();
  const f = t.faq;

  return (
    <section aria-labelledby="faq-title" className="section-pad bg-cream">
      <div className="site-container grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">{f.eyebrow}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="faq-title" className="heading-lg mt-5 text-forest">
              {f.title}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="body-md mt-5 max-w-sm">{f.text}</p>
            <a href={waLink(f.message)} target="_blank" rel="noopener noreferrer" className="btn btn-forest mt-8">
              <WhatsAppIcon size={18} />
              {f.cta}
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} className="border-t border-forest/15">
          {f.items.map((item) => (
            <details key={item.q} className="faq-item group border-b border-forest/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-serif text-[19px] leading-snug text-forest md:text-[22px]">
                {item.q}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest/20 text-leaf transition-transform duration-300 group-open:rotate-45">
                  <Plus size={16} />
                </span>
              </summary>
              <p className="max-w-[620px] pb-6 pr-12 text-[15px] leading-relaxed text-charcoal/75">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
