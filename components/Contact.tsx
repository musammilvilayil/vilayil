'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { Reveal } from './motion';
import { WhatsAppIcon } from './icons';
import { PHONE_DISPLAY, PHONE_TEL, waLink } from '@/lib/site';

type FormState = { name: string; phone: string; location: string; service: string; details: string };
const empty: FormState = { name: '', phone: '', location: '', service: '', details: '' };

export function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const [form, setForm] = useState<FormState>(empty);
  const [phoneError, setPhoneError] = useState(false);
  const [sentLink, setSentLink] = useState<string | null>(null);

  const update = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (key === 'phone') setPhoneError(false);
  };

  function buildMessage() {
    const m = c.msg;
    const lines: string[] = [m.greeting, m.intro, '', `*${m.name}:* ${form.name.trim()}`, `*${m.phone}:* ${form.phone.trim()}`];
    if (form.location.trim()) lines.push(`*${m.location}:* ${form.location.trim()}`);
    lines.push(`*${m.service}:* ${form.service}`);
    if (form.details.trim()) lines.push(`*${m.details}:* ${form.details.trim()}`);
    lines.push('', `— ${m.footer}`);
    return lines.join('\n');
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      setPhoneError(true);
      return;
    }
    const link = waLink(buildMessage());
    setSentLink(link);
    // Open in a new tab; fall back to the same tab if pop-ups are blocked.
    const win = window.open(link, '_blank');
    if (win) win.opener = null;
    else window.location.href = link;
  }

  return (
    <section id="contact" className="relative bg-forest-deep text-cream" aria-labelledby="contact-title">
      <div className="grid lg:grid-cols-[.9fr_1.1fr]">
        {/* Left: details over photo */}
        <div className="relative isolate overflow-hidden">
          <Image
            src="/images/garden/lush-jungle.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="-z-10 object-cover opacity-35"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-deep/60 via-forest-deep/70 to-forest-deep" aria-hidden="true" />
          <div className="align-container-left flex h-full flex-col py-20 md:py-28">
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">{c.eyebrow}</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="contact-title" className="heading-xl mt-5">
                {c.title}
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-[460px] text-[16px] leading-relaxed text-cream/75">{c.text}</p>
            </Reveal>

            <Reveal delay={220} className="mt-10 grid max-w-[520px] gap-px overflow-hidden rounded-[2px] bg-cream/10">
              <a href={waLink(c.generalMessage)} target="_blank" rel="noopener noreferrer" className="contact-row group">
                <span className="contact-icon bg-[#25D366] text-white">
                  <WhatsAppIcon size={20} />
                </span>
                <span className="flex-1">
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-cream/55">{c.whatsapp}</span>
                  <span className="mt-1 block text-[17px] font-medium">{PHONE_DISPLAY}</span>
                </span>
                <ArrowUpRight size={18} className="text-cream/50 transition group-hover:text-cream" />
              </a>
              <a href={`tel:${PHONE_TEL}`} className="contact-row group">
                <span className="contact-icon bg-cream/10">
                  <Phone size={18} />
                </span>
                <span className="flex-1">
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-cream/55">{c.phone}</span>
                  <span className="mt-1 block text-[17px] font-medium">{PHONE_DISPLAY}</span>
                </span>
                <ArrowUpRight size={18} className="text-cream/50 transition group-hover:text-cream" />
              </a>
              <div className="contact-row">
                <span className="contact-icon bg-cream/10">
                  <MapPin size={18} />
                </span>
                <span className="flex-1">
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-cream/55">{c.location}</span>
                  <span className="mt-1 block text-[17px] font-medium">{c.locationValue}</span>
                  <span className="mt-0.5 block text-[13px] text-cream/55">{c.locationNote}</span>
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Right: enquiry form */}
        <div className="bg-cream text-charcoal">
          <div className="align-container-right py-16 md:py-28">
            <Reveal>
              <h3 className="font-serif text-[30px] leading-tight text-forest md:text-[38px]">{c.formTitle}</h3>
            </Reveal>
            <form onSubmit={onSubmit} className="mt-8 grid max-w-[640px] gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="field">
                  <span className="field-label">{c.name}</span>
                  <input required autoComplete="name" value={form.name} onChange={update('name')} className="field-input" />
                </label>
                <label className="field">
                  <span className="field-label">{c.phoneField}</span>
                  <input
                    required
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    className={`field-input ${phoneError ? '!border-red-700' : ''}`}
                    aria-invalid={phoneError}
                    aria-describedby={phoneError ? 'phone-error' : undefined}
                  />
                  {phoneError && (
                    <span id="phone-error" className="mt-1.5 block text-[12px] text-red-800" role="alert">
                      {c.phoneError}
                    </span>
                  )}
                </label>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="field">
                  <span className="field-label">{c.place}</span>
                  <input autoComplete="address-level2" value={form.location} onChange={update('location')} placeholder={c.placePlaceholder} className="field-input" />
                </label>
                <label className="field">
                  <span className="field-label">{c.service}</span>
                  <select required value={form.service} onChange={update('service')} className="field-input field-select">
                    <option value="">{c.selectPlaceholder}</option>
                    {c.serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="field">
                <span className="field-label">{c.details}</span>
                <textarea rows={4} value={form.details} onChange={update('details')} placeholder={c.detailsPlaceholder} className="field-input resize-y" />
              </label>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
                <button type="submit" className="btn btn-forest justify-center">
                  <WhatsAppIcon size={18} />
                  {c.submit}
                </button>
                <p className="text-[12.5px] leading-snug text-charcoal/60 sm:max-w-[280px]">{c.note}</p>
              </div>
              {sentLink && (
                <p className="rounded-[2px] bg-sage-soft px-4 py-3 text-[13.5px] text-forest" role="status">
                  {c.sent}{' '}
                  <a href={sentLink} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                    {c.sentFallback}
                  </a>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
