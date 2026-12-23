import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  const certs = [
    {
      title: 'Knowles Training Institute Internship',
      issuer: 'Knowles Singapore',
      date: '2025',
      image: '/assets/cert1.jpg',
      badge: 'International',
      description: 'Overseas IT monitoring & virtual training operational support certification.',
    },
    {
      title: 'UI Interface Design - TESDA',
      issuer: 'TESDA Government',
      date: '2025',
      image: '/assets/cert2.jpg',
      badge: 'UI/UX Design',
      description: 'National certification in User Interface & Experience principles.',
    },
    {
      title: 'Introduction to Java',
      issuer: 'SoloLearn Academy',
      date: '2024',
      image: '/assets/cert3.jpg',
      badge: 'Programming',
      description: 'Core Object-Oriented Programming and Java algorithms.',
    },
    {
      title: 'Introduction to HTML & Web',
      issuer: 'SoloLearn Academy',
      date: '2024',
      image: '/assets/cert4.jpg',
      badge: 'Frontend',
      description: 'Semantic HTML5 structure and web standards.',
    },
  ];

  useEffect(() => {
    if (!activeCert) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCert]);

  return (
    <section id="certifications" className="py-14 border-b border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-8"
      >
        {/* Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 mono-label">
              <span className="text-[var(--fg)]">03</span>
              <span className="w-4 h-px bg-[var(--border-strong)]" />
              <span>Credentials</span>
            </div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
              Verified certifications
            </h2>
          </div>
          <p className="text-[11.5px] font-mono text-[var(--fg-muted)]">
            Click any entry to inspect
          </p>
        </div>

        {/* Compact 2×2 Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {certs.map((cert) => (
            <button
              key={cert.title}
              type="button"
              onClick={() => setActiveCert(cert)}
              className="group text-left rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] transition-colors overflow-hidden flex flex-col cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-elevated)] relative">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover media-editorial group-hover:scale-[1.03]"
                />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[var(--bg)]/90 border border-[var(--border)] text-[10px] font-mono uppercase tracking-[0.05em] text-[var(--fg)] backdrop-blur-sm">
                  {cert.badge}
                </span>
              </div>

              {/* Meta & Copy */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3 w-full">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--fg-muted)]">
                    <span className="truncate">{cert.issuer}</span>
                    <span className="tabular-nums shrink-0">{cert.date}</span>
                  </div>
                  <h3 className="text-[13.5px] font-medium tracking-[-0.01em] text-[var(--fg)] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-[12px] text-[var(--fg-secondary)] leading-relaxed line-clamp-2">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors">
                  <span>Inspect credential</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Minimalist Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.97, opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-5 py-3.5 border-b border-[var(--border)] flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--fg)] truncate">
                    {activeCert.title}
                  </h3>
                  <p className="text-[11px] font-mono text-[var(--fg-muted)] mt-0.5">
                    {activeCert.issuer} · {activeCert.date} · {activeCert.badge}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close preview"
                  className="w-7 h-7 rounded-md border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Image Body */}
              <div className="p-4 bg-[var(--bg-subtle)]">
                <div className="rounded-lg overflow-hidden border border-[var(--border)] bg-black max-h-[68vh] flex items-center justify-center">
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="w-full h-full max-h-[68vh] object-contain"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-5 py-3 border-t border-[var(--border)] flex items-center justify-between gap-4">
                <p className="text-[12px] text-[var(--fg-secondary)] truncate">
                  {activeCert.description}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="btn-mono-secondary px-3 py-1.5 rounded-md text-[11px] font-mono shrink-0 cursor-pointer"
                >
                  Close · Esc
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
