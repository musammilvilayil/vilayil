# Vilayil Gardens

Website for Vilayil Gardens, a plant nursery and gardening service in Mynagappally, Kollam, Kerala.
Tagline: **Grow Beautiful Spaces.**

- Production URL: https://vilayil-gardens.vercel.app
- GitHub: https://github.com/musammilvilayil/vilayil
- WhatsApp enquiries: +91 90723 13280

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Lucide icons
- `next/font` (Playfair Display, Inter, Noto Sans Malayalam) and `next/image`
- Vercel hosting

No animation library is used: scroll reveals, parallax and video playback are small hooks in
`components/motion.tsx` and `components/BackgroundVideo.tsx`, and all motion respects
`prefers-reduced-motion`.

## Structure

```
app/
  layout.tsx        Fonts, metadata, Open Graph, LocalBusiness / WebSite / FAQPage JSON-LD
  page.tsx          Page composition
  globals.css       Design tokens, typography, buttons, reveal animations
  icon.svg          Favicon
  robots.ts, sitemap.ts
components/
  LanguageProvider  English / Malayalam switch (saved in localStorage)
  SiteHeader        Transparent-to-solid header, full-screen mobile menu
  Hero              Background video hero
  Intro             Editorial introduction
  PlantCatalogue    Filterable plant list with WhatsApp enquiry links
  Services          Hover list with sticky photo (desktop), swipeable slides (mobile)
  Story             Full-bleed monsoon video and image strip
  Process           How enquiries work
  Gallery           Masonry inspiration gallery with lightbox
  About, Faq, Contact (form that prepares a WhatsApp message), SiteFooter, WhatsAppButton
lib/
  content.ts        All English and Malayalam copy
  plants.ts         Plant catalogue data
  gallery.ts        Gallery data
  site.ts           Phone / WhatsApp helpers and site URL
public/
  images/plants, images/services, images/garden, images/og-image.jpg
  videos/           Muted looping MP4s with poster images
```

## Editing content

- **Text (both languages):** `lib/content.ts`
- **Plants:** `lib/plants.ts` — name, short note (EN/ML), categories (`indoor`, `outdoor`, `flowering`, `foliage`, `fruit`, `garden`) and image.
- **Gallery:** `lib/gallery.ts`
- **Phone / WhatsApp:** `lib/site.ts` or the environment variables below.

The site does not show prices, stock levels, reviews, opening hours or completed projects. Add these only once they are confirmed.

## Run locally

```bash
npm install
npm run dev
```

## Environment variables

Copy `.env.example` to `.env.local`.

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp number in international format, digits only (default in code: 919072313280).
- `NEXT_PUBLIC_SITE_URL`: current public website URL. Update this after connecting a custom domain.

## Photos and videos

All photos and videos on the site are **illustrative stock media**. They are not photos of Vilayil Gardens'
nursery stock or completed projects, and the site labels them that way (plant note, gallery note, image captions).
Replace them with the nursery's own photos as they become available, and keep stock images clearly separate from real work.

Images were resized and compressed before being added (plants 800×1000, services 1000×1250, garden photos max 1600px);
`next/image` serves responsive WebP versions.

Videos are seamless 10-second loops without audio, encoded from 1080p/4K sources. Each has an AV1 file
(`*.av1.mp4`, used by browsers that support it) and an H.264 fallback (`*.mp4`); the hero and monsoon clips also
have portrait versions for phones (`*-mobile*`). File paths are set in `lib/videos.ts`.

Note on Mixkit: many Mixkit clips are now under the *Mixkit Restricted License* (720p, personal use only). Check
that a clip is marked "Mixkit Stock Video Free License" before using it on this site.

