import type { VideoSource } from '@/components/BackgroundVideo';

/**
 * Background video loops. Each has an AV1 file (smaller, sharper, used where the browser
 * supports it) and an H.264 fallback. Footage: Pexels (commercial use allowed) and
 * Mixkit (Mixkit Stock Video Free License) — see README for links.
 */
const AV1_1080 = 'video/mp4; codecs="av01.0.08M.08"';
const AV1_720 = 'video/mp4; codecs="av01.0.05M.08"';
const H264 = 'video/mp4; codecs="avc1.640028"';

const pair = (name: string, av1Type: string): VideoSource[] => [
  { src: `/videos/${name}.av1.mp4`, type: av1Type },
  { src: `/videos/${name}.mp4`, type: H264 },
];

export const videos = {
  hero: {
    sources: pair('garden-path-hero', AV1_1080),
    mobileSources: pair('garden-path-hero-mobile', AV1_720),
    poster: '/videos/garden-path-hero-poster.jpg',
  },
  monsoon: {
    sources: pair('kerala-monsoon-rain', AV1_1080),
    mobileSources: pair('kerala-monsoon-rain-mobile', AV1_720),
    poster: '/videos/kerala-monsoon-rain-poster.jpg',
  },
  gardener: {
    sources: pair('gardener-potting-plants', AV1_1080),
    poster: '/videos/gardener-potting-plants-poster.jpg',
  },
};
