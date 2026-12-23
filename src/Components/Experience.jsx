import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'UI/UX Engineer & Full-Stack Web Developer',
      company: 'Nerve Technologies',
      period: 'Aug 2025 — Present',
      logo: '/assets/nerve-logo.png',
      badge: 'Current Role',
      status: 'active',
      tech: ['React', 'Node.js', 'Tailwind CSS', 'Figma', 'UI/UX Systems'],
      tasks: [
        'Designed and developed responsive web applications and user interfaces for high-value client projects, significantly boosting usability and user engagement metrics.',
        'Collaborated directly with cross-functional engineering teams to ship web solutions aligned with business goals, web accessibility (WCAG) standards, and brand identity.',
        'Conducted usability testing sessions and executed frontend optimizations that improved page load performance and converted key user flows.',
      ],
    },
    {
      role: 'IT Monitoring Team Specialist (Intern)',
      company: 'Knowles Training Institute — Singapore',
      period: 'Mar 2025 — Jul 2025',
      logo: '/assets/knowles.png',
      badge: 'Overseas Singapore',
      status: 'completed',
      tech: ['IT Infrastructure', 'Technical Operations', 'Domain Systems', 'Live Monitoring'],
      tasks: [
        'Served on the core IT Support Team overseeing live virtual training infrastructure, attendance validation, participant engagement monitoring, and real-time technical incident logging.',
        'Coordinated session scheduling with international training departments to streamline operational workflow and training delivery efficiency.',
        'Assisted in complex, large-scale domain migrations across multiple national-level enterprise accounts with zero downtime.',
      ],
    },
    {
      role: 'Creative Production Assistant',
      company: 'Deal Flow Media',
      period: 'Apr 2026 — May 2026',
      logo: null,
      badge: 'Digital Media',
      status: 'completed',
      tech: ['Video Production', 'Content Strategy', 'Social Media Asset Design'],
      tasks: [
        'Supported the Social Media Manager in digital media asset production, including high-impact video editing, visual graphics creation, and multi-platform content scheduling.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-14 border-b border-[var(--border)]">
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
              <span className="text-[var(--fg)]">04</span>
              <span className="w-4 h-px bg-[var(--border-strong)]" />
              <span>Experience</span>
            </div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
              Work history
            </h2>
          </div>
          <p className="text-[11.5px] font-mono text-[var(--fg-muted)]">
            Chronological timeline · 3 roles
          </p>
        </div>

        {/* Hairline Timeline Rows */}
        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {experiences.map((exp) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="group py-7 grid sm:grid-cols-12 gap-4 sm:gap-6 items-start"
            >
              {/* Left Date & Status Column */}
              <div className="sm:col-span-3 space-y-1.5 pt-0.5">
                <div className="text-[11.5px] font-mono tabular-nums text-[var(--fg-secondary)]">
                  {exp.period}
                </div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--bg-subtle)] text-[10px] font-mono text-[var(--fg-muted)]">
                  {exp.status === 'active' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  )}
                  <span>{exp.badge}</span>
                </div>
              </div>

              {/* Right Details Column */}
              <div className="sm:col-span-9 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-white border border-black/10 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    {exp.logo ? (
                      <img
                        src={exp.logo}
                        alt={exp.company}
                        className="w-full h-full object-contain icon-mono"
                      />
                    ) : (
                      <Building2 className="w-4 h-4 text-neutral-700" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--fg)] leading-snug">
                      {exp.role}
                    </h3>
                    <p className="text-[12px] font-mono text-[var(--fg-secondary)]">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 text-[13px] leading-[1.65] text-[var(--fg-secondary)]">
                  {exp.tasks.map((task) => (
                    <li key={task} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] w-1 h-1 rounded-full bg-[var(--fg-muted)] shrink-0"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--bg-subtle)] text-[10.5px] font-mono text-[var(--fg-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
