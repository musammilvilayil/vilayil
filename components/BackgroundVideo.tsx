'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './motion';

export type VideoSource = { src: string; type: string };

type Props = {
  /** Sources in order of preference, e.g. WebM (VP9) first, MP4 (H.264) as the fallback. */
  sources: VideoSource[];
  /** Optional portrait / lighter sources for small screens. */
  mobileSources?: VideoSource[];
  poster: string;
  label: string;
  /** Load immediately (hero). Otherwise the video loads when it nears the viewport. */
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  /** Extra classes for the poster only, e.g. an object-position that matches a cropped mobile video. */
  posterClassName?: string;
  sizes?: string;
  posterQuality?: number;
};

/** First source this browser says it can definitely play; MP4 is the safe fallback. */
function pickPlayable(list: VideoSource[]) {
  const probe = document.createElement('video');
  const sure = list.find((s) => probe.canPlayType(s.type) === 'probably');
  const maybe = list.find((s) => s.type.startsWith('video/mp4') && probe.canPlayType(s.type) !== '');
  return (sure ?? maybe ?? list[list.length - 1]).src;
}

/**
 * Decorative, muted, looping background video with a poster image fallback.
 * - The poster is rendered with next/image so there is always a picture (and a fast LCP).
 * - The video only loads/plays when visible, and never autoplays for users who
 *   prefer reduced motion or have data-saver turned on.
 */
export function BackgroundVideo({
  sources,
  mobileSources,
  poster,
  label,
  priority = false,
  className = '',
  imageClassName = '',
  posterClassName = '',
  sizes = '100vw',
  posterQuality = 80,
}: Props) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [source, setSource] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (prefersReducedMotion() || connection?.saveData) return;

    const pick = () => {
      const useMobile = mobileSources?.length && window.matchMedia('(max-width: 767px)').matches;
      return pickPlayable(useMobile ? mobileSources : sources);
    };
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    if (priority) setSource(pick());

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (entry.isIntersecting) {
          setSource((current) => current ?? pick());
          video?.play().catch(() => undefined);
        } else {
          video?.pause();
        }
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [sources, mobileSources, priority]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source) return;
    video.load();
    video.play().catch(() => undefined);
  }, [source]);

  return (
    <div ref={wrapperRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      <Image src={poster} alt="" fill priority={priority} quality={posterQuality} sizes={sizes} className={`object-cover ${imageClassName} ${posterClassName}`} />
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${playing ? 'opacity-100' : 'opacity-0'} ${imageClassName}`}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        onPlaying={() => setPlaying(true)}
        src={source ?? undefined}
      />
    </div>
  );
}
