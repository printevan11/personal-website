import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles, Sun, Moon } from 'lucide-react';

export default function Navbar({ mobileMenuOpen, setMobileMenuOpen, activeSection, darkMode, setDarkMode }) {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Experience', href: '#experience' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 py-4 transition-all duration-300">
      <nav className="max-w-6xl mx-auto glass-nav rounded-2xl px-5 py-3 flex items-center justify-between shadow-lg">
        {/* Brand Logo & Status */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/20 group-hover:border-blue-500/40 transition-all duration-300 shadow-sm">
            <span className="text-base font-black tracking-wider text-blue-600 dark:text-blue-400 group-hover:text-blue-500 transition-colors font-mono">
              &lt;ERT /&gt;
            </span>
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-xs font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors font-sans">
              Evan Roi Tabar
            </span>
            <span className="text-[10px] text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-mono font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              Available for Q3/Q4
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 p-1.5 rounded-xl bg-slate-200/50 dark:bg-blue-500/10 border border-slate-300/40 dark:border-blue-500/15">
          {navLinks.map((link) => {
            const sectionId = link.name.toLowerCase();
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 text-xs font-semibold transition-colors rounded-lg font-sans ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavbarSection"
                    className="absolute inset-0 bg-blue-600/10 dark:bg-blue-500/25 border border-blue-500/30 rounded-lg shadow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {link.name}
                </span>
              </a>
            );
          })}
        </div>

        {/* Desktop CTA, CV Download & Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl bg-slate-200/70 hover:bg-slate-300/70 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 border border-slate-300 dark:border-blue-500/20 text-slate-800 dark:text-blue-400 transition-all duration-300 flex items-center justify-center hover:scale-105 shadow-sm"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400 transition-transform hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-blue-600 transition-transform hover:-rotate-12" />
            )}
          </button>

          <a
            href="/resume/TABAR-EVANROI_CV.pdf"
            download="TABAR-EVANROI_CV.pdf"
            className="group relative inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all duration-300 shadow-md shadow-blue-600/25 hover:shadow-blue-600/40 hover:-translate-y-0.5 font-mono"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-200 group-hover:rotate-12 transition-transform" />
            <span>Download CV</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        </div>

        {/* Mobile Toggle & Theme Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 border border-slate-300 dark:border-blue-500/20 text-slate-800 dark:text-blue-400"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-blue-600" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 border border-slate-300 dark:border-blue-500/20 text-slate-800 dark:text-blue-400 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 max-w-6xl mx-auto glass-card rounded-2xl p-5 border border-slate-200 dark:border-blue-500/20 shadow-2xl space-y-4 font-sans"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const sectionId = link.name.toLowerCase();
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-blue-500/15 text-blue-600 dark:text-blue-300 border border-blue-500/30'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />}
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-blue-500/10 flex flex-col gap-3">
              <a
                href="/resume/TABAR-EVANROI_CV.pdf"
                download="TABAR-EVANROI_CV.pdf"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-600/30 transition-all font-mono"
              >
                <Sparkles className="w-4 h-4" />
                <span>Download Resume / CV</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}