import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import Navbar from './Navbar';
import About from './About';
import Skills from './Skills';
import Certifications from './Certifications';
import Experience from './Experience';
import Work from './Work';
import Behance from './Behance';
import Gear from './Gear';
import Contact from './Contact';

const SECTION_IDS = [
  'overview',
  'about',
  'skills',
  'certifications',
  'experience',
  'work',
  'behance',
  'gear',
  'contact',
];

function getSectionFromPath(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean || clean === 'overview') return 'overview';
  if (clean === 'credentials') return 'certifications';
  if (SECTION_IDS.includes(clean)) return clean;
  return null;
}

function getPathForSection(sectionId) {
  return sectionId === 'overview' ? '/' : `/${sectionId}`;
}

export default function Front() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window !== 'undefined') {
      const fromPath = getSectionFromPath(window.location.pathname);
      if (fromPath) return fromPath;
      const fromHash = getSectionFromPath(window.location.hash.replace(/^#/, ''));
      if (fromHash) return fromHash;
    }
    return 'overview';
  });

  const isProgrammaticScrollRef = useRef(false);
  const scrollLockTimerRef = useRef(null);

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return true;
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      body.classList.add('dark');
      body.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      body.classList.remove('dark');
      body.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const scrollToSection = useCallback((sectionId, behavior = 'smooth') => {
    isProgrammaticScrollRef.current = true;
    if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);

    if (sectionId === 'overview') {
      window.scrollTo({ top: 0, behavior });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
      }
    }

    scrollLockTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, behavior === 'smooth' ? 700 : 120);
  }, []);

  const navigateToSection = useCallback(
    (sectionId, e) => {
      // Allow Ctrl/Cmd/Shift/middle-click to open link naturally in new tab
      if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) {
        return;
      }
      if (e) e.preventDefault();

      const targetId = SECTION_IDS.includes(sectionId) ? sectionId : 'overview';
      const nextPath = getPathForSection(targetId);

      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState(null, '', nextPath);
      }

      setActiveSection(targetId);
      setMobileMenuOpen(false);
      scrollToSection(targetId, 'smooth');
    },
    [scrollToSection]
  );

  // Sync initial route (direct visit to /gear, /about, or legacy /#gear) and back/forward navigation
  useEffect(() => {
    const initialHash = window.location.hash.replace(/^#/, '');
    const fromPath = getSectionFromPath(window.location.pathname);
    const fromHash = initialHash ? getSectionFromPath(initialHash) : null;
    const initialSection = fromHash || fromPath;

    if (initialSection && initialSection !== 'overview') {
      const cleanPath = getPathForSection(initialSection);
      if (window.location.pathname !== cleanPath || window.location.hash) {
        window.history.replaceState(null, '', cleanPath);
      }
      // Wait for first paint so layout heights are settled before jumping
      requestAnimationFrame(() => {
        scrollToSection(initialSection, 'auto');
      });
    } else if (window.location.hash) {
      window.history.replaceState(null, '', '/');
    }

    const handlePopState = () => {
      const section = getSectionFromPath(window.location.pathname) || 'overview';
      setActiveSection(section);
      scrollToSection(section, 'smooth');
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
    };
  }, [scrollToSection]);

  // Scroll-spy that also keeps the URL path clean and synced (no hash)
  useEffect(() => {
    let lastPath = window.location.pathname;

    const handleScroll = () => {
      if (isProgrammaticScrollRef.current) return;

      const scrollPosition = window.scrollY + 180;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      let current = 'overview';
      if (window.scrollY < 100) {
        current = 'overview';
      } else if (window.scrollY + windowHeight >= documentHeight - 60) {
        current = 'contact';
      } else {
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && scrollPosition >= el.offsetTop) {
            current = id;
          }
        }
      }

      setActiveSection(current);

      const desiredPath = getPathForSection(current);
      if (lastPath !== desiredPath || window.location.hash) {
        lastPath = desiredPath;
        window.history.replaceState(null, '', desiredPath);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { label: 'Years Experience', value: '1+' },
    { label: 'Apps & Projects', value: '15+' },
    { label: 'Based In', value: 'Lucena, PH' },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative bg-[var(--bg)] text-[var(--fg)] transition-colors duration-200">
        {/* Subtle Halftone Texture */}
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-halftone opacity-70 pointer-events-none z-0"
        />

        {/* Workspace Container */}
        <div className="relative z-10 max-w-[1040px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row">
          <Navbar
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            activeSection={activeSection}
            onNavigate={navigateToSection}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          {/* Main Curated Workspace Pane */}
          <main className="flex-1 min-w-0 pt-20 pb-12 lg:py-10 lg:pl-12">
            {/* ── 00 — Overview / Hero ── */}
            <section
              id="overview"
              className="pb-14 border-b border-[var(--border)]"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                {/* Micro Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 mono-label">
                    <span className="text-[var(--fg)]">00</span>
                    <span className="w-4 h-px bg-[var(--border-strong)]" />
                    <span>Overview</span>
                  </div>

                  <div className="inline-flex items-center gap-2 text-[11px] font-mono text-[var(--fg-secondary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Frontend Developer & UI/UX Engineer</span>
                  </div>
                </div>

                {/* Primary Profile Header */}
                <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-6">
                  <div className="space-y-3 max-w-[54ch]">
                    <h1 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.14] text-[var(--fg)]">
                      Evan Roi Tabar
                      <span className="block text-[var(--fg-secondary)] font-normal mt-1">
                        Crafting trustworthy & clean web applications.
                      </span>
                    </h1>

                    <p className="text-[13.5px] sm:text-[14px] leading-[1.68] text-[var(--fg-secondary)]">
                      Full-Stack JavaScript Engineer specializing in high-performance React.js & Node.js web applications. I bridge the gap between complex engineering and refined, pixel-accurate interface design.
                    </p>
                  </div>

                  <div className="shrink-0 group">
                    <div className="w-24 h-24 sm:w-[116px] sm:h-[116px] rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-subtle)]">
                      <img
                        src="/assets/profile.jpg"
                        alt="Evan Roi Tabar"
                        className="w-full h-full object-cover media-editorial group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-2 hidden sm:flex items-center gap-1 text-[10.5px] font-mono text-[var(--fg-muted)]">
                      <MapPin className="w-2.5 h-2.5" />
                      <span>Lucena City, PH</span>
                    </div>
                  </div>
                </div>

                {/* Compact Action Row */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href="/work"
                    onClick={(e) => navigateToSection('work', e)}
                    className="btn-mono-primary px-3.5 py-2 rounded-md text-[12px] font-medium"
                  >
                    <span>View projects</span>
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href="/contact"
                    onClick={(e) => navigateToSection('contact', e)}
                    className="btn-mono-secondary px-3.5 py-2 rounded-md text-[12px] font-medium"
                  >
                    <span>Get in touch</span>
                  </a>

                  <a
                    href="/resume/Evan_Roi_Tabar_ATS_Resume.pdf"
                    download="Evan_Roi_Tabar_ATS_Resume.pdf"
                    className="inline-flex items-center gap-1 px-2.5 py-2 text-[12px] font-mono text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors group"
                  >
                    <span>Download CV</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--fg-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)] transition-all" />
                  </a>
                </div>

                {/* Integrated Hairline Metrics Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border)] rounded-lg bg-[var(--bg-subtle)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] overflow-hidden">
                  {stats.map((stat) => (
                    <div key={stat.label} className="px-4 py-3">
                      <div className="text-[15px] font-semibold font-mono tabular-nums tracking-[-0.02em] text-[var(--fg)]">
                        {stat.value}
                      </div>
                      <div className="text-[10.5px] font-mono text-[var(--fg-muted)] mt-0.5">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* Remaining Curated Sections */}
            <About onNavigate={navigateToSection} />
            <Skills />
            <Certifications />
            <Experience />
            <Work />
            <Behance />
            <Gear />
            <Contact onNavigate={navigateToSection} />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
