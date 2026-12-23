import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Figma, Github, Globe } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Modimal — E-Commerce Fashion Platform',
    category: 'Production SaaS',
    filterGroup: 'Web Apps',
    desc: 'A modern, high-conversion e-commerce platform for contemporary fashion. Features seamless product catalogs, cart management, responsive visual design, and optimized page speed.',
    img: '/assets/modimal.png',
    imgClass: 'object-cover',
    stageClass: 'bg-[var(--bg-elevated)]',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Figma', 'Vite'],
    link: 'https://modimalclothing.vercel.app/',
    ctaLabel: 'Live platform',
    linkType: 'web',
    github: 'https://github.com/printevan11',
    featured: true,
  },
  {
    id: 2,
    title: 'Pet-Grooming Platform & Service Hub',
    category: 'Web Application',
    filterGroup: 'Web Apps',
    desc: 'A sleek service booking web application for pet grooming services. Built with automated appointment schedules, interactive service tier selections, and responsive mobile UX.',
    img: '/assets/pet.png',
    imgClass: 'object-cover',
    stageClass: 'bg-[var(--bg-elevated)]',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Figma', 'Vite'],
    link: 'https://petgroomingwebsite.vercel.app/',
    ctaLabel: 'Live platform',
    linkType: 'web',
    github: 'https://github.com/printevan11',
    featured: true,
  },
  {
    id: 3,
    title: 'Tabernacle — Worship Management Tool',
    category: 'Web Application',
    filterGroup: 'Web Apps',
    desc: 'A specialized digital platform designed for worship leaders and music teams to organize setlists, lyrics, chords, and live service schedules in real-time.',
    img: '/assets/tabernacle-v2.png',
    imgClass: 'object-cover object-left-top',
    stageClass: 'bg-[#0a0a0a]',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    link: 'https://tabernacle-v1.vercel.app/',
    ctaLabel: 'Live platform',
    linkType: 'web',
    github: 'https://github.com/printevan11',
    featured: true,
  },
  {
    id: 4,
    title: 'TTM — Water Quality Monitoring UI',
    category: 'UI/UX Design',
    filterGroup: 'UI/UX',
    desc: 'An Android-based application designed to monitor and manage key aspects of water quality and personnel oversight in real-time. Built around four core features: parameter monitoring, turbidity detection, daily reporting, and personnel management for water treatment facilities, environmental agencies, and industrial operations.',
    img: '/assets/ttm.png',
    imgClass: 'object-contain p-5',
    stageClass: 'bg-white',
    tags: ['Figma', 'Android UI', 'Real-Time Monitoring', 'Water Quality', 'Prototype'],
    link: 'https://www.figma.com/design/frX82xw8ZgqNAAV9Lf2HWa/TTM?node-id=0-1&p=f&t=inceIaffgScHTBc5-0',
    ctaLabel: 'Open Figma',
    linkType: 'figma',
    github: null,
    featured: false,
  },
  {
    id: 5,
    title: 'Ant Relic — Relic-Inspired E-Commerce UI',
    category: 'UI/UX Design',
    filterGroup: 'UI/UX',
    desc: 'An e-commerce app using Ant Design components styled with a clean, modern Relic-inspired theme. Features a grid-based layout with soft colors, rounded corners, and subtle shadows, responsive product cards with filtering, detailed product pages with carousels and tabs, a multi-step validated checkout flow, and a user dashboard for order history, wishlists, and settings.',
    img: '/assets/ant-relic.png',
    imgClass: 'object-contain p-6',
    stageClass: 'bg-white',
    tags: ['Figma', 'Ant Design', 'E-Commerce UI', 'Design System', 'Responsive'],
    link: 'https://www.figma.com/design/o8aiamosS7EvdSHSX70jAo/WEB-E--Commerce?node-id=0-1&p=f&t=EiHK2cGU7zGt5j2W-0',
    ctaLabel: 'Open Figma',
    linkType: 'figma',
    github: null,
    featured: false,
  },
  {
    id: 6,
    title: 'AR Body Map — Anatomy Capstone Prototype',
    category: 'UI/UX Design',
    filterGroup: 'UI/UX',
    desc: 'A 2nd-year System Analysis and Design (SAD) capstone proposal featuring an augmented-reality body mapping scanner paired with interactive learning games. Prototyped in Figma to make human anatomy exploration approachable through guided visual scanning and gamified study modules.',
    img: '/assets/ar-body-map.png',
    imgClass: 'object-contain p-2',
    stageClass: 'bg-[#46aec8]',
    tags: ['Figma', 'SAD Capstone', 'AR Concept', 'Mobile Prototype', 'UX Research'],
    link: 'https://www.figma.com/design/t4C2u3eXJedzXnvEjpDpKQ/SAD-PROTOTYPE?node-id=0-1&p=f&t=vNHG8QDZuN4PoARW-0',
    ctaLabel: 'Open Figma',
    linkType: 'figma',
    github: null,
    featured: false,
  },
  {
    id: 7,
    title: 'TRAVERSE — ITSC 2024 Visual & Event Graphics',
    category: 'Graphic Design',
    filterGroup: 'Graphics',
    desc: 'Visual identity and promotional graphic suite created for ITSC 2024: TRAVERSE — "Navigating the IT Landscape for Discovery, Unleash Potentials, Collaborations, and Competition." Produced during my term as an officer of the SYNTAX organization, spanning event banners, publicity materials, and cohesive digital campaign assets.',
    img: '/assets/traverse.png',
    imgClass: 'object-cover',
    stageClass: 'bg-[#0b1026]',
    tags: ['Figma', 'Graphic Design', 'Event Branding', 'SYNTAX Officer', 'Social Assets'],
    link: 'https://www.figma.com/design/d7RVlSvFNG04XTRBEhzJbB/ITSC-2024?node-id=0-1&p=f&t=VdizMqbvIPy9cUh8-0',
    ctaLabel: 'Open Figma',
    linkType: 'figma',
    github: null,
    featured: false,
  },
  {
    id: 8,
    title: 'NailCheck — AI Fingernail Abnormality Detection',
    category: 'Mobile & Health Tech',
    filterGroup: 'Systems',
    desc: 'An Android mobile application utilizing CNN machine learning algorithms for detecting fingernail abnormalities through digital image processing and diagnostic analysis.',
    img: '/assets/nail.jpg',
    imgClass: 'object-cover',
    stageClass: 'bg-[var(--bg-elevated)]',
    tags: ['React Native', 'CNN Algorithm', 'Python', 'Image Processing', 'Mobile'],
    link: 'https://drive.google.com/file/d/1gfOZRB9-rfD-cX_ydSWPZ6m1KNoJSHhX/view',
    ctaLabel: 'Live preview',
    linkType: 'web',
    github: 'https://github.com/printevan11',
    featured: false,
  },
  {
    id: 9,
    title: 'MDRRMO Incident Reporting & Tracking System',
    category: 'Enterprise System',
    filterGroup: 'Systems',
    desc: 'Real-time emergency incident reporting system for MDRRMO Sariaya, enabling rapid dispatch management, status tracking, and centralized emergency logs.',
    img: '/assets/mddrmo.png',
    imgClass: 'object-cover',
    stageClass: 'bg-[var(--bg-elevated)]',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    link: 'https://incident-report-system.vercel.app/',
    ctaLabel: 'Live platform',
    linkType: 'web',
    github: 'https://github.com/printevan11',
    featured: false,
  },
];

