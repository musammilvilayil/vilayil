'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { Reveal } from './motion';
import { WhatsAppIcon } from './icons';
import { PLANT_CATEGORIES, plants, type PlantCategory } from '@/lib/plants';
import { waLink } from '@/lib/site';

type Filter = 'all' | PlantCategory;
const INITIAL_COUNT = 12;

export function PlantCatalogue() {
  const { t, lang } = useLanguage();
  const p = t.plants;
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => (filter === 'all' ? plants : plants.filter((plant) => plant.categories.includes(filter))), [filter]);
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);
  const hiddenCount = filtered.length - visible.length;

  const counts = useMemo(() => {
    const map: Record<Filter, number> = { all: plants.length, indoor: 0, outdoor: 0, flowering: 0, foliage: 0, fruit: 0, garden: 0 };
    plants.forEach((plant) => plant.categories.forEach((c) => (map[c] += 1)));
    return map;
  }, []);

  const filters: Filter[] = ['all', ...PLANT_CATEGORIES];

  return (
    <section id="plants" className="section-pad relative bg-white" aria-labelledby="plants-title">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">{p.eyebrow}</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="plants-title" className="heading-xl mt-5 max-w-[640px] text-forest">
                {p.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="body-md max-w-[520px]">{p.text}</p>
          </Reveal>
        </div>

        {/* Filters */}
        <div className="sticky top-16 z-20 -mx-4 mt-10 bg-white/95 px-4 py-3 backdrop-blur md:top-[76px] md:mx-0 md:px-0">
          <div role="tablist" aria-label={p.filterLabel} className="no-scrollbar flex gap-2 overflow-x-auto">
            {filters.map((key) => {
              const selected = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="plant-grid"
                  onClick={() => {
                    setFilter(key);
                    setExpanded(false);
                  }}
                  className={`filter-chip ${selected ? 'is-selected' : ''}`}
                >
                  {p.filters[key]}
                  <span className="filter-count">{counts[key]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div id="plant-grid" role="tabpanel" className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14">
          {visible.map((plant, i) => {
            const name = plant.name[lang];
            const categoryLabel = p.filters[plant.categories[0]];
            return (
              <Reveal as="article" key={`${filter}-${plant.slug}`} delay={(i % 4) * 70} className="plant-item group">
                <a
                  href={waLink(p.message(name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[4/5] overflow-hidden rounded-[2px] bg-sage-soft"
                  aria-label={`${p.enquireAria} ${name}`}
                  tabIndex={-1}
                >
                  <Image
                    src={plant.image}
                    alt={plant.alt}
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 768px) 31vw, 48vw"
                    className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.06]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
                    {categoryLabel}
                  </span>
                  <span className="plant-hover absolute inset-x-0 bottom-0 hidden items-center justify-between bg-gradient-to-t from-forest-deep/85 to-transparent px-4 pb-4 pt-12 text-[13px] font-medium text-white md:flex">
                    {p.enquire}
                    <WhatsAppIcon size={18} />
                  </span>
                </a>
                <div className="pt-4">
                  <h3 className="font-serif text-[19px] leading-tight text-forest md:text-[22px]">{name}</h3>
                  {lang === 'ml' && <p className="mt-0.5 text-[12px] text-charcoal/50">{plant.name.en}</p>}
                  <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-charcoal/70 md:text-[14px]">{plant.note[lang]}</p>
                  <a
                    href={waLink(p.message(name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="enquire-btn mt-4"
                    aria-label={`${p.enquireAria} ${name}`}
                  >
                    <WhatsAppIcon size={15} />
                    {p.enquire}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        {filtered.length > INITIAL_COUNT && (
          <div className="mt-12 flex flex-col items-center gap-3">
            <p className="text-[13px] text-charcoal/60">
              {p.showing} {visible.length} {p.of} {filtered.length}
            </p>
            <button type="button" className="btn btn-outline" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded} aria-controls="plant-grid">
              {expanded ? p.showLess : `${p.showAll} (+${hiddenCount})`}
              <ChevronDown size={17} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}

        <p className="mt-10 max-w-[720px] text-[12px] leading-relaxed text-charcoal/55">{p.note}</p>

        {/* Not listed */}
        <Reveal className="mt-14 flex flex-col gap-6 border-t border-forest/15 pt-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-serif text-[26px] leading-tight text-forest md:text-[30px]">{p.askTitle}</p>
            <p className="mt-2 text-[15px] text-charcoal/70">{p.askText}</p>
          </div>
          <a href={waLink(p.askMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-forest shrink-0 self-start md:self-auto">
            <WhatsAppIcon size={18} />
            {p.askCta}
            <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
