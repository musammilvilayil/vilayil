export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vilayil-gardens.vercel.app';

export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919072313280').replace(/\D/g, '');
export const PHONE_TEL = '+919072313280';
export const PHONE_DISPLAY = '+91 90723 13280';

export const LOCATION = {
  locality: 'Mynagappally',
  district: 'Kollam',
  region: 'Kerala',
  country: 'IN',
};

/** Build a wa.me link with a pre-filled message. */
export function waLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const SECTION_IDS = ['home', 'plants', 'services', 'gallery', 'about', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];