const filters = ['All', 'Web Apps', 'UI/UX', 'Graphics', 'Systems'];

function formatDisplayUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('figma.com')) {
      const parts = parsed.pathname.split('/').filter(Boolean);
      const fileName = parts[2] ? decodeURIComponent(parts[2]).replace(/-/g, ' ') : 'design';
      return `figma.com / ${fileName}`;
    }
    const path = parsed.pathname === '/' ? '' : parsed.pathname;
    return `${parsed.hostname}${path}`;
  } catch {
    return url.replace(/^https?:\/\//, '');
  }
}

export default function Work() {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const visibleProjects =
    selectedFilter === 'All'
      ? projects
      : projects.filter((p) => p.filterGroup === selectedFilter);

  return (
    <section id="work" className="py-14 border-b border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-8"
      >
        {/* Section Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 mono-label">
                <span className="text-[var(--fg)]">05</span>
                <span className="w-4 h-px bg-[var(--border-strong)]" />
                <span>Selected Work</span>
              </div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
                Projects, UI prototypes & builds
              </h2>
            </div>
            <p className="text-[11.5px] font-mono text-[var(--fg-muted)] tabular-nums">
              {visibleProjects.length} of {projects.length} shown
            </p>
          </div>

          {/* Minimal Underline Filter Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto border-b border-[var(--border)]">
            {filters.map((filter) => {
              const isActive = selectedFilter === filter;
              const count =
                filter === 'All'
                  ? projects.length
                  : projects.filter((p) => p.filterGroup === filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`relative px-2.5 py-2 text-[11.5px] font-mono whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[var(--fg)] font-medium'
                      : 'text-[var(--fg-muted)] hover:text-[var(--fg-secondary)]'
                  }`}
                >
                  <span>{filter}</span>
                  <span className="ml-1 text-[10px] opacity-60 tabular-nums">{count}</span>
                  {isActive && (
                    <motion.span
                      layoutId="workFilterUnderline"
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[var(--fg)]"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Project Rows */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] transition-colors overflow-hidden grid md:grid-cols-12"
              >
                {/* Minimal Preview Frame */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="md:col-span-5 flex flex-col border-b md:border-b-0 md:border-r border-[var(--border)] bg-[var(--bg)]"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <div className="px-3 py-1.5 border-b border-[var(--border)] flex items-center gap-1.5 text-[10px] font-mono text-[var(--fg-muted)]">
                    {project.linkType === 'figma' ? (
                      <Figma className="w-2.5 h-2.5 shrink-0 opacity-70" />
                    ) : (
                      <Globe className="w-2.5 h-2.5 shrink-0 opacity-70" />
                    )}
                    <span className="truncate">{formatDisplayUrl(project.link)}</span>
                  </div>
                  <div
                    className={`aspect-[16/10] w-full overflow-hidden flex-1 flex items-center justify-center ${project.stageClass}`}
                  >
                    <img
                      src={project.img}
                      alt={project.title}
                      className={`w-full h-full media-editorial group-hover:scale-[1.03] ${project.imgClass}`}
                    />
                  </div>
                </a>

                {/* Details Column */}
                <div className="md:col-span-7 p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono">
                      <span className="text-[var(--fg-muted)] uppercase tracking-[0.06em]">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-secondary)] uppercase tracking-[0.05em]">
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--fg)] leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-[12.5px] leading-[1.65] text-[var(--fg-secondary)]">
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--bg)] text-[10.5px] font-mono text-[var(--fg-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Compact Action Links */}
                  <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center gap-2.5">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-mono-primary px-3 py-1.5 rounded-md text-[11.5px] font-mono"
                    >
                      {project.linkType === 'figma' && <Figma className="w-3 h-3" />}
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-mono-secondary px-2.5 py-1.5 rounded-md text-[11.5px] font-mono"
                        title="View Source Code"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
