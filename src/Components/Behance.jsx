import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Palette } from 'lucide-react';

const BEHANCE_PROFILE_URL = 'https://www.behance.net/evanroitabar1';

const caseStudies = [
  {
    id: 'ratzon',
    index: '01',
    title: 'Ratzon — Business Solution',
    category: 'Brand Identity · Business',
    summary:
      'Visual identity and business solution presentation featuring a bold geometric monogram mark paired with a deep electric-blue atmospheric direction.',
    img: '/assets/ratzon.jpg',
    imgClass: 'object-cover',
    stageClass: 'bg-[#070b1a]',
    url: 'https://www.behance.net/gallery/253812249/Ratzon-Business-Solution',
    displayUrl: 'behance.net/gallery/253812249/Ratzon-Business-Solution',
    tags: ['Brand Identity', 'Logo Design', 'Visual Direction'],
  },
  {
    id: 'channelsync',
    index: '02',
    title: 'ChannelSync',
    category: 'Brand Identity · Product',
    summary:
      'Logo mark and visual system design for ChannelSync, pairing modular sync-inspired geometry with clean, high-contrast modern wordmark typography.',
    img: '/assets/channelsync.png',
    imgClass: 'object-contain p-5',
    stageClass: 'bg-[#f4f4f6]',
    url: 'https://www.behance.net/gallery/245744613/ChannelSync',
    displayUrl: 'behance.net/gallery/245744613/ChannelSync',
    tags: ['Product Branding', 'Logo System', 'Typography'],
  },
  {
    id: 'karakoa',
    index: '03',
    title: 'Karakoa — Branding Guidelines',
    category: 'Branding Guidelines',
    summary:
      'Brand guidelines for Karakoa — "Stories That Cross Oceans" — uniting a nautical vessel monogram, compass emblem, and classic serif wordmark.',
    img: '/assets/karakoa.png',
    imgClass: 'object-contain p-5',
    stageClass: 'bg-white',
    url: 'https://www.behance.net/gallery/253218975/Karakoa-Branding-Guidelines',
    displayUrl: 'behance.net/gallery/253218975/Karakoa-Branding-Guidelines',
    tags: ['Brand Book', 'Identity Guidelines', 'Editorial Type'],
  },
];

