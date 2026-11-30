'use client';

import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { LeafMark, WhatsAppIcon } from './icons';
import { PHONE_DISPLAY, PHONE_TEL, waLink } from '@/lib/site';

export function SiteHeader() {
  const { t, lang, toggle } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = t.nav.items.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [t.nav.items]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      data-solid={solid && !open}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        solid && !open ? 'bg-cream/90 text-forest shadow-[0_1px_0_rgba(24,60,43,.08)] backdrop-blur-md' : open ? 'text-cream' : 'text-white'
      }`}
    >
      <div className="site-container flex h-16 items-center justify-between gap-4 md:h-[76px]">
        <a href="#home" className="relative z-10 flex items-center gap-2.5" aria-label="Vilayil Gardens — home" onClick={() => setOpen(false)}>
          <LeafMark size={34} className={solid && !open ? 'text-forest' : 'text-leaf'} />
          <span className="leading-none">
            <span className="brand-wordmark keep-tracking block font-serif text-[19px] font-semibold tracking-[-0.01em] md:text-[21px]">Vilayil Gardens</span>
            <span className={`mt-1 hidden text-[9px] font-semibold keep-tracking uppercase tracking-[0.22em] sm:block ${solid && !open ? 'text-leaf' : 'text-white/70'}`}>
              Grow Beautiful Spaces
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {t.nav.items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link text-[13.5px] font-medium ${active === item.id ? 'is-active' : ''}`}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="relative z-10 flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggle}
            aria-label={t.meta.switchAria}
            className={`lang-toggle ${solid && !open ? 'border-forest/20' : 'border-white/35'}`}
          >
            <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
            <span className={`font-ml ${lang === 'ml' ? 'is-on' : ''}`}>മല</span>
          </button>
          <a
            href={waLink(t.contact.generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors md:inline-flex ${
              solid && !open ? 'bg-forest text-cream hover:bg-leaf' : 'bg-cream text-forest hover:bg-sage'
            }`}
          >
            <WhatsAppIcon size={16} />
            {t.nav.enquire}
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`mobile-menu fixed inset-0 -z-0 flex flex-col bg-forest-deep px-6 pb-8 pt-24 text-cream lg:hidden ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {t.nav.items.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="mobile-menu-link flex items-baseline justify-between border-b border-white/10 py-4 font-serif text-[30px] leading-tight"
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
            >
              {item.label}
              <span className="font-sans text-xs text-white/40">0{i + 1}</span>
            </a>
          ))}
        </nav>
        <div className="mt-auto grid gap-3 pt-8">
          <a
            href={waLink(t.contact.generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="flex items-center justify-center gap-2 rounded-full bg-sage px-5 py-4 text-[15px] font-semibold text-forest"
          >
            <WhatsAppIcon size={18} />
            {t.contact.chat}
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            tabIndex={open ? 0 : -1}
            className="flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-4 text-[15px] font-medium"
          >
            <Phone size={17} />
            {t.nav.callUs} · {PHONE_DISPLAY}
          </a>
          <p className="pt-2 text-center text-xs text-white/50">Mynagappally, Kollam, Kerala</p>
        </div>
      </div>
    </header>
  );
}
