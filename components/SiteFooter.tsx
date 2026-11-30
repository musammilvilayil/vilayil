'use client';

import { ArrowUp, MapPin, Phone } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { LeafMark, WhatsAppIcon } from './icons';
import { PHONE_DISPLAY, PHONE_TEL, waLink } from '@/lib/site';

export function SiteFooter() {
  const { t } = useLanguage();
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-cream">
      <div className="site-container border-t border-cream/10 pb-28 pt-16 md:pb-12 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_.8fr_1fr_1.1fr]">
          <div className="col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-3" aria-label="Vilayil Gardens — back to top">
              <LeafMark size={40} className="text-leaf" />
              <span>
                <span className="brand-wordmark block font-serif text-[26px] leading-none">Vilayil Gardens</span>
                <span className="mt-1.5 keep-tracking block text-[10px] font-semibold uppercase tracking-[0.22em] text-sage/80">Grow Beautiful Spaces</span>
              </span>
            </a>
            <p className="mt-6 max-w-[340px] text-[14.5px] leading-relaxed text-cream/65">{f.description}</p>
            <a
              href={waLink(t.contact.generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-sage px-5 py-3 text-[14px] font-semibold text-forest transition hover:bg-cream"
            >
              <WhatsAppIcon size={17} />
              {t.contact.chat}
            </a>
          </div>

          <nav aria-label={f.explore}>
            <p className="footer-heading">{f.explore}</p>
            <ul className="mt-5 grid gap-3">
              {t.nav.items.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="footer-heading">{f.services}</p>
            <ul className="mt-5 grid gap-3">
              {t.services.items.map((item) => (
                <li key={item.key}>
                  <a href="#services" className="footer-link">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <p className="footer-heading">{f.contact}</p>
            <ul className="mt-5 grid gap-4 text-[14.5px] text-cream/75">
              <li>
                <a href={waLink(t.contact.generalMessage)} target="_blank" rel="noopener noreferrer" className="footer-link inline-flex items-center gap-2.5">
                  <WhatsAppIcon size={16} />
                  WhatsApp: {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_TEL}`} className="footer-link inline-flex items-center gap-2.5">
                  <Phone size={15} />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>
                  {t.contact.locationValue}
                  <span className="block text-[13px] text-cream/50">{t.contact.locationNote}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-8 text-[12.5px] text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Vilayil Gardens. {f.rights}
          </p>
          <p>{f.credits}</p>
          <a href="#home" className="inline-flex items-center gap-2 text-cream/70 transition hover:text-cream">
            {f.top}
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
