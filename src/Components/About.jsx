import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function About() {
  const highlights = [
    { index: '01', title: 'B.S. Information Technology', subtitle: 'CSTC Sariaya, Quezon' },
    { index: '02', title: 'Full-Stack Web Developer', subtitle: 'React, Node, Express, SQL/Mongo' },
    { index: '03', title: 'UI/UX Engineer', subtitle: 'Figma to Pixel-Perfect Code' },
    { index: '04', title: 'IT Support & Systems', subtitle: 'Overseas Singapore Internship' },
  ];

  return (
    <section id="about" className="py-14 border-b border-[var(--border)]">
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
              <span className="text-[var(--fg)]">01</span>
              <span className="w-4 h-px bg-[var(--border-strong)]" />
              <span>About</span>
            </div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
              Background & engineering philosophy
            </h2>
          </div>
          <p className="text-[11.5px] font-mono text-[var(--fg-muted)]">
            Aesthetic precision × full-stack execution
          </p>
        </div>

        {/* Bio + Portrait Row */}
        <div className="grid md:grid-cols-12 gap-7 items-start">
          {/* Compact Editorial Portrait */}
          <div className="md:col-span-4 group">
            <div className="aspect-[4/4] rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--bg-subtle)]">
              <img
                src="/assets/profile-1.jpg"
                alt="Evan Roi Tabar"
                className="w-full h-full object-cover media-editorial group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-[var(--fg-muted)]">
              <span>Lucena City, Philippines</span>
              <span className="inline-flex items-center gap-1.5 text-[var(--fg-secondary)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Active
              </span>
            </div>
          </div>

          {/* Bio Prose */}
          <div className="md:col-span-8 space-y-5">
            <div className="space-y-3.5 text-[13.5px] leading-[1.7] text-[var(--fg-secondary)] max-w-[60ch]">
              <p>
                I'm a{' '}
                <strong className="font-medium text-[var(--fg)]">
                  UI/UX Engineer and Web Developer
                </strong>{' '}
                with professional experience crafting responsive, user-centered web applications. I graduated with a{' '}
                <strong className="font-medium text-[var(--fg)]">
                  Bachelor of Science in Information Technology
                </strong>{' '}
                from CSTC Sariaya, Quezon.
              </p>
              <p>
                A major milestone in my early career was completing an international internship in{' '}
                <strong className="font-medium text-[var(--fg)]">
                  Singapore as part of an IT Monitoring Team
                </strong>{' '}
                at Knowles Training Institute, where I handled large-scale account infrastructure and virtual session delivery.
              </p>
              <p>
                I thrive on turning abstract concepts into high-converting digital products by pairing reliable frontend state management with calm, structured interface design.
              </p>
            </div>

            {/* Inline Callout Link */}
            <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="text-[var(--fg-muted)]">
                Ready for new projects & collaborations
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[var(--fg)] hover:opacity-75 transition-opacity group"
              >
                <span>Let's talk</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Hairline 2×2 Highlights Matrix */}
        <div className="grid sm:grid-cols-2 border border-[var(--border)] rounded-lg bg-[var(--bg-subtle)] overflow-hidden">
          {highlights.map((item, idx) => (
            <div
              key={item.title}
              className={`px-4 py-3.5 flex items-baseline gap-3.5 border-[var(--border)] ${
                idx < 2 ? 'border-b' : ''
              } ${
                idx === 2 ? 'border-b sm:border-b-0' : ''
              } ${
                idx % 2 === 1 ? 'sm:border-l' : ''
              }`}
            >
              <span className="font-mono text-[10px] text-[var(--fg-muted)] tabular-nums shrink-0">
                {item.index}
              </span>
              <div className="min-w-0">
                <h3 className="text-[13px] font-medium text-[var(--fg)] tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="text-[11.5px] font-mono text-[var(--fg-muted)] mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
