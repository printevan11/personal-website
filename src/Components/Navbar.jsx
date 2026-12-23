import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon,
  MapPin,
  FileDown,
  Github,
  Figma,
  Palette,
} from 'lucide-react';

function FacebookIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const navLinks = [
  { id: 'overview', index: '00', name: 'Overview', href: '/' },
  { id: 'about', index: '01', name: 'About', href: '/about' },
  { id: 'skills', index: '02', name: 'Skills', href: '/skills' },
  { id: 'certifications', index: '03', name: 'Credentials', href: '/certifications' },
  { id: 'experience', index: '04', name: 'Experience', href: '/experience' },
  { id: 'work', index: '05', name: 'Work', href: '/work' },
  { id: 'behance', index: '06', name: 'Behance', href: '/behance' },
  { id: 'gear', index: '07', name: 'Gear', href: '/gear' },
  { id: 'contact', index: '08', name: 'Contact', href: '/contact' },
];

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/printevan11', Icon: Github },
  { name: 'Behance', url: 'https://www.behance.net/evanroitabar1', Icon: Palette },
  { name: 'Facebook', url: 'https://facebook.com', Icon: FacebookIcon },
  { name: 'Figma', url: 'https://figma.com', Icon: Figma },
];

export default function Navbar({
  mobileMenuOpen,
  setMobileMenuOpen,
  activeSection,
  onNavigate,
  darkMode,
  setDarkMode,
}) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  return (
    <>
      {/* ── Desktop Sticky Workspace Sidebar ── */}
      <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:w-[228px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen py-10 pr-7 border-r border-[var(--border)] select-none">
        <div className="space-y-8">
          {/* Identity Block */}
          <a
            href="/"
            onClick={(e) => onNavigate?.('overview', e)}
            className="block group space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-[var(--border)] shrink-0 bg-[var(--bg-subtle)]">
                <img
                  src="/assets/profile.jpg"
                  alt="Evan Roi Tabar"
                  className="w-full h-full object-cover icon-mono"
                />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold tracking-[-0.01em] text-[var(--fg)] truncate group-hover:opacity-80 transition-opacity">
                  Evan Roi Tabar
                </div>
                <div className="text-[11px] font-mono text-[var(--fg-muted)] truncate">
                  Frontend & UI/UX
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-1 text-[11px] font-mono text-[var(--fg-muted)]">
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-[var(--fg-secondary)]">Available for Q3/Q4</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 shrink-0 opacity-70" />
                <span>Lucena City, PH</span>
              </div>
            </div>
          </a>

          {/* Navigation Index */}
          <nav aria-label="Primary navigation" className="space-y-0.5">
            <div className="mono-label px-2.5 pb-2">Index</div>
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => onNavigate?.(link.id, e)}
                  className={`relative flex items-center justify-between px-2.5 py-1.5 rounded-md text-[12.5px] transition-colors ${
                    isActive
                      ? 'text-[var(--fg)] font-medium'
                      : 'text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebarActiveNav"
                      className="absolute inset-0 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)]"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    <span
                      className={`font-mono text-[10px] tabular-nums transition-colors ${
                        isActive ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]'
                      }`}
                    >
                      {link.index}
                    </span>
                    <span>{link.name}</span>
                  </span>
                  {isActive && (
                    <span className="relative z-10 w-1 h-1 rounded-full bg-[var(--fg)]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Workspace Utilities */}
        <div className="space-y-4">
          {/* Reading Progress Hairline */}
          <div className="space-y-1.5 px-1">
            <div className="flex items-center justify-between text-[10px] font-mono text-[var(--fg-muted)] tabular-nums">
              <span>scroll</span>
              <span>{Math.round(scrollProgress)}%</span>
            </div>
            <div className="h-[1px] w-full bg-[var(--border)] overflow-hidden">
              <div
                className="h-full bg-[var(--fg)] transition-[width] duration-150 ease-out"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          </div>

          {/* Download CV */}
          <a
            href="/resume/Evan_Roi_Tabar_ATS_Resume.pdf"
            download="Evan_Roi_Tabar_ATS_Resume.pdf"
            className="btn-mono-secondary w-full py-1.5 px-2.5 rounded-md text-[11.5px] font-mono justify-between group"
          >
            <span className="flex items-center gap-1.5">
              <FileDown className="w-3.5 h-3.5 text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors" />
              <span>Resume / CV</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--fg-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)] transition-all" />
          </a>

          {/* Socials + Theme Switch */}
          <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
            <div className="flex items-center gap-1">
              {socialLinks.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={name}
                  aria-label={name}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)] border border-transparent hover:border-[var(--border)] transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="inline-flex items-center gap-1.5 h-7 px-2 rounded-md text-[10.5px] font-mono text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)] border border-[var(--border)] transition-colors cursor-pointer"
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
              <span>{darkMode ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ── Mobile / Tablet Minimal Top Header ── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md">
        <div className="h-14 px-5 flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => onNavigate?.('overview', e)}
            className="flex items-center gap-2.5"
          >
            <div className="w-7 h-7 rounded-md overflow-hidden border border-[var(--border)] shrink-0">
              <img
                src="/assets/profile.jpg"
                alt="Evan Roi Tabar"
                className="w-full h-full object-cover icon-mono"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold tracking-[-0.01em] text-[var(--fg)]">
                Evan Roi Tabar
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Available for Q3/Q4" />
            </div>
          </a>

          <div className="flex items-center gap-1.5">
            <a
              href="/resume/Evan_Roi_Tabar_ATS_Resume.pdf"
              download="Evan_Roi_Tabar_ATS_Resume.pdf"
              aria-label="Download CV"
              className="h-8 px-2.5 rounded-md border border-[var(--border)] text-[11px] font-mono text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)] inline-flex items-center gap-1 transition-colors"
            >
              <span>CV</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="w-8 h-8 rounded-md border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)] flex items-center justify-center transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-8 h-8 rounded-md border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)] flex items-center justify-center transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress */}
        <div className="h-[1px] w-full bg-transparent">
          <div
            className="h-full bg-[var(--fg)] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 space-y-4"
            >
              <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-0.5">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => {
                        setMobileMenuOpen(false);
                        onNavigate?.(link.id, e);
                      }}
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-[13px] transition-colors ${
                        isActive
                          ? 'bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--fg)] font-medium'
                          : 'text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-[var(--fg-muted)] tabular-nums">
                          {link.index}
                        </span>
                        <span>{link.name}</span>
                      </span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[var(--fg)]" />}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {socialLinks.map(({ name, url, Icon }) => (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="w-8 h-8 rounded-md flex items-center justify-center text-[var(--fg-secondary)] hover:text-[var(--fg)] border border-[var(--border)]"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
                <span className="text-[11px] font-mono text-[var(--fg-muted)]">
                  Lucena City, PH
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
