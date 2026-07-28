import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles, Layers, ArrowUpRight, Monitor } from 'lucide-react';

export default function Work() {
  const projects = [
    {
      id: 1,
      title: 'Modimal — E-Commerce Fashion Platform',
      category: 'Production SaaS',
      desc: 'A modern, high-conversion e-commerce platform for contemporary fashion. Features seamless product catalogs, cart management, responsive visual design, and optimized page speed.',
      img: '/assets/modimal.png',
      tags: ['React', 'JavaScript', 'Tailwind CSS', 'Figma', 'Vite'],
      link: 'https://modimalclothing.vercel.app/',
      github: 'https://github.com/printevan11',
      featured: true
    },
    {
      id: 2,
      title: 'Pet-Grooming Platform & Service Hub',
      category: 'Web Application',
      desc: 'A sleek service booking web application for pet grooming services. Built with automated appointment schedules, interactive service tier selections, and responsive mobile UX.',
      img: '/assets/pet.png',
      tags: ['React', 'JavaScript', 'Tailwind CSS', 'Figma', 'Vite'],
      link: 'https://petgroomingwebsite.vercel.app/',
      github: 'https://github.com/printevan11',
      featured: true
    },
    {
      id: 3,
      title: 'Tabernacle — Worship Management Tool',
      category: 'Web Application',
      desc: 'A specialized digital platform designed for worship leaders and music teams to organize setlists, lyrics, chords, and live service schedules in real-time.',
      img: '/assets/tabernacle.png',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
      link: 'https://printevan11.github.io/tabernacleworshiptoolv4/',
      github: 'https://github.com/printevan11',
      featured: false
    },
    {
      id: 4,
      title: 'NailCheck — AI Fingernail Abnormality Detection',
      category: 'Mobile & Health Tech',
      desc: 'An Android mobile application utilizing CNN machine learning algorithms for detecting fingernail abnormalities through digital image processing and diagnostic analysis.',
      img: '/assets/nail.jpg',
      tags: ['React Native', 'CNN Algorithm', 'Python', 'Image Processing', 'Mobile'],
      link: 'https://drive.google.com/file/d/1gfOZRB9-rfD-cX_ydSWPZ6m1KNoJSHhX/view',
      github: 'https://github.com/printevan11',
      featured: false
    },
    {
      id: 5,
      title: 'MDRRMO Incident Reporting & Tracking System',
      category: 'Enterprise System',
      desc: 'Real-time emergency incident reporting system for MDRRMO Sariaya, enabling rapid dispatch management, status tracking, and centralized emergency logs.',
      img: '/assets/mddrmo.png',
      tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
      link: 'https://incident-report-system.vercel.app/',
      github: 'https://github.com/printevan11',
      featured: false
    }
  ];

  return (
    <section id="work" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 font-sans"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400 font-mono">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Portfolio Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Selected <span className="text-gradient-primary">Projects & Products</span>
          </h2>
          <p className="text-sm max-w-xl mx-auto text-slate-600 dark:text-slate-400 font-medium">
            Explore live applications, SaaS web products, and technical builds crafted with modern web stacks.
          </p>
        </motion.div>

        {/* Projects List */}
        <div className="space-y-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card glass-card-hover rounded-3xl border border-blue-500/20 overflow-hidden grid lg:grid-cols-12 items-center group font-sans"
            >
              {/* Left/Right Order Alternating Image Window */}
              <div className={`lg:col-span-7 p-4 sm:p-6 ${idx % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="rounded-2xl overflow-hidden border border-slate-300 dark:border-blue-500/20 bg-slate-900 shadow-xl relative">
                  {/* Simulated App Window Topbar */}
                  <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1 bg-slate-900 px-3 py-0.5 rounded-md border border-slate-800 truncate max-w-[200px]">
                      <Monitor size={10} className="text-blue-400 shrink-0" />
                      <span className="truncate">{project.link.replace('https://', '')}</span>
                    </div>
                    <div className="w-8" />
                  </div>

                  {/* Image Container */}
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                  </div>
                </div>
              </div>

              {/* Project Info Column */}
              <div className={`lg:col-span-5 p-6 sm:p-8 space-y-5 ${idx % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider font-mono">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20 font-mono">
                        Featured Build
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                  {project.desc}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 font-mono">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg glass-card border border-blue-500/10 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-2 flex items-center gap-3 font-mono">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.02]"
                  >
                    <span>Visit Live Platform</span>
                    <ArrowUpRight size={14} />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl glass-card border border-blue-500/20 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white transition-all shadow-sm"
                    title="View Source Code"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}