Licences: [Unsplash License](https://unsplash.com/license), [Pexels License](https://www.pexels.com/license/) and the
[Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree) — all allow free commercial use without attribution.
Sources are listed below for reference. Before relying on any image, check it for recognisable people, logos or property that may need extra permission.

| File | Source | Link |
| --- | --- | --- |
| `public/images/plants/areca-palm.jpg` | Pexels | https://www.pexels.com/photo/3126442/ |
| `public/images/plants/snake-plant.jpg` | Unsplash | https://images.unsplash.com/photo-1611211232932-da3113c5b960 |
| `public/images/plants/zz-plant.jpg` | Unsplash | https://images.unsplash.com/photo-1632207691143-643e2a9a9361 |
| `public/images/plants/money-plant.jpg` | Pexels | https://www.pexels.com/photo/1084199/ |
| `public/images/plants/peace-lily.jpg` | Pexels | https://www.pexels.com/photo/12548637/ |
| `public/images/plants/monstera.jpg` | Unsplash | https://images.unsplash.com/photo-1614594975525-e45190c55d0b |
| `public/images/plants/aglaonema.jpg` | Unsplash | https://images.unsplash.com/photo-1620803366004-119b57f54cd6 |
| `public/images/plants/calathea.jpg` | Unsplash | https://images.unsplash.com/photo-1491147334573-44cbb4602074 |
| `public/images/plants/croton.jpg` | Pexels | https://www.pexels.com/photo/19758387/ |
| `public/images/plants/rubber-plant.jpg` | Unsplash | https://images.unsplash.com/photo-1477554193778-9562c28588c0 |
| `public/images/plants/hibiscus.jpg` | Pexels | https://www.pexels.com/photo/31569219/ |
| `public/images/plants/bougainvillea.jpg` | Pexels | https://www.pexels.com/photo/12010788/ |
| `public/images/plants/ixora.jpg` | Pexels | https://www.pexels.com/photo/30122834/ |
| `public/images/plants/jasmine.jpg` | Pexels | https://www.pexels.com/photo/36667002/ |
| `public/images/plants/adenium.jpg` | Pexels | https://www.pexels.com/photo/236466/ |
| `public/images/plants/anthurium.jpg` | Unsplash | https://images.unsplash.com/photo-1567748157439-651aca2ff064 |
| `public/images/plants/heliconia.jpg` | Pexels | https://www.pexels.com/photo/33418650/ |
| `public/images/plants/mango.jpg` | Pexels | https://www.pexels.com/photo/32134957/ |
| `public/images/plants/guava.jpg` | Pexels | https://www.pexels.com/photo/10450721/ |
| `public/images/plants/lemon.jpg` | Pexels | https://www.pexels.com/photo/1171521/ |
| `public/images/plants/banana.jpg` | Pexels | https://www.pexels.com/photo/39324334/ |
| `public/images/plants/curry-leaf.jpg` | Pexels | https://www.pexels.com/photo/37215213/ |
| `public/images/plants/aloe-vera.jpg` | Pexels | https://www.pexels.com/photo/1671650/ |
| `public/images/plants/rose.jpg` | Pexels | https://www.pexels.com/photo/34903400/ |
| `public/images/plants/garden-palms.jpg` | Pexels | https://www.pexels.com/photo/12349129/ |
| `public/images/services/plant-supply-nursery.jpg` | Pexels | https://www.pexels.com/photo/9826640/ |
| `public/images/services/garden-setup-planting.jpg` | Unsplash | https://images.unsplash.com/photo-1611843467160-25afb8df1074 |
| `public/images/services/landscaping-garden-path.jpg` | Pexels | https://www.pexels.com/photo/21253736/ |
| `public/images/services/terrace-garden.jpg` | Pexels | https://www.pexels.com/photo/38906774/ |
| `public/images/services/garden-maintenance.jpg` | Pexels | https://www.pexels.com/photo/32427440/ |
| `public/images/services/garden-consultation.jpg` | Pexels | https://www.pexels.com/photo/4505164/ |
| `public/images/garden/kerala-home-garden-path.jpg` | Pexels | https://www.pexels.com/photo/39730068/ |
| `public/images/garden/kerala-house-lawn.jpg` | Pexels | https://www.pexels.com/photo/39917502/ |
| `public/images/garden/kerala-tiled-villa-garden.jpg` | Pexels | https://www.pexels.com/photo/4117971/ |
| `public/images/garden/kerala-house-foliage.jpg` | Pexels | https://www.pexels.com/photo/32279205/ |
| `public/images/garden/backwaters-coconut-palms.jpg` | Pexels | https://www.pexels.com/photo/30778230/ |
| `public/images/garden/palm-lined-garden-path.jpg` | Pexels | https://www.pexels.com/photo/33909849/ |
| `public/images/garden/palms-by-pond.jpg` | Pexels | https://www.pexels.com/photo/14730076/ |
| `public/images/garden/arched-garden-entrance.jpg` | Pexels | https://www.pexels.com/photo/1189215/ |
| `public/images/garden/flowering-arch-entrance.jpg` | Pexels | https://www.pexels.com/photo/36839811/ |
| `public/images/garden/tropical-pathway-crotons.jpg` | Pexels | https://www.pexels.com/photo/130154/ |
| `public/images/garden/wooden-bridge-garden.jpg` | Pexels | https://www.pexels.com/photo/577269/ |
| `public/images/garden/hanging-pots-balcony.jpg` | Pexels | https://www.pexels.com/photo/13699245/ |
| `public/images/garden/bougainvillea-roof.jpg` | Pexels | https://www.pexels.com/photo/11837424/ |
| `public/images/garden/tropical-garden-steps.jpg` | Pexels | https://www.pexels.com/photo/15551712/ |
| `public/images/garden/tropical-villa-lawn.jpg` | Pexels | https://www.pexels.com/photo/14024969/ |
| `public/images/garden/stone-path-flowers.jpg` | Pexels | https://www.pexels.com/photo/10831661/ |
| `public/images/garden/wooden-gate-garden.jpg` | Pexels | https://www.pexels.com/photo/6363965/ |
| `public/images/garden/rooftop-garden-seating.jpg` | Pexels | https://www.pexels.com/photo/38906776/ |
| `public/images/garden/garden-path-steps.jpg` | Pexels | https://www.pexels.com/photo/29952438/ |
| `public/images/garden/gardener-watering.jpg` | Pexels | https://www.pexels.com/photo/38673906/ |
| `public/images/garden/hands-peace-lily.jpg` | Pexels | https://www.pexels.com/photo/4751967/ |
| `public/images/garden/heliconia-hanging.jpg` | Pexels | https://www.pexels.com/photo/12661719/ |
| `public/images/garden/lush-jungle.jpg` | Unsplash | https://images.unsplash.com/photo-1470058869958-2a77ade41c02 |
| `public/videos/garden-path-hero*.mp4` (+ poster) | Pexels | https://www.pexels.com/video/17367728/ |
| `public/videos/kerala-monsoon-rain*.mp4` (+ poster) | Pexels | https://www.pexels.com/video/17434980/ |
| `public/videos/gardener-potting-plants*.mp4` (+ poster) | Mixkit (Free License) | https://mixkit.co/free-stock-video/gardener-taking-care-of-a-plant-in-a-pot-43702/ |
| `public/images/og-image.jpg` | Pexels | Made from `kerala-home-garden-path.jpg` with the site name added |

## Before launch / ongoing updates

- Replace stock photos with approved nursery and project photos where available.
- Confirm the service area and any travel charges.
- Keep plant availability and prices updated through WhatsApp.
- Confirm Google Business Profile details (address, hours) before adding them to the site or structured data.
- Connect the preferred custom domain and update `NEXT_PUBLIC_SITE_URL`.
- Add customer reviews only with permission.

## Brand

- Forest Green: #183C2B
- Leaf Green: #34734A
- Sage: #D7E5CB
- Warm Cream: #F5F2E8
- Charcoal: #333333
- Fonts: Playfair Display (headings), Inter (body), Noto Sans Malayalam (Malayalam)
