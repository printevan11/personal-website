import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowDown, Sparkles, ArrowRight, Code2, Layers, Cpu, Globe } from 'lucide-react';
import Navbar from './Navbar';
import About from './About';
import Skills from './Skills';
import Certifications from './Certifications';
import Experience from './Experience';
import Work from './Work';
import Contact from './Contact';

export default function Front() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  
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

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'certifications', 'experience', 'work', 'contact'];
      const scrollPosition = window.scrollY + 200;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (window.scrollY + windowHeight >= documentHeight - 100) {
        setActiveSection('contact');
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/printevan11', img: '/assets/github.png' },
    { name: 'Facebook', url: 'https://facebook.com', img: '/assets/facebook.webp' },
    { name: 'Figma', url: 'https://figma.com', img: '/assets/figma-1.png' },
  ];

  const stats = [
    { label: 'Years Experience', value: '1+' },
    { label: 'Apps & Projects', value: '15+' },
    { label: 'Client Satisfaction', value: '100%' },
  ];

  return (
    <div className="min-h-screen font-sans relative overflow-x-hidden transition-colors duration-300">
      {/* Background Ambient Glows & Grid */}
      <div className="fixed inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0" />
      <div className="glow-orb-indigo top-[-100px] left-1/2 -translate-x-1/2 z-0" />
      <div className="glow-orb-purple top-[400px] right-[-100px] z-0" />

      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeSection={activeSection}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center pt-32 pb-20 px-6 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          {/* Left Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 backdrop-blur-md shadow-sm font-mono">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-pulse" />
              <span className="text-xs font-bold tracking-wide text-blue-700 dark:text-blue-300">
                Frontend Developer & UI/UX Engineer
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1] font-sans">
                Hi, I'm <span className="text-gradient-primary">Evan</span> 👋
                <br />
                Crafting Trustworthy & Clean Web Apps
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl font-normal font-sans">
                Full-Stack JavaScript Engineer specializing in high-performance React.js & Node.js web applications. I bridge the gap between complex engineering and beautiful pixel-perfect design.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 font-sans">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View Portfolio Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold glass-card text-slate-800 dark:text-white rounded-xl backdrop-blur-md transition-all hover:border-blue-500/40 hover:scale-[1.02]"
              >
                <span>Get In Touch</span>
              </a>
            </div>

            {/* Location & Socials */}
            <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-slate-300/60 dark:border-blue-500/10">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 glass-card px-3.5 py-2 rounded-xl border border-blue-500/20 font-mono shadow-sm">
                <MapPin size={14} className="text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Lucena City, Philippines</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold font-mono">Connect:</span>
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg glass-card border border-blue-500/10 flex items-center justify-center opacity-85 hover:opacity-100 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 shadow-sm"
                    title={social.name}
                  >
                    <img src={social.img} alt={social.name} className="w-4 h-4 object-contain" />
                  </a>
                ))}
              </div>
            </div>

            {/* SaaS Metrics Stats Bar */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              {stats.map((stat, idx) => (
                <div key={idx} className="glass-card rounded-xl p-4 border border-blue-500/10 text-center">
                  <div className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400 tracking-tight font-mono">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mt-0.5 font-sans">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="hidden md:flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-2 font-mono"
            >
              <span>Explore further</span>
              <motion.div animate={{ y: [0, 4, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <ArrowDown size={14} className="text-blue-600 dark:text-blue-400" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Hero Column - Photo & Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Glowing Backdrop Circle */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl transform rotate-6 scale-95" />

            <div className="relative w-full max-w-xs sm:max-w-sm aspect-[4/5] rounded-3xl p-3 glass-card border border-blue-500/20 shadow-2xl overflow-hidden group">
              <div className="w-full h-full rounded-2xl overflow-hidden relative">
                <img
                  src="/assets/profile.jpg"
                  alt="Evan Roi Tabar"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                {/* Dark Backdrop Glass Overlay Badge over photo */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/85 border border-white/20 backdrop-blur-md flex items-center justify-between shadow-lg shadow-black/40">
                  <div>
                    <h3 className="text-xs font-bold font-sans text-white">Evan Roi Tabar</h3>
                    <p className="text-[10px] text-blue-300 font-mono font-medium">UI/UX & Web Developer</p>
                  </div>
                  <div className="px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-bold text-emerald-400 font-mono flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online
                  </div>
                </div>
              </div>

              {/* Floating Pill Badges */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -right-3 glass-card px-3 py-1.5 rounded-xl border border-blue-500/30 shadow-xl flex items-center gap-2 font-mono text-slate-900 dark:text-white"
              >
                <Code2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span className="text-[11px] font-bold">React 19</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-1/2 -left-4 glass-card px-3 py-1.5 rounded-xl border border-blue-500/30 shadow-xl flex items-center gap-2 font-mono text-slate-900 dark:text-white"
              >
                <Layers className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                <span className="text-[11px] font-bold">Tailwind CSS</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-3 -right-2 glass-card px-3 py-1.5 rounded-xl border border-blue-500/30 shadow-xl flex items-center gap-2 font-mono text-slate-900 dark:text-white"
              >
                <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span className="text-[11px] font-bold">Node.js</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="relative z-10 space-y-12">
        <About />
        <Skills />
        <Certifications />
        <Experience />
        <Work />
        <Contact />
      </main>
    </div>
  );
}