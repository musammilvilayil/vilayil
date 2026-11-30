'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from './LanguageProvider';
import { WhatsAppIcon } from './icons';
import { waLink } from '@/lib/site';

/** Floating WhatsApp button that appears once the visitor scrolls past the hero. */
export function WhatsAppButton() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={waLink(t.contact.generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.fab}
      tabIndex={visible ? 0 : -1}
      className={`wa-fab fixed bottom-4 right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-[#1f8f4e] pl-4 pr-5 text-white shadow-[0_18px_40px_-12px_rgba(16,41,29,.6)] transition-all duration-500 hover:bg-[#187a41] md:bottom-6 md:right-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <WhatsAppIcon size={24} />
      <span className="text-[14px] font-semibold">{t.nav.enquire}</span>
    </a>
  );
}