export default function Behance() {
  const [activeId, setActiveId] = useState(caseStudies[0].id);

  const activeIndex = caseStudies.findIndex((item) => item.id === activeId);
  const activeStudy = caseStudies[activeIndex] ?? caseStudies[0];

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next = caseStudies[(activeIndex + 1) % caseStudies.length];
      setActiveId(next.id);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = caseStudies[(activeIndex - 1 + caseStudies.length) % caseStudies.length];
      setActiveId(prev.id);
    }
  };

  return (
    <section id="behance" className="py-14 border-b border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-8"
      >
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 mono-label">
              <span className="text-[var(--fg)]">06</span>
              <span className="w-4 h-px bg-[var(--border-strong)]" />
              <span>Behance Portfolio</span>
            </div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
              Brand identity & case studies
            </h2>
          </div>

          <a
            href={BEHANCE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-mono-secondary px-3 py-1.5 rounded-md text-[11px] font-mono group"
          >
            <Palette className="w-3 h-3 text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors" />
            <span>behance.net/evanroitabar1</span>
            <ArrowUpRight className="w-3 h-3 text-[var(--fg-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)] transition-all" />
          </a>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid md:grid-cols-12 border border-[var(--border)] rounded-lg overflow-hidden bg-[var(--bg-subtle)]">
          {/* Left Index Selector */}
          <div
            role="tablist"
            aria-label="Behance case studies"
            onKeyDown={handleKeyDown}
            className="md:col-span-5 border-b md:border-b-0 md:border-r border-[var(--border)] flex flex-col divide-y divide-[var(--border)]"
          >
            {caseStudies.map((study) => {
              const isActive = study.id === activeId;
              return (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveId(study.id)}
                  onFocus={() => setActiveId(study.id)}
                  onClick={() => setActiveId(study.id)}
                  className={`relative text-left px-4 py-4 flex-1 flex flex-col justify-center gap-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--bg-elevated)]'
                      : 'hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="behanceActiveRail"
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--fg)]"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  )}
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span
                      className={`tabular-nums ${
                        isActive ? 'text-[var(--fg)] font-semibold' : 'text-[var(--fg-muted)]'
                      }`}
                    >
                      {study.index}
                    </span>
                    <span className="uppercase tracking-[0.06em] text-[var(--fg-muted)] truncate">
                      {study.category}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[13.5px] tracking-[-0.01em] transition-colors ${
                        isActive ? 'font-semibold text-[var(--fg)]' : 'font-medium text-[var(--fg-secondary)]'
                      }`}
                    >
                      {study.title}
                    </span>
                    <ArrowUpRight
                      className={`w-3.5 h-3.5 shrink-0 transition-all ${
                        isActive
                          ? 'text-[var(--fg)] opacity-100 translate-x-0'
                          : 'text-[var(--fg-muted)] opacity-0 -translate-x-1'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Preview Stage */}
          <div className="md:col-span-7 flex flex-col bg-[var(--bg)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStudy.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col flex-1"
              >
                {/* Minimal URL Strip */}
                <div className="px-3.5 py-2 border-b border-[var(--border)] flex items-center justify-between gap-2 text-[10px] font-mono text-[var(--fg-muted)]">
                  <span className="truncate">{activeStudy.displayUrl}</span>
                  <span className="shrink-0 tabular-nums">
                    {activeStudy.index} / 0{caseStudies.length}
                  </span>
                </div>

                {/* Cover Artwork */}
                <a
                  href={activeStudy.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] flex items-center justify-center ${activeStudy.stageClass}`}
                >
                  <img
                    src={activeStudy.img}
                    alt={activeStudy.title}
                    className={`w-full h-full media-editorial group-hover:scale-[1.03] ${activeStudy.imgClass}`}
                  />
                </a>

                {/* Active Details */}
                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-[12.5px] leading-[1.65] text-[var(--fg-secondary)]">
                      {activeStudy.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeStudy.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--bg-subtle)] text-[10.5px] font-mono text-[var(--fg-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10.5px] font-mono text-[var(--fg-muted)]">
                      Hover or use ↑↓ keys to switch
                    </span>
                    <a
                      href={activeStudy.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-mono-primary px-3 py-1.5 rounded-md text-[11.5px] font-mono"
                    >
                      <span>View on Behance</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Quick-Scan Thumbnail Strip */}
        <div className="grid grid-cols-3 gap-3">
          {caseStudies.map((study) => {
            const isActive = study.id === activeId;
            return (
              <button
                key={study.id}
                type="button"
                onClick={() => setActiveId(study.id)}
                className={`group text-left rounded-md overflow-hidden border transition-all cursor-pointer ${
                  isActive
                    ? 'border-[var(--fg)] ring-1 ring-[var(--fg)]/15'
                    : 'border-[var(--border)] hover:border-[var(--border-strong)] opacity-75 hover:opacity-100'
                }`}
              >
                <div
                  className={`aspect-[16/9] w-full overflow-hidden flex items-center justify-center ${study.stageClass}`}
                >
                  <img
                    src={study.img}
                    alt={study.title}
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.04] ${
                      study.id === 'ratzon' ? 'object-cover' : 'object-contain p-2'
                    } ${isActive ? '' : 'grayscale-[0.45]'}`}
                  />
                </div>
                <div className="px-2.5 py-1.5 border-t border-[var(--border)] bg-[var(--bg-subtle)] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[var(--fg)] truncate">
                    {study.title.split(' — ')[0]}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--fg-muted)] tabular-nums shrink-0">
                    {study.index}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

