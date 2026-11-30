'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './motion';

type Props = {
  src: string;
  /** Lighter, portrait-friendly file for small screens. */
  mobileSrc?: string;
  poster: string;
  label: string;
  /** Load immediately (hero). Otherwise the video loads when it nears the viewport. */
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
};

/**
 * Decorative, muted, looping background video with a poster image fallback.
 * - The poster is rendered with next/image so there is always a picture (and a fast LCP).
 * - The video only loads/plays when visible, and never autoplays for users who
 *   prefer reduced motion or have data-saver turned on.
 */
export function BackgroundVideo({ src, mobileSrc, poster, label, priority = false, className = '', imageClassName = '', sizes = '100vw' }: Props) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [source, setSource] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (prefersReducedMotion() || connection?.saveData) return;

    const pick = () => (mobileSrc && window.matchMedia('(max-width: 767px)').matches ? mobileSrc : src);
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    if (priority) {
      setSource(pick());
    }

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
  }, [src, mobileSrc, priority]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source) return;
    video.load();
    video.play().catch(() => undefined);
  }, [source]);

  return (
    <div ref={wrapperRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      <Image src={poster} alt="" fill priority={priority} sizes={sizes} className={`object-cover ${imageClassName}`} />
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
